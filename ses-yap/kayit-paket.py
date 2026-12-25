# Gerçek kayıtları (CC0) keser, "hu" korosunu üretir, hepsini kayitlar.js içine koyar.
# Kullanım: python3 ses-yap/kayit-paket.py <game-sfx klasörü>   (github.com/ChrisWu132/game-sfx)
import base64, json, os, subprocess, sys
import numpy as np
SR = 32000; K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = os.path.join(sys.argv[1], 'public/sounds'); R = np.random.default_rng(7); CIK = {}
def oku(y): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(D, y + '.mp3'), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float)
def suz(x, al=0, ust=0, n=2): # yumuşak alt/üst kesme
    X = np.fft.rfft(np.r_[x, np.zeros(SR // 4)]); f = np.fft.rfftfreq(len(x) + SR // 4, 1 / SR)
    if al: X *= 1 / np.sqrt(1 + (al / np.maximum(f, 1)) ** (2 * n))
    if ust: X *= 1 / np.sqrt(1 + (f / ust) ** (2 * n))
    return np.fft.irfft(X)[:len(x)]
def kirp(x, sure=None, bas=.02): # baştaki sessizliği at, sonu yumuşat
    i = np.argmax(np.abs(x) > bas * np.abs(x).max()); x = x[max(0, i - 24):]
    if sure: x = x[:int(sure * SR)]
    x = x.copy(); n = min(len(x) // 3, int(.06 * SR)); x[-n:] *= np.cos(np.linspace(0, np.pi / 2, n)) ** 2; x[:16] *= np.linspace(0, 1, 16); return x
def koy(ad, x, tepe=.8, kbps=64): CIK.setdefault(ad, []).append((x / np.abs(x).max() * tepe, kbps))

for i in range(4): koy('dokun', kirp(suz(oku('impact-sounds/impactWood_light_00%d' % i), 160, 3600), .12))
for i in (0, 1, 3, 4): koy('tahta', kirp(oku('impact-sounds/impactWood_medium_00%d' % i), .3))
# tek tek bozuk para tıngırtıları: avuçtaki paralardan vuruş vuruş kesilir
for y in ('rpg-audio/handleCoins', 'rpg-audio/handleCoins2'):
    x = oku(y); n = SR // 200; e = np.array([np.abs(x[i:i + n]).max() for i in range(0, len(x) - n, n)]); son = -99
    for i in range(1, len(e)):
        if e[i] > .3 * e.max() and e[i] > 1.7 * e[i - 1] and i - son > 11 and len(CIK.get('para', [])) < 7: son = i; koy('para', kirp(suz(x[max(0, i * n - 40):i * n + int(.19 * SR)], 900)), .75)
koy('avuc', kirp(oku('rpg-audio/handleCoins'), .8))
for i in (0, 1, 2, 4): koy('cam', kirp(suz(oku('impact-sounds/impactGlass_light_00%d' % i), 500), .3))
for i in (1, 2, 3, 4): koy('porselen', kirp(oku('freesound/porcelain-%d' % i), .5))
for i in (0, 2): koy('tabak', kirp(oku('impact-sounds/impactPlate_light_00%d' % i), .5))
for i in (1, 2, 3): koy('sayfa', kirp(oku('opengameart/page_turn-%d' % i), .7))
koy('kepenk', kirp(oku('opengameart/chain-1'), .5)); koy('metal', kirp(oku('impact-sounds/impactMetal_medium_001'), .4)); koy('metal', kirp(oku('impact-sounds/impactPlate_heavy_001'), .6))
koy('kapan', kirp(oku('rpg-audio/doorClose_1'), .65)); koy('mandal', kirp(oku('rpg-audio/metalLatch'), .25)); koy('mandal', kirp(oku('rpg-audio/metalClick'), .4))
koy('kumas', kirp(oku('rpg-audio/cloth2'), .4)); koy('kumas', kirp(oku('rpg-audio/cloth3'), .45))
koy('sap', kirp(oku('opengameart/splash-4'), .5)); koy('sap', kirp(oku('opengameart/splash-5'), .5))
for i in (1, 2, 3): koy('miyav', kirp(oku('opengameart/cat-%d' % i), 1.1))
koy('deri', kirp(suz(oku('impact-sounds/impactSoft_heavy_001'), 55, 1500), .4)); koy('deri', kirp(suz(oku('impact-sounds/impactPunch_medium_002'), 70, 1300), .35)); koy('kasnak', kirp(suz(oku('impact-sounds/impactWood_light_003'), 300, 5200), .13))
# çay: gerçek demlik kaydının düzgün akan orta bölümü, ucu ucuna eklenir (döngü)
c = oku('opengameart/pour-2'); n = SR // 10; e = np.array([np.sqrt((c[i:i + n] ** 2).mean()) for i in range(0, len(c) - n, n)]); print('çay kaydı %.2f sn' % (len(c) / SR), np.round(e, 3).tolist())
L = min(len(e) - 1, 18); b = min(range(1, max(2, len(e) - L)), key=lambda i: e[i:i + L].std() / e[i:i + L].mean()); s = c[b * n:(b + L) * n].copy(); g = np.interp(np.arange(len(s)), np.arange(L) * n + n / 2, e[b:b + L]); s *= np.median(g) / np.maximum(g, .25 * np.median(g)); u = int(.25 * SR); w = np.linspace(0, np.pi / 2, u); s[:u] = s[:u] * np.sin(w) + s[-u:] * np.cos(w); koy('akis', s[:-u], .7)

koy('can', kirp(oku('opengameart/ding-1'), 1.2), .6)
# kanun: çekilen telin fiziksel modeli (Karplus-Strong), üç tel azıcık farklı akortlu; re4
def tel(f, sure, parlak):
    n = int(sure * SR); N = SR / f; m = int(N); fr = N - m - .5; b = suz(R.uniform(-1, 1, m), 0, parlak); b -= np.roll(b, int(m * .13)); y = np.zeros(n + m + 2); y[:m] = b
    if fr < 0: m -= 1; fr += 1
    for i in range(m + 2, n + m): g = i - m; a = y[g] * (1 - fr) + y[g - 1] * fr; c_ = y[g - 1] * (1 - fr) + y[g - 2] * fr; y[i] = .9965 * (.62 * a + .38 * c_) if i >= int(N) else y[i]
    return y[:n]
for q in (5200, 4200): koy('kanun', kirp(sum(tel(293.66 * d, 1.3, q) for d in (1, 1.0022, .9981)), 1.25), .7, 56)

# ---- HU: erkek sesleri tek tek üretilir (gırtlak titreşimi + nefes, "u" ağız biçimi), oda yankısıyla toplanır ----
FU = [(310, 75, 1), (690, 95, .55), (2250, 180, .07), (3150, 260, .035)]
def agiz(f, k=1.0, ac=0.0): # ağız boşluğunun f frekansını ne kadar geçirdiği; ac: "h"den "u"ya geçerken ağız daha açık
    y = 0
    for F, B, A in FU: F = F * k * (1 + .35 * ac); y = y + A / np.sqrt(((f / F) ** 2 - 1) ** 2 + (f * B / F ** 2) ** 2) * (B / F)
    return y
def yavas(n, hiz, s): m = int(n / SR * hiz) + 3; return np.interp(np.linspace(0, m - 1, n), np.arange(m), R.normal(0, s, m))
def ses(sure, f0, k, nefes, kisik): # tek kişi
    n = int(sure * SR); t = np.arange(n) / SR; at, dus = .075, min(.24, sure * .4)
    z = np.clip((t - .03) / at, 0, 1) ** 1.3 * np.clip((sure - t) / dus, 0, 1) ** 1.4; ac = np.exp(-t / .07)
    f = f0 * (1 - .07 * np.exp(-t / .05) - .035 * (t / sure) ** 2) * (1 + yavas(n, 7, .006) + yavas(n, 60, .003)); p = 2 * np.pi * np.cumsum(f) / SR; y = np.zeros(n)
    for h in range(1, int(4200 / f0)): y += h ** -1.05 * agiz(h * f, k, ac) * np.sin(h * p + R.uniform(0, .5)) 
    y *= z * (1 + yavas(n, 45, .09)); y /= np.sqrt((y ** 2).mean()) + 1e-9
    g = R.normal(0, 1, n); G = np.fft.rfft(g); q = np.fft.rfftfreq(n, 1 / SR); g = np.fft.irfft(G * (agiz(np.maximum(q, 1), k * 1.12, .3) + .035 * np.exp(-((q - 1500) / 1400) ** 2)), n)
    hz = np.clip(t / .035, 0, 1) * (np.exp(-(t / .11) ** 2) + .32 * np.clip((sure - t) / dus, 0, 1)); g *= hz; g /= np.sqrt((g ** 2).mean()) + 1e-9
    return (1 - kisik) * y + nefes * g
def koro(sure, kac, nefes, kisik, dagil): # kalabalık; perdeler: re, kalın re, la
    T = int((sure + .55) * SR); o = np.zeros(T)
    for i in range(kac):
        f0 = [146.8, 146.8, 110.0, 146.8, 73.4 * 2, 98.0 * 1.123][i % 6] * 2 ** (R.normal(0, 14) / 1200); 
        if i % 5 == 4: f0 /= 2
        v = ses(sure * R.uniform(.9, 1.05), f0, R.uniform(.92, 1.08), nefes * R.uniform(.7, 1.3), kisik); a = int(max(0, R.normal(dagil * 1.6, dagil)) * SR); m = min(len(v), T - a); o[a:a + m] += v[:m] * R.uniform(.6, 1)
    ir = R.normal(0, 1, int(.5 * SR)) * np.exp(-np.arange(int(.5 * SR)) / (.13 * SR)); ir = suz(ir, 150, 2600); ir /= np.sqrt((ir ** 2).sum()); N = len(o) + len(ir)
    y = np.fft.irfft(np.fft.rfft(o, N) * np.fft.rfft(ir, N), N)[:len(o)]; return kirp(suz(o + .5 * y, 60, 6500), bas=.004)
for _ in range(3): koy('huAz', koro(.5, 4, .85, .45, .014), .8, 56)
for _ in range(3): koy('huCok', koro(.56, 22, .38, 0, .022), .8, 64)
koy('huUzun', koro(3.1, 20, .3, 0, .03), .8, 64)
# nefes alış: burundan içeri çekilen hava
for _ in range(2):
    n = int(.42 * SR); t = np.linspace(0, 1, n); o = np.zeros(n)
    for i in range(7): g = R.normal(0, 1, n); q = np.fft.rfftfreq(n, 1 / SR); m = R.uniform(1300, 2100); g = np.fft.irfft(np.fft.rfft(g) * (np.exp(-((q - m) / 520) ** 2) + .4 * np.exp(-((q - 2.3 * m) / 700) ** 2)), n); o += g * np.sin(np.pi * np.clip(t * R.uniform(.9, 1.15), 0, 1) ** 1.5) ** 1.6
    koy('al', kirp(o), .7, 48)

# halile ve def zilleri: birbirine oransız kısmi titreşimlerden pirinç zil
n = int(1.9 * SR); t = np.arange(n) / SR; o = np.zeros(n)
for i in range(70): f = 380 * 24 ** R.uniform(0, 1); o += np.sin(2 * np.pi * f * t + R.uniform(0, 6)) * np.exp(-t / (.75 * (900 / f) ** .45)) * R.uniform(.3, 1) * min(1, f / 1500)
h = suz(R.normal(0, 1, n), 3500, 11000) * np.exp(-t / .16); koy('zil', kirp((o / np.abs(o).max() + .3 * h / np.abs(h).max()) * np.clip(t / .002, 0, 1)), .7, 56)

koy('alkis', kirp(oku('opengameart/applause-1'), 2.6), .7, 48)

# ---- HAYY, EYY, HIMM: aynı erkek korosu, ağız biçimi söz boyunca değişir (a -> y, e -> y, ı -> m) ----
AGIZ = {'a': [(720, 110, 1), (1180, 110, .75), (2500, 170, .25), (3300, 250, .1)], 'e': [(470, 80, 1), (1850, 120, .42), (2550, 170, .25), (3400, 260, .1)], 'y': [(295, 65, 1), (2100, 130, .3), (2850, 180, .2), (3500, 260, .08)], 'ı': [(350, 80, 1), (1350, 120, .3), (2300, 170, .12), (3200, 250, .05)], 'm': [(245, 60, 1), (1050, 220, .07), (2200, 260, .035), (3000, 320, .015)]}
def yolda(f, k, t, yol): # yol: [(sn, ses)...]; aradaki sürede ağız birinden öbürüne kayar
    T_ = [a for a, _ in yol]; y = 0
    for j in range(4):
        F, B, A = (np.interp(t, T_, [AGIZ[s][j][q] for _, s in yol]) for q in range(3)); F = F * k; y = y + A / np.sqrt(((f / F) ** 2 - 1) ** 2 + (f * B / F ** 2) ** 2) * (B / F)
    return y
def soz1(sure, f0, k, nefes, kisik, yol, h_):
    n = int(sure * SR); t = np.arange(n) / SR; at, dus = .06, min(.26, sure * .4); z = np.clip((t - .025) / at, 0, 1) ** 1.3 * np.clip((sure - t) / dus, 0, 1) ** 1.4
    f = f0 * (1 - .06 * np.exp(-t / .05) - .03 * (t / sure) ** 2) * (1 + yavas(n, 7, .006) + yavas(n, 60, .003)); p = 2 * np.pi * np.cumsum(f) / SR; y = np.zeros(n)
    for h in range(1, int(4600 / f0)): y += h ** -1.12 * yolda(h * f, k, t, yol) * np.sin(h * p + R.uniform(0, .5))
    y *= z * (1 + yavas(n, 45, .09)); y /= np.sqrt((y ** 2).mean()) + 1e-9; G = np.fft.rfft(R.normal(0, 1, n)); q = np.maximum(np.fft.rfftfreq(n, 1 / SR), 1); g = 0
    for u in (0, .5, 1): w = np.clip(1 - np.abs(t / sure - u) * 2, 0, 1); g = g + w * np.fft.irfft(G * (yolda(q, k * 1.1, np.full(len(q), u * sure), yol) + .03 * np.exp(-((q - 1500) / 1400) ** 2)), n)
    g *= np.clip(t / .03, 0, 1) * (h_ * np.exp(-(t / .1) ** 2) + .3 * np.clip((sure - t) / dus, 0, 1)); g /= np.sqrt((g ** 2).mean()) + 1e-9; return (1 - kisik) * y + nefes * g
def koro2(sure, kac, nefes, kisik, dagil, yol, h_=1):
    T = int((sure + .55) * SR); o = np.zeros(T)
    for i in range(kac):
        f0 = [146.8, 146.8, 110.0, 146.8, 146.8, 110.0][i % 6] * 2 ** (R.normal(0, 14) / 1200) / (2 if i % 5 == 4 else 1); v = soz1(sure * R.uniform(.92, 1.05), f0, R.uniform(.92, 1.08), nefes * R.uniform(.7, 1.3), kisik, yol, h_); a = int(max(0, R.normal(dagil * 1.6, dagil)) * SR); m = min(len(v), T - a); o[a:a + m] += v[:m] * R.uniform(.6, 1)
    ir = R.normal(0, 1, int(.5 * SR)) * np.exp(-np.arange(int(.5 * SR)) / (.13 * SR)); ir = suz(ir, 150, 2600); ir /= np.sqrt((ir ** 2).sum()); N = len(o) + len(ir); return kirp(suz(o + .5 * np.fft.irfft(np.fft.rfft(o, N) * np.fft.rfft(ir, N), N)[:len(o)], 60, 6500), bas=.004)
for ad, kisa, uzun, h_, nf in (('hay', [(0, 'a'), (.24, 'a'), (.42, 'y')], [(0, 'a'), (.55, 'a'), (1.1, 'y')], 1, 1), ('ey', [(0, 'e'), (.2, 'e'), (.4, 'y')], [(0, 'e'), (.45, 'e'), (1.0, 'y')], .3, .7), ('mim', [(0, 'ı'), (.1, 'ı'), (.2, 'm')], [(0, 'ı'), (.16, 'ı'), (.34, 'm')], .7, .5)):
    for _ in range(2): koy(ad + 'Az', koro2(.52, 4, .8 * nf, .4, .014, kisa, h_), .8, 56)
    for _ in range(3): koy(ad + 'Cok', koro2(.6, 22, .34 * nf, 0, .022, kisa, h_), .8, 64)
    koy(ad + 'Uzun', koro2(3.1, 20, .26 * nf, 0, .03, uzun, h_), .8, 64)

J = {}; top = 0
for ad, l in CIK.items():
    for x, kb in l:
        x = np.r_[np.zeros(int(.03 * SR)), x, np.zeros(int(.03 * SR))]; m = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '%dk' % kb, '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
        J.setdefault(ad, []).append(base64.b64encode(m).decode()); top += len(m)
open(os.path.join(K, 'kayitlar.js'), 'w').write('// Gerçek ses kayıtları (CC0: Kenney, OpenGameArt, Freesound) ve üretilmiş zikir korosu. ses-yap/kayit-paket.py yazar, elle değiştirilmez.\nconst KAYITLAR = ' + json.dumps(J, separators=(',', ':')) + ';\n')
print({k: [round(len(x) / SR, 2) for x, _ in v] for k, v in CIK.items()}, top // 1024, 'KB')
