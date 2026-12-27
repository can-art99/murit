// EKLER: titreşim, başarımlar ve ayarlar. Oyunun üstüne açılan panel oyunu durdurur, kapanınca kaldığı yerden sürer.
const ayarOku = (k, y) => { try { return localStorage.getItem(KAYIT + k) ?? y; } catch (e) { return y; } }, ayarYaz = (k, v) => { try { localStorage.setItem(KAYIT + k, v); } catch (e) {} };

// ================= TİTREŞİM: iPhone uygulamasında gerçek dokunuş motoru, Android tarayıcıda kısa titreşim =================
const Titre = {
  acik: true, son: {}, MS: { secim: 8, yumusak: 10, hafif: 12, orta: 20, agir: 38, basari: [14, 60, 22], uyari: [22, 70, 22] },
  kopru: () => window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.titre,
  varMi() { return !!this.kopru() || (!!navigator.vibrate && /Android/i.test(navigator.userAgent)); },
  yap(t) { if (!this.acik) return; const n = performance.now(); if (n - (this.son[t] || -999) < 45) return; this.son[t] = n; const k = this.kopru(); try { k ? k.postMessage(t) : this.varMi() && navigator.vibrate(this.MS[t]); } catch (e) {} },
  // hangi ses hangi titreşimle gelir
  bagla() {
    const M = { dokun: 'secim', cam: 'hafif', seker: 'hafif', kepce: 'orta', tepsi: 'yumusak', kepenk: 'agir', lamba: 'orta', sevinc: 'basari', burus: 'uyari', basamak: 'basari', miyav: 'yumusak', kapi: () => Sahne.su === Zikir ? null : 'orta', nota: (d, s, k, at) => at ? null : 'hafif', tikir: () => Sahne.su === Carsi ? 'yumusak' : null, bendir: (dum, k) => dum ? k >= 1 ? 'orta' : 'hafif' : 'yumusak' };
    for (const ad in M) { const f = Ses[ad], t = M[ad]; Ses[ad] = (...a) => { const q = typeof t === 'function' ? t(...a) : t; if (q) this.yap(q); return f(...a); }; }
  },
};
Titre.bagla();

// ================= BAŞARIMLAR: oyun baştan başlasa da silinmez =================
const BASARI = [
  { id: 'ilkcay', ad: "First pot", t: "Serve one tea exactly as asked", k: s => [s.iyi || 0, 1] },
  { id: 'demli', ad: "Steady hand", t: "Serve 25 teas exactly as asked", k: s => [s.iyi || 0, 25] },
  { id: 'sofra', ad: "Empty plates", t: "Send everyone home full five times", k: s => [s.sofra || 0, 5] },
  { id: 'gonul', ad: "An old friend", t: "Raise a shopkeeper's trust to 90", k: () => [Math.round(Math.max(...Object.values(S.guven))), 90] },
  { id: 'kepenk', ad: "Pushed too far", t: "Push until a shutter comes down", k: s => [s.kepenk || 0, 1] },
  { id: 'zikir', ad: "Joined in", t: "Finish a zikir in harmony", k: s => [s.zikir || 0, 1] },
  { id: 'tane', ad: "Thirty-three", t: "Hit all 33 beads in one zikir", k: s => [s.tane || 0, 33] },
  { id: 'halka', ad: "Out of cushions", t: "Grow the circle to 33 people", k: () => [S.halka, 33] },
  { id: 'soz', ad: "Just right", t: "Stop at the right moment all three times", k: s => [s.soz || 0, 3] },
  { id: 'uyku', ad: "Lullaby", t: "Put 5 people to sleep in one talk", k: s => [s.uyku || 0, 5] },
  { id: 'dam', ad: "No more bowls", t: "Mend the lodge's roof", k: () => [Math.min(S.top.tamir, G.dam), G.dam] },
  { id: 'dilek', ad: "Wish partner", t: "Grant five wishes in one game", k: () => [S.yildiz, 5] },
  { id: 'ust', ad: AYAR.mm.basamak[AYAR.mm.basamak.length - 1].ad, t: "Reach the top of the mürit-meter", k: () => [basamakNo(S.mm), MM.basamak.length - 1] },
  { id: 'alt', ad: "The cat saw it", t: `Fall to ${AYAR.mm.basamak[0].ad} on the mürit-meter`, k: () => [S.gun > 1 && basamakNo(S.mm) === 0 ? 1 : 0, 1] },
  { id: 'son', ad: "14 mornings", t: "Complete fourteen days", k: () => [S.bitti ? AYAR.gunSayisi : Math.min(AYAR.gunSayisi, S.gun - 1), AYAR.gunSayisi] },
  // ---- ustalık ----
  { id: 'cay100', ad: "Stove master", t: "Serve 100 teas exactly as asked", k: s => [s.iyi || 0, 100], y: '100' },
  { id: 'cay500', ad: "Out of glasses", t: "Serve 500 teas exactly as asked", k: s => [s.iyi || 0, 500], y: '500' },
  { id: 'sofra25', ad: "All fed", t: "Send everyone home full 25 times", k: s => [s.sofra || 0, 25] },
  { id: 'gun30', ad: "One month", t: "Reach day 30", k: () => [S.gun, 30], y: '30' },
  { id: 'gun100', ad: "100 mornings", t: "Reach day 100", k: () => [S.gun, 100], y: '100' },
  { id: 'halka66', ad: "Out the door", t: "Grow the circle to 66 people", k: () => [S.halka, 66] },
  { id: 'halka99', ad: "Ninety-nine", t: "Grow the circle to 99 people", k: () => [S.halka, 99], y: '99' },
  { id: 'zikir25', ad: "Deep breath", t: "Finish 25 zikirs in harmony", k: s => [s.zikir || 0, 25] },
  { id: 'esnaf5', ad: "Bazaar star", t: "Raise five shopkeepers' trust to 80", k: () => [Object.values(S.guven).filter(g => g >= 80).length, 5] },
  { id: 'dilek15', ad: "Wish master", t: "Grant 15 wishes in one game", k: () => [S.yildiz, 15] },
  { id: 'boya', ad: "Fresh paint", t: "Put 450 ₺ in total into repairs", k: () => [S.top.tamir, G.boya] },
  { id: 'cesme', ad: "Water flows", t: "Put 1200 ₺ in total into repairs", k: () => [S.top.tamir, G.cesme] },
  { id: 'kazan2', ad: "Overflowing pot", t: "Put 2000 ₺ in total into the pot", k: () => [S.top.kazan, 2000] },
  { id: 'fakir2', ad: "All warm", t: "Give the poor 2000 ₺ in total", k: () => [S.top.fakir, 2000] },
  { id: 'tavus', ad: "Roof peacock", t: "Pocket 1700 ₺ in total", k: () => [S.top.cep, G.gosteris[2]] },
  // ---- merak ----
  { id: 'hik1', ad: "Good listener", t: "Hear one guest's story to the end", k: () => [Object.keys(HIKAYE).filter(k => hikNe(k).n === 3).length, 1] },
  { id: 'hik5', ad: "All friends", t: "Befriend five guests", k: () => [Object.keys(HIKAYE).filter(dostMu).length, 5] },
  { id: 'baskin', ad: "Cat on top", t: "Hide all the money from the Inspector", k: s => [s.baskin || 0, 1] },
  { id: 'koli8', ad: "No door missed", t: "Deliver all 8 boxes in one go", k: s => [s.koli || 0, 8] },
  { id: 'koli50', ad: "Helping hand", t: "Deliver 50 boxes in total", k: s => [s.koliT || 0, 50] },
  { id: 'ara5', ad: "Fair scales", t: "Judge five quarrels rightly", k: s => [s.ara || 0, 5] },
  { id: 'kandil', ad: "Hot simit", t: "Hand out 18 simit on candle night", k: s => [s.kandil || 0, 1] },
  { id: 'dugun', ad: "Wedding house", t: "Keep a wedding lively to the end", k: s => [s.dugun || 0, 1] },
  { id: 'firtina', ad: "No drop lost", t: "Catch most of the drops in the storm", k: s => [s.firtina || 0, 1] },
  { id: 'saz', ad: "Musician", t: "Buy five instruments from the junk man", k: () => [S.mal.filter(m => (malBul(m) || {}).tur === 'calgi').length, 5] },
  { id: 'mal15', ad: "Junk fan", t: "Buy 15 things from the junk man", k: () => [S.mal.length, 15] },
  { id: 'suslu', ad: "Stylish mürit", t: "Buy yourself six garments", k: () => [CZL.kilik.filter(q => S.kilik.includes(q[0])).length, 6] },
  { id: 'kedi4', ad: "Sultan cat", t: "Buy all four accessories for the cat", k: () => [CZL.kedi.filter(q => S.kilik.includes(q[0])).length, 4] },
  { id: 'kasa', ad: "Till is full", t: "Sit down with 1000 ₺ in one night", k: s => [s.kasa || 0, 1000] },
  { id: 'herkes', ad: "Knows them all", t: "Serve tea to every guest", k: () => { const l = Object.keys(AYAR.misafirler); return [l.filter(k => S.geldi[k]).length, l.length]; } },
];
const BSAYFA = ["Beginner", "Mastery", "Curiosity"];
const Basari = {
  v: { a: {}, s: {} }, sira: [], su: null, t: 0,
  oku() { try { const q = JSON.parse(ayarOku('-basari', '')); if (q && q.a && q.s) this.v = q; } catch (e) {} }, yaz() { ayarYaz('-basari', JSON.stringify(this.v)); },
  sayi() { return BASARI.filter(b => this.v.a[b.id]).length; },
  say(k, n = 1) { this.v.s[k] = (this.v.s[k] || 0) + n; this.yaz(); this.bak(); }, en(k, n) { if (n > (this.v.s[k] || 0)) { this.v.s[k] = n; this.yaz(); } this.bak(); },
  bak() { if (!S) return; const y = []; for (const b of BASARI) { if (this.v.a[b.id]) continue; const [n, h] = b.k(this.v.s); if (n >= h) { this.v.a[b.id] = 1; y.push(b); } } if (!y.length) return; y.length > 2 ? this.sira.push({ id: y[0].id, ad: `${y.length} achievements at once` }) : this.sira.push(...y); this.yaz(); },
  yuru(dt) { if (!this.su) { if (!this.sira.length || Sahne.gecis < 1) return; this.su = this.sira.shift(); this.t = 0; Ses.basamak(); } this.t += dt; if (this.t > 3.2) this.su = null; },
  ciz() { const b = this.su; if (!b) return; const a = Math.min(1, this.t * 4, (3.2 - this.t) * 4), y = Ust.y + 84; c.save(); c.globalAlpha = Math.max(0, a); c.translate(540, y - (1 - cik(a)) * 160); kalip('bildiri', [-540, -110, 1080, 230], 1, () => Kalem.kitabe(c, 980, 176, { f: '#fbdc8c', sd: '#dcae3f', icr: '#b3712a' })); this.resim(b.id, -370, 0, 66, 1); yaz("Achievement unlocked", -284, -22, 34, { a: 'left', f: 'govde', c: '#8a3b1c' }); yaz(b.ad, -284, 38, 54, { a: 'left' }); c.restore(); },
  resim(id, x, y, r, oldu) { // yuvarlak rozet; kazanılmamışsa soluk
    c.save(); c.translate(x, y); c.scale(r / 82, r / 82); c.fillStyle = Kalem.INK; c.beginPath(); c.arc(0, 0, 87, 0, 7); c.fill(); c.fillStyle = oldu ? '#dca32e' : '#b9ab90'; c.beginPath(); c.arc(0, 0, 82, 0, 7); c.fill(); c.beginPath(); c.arc(0, 0, 72, 0, 7); c.fillStyle = { kepenk: '#8f6fc0', alt: '#8f6fc0', uyku: '#4a5cb0', halka: '#4a5cb0', soz: '#8fc4d6', son: '#8fc4d6', ust: '#f9a88c' }[id] || '#fff1c4'; c.fill(); c.clip();
    const yz = t => yaz(t, 0, 24, 66, { f: 'sayi', c: '#fff8e2', k: Kalem.INK, kw: 12 }), orta = (ad, b, dx = 0, dy = 0) => { const m = HARITA[ad]; if (!m) return; const s = b / Math.max(m[3], m[4]); sp(ad, dx - (m[5] + m[3] / 2) * s, dy - (m[6] + m[4] / 2) * s, { s }); }, ucu = (a, b, d) => { sp(a, -46, 74, { s: .3 }); sp(b, 46, 74, { s: .3 }); sp(d, 0, 86, { s: .34 }); };
    const RS = { cay100: () => { sp('semaver', 6, 60, { s: .22 }); yaz('100', 0, 34, 54, { f: 'sayi', c: '#fff8e2', k: Kalem.INK, kw: 12 }); }, cay500: () => { for (const q of [-34, 34]) bardak(q, 58, .5, { dem: .34, su: .5 }); yaz('500', 0, 34, 54, { f: 'sayi', c: '#fff8e2', k: Kalem.INK, kw: 12 }); }, sofra25: () => { for (let i = 0; i < 4; i++) sp('tabak', 0, 40 - i * 22, { s: .34 }); }, gun30: () => yz('30'), gun100: () => yz('100'), halka66: () => ucu('ogretmen', 'simitci', 'teyze'), halka99: () => yz('99'), zikir25: () => { Zikir.bendirCiz.call({ zip: 0, dalga: [] }, 0, 0, 56); yaz('25', 0, 20, 52, { f: 'sayi', c: '#fff8e2', k: Kalem.INK, kw: 11 }); }, esnaf5: () => { for (let i = 0; i < 5; i++) kalp([-34, 0, 34, -18, 18][i], [-16, -16, -16, 20, 20][i], 18, 1); }, dilek15: () => { sp('yildiz', -26, 16, { s: .8 }); sp('yildiz', 26, 16, { s: .8 }); sp('yildiz', 0, -24, { s: .9 }); },
      boya: () => orta('ev_boya', 150), cesme: () => orta('cesme', 124), kazan2: () => orta('s_kazan', 124), fakir2: () => orta('koli', 112), tavus: () => orta('tavus', 132, 0, 6), hik1: () => { c.translate(0, -8); Kalem.balon(c, 112, 70, 14, 52); kalp(0, 0, 20, 1); }, hik5: () => { sp('simitci', -32, 82, { s: .36 }); sp('hemsire', 34, 82, { s: .36 }); }, baskin: () => sp('mufettis', 0, 96, { s: .38 }), koli8: () => { orta('koli', 96, 0, -6); yaz('8', 0, 50, 54, { f: 'sayi', c: '#fff8e2', k: Kalem.INK, kw: 11 }); }, koli50: () => { orta('koli', 70, -26, 20); orta('koli', 70, 28, 20); orta('koli', 70, 0, -26); }, ara5: () => { Kalem.ciz(c, '-5,-44* 5,-44* 5,42* -5,42*', { f: '#dca32e', golge: 0 }); Kalem.ciz(c, '-48,-36* 48,-36* 48,-27* -48,-27*', { f: '#dca32e', golge: 0 }); for (const x of [-44, 44]) { c.strokeStyle = Kalem.INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x, -28); c.lineTo(x - 18, 10); c.moveTo(x, -28); c.lineTo(x + 18, 10); c.stroke(); Kalem.ciz(c, `${x - 24},9* ${x + 24},9* ${x + 13},25 ${x - 13},25`, { f: '#e4472c', golge: 0 }); } Kalem.ciz(c, '-26,40* 26,40* 20,50* -20,50*', { f: '#dca32e', golge: 0 }); },
      kandil: () => orta('kandil', 118), dugun: () => { kalp(-18, 6, 34, 1); kalp(24, -8, 26, 1); }, firtina: () => { for (const [x, y, s] of [[-26, 10, 1], [24, 20, .8], [4, -28, .9]]) { c.save(); c.translate(x, y); c.scale(s, s); Kalem.ciz(c, '0,-30* 20,4 14,22 0,27 -14,22 -20,4', { f: '#7cc4ec', golge: 0 }); c.restore(); } }, saz: () => malCiz('rebap', 0, 0, 68), mal15: () => malCiz('kehribar', 0, 0, 68), suslu: () => { c.scale(.95, .95); sp('gunduz0', 0, 208, { s: .46 }); c.translate(0, -29); c.scale(.46, .46); }, kedi4: () => sp('gkedi1', 0, 82, { s: .5 }), kasa: () => { orta('para_orta', 66, -22, 14); orta('para_orta', 66, 24, 18); orta('para_dik', 62, 0, -26); }, herkes: () => ucu('balikci', 'hemsire', 'zengin') };
    if (RS[id]) RS[id](); else
    if (id === 'ilkcay') bardak(0, 62, .62, { dem: .3, su: .5 }); else if (id === 'demli') for (const [q, d] of [[-36, .2], [36, .55], [0, .34]]) bardak(q, q ? 44 : 62, .48, { dem: d, su: .8 - d }); else if (id === 'sofra') sp('kazan', 0, 54, { s: .46 }); else if (id === 'gonul') kalp(0, 2, 50, 1); else if (id === 'kepenk') sp('i_kapali', -82, 6, { s: .92 }); else if (id === 'zikir') Zikir.bendirCiz.call({ zip: 0, dalga: [] }, 0, 0, 50);
    else if (id === 'tane') { for (let i = 0; i < 11; i++) { const u = i * .571 - 1.57; c.fillStyle = Kalem.INK; c.beginPath(); c.arc(Math.cos(u) * 52, Math.sin(u) * 52, 13, 0, 7); c.fill(); c.fillStyle = i ? '#ee8b34' : '#35b3a4'; c.beginPath(); c.arc(Math.cos(u) * 52, Math.sin(u) * 52, 10, 0, 7); c.fill(); } yaz('33', 0, 17, 46, { f: 'sayi' }); }
    else if (id === 'halka') { sp('postaci', -46, 74, { s: .3 }); sp('balikci', 46, 74, { s: .3 }); sp('ruya', 0, 86, { s: .34 }); } else if (id === 'soz') { c.translate(0, -8); Kalem.balon(c, 112, 70, 14, 52); c.fillStyle = '#e4472c'; for (const q of [-26, 0, 26]) { c.beginPath(); c.arc(q, 0, 7, 0, 7); c.fill(); } } else if (id === 'uyku') { yaz('z', -30, 40, 60, { c: '#fff8e2' }); yaz('z', 6, 12, 76, { c: '#fff8e2' }); yaz('z', 40, -20, 52, { c: '#fff8e2' }); }
    else if (id === 'dam') sp('takim', 0, 50, { s: .44 }); else if (id === 'dilek') sp('yildiz', 0, 0, { s: 1.5 }); else if (id === 'ust') Metre.govde(0, 4, .62, 97); else if (id === 'alt') sp('gkedi0', 0, 74, { s: .5 }); else yz('14'); c.restore(); if (!oldu) { c.save(); c.globalAlpha *= .62; c.fillStyle = '#e9dcbc'; c.beginPath(); c.arc(x, y, r * .88, 0, 7); c.fill(); c.restore(); }
  },
};

// ================= PANEL: ayarlar ve başarımlar =================
function sifirla() { // her şey silinir: kayıt, başarımlar, duyulan sözler. Ses ve titreşim ayarı kalır
  for (const k of ['', '-basari', '-duyulan']) try { localStorage.removeItem(KAYIT + k); } catch (e) {} Kayit.ram = null; Basari.v = { a: {}, s: {} }; Basari.sira = []; Basari.su = null; Hafiza.v = {}; Hafiza.yaz(); S = yeniOyun(); Panel.kapat(); git(Giris); }
const Panel = {
  su: null, a: 0, foto: null, b: null, sec: null,
  ac(n) { if (this.su === 'takim' && n !== 'takim') Takim.geriAl(); if (!this.su) { const q = this.foto || document.createElement('canvas'); q.width = tuval.width; q.height = tuval.height; q.getContext('2d').drawImage(tuval, 0, 0); this.foto = q; this.a = 0; this.kok = n; } this.su = n; this.b = null; this.sec = null; this.yer(); },
  kapat() { if (this.su === 'takim') Takim.geriAl(); this.su = null; Ses.tutBit(); if (this.foto) this.foto.width = this.foto.height = 1; Zikir.s0 = null; Dugun.s0 = null; }, // zikir ritmi durduğu yerden sürer
  yer() { const h = this.su === 'dolap' ? 1350 : this.su === 'ayar' ? (this.evde() ? 1040 : 1296) : this.su === 'takim' ? Math.min(H - sT - sB - 40, 1640) : this.su === 'sifir' ? 840 : this.su === 'cuzdan' ? Math.min(H - sT - sB - 40, 1640) : this.su === 'metre' || this.su === 'hikaye' ? Math.min(H - sT - sB - 40, 1640) : Math.min(H - sT - sB - 60, 1760); this.h = h; this.y = sT + (H - sT - sB - h) / 2; if (this.foto && (this.foto.width !== tuval.width || this.foto.height !== tuval.height)) this.foto.width = 1; if (this.su === 'defter') Defter.yer(); },
  evde: () => Sahne.su === Giris, don() { return this.kok === this.su ? 'kapat' : this.kok; }, // alt panelden bir önceki yere
  defter() { Defter.geri = null; Defter.sy = 'yol'; Defter.bk = {}; Defter.b = null; Defter.t = 0; for (const k in AYAR.esnaflar) yukle('e_' + k).catch(() => {}); this.ac('defter'); this.kok = 'defter'; Ses.kagit(); }, // oyunu bozmadan defter: gün tabelasından ya da ayarlardan
  satir() { return [['ses', "Sound", !Ses.sessiz(), ''], ['muzik', "Music", Ses.muzikVar(), Ses.sessiz() ? "turn sound on first" : ''], ['titre', "Vibration", Titre.acik && Titre.varMi(), Titre.varMi() ? '' : "iPhone only"], ['haber', "Reminders", Haberci.varMi() && Haberci.acik && Haberci.durum === 'izin', !Haberci.varMi() ? "iPhone only" : Haberci.durum === 'yok' ? "off on phone" : '']]; },
  dugme() { const y = this.y, h = this.h; if (this.su === 'takim') return Takim.satis ? [['geri', 290, y + h - 92, 400, "Restore purchases", 0, { t: 'yazi', h: 56 }], [this.don(), 750, y + h - 92, 380, "Done", 1]] : [[this.don(), 540, y + h - 92, 420, "Done", 1]]; if (this.su === 'metre' || this.su === 'cuzdan' || this.su === 'hikaye') return [[this.don(), 540, y + h - 92, 420, "Done", 1]]; if (this.su === 'sifir') return [['ayar', 540, y + h - 250, 700, "Cancel", 1], ['sil', 540, y + h - 110, 700, "Yes, erase everything", 0]]; if (this.su === 'dolap') return [['kapat', 540, y + h - 96, 420, "Done", 1]]; if (this.su === 'basari') return [[this.don(), 540, y + h - 100, 420, this.kok === 'basari' ? "Close" : "Back", 1]]; const ev = this.evde(), L = this.satir().map(([n, ad, on, alt], i) => [n, 180 + i * 240, y + 268, 216, ad, 0, { t: 'ses', on, alt, h: 105 }]), K = [...(ev ? [] : [['defter', "Ledger"]]), ['basari', `Awards ${Basari.sayi()}/${BASARI.length}`], ...(Takim.acik ? [['takim', "Looks"]] : []), ...(ev ? [] : [['cuzdan', "Clothes"]])];
    K.forEach(([n, ad], i) => L.push([n, K.length % 2 && i === K.length - 1 ? 540 : 312 + (i % 2) * 456, y + 552 + (i >> 1) * 256, 432, ad, 0, { t: 'kart', h: 118 }])); const a = [['dil', DIL === 'en' ? "Türkçe" : "English"], ['tanit', "Guide"], ...(ev ? [] : [['ev', "Main screen"]]), ['sifir', "Start over"]]; L.push(['kapat', 540, y + h - 214, 620, ev ? "Done" : "Back to game", 1]); a.forEach(([n, ad], i) => L.push([n, 540 + (i - (a.length - 1) / 2) * (ev ? 290 : 228), y + h - 84, ev ? 260 : 204, ad, 0, { t: 'yazi', h: 52, z: ev ? 36 : 32 }])); return L; },
  hangi(p) { if (this.su === 'defter') return Defter.hangi(p); for (const [n, x, y, w, , , o] of this.dugme()) if (Math.abs(p.x - x) < w / 2 + 10 && Math.abs(p.y - y) < (o ? o.h : 64)) return n; if (this.su === 'metre') { const { u, rh } = this.mmYer(this.h), n = MM.basamak.length, i = n - 1 - Math.floor((p.y - this.y - u) / rh); if (p.x > 90 && p.x < 990 && i >= 0 && i < n) return 'r' + i; } else if (this.su === 'takim') { const q = Takim.hangi(p, this.y, this.h); if (q) return q; } else if (this.su === 'cuzdan') { const q = Cuzdan.hangi(p, this.y, this.h); if (q) return q; } else if (this.su === 'dolap') { const q = Dolap.hangi(p, this.y); if (q) return q; } else if (this.su === 'basari') { if (Math.abs(p.y - this.y - 244) < 44) { const i = Math.floor((p.x - 75) / 310); if (i >= 0 && i < 3) return '@s' + i; } const [u, rh] = this.izgara(), i = Math.floor((p.y - u) / rh), j = Math.floor((p.x - 75) / 310); if (i >= 0 && i < 5 && j >= 0 && j < 3) return 'r' + (this.syf * 15 + i * 3 + j); } return p.y < this.y || p.y > this.y + this.h || p.x < 50 || p.x > 1030 ? 'dis' : null; },
  syf: 0, izgara() { const u = this.y + 300; return [u, (this.h - 300 - 320) / 5]; },
  bas(p) { if (this.su === 'defter') return Defter.bas(p); this.b = this.hangi(p); if (this.b && this.b !== 'dis') Ses.dokun(); },
  birak(p, iptal) {
    if (this.su === 'defter') return Defter.birak(p, iptal);
    const b = this.b; this.b = null; if (iptal || !b || this.hangi(p) !== b) return; if (b[0] === '@' && this.su === 'basari') { this.syf = +b[2]; this.sec = null; Ses.kagit(); return; } if (b[0] === '@' && this.su === 'takim') { Takim.geriAl(); Takim.tb = b.slice(1); Ses.kagit(); return; } if (b[0] === '@') { Cuzdan.tb = b.slice(1); Ses.kagit(); return; } if (b[0] === '#') { (this.su === 'cuzdan' ? Cuzdan : this.su === 'takim' ? Takim : Dolap).tak(b.slice(1)); return; } if (b[0] === 'r' && b.length < 4) { this.sec = +b.slice(1); return; }
    if (b === 'geri') { Satis.geri(); return; } if (b === 'dil') { Ses.kagit(); if (S && !this.evde()) Kayit.yaz(); try { localStorage.setItem('murit-dil', DIL === 'en' ? 'tr' : 'en'); } catch (e) {} setTimeout(() => location.reload(), 250); return; } if (b === 'ses') { Ses.sustur(!Ses.sessiz()); ayarYaz('-ses', Ses.sessiz() ? '0' : '1'); Ses.cam(.6); } else if (b === 'muzik') { Ses.muzik(!Ses.muzikVar()); ayarYaz('-muzik', Ses.muzikVar() ? '1' : '0'); } else if (b === 'titre') { if (!Titre.varMi()) return; Titre.acik = !Titre.acik; ayarYaz('-titre', Titre.acik ? '1' : '0'); Titre.yap('orta'); }
    else if (b === 'haber') Haberci.dokun(); else if (b === 'takim') { if (Takim.satis) Satis.tazele(); Takim.hepsi(); this.ac(b); } else if (b === 'cuzdan') { Cuzdan.tb = 'kilik'; this.ac(b); } else if (b === 'tanit') { const e = this.evde(); this.kapat(); Tanit.geri = e ? () => git(Giris) : devam; git(Tanit); } else if (b === 'basari' || b === 'ayar' || b === 'sifir') this.ac(b); else if (b === 'sil') { Ses.kagit(); sifirla(); } else if (b === 'ev') { this.kapat(); git(Giris); } else if (b === 'defter' || (b === 'dis' && this.kok === 'defter')) { if (Sahne.su === Defter) this.kapat(); else this.kok === 'defter' ? this.ac('defter') : this.defter(); } else this.kapat();
  },
  yuru(dt) { this.a = Math.min(1, this.a + dt * 5); if (this.su === 'defter') Defter.t += dt; },
  ciz() {
    const { y, h } = this, a = cik(this.a); if (this.foto && this.foto.width > 1) c.drawImage(this.foto, 0, 0, W, H); if (this.su === 'defter') { c.save(); c.globalAlpha = a; Defter.ciz(); c.restore(); return; } c.fillStyle = `rgba(16,12,52,${.62 * a})`; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = a; c.translate(0, (1 - a) * 90);
    kalip('panel' + [y, h].map(Math.round), [30, y - 20, 1020, h + 50], 1, () => { const K = (d, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(50 - d, y - d, 980 + 2 * d, h + 2 * d, 46 + d); c.fill(); }; c.save(); c.translate(6, 12); K(4, 'rgba(10,8,40,.4)'); c.restore(); K(5, Kalem.INK); c.save(); c.beginPath(); c.roundRect(50, y, 980, h, 46); c.clip(); kagit(y, h); c.restore(); c.strokeStyle = '#dca32e'; c.lineWidth = 5; c.beginPath(); c.roundRect(70, y + 20, 940, h - 40, 32); c.stroke(); });
    if (this.su === 'dolap') Dolap.ciz(y); else if (this.su === 'takim') Takim.ciz(y, h, this.b); else if (this.su === 'cuzdan') Cuzdan.ciz(y, h, this.b); else if (this.su === 'hikaye') hikayeCiz(y, h); else if (this.su === 'metre') this.metre(y, h); else if (this.su === 'sifir') { yaz("Start all over?", 540, y + 140, 66, { c: '#1b2f73' }); ["Your day, money, circle, mürit-meter,", "paths, wardrobe and achievements", "will be erased. You'll be back on day one.", "Your sound settings stay."].forEach((t, i) => yaz(t, 540, y + 250 + i * 54, 40, { f: 'govde' })); yaz("This can't be undone.", 540, y + 490, 42, { c: '#ab2830' }); } else if (this.su === 'ayar') {
      yaz("Settings", 540, y + 124, 70, { c: '#1b2f73' });
    } else {
      yaz("Achievements", 540, y + 122, 68, { c: '#1b2f73' }); yaz(`You have ${Basari.sayi()} of ${BASARI.length} achievements`, 540, y + 170, 33, { f: 'govde', c: '#7a5a3a' }); const [u, rh] = this.izgara(), r = Math.min(74, rh * .33); BSAYFA.forEach((ad, i) => { const on = i === this.syf, n = BASARI.slice(i * 15, i * 15 + 15).filter(b => Basari.v.a[b.id]).length; c.save(); c.translate(230 + i * 310, y + 244); kitabeK(294, 84, on ? { f: '#e4472c', sd: '#ab2830', icr: '#f9dd7d' } : {}); yaz(`${ad} ${n}/15`, 0, 11, 32, { c: on ? '#fff8e2' : Kalem.INK }); c.restore(); });
      BASARI.slice(this.syf * 15, this.syf * 15 + 15).forEach((b, i_) => { const i = i_ + this.syf * 15; const x = 230 + (i_ % 3) * 310, Y = u + (i_ / 3 | 0) * rh + r + 14, o = Basari.v.a[b.id]; if (this.sec === i) { c.fillStyle = 'rgba(251,220,140,.75)'; c.beginPath(); c.roundRect(x - 150, Y - r - 14, 300, rh - 4, 26); c.fill(); } const g = r + 12; if (RES.oda22 && RES.d_kasap) { c.save(); c.translate(x, Y); kalip('rz' + [b.id, o ? 1 : 0, Math.round(r)], [-g, -g, 2 * g, 2 * g], 1, () => Basari.resim(b.id, 0, 0, r, o)); c.restore(); } else Basari.resim(b.id, x, Y, r, o); yaz(b.ad, x, Y + r + 38, 32, { c: o ? '#8a3b1c' : '#7a6a52' }); });
      const b = BASARI[this.sec], Y = y + h - 238; if (b) { const [n, t] = b.k(Basari.v.s), o = Basari.v.a[b.id]; yaz(b.t, 540, Y, 38, { f: 'govde' }); yaz(o ? "Unlocked" : t > 1 ? `${Math.min(n, t)} / ${t}` : "Not yet", 540, Y + 50, 36, { c: o ? '#2a8f8a' : '#ab2830' }); } else yaz("Tap one to see how it's earned", 540, Y + 22, 34, { f: 'govde', c: '#7a5a3a' });
    }
    for (const [n, x, Y, w, t, ana, o] of this.dugme()) o ? this.oge(n, x, Y, w, t, o, this.b === n) : dugmeCiz(x, Y, w, t, ana, this.b === n); c.restore();
  },
  oge(n, x, y, w, t, o, bas) { // ayarların parçaları: yuvarlak ses düğmesi, resimli kart, altta düz yazı
    c.save(); c.translate(x, y); if (bas) c.scale(.95, .95);
    if (o.t === 'yazi') { const z = o.z || 36; yaz(t, 0, 12, z, { c: '#7a5a3a' }); c.font = fnt(z); const g = c.measureText(t).width / 2; c.fillStyle = 'rgba(122,90,58,.45)'; c.fillRect(-g, 24, 2 * g, 3); }
    else if (o.t === 'ses') {
      const D = (q, f) => { c.fillStyle = f; c.beginPath(); c.arc(0, -26, q, 0, 7); c.fill(); }, f = o.on ? '#fff7e3' : '#7d7466'; D(67, Kalem.INK); D(61, o.on ? '#2a8f8a' : '#d9cfb8'); c.save(); c.translate(0, -26); c.fillStyle = c.strokeStyle = f; c.lineWidth = 7; c.lineCap = c.lineJoin = 'round';
      if (n === 'ses') { c.beginPath(); for (const [a, b] of [[-34, -11], [-18, -11], [2, -28], [2, 28], [-18, 11], [-34, 11]]) c.lineTo(a, b); c.closePath(); c.fill(); c.stroke(); if (o.on) for (const q of [16, 32]) { c.beginPath(); c.arc(4, 0, q, -.85, .85); c.stroke(); } }
      else if (n === 'muzik') { for (const a of [-20, 20]) { c.beginPath(); c.ellipse(a, 22, 12, 9, -.35, 0, 7); c.fill(); } c.beginPath(); c.moveTo(-10, 20); c.lineTo(-10, -24); c.lineTo(30, -32); c.lineTo(30, 20); c.stroke(); c.lineWidth = 12; c.beginPath(); c.moveTo(-8, -20); c.lineTo(28, -27); c.stroke(); }
      else if (n === 'haber') { c.beginPath(); c.moveTo(-31, 17); c.quadraticCurveTo(-20, 8, -20, -9); c.bezierCurveTo(-20, -36, 20, -36, 20, -9); c.quadraticCurveTo(20, 8, 31, 17); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(0, 26, 8, 0, 3.15); c.fill(); }
      else { c.beginPath(); c.roundRect(-15, -29, 30, 58, 7); c.stroke(); c.beginPath(); c.arc(0, 18, 3, 0, 7); c.fill(); for (const a of [-1, 1]) { c.beginPath(); c.moveTo(a * 29, -14); c.lineTo(a * 29, 14); c.stroke(); } }
      if (!o.on) { for (const [f, w] of [['#d9cfb8', 17], ['#ab2830', 8]]) { c.strokeStyle = f; c.lineWidth = w; c.beginPath(); c.moveTo(-36, 36); c.lineTo(36, -36); c.stroke(); } } c.restore();
      yaz(t, 0, 86, 38, { en: 224, c: o.on ? Kalem.INK : '#7a5a3a' }); if (!o.on) yaz(o.alt || "off", 0, 122, 27, { en: 226, f: 'govde', c: '#7a5a3a' });
    } else {
      kitabeK(w, 232, { icr: '#dca32e' }); yaz(t, 0, 88, 38, { c: '#1b2f73' }); c.translate(0, -28);
      if (n === 'cuzdan') Cuzdan.resim('papyon', 0, 0, 66); else { cember(0, 0, 66, { defter: '#8fc4d6', basari: '#c9b4ea', takim: '#a9dcd6' }[n], 4);
        if (n === 'defter') { Kalem.ciz(c, '-34,-42* 34,-42* 34,42* -34,42*', { f: '#c8262b', sd: '#8c1a34', golge: 0 }); c.fillStyle = '#fff7e3'; c.fillRect(-20, -29, 43, 26); c.fillStyle = Kalem.INK; c.fillRect(-12, -21, 27, 4); c.fillRect(-12, -12, 18, 4); c.fillStyle = '#ffd34d'; c.fillRect(-28, -39, 5, 78); }
        else if (n === 'basari') sp('yildiz', 0, 0, { s: 1.25 }); else sp('semaver', 0, 44, { s: .17 }); }
    } c.restore();
  },
  mmYer(h) { const s = Math.min(1, h / 1640); return { s, u: 540 * s, rh: 64 * s }; },
  metre(y, h) { // kademeler: neredeyiz, hangisi neye yarar, ibreyi ne oynatır. Satıra dokununca o kademe anlatılır
    const p = kisit(Metre.hedef(), 0, 100), no = basamakNo(p), B = MM.basamak, n = B.length, { s, u, rh } = this.mmYer(h), kt = hal(), bak = this.sec ?? no; c.save(); c.translate(0, y);
    yaz("Mürit-meter", 540, 108 * s, 66 * s, { c: '#1b2f73' }); Metre.govde(222, 262 * s, 1.18 * s, p); yaz("Right now", 390, 184 * s, 34 * s, { a: 'left', f: 'govde', c: '#7a5a3a' }); yaz(B[no].ad, 390, 256 * s, 74 * s, { a: 'left', c: '#ab2830' });
    const ust = B[no + 1], ln = ust ? `${Math.max(1, Math.ceil(ust.esik - p))} points to ${ust.ad}` : "You're at the top rank"; yaz(ln, 390, 312 * s, 38 * s, { a: 'left', f: 'govde' }); yaz(S.gun >= AYAR.halka.gunden ? `Circle of ${S.halka}, shopkeepers' trust ${Math.round(kt.m)}` : `Shopkeepers' trust ${Math.round(kt.m)}`, 390, 360 * s, 32 * s, { a: 'left', f: 'govde', c: '#7a5a3a' });
    const by = 440 * s, X = v => 120 + 8.4 * v; c.fillStyle = Kalem.INK; c.beginPath(); c.roundRect(115, by - 5, 850, 44, 20); c.fill(); c.save(); c.beginPath(); c.roundRect(120, by, 840, 34, 16); c.clip(); B.forEach((b, i) => { c.fillStyle = b.renk; const z = B[i + 1] ? B[i + 1].esik : 100; c.fillRect(X(b.esik), by, X(z) - X(b.esik) + 1, 34); }); c.restore(); const ix = X(p); Kalem.ciz(c, `${ix - 20},${by - 34}* ${ix + 20},${by - 34}* ${ix},${by + 4}*`, { f: '#e4472c', golge: 0 }); yaz(`${Math.round(p)}`, ix, by - 44, 32, { f: 'sayi' });
    const K = [["Points", 452], ["Gift", 566], ["Ask", 684], ["Tip", 806], ["Circle", 924]], im = v => v > 0 ? '+' + v : v < 0 ? '-' + -v : '·'; K.forEach(([t, x]) => yaz(t, x, u - 14 * s, 28 * s, { f: 'govde', c: '#7a5a3a' }));
    B.forEach((b, i) => { const Y = u + (n - 1 - i) * rh, su = i === no, m = Y + rh / 2, o = m + 12 * s; if (i === bak || su) { c.fillStyle = su ? 'rgba(251,220,140,.85)' : 'rgba(251,220,140,.4)'; c.beginPath(); c.roundRect(96, Y + 2, 888, rh - 4, 20); c.fill(); if (i === bak) { c.strokeStyle = '#dca32e'; c.lineWidth = 4; c.stroke(); } } else if (i) { c.fillStyle = 'rgba(122,90,58,.2)'; c.fillRect(120, Y + rh - 1, 840, 2); }
      c.fillStyle = Kalem.INK; c.beginPath(); c.arc(136, m, 19 * s, 0, 7); c.fill(); c.fillStyle = b.renk; c.beginPath(); c.arc(136, m, 15 * s, 0, 7); c.fill(); yaz(b.ad, 172, o, 37 * s, { en: 214, a: 'left', c: su ? '#ab2830' : '#1b2f73' }); [b.esik, b.zarf || '·', im(b.ek), im(b.bahsis), im(b.halka)].forEach((v, k) => yaz(`${v}`, K[k][1], o, 33 * s, { f: 'sayi', c: v === '·' ? '#b9a583' : k ? k === 4 && b.halka < 0 ? '#ab2830' : '#1a6663' : '#7a5a3a' })); });
    const d = u + n * rh + 12 * s; c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.roundRect(96, d, 888, 146 * s, 24); c.fill(); c.strokeStyle = B[bak].renk; c.lineWidth = 5; c.stroke(); yaz(bak === no ? `${B[bak].ad}, that's you` : B[bak].ad, 126, d + 46 * s, 36 * s, { a: 'left', c: bak === no ? '#ab2830' : '#1b2f73' }); if (bak === no && this.sec === null) yaz("tap a row", 956, d + 44 * s, 27 * s, { a: 'right', f: 'govde', c: '#7a5a3a' }); SOZ.mm.yarar[bak].forEach((t, k) => yaz(t, 126, d + (87 + k * 38) * s, 32 * s, { a: 'left', f: 'govde' }));
    const ay = d + 192 * s; [["Raises", '#1a6663', SOZ.mm.arti], ["Lowers", '#ab2830', SOZ.mm.eksi]].forEach(([ad, r, t], i) => { const Y = ay + i * 82 * s; yaz(ad, 116, Y, 34 * s, { a: 'left', c: r }); t.forEach((q, j) => yaz(q, 306, Y + j * 37 * s, 31 * s, { a: 'left', f: 'govde' })); }); c.restore();
  },
};
