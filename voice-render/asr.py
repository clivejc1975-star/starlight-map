"""asr.py <db.sqlite> <out.jsonl> [--model DIR] [--limit N] : listen back to every whole clip with an independent
speech recogniser (Whisper small.en via sherpa-onnx) and compare with what the clip should say.
Writes one line per clip: {k, text, heard, wer}. Clips with a high word error rate are then reviewed by hand."""
import sys, os, json, sqlite3, re, subprocess, io
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import norm

def words(t):
    t = re.sub(r'⟪[^⟫]*⟫', ' ', norm.norm(t)).lower().replace('-', ' ')
    t = re.sub(r"[^a-z' ]", ' ', t)
    return [w.strip("'") for w in t.split() if w.strip("'")]

EQUIV = {'ok': 'okay', 'mr': 'mister', 'mrs': 'missus', 'colour': 'color', 'grey': 'gray'}
def canon(ws): return [EQUIV.get(w, w) for w in ws]

def wer(ref, hyp):
    r, h = canon(ref), canon(hyp)
    d = list(range(len(h) + 1))
    for i in range(1, len(r) + 1):
        p, d[0] = d[0], i
        for j in range(1, len(h) + 1):
            p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (r[i - 1] != h[j - 1]))
    return d[len(h)] / max(1, len(r))

def decode(mp3):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-ar', '16000', '-ac', '1', '-f', 'f32le', 'pipe:1'], input=mp3, capture_output=True)
    return np.frombuffer(r.stdout, dtype=np.float32)

def main():
    db, out = sys.argv[1], sys.argv[2]
    M = sys.argv[sys.argv.index('--model') + 1] if '--model' in sys.argv else '/tmp/kk/sherpa-onnx-whisper-small.en'
    lim = int(sys.argv[sys.argv.index('--limit') + 1]) if '--limit' in sys.argv else 10**9
    import sherpa_onnx
    if 'moonshine' in M:
        rec = sherpa_onnx.OfflineRecognizer.from_moonshine(preprocessor=f'{M}/preprocess.onnx', encoder=f'{M}/encode.int8.onnx',
            uncached_decoder=f'{M}/uncached_decode.int8.onnx', cached_decoder=f'{M}/cached_decode.int8.onnx', tokens=f'{M}/tokens.txt', num_threads=int(os.environ.get('ATHREADS', '4')))
    else:
        rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f'{M}/small.en-encoder.int8.onnx', decoder=f'{M}/small.en-decoder.int8.onnx',
                                                     tokens=f'{M}/small.en-tokens.txt', num_threads=int(os.environ.get('ATHREADS', '4')))
    con = sqlite3.connect(db); done = set()
    if os.path.exists(out):
        for l in open(out): done.add(json.loads(l)['k'])
    f = open(out, 'a'); n = 0
    for k, kind, text, whole in con.execute("select k,kind,text,whole from c where whole is not null and kind='en'"):
        if k in done: continue
        if n >= lim: break
        a = decode(whole); a = np.concatenate([np.zeros(4000, np.float32), a, np.zeros(4000, np.float32)])
        s = rec.create_stream(); s.accept_waveform(16000, a); rec.decode_stream(s)
        heard = s.result.text.strip()
        if '⟪' in norm.norm(text): heard += ' [French words not checked]'
        f.write(json.dumps({'k': k, 'text': text, 'heard': heard, 'wer': round(wer(words(text), words(heard)), 3)}) + '\n'); n += 1
        if n % 200 == 0: f.flush(); print(n, flush=True)
    f.close()

if __name__ == '__main__':
    main()
