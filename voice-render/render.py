"""render.py <jobs.json> <db.sqlite> [--workers N] : record every job with Kokoro and keep the clips in a SQLite store.
A clip is recorded once (keyed by voice, speed, engine version and exact text), so re-runs only record what is new.
English: misaki British G2P on the normalised text (norm.py), Kokoro bf_emma. Kokoro's own per-sound durations
(an extra output of the model graph) give the sample position of every word, so a sentence can be cut into its
pieces and its numbers/name. French: espeak fr-fr G2P, Kokoro ff_siwis, whole sentences only.
Stores: whole/<sentence>  -> mp3 of the whole sentence (never for sentences with the name)
        cut/<sentence>    -> json list of mp3s, one per segment (pieces and slots), for sentences with slots
"""
import sys, os, json, hashlib, sqlite3, re, time, multiprocessing as mp
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
VOICE_EN, VOICE_FR, SPEED = 'bf_emma', 'ff_siwis', 0.92
ENGINE = 'k1.0-misaki-norm5'      # bump when the text rules change, so changed lines are recorded again
MODEL = os.environ.get('KMODEL', '/tmp/kk/kokoro-dur.onnx')
VOICES = os.environ.get('KVOICES', '/tmp/kk/voices-v1.0.bin')
CARRIER_NAME = 'Amelia'            # stands in for the child's name when a sentence with the name is recorded; cut out again
SR, HOP = 24000, 600

CUTV = 'cut2'   # cut logic version: only jobs with more than one segment (they carry cuts) are recorded again when it changes
def key(kind, text):
    multi = kind == 'en' and text.startswith('[[') and text.count('], [') > 0
    return hashlib.sha1(f'{ENGINE}|{VOICE_EN}|{VOICE_FR}|{SPEED}|{kind}|{text}'.encode() + (f'|{CUTV}'.encode() if multi else b'')).hexdigest()

_K = {}
def init():
    import espeakng_loader
    from phonemizer.backend.espeak.wrapper import EspeakWrapper
    EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
    from misaki import en, espeak
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    import norm
    so = ort.SessionOptions(); so.intra_op_num_threads = int(os.environ.get('KTHREADS', '1')); so.inter_op_num_threads = 1
    sess = ort.InferenceSession(MODEL, so, providers=['CPUExecutionProvider'])
    k = Kokoro.from_session(sess, VOICES) if hasattr(Kokoro, 'from_session') else Kokoro(MODEL, VOICES)
    _K.update(sess=sess, k=k, norm=norm, G=en.G2P(trf=False, british=True, fallback=espeak.EspeakFallback(british=True)),
              vocab=k.tokenizer.vocab, voices=np.load(VOICES))
    from phonemizer.backend import EspeakBackend
    _K['fr'] = EspeakBackend('fr-fr', preserve_punctuation=True, with_stress=True)

def synth(ids, voice):
    st = _K['voices'][voice][len(ids)]
    a, d = _K['sess'].run(None, {'tokens': [[0, *ids, 0]], 'style': st, 'speed': np.full(1, SPEED, dtype=np.float32)})
    return a.astype(np.float32), d.ravel().astype(int)

def enc(x):
    import lameenc
    e = lameenc.Encoder(); e.set_bit_rate(32); e.set_in_sample_rate(SR); e.set_channels(1); e.set_quality(2)
    pcm = (np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()
    return e.encode(pcm) + e.flush()

def fade(x, a=True, b=True, ms=6):
    n = min(len(x) // 2, int(SR * ms / 1000)); x = x.copy()
    if n > 0:
        r = np.linspace(0, 1, n, dtype=np.float32)
        if a: x[:n] *= r
        if b: x[-n:] *= r[::-1]
    return x

def trim(x, th=0.004, pad=0.02):
    idx = np.where(np.abs(x) > th)[0]
    if not len(idx): return x[:0]
    p = int(SR * pad); return x[max(0, idx[0] - p): idx[-1] + p]

LAG = int(0.11 * SR)
def snap(a, b, win=int(0.06 * SR), hop=int(0.005 * SR), w=int(0.01 * SR)):
    lo, hi = max(0, b - win), min(len(a) - w, b + win)
    if hi <= lo: return b
    best, be = b, None
    for x in range(lo, hi, hop):
        e = float(np.mean(a[x:x + w] ** 2))
        if be is None or e < be: be, best = e, x + w // 2
    return best

_DEC = {}
def align_cuts(a, parts):
    """segment start samples from a forced alignment (pocketsphinx, CMU dictionary) of the recording against its own
    words; None if a word is not in the dictionary or the alignment fails (then the duration estimate is used)"""
    try:
        if 'd' not in _DEC:
            from pocketsphinx import Decoder, get_model_path
            md = get_model_path()
            _DEC['d'] = Decoder(hmm=os.path.join(md, 'en-us', 'en-us'), dict=os.path.join(md, 'en-us', 'cmudict-en-us.dict'), loglevel='FATAL')
            _DEC['w'] = set(l.split()[0].split('(')[0] for l in open(os.path.join(md, 'en-us', 'cmudict-en-us.dict'), encoding='utf-8', errors='ignore'))
        dec = _DEC['d']
        segw = [re.sub(r"[^a-z' ]", ' ', p.lower().replace('-', ' ')).split() for p in parts]
        segw = [[w.strip("'") for w in ws if w.strip("'")] for ws in segw]
        allw = [w for ws in segw for w in ws]
        if not allw or any(w not in _DEC['w'] for w in allw): return None
        from scipy.signal import resample_poly
        raw = (np.clip(resample_poly(a, 2, 3), -1, 1) * 32767).astype('<i2').tobytes()
        dec.set_align_text(' '.join(allw)); dec.start_utt(); dec.process_raw(raw, full_utt=True); dec.end_utt()
        dec.set_alignment(); dec.start_utt(); dec.process_raw(raw, full_utt=True); dec.end_utt()
        al = dec.get_alignment()
        if al is None: return None
        ws = [(w.name.split('(')[0], w.start / 100, (w.start + w.duration) / 100) for w in al if w.name not in ('<sil>', '<s>', '</s>', '[NOISE]')]
        if [w[0] for w in ws] != allw: return None
        out, k, M = [], 0, int(0.015 * SR)
        for j, wl in enumerate(segw):
            if wl: out.append(max(0, int(ws[k][1] * SR) - M))
            else: out.append(int(ws[k - 1][2] * SR) if k > 0 else 0)
            k += len(wl)
        return out
    except Exception:
        return None

YEARW = re.compile(r'(?:^|\s)(?:[Ii]n|[Ff]rom|[Uu]ntil|[Bb]y|[Ss]ince|[Yy]ear|[Tt]o|[Bb]efore|[Aa]fter|[Aa]round)\s$')
def seg_norm(segs):
    """normalise each segment alone (pieces/slots), joined; the year rule looks at the piece before"""
    N = _K['norm']; out = []
    for i, (k, t) in enumerate(segs):
        if k == 'n': out.append(CARRIER_NAME); continue
        if k == 'b': out.append(t); continue
        if k == 'w': out.append(N.norm(t)); continue
        if k == 's' and re.fullmatch(r'1\d{3}|20\d\d', t) and i and YEARW.search(segs[i - 1][1]): out.append(N.year(int(t))); continue
        n = N.norm(t) if k == 's' else N.norm(t) if t.strip() else t
        # keep the piece's own outer spaces: norm() strips them
        if k == 'p':
            lead = ' ' if t[:1].isspace() else ''; tail = ' ' if t[-1:].isspace() else ''
            n = lead + n + tail if n else t
        out.append(n)
    return out

def phon_en(text_parts):
    """G2P the joined text; return (ids, seg index per id, phoneme string)"""
    text = ''.join(text_parts)
    bounds = np.cumsum([0] + [len(p) for p in text_parts])
    seg_of = lambda c: int(np.searchsorted(bounds, c, side='right') - 1)
    ids, sidx, phs = [], [], []
    def add(ph, s):
        for c in ph:
            if c in _K['vocab']: ids.append(_K['vocab'][c]); sidx.append(s)
        phs.append(ph)
    # French words (norm.py marks them ⟪ ⟫) get French sounds from espeak fr-fr, said by the same English voice
    for m in re.finditer(r'⟪([^⟫]*)⟫|[^⟪]+', text):
        if m.group(1) is not None:
            ph = _K['fr'].phonemize([m.group(1)], strip=True)[0].replace('-', ' ')
            add(ph + (' ' if text[m.end():m.end() + 1].isspace() else ''), seg_of(m.start()))
            continue
        run, off = m.group(0), m.start()
        if not run.strip():
            continue
        ps, toks = _K['G'](run)
        pos = 0
        for t in toks:
            j = run.find(t.text, pos)
            if j < 0: j = pos
            s = seg_of(min(off + j, len(text) - 1)) if text else 0
            pos = j + len(t.text)
            add((t.phonemes or '') + (' ' if t.whitespace else ''), s)
    return ids, sidx, ''.join(phs)

def record_en(segs):
    """segs: [(kind, text)] ; returns (whole audio, [segment audio] or None, info)"""
    parts = seg_norm(segs)
    whole_n = _K['norm'].norm(''.join(CARRIER_NAME if k == 'n' else t for k, t in segs)) if not any(k == 'b' for k, _ in segs) else ''.join(seg_norm(segs))
    sq = lambda x: re.sub(r'\s+', ' ', x).strip()
    mismatch = len(segs) > 1 and sq(''.join(parts)) != sq(whole_n)
    if mismatch or len(segs) == 1: parts = [whole_n]   # cut only when piece-by-piece reading equals the whole reading
    ids, sidx, ps = phon_en(parts)
    if not ids: return None, None, {'empty': 1}
    if len(ids) > 500:   # very long line: record in chunks at punctuation, no cuts
        from kokoro_onnx import Kokoro
        a, sr = _K['k'].create(ps, voice=VOICE_EN, speed=SPEED, is_phonemes=True)
        return trim(a), None, {'ps': ps, 'long': 1}
    a, d = synth(ids, VOICE_EN)
    starts = np.cumsum(d)[:-1] * HOP   # start sample of token i+1 (i in ids) = sum(d[:i+1])*HOP
    n = len(segs)
    cuts = None
    if n > 1 and not mismatch:
        first = {}
        for i, s in enumerate(sidx): first.setdefault(s, i)
        if len(first) == n:
            # Kokoro's sound lags its predicted durations: measured against a forced aligner (pocketsphinx) on carrier
            # sentences, words start ~0.11 s before the predicted start. Shift, then snap to the quietest 10 ms within 60 ms.
            pred = [int(starts[first[j]]) - LAG for j in range(n)]
            al = align_cuts(a, parts)
            b = (al if al else [snap(a, x, win=int(0.02 * SR)) for x in pred]) + [len(a)]
            b[0] = 0
            b = [min(max(x, 0), len(a)) for x in b]
            b = [b[0]] + [max(b[i], b[i - 1]) for i in range(1, len(b))]
            cuts = []
            for j in range(n):
                x = a[b[j]:b[j + 1]]
                cuts.append(fade(x, a=j > 0, b=j < n - 1))
    return trim(a), cuts, {'ps': ps, 'mismatch': mismatch, 'norm': ''.join(parts)}

def record_fr(text):
    ps = _K['fr'].phonemize([text], strip=True)[0]
    ids = [_K['vocab'][c] for c in ps if c in _K['vocab']]
    if not ids: return None
    if len(ids) > 500:
        a, sr = _K['k'].create(ps, voice=VOICE_FR, speed=SPEED, is_phonemes=True); return trim(a)
    a, d = synth(ids, VOICE_FR); return trim(a)

def work(job):
    kind, payload = job
    try:
        if kind == 'fr':
            a = record_fr(payload); return job, ({'whole': enc(a)} if a is not None and len(a) else {'empty': 1})
        segs = [tuple(s) for s in payload]
        whole, cuts, info = record_en(segs)
        if whole is None or not len(whole): return job, {'empty': 1}
        r = {'ps': info.get('ps', ''), 'norm': info.get('norm', '')}
        if info.get('mismatch'): r['err'] = 'mismatch'
        if not any(k in 'nb' for k, _ in segs): r['whole'] = enc(whole)
        if cuts is not None: r['cuts'] = [enc(c) if len(trim(c, pad=0)) else b'' for c in cuts]
        return job, r
    except Exception as e:
        return job, {'err': repr(e)}

def main():
    if len(sys.argv) > 1 and sys.argv[1] == "--one":
        init()
        for i, t in enumerate(sys.argv[2:]):
            w, c, info = record_en([("p", t)]); print(info.get("ps")); open(f"/tmp/one{i}.mp3", "wb").write(enc(w))
        return
    jobs_f, db_f = sys.argv[1], sys.argv[2]
    W = int(sys.argv[sys.argv.index('--workers') + 1]) if '--workers' in sys.argv else 4
    import gzip
    J = json.load(gzip.open(jobs_f, 'rt') if jobs_f.endswith('.gz') else open(jobs_f))
    db = sqlite3.connect(db_f); db.execute('create table if not exists c(k text primary key, kind text, text text, ps text, whole blob, cuts blob, err text, norm text)')
    have = set(r[0] for r in db.execute('select k from c'))
    todo = []
    import importlib; sys.path.insert(0, '/mnt/project-files/willow-ipad/pwa')
    # every sentence and every recorded template instance is one job; segments come from jobs.json (made by the JS splitter)
    for s in J.get('en_jobs', []):
        k = key('en', json.dumps(s['seg'], ensure_ascii=False))
        if k not in have: todo.append((k, ('en', s['seg']), s['text']))
    for s in J.get('bank', []):
        k = key('en', json.dumps(s['seg'], ensure_ascii=False))
        if k not in have: todo.append((k, ('en', s['seg']), s['text']))
    for t in J.get('fr', []):
        k = key('fr', t)
        if k not in have: todo.append((k, ('fr', t), t))
    print(f'{len(todo)} to record ({len(have)} already recorded)', flush=True)
    t0 = time.time(); done = 0
    with mp.Pool(W, initializer=init) as pool:
        km = {json.dumps(j, ensure_ascii=False): (k, tx) for k, j, tx in todo}
        for job, r in pool.imap_unordered(work, [j for _, j, _ in todo], chunksize=4):
            k, tx = km[json.dumps(job, ensure_ascii=False)]
            db.execute('insert or replace into c values(?,?,?,?,?,?,?,?)', (k, job[0], tx, r.get('ps', ''), r.get('whole'),
                       json.dumps([c.hex() for c in r['cuts']]) if 'cuts' in r else None, r.get('err') or ('empty' if r.get('empty') else None), r.get('norm', '')))
            done += 1
            if done % 200 == 0:
                db.commit(); el = time.time() - t0
                print(f'{done}/{len(todo)}  {el:.0f}s  eta {el / done * (len(todo) - done):.0f}s', flush=True)
    db.commit(); print('done', done, f'{time.time() - t0:.0f}s')

if __name__ == '__main__':
    main()
