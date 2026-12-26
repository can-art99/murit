# isler.js çizimlerini img/isler.webp'ye dizer, harita.js satırlarını yazar. Kökte: python3 cizim/isler-paket.py
import base64, io, json, os, re, sys
from PIL import Image
from playwright.sync_api import sync_playwright
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); yol = lambda p: os.path.join(K, p); oku = lambda p: open(yol(p), encoding='utf8').read()
html = '<meta charset=utf8><canvas></canvas><script>' + '\n'.join(oku(p) for p in ['kalem.js', 'cizim/yeni-kisiler.js', 'cizim/yeni-kisiler2.js', 'cizim/yeni-kisiler3.js', 'cizim/yeni-kisiler4.js', 'cizim/isler.js']) + '''
const ac=k=>{const [w,h,x,y,f]=ISLER[k],t=document.createElement('canvas');t.width=w*2;t.height=h*2;g=t.getContext('2d');g.scale(2,2);g.translate(x,y);f();return t.toDataURL().split(',')[1]}, ne=()=>Object.fromEntries(Object.entries(ISLER).map(([k,v])=>[k,v.slice(0,4)]));</script>'''
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox']); s = b.new_page(); s.on('pageerror', lambda e: sys.exit(str(e))); s.set_content(html); N = s.evaluate('ne()')
    R = {k: Image.open(io.BytesIO(base64.b64decode(s.evaluate('k=>ac(k)', k)))).convert('RGBA').resize((v[0], v[1]), Image.LANCZOS) for k, v in N.items()}; b.close()
at = Image.new('RGBA', (1084, 4000)); x = y = 2; sat = 0; M = {}
for k in sorted(N, key=lambda k: -N[k][1]):
    w, h, ox, oy = N[k]
    if x + w + 2 > 1084: x = 2; y += sat + 4; sat = 0
    at.paste(R[k], (x, y)); M[k] = ['isler', x, y, w, h, -ox, -oy]; x += w + 4; sat = max(sat, h)
at.crop((0, 0, 1084, y + sat + 2)).save(yol('img/isler.webp'), quality=88, method=6)
h = oku('harita.js'); h = re.sub(r'\n/\* isler \*/.*?/\* isler son \*/', '', h, flags=re.S); h = h.replace('const HARITA = {', 'const HARITA = {\n/* isler */' + ',\n'.join('"%s":%s' % (k, json.dumps(v, separators=(',', ':'))) for k, v in M.items()) + ',/* isler son */', 1); open(yol('harita.js'), 'w', encoding='utf8').write(h); print(y + sat, os.path.getsize(yol('img/isler.webp')) // 1024, 'KB')
