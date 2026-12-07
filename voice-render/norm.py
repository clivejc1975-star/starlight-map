"""British English text normaliser for the recorded narrator (7 Dec 2026).
Turns what is shown on screen into what a British teacher would SAY: numbers with "and",
units, money, times, fractions, symbols. Used only to make the audio; lookup keys stay the raw text."""
import re

ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']
SCALES = [(10**12, 'trillion'), (10**9, 'billion'), (10**6, 'million'), (1000, 'thousand')]

def _lt100(n):
    if n < 20: return ONES[n]
    t, o = divmod(n, 10)
    return TENS[t] + ('-' + ONES[o] if o else '')

def _lt1000(n):
    h, r = divmod(n, 100)
    if not h: return _lt100(r)
    return ONES[h] + ' hundred' + (' and ' + _lt100(r) if r else '')

def num(n):
    """integer -> British words, e.g. 105 -> one hundred and five, 2005 -> two thousand and five"""
    if n < 0: return 'minus ' + num(-n)
    if n < 1000: return _lt1000(n)
    parts = []
    for v, w in SCALES:
        if n >= v:
            q, n = divmod(n, v)
            parts.append(num(q) + ' ' + w)
    if n:
        parts.append(('and ' if n < 100 else '') + _lt1000(n))
    return ' '.join(parts)

ORD_IRR = {'one': 'first', 'two': 'second', 'three': 'third', 'five': 'fifth', 'eight': 'eighth', 'nine': 'ninth', 'twelve': 'twelfth'}
def ordinal(n):
    w = num(n)
    head, sep, last = w.rpartition(' ')
    pre, dash, l2 = last.rpartition('-')
    if l2 in ORD_IRR: l2 = ORD_IRR[l2]
    elif l2.endswith('y'): l2 = l2[:-1] + 'ieth'
    else: l2 += 'th'
    return head + sep + pre + dash + l2

DEN = {2: ('half', 'halves'), 4: ('quarter', 'quarters')}
def fraction(a, b):
    if b in DEN: s, p = DEN[b]
    else:
        s = ordinal(b)
        if s.startswith('one '): s = s[4:]          # hundredth, thousandth
        p = s + 's'
    if a == 1: return ('a ' if b in (2, 4) else 'one ') + s
    return num(a) + ' ' + p

def year(n):
    if 2000 <= n <= 2009: return num(n)
    if 1100 <= n <= 2099 and n % 100 == 0: return num(n // 100) + ' hundred'
    if 1000 <= n <= 2099:
        a, b = divmod(n, 100)
        return num(a) + ' ' + ('oh ' + ONES[b] if b < 10 else _lt100(b))
    return num(n)

def decimal(s):
    ip, dp = s.split('.')
    return num(int(ip.replace(',', '') or 0)) + ' point ' + ' '.join(ONES[int(d)] for d in dp)

UNITS = {'mm': ('millimetre', 'millimetres'), 'cm': ('centimetre', 'centimetres'), 'm': ('metre', 'metres'), 'km': ('kilometre', 'kilometres'),
         'g': ('gram', 'grams'), 'kg': ('kilogram', 'kilograms'), 'ml': ('millilitre', 'millilitres'), 'l': ('litre', 'litres'), 'L': ('litre', 'litres'),
         'cl': ('centilitre', 'centilitres'), 'min': ('minute', 'minutes'), 'mins': ('minute', 'minutes'), 'hr': ('hour', 'hours'), 'hrs': ('hour', 'hours'),
         'sec': ('second', 'seconds'), 'secs': ('second', 'seconds'), 'p': ('penny', 'pence'), 'mph': ('mile per hour', 'miles per hour'), 'km/h': ('kilometre per hour', 'kilometres per hour'),
         'm²': ('square metre', 'square metres'), 'cm²': ('square centimetre', 'square centimetres'), 'cm³': ('cubic centimetre', 'cubic centimetres'),
         'm³': ('cubic metre', 'cubic metres'), 'km²': ('square kilometre', 'square kilometres'), 'mm²': ('square millimetre', 'square millimetres')}
FRAC_CH = {'½': (1, 2), '⅓': (1, 3), '⅔': (2, 3), '¼': (1, 4), '¾': (3, 4), '⅕': (1, 5), '⅖': (2, 5), '⅗': (3, 5), '⅘': (4, 5), '⅙': (1, 6), '⅚': (5, 6),
           '⅛': (1, 8), '⅜': (3, 8), '⅝': (5, 8), '⅞': (7, 8), '⅐': (1, 7), '⅑': (1, 9), '⅒': (1, 10)}
ABBR = [(r'\be\.g\.', 'for example'), (r'\bi\.e\.', 'that is'), (r'\betc\.', 'et cetera'), (r'\bDr\b\.?', 'Doctor'), (r'\bMr\b\.?', 'Mister'),
        (r'\bMrs\b\.?', 'Missus'), (r'\ba\.m\.', 'ay em'), (r'\bp\.m\.', 'pee em'), (r'\bam\b(?=\s*(?:and|or|to|,|\.|$))(?<=\d am)', 'ay em'), (r'\bvs\.?', 'versus'), (r'\bapprox\.', 'approximately'), (r'\bNo\. (?=\d)', 'number ')]

LNAME = dict(a='ay', b='bee', c='see', d='dee', e='ee', f='eff', g='jee', h='aitch', i='eye', j='jay', k='kay', l='ell', m='em', n='en', o='oh',
             p='pee', q='cue', r='ar', s='ess', t='tee', u='you', v='vee', w='double-you', x='ex', y='why', z='zed')
GRAPH = set('sh ch th ng ck ff ll ss zz qu wh ph igh oa oo ar or ur ow oi ear air ure er ai ee ay ou ie ea oy ir ue ew aw tch dge kn gn wr mb ey eigh ei au ge ve nk ough'.split())
def spell(w): return ' '.join(LNAME[c] for c in w.lower() if c in LNAME)
def letters(t):
    """single letters said by name; grapheme lists (sh, ch, th) spelt out letter by letter"""
    items = [x.strip(' .!?') for x in re.split(r',|\band\b|:', t)]
    glist = sum(1 for x in items if x.lower() in GRAPH) >= 2
    if glist:
        t = re.sub(r'(?<![\w\'])([a-z]{2,4})(?![\w\'])', lambda m: spell(m.group(1)) if m.group(1) in GRAPH else m.group(1), t)
    whole = re.fullmatch(r'\s*([a-z])\s*[.!?]?\s*', t)
    if whole: return LNAME[whole.group(1)] + t[whole.end(1):]
    letlist = len(re.findall(r'(?<![\w\'])[a-z](?![\w\'])', t)) >= 2 and re.search(r'(?<![\w\'])[a-z]\s*(,|and|comes|before|after)', t)
    def one(m):
        c = m.group(1)
        if c in 'ai' and not (letlist or re.search(r'letter\s*$', t[:m.start()])): return c
        return LNAME[c]
    t = re.sub(r'(?<![\w\'’.-])([a-z])(?![\w\'’-]|\.[a-z])', one, t)
    t = re.sub(r'(?<![\w\'’.-])([B-HJ-Z])(?![\w\'’-])(?=\s*[,.!?;:)]|\s+(?:and|or|is|comes|has)\b)', lambda m: LNAME[m.group(1).lower()], t)
    return t

NUMRE = r'\d{1,3}(?:,\d{3})+|\d+'

import os, json
_HERE = os.path.dirname(os.path.abspath(__file__))
_LEX = None
def lex():
    """English words misaki knows (British gold + silver lexicon), lower case"""
    global _LEX
    if _LEX is None:
        import importlib.util   # misaki must be installed: without its lexicon the readings (and recording keys) would differ
        d = os.path.join(importlib.util.find_spec('misaki').submodule_search_locations[0], 'data')
        _LEX = set(k.lower() for f in ('gb_gold.json', 'gb_silver.json') for k in json.load(open(os.path.join(d, f), encoding='utf-8')))
    return _LEX

# words of the French lessons (frvocab.txt: every French line and every « » quote, made by voice-update.sh)
_FRV = None
def frv():
    global _FRV
    if _FRV is None:
        p = os.path.join(_HERE, 'frvocab.txt')
        _FRV = set(l.strip() for l in open(p, encoding='utf-8') if l.strip())   # must exist (mkfrvocab.py)
    return _FRV
FRW = r"[A-Za-zÀ-ÿœŒ]+(?:'[A-Za-zÀ-ÿœŒ]+)?"
FR_ALWAYS = {'nous', 'vous', 'ils', 'elles', 'je', 'tu', 'il', 'elle', 'le', 'les', 'une', 'des', 'du', 'est', 'sont', 'suis', 'avoir', 'être', 'aller', 'au', 'aux', 'va', 'vas'}
FR_ART = {'le', 'la', 'les', 'un', 'une', 'des', 'du', 'mon', 'ma', 'mes', 'ton', 'ta', 'tes', 'son', 'sa', 'ses', 'au', 'aux', 'de', 'et', 'en'}
ACCENT = re.compile(r'[àâçéèêëîïôûùüÿœæ]', re.I)
def frspans(t):
    """character spans of French: inside « », words with French accents, French-lesson words that English doesn't have,
    and French-lesson words joined to a French word ("le chat"). Merged into runs."""
    F, E = frv(), lex()
    toks = [(m.start(), m.end(), m.group(0)) for m in re.finditer(FRW, t)]
    quotes = [(q.start(1), q.end(1)) for q in re.finditer(r'«([^»]*)»', t)]
    fr = []
    for a, b, w in toks:
        lw = w.lower()
        base = lw.split("'")[-1]
        inq = any(a >= x and b <= y for x, y in quotes)
        spelling = lw in GRAPH or re.search(SPELL_CUE + r'\s+$', t[:a]) is not None
        fr.append(inq or (not spelling and (bool(ACCENT.search(w)) or lw in FR_ALWAYS or (lw in F and lw not in E and len(lw) > 2) or
                  (bool(re.match(r"^(?:j|n|l|d|c|qu|s|m|t)'", lw)) and base in F))))
    glue = lambda i, j: re.fullmatch(r"[ '-]*", t[toks[i][1]:toks[j][0]]) is not None
    for _ in range(3):
        for i in range(len(toks)):
            lw = toks[i][2].lower()
            if fr[i] or lw not in F: continue
            if (i > 0 and fr[i - 1] and glue(i - 1, i)) or (lw in FR_ART and i + 1 < len(toks) and fr[i + 1] and glue(i, i + 1)): fr[i] = True
    spans = []
    for i, (a, b, w) in enumerate(toks):
        if not fr[i]: continue
        if spans and i > 0 and fr[i - 1] and glue(i - 1, i): spans[-1][1] = b
        else: spans.append([a, b])
    # a whole « » quote is one French run (numbers in it are said in French too)
    for x, y in quotes:
        seg = t[x:y]; x += len(seg) - len(seg.lstrip()); y -= len(seg) - len(seg.rstrip())
        if y > x and re.search(r'\w', t[x:y]): spans.append([x, y])
    spans.sort(); out = []
    for a, b in spans:
        if out and a <= out[-1][1]: out[-1][1] = max(out[-1][1], b)
        else: out.append([a, b])
    return out

ACRO = {'uk', 'usa', 'bbc', 'dna', 'nhs', 'tv', 'cd', 'dvd', 'pe', 're', 'ok', 'am', 'pm', 'bc', 'ad', 'bce', 'ce', 'ict', 'dt', 'pshe', 'eu', 'un', 'us', 'id', 'pin', 'sos', 'ufo', 'hq', 'mp', 'diy', 'gps', 'led', 'cpu', 'pc', 'ram', 'rom', 'url', 'www', 'abc', 'ks', 'sats', 'lcm', 'hcf', 'gcse', 'iii', 'ii', 'iv', 'vi', 'vii', 'viii', 'ix', 'xi', 'xii'}
def allcaps(t):
    """shouted words (TWIN-KLE, STOP, PALS) are read as words when English knows them; acronyms stay as letters"""
    E = lex()
    def f(m):
        w = m.group(0); lw = w.lower()
        if lw in ACRO or len(lw.replace('-', '')) < 3: return w
        if lw.replace('-', '') in E or all(p in E for p in lw.split('-')): return lw
        return w
    return re.sub(r"(?<![\w'])[A-Z]{2,}(?:-[A-Z]+)*(?![\w'])", f, t)

def plural_num(n):
    w = num(n)
    if re.fullmatch(r'one (hundred|thousand|million)', w): w = w[4:]
    if w.endswith('y'): return w[:-1] + 'ies'
    if w.endswith('x'): return w + 'es'
    return w + 's'

SPELL_CUE = r'(?:ends? in|ending in|ending|spelt|spelled|starts? with|begins? with|[Bb]efore|[Aa]fter|the letters|letter team)'
NONWORD_OK = {'hmm', 'shh', 'sh', 'psst', 'brr', 'zzz', 'mm', 'tsk', 'grr', 'hm', 'pfft', 'mmm', 'nth', 'tch', 'ck', 'ng', 'ff', 'll', 'ss', 'zz', 'th', 'ch', 'wh', 'ph'}
def fragments(t):
    """spelling fragments (st, ce, cious) are spelt out letter by letter, the way a teacher says them"""
    E = lex()
    def cue(m):
        w = m.group(2)
        if w in E or w in GRAPH: return m.group(0)
        return m.group(1) + spell(w)
    t = re.sub(r'(' + SPELL_CUE + r'\s+)([a-z]{2,5})(?![\w\'-])', cue, t)
    t = re.sub(r"(?<![\w'-])([b-df-hj-np-tv-xz]{2,4})(?![\w'-])", lambda m: m.group(1) if m.group(1) in NONWORD_OK else spell(m.group(1)), t)
    t = re.sub(r"(?<![\w'-])([aeiou])-e(?![\w'-])", lambda m: LNAME[m.group(1)] + ' ee', t)
    # syllables split for clapping (twin-kle): say the whole word, a lone "kle" can't be said
    def syl(m):
        a, b = m.group(1), m.group(2)
        if (a + b).lower() in E and not (a.lower() in E and b.lower() in E):
            return a + b if not (a + b)[1:].lower() != (a + b)[1:] else (a + b).lower()
        return m.group(0)
    t = re.sub(r"(?<![\w'-])([A-Za-z]+)-([A-Za-z]+)(?![\w'-])", syl, t)
    return t

def norm(t):
    t = t.replace(' ', ' ').replace('’', "'").replace('‘', "'").replace('“', '"').replace('”', '"')
    # French words are set aside (render.py says them with French sounds) and put back at the end inside ⟪ ⟫
    FRK = []
    for a, b in reversed(frspans(t)):
        FRK.insert(0, t[a:b]); t = t[:a] + '' + t[b:]
    cnt = iter(range(len(FRK)))
    t = re.sub('', lambda m: '' + chr(0xE100 + next(cnt)) + '', t)
    t = re.sub(r'»\s*=\s*', '» means ', t)
    t = re.sub(r'[«»"]', '', t)
    t = allcaps(t)
    # music rhythm names: ti-ti ta
    if re.search(r'\bti-ti\b|\bta-a\b', t):
        t = re.sub(r'\bti\b', 'tee', t); t = re.sub(r'\bta\b', 'tah', t); t = re.sub(r'\btah-a\b', 'tah-ah', t)
    t = re.sub(r'\s\+\s', ' plus ', t)
    # runs of spaced capitals (Roman numerals M D C C, letter codes) and cell names (C2) are read as letter names
    t = re.sub(r"(?<![\w'])[A-Z](?:\s+[A-Z])+(?![\w'])", lambda m: ' '.join(LNAME[c.lower()] for c in m.group(0).split()), t)
    t = re.sub(r'\b([A-Z])(\d{1,2})\b', lambda m: LNAME[m.group(1).lower()] + ' ' + m.group(2), t)
    t = re.sub(r"(?<![\w'])([A-HJ-Z])(?=\s+\d)", lambda m: LNAME[m.group(1).lower()], t)
    t = re.sub(r"(?<=[:,] )I(?=\s+\d)", 'eye', t)
    # number plurals: count in 3s, the 10s column (not decades, done below)
    t = re.sub(r"\b(\d{1,3}|[1-9]000)'?s\b", lambda m: plural_num(int(m.group(1))), t)
    for a, b in ABBR: t = re.sub(a, b, t)
    # unicode fractions, with optional whole part: 2½ -> two and a half
    def fch(m):
        w, f = m.group(1), FRAC_CH[m.group(2)]
        return (num(int(w)) + ' and ' if w else '') + fraction(*f)
    t = re.sub(r'(?:(\d+)\s?)?([' + ''.join(FRAC_CH) + '])', fch, t)
    # money
    t = re.sub(r'£(\d+)\.(\d\d)\b', lambda m: num(int(m.group(1))) + (' pound ' if m.group(1) == '1' else ' pounds ') + (num(int(m.group(2))) if int(m.group(2)) else ''), t)
    t = re.sub(r'£(' + NUMRE + r')\b', lambda m: num(int(m.group(1).replace(',', ''))) + (' pound' if m.group(1) == '1' else ' pounds'), t)
    t = re.sub(r'(\d)\s?a\.?\s?m\b\.?', r'\1 ay em.', t); t = re.sub(r'(\d)\s?p\.?\s?m\b\.?', r'\1 pee em.', t)
    t = re.sub(r'em\.\.', 'em.', t); t = re.sub(r'em\.(?=[,!?;:])', 'em', t)
    # time 3:15, 3:00
    t = re.sub(r'\b(\d{1,2}):(\d\d)\b', lambda m: num(int(m.group(1))) + (" o'clock" if m.group(2) == '00' else ' ' + ('oh ' + ONES[int(m.group(2))] if int(m.group(2)) < 10 else _lt100(int(m.group(2))))), t)
    # temperature and degrees
    t = re.sub(r'(−|-)?(\d+(?:\.\d+)?)\s?°C', lambda m: ('minus ' if m.group(1) else '') + m.group(2) + ' degrees Celsius', t)
    t = re.sub(r'(\d+)\s?°(?=\s(?:turn|angle|corner)s?\b)', lambda m: num(int(m.group(1))) + '-degree', t)
    t = re.sub(r'(\d+)\s?°', lambda m: m.group(1) + (' degree' if m.group(1) == '1' else ' degrees'), t)
    # digit fractions 3/4 (not dates, not km/h)
    t = re.sub(r'(?<![\d/])(\d{1,4})/(\d{1,4})(?![\d/])', lambda m: fraction(int(m.group(1)), int(m.group(2))) if int(m.group(2)) > 1 else m.group(0), t)
    # ordinals
    t = re.sub(r'\b(\d+)(st|nd|rd|th)\b', lambda m: ordinal(int(m.group(1))), t)
    # percentages
    t = re.sub(r'(\d(?:[\d,.]*\d)?)\s?%', lambda m: m.group(1) + ' per cent', t)
    # years: in 1066, 1066 AD, 300 BC
    t = re.sub(r'\b(\d{3,4})\s?(BC|AD|BCE|CE)\b', lambda m: year(int(m.group(1))) + ' ' + ' '.join(m.group(2)), t)
    t = re.sub(r'\b((?:[Ii]n|[Ff]rom|[Uu]ntil|[Bb]y|[Ss]ince|[Yy]ear|[Tt]o|[Bb]efore|[Aa]fter|[Aa]round|[Ii]n the year)\s)(1\d{3}|20\d\d)\b(?!\s?(?:' + '|'.join(re.escape(k) for k in UNITS) + r')\b)',
               lambda m: m.group(1) + year(int(m.group(2))), t)
    # decades: 1990s
    t = re.sub(r"\b(1\d|20)(\d)0'?s\b", lambda m: (_lt100(int(m.group(1))) + ' ' + TENS[int(m.group(2))] .replace('y', 'ies') if m.group(2) not in '01' else year(int(m.group(1) + m.group(2) + '0')) + 's'), t)
    # numbers with units: 1 cm, 20cm, 3.5 kg
    ukeys = sorted(UNITS, key=len, reverse=True)
    def unit(m):
        n, u = m.group(1), m.group(2)
        one = n in ('1', '1.0')
        return n + ' ' + UNITS[u][0 if one else 1]
    t = re.sub(r'(' + NUMRE + r'(?:\.\d+)?)\s?(' + '|'.join(re.escape(k) for k in ukeys) + r')(?![\w²³])(?!\s+[A-Z](?:[\s,.!?]|$))', unit, t)
    # remainders 698 r 6, algebra 2n, letters
    t = re.sub(r'(\d)\s?r\s?(?=\d)', r'\1 remainder ', t)
    t = re.sub(r'\b(\d+)([a-z])\b', r'\1 \2', t)
    t = fragments(t)
    t = letters(t)
    # signs between numbers or in sums
    t = re.sub(r'(?<=[\d\s])[−–](?=\s?\d)', ' minus ', t)
    t = re.sub(r'(?<!\w)[−](?=\d)', 'minus ', t)
    t = t.replace('×', ' times ').replace('÷', ' divided by ').replace(' = ', ' equals ').replace('=', ' equals ')
    t = re.sub(r'(?<=[\d\s])\+(?=\s?\d)', ' plus ', t)
    t = re.sub(r'(?<=\d)\s?<\s?(?=\d)', ' is less than ', t)
    t = re.sub(r'(?<=\d)\s?>\s?(?=\d)', ' is greater than ', t)
    t = re.sub(r'(?<![\w])<(?![\w])', ' less than ', t); t = re.sub(r'(?<![\w])>(?![\w])', ' greater than ', t)
    t = t.replace('&', ' and ').replace('…', '...').replace('—', ', ').replace(' – ', ', ')
    # decimals then integers
    t = re.sub(r'(?<![\d.])(\d[\d,]*\.\d+)(?![\d.])', lambda m: decimal(m.group(1)), t)
    t = re.sub(NUMRE, lambda m: num(int(m.group(0).replace(',', ''))), t)
    t = re.sub(r'\s+', ' ', t).strip()
    t = re.sub(r'\s+([,.!?;:])', r'\1', t)
    t = re.sub('\uE000(.)\uE001', lambda m: '⟪' + FRK[ord(m.group(1)) - 0xE100] + '⟫', t)
    return t

if __name__ == '__main__':
    import sys
    for s in sys.argv[1:]: print(s, '->', norm(s))
