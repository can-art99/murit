// TAKIMLAR: demlik, semaver, bardak, tabak, kazan ve kepçenin görünüşü. Yalnız görünüş değişir, oyuna etkisi yoktur.
// Yeni takım eklemek: cizim/takim-paket.py'ye desen, buraya satır. satis true olunca yalnız alınanlar takılır (satın alma ileride bağlanacak).
const TAKIM = [
  { id: 'mahalle', ad: 'Mahalle', t: 'Evin kendi takımı', renk: '#2a4fb5', kulp: '#ecac29' },
  { id: 'lale', ad: 'Lale', t: 'Beyaz üstüne kırmızı lale', renk: '#e23b32', kulp: '#2a55b8', cam: ['#2a55b8', '#2aa79c', '#e23b32'] },
  { id: 'telkari', ad: 'Telkâri', t: 'Gümüş kıvrım, firuze taş', renk: '#a9b4c9', kulp: '#a9b4c9', cam: ['#8d99b3', '#a9b4c9', '#25a9a0'] },
  { id: 'gece', ad: 'Gece', t: 'Ay, yıldız ve altın', renk: '#2f2b7a', kulp: '#f2b93b', cam: ['#f2b93b', '#4a3fa0', '#f2b93b'] },
  { id: 'karpuz', ad: 'Karpuz', t: 'Yaz gelmiş, çekirdeği içinde', renk: '#58b152', kulp: '#1f6b39', cam: ['#1f6b39', '#58b152', '#f0574f'] },
];
const TK = {}; // hangi resmin üstüne ne çizilecek; sp() bakar
const Takim = {
  su: 'mahalle', satis: false,
  bul: id => TAKIM.find(t => t.id === id) || TAKIM[0], cam() { return this.bul(this.su).cam; },
  bende(id) { return !this.satis || id === 'mahalle'; },
  kur(id) { for (const k in TK) delete TK[k]; this.su = id; if (id === 'mahalle') return; for (const d of ['demlik', 'demlikA']) for (let z = 0; z < 3; z++) TK[d + z] = 'demlik@' + id; for (const k of ['semaver', 's_kazan', 's_kepce', 'tabak']) TK[k] = `${k}@${id}`; },
  yukle(id) { return id === 'mahalle' ? Promise.resolve() : yukle('takim_' + id); },
  oku() { const id = ayarOku('-takim', 'mahalle'); if (id !== 'mahalle' && TAKIM.some(t => t.id === id) && this.bende(id)) this.yukle(id).then(() => this.kur(id)).catch(() => {}); },
  tak(id) { if (!this.bende(id)) return; ayarYaz('-takim', id); this.yukle(id).then(() => this.kur(id)).catch(() => {}); Ses.cam(.6); Ses.sevinc(); this.pop = 1; },
  // ---- panel ----
  Y(h) { const s = Math.min(1, h / 1640), u = 712 * s; return { s, u, rh: (h - u - 176 * s) / TAKIM.length }; },
  hangi(p, y, h) { const { u, rh } = this.Y(h), i = Math.floor((p.y - y - u) / rh); return p.x > 90 && p.x < 990 && i >= 0 && i < TAKIM.length ? '#' + TAKIM[i].id : null; },
  parca(ad, id, x, y, s) { if (id === 'mahalle') { if (ad !== 'demlik') return sp_(ad, x, y, { s }); return sp_('demlik@mahalle', x, y, { s }); } if (ad !== 'demlik') sp_(ad, x, y, { s }); sp_(`${ad}@${id}`, x, y, { s }); },
  takim(id, x, y, s) { // hepsi bir arada; (x,y) sofranın ortası
    const t = this.bul(id), eski = this.su; c.save(); c.translate(x, y); c.scale(s, s); this.parca('semaver', id, -318, 60, .74); this.parca('s_kazan', id, 284, 60, .58); this.parca('s_kepce', id, 176, -160, .5);
    c.save(); c.translate(-14, -178); c.scale(.8, .8); c.lineCap = 'round'; for (const [w, r] of [[25, Kalem.INK], [17, t.kulp]]) { c.strokeStyle = r; c.lineWidth = w; c.beginPath(); c.moveTo(100, -76); c.bezierCurveTo(196, -128, 206, 50, 116, 56); c.stroke(); } c.restore(); this.parca('demlik', id, -14, -178, .8);
    this.parca('tabak', id, -26, 62, .62); this.su = id; bardak(-26, 58, .74, { dem: .32, su: .52 }); this.su = eski; c.restore();
  },
  ciz(y, h, bas) {
    const { s, u, rh } = this.Y(h); this.pop = (this.pop || 0) * .9; yaz('Takımlar', 540, y + 108 * s, 66 * s, { c: '#1b2f73' }); yaz('Çayda ve sofrada kullandığın parçalar', 540, y + 158 * s, 32 * s, { f: 'govde', c: '#7a5a3a' });
    c.save(); c.beginPath(); c.roundRect(96, y + 188 * s, 888, 500 * s, 30); c.fillStyle = '#54c4bd'; c.fill(); c.save(); c.clip(); c.fillStyle = '#e4472c'; c.fillRect(96, y + 580 * s, 888, 120 * s); c.fillStyle = '#f9dd7d'; for (let i = 0; i < 19; i++) { c.beginPath(); c.moveTo(80 + i * 50, y + 604 * s); c.lineTo(105 + i * 50, y + 586 * s); c.lineTo(130 + i * 50, y + 604 * s); c.fill(); } this.takim(this.su, 540, y + 566 * s, 1.04 * s * (1 + this.pop * .04)); c.restore(); c.strokeStyle = Kalem.INK; c.lineWidth = 5; c.stroke(); c.restore();
    TAKIM.forEach((t, i) => { const Y = y + u + rh * (i + .5), su = t.id === this.su, hh = rh - 14; c.save(); c.translate(540, Y); const z = bas === '#' + t.id ? .98 : 1; c.scale(z, z); c.fillStyle = su ? '#d8ece0' : 'rgba(255,250,236,.8)'; c.beginPath(); c.roundRect(-444, -hh / 2, 888, hh, 24); c.fill(); c.strokeStyle = su ? '#2a8f8a' : '#dca32e'; c.lineWidth = su ? 5 : 3; c.stroke(); c.fillStyle = Kalem.INK; c.beginPath(); c.arc(-380, 0, hh * .36, 0, 7); c.fill(); c.fillStyle = t.renk; c.beginPath(); c.arc(-380, 0, hh * .36 - 5, 0, 7); c.fill(); if (t.cam) { c.fillStyle = t.cam[2] === t.renk ? '#fff4d8' : t.cam[2]; c.beginPath(); c.arc(-380, 0, hh * .15, 0, 7); c.fill(); }
      yaz(t.ad, -308, -2 * s, 40 * s, { a: 'left', c: su ? '#1a6663' : '#1b2f73' }); yaz(t.t, -308, 34 * s, 28 * s, { a: 'left', f: 'govde', c: '#7a5a3a' }); yaz(su ? 'Kullanılıyor' : 'Kullan', 414, 12 * s, 32 * s, { a: 'right', c: su ? '#1a6663' : '#ab2830' }); c.restore(); });
  },
};
