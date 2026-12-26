# KEDİLER ve DERGÂH GÖRÜNÜŞLERİ: eldeki resimlerin yeniden renklendirilmiş hâli -> img/kedi_*.webp, img/ev_*.webp ve harita.js'de "ad@görünüş"
import re, json, numpy as np, cv2
from PIL import Image
HS = open('harita.js').read(); H = lambda n: json.loads(re.search(r'"%s":(\[.*?\])' % n, HS).group(1))
def kes(n): a = H(n); return a, np.array(Image.open(f'img/{a[0]}.webp').convert('RGBA').crop((a[1], a[2], a[1]+a[3], a[2]+a[4])))
hsv = lambda im: cv2.cvtColor(im[..., :3], cv2.COLOR_RGB2HSV).astype(np.float32)
yum = lambda m, s=.6: cv2.GaussianBlur(m.astype(np.float32), (0, 0), s)[..., None]
def kedi(im, top, cizgi, karin=None):
    h = hsv(im); H_, S, V = h[..., 0], h[..., 1], h[..., 2]; m = (((H_ > 112) & (H_ < 150) & (S > 14)) | ((H_ >= 150) & (S > 10) & (S < 96))) & (V > 85); m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)) > 0; m &= V > 92; q = im.copy().astype(np.float32); t = np.clip((V - 95) / 90, 0, 1.15)[..., None]; M = yum(m)
    q[..., :3] = q[..., :3] * (1 - M) + (np.array(cizgi) * (1 - t) + np.array(top) * t) * M
    if karin: K = yum(((S < 28) | ((H_ < 30) & (S < 70))) & (V > 175) & ~m); q[..., :3] = q[..., :3] * (1 - K) + np.array(karin) * (V / 255)[..., None] * K
    return q.clip(0, 255).astype(np.uint8)
def tonla(im, lo, hi, dh, ks=1, kv=1, smin=60):
    h = hsv(im); m = (h[..., 0] >= lo) & (h[..., 0] <= hi) & (h[..., 1] > smin); n = h.copy(); n[..., 0] = (h[..., 0] + dh) % 180; n[..., 1] *= ks; n[..., 2] *= kv; n = cv2.cvtColor(n.clip(0, [179, 255, 255]).astype(np.uint8), cv2.COLOR_HSV2RGB).astype(np.float32); M = yum(m, .5); o = im.copy(); o[..., :3] = (im[..., :3] * (1 - M) + n * M).clip(0, 255); return o
KED = {'sarman': ((255, 176, 92), (205, 104, 34)), 'komur': ((74, 68, 96), (38, 33, 56), (214, 214, 226)), 'pamuk': ((250, 246, 238), (222, 212, 200)), 'tekir': ((186, 158, 122), (110, 82, 58))}
EV = {'gul': (lambda e: tonla(e, 75, 98, 88, .75, 1.02, 42), lambda a: tonla(tonla(a, 12, 34, -27, .55, 1.06, 50), 35, 85, -70 % 180, .42, 1.5, 50)), 'limon': (lambda e: tonla(e, 75, 98, -62, 1.05, 1.12, 42), lambda a: tonla(a, 35, 85, -9, .95, 1.1, 50)), 'lavanta': (lambda e: tonla(e, 75, 98, 48, .75, 1, 42), lambda a: tonla(tonla(a, 12, 34, 112, .45, 1.05, 50), 35, 85, 78, .5, 1.35, 50))}
satir = []
def paket(ad, L, gen):
    x = y = 2; rh = 0; yer = []
    for n, q, a in L:
        h, w = q.shape[:2]
        if x + w + 2 > gen: x = 2; y += rh + 4; rh = 0
        yer.append((n, q, a, x, y)); x += w + 4; rh = max(rh, h)
    o = np.zeros((y + rh + 2, gen, 4), np.uint8)
    for n, q, a, X, Y in yer: h, w = q.shape[:2]; o[Y:Y+h, X:X+w] = q; satir.append(f'"{n}":["{ad}",{X},{Y},{w},{h},{a[5]},{a[6]}],')
    Image.fromarray(o).save(f'img/{ad}.webp', quality=88, method=6)
for k, r in KED.items(): paket('kedi_' + k, [(f'{n}@{k}', kedi(im, *r), a) for n in ('kedi', 'kedi_kirp', 'kedi_iri', 'kedi_t', 'kedi_t_kirp', 'kedi_t_iri', 'gkedi0', 'gkedi1') for a, im in [kes(n)]], 1112)
for k, (fe, fa) in EV.items(): paket('ev_' + k, [(f'{n}@{k}', f(im), a) for n, f in (('ev_boya', fe), ('agac', fa)) for a, im in [kes(n)]], 1100)
s = re.sub(r'"(?:g?kedi[a-z0-9_]*|ev_boya|agac)@[a-z]+":\[.*?\],\n', '', HS); i = s.index('const HARITA = {') + len('const HARITA = {'); open('harita.js', 'w').write(s[:i] + '\n' + '\n'.join(satir) + s[i:])
