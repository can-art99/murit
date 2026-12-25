# Gerçek kayıtları (CC0) keser, zikir korosunu ekler, hepsini kayitlar.js içine koyar.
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

# ---- ZİKİR KOROSU: gerçek insan seslerinden kurulmuş topluluklar (nasıl yapıldığı: ses-yap/koro-yap/OKU.md) ----
def flac(y): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', y, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float)
KR = os.path.join(K, 'ses-yap/koro')
def topla(x): # tek tek sivri tepeleri yumuşatır: aynı gürlük, ezilmeyen ses
    n = int(.012 * SR); e = np.sqrt(np.convolve(x * x, np.hanning(n) / np.hanning(n).sum(), 'same')) + 1e-6; m = np.percentile(e, 85); g = np.minimum(1, (m * .8 / e) ** .55); y = x * g; t = 2.6 * np.sqrt((y[np.abs(y) > .02 * np.abs(y).max()] ** 2).mean()); return np.where(np.abs(y) < t, y, np.sign(y) * (t + t * .35 * np.tanh((np.abs(y) - t) / (t * .35))))
for y in sorted(os.listdir(KR)): koy(y.rstrip('.flac0123456789'), topla(flac(os.path.join(KR, y))), .8, 72)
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

J = {}; top = 0
for ad, l in CIK.items():
    for x, kb in l:
        x = np.r_[np.zeros(int(.03 * SR)), x, np.zeros(int(.03 * SR))]; m = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '%dk' % kb, '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
        J.setdefault(ad, []).append(base64.b64encode(m).decode()); top += len(m)
open(os.path.join(K, 'kayitlar.js'), 'w').write('// Gerçek ses kayıtları (CC0: Kenney, OpenGameArt, Freesound) ve zikir korosu (Piper, LibriTTS-R: CC BY 4.0). ses-yap/kayit-paket.py yazar, elle değiştirilmez.\nconst KAYITLAR = ' + json.dumps(J, separators=(',', ':')) + ';\n')
print({k: [round(len(x) / SR, 2) for x, _ in v] for k, v in CIK.items()}, top // 1024, 'KB')
