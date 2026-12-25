// CÜZDAN: cebe konan para burada birikir. Yarın için bir şey alınır ya da mürit süslenir.
const keyif = id => S.keyif[id] === S.gun;               // dün gece alındı, bugün işliyor
const kilik = id => S.takiliKilik.includes(id);
const Cuzdan = {
  uy: 0, uyT: '',
  R(y, h, i) { const s = Math.min(1, h / 1640); return { x: 540, y: y + (330 + i * 132) * s, h: 122 * s, s }; },
  K(y, h, i) { const s = Math.min(1, h / 1640); return { x: 201 + i * 226, y: y + 1200 * s, s }; },
  hangi(p, y, h) { const Z = AYAR.cuzdan; for (let i = 0; i < Z.yarin.length; i++) { const r = this.R(y, h, i); if (p.x > 90 && p.x < 990 && Math.abs(p.y - r.y) < r.h / 2) return '#' + Z.yarin[i][0]; } for (let i = 0; i < Z.kilik.length; i++) { const k = this.K(y, h, i); if (Math.abs(p.x - k.x) < 116 && p.y > k.y - 80 * k.s && p.y < k.y + 200 * k.s) return '#' + Z.kilik[i][0]; } return null; },
  tak(id) {
    const Z = AYAR.cuzdan, a = Z.yarin.find(q => q[0] === id), k = Z.kilik.find(q => q[0] === id);
    if (k && S.kilik.includes(id)) { S.takiliKilik = kilik(id) ? S.takiliKilik.filter(q => q !== id) : [...S.takiliKilik, id]; Ses.tikir(1); Kayit.yaz(); return; }
    if (a && S.keyif[id] === S.gun + 1) return; const f = (a || k)[2]; if (S.cuzdan < f) { this.uyT = `${tl(f - S.cuzdan)} eksik. Cebine para koydukça dolar.`; this.uy = performance.now(); Ses.burus(); return; }
    S.cuzdan -= f; Ses.para(3); if (k) { S.kilik.push(id); S.takiliKilik.push(id); } else { S.keyif[id] = S.gun + 1; if (id === 'lokum') for (const e in S.guven) S.guven[e] = kisit(S.guven[e] + Z.guven, 5, 100); if (id === 'gizli') Metre.it(Z.mm); } Ses.sevinc(); Kayit.yaz();
  },
  resim(id, x, y, r) { // yuvarlak resim
    c.save(); c.translate(x, y); cember(0, 0, r, { lokum: '#f9c6c0', helva: '#fbdc8c', fayton: '#8fc4d6', hamam: '#a9dcd6', ziyafet: '#c9b4ea', gizli: '#2b2f7e', gozluk: '#8fc4d6', papyon: '#fbdc8c', gul: '#a9dcd6', kostek: '#c9b4ea' }[id], 4); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); const k = r / 50;
    if (id === 'lokum') sp('lokum', 0, 22 * k, { s: .62 * k }); else if (id === 'helva') sp('tabak', 0, 14 * k, { s: .5 * k }); else if (id === 'ziyafet') { c.restore(); return portre('zengin', x, y, r, { zemin: '#c9b4ea' }); } else if (id === 'gizli') kalp(0, 2, 32 * k, 1); else if (id === 'hamam') bardak(0, 38 * k, .4 * k, { dem: .34, su: .5, kar: 1 });
    else if (id === 'fayton') { c.scale(k, k); c.strokeStyle = Kalem.INK; c.lineWidth = 11; c.beginPath(); c.arc(0, 0, 31, 0, 7); c.stroke(); c.strokeStyle = '#e4472c'; c.lineWidth = 6; c.stroke(); c.lineWidth = 5; for (let i = 0; i < 4; i++) { const u = i * .7854; c.beginPath(); c.moveTo(Math.cos(u) * 28, Math.sin(u) * 28); c.lineTo(-Math.cos(u) * 28, -Math.sin(u) * 28); c.stroke(); } c.fillStyle = Kalem.INK; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.fill(); c.fillStyle = '#ffd34d'; c.beginPath(); c.arc(0, 0, 6.5, 0, 7); c.fill(); }
    else { const o = { gozluk: [0, 0, .5], papyon: [0, 0, .62], gul: [0, 0, 1.15], kostek: [0, -14, .62] }[id]; c.translate(o[0], o[1] * k); c.scale(o[2] * k, o[2] * k); KILIK[id](); } c.restore();
  },
  ciz(y, h, b) {
    const Z = AYAR.cuzdan, s = Math.min(1, h / 1640); yaz('Cüzdanım', 540, y + 112 * s, 66 * s, { c: '#1b2f73' }); yaz(tl(S.cuzdan), 540, y + 178 * s, 54 * s, { f: 'sayi', c: '#8a3b1c' });
    const u = this.uy && performance.now() - this.uy < 2600; yaz(u ? this.uyT : 'Cebine koyduğun para burada birikir', 540, y + 228 * s, 32 * s, { f: 'govde', c: u ? '#ab2830' : '#7a5a3a' });
    Z.yarin.forEach(([id, ad, f, t], i) => { const r = this.R(y, h, i), al = S.keyif[id] === S.gun + 1, on = b === '#' + id; c.save(); if (on) c.globalAlpha *= .7; c.fillStyle = al ? '#d8ecdf' : '#fff8e6'; c.strokeStyle = al ? '#2a8f8a' : '#dcae3f'; c.lineWidth = 4; c.beginPath(); c.roundRect(96, r.y - r.h / 2, 888, r.h, 24); c.fill(); c.stroke(); this.resim(id, 164, r.y, 46 * s); yaz(ad, 228, r.y - 8 * s, 39 * s, { a: 'left' }); yaz(t, 228, r.y + 33 * s, 29 * s, { a: 'left', f: 'govde', c: '#7a5a3a' }); if (al) yaz('Tamam', 890, r.y + 12 * s, 36 * s, { c: '#1a6663' }); else this.fiyat(890, r.y, f, s); c.restore(); });
    yaz('Süslen', 540, y + 1100 * s, 42 * s, { c: '#1b2f73' });
    Z.kilik.forEach(([id, ad, f, t], i) => { const k = this.K(y, h, i), var_ = S.kilik.includes(id), tk = kilik(id); c.save(); if (b === '#' + id) c.globalAlpha *= .7; if (tk) { c.fillStyle = '#2a8f8a'; c.beginPath(); c.arc(k.x, k.y, 72 * s, 0, 7); c.fill(); } this.resim(id, k.x, k.y, 60 * s); yaz(ad, k.x, k.y + 104 * s, 31 * s, { c: tk ? '#1a6663' : Kalem.INK }); satirla(t, 24, 196, 'govde').s.forEach((q, j) => yaz(q, k.x, k.y + (136 + j * 28) * s, 25 * s, { f: 'govde', c: '#7a5a3a' })); if (!var_) this.fiyat(k.x, k.y + 212 * s, f, s * .85); else yaz(tk ? 'Üstünde' : 'Takmak için dokun', k.x, k.y + 216 * s, 26 * s, { f: 'govde', c: '#1a6663' }); c.restore(); });
  },
  fiyat(x, y, f, s) { const ok = S.cuzdan >= f; c.save(); c.translate(x, y); c.scale(s, s); Kalem.kitabe(c, 164, 74, ok ? { f: '#e4472c', sd: '#ab2830', icr: '#f9dd7d', golge: 0 } : { f: '#d9ccb0', sd: '#b9ab90', golge: 0 }); yaz(tl(f), 0, 12, 33, { f: 'sayi', c: ok ? '#fff8e2' : '#7a6a52' }); c.restore(); },
};
// süsler: hepsi 0,0 çevresinde çizilir
const KILIK = {
  gozluk() { const cam = x => { Kalem.ciz(c, `${x - 38},-20* ${x + 38},-20* ${x + 34},14 ${x + 12},26 ${x - 14},26 ${x - 36},12`, { f: '#2b2350', sd: '#1a1438', golge: 0 }); c.fillStyle = 'rgba(255,255,255,.34)'; c.beginPath(); c.moveTo(x - 24, -12); c.lineTo(x - 6, -12); c.lineTo(x - 18, 12); c.lineTo(x - 29, 6); c.fill(); }; c.strokeStyle = Kalem.INK; c.lineWidth = 9; c.beginPath(); c.moveTo(-12, -12); c.lineTo(12, -12); c.stroke(); cam(-45); cam(45); },
  papyon() { for (const y of [-1, 1]) { c.save(); c.scale(y, 1); Kalem.ciz(c, '4,-8 48,-28 58,0 48,28 4,8', { f: '#e4472c', sd: '#ab2830', golge: 0 }); c.restore(); } Kalem.ciz(c, '-12,-13 12,-13 13,13 -13,13', { f: '#f9dd7d', sd: '#dca32e', golge: 0 }); },
  gul() { c.strokeStyle = '#2f7a3a'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 6); c.lineTo(5, 34); c.stroke(); c.fillStyle = Kalem.INK; c.beginPath(); c.arc(0, 0, 22, 0, 7); c.fill(); c.fillStyle = '#e4472c'; c.beginPath(); c.arc(0, 0, 18, 0, 7); c.fill(); c.strokeStyle = '#8f1f2c'; c.lineWidth = 3.5; for (const q of [12, 6.5]) { c.beginPath(); c.arc(0, 0, q, q, q + 4.6); c.stroke(); } },
  kostek() { for (const [w, f] of [[10, Kalem.INK], [5, '#ffd34d']]) { c.strokeStyle = f; c.lineWidth = w; c.beginPath(); c.moveTo(-52, -34); c.quadraticCurveTo(-20, 22, 32, 20); c.stroke(); } c.fillStyle = Kalem.INK; c.beginPath(); c.arc(40, 40, 32, 0, 7); c.fill(); c.fillStyle = '#ffd34d'; c.beginPath(); c.arc(40, 40, 27.5, 0, 7); c.fill(); c.fillStyle = '#fffbe8'; c.beginPath(); c.arc(40, 40, 19, 0, 7); c.fill(); c.strokeStyle = Kalem.INK; c.lineWidth = 4; c.beginPath(); c.moveTo(40, 27); c.lineTo(40, 40); c.lineTo(49, 45); c.stroke(); },
};
// müridin üstünde: gece masada ya da gündüz avluda
function kilikCiz(x, y, gece) { const P = gece ? { gozluk: [-7, -695, .98], papyon: [4, -478, .82], gul: [92, -420, 1.05], kostek: [58, -392, .85] } : { gozluk: [-5, -441, .88], papyon: [2, -266, .74], gul: [78, -196, .95], kostek: [40, -120, .8] }; for (const id of S.takiliKilik) { const [a, b, s] = P[id] || []; if (!s) continue; c.save(); c.translate(x + a, y + b); c.scale(s, s); KILIK[id](); c.restore(); } }
