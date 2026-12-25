# yeni-kisiler2.js'nin çizdiklerini img/kisi3.webp içine dizer, harita.js satırlarını yazar. Kökte çalışır: python3 cizim/kisi3-paket.py
import base64, io, json, os, sys
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); oku = lambda p: open(os.path.join(K, p), encoding='utf8').read()
KISI, HAL = ['simitci', 'sofor', 'pehlivan', 'bekci', 'hemsire', 'eskici'], ['', 'kirp', 'mutlu', 'ters']; OX, OY, EN, BOY = 210, 660, 420, 680
html = '<meta charset=utf8><script>' + oku('kalem.js') + '\n' + oku('cizim/yeni-kisiler.js') + '\n' + oku('cizim/yeni-kisiler2.js') + '''
async function al_(ad,m){await document.fonts.ready;const t=document.createElement('canvas');t.width=%d*2;t.height=%d*2;g=t.getContext('2d');g.scale(2,2);g.translate(%d,%d);({simitci,sofor,pehlivan,bekci,hemsire,eskici})[ad](m);return t.toDataURL('image/png').split(',')[1]}</script>''' % (EN, BOY, OX, OY)
R = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox']); s = b.new_page(); s.on('pageerror', lambda e: sys.exit(str(e))); s.set_content(html)
    for k in KISI:
        for h in HAL: R[k + ('_' + h if h else '')] = Image.open(io.BytesIO(base64.b64decode(s.evaluate('([a,m])=>al_(a,m)', [k, h])))).convert('RGBA').resize((EN, BOY), Image.LANCZOS)
    b.close()
doku = Image.open(os.path.join(K, 'img/kagit_g.webp')).convert('L'); kutu = {}; X = Y = 2; sat = 0; yer = {}
for k in KISI: # aynı kişinin dört hâli aynı kutuda, yüz değişince zıplamasın
    q = [R[a].getchannel('A').point(lambda v: 255 if v > 6 else 0).crop((0, 0, EN, OY - 8)).getbbox() for a in R if a.split('_')[0] == k]; kutu[k] = (min(a[0] for a in q), min(a[1] for a in q), max(a[2] for a in q), max(a[3] for a in q))
GEN = max(4 * (v[2] - v[0] + 4) for v in kutu.values()) + 2; at = Image.new('RGBA', (GEN, 4000)); M = {}
for k in KISI:
    a = kutu[k]; X = 2
    for h in HAL:
        ad = k + ('_' + h if h else ''); r = R[ad].crop(a); w, hh = r.size; d = doku.crop((40, 40, 40 + w, 40 + hh)) if doku.size[0] > w + 40 and doku.size[1] > hh + 40 else doku.resize((w, hh)); ort = sum(d.resize((16, 16)).tobytes()) / 256; d = d.point(lambda v: max(0, min(255, int(250 + (v - ort) * .9)))); al = r.getchannel('A'); r = ImageChops.multiply(r.convert('RGB'), Image.merge('RGB', (d, d, d))); r.putalpha(al); at.paste(r, (X, Y)); M[ad] = ['kisi3', X, Y, w, hh, a[0] - OX, a[1] - OY]; X += w + 4
    Y += a[3] - a[1] + 4
at.crop((0, 0, GEN, Y)).save(os.path.join(K, 'img/kisi3.webp'), quality=88, method=6); print(GEN, Y, os.path.getsize(os.path.join(K, 'img/kisi3.webp')) // 1024, 'KB', file=sys.stderr)
print(',\n'.join('"%s":%s' % (k, json.dumps(v, separators=(',', ':'))) for k, v in M.items()))
