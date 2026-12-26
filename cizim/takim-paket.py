# TAKIMLAR: demlik, semaver, bardak altı/tabak, kazan ve kepçenin farklı desenleri. Eldeki resmin çizgisi kalır, her parçanın içi yeniden boyanır.
# çalıştır: python3 cizim/takim-paket.py  ->  img/takim_*.webp ve harita.js'deki "ad@takim" satırları
import re, json, math, numpy as np, cv2, cairocffi as cairo
from PIL import Image
R = __file__.rsplit('/', 2)[0] if '/' in __file__ else '..'
HS = open(f'{R}/harita.js').read()
H = lambda n: json.loads(re.search(r'"%s":(\[.*?\])' % n, HS).group(1))
hx = lambda s: tuple(int(s[i:i+2], 16) / 255 for i in (1, 3, 5))
K = np.ones((3, 3), np.uint8)
rng = np.random.RandomState(7)

def kes(ad, x1=None):
    a = H(ad); im = np.array(Image.open(f'{R}/img/{a[0]}.webp').convert('RGBA').crop((a[1], a[2], a[1]+a[3], a[2]+a[4])))
    return a, im[:, :x1] if x1 else im

def bolgeler(im):
    L = im[..., :3].max(2).astype(int); ink = (L < 105) & (im[..., 3] > 120); op = (im[..., 3] > 200) & ~ink
    n, lab, st, _ = cv2.connectedComponentsWithStats(op.astype(np.uint8), connectivity=4)
    return L, ink, lab

def yuzey(w, h): s = cairo.ImageSurface(cairo.FORMAT_ARGB32, w, h); c = cairo.Context(s); c.set_line_cap(1); c.set_line_join(1); return s, c
def dizi(s): a = np.frombuffer(bytes(s.get_data()), np.uint8).reshape(s.get_height(), s.get_stride() // 4, 4)[:, :s.get_width()].astype(np.float32) / 255; return a[..., [2, 1, 0, 3]]

def boya(im, lab, ink, L, parcalar, bitis=None):
    h, w = lab.shape; son = np.zeros((h, w, 4), np.float32); doku = cv2.GaussianBlur(rng.randn(h, w).astype(np.float32), (0, 0), 5); doku = 1 + doku / doku.std() * .012
    kalan = np.zeros((h, w), bool); sil = np.zeros((h, w), np.uint8); koru = np.zeros((h, w), np.uint8)
    for sec, renk, motif, parla in parcalar:
        M = np.zeros((h, w), np.uint8)
        for s in (sec if isinstance(sec, list) else [sec]):
            m = lab == s if isinstance(s, int) else (lab == s[0]) & s[1](np.arange(w)[None, :].repeat(h, 0), np.arange(h)[:, None].repeat(w, 1)); M |= m.astype(np.uint8)
        if bitis is not None and sec is bitis: koru = cv2.dilate(M, K, iterations=4)
        D = cv2.morphologyEx(cv2.copyMakeBorder(M, 9, 9, 9, 9, cv2.BORDER_CONSTANT), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))[9:-9, 9:-9]; sil |= cv2.erode(D, K, iterations=4); D = cv2.dilate(D, K, iterations=2); ys, xs = np.where(M); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max(); bw, bh = x1 - x0, y1 - y0
        S, c = yuzey(w, h); c.set_source_rgb(*hx(renk)); c.paint()
        if motif: c.save(); motif(c, x0, y0, bw, bh); c.restore()
        q = dizi(S)[..., :3]
        kay = lambda dx, dy: cv2.warpAffine(D, np.float32([[1, 0, dx], [0, 1, dy]]), (w, h)); yum = lambda m, s: cv2.GaussianBlur(m.astype(np.float32), (0, 0), s)
        dx, dy = max(3, min(26, bw * .09)), max(2, min(12, bh * .08)); g = yum((D > 0) & (kay(-dx, -dy) == 0), .8)[..., None]; q = q * (1 - g) + (q * np.array([.6, .56, .68])) * g
        i = yum((D > 0) & (kay(max(2, dx * .32), max(2, dy * .4)) == 0), .8)[..., None] * .5; q = q * (1 - i) + i
        if parla:
            S2, c2 = yuzey(w, h); c2.set_source_rgba(1, 1, 1, 1)
            for pts, lw, a in parla:
                c2.set_line_width(lw); c2.set_source_rgba(1, 1, 1, a); c2.move_to(*pts[0]); c2.curve_to(*pts[1], *pts[2], *pts[3]); c2.stroke()
            p = dizi(S2)[..., 3:]; q = q * (1 - p) + p
        q = np.clip(q * doku[..., None], 0, 1); a = cv2.GaussianBlur(D.astype(np.float32), (0, 0), .6)[..., None]; son[..., :3] = son[..., :3] * (1 - a) + q * a; son[..., 3:] = np.maximum(son[..., 3:], a)
    # özgün çizgi üstte kalır; parça içindeki eski desen çizgileri silinir
    yakin = cv2.dilate(ink.astype(np.uint8), K) > 0; a = np.clip((150 - L) / 80., 0, 1) * yakin * (cv2.erode((im[..., 3] > 60).astype(np.uint8), K, iterations=0)) * (1 - cv2.GaussianBlur((sil & ~koru).astype(np.float32), (0, 0), .7)); et = cv2.dilate((son[..., 3] > .02).astype(np.uint8), K, iterations=3); a = (a * et * (im[..., 3] / 255.))[..., None]
    son[..., :3] = son[..., :3] * (1 - a) + np.array(hx('#2b1c3f')) * a; son[..., 3:] = np.maximum(son[..., 3:] * (im[..., 3:] / 255.), a)
    return (np.clip(son, 0, 1) * 255).round().astype(np.uint8)

# ---- desenler ----
def yol(c, pts, kapat=1):
    c.move_to(*pts[0])
    for p in pts[1:]: c.line_to(*p) if len(p) == 2 else c.curve_to(*p)
    if kapat: c.close_path()
def lale(c, x, y, s, r='#e23b32', y_='#1f9a86', sap='#2a55b8'):
    c.save(); c.translate(x, y); c.scale(s, s); c.set_line_width(2.6); c.set_source_rgb(*hx(sap)); c.move_to(0, 4); c.curve_to(2, 16, -2, 24, 0, 34); c.stroke()
    c.set_source_rgb(*hx(y_)); yol(c, [(0, 34), (-16, 28, -18, 14, -17, 6), (-9, 14, -3, 22, 0, 34)]); c.fill(); yol(c, [(0, 34), (16, 28, 18, 14, 17, 6), (9, 14, 3, 22, 0, 34)]); c.fill()
    c.set_source_rgb(*hx(r)); yol(c, [(0, 6), (-14, 5, -13, -10, -9, -24), (-6, -18, -4, -15, -3, -12), (-2, -20, -1, -24, 0, -28), (1, -24, 2, -20, 3, -12), (4, -15, 6, -18, 9, -24), (13, -10, 14, 5, 0, 6)]); c.fill(); c.set_source_rgba(1, 1, 1, .55); c.set_line_width(1.6); c.move_to(-6, -12); c.curve_to(-8, -6, -7, -2, -4, 1); c.stroke(); c.restore()
def nokta(c, x, y, r, f): c.set_source_rgb(*hx(f)); c.arc(x, y, r, 0, 7); c.fill()
def yildiz(c, x, y, r, f='#ffd75e', n=5, d=0, ic=.42):
    c.set_source_rgb(*hx(f)); 
    for i in range(2 * n): a = d - math.pi / 2 + i * math.pi / n; q = r if i % 2 == 0 else r * ic; (c.line_to if i else c.move_to)(x + math.cos(a) * q, y + math.sin(a) * q)
    c.close_path(); c.fill()
def hilal(c, x, y, r, f='#ffd75e'): c.save(); c.set_source_rgb(*hx(f)); c.arc(x, y, r, .75, 5.53); c.curve_to(x - r * .35, y - r * .62, x - r * .35, y + r * .62, x + r * math.cos(.75), y + r * math.sin(.75)); c.fill(); c.restore()
def helezon(c, x, y, r, yon=1, f='#76819e', lw=2.2):
    c.set_source_rgb(*hx(f)); c.set_line_width(lw); t = 0
    for i in range(40): a = i / 39 * 3.6 * math.pi; q = r * (1 - i / 39 * .9); p = (x + yon * math.cos(a) * q, y + math.sin(a) * q); (c.line_to if i else c.move_to)(*p)
    c.stroke()
def tas(c, x, y, r, f='#25a9a0'): nokta(c, x, y, r + 2.6, '#6d7893'); nokta(c, x, y, r, f); c.set_source_rgba(1, 1, 1, .75); c.arc(x - r * .3, y - r * .35, r * .3, 0, 7); c.fill()
def cekirdek(c, x, y, s=1, d=0): c.save(); c.translate(x, y); c.rotate(d); c.scale(s, s); c.set_source_rgb(*hx('#2b1c3f')); yol(c, [(0, -8), (6, -1, 5, 6, 0, 7), (-5, 6, -6, -1, 0, -8)]); c.fill(); c.set_source_rgba(1, 1, 1, .7); c.arc(-1.4, 1.5, 1.3, 0, 7); c.fill(); c.restore()
def cizgili(c, cx, y0, w, h, n=7, f='#1f6b39', dal=4.5): # karpuz dilimleri: ortadan yanlara kıvrılan dalgalı şeritler
    c.set_source_rgb(*hx(f)); 
    for i in range(n):
        u = (i + .5) / n * 2 - 1; L, R_ = [], []
        for k in range(29): v = k / 28; b = math.sin(v * math.pi) ** .55; x = cx + math.sin(u * 1.35) / math.sin(1.35) * w / 2 * (.42 + .62 * b); g = (w / n * .19) * (.4 + .8 * b) * math.cos(u * 1.1) + math.sin(v * 21 + i * 2) * dal * .5; z = math.sin(v * 17 + i) * dal; L.append((x - g + z, y0 + v * h)); R_.append((x + g + z, y0 + v * h))
        yol(c, L + R_[::-1]); c.fill()

DM, SM, KZ, KP, TB = [kes(a, x) for a, x in (('demlik0', 420), ('semaver', None), ('s_kazan', None), ('s_kepce', None), ('tabak', None))]
MUS = lambda X, Y: (X > 284) & (Y > 379) & ~((X < 294) & (Y < 389) & ((X - 294) ** 2 + (Y - 389) ** 2 > 100)); KULP = lambda X, Y: (X < 58 - (Y - 190) * .125) & (Y < 292)
SEM_KULP = (9, KULP); SEM_MUS = (9, MUS); SEM_GOV = (9, lambda X, Y: ~KULP(X, Y) & ~MUS(X, Y))
P_DM = [([(127, 118), (112, 142), (112, 168), (120, 188)], 13, .5)]; P_SM = [([(82, 196), (62, 250), (70, 330), (104, 398)], 17, .42), ([(116, 188), (100, 250), (104, 330), (128, 410)], 7, .35)]; P_KZ = [([(84, 100), (72, 140), (84, 176), (110, 204)], 20, .4)]; P_KP = [([(20, 318), (26, 334), (36, 342), (48, 346)], 6, .6)]
def halka(cx, cy, dis, ic, orta): # tabak: kenar, ince çizgi, orta
    def f(c, *_):
        for r, y, renk in ((1, 1, dis), (.735, .72, ic), (.70, .68, orta)): c.save(); c.translate(cx, cy); c.scale(167 * r, 49 * y); c.set_source_rgb(*hx(renk)); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore()
    return f
def cevre(n, k=.87): return [(168 + math.cos(i / n * 6.283) * 167 * k, 48 + math.sin(i / n * 6.283) * 47 * k, i) for i in range(n)]

def T_lale():
    k, t, r, z = '#2a55b8', '#2aa79c', '#e23b32', '#fbf4e2'
    def dm(c, *_): [lale(c, x, y, s) for x, y, s in ((238, 150, 1.75), (172, 168, 1.25), (304, 168, 1.25))]; [nokta(c, x, y, 4.2, k) for x, y in ((205, 116), (271, 116), (205, 226), (271, 226), (140, 134), (336, 134))]
    def kpk(c, x, y, w, h): [nokta(c, 180 + i * 19, 66 - 4 * math.cos((i - 3) * .5), 5, z) for i in range(7)]
    def sm(c, *_):
        c.set_source_rgb(*hx(k)); c.set_line_width(5)
        for yy in (196, 408): c.move_to(30, yy - 8); c.curve_to(120, yy + 12, 240, yy + 12, 340, yy - 8); c.stroke()
        [lale(c, x, y, s) for x, y, s in ((190, 292, 2.9), (108, 304, 1.9), (268, 304, 1.9))]; [nokta(c, x, y, 5, k) for x, y in ((150, 240), (230, 240), (150, 376), (230, 376))]
    def kz(c, *_):
        [lale(c, 74 + i * 61, 150 + 5 * math.sin(i / 6 * math.pi), 1.45, r, '#7fd0c4', z) for i in range(7)]; c.set_source_rgb(*hx(z)); c.set_line_width(4)
        for yy in (108, 222): c.move_to(40, yy - 6); c.curve_to(160, yy + 10, 350, yy + 10, 480, yy - 6); c.stroke()
    def tb(c, *a): halka(168, 48, k, '#dca32e', z)(c); [nokta(c, x, y, 5.5, z if i % 2 else '#ff6a5a') for x, y, i in cevre(20)]
    dot = lambda c, x, y, w, h: [nokta(c, x + w * (i + .5) / 7, y + h * .5, 5, z) for i in range(7)]
    return [(DM, [(4, z, dm, P_DM), (2, k, kpk, 0), (1, r, 0, 0), (7, t, 0, 0), (5, t, 0, 0), ([6, 17], k, 0, 0), (19, t, 0, 0)]),
      (SM, [(SEM_GOV, z, sm, P_SM), (SEM_KULP, r, 0, 0), (10, r, 0, 0), (SEM_MUS, t, 0, 0), (11, r, 0, 0), (1, t, 0, 0), (6, k, dot, 0), (7, z, lambda c, x, y, w, h: [nokta(c, x + w * (i + .5) / 9, y + h * .52, 5, r if i % 2 else k) for i in range(9)], 0), (8, k, 0, 0), (12, t, 0, 0), (13, k, dot, 0)]),
      (KZ, [(3, k, kz, P_KZ), (1, t, 0, 0), ([4, 5], r, 0, 0)]), (KP, [(4, z, lambda c, *_: [nokta(c, 24 + i * 22, 322 - 5 * math.sin(i / 4 * 3.14) + 6, 4.5, r if i % 2 else k) for i in range(5)], P_KP), (3, '#cfe3e8', 0, 0), (2, k, 0, 0), (1, r, 0, 0)]), (TB, [(1, z, tb, 0)])]

def T_telkari():
    g, k, z, f = '#d3dae6', '#a9b4c9', '#eef2f7', '#25a9a0'
    def dm(c, *_): [helezon(c, x, y, r, s) for x, y, r, s in ((206, 150, 24, 1), (270, 150, 24, -1), (160, 176, 18, 1), (316, 176, 18, -1), (206, 208, 22, -1), (270, 208, 22, 1), (150, 136, 13, -1), (326, 136, 13, 1))]; [tas(c, *q) for q in ((238, 178, 15), (238, 126, 7), (238, 230, 7), (180, 132, 5), (296, 132, 5))]
    def kpk(c, *_): [helezon(c, x, 58, 13, s) for x, s in ((205, 1), (271, -1))]; tas(c, 238, 58, 7)
    def sm(c, *_):
        c.set_source_rgb(*hx('#76819e')); c.set_line_width(4)
        for yy in (196, 262, 346, 404): c.move_to(30, yy - 8); c.curve_to(120, yy + 12, 240, yy + 12, 340, yy - 8); c.stroke()
        for i in range(6): helezon(c, 72 + i * 47, 306 + 6 * math.sin(i / 5 * 3.14), 19, 1 if i % 2 else -1)
        [tas(c, 95.5 + i * 47, 306 + 6 * math.sin((i + .5) / 5 * 3.14), 8) for i in range(5)]; [helezon(c, 86 + i * 52, 230 + 6 * math.sin(i / 4 * 3.14), 15, 1 if i % 2 else -1) for i in range(5)]; [helezon(c, 118 + i * 48, 378 + 5 * math.sin(i / 3 * 3.14), 13, 1 if i % 2 else -1) for i in range(4)]
    def kz(c, *_):
        for i in range(8): helezon(c, 78 + i * 51, 150 + 8 * math.sin(i / 7 * 3.14), 21, 1 if i % 2 else -1, lw=2.6)
        [tas(c, 103.5 + i * 51, 150 + 8 * math.sin((i + .5) / 7 * 3.14), 9, f if i % 2 else '#d8433c') for i in range(7)]; c.set_source_rgb(*hx('#76819e')); c.set_line_width(4)
        for yy in (112, 200): c.move_to(40, yy - 6); c.curve_to(160, yy + 10, 350, yy + 10, 480, yy - 6); c.stroke()
    def tb(c, *_): halka(168, 48, g, '#76819e', z)(c); [tas(c, x, y, 4.5) if i % 2 else helezon(c, x, y, 7, 1, lw=1.6) for x, y, i in cevre(18)]
    return [(DM, [(4, g, dm, P_DM), (2, k, kpk, 0), (1, f, 0, 0), (7, z, 0, 0), (5, k, 0, 0), ([6, 17], k, 0, 0), (19, k, 0, 0)]),
      (SM, [(SEM_GOV, g, sm, P_SM), (SEM_KULP, k, 0, 0), (10, k, 0, 0), (SEM_MUS, k, 0, 0), (11, f, 0, 0), (1, z, 0, 0), (6, g, lambda c, x, y, w, h: [helezon(c, x + w * q, y + h * .5, 15, s) for q, s in ((.28, 1), (.72, -1))], 0), (7, k, lambda c, x, y, w, h: [tas(c, x + w * (i + .5) / 5, y + h * .52, 7) for i in range(5)], 0), (8, z, 0, 0), (12, k, 0, 0), (13, g, lambda c, x, y, w, h: [helezon(c, x + w * (i + .5) / 5, y + h * .5, 13, 1 if i % 2 else -1) for i in range(5)], 0)]),
      (KZ, [(3, g, kz, P_KZ), (1, z, 0, 0), ([4, 5], k, 0, 0)]), (KP, [(4, g, lambda c, *_: [helezon(c, 34 + i * 34, 324, 11, 1 if i % 2 else -1, lw=1.8) for i in range(3)], P_KP), (3, '#8d99b3', 0, 0), (2, k, 0, 0), (1, f, 0, 0)]), (TB, [(1, z, tb, 0)])]

def T_gece():
    k, m, a, z = '#2f2b7a', '#4a3fa0', '#f2b93b', '#ffe9a8'
    serp = lambda c, L: [yildiz(c, x, y, r, a if r > 6 else z, 5, d) for x, y, r, d in L]
    def dm(c, *_): hilal(c, 244, 172, 34); serp(c, [ (176, 140, 10, 0), (304, 138, 11, .3), (170, 200, 12, .4), (308, 202, 9, 0), (238, 118, 7, 0), (146, 168, 5, 0), (206, 232, 6, .2), (276, 230, 6, 0), (334, 168, 5, 0), (204, 124, 4, 0), (272, 122, 4, 0)])
    def kpk(c, *_): serp(c, [(238, 56, 12, 0), (204, 62, 6, .2), (272, 62, 6, 0), (222, 40, 4, 0), (254, 40, 4, 0)])
    def sm(c, *_):
        c.set_source_rgb(*hx(a)); c.set_line_width(5)
        for yy in (196, 408): c.move_to(30, yy - 8); c.curve_to(120, yy + 12, 240, yy + 12, 340, yy - 8); c.stroke()
        hilal(c, 196, 304, 54); serp(c, [ (96, 250, 13, 0), (278, 246, 14, .3), (92, 344, 11, .4), (276, 356, 12, 0), (150, 230, 7, 0), (222, 226, 6, 0), (132, 384, 7, .2), (236, 384, 6, 0), (70, 300, 6, 0), (300, 300, 6, 0)])
    def kz(c, *_): [(hilal(c, 76 + i * 60, 154, 20) if i % 2 else yildiz(c, 76 + i * 60, 154, 19, a, 5, .1 * i)) for i in range(7)]; serp(c, [(106 + i * 60, 124 + 60 * (i % 2), 6, 0) for i in range(6)] + [(106 + i * 60, 184 - 60 * (i % 2), 4.5, 0) for i in range(6)]); c.set_source_rgb(*hx(a)); c.set_line_width(4); c.move_to(40, 218); c.curve_to(160, 234, 350, 234, 480, 218); c.stroke()
    def tb(c, *_): halka(168, 48, k, a, '#f7efd8')(c); [yildiz(c, x, y, 7 if i % 2 else 4.5, a if i % 2 else z) for x, y, i in cevre(18)]
    st = lambda n, r=6: lambda c, x, y, w, h: [yildiz(c, x + w * (i + .5) / n, y + h * .52, r, a) for i in range(n)]
    return [(DM, [(4, k, dm, P_DM), (2, m, kpk, 0), (1, a, 0, 0), (7, a, 0, 0), (5, a, 0, 0), ([6, 17], a, 0, 0), (19, a, 0, 0)]),
      (SM, [(SEM_GOV, k, sm, P_SM), (SEM_KULP, a, 0, 0), (10, a, 0, 0), (SEM_MUS, a, 0, 0), (11, '#e2574c', 0, 0), (1, a, 0, 0), (6, m, st(3, 9), 0), (7, a, 0, 0), (8, m, st(7), 0), (12, a, 0, 0), (13, k, st(5, 9), 0)]),
      (KZ, [(3, k, kz, P_KZ), (1, a, 0, 0), ([4, 5], a, 0, 0)]), (KP, [(4, m, lambda c, *_: serp(c, [(38, 324, 8, 0), (70, 330, 9, .2), (102, 322, 7, 0)]), P_KP), (3, '#6a62b8', 0, 0), (2, a, 0, 0), (1, '#e2574c', 0, 0)]), (TB, [(1, k, tb, 0)])]

def T_karpuz():
    y, d, r, z = '#58b152', '#1f6b39', '#f0574f', '#e4f3bf'
    dm = lambda c, *_: cizgili(c, 238, 92, 262, 182, 7)
    def sm(c, *_):
        cizgili(c, 190, 162, 296, 294, 7, dal=6); c.set_source_rgb(*hx(z)); c.rectangle(0, 0, 1, 1); c.move_to(20, 262); c.curve_to(120, 288, 250, 288, 350, 262); c.line_to(350, 348); c.curve_to(250, 370, 120, 370, 20, 348); c.close_path(); c.fill()
        c.set_source_rgb(*hx(r)); c.move_to(20, 272); c.curve_to(120, 298, 250, 298, 350, 272); c.line_to(350, 338); c.curve_to(250, 360, 120, 360, 20, 338); c.close_path(); c.fill(); [cekirdek(c, 74 + i * 38, 312 + 9 * math.sin(i / 6 * 3.14) + (-9 if i % 2 else 9), 1.35, .3 * (-1) ** i) for i in range(7)]
    def kz(c, *_): cizgili(c, 257, 50, 430, 222, 9, dal=6)
    def tb(c, *_): halka(168, 48, d, z, r)(c); c.save(); c.translate(168, 48); c.scale(167 * .93, 47 * .9); c.set_line_width(.055); c.set_source_rgb(*hx(y)); c.arc(0, 0, 1, 0, 7); c.stroke(); c.restore(); c.save(); c.translate(168, 48); c.scale(167 * .8, 49 * .78); c.set_source_rgb(*hx(z)); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); c.save(); c.translate(168, 48); c.scale(167 * .72, 49 * .69); c.set_source_rgb(*hx(r)); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); [cekirdek(c, 168 + math.cos(i / 12 * 6.283) * 96, 48 + math.sin(i / 12 * 6.283) * 25, .8, i) for i in range(12)]
    ck = lambda n, s=1: lambda c, x, y_, w, h: [cekirdek(c, x + w * (i + .5) / n, y_ + h * (.42 if i % 2 else .62), s, .3 * (-1) ** i) for i in range(n)]
    return [(DM, [(4, y, dm, P_DM), (2, r, ck(6, 1.1), 0), (1, d, 0, 0), (7, z, 0, 0), (5, z, 0, 0), ([6, 17], d, 0, 0), (19, d, 0, 0)]),
      (SM, [(SEM_GOV, y, sm, P_SM), (SEM_KULP, d, 0, 0), (10, d, 0, 0), (SEM_MUS, z, 0, 0), (11, r, 0, 0), (1, z, 0, 0), (6, r, ck(4, 1.3), 0), (7, z, 0, 0), (8, d, 0, 0), (12, z, 0, 0), (13, y, lambda c, x, y_, w, h: cizgili(c, x + w / 2, y_ - 10, w * 1.05, h + 20, 7), 0)]),
      (KZ, [(3, y, kz, P_KZ), (1, z, 0, 0), ([4, 5], d, 0, 0)]), (KP, [(4, r, ck(4), P_KP), (3, '#c93f3b', 0, 0), (2, d, 0, 0), (1, y, 0, 0)]), (TB, [(1, r, tb, 0)])]

AD = ['demlik', 'semaver', 's_kazan', 's_kepce', 'tabak']; satir = []
for ad, f in (('lale', T_lale), ('telkari', T_telkari), ('gece', T_gece), ('karpuz', T_karpuz)):
    L_ = []
    for n, ((a, im), par) in zip(AD, f()):
        L, ink, lab = bolgeler(im); q = boya(im, lab, ink, L, par, SEM_MUS); ys, xs = np.where(q[..., 3] > 8); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1; L_.append((n, q[y0:y1, x0:x1], a[5] + int(x0), a[6] + int(y0)))
    L_.sort(key=lambda t: -t[1].shape[0]); W, x, y, rh, yer = 1000, 2, 2, 0, []
    for n, q, ax, ay in L_:
        h, w = q.shape[:2]
        if x + w + 2 > W: x = 2; y += rh + 4; rh = 0
        yer.append((n, q, x, y, ax, ay)); x += w + 4; rh = max(rh, h)
    o = np.zeros((y + rh + 2, W, 4), np.uint8)
    for n, q, X, Y, ax, ay in yer: h, w = q.shape[:2]; o[Y:Y+h, X:X+w] = q; satir.append(f'"{n}@{ad}":["takim_{ad}",{X},{Y},{w},{h},{ax},{ay}],')
    Image.fromarray(o).save(f'{R}/img/takim_{ad}.webp', quality=88, method=6)
a, im = DM; L, ink, lab = bolgeler(im); M = np.isin(lab, [4, 2, 1, 7, 5, 6, 17, 19]).astype(np.uint8); M = cv2.dilate(M, K, iterations=4) * (im[..., 3] > 0) * (~cv2.dilate(np.isin(lab, [3, 8, 9, 10, 11, 13]).astype(np.uint8), K, iterations=3).astype(bool)); q = im.copy(); q[..., 3] = q[..., 3] * M; ys, xs = np.where(q[..., 3] > 8); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
o = np.zeros((y1 - y0 + 4, x1 - x0 + 4, 4), np.uint8); o[2:-2, 2:-2] = q[y0:y1, x0:x1]; Image.fromarray(o).save(f'{R}/img/takim_mahalle.webp', quality=88, method=6); satir.append(f'"demlik@mahalle":["takim_mahalle",2,2,{x1-x0},{y1-y0},{a[5]+int(x0)},{a[6]+int(y0)}],')
s = re.sub(r'"[a-z_]+@[a-z]+":\[.*?\],\n', '', HS); i = s.index('const HARITA = {') + len('const HARITA = {'); s = s[:i] + '\n' + '\n'.join(satir) + s[i:].lstrip('\n').join(['\n', '']); open(f'{R}/harita.js', 'w').write(s)
