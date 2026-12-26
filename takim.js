// GÖRÜNÜŞLER: çay ve sofra takımları, kediler, dergâhın hâli. Yalnız görünüş değişir, oyuna etkisi yoktur; istendiği an geri değiştirilir.
// Yeni görünüş eklemek: cizim/takim-paket.py ya da cizim/gorunus-paket.py'ye renk, buraya satır. satis true olunca yalnız alınanlar takılır (satın alma ileride bağlanacak).
const TAKIM = [
  { id: 'mahalle', ad: 'Mahalle', t: 'Evin kendi takımı', renk: '#2a4fb5', kulp: '#ecac29' },
  { id: 'lale', ad: 'Lale', t: 'Beyaz üstüne kırmızı lale', renk: '#e23b32', kulp: '#2a55b8', cam: ['#2a55b8', '#2aa79c', '#e23b32'] },
  { id: 'telkari', ad: 'Telkâri', t: 'Gümüş kıvrım, firuze taş', renk: '#a9b4c9', kulp: '#a9b4c9', cam: ['#8d99b3', '#a9b4c9', '#25a9a0'] },
  { id: 'gece', ad: 'Gece', t: 'Ay, yıldız ve altın', renk: '#2f2b7a', kulp: '#f2b93b', cam: ['#f2b93b', '#4a3fa0', '#f2b93b'] },
  { id: 'karpuz', ad: 'Karpuz', t: 'Yaz gelmiş, çekirdeği içinde', renk: '#58b152', kulp: '#1f6b39', cam: ['#1f6b39', '#58b152', '#f0574f'] },
];
const KEDILER = [
  { id: 'duman', ad: 'Duman', t: 'Dergâhın kendi kedisi', renk: '#9a86c4' }, { id: 'sarman', ad: 'Sarman', t: 'Güneşte uyur, gölgede de', renk: '#ffb05c' }, { id: 'komur', ad: 'Kömür', t: 'Gece kasasını en iyi o görür', renk: '#4a4460' },
  { id: 'pamuk', ad: 'Pamuk', t: 'Halıda iz bırakır, inkâr eder', renk: '#faf6ee' }, { id: 'tekir', ad: 'Tekir', t: 'Mahallenin en eskisi', renk: '#ba9e7a' },
];
const EVLER = [
  { id: 'eski', ad: 'Mahalle evi', t: 'Tamir ettikçe güzelleşir', renk: '#7fd0c4' }, { id: 'gul', ad: 'Gül kurusu', t: 'Avluda ağaç çiçek açmış', renk: '#e39aae' }, { id: 'limon', ad: 'Limon', t: 'Sarı ev, taze yaprak', renk: '#f2d571' }, { id: 'lavanta', ad: 'Lavanta', t: 'Mor ev, salkım salkım ağaç', renk: '#a992e0' },
];
const TK = {}, YERINE = {}; // TK: resmin üstüne gelen desen, YERINE: resmin yerine çizilen; sp() bakar
const GOR = { takim: { ad: 'Takım', L: TAKIM, on: 'takim_', not: 'Çayda ve sofrada kullandığın parçalar' }, kedi: { ad: 'Kedi', L: KEDILER, on: 'kedi_', not: 'Süsleri hangi kediyi seçersen onda kalır' }, ev: { ad: 'Dergâh', L: EVLER, on: 'ev_', not: 'Evin rengi ve avludaki ağaç' } };
const Takim = {
  v: { takim: 'mahalle', kedi: 'duman', ev: 'eski' }, tb: 'takim', satis: false,
  get su() { return this.v.takim; }, set su(x) { this.v.takim = x; },
  bul: (id, tur = 'takim') => GOR[tur].L.find(t => t.id === id) || GOR[tur].L[0], cam() { return this.bul(this.su).cam; },
  ilk: tur => GOR[tur].L[0].id, bende(id, tur = 'takim') { return !this.satis || id === this.ilk(tur); },
  kur(tur, id) {
    this.v[tur] = id; const bos = id === this.ilk(tur);
    if (tur === 'takim') { for (const k in TK) delete TK[k]; if (!bos) { for (const d of ['demlik', 'demlikA']) for (let z = 0; z < 3; z++) TK[d + z] = 'demlik@' + id; for (const k of ['semaver', 's_kazan', 's_kepce', 'tabak']) TK[k] = `${k}@${id}`; } }
    else for (const k of tur === 'kedi' ? ['kedi', 'kedi_kirp', 'kedi_iri', 'kedi_t', 'kedi_t_kirp', 'kedi_t_iri', 'gkedi0', 'gkedi1'] : ['ev_boya', 'agac']) bos ? delete YERINE[k] : YERINE[k] = `${k}@${id}`;
    for (const k in portreBellek) delete portreBellek[k]; kalipBellek.clear(); Halka.zemin = Dugun.zemin = null; // bir kez çizilip saklananlar yenilenir
  },
  yukle(tur, id) { return id === this.ilk(tur) ? Promise.resolve() : yukle(GOR[tur].on + id); },
  oku() { for (const tur in GOR) { const id = ayarOku('-' + (tur === 'ev' ? 'dergah' : tur), this.ilk(tur)); if (id !== this.ilk(tur) && GOR[tur].L.some(t => t.id === id) && this.bende(id, tur)) this.yukle(tur, id).then(() => this.kur(tur, id)).catch(() => {}); } },
  tak(id) { const tur = this.tb; if (!this.bende(id, tur)) return; ayarYaz('-' + (tur === 'ev' ? 'dergah' : tur), id); this.yukle(tur, id).then(() => this.kur(tur, id)).catch(() => {}); tur === 'kedi' ? Ses.miyav() : Ses.cam(.6); Ses.sevinc(); this.pop = 1; },
  hepsi() { for (const tur in GOR) for (const t of GOR[tur].L) if (tur === 'takim' || t.id !== this.ilk(tur)) yukle(GOR[tur].on + t.id).catch(() => {}); },
  // ---- panel ----
  Y(h) { const s = Math.min(1, h / 1640), u = 776 * s; return { s, u, rh: Math.min(166 * s, (h - u - 176 * s) / 5) }; },
  hangi(p, y, h) { const { s, u, rh } = this.Y(h), i = Math.floor((p.y - y - u) / rh); if (Math.abs(p.y - y - 226 * s) < 46 * s) { const k = Math.floor((p.x - 75) / 310); if (k >= 0 && k < 3) return '@' + Object.keys(GOR)[k]; } const L = GOR[this.tb].L; return p.x > 90 && p.x < 990 && i >= 0 && i < L.length ? '#' + L[i].id : null; },
  parca(ad, id, x, y, s) { if (id === 'mahalle') { if (ad !== 'demlik') return sp_(ad, x, y, { s }); return sp_('demlik@mahalle', x, y, { s }); } if (ad !== 'demlik') sp_(ad, x, y, { s }); sp_(`${ad}@${id}`, x, y, { s }); },
  takim(id, x, y, s) { // hepsi bir arada; (x,y) sofranın ortası
    const t = this.bul(id); c.save(); c.translate(x, y); c.scale(s, s); this.parca('semaver', id, -306, 60, .72); this.parca('s_kazan', id, 284, 60, .58); this.parca('s_kepce', id, 176, -160, .5);
    c.save(); c.translate(-6, -178); c.scale(.8, .8); c.lineCap = 'round'; for (const [w, r] of [[25, Kalem.INK], [17, t.kulp]]) { c.strokeStyle = r; c.lineWidth = w; c.beginPath(); c.moveTo(100, -76); c.bezierCurveTo(196, -128, 206, 50, 116, 56); c.stroke(); } c.restore(); this.parca('demlik', id, -6, -178, .8);
    this.parca('tabak', id, -26, 62, .62); bardak(-26, 58, .74, { dem: .32, su: .52 }); c.restore();
  },
  onizle(y, s) { // seçilen görünüşün resmi
    const b = 1 + this.pop * .04;
    if (this.tb === 'takim') { c.fillStyle = '#54c4bd'; c.fillRect(90, y, 900, 500 * s); c.fillStyle = '#e4472c'; c.fillRect(96, y + 372 * s, 888, 120 * s); c.fillStyle = '#f9dd7d'; for (let i = 0; i < 19; i++) { c.beginPath(); c.moveTo(80 + i * 50, y + 396 * s); c.lineTo(105 + i * 50, y + 378 * s); c.lineTo(130 + i * 50, y + 396 * s); c.fill(); } this.takim(this.su, 540, y + 358 * s, s * b); }
    else if (this.tb === 'kedi') { c.fillStyle = '#7f6bb8'; c.fillRect(90, y, 900, 500 * s); c.fillStyle = '#c93f3b'; c.beginPath(); c.ellipse(540, y + 440 * s, 460, 90 * s, 0, 0, 7); c.fill(); c.strokeStyle = '#ffd97a'; c.lineWidth = 6; c.beginPath(); c.ellipse(540, y + 440 * s, 420, 72 * s, 0, 0, 7); c.stroke(); kediCiz(1, 520, y + 436 * s, 1.44 * s * b); }
    else { c.save(); c.translate(540, y + 716 * s); c.scale(.835, .835); c.translate(-540, 0); sp_('gok', 0, -1080); sp_('avlu', 0, 0); if (hal().boya || this.v.ev !== 'eski') sp('ev_boya', 0, 0); sp('agac', 0, 0); c.restore(); }
  },
  ciz(y, h, bas) {
    const { s, u, rh } = this.Y(h), G_ = GOR[this.tb]; this.pop = (this.pop || 0) * .9; yaz('Görünüşler', 540, y + 108 * s, 66 * s, { c: '#1b2f73' }); yaz(G_.not, 540, y + 156 * s, 31 * s, { f: 'govde', c: '#7a5a3a' });
    Object.keys(GOR).forEach((k, i) => { const on = k === this.tb; c.save(); c.translate(230 + i * 310, y + 226 * s); c.scale(s, s); kitabeK(294, 84, on ? { f: '#2a9c96', sd: '#1a6663', icr: '#7fd4c4' } : { icr: '#dca32e' }); yaz(GOR[k].ad, 0, 12, 37, { c: on ? '#fff8e2' : '#1b2f73' }); c.restore(); });
    c.save(); c.beginPath(); c.roundRect(96, y + 284 * s, 888, 472 * s, 30); c.save(); c.clip(); this.onizle(y + 284 * s, s); c.restore(); c.beginPath(); c.roundRect(96, y + 284 * s, 888, 472 * s, 30); c.strokeStyle = Kalem.INK; c.lineWidth = 5; c.stroke(); c.restore();
    G_.L.forEach((t, i) => { const Y = y + u + rh * (i + .5), su = t.id === this.v[this.tb], hh = rh - 12; c.save(); c.translate(540, Y); const z = bas === '#' + t.id ? .98 : 1; c.scale(z, z); c.fillStyle = su ? '#d8ece0' : 'rgba(255,250,236,.8)'; c.beginPath(); c.roundRect(-444, -hh / 2, 888, hh, 24); c.fill(); c.strokeStyle = su ? '#2a8f8a' : '#dca32e'; c.lineWidth = su ? 5 : 3; c.stroke(); c.fillStyle = Kalem.INK; c.beginPath(); c.arc(-380, 0, hh * .34, 0, 7); c.fill(); c.fillStyle = t.renk; c.beginPath(); c.arc(-380, 0, hh * .34 - 5, 0, 7); c.fill(); if (t.cam) { c.fillStyle = t.cam[2] === t.renk ? '#fff4d8' : t.cam[2]; c.beginPath(); c.arc(-380, 0, hh * .14, 0, 7); c.fill(); }
      yaz(t.ad, -308, -2 * s, 40 * s, { a: 'left', c: su ? '#1a6663' : '#1b2f73' }); yaz(t.t, -308, 34 * s, 28 * s, { a: 'left', f: 'govde', c: '#7a5a3a' }); yaz(su ? 'Kullanılıyor' : 'Kullan', 414, 12 * s, 32 * s, { a: 'right', c: su ? '#1a6663' : '#ab2830' }); c.restore(); });
  },
};
