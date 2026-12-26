// TEST SAYFASI: yalnızca tarayıcıdaki "Mürit deneme" sayfasında yüklenir (oyun.js'ten sonra), iPhone uygulamasına girmez.
// Sayfa mini oyun listesiyle açılır. Seçilen oyun hemen başlar; kayıt, para, başarım değişmez, bitince listeye döner.
const DN = (() => {
  const duz = () => !ozel(), gun = d => () => ozel() === d, kisi = () => acik(AYAR.misafirler).filter(k => k !== 'zengin').sort(() => Math.random() - .5).slice(0, 3);
  return [ // ad, düğme yazısı, uygun gün, hazırlık, sahne
    ['ayak', 'Ayakkabılık', duz, () => { delete S.ayakGun; return Ayakkabi; }], ['lokma', 'Hayır lokması', duz, () => { delete S.lokmaSay; S.olay = 'is_lokma'; return Lokma; }], ['hali', 'Halı yıkama', duz, () => { S.olay = 'is_hali'; return Hali; }], ['tespih', 'Tespih dizme', duz, () => { S.olay = 'is_tespih'; return Tespih; }], ['hat', 'Hat yazma', duz, () => { S.olay = 'is_hat'; return Hat; }],
    ['zikir', 'Zikir', () => !ozel() && S.gun % 3, () => { S.aksam = 'zikir'; Zikir.para = false; return Zikir; }], ['uzun', 'Uzun zikir', () => !ozel() && S.gun % 3 === 0, () => { S.aksam = 'zikir'; Zikir.para = false; return Zikir; }],
    ['sohbet', 'Akşam sohbeti', duz, () => { S.aksam = 'sohbet'; return Sohbet; }], ['cay', 'Çay ocağı', duz, () => Cay],
    ['corba', 'Çorba sofrası', duz, () => { S.sofra = { kalan: 8, kisi: kisi().map((id, i) => ({ id, ister: 2 + (i > 0), ver: 0 })) }; return Sofra; }], ['koli', 'Koli dağıtımı', duz, () => { S.olay = 'is_koli'; return Koli; }],
    ['ara', 'Ara buluculuk', duz, () => { S.olay = 'is_ara'; return Ara; }], ['baskin', 'Müfettiş baskını', duz, () => { S.olay = 'baskin'; S.baskin = S.gun; return Baskin; }],
    ['kandil', 'Kandil simidi', gun('kandil'), () => KandilGece], ['asure', 'Aşure günü', gun('asure'), () => Asure], ['firtina', 'Fırtına', gun('firtina'), () => Firtina], ['dugun', 'Düğün', gun('dugun'), () => Dugun],
  ];
})();
const Deneme = {
  on: null, su: null,
  baslat(ad) {
    const d = DN.find(q => q[0] === ad); if (!d || this.on) return; Panel.kapat(); const evde = Sahne.su === Giris; if (!evde) Kayit.yaz();
    this.no = d[0]; this.on = { S, evde, bs: JSON.stringify(Basari.v), sira: Basari.sira, haf: JSON.stringify(Hafiza.v), geri: [[Kayit, 'yaz', Kayit.yaz], [Basari, 'yaz', Basari.yaz], [Basari, 'bak', Basari.bak], [Hafiza, 'yaz', Hafiza.yaz]] }; for (const [o, k] of this.on.geri) o[k] = () => {}; // deneme boyunca hiçbir şey yazılmaz
    S = JSON.parse(JSON.stringify(S)); Object.assign(S, { bitti: 0, sayfa: 0, gelen: null, sofra: null, olay: null, esnaf: null, aksam: null, gezdi: [], carsi: null, hava: null, gunPay: null, ozelBitti: 0, halkaTanit: 1, mmTanit: 1, vakit: 1, gun: Math.max(20, S.gun), halka: Math.max(40, S.halka), para: Math.max(300, S.para), cuzdan: Math.max(500, S.cuzdan || 0), zikirSay: Math.max(6, S.zikirSay || 0) }); for (let i = 0; i < 90 && !d[2](); i++) S.gun++;
    S.ayakGun = S.gun; this.say = (this.say || (Math.random() * 30 | 0)) + 1; S.tespihSay = S.haliSay = S.hatSay = this.say; S.hatGor = this.hg = this.hg || {}; this.su = null; const sahne = d[3](); git(sahne); this.su = sahne;
  },
  cik(s) { if (!this.on || !this.su || s === this.su) return false; this.bitir(); return true; }, // oyun başka ekrana geçmek isteyince deneme biter
  bitir() {
    const o = this.on; this.on = this.su = null; for (const [n, k, f] of o.geri) n[k] = f; S = o.S; Basari.v = JSON.parse(o.bs); Basari.sira = o.sira; Hafiza.v = JSON.parse(o.haf); Panel.su && Panel.kapat(); o.evde ? git(Giris) : devam(); bekle(.7, () => { if (!Panel.su && !this.on) Panel.ac('deneme'); });
  },
  dugme(y, h) { return [...DN.map(([k, ad], i) => ['>' + k, 302 + (i % 2) * 476, y + 296 + (i >> 1) * 128, 452, ad, 0]), [Panel.don(), 540, y + h - 96, 520, Panel.don() === 'ayar' ? 'Geri' : 'Normal oyuna geç', 1]]; },
  ciz(P) {
    const { y, h } = P, a = cik(P.a); if (P.foto && P.foto.width > 1) c.drawImage(P.foto, 0, 0, W, H); c.fillStyle = `rgba(16,12,52,${.62 * a})`; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = a; c.translate(0, (1 - a) * 90);
    c.fillStyle = Kalem.INK; c.beginPath(); c.roundRect(45, y - 5, 990, h + 10, 51); c.fill(); c.save(); c.beginPath(); c.roundRect(50, y, 980, h, 46); c.clip(); kagit(y, h); c.restore(); c.strokeStyle = '#dca32e'; c.lineWidth = 5; c.beginPath(); c.roundRect(70, y + 20, 940, h - 40, 32); c.stroke();
    yaz('Mini oyun testi', 540, y + 118, 66, { c: '#1b2f73' }); yaz('Birine dokun, hemen açılır. Bitince buraya dönersin', 540, y + 176, 33, { f: 'govde', c: '#7a5a3a' }); for (const [n, x, Y, w, t, ana] of P.dugme()) dugmeCiz(x, Y, w, t, ana, P.b === n); c.restore();
  },
};
{ // oyunun dosyalarına dokunmadan araya girer
  const git0 = git, P = Panel, { yer, dugme, ciz, birak } = P; git = (s, h) => { if (!Deneme.cik(s)) git0(s, h); };
  P.yer = function () { yer.call(this); const h = this.su === 'deneme' ? 1600 : this.su !== 'ayar' ? 0 : Deneme.on ? 800 : this.h + 128; if (h) { this.h = h; this.y = sT + (H - sT - sB - h) / 2; } };
  P.dugme = function () {
    const { y, h } = this; if (this.su === 'deneme') return Deneme.dugme(y, h); const L = dugme.call(this); if (this.su !== 'ayar') return L;
    return Deneme.on ? [...L.filter(q => ['ses', 'muzik', 'titre', 'kapat'].includes(q[0])).map(q => q[0] === 'kapat' ? ['kapat', 540, y + h - 130, 620, 'Oyuna dön', 1] : q), ['denbit', 540, y + 510, 620, 'Test listesine dön', 0]] : [...L, ['deneme', 540, y + h - 344, 620, 'Mini oyun testi', 0]];
  };
  P.ciz = function () { this.su === 'deneme' ? Deneme.ciz(this) : ciz.call(this); };
  P.birak = function (p, iptal) { const b = this.b; if (b && (b[0] === '>' || b === 'denbit' || b === 'deneme') && !iptal && this.hangi(p) === b) { this.b = null; b === 'deneme' ? this.ac(b) : b === 'denbit' ? Deneme.bitir() : Deneme.baslat(b.slice(1)); return; } birak.call(this, p, iptal); };
  const bekleAc = setInterval(() => { if (document.getElementById('acilis').hidden && Sahne.su === Giris && Sahne.gecis >= 1 && !P.su) { clearInterval(bekleAc); P.ac('deneme'); } }, 150);
}
