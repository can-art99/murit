// AKŞAM: çarşıdan sonra, gece kasasından önce. Zikir halkası (ritim), sohbet (sözü tadında bırakmak) ya da erken yatmak.
// Halka oyunun topluluğudur: S.halka kaç kişi olduğunu tutar, güzel geçen akşamlarda büyür.
const HR = AYAR.halka;
// oturulan yerler, geliş sırasıyla: x, zeminden yükseklik, boy
const YER = [[540, -268, .70], [346, -246, .73], [734, -246, .73], [168, -166, .82], [912, -166, .82], [62, -18, .95], [1018, -18, .95], [440, -338, .62], [640, -338, .62]];
const DIZ = { ruya: ['#8a5cb8', '#5f3a8c'], genc: ['#2ba39c', '#1b7470'], teyze: ['#5aa845', '#3b7a30'], postaci: ['#3a66cc', '#26458f'], balikci: ['#f2b52c', '#bb8315'], zengin: ['#e4472c', '#a62a22'], ogretmen: ['#e8622c', '#b43f1c'], mufettis: ['#dcb987', '#a98352'], simitci: ['#2b6cb8', '#1a4684'], sofor: ['#54607e', '#363f58'], pehlivan: ['#a3203a', '#6f1228'], bekci: ['#7a5a34', '#4f3719'], baharat: ['#d9737b', '#a84a58'], manav: ['#3f9a58', '#28693b'], terzi: ['#f0a52c', '#b57614'], saat: ['#8a2f4c', '#5e1d33'], berber: ['#26a69f', '#17696f'], kasap: ['#a3203a', '#701330'] };
Object.assign(DIZ, { itfaiye: ['#3a4684', '#222a58'], coban: ['#c9ae7e', '#94794a'], ressam: ['#3f6fd0', '#26458f'], tamirci: ['#2f6fb2', '#1c4678'], davulcu: ['#a3203a', '#6f1228'], eczaci: ['#35b3a4', '#1e7c74'], kutuphane: ['#6a4a9c', '#44306a'], firin: ['#5a94b0', '#386a84'], kitap: ['#2f7a5c', '#1c4f3a'], cicek: ['#3f9a58', '#28693b'], tursu: ['#7a4a9c', '#4f2c6a'], kundura: ['#4a78a8', '#2c4f76'] });
const HANIM = ['teyze', 'ogretmen', 'terzi', 'hemsire', 'eczaci', 'kutuphane', 'cicek']; // akşam halkasında oturmayanlar; çayda, sofrada ve çarşıda varlar
const halkaDurak = () => HR.durak.filter(d => S.halka >= d[0]).length;
function halkaKisi() { // bugün gelenler: rüyacı dede başta, sonra misafirler ve güveni yüksek esnaf
  const m = acik(AYAR.misafirler).filter(k => k !== 'ruya' && !HANIM.includes(k)), e = Object.keys(AYAR.esnaflar).filter(k => !HANIM.includes(k) && S.gun >= AYAR.esnaflar[k].gunden && !(S.kapali[k] > 0) && S.guven[k] >= HR.esnafGuven);
  e.forEach(k => yukle('e_' + k).catch(() => {})); const P = k => { let h = S.gun * 7919; for (const q of k) h = (h * 31 + q.charCodeAt(0)) >>> 0; return ((AYAR.misafirler[k] || AYAR.esnaflar[k]).gunden === S.gun ? -1 : 0) + (h % 997) / 997; }; // her akşam başka yüzler önde, o gün gelen mutlaka
  return ['ruya', ...[...m, ...e].sort((x, y) => P(x) - P(y))].filter(k => RES[HARITA[k][0]]);
}
// Hız: kıpırdamayan şekiller (halı, minder, diz, bendir, düğme) bir kez çizilir, sonra resmi kullanılır. b: [sol, üst, en, boy]
const kalipBellek = new Map();
function kalip(ad, b, ol, f) {
  const k = tuval.width / W * ol, an = ad + '|' + k.toFixed(3); let q = kalipBellek.get(an);
  if (!q) { if (kalipBellek.size > 160) kalipBellek.clear(); q = document.createElement('canvas'); q.width = Math.ceil(b[2] * k); q.height = Math.ceil(b[3] * k); const e = c; c = q.getContext('2d'); try { c.imageSmoothingQuality = 'high'; c.scale(k, k); c.translate(-b[0], -b[1]); f(); } finally { c = e; } kalipBellek.set(an, q); }
  c.drawImage(q, b[0], b[1], q.width / k, q.height / k);
}
const kisiK = (ad, z, s, y) => { const m = HARITA[ad]; if (!m || !RES[m[0]]) return; c.translate(0, y); kalip('kisi' + ad, [m[5] * z - 2, m[6] * z - 2, m[3] * z + 4, m[4] * z + 4], s, () => sp(ad, 0, 0, { s: z })); };
const kitabeK = (w, h, F) => kalip(['kt', w, h, F.f, F.sd, F.icr].join(), [-w / 2 - 14, -h / 2 - 14, w + 32, h + 34], 1, () => Kalem.kitabe(c, w, h, F));
function oturan(id, x, y, s, o = {}) { // bağdaş kurmuş kişi: minder, gövde, dizler
  const es = !!AYAR.esnaflar[id], [f, sd] = DIZ[id] || DIZ.genc, ad = (id === 'genc' && o.genc2 ? 'genc2' : id) + (o.yuz ? '_' + o.yuz : ''); c.save(); c.translate(x, y); c.scale(s, s);
  const mr = o.minder || '#c9385a'; kalip('minder' + mr, [-184, -66, 368, 100], s, () => Kalem.ciz(c, '-176,-16 -168,-40 -90,-50 90,-50 168,-40 176,-16 160,12 60,20 -60,20 -160,12', { f: mr, sd: '#8c1f42', golge: 0 })); c.save(); c.rotate(o.r || 0); o.ortu ? ortulu(ad, id, es ? .6 : 1, s, es ? 74.4 : -48, o.gelin) : kisiK(ad, es ? .6 : 1, s, es ? 74.4 : -48); c.restore();
  kalip('diz' + f, [-180, -108, 360, 124], s, () => { Kalem.ciz(c, '-158,-14 -170,-50 -128,-92 -60,-82 0,-66 60,-82 128,-92 170,-50 158,-14 84,2 0,-8 -84,2', { f, sd, golge: 0 }); c.strokeStyle = sd; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-104, -20); c.quadraticCurveTo(-30, -58, 34, -26); c.moveTo(108, -22); c.quadraticCurveTo(60, -54, 22, -44); c.stroke(); });
  if (o.uyku) { const t = T * .5 + x; for (let i = 0; i < 2; i++) { const q = (t + i * .5) % 1; c.globalAlpha = Math.sin(q * Math.PI); yaz('z', 96 + q * 60, -440 - q * 90, 52 + i * 14, { c: '#fff8e2', k: Kalem.INK, kw: 9 }); } } c.restore();
}
const MINDER = ['#c9385a', '#2b6cb8', '#e0962a', '#2b9b82', '#8f4fb0'];
const HALI = { kirmizi: ['#1f3f96', '#f0b42e', '#b3263a', '#8c1a34', '#d5382f'], yesilhali: ['#7a2f3a', '#f0cf7a', '#2a7a5c', '#1c4f3a', '#3f9a78'], mavihali: ['#8a3f16', '#f0cf7a', '#26458f', '#1a2f6a', '#3f6fd0'], morhali: ['#1a6663', '#f0b42e', '#6a3f8c', '#44265e', '#8f5ab8'] };
function haliCiz(P1) { // ortadaki halı
  const R = HALI[S.takili.hali] || HALI.kirmizi;
  const E = (rx, ry, f, w) => { c.beginPath(); c.ellipse(540, P1 - 128, rx, ry, 0, 0, 7); c.fillStyle = f; c.fill(); if (w) { c.strokeStyle = Kalem.INK; c.lineWidth = w; c.stroke(); } };
  c.save(); c.beginPath(); c.rect(0, P1 - 420, W, 420); c.clip(); E(640, 232, R[0], 5); E(604, 214, R[1], 3); E(584, 204, R[2], 3); E(430, 144, R[3], 2.5); E(408, 135, R[4], 0);
  for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283, x = 540 + Math.cos(a) * 508, y = P1 - 128 + Math.sin(a) * 174; c.save(); c.translate(x, y); c.scale(1, .42); c.rotate(a); c.fillStyle = i % 2 ? '#f9dd7d' : '#fff8e2'; c.beginPath(); c.moveTo(0, -22); c.lineTo(15, 0); c.lineTo(0, 22); c.lineTo(-15, 0); c.fill(); c.restore(); }
  c.translate(540, P1 - 128); c.scale(1, .33); c.fillStyle = '#f9dd7d'; for (let i = 0; i < 12; i++) { c.save(); c.rotate(i * .5236); c.beginPath(); c.moveTo(0, -330); c.quadraticCurveTo(44, -270, 0, -210); c.quadraticCurveTo(-44, -270, 0, -330); c.fill(); c.restore(); } c.restore();
}
// arka sıralar: [sıradaki kişi, x aralığı, zeminden yükseklik, boy, renk]; öndeki dolunca arkadaki dolar
const SIRA = [[12, 92, -372, .5, '#35266e'], [12, 90, -478, .44, '#2b2162'], [12, 86, -572, .38, '#231c56'], [14, 76, -650, .33, '#1e184c'], [16, 66, -716, .285, '#191443']], GOLGE = ['zengin', 'bekci', 'balikci', 'itfaiye', 'pehlivan', 'ressam', 'ruya', 'coban', 'davulcu', 'tamirci'];
function halkaGunluk() { // günde bir: müritmetre iyiyse halka kendiliğinden büyür, kötüyse seyrelir
  if (S.halkaGun === S.gun) return 0; const ilk = !S.halkaGun && S.gun <= HR.gunden; S.halkaGun = S.gun; if (ilk) return 0; const o = S.halka; S.halka = kisit(o + (kat('kazan', S.top.kazan) >= 6 ? 1 : 0) + (kat('kazan', S.top.kazan) >= 11 ? 1 : 0) + (kat('fakir', S.top.fakir) >= 11 ? 1 : 0) + (kat('tamir', S.top.tamir) >= 10 ? 1 : 0) + (keyif('helva') ? CZ.kisi : 0) + (kilik('gramofon') ? 1 : 0) + kademe().halka * (ozel() === 'kandil' && kademe().halka > 0 ? 2 : 1), 3, HR.enCok); return S.halka - o;
}
// üç akşam ekranının ortak sahnesi
const Halka = {
  yer(o) { o.band = Ust.yer(); o.P1 = Math.min(H - sB * .8 - 640, o.band + 1236); },
  kur(o) { this.yer(o); o.h = hal(); const l = o.kadro ? o.kadro() : halkaKisi(); o.l = l; this.Y = o.avlu ? o.yerL : YER; o.kisi = l.slice(0, o.avlu ? 99 : Math.min(YER.length, Math.max(3, S.halka))).map((id, i) => ({ id, gir: 1, yuz: '', z: i })); { const g = Math.max(0, S.halka - o.kisi.length); o.gerid = Math.min(66, g <= 36 ? g : 36 + Math.floor((g - 36) / 6)); } /* ilk 45 kişi bire bir, sonrası altı kişide bir yüz: halka 225 kişiye kadar gözle görülür büyür */ o.ek = 0; o.ekA = 1; o.isik = .4; },
  arka(o, z) { // oda, halı ve alt zemin tek resimde durur, oda değişince yenilenir
    const { P1, h } = o, l = [`oda${h.dam}${z}`, 'cam' + (h.m < 42 ? 0 : h.fakir >= G.koli ? 3 : 1), ...(z ? ['perde' + z] : [])], an = [l, S.takili.hali, P1.toFixed(1), tuval.width, tuval.height].join(), f = () => { c.fillStyle = '#1a2558'; c.fillRect(0, 0, W, H); l.forEach(a => sp(a, 0, P1)); haliCiz(P1); kagit(P1, H - P1, 1); };
    if (this.zemin && this.zemin.an === an) { c.drawImage(this.zemin, 0, 0, W, H); return; } this.zemin = null; if (!RES.kagit_g || !l.every(a => HARITA[a] && RES[HARITA[a][0]])) { f(); return; }
    const q = document.createElement('canvas'), e = c; q.width = tuval.width; q.height = tuval.height; q.k = tuval.width / W; q.an = an; c = q.getContext('2d'); try { c.imageSmoothingQuality = 'high'; c.scale(q.k, q.k); f(); } finally { c = e; } this.zemin = q; c.drawImage(q, 0, 0, W, H);
  },
  ciz(o, sal = () => 0) {
    if (o.avlu) return avluCiz(o, sal);
    const { P1, h, band } = o, gy = P1 - 1440, z = kol(h.z); this.arka(o, z);
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha *= .1 + .26 * o.isik; c.beginPath(); c.rect(0, band, W, P1 - band); c.clip(); c.translate(0, P1); kalip('isik', [0, -1120, W, 1120], .2, () => { const g = c.createRadialGradient(560, -420, 30, 560, -420, 700); g.addColorStop(0, 'rgba(255,185,90,1)'); g.addColorStop(1, 'rgba(255,185,90,0)'); c.fillStyle = g; c.fillRect(0, -1120, W, 1120); }); c.restore(); sp(z > 1 ? 'avize' : 'kandil', 690, 262 + gy, { r: Math.sin(T * .9) * .025 });
    // arka sıralar: halka büyüdükçe loşta çoğalan yüzler
    for (let r = SIRA.length - 1, son = o.gerid; r >= 0; r--) { const [en, ar, yy, z, renk] = SIRA[r], ilk = SIRA.slice(0, r).reduce((a, q) => a + q[0], 0); for (let i = 0; i < Math.min(en, son - ilk); i++) {
      const ad = GOLGE[(i + r * 3) % GOLGE.length], sol = i % 2 ? 1 : -1, n = i >> 1, q = golge(ad, renk), m = HARITA[ad]; if (!q) continue; c.save(); c.globalAlpha = .94 * (ilk + i >= son - o.ek ? o.ekA : 1); c.translate(540 + sol * ((r % 2 ? 42 : 84) + n * ar), P1 + yy - (n % 2) * 24 * z * 2); c.rotate(sal(i + 9 + r) * .8);
      kalip('golge' + ad + r, [m[5] * z - 2, m[6] * z - 2, m[3] * z + 4, m[4] * z + 4], 1, () => { c.scale(z, z); c.drawImage(q, m[5], m[6]); }); c.restore(); } }
    const sira = o.kisi.map((k, i) => [k, i]).sort((a, b) => YER[a[1]][1] - YER[b[1]][1]); for (const [k, i] of sira) { const [x, y, s] = YER[i], dis = (1 - cik(k.gir)) * (x < 540 ? -700 : 700); const ko = o.konusan === i; if (ko) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha *= .55; c.translate(x, P1 + y - 260 * s); c.scale(s, s); kalip('kons', [-300, -360, 600, 720], .3, () => { const g = c.createRadialGradient(0, 0, 40, 0, 0, 300); g.addColorStop(0, 'rgba(255,205,110,1)'); g.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = g; c.fillRect(-300, -360, 600, 720); }); c.restore(); } oturan(k.id, x + dis, P1 + y - Math.abs(Math.sin(k.gir * 9)) * (1 - k.gir) * 30 - (ko ? Math.abs(Math.sin(T * 3)) * 9 : 0), s, { yuz: k.yuz, r: sal(i), uyku: k.uyku, minder: MINDER[i % 5], genc2: h.kt.fakir >= 1 }); if (i === 0 && o.orta) o.orta(); }
    if (S.gun > 0) kediCiz(h.z ? 1 : 0, 540 + (o.kavanoz ? 120 : 0), P1 - 34, .56, sal(3) * .5); if (o.kavanoz) sp('kavanoz' + (o.kavanoz > 1 ? 3 : 1), 470, P1 - 24, { s: .62 });
    const q = this.zemin; if (q) { const y = Math.round(P1 * q.k); c.drawImage(q, 0, y, q.width, q.height - y, 0, y / q.k, W, (q.height - y) / q.k); } else kagit(P1, H - P1, 1); sp('cetvel', 0, P1 + 4); const oz = ozel(); if (oz === 'kandil' || oz === 'dugun') susCiz(oz, band); else if (takiliOcak('fener')) susCiz('kandil', band); Ust.ciz(2, true, true, "evening");
  },
  tepe(id, i) { const m = HARITA[id], es = !!AYAR.esnaflar[id], [, y, s] = YER[i] || YER[0]; return y + s * ((es ? .6 : 1) * m[6] + (es ? 74.4 : -48)); }, // başının üstü, P1'e göre
  agiz(i, P1) { const [x, y, s] = (this.Y || YER)[i] || YER[0]; return [x, P1 + y - s * 470]; },
  bitir(o) { Kayit.yaz(); git(Gece); },
};
function aksama() { S.vakit = 2; S.adim = 0; S.aksam = S.gun >= HR.gunden ? 'sec' : null; Kayit.yaz(); git(S.aksam ? aksamSahne() : Gece); }

// ================= AKŞAM NE YAPALIM =================
const Aksam = {
  yer() { Halka.yer(this); this.y0 = this.P1 + 96; this.rh = Math.min(186, (H - sB * .8 - this.y0 - 16) / 4); },
  basla() { S.vakit = 2; Halka.kur(this); this.yer(); Ust.para = S.para; Ses.sahne('gece'); this.t = 0; this.b = -1; this.soz = null; if (!S.halkaTanit) { S.halkaTanit = 1; S.halkaGun = S.gun; Kayit.yaz(); bekle(.7, () => this.de(SOZ.aksam.tanit)); return; }
    const once = S.halka, f = halkaGunluk(); if (!f) { Kayit.yaz(); return; } Kayit.yaz(); Halka.kur(this); const A = SOZ.aksam, d = HR.durak.find(q => once < q[0] && S.halka >= q[0]);
    if (f > 0) { const g = Math.min(f, this.gerid), on = Math.min(f - g, this.kisi.length - 1); this.ek = g; this.ekA = 0; canlan(1.1, t => this.ekA = t, null, .6); this.kisi.slice(this.kisi.length - on).forEach((k, i) => { k.gir = 0; canlan(.8, t => k.gir = t, null, .5 + i * .3); }); bekle(.6, () => Ses.kapi()); }
    bekle(1.2, () => { this.de(d ? `${d[1]} unlocked: ${d[2]}` : f > 0 ? cek('ak_geldi', A.geldi)(A.sayi[f] || String(f)) : cek('ak_gitti', A.gitti)); bekle(5, () => { const s = this.soz; if (s) canlan(.3, t => s.a = 1 - t, () => { if (this.soz === s) this.soz = null; }); }); }); },
  de(t) { const s = this.soz = { t, a: 0 }; canlan(.3, u => s.a = u); },
  liste() { const n = S.halka, d = HR.durak.find(q => n < q[0]); return [["Zikir circle", uzunGece() ? `A long, fast night with a circle of ${n}` : d ? `Circle of ${n}, ${S.takili.calgi === 'bendir' ? 'frame drum' : malBul(S.takili.calgi).ad}. At ${d[0]}: ${d[1].toLowerCase()}` : `You have ${S.takili.calgi === 'bendir' ? 'the frame drum' : malBul(S.takili.calgi).ad}. The circle is now ${n} strong`], ["Zikir with the jar out", "Money comes in, the mürit-meter drops"], ["Evening talk", "You have the floor. Finish before they nod off"], ["Early night", "Go straight to the till"]]; },
  hangi(p) { if (p.x > 830 && p.y > this.P1 + 6 && p.y < this.y0) return 9; const i = Math.floor((p.y - this.y0) / this.rh); return i >= 0 && i < 4 ? i : -1; },
  bas(p) { if (this.t < .3) return; this.b = this.hangi(p); if (this.b >= 0) Ses.dokun(); },
  birak(p, iptal) { const b = this.b; this.b = -1; if (iptal || b < 0 || this.hangi(p) !== b) return; if (b === 9) { Panel.ac('dolap'); return; } if (b < 2) { Zikir.para = b === 1; git(Zikir); } else if (b === 2) git(Sohbet); else { S.aksam = null; Halka.bitir(); } },
  yuru(dt) { this.t += dt; if (Math.random() < dt * .8) { const k = sec(this.kisi); k.yuz = 'kirp'; k.kt = .14; } for (const k of this.kisi) if (k.kt > 0 && (k.kt -= dt) <= 0) k.yuz = ''; },
  ciz() {
    Halka.ciz(this, i => Math.sin(T * .8 + i) * .012); const P1 = this.P1; const dl = 1; yaz("What shall we do tonight?", dl ? 440 : 540, P1 + 70, 50, { c: '#f9dd7d' }); if (dl) { c.save(); c.translate(934, P1 + 52); c.scale(this.b === 9 ? .95 : 1, this.b === 9 ? .95 : 1); kitabeK(200, 74, {}); yaz("Wardrobe", 0, 13, 36, { en: 156 }); c.restore(); }
    this.liste().forEach(([a, b], i) => { const t = kisit((this.t - i * .07) * 5, 0, 1); if (t <= 0) return; const s = this.b === i ? .97 : 1; c.save(); c.globalAlpha = t; c.translate(540 + (1 - cik(t)) * 80, this.y0 + this.rh * (i + .5)); c.scale(s, s); const F = [{ f: '#e4472c', sd: '#ab2830', icr: '#f9dd7d' }, { f: '#d98a1c', sd: '#a3620e', icr: '#ffe9a0' }, { f: '#2a8f8a', sd: '#1a6663', icr: '#c9f0e2' }, { f: '#4a3d86', sd: '#332861', icr: '#a99be0' }][i]; kitabeK(1010, this.rh - 16, F); yaz(a, 0, -6, 46, { c: '#fff8e2' }); yaz(b, 0, 40, 31, { c: '#fff1c4', f: 'govde', en: 900 }); c.restore(); });
    if (this.soz) { const [x, y] = Halka.agiz(0, P1); konus(this.soz.t, 540, y - 120, x, y, { a: this.soz.a, en: 720, z: 38 }); }
  },
};

// ================= ZİKİR HALKASI: tesbih taneleri gelir, bendire vurulur =================
// 1: vuruş, h: yarım vuruş, u: uzun nefes (2 vuruş basılı), U: son nefes (3 vuruş). Her zorlukta toplam 33 tane.
const USUL = [
  ['1 1 1 1 u 1 1 1 1 u', '1 1 1 1 1 1 h h 1 1 u', '1 1 h h 1 1 1 h h 1 1 U'],
  ['1 1 1 1 u 1 1 1 1 u', '1 1 h h 1 1 1 h h 1 u', '1 h h 1 h h 1 1 h h 1 U'],
  ['1 1 1 1 u 1 1 h h u', '1 h h 1 1 h h 1 h h u', 'h h 1 h h 1 h h h h 1 U'],
];
// GECENİN SÖZÜ: her akşam başkası gelir. ses: koro ne söyler, ezgi: sözlerin perdesi, dum: davulun kalın vuruşları, tempo: büyükse ağır
const TARZ = [
  { id: 'hu', ad: 'Hu', ses: ['hu'], ezgi: [0], dum: [1, 0, 1, 0], tempo: 1 },
  { id: 'hay', ad: 'Hayy', ses: ['hay'], ezgi: [0, 0, 1, 0], dum: [1, 0, 1, 0], tempo: .98 },
  { id: 'ey', ad: 'Eyy', ses: ['ey'], ezgi: [0, 1, 0, -1], dum: [1, 0, 0, 1], tempo: 1.03 },
  { id: 'huhay', ad: 'Hu, Hayy', ses: ['hu', 'hay'], ezgi: [0], dum: [1, 0, 1, 0], tempo: 1 },
  { id: 'dalga', ad: "Hu, in waves", ses: ['hu'], ezgi: [0, 1, 2, 1, 0, -1, -2, -1], dum: [1, 0, 1, 1], tempo: .98 },
  { id: 'eyhu', ad: 'Eyy, Hu', ses: ['ey', 'hu'], ezgi: [1, 0, 0, -1], dum: [1, 0, 0, 0], tempo: 1.04 },
];
function tarzSec() { if (!S.tarz || S.tarz.gun !== S.gun) { const once = S.tarz && S.tarz.id, l = TARZ.filter(q => q.id !== once); S.tarz = { gun: S.gun, id: (S.zikirSay || 0) < 1 ? Hafiza.duy('zktarz', TARZ[0]).id : Hafiza.sec('zktarz', l).id }; } return TARZ.find(q => q.id === S.tarz.id) || TARZ[0]; }
// her akşam başka dizilir: vuruşlar yer değiştirir, tane sayısı ve uzunluk aynı kalır (yarımlar hep çift gezer)
function usulKar(s) { const g = s.replace(/h h/g, 'hh').split(' '), son = g.pop(); for (let d = 0; d < 20; d++) { const q = g.slice().sort(() => Math.random() - .5); if (q[0] === 'u' || q[q.length - 1] === 'u' || q.some((k, i) => k === 'u' && q[i + 1] === 'u') || /hh hh hh/.test(q.join(' '))) continue; return [...q, son].join(' ').replace(/hh/g, 'h h'); } return s; }
// UZUN GECE: beşinci zikirden sonra dört tur döner; üç günde bir (kandilde hep) altı tur, sonu daha hızlıdır
const uzunGece = () => (S.zikirSay || 0) >= 4 && (S.gun % 3 === 0 || ozel() === 'kandil');
const usulSec = z => { const l = USUL[z].map((s, b) => (S.zikirSay || 0) < 1 ? s : usulKar(s)); if ((S.zikirSay || 0) >= 4) l.splice(2, 0, usulKar(USUL[z][1])); if (uzunGece()) l.splice(2, 0, usulKar(USUL[z][0]), usulKar(USUL[z][1])); return l; };
const Zikir = {
  HIZ: 300, para: false,
  yer() { Halka.yer(this); this.ly = this.P1 + 128; this.r = Math.min(262, (H - sB * .8 - this.P1 - 262) / 2); this.dy = this.P1 + 226 + this.r; },
  kurTane() { // tempo baştan sona yumuşak yumuşak hızlanır; vuruş sırası (v) önce sayılır, sonra saate çevrilir
    const n = S.zikirSay || 0, z = n < 2 ? 0 : n < 5 ? 1 : 2, b0 = [.84, .78, .73][z] * this.et.tempo * this.tz.tempo, U_ = usulSec(z), hiz = this.uzun ? .6 : n < 1 ? .86 : [.8, .72, .66][z], P = []; let v0 = 0; this.tane = []; this.vurus = []; this.tur = [];
    U_.forEach((s, b) => { let v = 0; if (b) this.tur.push(v0 - 1.6); for (const k of s.split(' ')) { const u = k === 'u' ? 2 : k === 'U' ? 3 : 0; P.push([v0 + v, u, k === 'h' ? .5 : 1, b, u || (v % 1 === 0 && this.tz.dum[v % 4]) ? 1 : 0]); v += k === 'h' ? .5 : u ? u + 1 : 1; } v = Math.round(v); for (let i = 0; i < v; i++) this.vurus.push([v0 + i, this.tz.dum[i % 4], i, b]); v0 += v; if (b < U_.length - 1) { for (let i = 0; i < 2; i++) this.vurus.push([v0 + i, 0, i, b]); v0 += 2; } }); /* tur arası: iki vuruş yalnız nefes */
    const bt = v => b0 * (1 - (1 - hiz) * Math.pow(kisit(v / (v0 - 4), 0, 1), 1.1)), C = [0]; for (let i = 0; i < v0 * 10 + 40; i++) C.push(C[i] + bt(i / 10 + .05) / 10); const M = v => { const i = Math.max(0, Math.floor(v * 10 + 1e-6)), f = v * 10 - i; return C[i] + (C[i + 1] - C[i]) * f; };
    this.tane = P.map(([v, u, d, b, dum]) => ({ t: M(v), u: u ? M(v + u) - M(v) : 0, bt: bt(v), b, dum, sure: d * bt(v) })); this.vurus = this.vurus.map(([v, dum, i, b]) => ({ t: M(v), bt: bt(v), dum, i, b })); this.tur = this.tur.map(v => M(Math.max(0, v))); this.son = this.tane[this.tane.length - 1]; for (let i = 1; i < 4; i++) this.vurus.unshift({ t: -i * b0, bt: b0, dum: 0, i: 4 - i, b: 0 }); this.b0 = b0; this.ezgile(U_.length);
  },
  ezgile(son) { // ney, rebap, tambur, kanun: her tane makamın bir perdesi olur; bölüm sonları güçlüde, zikrin sonu kararda biter
    const C = Ses.cumleler(), D = []; while (D.length < 60) for (const q of C.slice().sort(() => Math.random() - .5)) for (const [d] of q) if (D[D.length - 1] !== d) D.push(d); this.tane.forEach((n, i) => { const s = this.tane[i + 1]; n.deg = !s || s.b !== n.b ? (n.b === son - 1 ? 0 : 4) : D[i]; });
  },
  basla() { S.vakit = 2; Halka.kur(this); this.yer(); Ust.para = S.para; Ses.sahne('zikir'); this.et = zikirEtki(); this.tz = tarzSec(); Ses.takim(S.takili.calgi, S.takili.makam); Ses.huTarz(this.tz); this.ek = 0; this.halileVar = sende('halile') ? 1 : 0; this.kavanoz = this.para ? 1 : 0; this.uzun = !this.dugun && uzunGece() ? 1 : 0; this.tur = []; this.turN = 0; this.kurTane(); this.t = -this.b0 * 3 - (this.dugun ? 1.3 : 2); this.deg = 0; this.s0 = null; this.don = 0; this.pi = 0; this.uyum = .5; this.hu = .12; this.tam = 0; this.yakin = 0; this.kacti = 0; this.seri = 0; this.zip = 0; this.dalga = []; this.tut = null; this.asama = 'cal'; this.soz = null; this.yeniT = 6; this.sonuc = null; this.kisi.forEach((k, i) => { k.yuz = 'kirp'; k.faz = rs(-1, 1); }); },
  sal(i) { // birlikteyken herkes aynı yana sallanır, uyum bozulunca herkes kendi havasında
    const v = this.faz || 0, k = this.kisi[i], kay = (1 - this.uyum) * ((k && k.faz) || Math.sin(i * 5)) * 1.7; return Math.sin(v * Math.PI + kay) * (az ? .02 : .035 + .05 * this.uyum);
  },
  bas(p) {
    if (this.asama === 'bitti') { this.gec && this.gec(); return; } if (this.asama !== 'cal' || p.y < this.P1) return; if (this.halileVar && Math.hypot(p.x - 104, p.y - this.halY()) < 74) { this.halileVar = 0; Ses.halile(); Titre.yap('agir'); this.uyum = 1; this.hu = Math.max(this.hu, .8); this.kisi.forEach(k => { k.uyku = 0; k.yuz = 'mutlu'; k.kt = 1.4; }); puan("Harmony restored", 540, this.P1 - 40, { z: 46, c: '#f9dd7d' }); return; } this.zip = 1; this.dalga.push({ t: 0 }); let en = null, ed = this.et.uz; for (const n of this.tane) { if (n.d) continue; const d = Math.abs(n.t - this.t); if (d < ed) { ed = d; en = n; } if (n.t > this.t + .3) break; }
    if (!en) { Ses.vur(0, .5, this.deg, .2); if (this.t > 0) this.uyum = Math.max(0, this.uyum - .015); return; }
    const iyi = ed <= this.et.iyi, k = iyi ? 1 : .75; this.deg = en.deg || 0; if (en.u) { en.d = 'tut'; en.iyi = iyi; this.tut = en; this.tutY = p.y; this.cekV = 0; Ses.tutBas(k, this.deg); this.dugun || Ses.nefes(en.u + .1); } else { Ses.vur(en.dum, k, this.deg, en.sure); this.say(en, iyi); }
  },
  surukle(p) { if (!this.tut) return; this.cekV = kisit((this.tutY - p.y) / 190, -1, 1); Ses.tutCek(this.cekV); }, // basılıyken yukarı aşağı çekmek sesi değiştirir, puanı değil
  birak() { const n = this.tut; if (!n) return; this.tut = null; Ses.tutBit(); if (n.d !== 'tut') return; const kal = n.t + n.u - this.t; if (kal > n.u * this.et.tut) { this.kacir(n); Ses.nefesBit(); } else { this.say(n, n.iyi && kal < this.et.son); if (kal > .12) Ses.nefesBit(); } },
  say(n, iyi) { this.hu = Math.min(1, this.hu + (n.u ? .3 : iyi ? .17 : .09)); if (n.u) Titre.yap('hafif'); n.d = iyi ? 'tam' : 'yakin'; if (iyi) { this.tam++; this.seri++; this.uyum = Math.min(1, this.uyum + .06); if (this.seri % 8 === 0) { this.ek++; puan(cek('zk_seri', SOZ.zikir.seri), 540, this.P1 - 40, { z: 46, c: '#f9dd7d' }); this.kisi.forEach(k => { k.yuz = 'mutlu'; k.kt = 1.1; }); } } else { this.yakin++; this.uyum = Math.min(1, this.uyum + .02); } for (let i = 0; i < (iyi ? 5 : 2); i++) toz.push({ x: 540 + rs(-30, 30), y: this.ly, vx: rs(-120, 120), vy: rs(-200, -60), g: 260, t: 0, o: .6, s: rs(3, 6), c: '#ffe06a' }); },
  kacir(n) { this.hu *= .72; n.d = 'kacti'; this.kacti++; this.seri = 0; this.uyum = Math.max(0, this.uyum - .09); const k = sec(this.kisi); k.yuz = 'ters'; k.kt = .8; },
  yuru(dt) {
    if (this.asama === 'cal') { if (!this.tut) this.hu += (.1 - this.hu) * (1 - Math.exp(-dt / 4)); this.dugun || Ses.huSeviye(this.hu); } else if (this.hu > 0) { this.hu = Math.max(0, this.hu - dt * .55); Ses.huSeviye(this.hu); } // nefes vurdukça yükselir, bırakınca birkaç saniyede iner
    this.zip *= Math.pow(.0006, dt); this.dalga = this.dalga.filter(d => (d.t += dt * 2.4) < 1); for (const k of this.kisi) if (k.kt > 0 && (k.kt -= dt) <= 0) k.yuz = 'kirp'; this.isik += ((this.asama === 'cal' ? this.uyum : .7) - this.isik) * Math.min(1, dt * 2);
    if (this.asama === 'cal') { // saat sesten düzeltilir; ses durursa kareden sürer
      const s = Ses.saat(), yeni = s !== this.sonS; this.sonS = s; if (s === null) this.s0 = null; else if (this.s0 === null) this.s0 = s - this.t - dt;
      const e = s === null || !yeni ? 0 : s - this.s0 - this.t - dt; if (Math.abs(e) > .3) this.s0 += e; this.t += dt + (Math.abs(e) > .3 ? 0 : kisit(e * .15, -dt * .5, dt * .5)); // ses saati takılsa da taneler durmaz, geri de gitmez
      Ses.tutYuru(); if (this.turN < this.tur.length && this.t >= this.tur[this.turN]) { this.turN++; puan(this.turN === this.tur.length ? "Last round, the fastest" : "Speeding up", 540, this.P1 - 40, { z: 50, c: '#a6eadb', o: 1.7, vy: -60, g: 30 }); Titre.yap('hafif'); }
      while (this.pi < this.vurus.length && this.vurus[this.pi].t < this.t + .28) { const v = this.vurus[this.pi++], g = v.t - this.t; if (this.dugun) Ses.bendirPlan(g, v.dum, v.t < 0 ? .55 : .3); else Ses.huPlan(g, v.i, v.bt, this.hu); if (this.dugun && v.t >= 0 && v.dum) Ses.neyPlan(g, v.bt, this.pi, .55 + .45 * this.uyum); }
      for (const n of this.tane) { if (n.d) continue; if (n.t < this.t - this.et.uz) this.kacir(n); else break; } const n = this.tut; if (n && this.t >= n.t + n.u) { this.tut = null; Ses.tutBit(); this.say(n, n.iyi); }
      if ((this.yeniT -= dt) < 0) { this.yeniT = 5.5; if (this.uyum > .72 && this.kisi.length < Math.min(YER.length, this.l.length)) { const k = { id: this.l[this.kisi.length], yuz: 'mutlu', kt: 2, gir: 0, faz: rs(-1, 1) }; this.kisi.push(k); canlan(.8, t => k.gir = t); Ses.kapi(); } else if (this.uyum < .3) { const u = sec(this.kisi); u.uyku = 1; } } if (this.uyum > .6) this.kisi.forEach(k => k.uyku = 0);
      if (this.uyum > .7 && Math.random() < dt * 9 && !az) toz.push({ x: rs(120, 960), y: this.P1 - rs(60, 380), vx: rs(-12, 12), vy: rs(-70, -30), g: -8, t: 0, o: 1.6, s: rs(2, 4), c: '#ffe9a0' });
      if (this.t > this.son.t + this.son.u + .7) this.bitir();
    }
    let v = this.vurus[0], j = 0; for (let i = 0; i < this.vurus.length && this.vurus[i].t <= this.t; i++) { v = this.vurus[i]; j = i; } this.faz = this.asama === 'cal' ? j + kisit((this.t - v.t) / v.bt, 0, 1) : (this.faz || 0) + dt * .5;
  },
  bitir() {
    const n = this.tane.length, oran = this.oran = (this.tam + .6 * this.yakin) / n, k = this.kavanoz, D = HR.zikir; this.asama = 'son'; const once = S.halka; let buyu = oran >= .88 ? 3 : oran >= .68 ? 2 : oran >= .42 ? 1 : 0; if (oran >= .68) buyu += this.et.buyu + (this.uzun ? 1 : 0); if (k) buyu = Math.max(-1, buyu - 2); S.halka = kisit(S.halka + buyu, 3, HR.enCok); S.zikirSay = (S.zikirSay || 0) + 1;
    let mm = oran < .3 ? 0 : D.mm * oran * (halkaDurak() >= 7 ? 1.6 : halkaDurak() >= 3 ? 1.35 : 1) * (this.uzun ? 1.3 : 1) * this.et.mm + this.et.seri * this.ek; if (k) mm = D.kavanozMm + mm * .3; const para = k ? Math.max(10, Math.round((D.para + Math.min(40, once) * D.kisiPara) * (.4 + .6 * oran) / 5) * 5) : 0; if (!k) for (const e in S.guven) S.guven[e] = kisit(S.guven[e] + D.guven * this.et.guven * oran, 5, 100);
    S.mm = mmIt(S.mm, mm); if (para) S.para += para; S.bugun.tane = this.tam + this.yakin; S.bugun.halka = S.halka - once; S.aksam = null; Basari.en('tane', n > 33 ? Math.max(0, 33 - n + this.tam + this.yakin) : this.tam + this.yakin); if (oran >= .42) Basari.say('zikir'); Kayit.yaz(); // önce kaydedilir, sonra gösterilir
    this.sonuc = { tut: this.tam + this.yakin, n, once, sim: S.halka, para, soz: cek('zk_' + (k ? 'kavanoz' : oran >= .7 ? 'iyi' : oran >= .42 ? 'orta' : 'zor'), SOZ.zikir[k ? 'kavanoz' : oran >= .7 ? 'iyi' : oran >= .42 ? 'orta' : 'zor']), durak: HR.durak.find(d => once < d[0] && S.halka >= d[0]) }; this.kisi.forEach(q => { q.uyku = 0; q.yuz = oran >= .42 ? 'mutlu' : ''; q.kt = 0; });
    bekle(.5, () => { if (Math.abs(mm) > .05) Metre.dur(mm); if (para) { this.kavanoz = 2; Ses.para(4); puan('+' + tl(para), 470, this.P1 - 220); } else Ses.sevinc(); const s = this.soz = { t: this.sonuc.soz, a: 0 }; canlan(.3, t => s.a = t); }); this.sT_ = 0; canlan(.6, t => this.sT_ = t, null, .7);
    this.gec = () => { this.gec = null; ayakVar() ? git(Ayakkabi) : Halka.bitir(); }; bekle(1.5, () => this.asama = 'bitti');
  },
  bendirCiz(x, y, r) {
    const z = this.zip; c.save(); c.translate(x, y); c.scale(1 - z * .035, 1 - z * .035); for (const d of this.dalga) { c.globalAlpha = (1 - d.t) * .7; c.strokeStyle = '#ffe06a'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, r + 14 + d.t * 90, 0, 7); c.stroke(); } c.globalAlpha = 1;
    const D = (q, f) => { c.fillStyle = f; c.beginPath(); c.arc(0, 0, q, 0, 7); c.fill(); }; kalip('bendir' + Math.round(r) + (RES[HARITA.yildiz[0]] ? 1 : 0), [-r - 24, -r - 24, 2 * r + 56, 2 * r + 64], 1, () => { c.fillStyle = 'rgba(5,8,40,.4)'; c.beginPath(); c.ellipse(8, 18, r + 12, r + 10, 0, 0, 7); c.fill(); D(r + 9, Kalem.INK); D(r + 4, '#c2703a'); c.save(); c.beginPath(); c.arc(0, 0, r + 4, 0, 7); c.clip(); c.fillStyle = '#8f4a24'; c.beginPath(); c.arc(10, 14, r + 4, 0, 7); c.arc(-4, -6, r + 2, 0, 7, true); c.fill('evenodd'); c.restore(); D(r * .895 + 4, Kalem.INK);
    const g = c.createRadialGradient(-r * .25, -r * .3, r * .1, 0, 0, r * .9); g.addColorStop(0, '#fff3d6'); g.addColorStop(.7, '#f4d9a6'); g.addColorStop(1, '#dcae72'); D(r * .895, g); c.strokeStyle = 'rgba(179,38,58,.85)'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, r * .74, 0, 7); c.stroke(); c.strokeStyle = '#1f3f96'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r * .69, 0, 7); c.stroke();
    for (let i = 0; i < 16; i++) { c.save(); c.rotate(i * .3927 + .196); c.translate(0, -r * .815); c.fillStyle = i % 2 ? '#1f3f96' : '#b3263a'; c.beginPath(); c.moveTo(0, -r * .045); c.lineTo(r * .034, 0); c.lineTo(0, r * .045); c.lineTo(-r * .034, 0); c.fill(); c.restore(); } for (let i = 0; i < 8; i++) { c.save(); c.rotate(i * .7854 + .39); c.translate(0, -r * .955); c.fillStyle = Kalem.INK; c.beginPath(); c.arc(0, 0, r * .042, 0, 7); c.fill(); c.fillStyle = '#ffd34d'; c.beginPath(); c.arc(0, 0, r * .028, 0, 7); c.fill(); c.restore(); }
    sp('yildiz', 0, 0, { s: r / 72, a: .5 }); }); if (z > .05) { c.globalAlpha = z * .5; D(r * .895, '#fffbe8'); c.globalAlpha = 1; } c.restore();
  },
  saz() { return this.dugun ? 'zilli' : S.takili.calgi; },
  halY() { return Math.min(this.dy + Math.min(150, this.r * .72), H - sB * .8 - 112); },
  taneCiz(n, x, y, r) {
    const [f, sd, hl] = n.d === 'kacti' ? ['#6d6a96', '#4a4775', '#8f8cb8'] : n.d ? (S.takili.tesbih === 'altin' ? ['#ffffff', '#cfd4f2', '#ffffff'] : ['#ffe06a', '#e0a52a', '#fffbe0']) : n.u ? ['#35b3a4', '#1e7c74', '#a6eadb'] : TESBIH[S.takili.tesbih], w = n.u * this.HIZ, Y = q => this.ip(x + q); c.lineCap = 'round';
    if (n.u) { const P = () => { c.beginPath(); c.moveTo(x, Y(0)); for (let q = 0; q <= w; q += 20) c.lineTo(x + q, Y(q)); c.lineTo(x + w, Y(w)); }; P(); c.strokeStyle = Kalem.INK; c.lineWidth = r * 2 + 8; c.stroke(); P(); c.strokeStyle = f; c.lineWidth = r * 2; c.stroke(); if (n.d === 'tut') { const u = kisit((this.t - n.t) / n.u, 0, 1) * w; c.beginPath(); c.moveTo(x, Y(0)); for (let q = 0; q <= u; q += 12) c.lineTo(x + q, Y(q)); c.strokeStyle = '#fffbe0'; c.lineWidth = r * 1.1; c.stroke(); } }
    else { c.fillStyle = Kalem.INK; c.beginPath(); c.arc(x, y, r + 4, 0, 7); c.fill(); c.fillStyle = sd; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = f; c.beginPath(); c.arc(x - 2, y - 3, r - 4, 0, 7); c.fill(); } c.fillStyle = hl; c.beginPath(); c.ellipse(x - r * .3, y - r * .4, r * .3, r * .2, -.6, 0, 7); c.fill();
  },
  ip(x) { const u = (x - 540) / 540; return this.ly - 16 + u * u * 22; },
  ciz() {
    Halka.ciz(this, i => this.sal(i)); const { P1, ly, dy, r, t } = this;
    if (this.asama === 'cal' || this.asama === 'son') {
      c.save(); c.globalAlpha = this.asama === 'cal' ? 1 : 1 - (this.sT_ || 0); c.strokeStyle = Kalem.INK; c.lineWidth = 9; c.beginPath(); for (let x = -10; x <= 1090; x += 30) x < 0 ? c.moveTo(x, this.ip(x)) : c.lineTo(x, this.ip(x)); c.stroke(); c.strokeStyle = '#f0b42e'; c.lineWidth = 4; c.stroke();
      const yk = kisit(1 - Math.min(...this.tane.map(n => n.d ? 9 : Math.abs(n.t - t))) / .3, 0, 1); for (const n of this.tane) { const x = 540 + (n.t - t) * this.HIZ; if (x < -60 - n.u * this.HIZ || x > 1140) continue; this.taneCiz(n, x, this.ip(x), n.u || n.dum || Ses.sazMi(this.saz()) ? 28 : 20); /* büyük tane düm, küçük tane tek */ }
      c.lineWidth = 15; c.strokeStyle = Kalem.INK; c.beginPath(); c.arc(540, this.ip(540), 47 + yk * 5, 0, 7); c.stroke(); c.lineWidth = 8; c.strokeStyle = this.tut ? '#a6eadb' : '#fff8e2'; c.stroke(); c.fillStyle = '#fff8e2'; c.strokeStyle = Kalem.INK; c.lineWidth = 4; c.beginPath(); c.moveTo(522, ly + 58); c.lineTo(558, ly + 58); c.lineTo(540, ly + 78); c.closePath(); c.stroke(); c.fill(); calgiCiz(this.dugun ? 'zilli' : S.takili.calgi, this, 540, dy, r); if (this.halileVar) { malCiz('halile', 104, this.halY(), 56); yaz("cymbals", 104, this.halY() + 88, 28, { f: 'govde', c: '#cfd4f2' }); }
      const n = this.tane.find(q => !q.d), ip = t > 1 && !this.tut && n && n.t - t > 1.5 && this.asama === 'cal' ? "Breathe" : t < -this.b0 * 3 && !this.dugun ? `Tonight: ${this.tz.ad}${this.uzun ? ', long zikir' : ''}` : t < -this.b0 ? "Listen, hit when the bead meets the ring" : this.tut ? ({ ney: "Keep blowing", rebap: "Keep bowing" })[this.saz()] || "Trill it, hold on" : n && n.u && n.t - t < 1.3 && (S.zikirSay || 0) < 3 ? "Hold on the long beads" : t < 3 && !(S.zikirSay > 1) ? this.dugun ? "Hit the drum" : ({ ney: "Blow the ney", rebap: "Draw the bow", tambur: "Pluck the tambur", kanun: "Pluck the kanun", kudum: "Hit the kudüm", zilli: "Hit the drum", mazhar: "Hit the mazhar", nevbe: "Hit the nevbe", kasik: "Click the spoons" })[S.takili.calgi] || "Hit the drum" : ''; if (ip) { c.font = fnt(34); const w = c.measureText(ip).width + 100; c.save(); c.translate(540, dy); kitabeK(w, 82, {}); yaz(ip, 0, 12, 34); c.restore(); }
      const say = this.tam + this.yakin; const sy = Math.min(dy, this.halY() - 116) * (this.halileVar ? 1 : 0) || dy; yaz(`${say}`, 96, sy - 6, 72, { f: 'sayi', c: '#ffe06a' }); yaz(this.dugun ? "hits" : "beads", 96, sy + 36, 30, { f: 'govde', c: '#cfd4f2' }); // uyum: dik çubuk
      const ux = 996, uh = Math.min(300, r * 1.5), u0 = dy + uh / 2; c.lineCap = 'round'; c.strokeStyle = Kalem.INK; c.lineWidth = 34; c.beginPath(); c.moveTo(ux, u0); c.lineTo(ux, u0 - uh); c.stroke(); c.strokeStyle = '#3a4790'; c.lineWidth = 25; c.stroke(); c.strokeStyle = this.uyum > .7 ? '#ffe06a' : this.uyum > .35 ? '#35b3a4' : '#e4472c'; c.beginPath(); c.moveTo(ux, u0); c.lineTo(ux, u0 - uh * Math.max(.02, this.uyum)); c.stroke(); yaz("harmony", ux, u0 + 52, 30, { f: 'govde', c: '#cfd4f2' }); c.restore();
    }
    const q = this.sonuc, a = this.sT_ || 0; if (q && a > 0) { const alt = H - sB * .8 - 92, ust = P1 + 40, ort = (ust + alt - 60) / 2; c.save(); c.globalAlpha = a; yaz(`You hit ${q.tut} of ${q.n} beads`, 540, ort - 96, 54, { c: '#f9dd7d' }); const f = q.sim - q.once; yaz(f > 0 ? `The circle grew from ${q.once} to ${q.sim} people` : f < 0 ? `The circle fell from ${q.once} to ${q.sim} people` : `A circle of ${q.sim}`, 540, ort - 24, 42, { c: '#fff8e2' });
      const d = q.durak || HR.durak.find(z => q.sim < z[0]); const yz = q.durak ? `${d[1]} unlocked: ${d[2]}` : d ? `At ${d[0]} people, ${d[1]}: ${d[2]}` : "The circle has spread across the whole city"; satirla(yz, 34, 920, 'govde').s.forEach((s, i) => yaz(s, 540, ort + 44 + i * 44, 34, { f: 'govde', c: q.durak ? '#ffe06a' : '#cfd4f2' })); dugmeCiz(540, alt, 420, "To the till", 1, 0); c.restore(); }
    if (this.soz) { const [x, y] = Halka.agiz(0, P1); konus(this.soz.t, 540, y - 110, x, y, { a: this.soz.a, en: 700, z: 40 }); }
  },
};

// ================= SOHBET: soru gelir, cevap seçilir, basılı tutup anlatılır, uyutmadan bırakılır =================
const Sohbet = {
  yer() { Halka.yer(this); const h = H - sB * .8 - this.P1; this.rh = Math.min(188, (h - 100) / 3); this.y0 = this.P1 + 84; this.by = H - sB * .8 - 120; },
  basla() {
    S.vakit = 2; Halka.kur(this); this.yer(); Ust.para = S.para; Ses.sahne('gece'); const uy = SOHBET.filter(q => this.l.includes(q.kim)), sr = Hafiza.sira('sohbet', uy), s = []; for (const q of sr) if (s.length < 3 && !s.some(z => z.kim === q.kim)) s.push(q); for (const q of sr) if (s.length < 3 && !s.includes(q)) s.push(q);
    const on = s.map(q => q.kim), l = ['ruya', ...on, ...this.l].filter((k, i, z) => z.indexOf(k) === i).slice(0, Math.max(5, Math.min(7, S.halka))), ark = l.slice(1).sort(() => Math.random() - .5); this.kisi = ['ruya', ...ark].map((id, i) => ({ id, gir: 1, yuz: '', z: i })); s.sort(() => Math.random() - .5); this.sorular = s; this.no = 0; this.puan = 0; this.mm = 0; this.kazanc = 0; this.uyutma = 0; this.not = []; this.sonuc = null; this.soz = null; this.soru();
  },
  soru() { const q = this.q = Hafiza.duy('sohbet', this.sorular[this.no]); this.kim = Math.max(0, this.kisi.findIndex(k => k.id === q.kim)); this.asama = 'gel'; this.b = -1; this.sure = 0; this.tut = false; this.sec_ = null; this.kart = 0; this.sirala = [0, 1, 2].sort(() => Math.random() - .5); this.kisi.forEach(k => { k.uyku = 0; k.yuz = ''; k.kt = 0; }); bekle(this.no ? .2 : .6, () => { this.de(q.s, this.kim); Ses.tikir(.3); }); canlan(.35, t => this.kart = cik(t), () => this.asama = 'sec', this.no ? 1 : 1.5); },
  de(t, i) { const s = this.soz = { t, i, a: 0 }; canlan(.3, u => s.a = u); },
  hangi(p) { const i = Math.floor((p.y - this.y0) / this.rh); return i >= 0 && i < 3 ? i : -1; },
  bas(p) {
    if (this.asama === 'bitti') { this.gec && this.gec(); return; } if (p.y < this.P1) return; if (this.asama === 'sec') { this.b = this.hangi(p); if (this.b >= 0) Ses.dokun(); }
    else if (this.asama === 'anlat' && !this.tut) { this.tut = true; Ses.dokun(); }
  },
  birak(p, iptal) {
    if (this.asama === 'sec') { const b = this.b; this.b = -1; if (iptal || b < 0 || this.hangi(p) !== b) return; const s = this.sec_ = this.q.c[this.sirala[b]]; this.asama = 'anlat'; this.sure = 0; this.ideal = 1.1 + s.t.length * .031; this.uyuT = this.kisi.map((k, i) => this.ideal + .75 + rs(0, 1.6)); this.uyuT[(Math.random() * this.kisi.length) | 0] = this.ideal + .7; this.ek = cek('sh_uzat', SOZ.sohbet.uzat); this.soz = null; return; }
    if (this.asama === 'anlat' && this.tut) { this.tut = false; if (iptal && this.sure < .5) { this.sure = 0; return; } if (this.sure > .45) this.karar(); else this.sure = 0; }
  },
  karar() {
    const s = this.sec_, u = this.kisi.filter(k => k.uyku).length, erken = this.sure < this.ideal - .3, k = erken ? 'erken' : u ? 'gec' : 'tam', D = HR.sohbet; this.asama = 'tepki'; if (u) this.uyutma += u; const pay = k === 'tam' ? 1 : k === 'erken' ? .4 : .2; let mm = D[s.tip] * (s.tip === 'ovun' ? 1 : pay); this.mm += mm; if (k === 'tam') this.puan++; this.not.push(k);
    Metre.it(mm); if (s.tip === 'ovun') { this.kazanc += D.para; paraEkle(D.para, 540, this.P1 - 200, 3); puan('+' + tl(D.para), 540, this.P1 - 300); } if (k === 'tam' && s.tip !== 'ovun') for (const e in S.guven) S.guven[e] = kisit(S.guven[e] + .6, 5, 100);
    this.kisi.forEach((q, i) => { q.uyku = 0; q.yuz = k === 'tam' ? (s.tip === 'ovun' && i % 2 ? 'ters' : 'mutlu') : k === 'erken' ? '' : 'kirp'; }); k === 'tam' && s.tip !== 'ovun' ? Ses.sevinc() : k === 'gec' ? Ses.burus() : Ses.tikir(.6); puan(k === 'tam' ? "you stopped just right" : k === 'erken' ? "you cut it short" : 'uyuttun', 540, this.P1 - 60, { z: 46, c: k === 'tam' ? '#f9dd7d' : '#fff8e2', o: 1.5 });
    this.de(cek('sh_' + (k === 'tam' && s.tip === 'ovun' ? 'ovun' : k), SOZ.sohbet[k === 'tam' && s.tip === 'ovun' ? 'ovun' : k]), this.kim); const bit = this.no >= this.sorular.length - 1; if (bit) this.kaydet(); bekle(2.3, () => { this.soz = null; if (bit) this.bitir(); else { this.no++; this.soru(); } });
  },
  kaydet() { Basari.en('soz', this.puan); Basari.en('uyku', this.uyutma); const once = S.halka; S.halka = kisit(S.halka + (this.puan >= 3 ? 2 : this.puan >= 1 ? 1 : 0), 3, HR.enCok); S.bugun.sohbet = this.uyutma ? 1 : 2; S.bugun.halka = S.halka - once; S.aksam = null; this.sonuc = { once, sim: S.halka, durak: HR.durak.find(d => once < d[0] && S.halka >= d[0]) }; Kayit.yaz(); },
  bitir() { this.asama = 'son'; this.sT_ = 0; canlan(.5, t => this.sT_ = t); this.gec = () => { this.gec = null; Halka.bitir(); }; bekle(.8, () => this.asama = 'bitti'); },
  yuru(dt) {
    this.konusan = this.soz ? this.soz.i : this.asama === 'sec' ? this.kim : -1; this.isik += (.55 - this.isik) * dt; if (Math.random() < dt * .8) { const k = sec(this.kisi); if (!k.yuz && !k.uyku) { k.yuz = 'kirp'; k.kt = .14; } } for (const k of this.kisi) if (k.kt > 0 && (k.kt -= dt) <= 0 && !k.uyku) k.yuz = '';
    if (this.asama === 'anlat' && this.tut) { this.sure += dt; if ((this.lafT = (this.lafT || 0) - dt) < 0) { this.lafT = rs(.1, .17); Ses.laf(); } const e = this.sure / this.ideal; this.kisi.forEach((k, i) => { if (this.sure > this.uyuT[i]) { if (!k.uyku) { k.uyku = 1; Ses.puf(); } k.yuz = 'kirp'; k.kt = 0; } else if (e > .72 + (i % 3) * .06) { k.yuz = 'mutlu'; k.kt = 0; } }); if (this.sure > this.ideal + 4) { this.tut = false; this.karar(); } }
  },
  ciz() {
    Halka.ciz(this, i => { const k = this.kisi[i]; return k && k.uyku ? .11 * (i % 2 ? 1 : -1) + Math.sin(T * 1.4 + i) * .02 : Math.sin(T * .9 + i * 1.3) * .012; }); const { P1, y0, rh } = this, a = this.kart;
    if (this.asama === 'gel' || this.asama === 'sec') { { const k = this.q.kim, ad = this.kisi[this.kim].id === k ? adi(k) : "Someone in the circle", t = `${ad} is asking. What will you say?`; c.font = fnt(40); const w = c.measureText(t).width; yaz(t, 540 + 36, P1 + 60, 40, { c: '#f9dd7d' }); portre(this.kisi[this.kim].id, 540 - w / 2 - 14, P1 + 46, 32); yaz(`${this.no + 1}/${this.sorular.length}`, 1046, P1 + 60, 30, { a: 'right', f: 'sayi', c: '#cfd4f2' }); } this.sirala.forEach((j, i) => { const s = this.b === i ? .97 : 1; c.save(); c.globalAlpha = a; c.translate(540 + (1 - a) * (120 + i * 60), y0 + rh * (i + .5)); c.scale(s, s); kitabeK(1000, rh - 22, { icr: '#dca32e' }); yaz(this.q.c[j].y, 0, 16, 46); c.restore(); }); }
    else if (this.asama === 'anlat' || this.asama === 'tepki') {
      const s = this.sec_, t = s.t, n = Math.floor(t.length * Math.min(1, this.sure / this.ideal)), q = satirla(t, 43, 930, 'govde'); let k = n; const y = P1 + 96; q.s.forEach((l, i) => { const g = Math.min(l.length, Math.max(0, k)); k -= l.length + 1; c.font = fnt(43, 'govde'); const x = 540 - c.measureText(l).width / 2; yaz(l, x, y + i * 58, 43, { a: 'left', f: 'govde', c: 'rgba(207,212,242,.32)' }); if (g > 0) yaz(l.slice(0, g), x, y + i * 58, 43, { a: 'left', f: 'govde', c: '#fff8e2' }); }); if (this.sure > this.ideal + .45) yaz(this.ek, 540, y + q.s.length * 58 + 4, 41, { f: 'govde', c: '#ff9f86' });
      if (this.asama === 'anlat') { const by = this.by, bt = this.sure > this.ideal - .3 && this.tut; c.save(); c.translate(540, by); const z = this.tut ? .96 : 1 + Math.sin(T * 4) * .012; c.scale(z, z); kitabeK(760, 150, bt ? { f: '#f0b42e', sd: '#b8801a', icr: '#fff8e2' } : { f: '#e4472c', sd: '#ab2830', icr: '#f9dd7d' }); yaz(!this.tut ? "Hold to talk" : bt ? (this.kisi.some(k => k.uyku) ? "They're asleep, let go!" : "Let go now") : "You're talking…", 0, 18, 52, { c: bt ? Kalem.INK : '#fff8e2' }); c.restore(); if (!this.tut && !this.no) yaz("Let go when you're done, or they'll nod off", 540, by - 104, 34, { f: 'govde', c: '#cfd4f2' }); }
    } else if (this.sonuc) { const q = this.sonuc, z = this.sT_ || 0, alt = H - sB * .8 - 92, ort = (P1 + 40 + alt - 60) / 2, f = q.sim - q.once; c.save(); c.globalAlpha = z; yaz(this.puan >= 3 ? "All three answers hit home" : this.uyutma ? `${this.uyutma} fell asleep during the talk` : "The talk is over, and so is the tea", 540, ort - 90, 50, { c: '#f9dd7d' }); yaz(f > 0 ? `The circle grew from ${q.once} to ${q.sim} people` : `A circle of ${q.sim}`, 540, ort - 18, 42, { c: '#fff8e2' }); const d = q.durak || HR.durak.find(v => q.sim < v[0]); if (d) satirla(q.durak ? `${d[1]} unlocked: ${d[2]}` : `At ${d[0]} people, ${d[1]}: ${d[2]}`, 34, 920, 'govde').s.forEach((s, i) => yaz(s, 540, ort + 48 + i * 44, 34, { f: 'govde', c: q.durak ? '#ffe06a' : '#cfd4f2' })); dugmeCiz(540, alt, 420, "To the till", 1, 0); c.restore(); }
    if (this.soz) { const x = YER[this.soz.i][0], y = P1 + Halka.tepe(this.kisi[this.soz.i].id, this.soz.i); konus(this.soz.t, x, Math.max(this.band + 120, Math.min(y - 128, P1 - 800)), x, y - 8, { a: this.soz.a, en: 700, z: 41 }); } // balon konuşanın üstünde durur, ucu başına iner
  },
};
