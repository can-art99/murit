// Öğle sofrasının üç parçası: kepçesi ve buharı ayrılmış kazan, kazandaki yemek, elde tutulan kepçe.
// Diğer çizim dosyalarının yanında çalışır (lib.js, esya3.js, render.js): node sofra-kepce.js → ../out/ham/sofra/*.png, sonra sofra-paket.py
const L = require('./lib'), r = require('./render'), fs = require('fs'); const { ln, sh, fl, el, times, C, R, at, setSeed } = L;
const K = 1.2775, liste = [];                       // kazan oyunda hep bu boyda duruyordu (.73 × 1.75)
function S(ad, f) { L.reset(); L.setView(1080, 2340); fs.mkdirSync('../out/ham/sofra', { recursive: true }); r(L.svg(1080, 2340, f()), `../out/ham/sofra/${ad}.png`, 1080); liste.push({ atlas: 'sofra', ad, ax: 540, ay: 900 }); }
function kazan() { // esya3.js'teki kazanın aynısı; içi boş, buharsız, kepçesiz
  let s = [[-90, 1.0], [-40, 1.3], [16, 1.15], [70, 1.25]].map(([x, k]) => at(x, 6, k, 0, () => sh('-26,0* -34,-26 -14,-46 -10,-74* 8,-54 18,-60* 32,-26 24,0*', { f: C.zin, w: 2.6 }) + sh('-14,0* -18,-18 -4,-30 2,-46* 14,-24 12,0*', { f: C.altinA, w: 0 }))).join('');
  s += ln('-120,0 100,-14', 20, { flat: 1 }) + ln('-120,0 100,-14', 13, { flat: 1, c: '#a76f86' }) + ln('-90,-12 124,2', 20, { flat: 1 }) + ln('-90,-12 124,2', 13, { flat: 1, c: '#c08a9a' });
  s += ln('-150,-176 -190,-170 -188,-126 -152,-122', 15, { flat: 1 }) + ln('-150,-176 -190,-170 -188,-126 -152,-122', 8, { flat: 1, c: C.altin }) + ln('150,-176 190,-170 188,-126 152,-122', 15, { flat: 1 }) + ln('150,-176 190,-170 188,-126 152,-122', 8, { flat: 1, c: C.altin });
  s += sh('-150,-206* -166,-130 -140,-66 -80,-34 80,-34 140,-66 166,-130 150,-206*', { f: C.bak, sd: [C.bakK, -30, -12], hl: [C.bakA, 14, 6], in: () => fl('-132,-190 -112,-194 -116,-120 -96,-74 -126,-100 -142,-140', '#ffd9b8', .8) + times(15, i => { const x = -154 + i * 22; return ln(`${x - 9},${-150 + 14 * (1 - (x / 160) ** 2)} ${x},${-162 + 14 * (1 - (x / 160) ** 2)} ${x + 9},${-150 + 14 * (1 - (x / 160) ** 2)}`, 3.4, { c: '#8a3a1a' }); }) + ln('-170,-134 0,-114 170,-134', 3, { c: '#8a3a1a', flat: 1 }) });
  s += sh(el(0, -206, 160, 32), { f: C.bak, w: 3.4, hl: [C.bakA, 0, 6] });
  return s + sh(el(0, -204, 140, 24), { f: '#8a3a1a', w: 3, sd: ['#6a2416', 0, 16] });
}
const corba = () => { setSeed(31); return fl(el(0, 0, 140, 24), '#ffd08a') + fl(el(0, 2.4, 139, 23), '#f0b25a') + times(30, () => { const u = R(-1, 1), v = R(-.82, .82), k = Math.sqrt(1 - v * v); return sh(el(u * k * 124, v * 20, R(6, 9), R(4, 6)), { f: ['#fff0c9', '#a23a5e', '#e8cfa6', '#7fb84e'][(u * 40 + 40 | 0) % 4], w: 1.6 }); }); };
function kepce() { // çapa: ağzın ortası
  let s = ln('58,-6 88,-70 118,-160 146,-262', 19, { flat: 1 }) + ln('58,-6 88,-70 118,-160 146,-262', 11, { flat: 1, c: C.saf }) + sh(el(148, -268, 14, 13), { f: C.zin, w: 3.2, hl: [C.zinA, 4, 4] });
  s += sh('-68,0* -66,34 -44,64 0,74 44,64 66,34 68,0*', { f: '#e8eef4', w: 3.8, sd: ['#a9b6cc', -13, -8], hl: ['#ffffff', 8, 4], in: () => fl('-46,24 -36,22 -30,44 -14,58 -34,52', '#ffffff', .9) });
  s += sh(el(0, 0, 68, 19), { f: '#8d9ab4', w: 3.6, sd: ['#66718f', 0, 7], hl: ['#dfe6ee', 0, -3] });
  return s + sh(el(62, -4, 7, 7), { f: C.zin, w: 2.4 });
}
S('s_kazan', () => at(540, 900, K, 0, kazan)); S('s_corba', () => at(540, 900, K, 0, corba)); S('s_kepce', () => at(540, 900, 1, 0, kepce));
fs.writeFileSync('../out/ham/liste.json', JSON.stringify(liste));
