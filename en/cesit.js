// ÇEŞİT: oyunun hafızası, ocakta soru-cevap, günün hâli, çarşıda her gün değişen dükkânlar. Sözleri cesit-soz.js'te.
// ================= HAFIZA: neyin söylendiği oyunlar arasında da tutulur, önce hiç duyulmamış olan gelir =================
const Hafiza = {
  v: null,
  kod(x) { const t = typeof x === 'string' ? x : x.id || x.s || x.t || String(x); let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36); },
  oku() { if (this.v) return; try { this.v = JSON.parse(ayarOku('-duyulan', '')) || null; } catch (e) {} if (this.v) return; this.v = {}; const s = Kayit.oku(); if ((s && s.gun > 2) || Object.keys(Basari.v.a).length > 3) for (const ad in ESKI) this.v[ad] = ESKI[ad].map(x => this.kod(x)); }, // eski oyuncu eski sözleri duymuş sayılır
  yaz() { ayarYaz('-duyulan', JSON.stringify(this.v)); },
  duy(ad, x) { this.oku(); const k = this.kod(x), d = (this.v[ad] || []).filter(q => q !== k); d.push(k); this.v[ad] = d; this.yaz(); return x; },
  sira(ad, l) { this.oku(); const d = this.v[ad] || [], K = new Map(l.map(x => [x, d.indexOf(this.kod(x)) + Math.random() * .9])); return l.slice().sort((a, b) => K.get(a) - K.get(b)); }, // duyulmamışlar (-1) karışık başta, sonra en eskiden duyulan
  yeni(ad, l) { this.oku(); const d = this.v[ad] || []; return l.filter(x => !d.includes(this.kod(x))); },
  sec(ad, l) { const y = this.yeni(ad, l); return this.duy(ad, y.length ? sec(y) : this.sira(ad, l)[Math.random() * Math.ceil(l.length / 3) | 0]); },
};
// ================= OCAKTA SORU =================
const LAF_TUR = { i: ["heart warmed", '#f9dd7d', 'mutlu'], g: ["burst out laughing", '#a6eadb', 'mutlu'], h: ["you paid yourself", '#f9dd7d', 'mutlu'], p: ["the till is happy", '#ffc9a8', ''] };
const Laf = {
  sor(o, i, kim, z, son) { // o: sahne, i: kaçıncı misafir
    const l = LAF.filter(q => (!q.k || q.k.includes(kim)) && (!q.z || q.z === z)), ozl = Hafiza.yeni('laf', l.filter(q => q.k)), q = Hafiza.sec('laf', ozl.length ? ozl : l), L = o.laf = { i, q, son, a: 0, k: 0, b: -1, asama: 'gel', c: q.c.slice().sort(() => Math.random() - .5), t: q.s };
    o.soz = null; Ses.tikir(.3); canlan(.3, t => L.a = t, null, .15); canlan(.35, t => L.k = cik(t), () => L.asama = 'sec', .9);
  },
  rh: () => kisit((H - Ust.y) * .052, 100, 124), y0() { return H - sB * .8 - 44 - this.rh() * 3; },
  hangi(p) { const i = Math.floor((p.y - this.y0()) / this.rh()); return i >= 0 && i < 3 ? i : -1; },
  bas(o, p) { const L = o.laf; if (!L) return false; if (L.asama === 'sec') { L.b = this.hangi(p); if (L.b >= 0) Ses.dokun(); } else if (L.asama === 'son') L.gec(); return true; },
  birak(o, p, iptal) {
    const L = o.laf; if (!L) return false; const b = L.b; L.b = -1; if (iptal || L.asama !== 'sec' || b < 0 || this.hangi(p) !== b) return true;
    let [, cvp, tur] = L.c[b]; L.asama = 'cevap'; L.sec = b; if (tur === 'h' && S.para < 10) tur = 'i'; S.bugun.laf = tur; const x = X3[L.i], [yz, renk, ruh] = LAF_TUR[tur];
    if (tur === 'i') Metre.it(.55); else if (tur === 'g') { Metre.it(.2); for (const k in S.guven) S.guven[k] = kisit(S.guven[k] + 1, 5, 100); } else if (tur === 'h') { S.para -= 10; Ust.zip = 1; Metre.it(.9); } else { paraEkle(10, x, o.YT - 60, 2); Metre.it(-.55); } Kayit.yaz();
    canlan(.2, t => L.k = 1 - t, null, .35); const a = L.a; canlan(.18, t => L.a = a * (1 - t), () => { L.t = cvp; canlan(.25, t => L.a = t); L.ruh = ruh; ruh ? Ses.sevinc() : Ses.para(1); puan(yz, x, o.YT - 610, { z: 42, c: renk, o: 1.5 }); }, .3); bekle(1.1, () => L.asama = 'son');
    L.gec = () => { if (L.bitti) return; L.bitti = 1; o.laf = null; L.son(); }; bekle(3.1, () => L.gec()); return true;
  },
  ciz(o) {
    const L = o.laf; if (!L) return; const { YT } = o, rh = this.rh(), y0 = this.y0(); if (L.k > 0) { c.save(); c.globalAlpha = L.k; const u = y0 - 96, g = c.createLinearGradient(0, u - 90, 0, u + 40); g.addColorStop(0, 'rgba(20,24,84,0)'); g.addColorStop(1, 'rgba(20,24,84,.94)'); c.fillStyle = g; c.fillRect(0, u - 90, W, H - u + 90); yaz("What do you say?", 540, y0 - 26, 40, { c: '#f9dd7d' });
      L.c.forEach(([t], j) => { const s = L.b === j ? .97 : 1; c.save(); if (L.sec !== undefined && L.sec !== j) c.globalAlpha *= .35; c.translate(540 + (1 - L.k) * (90 + j * 50), y0 + rh * (j + .5)); c.scale(s, s); kitabeK(980, rh - 14, { icr: '#dca32e' }); yaz(t, 0, 14, 42); c.restore(); }); c.restore(); }
    konus(L.t, [250, 540, 830][L.i], YT - 716, X3[L.i], YT - 590, { a: L.a, en: 470, z: 38 });
  },
};
// ================= GÜNÜN HÂLİ =================
const gunHal = () => S && S.hava && S.hava.gun === S.gun ? GUN_HAL.find(q => q.id === S.hava.id) || null : null;
function havaSec() { S.hava = null; if (S.gun < 3 || ozel() || Math.random() < .2) return null; const h = Hafiza.sec('gunhal', GUN_HAL); S.hava = { gun: S.gun, id: h.id }; if (h.kese) for (const k in S.kese) S.kese[k] = h.kese; return h; }
const yagmurVar = s => !!((gunHal() || {}).yagmur && [Cay, Sofra, Sokak, Carsi, Kapi].includes(s));
function yagmurCiz(y0, y1) { c.save(); c.beginPath(); c.rect(0, y0, W, y1 - y0); c.clip(); c.fillStyle = 'rgba(40,52,120,.22)'; c.fillRect(0, y0, W, y1 - y0); c.strokeStyle = 'rgba(214,238,255,.75)'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); const h = y1 - y0 + 80; for (let i = 0; i < 46; i++) { const v = 900 + (i * 37) % 300, y = y0 - 60 + ((i * 197 + T * v) % h), x = (i * 149 + 60 - (y - y0) * .12 + W) % W; c.moveTo(x, y); c.lineTo(x - 7, y + 46); } c.stroke(); c.restore(); }
function halResmi(id) { // haber resmi, ortası 0,0
  const I = Kalem.INK; if (id === 'sicak') { c.strokeStyle = '#ee8b34'; c.lineWidth = 9; c.lineCap = 'round'; for (let i = 0; i < 10; i++) { const u = i * .628; c.beginPath(); c.moveTo(Math.cos(u) * 48, Math.sin(u) * 48); c.lineTo(Math.cos(u) * 64, Math.sin(u) * 64); c.stroke(); } cember(0, 0, 36, '#ffd34d'); }
  else if (id === 'ayaz') { for (const [w, f] of [[15, I], [8, '#fff']]) { c.strokeStyle = f; c.lineWidth = w; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { c.save(); c.rotate(i * 1.047); c.beginPath(); c.moveTo(0, -54); c.lineTo(0, 54); for (const s of [-1, 1]) { c.moveTo(-14, s * 48); c.lineTo(0, s * 32); c.lineTo(14, s * 48); } c.stroke(); c.restore(); } } }
  else if (id === 'yagmur') for (const [x, y] of [[-30, -18], [22, -34], [2, 22], [40, 18]]) Kalem.ciz(c, `${x},${y - 24}* ${x + 15},${y + 4} ${x},${y + 20} ${x - 15},${y + 4}`, { f: '#7cc8ee', sd: '#3f8fc0', golge: 0 });
  else if (id === 'kalabalik') { sp('coban', -40, 88, { s: .27 }); sp('teyze', 42, 88, { s: .27 }); sp('sofor', 0, 104, { s: .32 }); } else if (id === 'aybasi') for (const [x, y] of [[-30, 30], [30, 30], [0, -4]]) sp('para_orta', x, y, { s: 1.1 });
  else if (id === 'neseli') kalp(0, 4, 50, 1); else { const n = id === 'tatli' ? [[-32, 26], [32, 26], [0, -14]] : [[0, 10]]; for (const [x, y] of n) sp('seker', x, y + 18, { s: 1.15 }); if (id === 'sekersiz') { c.strokeStyle = '#e4472c'; c.lineWidth = 13; c.beginPath(); c.arc(0, 0, 56, 0, 7); c.moveTo(-40, -40); c.lineTo(40, 40); c.stroke(); } }
}
// ================= ÇARŞI: her gün en çok altı dükkân açık, uğramadıkların öne geçer =================
function acikDukkan() {
  const hepsi = Object.keys(AYAR.esnaflar).filter(k => S.gun >= AYAR.esnaflar[k].gunden); if (S.carsi && S.carsi.gun === S.gun) return S.carsi.l; const u = S.ugra || {}, P = Object.fromEntries(hepsi.map(k => [k, S.gezdi.includes(k) ? -99 : AYAR.esnaflar[k].gunden === S.gun ? -50 : S.kapali[k] > 0 ? -20 : (u[k] || 0) + Math.random() * 2.5]));
  const l = hepsi.slice().sort((a, b) => P[a] - P[b]).slice(0, 8); S.carsi = { gun: S.gun, l: hepsi.filter(k => l.includes(k)) }; return S.carsi.l;
}
// ================= MİSAFİRLER: yeni gelen o gün mutlaka uğrar, sonra en uzun süredir gelmeyen =================
function misafirSirala(l, haric = []) { const u = S.geldi || (S.geldi = {}); const P = Object.fromEntries(l.map(k => [k, (haric.includes(k) ? 500 : 0) + (AYAR.misafirler[k].gunden === S.gun && !u[k] ? -50 : (u[k] || 0) + Math.random() * 3)])); return l.slice().sort((a, b) => P[a] - P[b]); }
// düğünde kim evleniyor; on dört günde bir yeni düğün
const CIFT = [['ogretmen', 'berber'], ['hemsire', 'postaci'], ['cicek', 'pehlivan'], ['eczaci', 'itfaiye'], ['kutuphane', 'kitap']], cift = () => CIFT[((S.gun - 1) / 14 | 0) % CIFT.length];
const ekAd = a => { const s = a.toLocaleLowerCase('tr').match(/[aeıioöuü]/g).pop(); return a + (/[aeıioöuü]$/.test(a) ? 'y' : '') + ('aıou'.includes(s) ? 'la' : 'le'); }; // öğretmen → öğretmenle
const gunSoz = (g, k) => { const t = SOZ.gunler[g][k], [a, b] = cift(); return g === 'dugun' && a !== 'ogretmen' ? { haber: `Another wedding today! ${adi(a)} is marrying ${adi(b)}.`, gir: `${adi(a)} is marrying ${adi(b)}. Everyone's in the yard, and the drum is yours again.`, son: ["The beat slipped, but the dance held.", "Those who praised the last wedding went quiet. They'll talk about this one.", "There's never been such a wedding. The groom said “I do” twice."] }[k] : t; };
