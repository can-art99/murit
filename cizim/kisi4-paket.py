# yeni-kisiler3.js: misafirler img/kisi4.webp, esnaf img/e_*.webp, dükkânlar img/d_*.webp; harita.js satırlarını yazar. Kökte: python3 cizim/kisi4-paket.py [yalnız adlar]
import base64, colorsys, io, json, os, sys
from PIL import Image, ImageChops
import numpy as np
from playwright.sync_api import sync_playwright
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); yol = lambda p: os.path.join(K, p); oku = lambda p: open(yol(p), encoding='utf8').read()
MIS = ['itfaiye', 'coban', 'ressam', 'tamirci', 'davulcu', 'eczaci', 'kutuphane']; ESN = {'firin': 198, 'kitap': 155, 'cicek': 48, 'tursu': 95, 'kundura': 210}; HAL = ['', 'kirp', 'mutlu', 'ters']; OX, OY, EN, BOY = 210, 660, 420, 680
fnt = base64.b64encode(open(yol('font/laila.woff2'), 'rb').read()).decode() if os.path.exists(yol('font/laila.woff2')) else ''
import re
ff = re.search(r"@font-face\s*{[^}]*Laila Oyun['\"][^}]*}", oku('index.html')); css = ff.group(0) if ff else ''
html = '<meta charset=utf8><style>' + css + '</style><canvas></canvas><script>' + '\n'.join(oku(p) for p in ['kalem.js', 'cizim/yeni-kisiler.js', 'cizim/yeni-kisiler2.js', 'cizim/yeni-kisiler3.js']) + '''
const F_={%s};
async function ac(w,h,ol,f){await document.fonts.load('56px "Laila Oyun"','ğş');const t=document.createElement('canvas');t.width=w*ol;t.height=h*ol;g=t.getContext('2d');g.imageSmoothingQuality='high';g.scale(ol,ol);f();return t.toDataURL('image/png').split(',')[1]}
const kisi=([a,m])=>ac(%d,%d,2,()=>{g.translate(%d,%d);F_[a](m)}), esnaf=([a,m])=>ac(620,900,2,()=>{g.translate(310,1000);g.scale(1.4,1.4);g.translate(0,-135.7);F_[a](m)});
const duk=async([a,u])=>{const i=new Image();i.src=u;await i.decode();return ac(1080,1450,1,()=>dukkanCiz(a,i))}, on=a=>ac(1080,420,1,()=>{g.translate(0,416);onEsya(a)});</script>''' % (','.join(MIS + list(ESN)), EN, BOY, OX, OY)
B = lambda s: Image.open(io.BytesIO(base64.b64decode(s))).convert('RGBA')
doku0 = Image.open(yol('img/kagit_g.webp')).convert('L')
def doku(r):
    w, h = r.size; d = Image.new('L', (w, h)); a, b = doku0.size
    q = doku0.crop((20, 20, a - 20, b - 20))
    for y in range(0, h, q.size[1]):
        for x in range(0, w, q.size[0]): d.paste(q, (x, y))
    ort = sum(d.resize((16, 16)).tobytes()) / 256; d = d.point(lambda v: max(0, min(255, int(250 + (v - ort) * .9)))); al = r.getchannel('A'); r = ImageChops.multiply(r.convert('RGB'), Image.merge('RGB', (d, d, d))); r.putalpha(al); return r
kutu = lambda L: (lambda q: (min(a[0] for a in q), min(a[1] for a in q), max(a[2] for a in q), max(a[3] for a in q)))([i.getchannel('A').point(lambda v: 255 if v > 6 else 0).getbbox() for i in L])
def kol(ton, ten=(1, 1, 1)): # var olan kolun pembe kolu boyanır, ten aynı kalır
    e = Image.open(yol('img/e_baharat.webp')).convert('RGBA'); o = []
    for (x, y, w, h) in [(966, 801, 392, 322), (1086, 1600, 366, 322)]:
        a = np.array(e.crop((x, y, x + w, y + h))).astype(float); r = a[..., :3] / 255; hsv = np.array(Image.fromarray(a[..., :3].astype('uint8')).convert('HSV')).astype(float); H = hsv[..., 0]; m = ((H > 232) | (H < 9)) & (hsv[..., 1] > 24) & (hsv[..., 2] > 90)
        hsv[..., 0] = np.where(m, ton / 360 * 255, H); q = np.array(Image.fromarray(hsv.astype('uint8'), 'HSV').convert('RGB')); a[..., :3] = np.where(m[..., None], q, np.where(hsv[..., 1:2] > 70, a[..., :3] * ten, a[..., :3])); o.append(Image.fromarray(a.astype('uint8'), 'RGBA'))
    return o
M = {}; T = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox']); s = b.new_page(); s.on('pageerror', lambda e: sys.exit(str(e))); s.set_content(html)
    R = {(k, h): B(s.evaluate('q=>kisi(q)', [k, h])).resize((EN, BOY), Image.LANCZOS) for k in MIS for h in HAL}
    Eb = {(k, h): B(s.evaluate('q=>esnaf(q)', [k, h])).resize((620, 900), Image.LANCZOS) for k in ESN for h in HAL + ['kizgin']}
    ust = 'data:image/webp;base64,' + base64.b64encode(open(yol('img/d_saat.webp'), 'rb').read()).decode(); D = {k: B(s.evaluate('q=>duk(q)', [k, ust])) for k in ESN}; O = {k: B(s.evaluate('q=>on(q)', k)) for k in ESN}; b.close()
at = Image.new('RGBA', (1500, 6000)); Y = 2; gen = 0
for k in MIS:
    a = kutu([R[k, h].crop((0, 0, EN, OY - 8)) for h in HAL]); X = 2; w, hh = a[2] - a[0], a[3] - a[1]
    for h in HAL: at.paste(doku(R[k, h].crop(a)), (X, Y)); M[k + ('_' + h if h else '')] = ['kisi4', X, Y, w, hh, a[0] - OX, a[1] - OY]; X += w + 4
    gen = max(gen, X); Y += hh + 4
at.crop((0, 0, gen, Y)).save(yol('img/kisi4.webp'), quality=88, method=6)
for k, ton in ESN.items():
    a = kutu([Eb[k, h] for h in HAL + ['kizgin']]); a = (a[0], a[1], a[2], min(a[3], 810)); w, hh = a[2] - a[0], a[3] - a[1]; GEN = max(3 * (w + 4) + 2, 1086); on = O[k]; oa = kutu([on]); on = on.crop((0, oa[1], 1080, 416)); k1, k2 = kol(ton, (.8, .68, .6) if k == 'cicek' else (1, 1, 1)); y3 = 2 * (hh + 4) + 2; y4 = y3 + on.size[1] + 4
    q = Image.new('RGBA', (GEN, y4 + 326))
    for i, h in enumerate(HAL + ['kizgin']): x, y = 2 + (i % 3) * (w + 4), 2 + (i // 3) * (hh + 4); q.paste(doku(Eb[k, h].crop(a)), (x, y)); M[k + ('_' + h if h else '')] = ['e_' + k, x, y, w, hh, a[0] - 310, a[1] - 1000]
    q.paste(doku(on), (2, y3)); M[k + '_on'] = ['e_' + k, 2, y3, 1080, on.size[1], 0, -on.size[1]]; q.paste(k1, (2, y4)); M[k + '_kol'] = ['e_' + k, 2, y4, 392, 322, -39, -601]; q.paste(k2, (400, y4)); M[k + '_kol_bos'] = ['e_' + k, 400, y4, 366, 322, -13, -601]; q.save(yol(f'img/e_{k}.webp'), quality=86, method=6)
    d = Image.new('RGB', (1084, 1454)); d.paste(doku(D[k]).convert('RGB').resize((1084, 1454))); d.paste(doku(D[k]).convert('RGB'), (2, 2)); d.save(yol(f'img/d_{k}.webp'), quality=84, method=6); M['dukkan_' + k] = ['d_' + k, 2, 2, 1080, 1450, 0, -1450]
h = oku('harita.js'); h = re.sub(r'\n/\* kisi4 \*/.*?/\* kisi4 son \*/', '', h, flags=re.S); h = h.replace('const HARITA = {', 'const HARITA = {\n/* kisi4 */' + ',\n'.join('"%s":%s' % (k, json.dumps(v, separators=(',', ':'))) for k, v in M.items()) + ',/* kisi4 son */', 1)
open(yol('harita.js'), 'w', encoding='utf8').write(h); print({f: os.path.getsize(yol('img/' + f)) // 1024 for f in ['kisi4.webp'] + [x + k + '.webp' for k in ESN for x in ('e_', 'd_')]})
