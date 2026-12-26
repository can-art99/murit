# KOLYESİZ GÖĞÜS: papyon, atkı ya da köstekli saat takılınca kolyenin yerini kapatan küçük parçalar. Kolyesiz ilk kıyafetin gömleğinden alınır.
import re, json, numpy as np, cv2
from PIL import Image
HS = open('harita.js').read(); H = lambda n: json.loads(re.search(r'"%s":(\[.*?\])' % n, HS).group(1))
def kes(n): a = H(n); return a, np.array(Image.open(f'img/{a[0]}.webp').convert('RGBA').crop((a[1], a[2], a[1]+a[3], a[2]+a[4])))
par, satir = [], []
for ad, _, (x0, y0, x1, y1) in (('cayci', 1, (164, 408, 268, 548)), ('gunduz', 1, (142, 358, 238, 480))):
    z0 = kes(ad + '0')[1]
    for z in (1, 2):
        a, im = kes(f'{ad}{z}'); r = im[y0:y1 + (40 if z == 2 else 0), x0:x1].copy(); s = z0[y0:y0 + r.shape[0], x0:x1]; R = r[..., :3].astype(int); Sg = s[..., :3].astype(int)
        gomlek = (Sg.min(2) > 205) & (Sg[..., 2] > 195) | ((Sg[..., 0] > 190) & (Sg[..., 1] < 110) & (Sg[..., 2] < 90)); gomlek = cv2.morphologyEx(gomlek.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)) > 0
        altin = (R[..., 0] > 170) & (R[..., 2] < 170) & (R[..., 0] - R[..., 2] > 60) & (R[..., 1] > 110) | ((R[..., 0] > 200) & (R[..., 1] < 90) & (R[..., 2] > 60))  # zincir, madalyon, taş
        altin &= np.abs(R - Sg).max(2) > 26  # boyun iki resimde de aynı, ona dokunma
        n, lab, st, _ = cv2.connectedComponentsWithStats(altin.astype(np.uint8)); altin = np.isin(lab, [i for i in range(1, n) if st[i, 4] > 130]); M = cv2.dilate(altin.astype(np.uint8), np.ones((3, 3), np.uint8), iterations=4) > 0
        ic = M & gomlek; q = r[..., :3].copy(); q[ic] = s[..., :3][ic]
        if z == 1: d2 = (cv2.dilate((altin & ~gomlek).astype(np.uint8), np.ones((3, 3), np.uint8), iterations=4) > 0) & ~gomlek; q = cv2.inpaint(q, d2.astype(np.uint8), 3, cv2.INPAINT_TELEA); al = ic | d2
        else: al = ic
        A = cv2.GaussianBlur(cv2.dilate(al.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), .7); yaz = np.dstack([q, (A * 255).clip(0, 255).astype(np.uint8)]); par.append((f'sade_{ad}{z}', yaz, a[5] + x0, a[6] + y0))
W = sum(p[1].shape[1] + 4 for p in par) + 2; HH = max(p[1].shape[0] for p in par) + 4; o = np.zeros((HH, W, 4), np.uint8); x = 2
for n, p, ax, ay in par: h, w = p.shape[:2]; o[2:2+h, x:x+w] = p; satir.append(f'"{n}":["sade",{x},2,{w},{h},{ax},{ay}],'); x += w + 4
Image.fromarray(o).save('img/sade.webp', quality=92, method=6)
s = re.sub(r'"sade_[a-z0-9]+":\[.*?\],\n', '', HS); i = s.index('const HARITA = {') + len('const HARITA = {'); open('harita.js', 'w').write(s[:i] + '\n' + '\n'.join(satir) + s[i:])
