# Resimlerin içindeki Türkçe yazıların İngilizcesi: tabelalar, kavanoz etiketi, tezgâh kartları. Yazının yeri kendi zemininin yandaki şeridiyle kapanır, üstüne İngilizcesi yazılır.
# Oyun yerelde açıkken: python3 dil/resim.py http://localhost:8123/murit-repo/   (sonuç en/img/, dil/uret.js'ten sonra çalıştırılır)
import sys, os, io, base64, json; from playwright.sync_api import sync_playwright; from PIL import Image
INK, KIR = '#2a1c3a', '#c8262b'; T = {}
def ek(f, kutu, sat, r=0, serit=None): T.setdefault(f, []).append([kutu, sat, r, serit])  # kutu: kapanacak yer; sat: [yazı, punto, renk, x, y]
for k, w, t in (('baharat', 116, 'Spices'), ('manav', 82, 'Grocer'), ('terzi', 62, 'Tailor'), ('saat', 76, 'Clocks'), ('berber', 98, 'Barber'), ('kasap', 88, 'Butcher')): ek('d_' + k, [542 - w, 264, 542 + w, 329], [[t, 50, '#ffe98f', 542, 312]])
for k, w, t in (('firin', 94, 'Bakery'), ('kitap', 86, 'Books'), ('cicek', 104, 'Flowers'), ('tursu', 120, 'Pickles'), ('kundura', 148, 'Shoes'), ('dondurma', 176, 'Ice Cream'), ('nalbur', 102, 'Hardware'), ('oyuncak', 152, 'Toys')): ek('d_' + k, [542 - w, 266, 542 + w, 336], [[t, 56, '#fff0c4', 542, 316]])
for i in range(5): x = 104 + 250 * i; ek('carsi', [x - 60, 1370, x + 58, 1446], [['Lodge', 35, INK, x, 1402], ['jar', 35, KIR, x - 1, 1437]])
ek('carsi', [1290, 1356, 1600, 1440], [['Closed', 76, '#b8242f', 1446, 1412]], -2)
for x, y, w, t in ((105, 1640, 80, 'chilli'), (258, 1730, 78, 'turmeric'), (844, 1734, 62, 'sumac'), (988, 1640, 44, 'mint')): ek('e_baharat', [x - w, y - 24, x + w, y + 20], [[t, 36, INK, x, y + 6]], -2, '#fffbe4')
for x, t in ((108, 'oranges'), (976, 'aubergines')): ek('e_manav', [x - 82, 2622, x + 78, 2675], [[t, 36, INK, x, 2658]], -2)
ek('e_berber', [95, 1786, 151, 1842], [['lemon', 17, KIR, 123, 1810], ['cologne', 15, KIR, 123, 1834]], 0, '#fffff4')
for i in range(4): x = 294 * i; ek('kisi2', [x + 66, 948, x + 124, 971], [['Ledger', 18, INK, x + 95, 965]], -5, '#fff5dc')
JS = '''async ([src, L]) => { await document.fonts.load('40px "Laila Oyun"'); const i = new Image(); i.src = src; await i.decode(); const v = document.createElement('canvas'); v.width = i.width; v.height = i.height; const g = v.getContext('2d'); g.drawImage(i, 0, 0);
 for (const [[a, b, c, d], S, r, duz] of L) { if (duz) { g.save(); g.translate((a + c) / 2, (b + d) / 2); g.rotate(r * Math.PI / 180); g.fillStyle = duz; g.fillRect((a - c) / 2, (b - d) / 2, c - a, d - b); g.restore(); } else g.drawImage(i, a - 5, b, 4, d - b, a - 1, b, c - a + 2, d - b); for (const [t, z, f, x, y] of S) { g.save(); g.translate(x, y); g.rotate(r * Math.PI / 180); let p = z; do g.font = p-- + 'px "Laila Oyun"'; while (g.measureText(t).width > c - a + (z > 45 ? 26 : 0)); g.textAlign = 'center'; g.fillStyle = f; g.fillText(t, 0, 0); g.restore(); } } return v.toDataURL('image/png'); }'''
os.makedirs('en/img', exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox']); g = b.new_page(); g.add_init_script("localStorage.setItem('murit-dil','tr')"); g.goto(sys.argv[1] + 'index.html'); g.wait_for_function("document.getElementById('acilis').hidden", timeout=60000)
    for f, L in T.items(): im = Image.open(io.BytesIO(base64.b64decode(g.evaluate(JS, [f'img/{f}.webp', L]).split(',')[1]))); im.save(f'en/img/{f}.webp', quality=90, method=6, alpha_quality=95); print(f, im.size, os.path.getsize(f'en/img/{f}.webp') // 1024, os.path.getsize(f'img/{f}.webp') // 1024)
