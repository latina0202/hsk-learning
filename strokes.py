"""Make strokes/*.js and stroke.js: the strokes of every character in the HSK 2 and 3 words of words.json.
npm pack hanzi-writer-data, unpack it, then: python3 strokes.py path/to/package"""
import json, pathlib, re, shutil, sys
d, src, N = pathlib.Path(__file__).parent, pathlib.Path(sys.argv[1]), 50
W = json.loads((d / 'words.json').read_text(encoding='utf-8'))
seen = list(dict.fromkeys(c for w in sorted((w for w in W if w[4] > 1), key=lambda w: w[4]) for c in w[0] if '\u4e00' <= c <= '\u9fff'))
out = d / 'strokes'; out.mkdir(exist_ok=True)
for i in range(0, len(seen), N):
    o = {}
    for c in seen[i:i + N]:
        x = json.loads((src / f'{c}.json').read_text(encoding='utf-8'))
        o[c] = [[re.sub(r' ?([A-Z]) ?', r'\1', s) for s in x['strokes']], x['medians'], x.get('radStrokes', [])]
    (out / f'{i // N}.js').write_text('Object.assign(window.HSK_STROKES ||= {}, ' + json.dumps(o, ensure_ascii=False, separators=(',', ':')) + ');\n', encoding='utf-8')
shutil.copy(src / 'ARPHICPL.TXT', out / 'ARPHICPL.TXT')
p = d / 'stroke.js'; s = p.read_text(encoding='utf-8')
p.write_text(re.sub(r"const STROKE_CHARS = '[^']*'", f"const STROKE_CHARS = '{''.join(seen)}'", s), encoding='utf-8')
print(len(seen), 'characters')
