// OYUN: çay ocağı, esnaftan bağış, gece kasası ve ertesi güne kalanlar
const G = AYAR.gece, KAYIT = 'murit-deneme-1';
const GUNLER = ["morning", "noon", "night"], MM = AYAR.mm, AD = Object.fromEntries(Object.entries(AYAR.esnaflar).map(([k, e]) => [k, e.ad]));
const PAY = ['kazan', 'fakir', 'tamir', 'cep'];
const herEsnaf = v => Object.fromEntries(Object.keys(AYAR.esnaflar).map(k => [k, v]));
let S = null;
const yeniOyun = () => ({ v: 1, gun: 1, vakit: 0, adim: 0, para: 0, gelen: null, kazanDun: 0, fakirDun: 0, gunPay: null, top: { kazan: 0, fakir: 0, tamir: 0, cep: 0 }, guven: herEsnaf(AYAR.carsi.guvenBas), kapali: herEsnaf(0), sira: null, mm: MM.bas, mmGun: MM.bas, mmTanit: 0, duydu: {}, haber: [], sayfa: 0, bitti: 0, kese: herEsnaf(100), gezdi: [], bugun: {}, dilek: null, yildiz: 0, olaylar: [], bay: {}, olay: null, sofra: null, yemekEk: 0, aksam: null, halka: AYAR.halka.bas, zikirSay: 0, halkaTanit: 0, sorulan: [], mal: [], takili: { calgi: 'bendir', makam: 'ussak', tesbih: 'ahsap', kedi: [], hali: 'kirmizi', ocak: [] }, tezgah: null, eskiciTanit: 0, ozelBitti: 0, tur: 0, geldi: {}, ugra: {}, carsi: null, hava: null, lafNo: -1, cuzdan: 0, keyif: {}, kilik: [], takiliKilik: [], hikGun: 0, sakli: 0, baskin: 0, baskinGun: 0, kafile: 0 });
const Kayit = { ram: null, yaz() { this.ram = JSON.stringify(S); try { localStorage.setItem(KAYIT, this.ram); } catch (e) {} Basari.bak(); }, oku() { let s = this.ram; try { s = localStorage.getItem(KAYIT) || s; } catch (e) {} try { s = s && JSON.parse(s); } catch (e) { s = null; } return s && s.v === 1 && s.top && s.guven ? tamamla(s) : null; } };
// eski kayıtlar: sonradan eklenen alanlar tamamlanır; müritmetre yoksa o güne kadarki seçimlerden hesaplanır
function tamamla(s) { const y = yeniOyun(), q = { ...y, ...s, guven: { ...y.guven, ...s.guven }, kapali: { ...y.kapali, ...s.kapali }, kese: { ...y.kese, ...s.kese }, takili: { ...y.takili, ...s.takili } }; if (s.kafile === undefined) { q.kafile = s.gun >= 10 ? s.gun : 0; q.sakli = Math.min(400, s.cuzdan || s.top.cep || 0); } kafileKur(q.kafile); if (s.cuzdan === undefined) q.cuzdan = s.top.cep || 0; /* eskiden cebe konanlar da cüzdanda */ if (s.gezdi === undefined && s.vakit === 1 && s.sira) q.gezdi = s.sira.slice(0, s.adim || 0); if (q.bitti && q.gun < AYAR.gunSayisi) { q.bitti = 0; q.gun++; q.sayfa = 1; q.vakit = 0; delete q.sonSoz; } if (typeof s.mm !== 'number') { const t = s.top, tum = t.kazan + t.fakir + t.tamir + t.cep, g = Object.values(q.guven); q.mm = kisit(MM.bas + (tum ? PAY.reduce((a, k) => a + t[k] * MM.pay[k], 0) / tum * 34 * Math.min(1, tum / 450) : 0) + (g.reduce((a, b) => a + b, 0) / g.length - 60) * .25, 4, 96); q.mmGun = q.mm; } return q; }
// yol: ayar.js'teki duraklar, bitince arkası kesilmeyen yıldızlar. Ekranda üçer üçer görünür, üçü dolunca yeni bölüm açılır
const yolL = (k, t) => { const L = AYAR.yol[k].slice(), Y = AYAR.yildiz, q = Y[k] || Y.iyi, n = L.length; while (L[L.length - 1][0] <= t || L.length % 3) L.push([L[L.length - 1][0] + Y.ara, `${q[0]} ${L.length - n + 1}`, q[1]]); return L; };
const kat = (k, t) => yolL(k, t).filter(y => t >= y[0]).length; // yolda kaç durak geçildi
const yolBol = k => { const i = Math.floor(kat(k, S.top[k]) / 3), L = yolL(k, Math.max(S.top[k] + (S.gunPay ? S.gunPay[k] : 0), S.top[k])); while (L.length < i * 3 + 3) L.push(...yolL(k, L[L.length - 1][0]).slice(L.length)); return { no: i + 1, once: i ? L[i * 3 - 1][0] : 0, Y: L.slice(i * 3, i * 3 + 3) }; };
const yolYildiz = kt => ['kazan', 'fakir', 'tamir'].reduce((a, k) => a + Math.max(0, kt[k] - AYAR.yol[k].length), 0);
// ---- mahallenin hâli ----
function hal() {
  const t = S.top, m = Object.values(S.guven).reduce((a, b) => a + b, 0) / Object.keys(S.guven).length, kt = Object.fromEntries(PAY.map(k => [k, kat(k, t[k])]));
  return { kt, mm: S.mm, bas: kademe().bolge, kd: basamakNo(S.mm), gun: S.gun, top: t, z: G.gosteris.filter(x => t.cep >= x).length, kazan: S.kazanDun, fakir: t.fakir, dam: t.tamir >= G.dam ? 0 : S.gun >= 4 ? 2 : 1, boya: t.tamir >= G.boya, cesme: t.tamir >= G.cesme, m, kapali: Object.values(S.kapali).filter(x => x > 0).length };
}
// ---- müritmetre ----
const basamakNo = m => { let i = 0; MM.basamak.forEach((b, k) => { if (m >= b.esik) i = k; }); return i; };
const kademe = () => MM.basamak[basamakNo(S.mm)];
const mmIt = (m, d) => kisit(m + d * Math.max(MM.uc, Math.min(1, (d > 0 ? 100 - m : m) / 50) ** (d > 0 ? MM.yokus : MM.inis)), 0, 100); // uca yaklaştıkça yavaşlar
const mmGece = () => S.gunPay && S.para > 0 ? PAY.reduce((a, k) => a + S.gunPay[k] * MM.pay[k], 0) / S.para * MM.gece : 0;
const Metre = {
  p: 50, v: 0, bas: 4, aday: 4, adayT: 0, pop: 0, yaziT: 0, yazi: '', X: 540, r: .74,
  hedef: () => mmIt(S.mm, mmGece()),
  otur() { this.p = this.hedef(); this.v = 0; this.bas = this.aday = basamakNo(this.p); this.pop = 0; this.yaziT = 0; },
  it(d) { S.mm = mmIt(S.mm, d); this.dur(d); },                    // o anda oynatan seçim
  dur(d) { this.v += kisit(d * 26, -70, 70); Ses.ibre(d); if (!S.mmTanit) { S.mmTanit = 1; this.soyle(SOZ.mm.tanit, 3.2, .3); } },
  soyle(t, sn = 2.8, g = 0) { this.yazi = t; this.yaziT = sn + g; this.yaziS = sn; },
  yuru(dt) {
    const h = this.hedef(); for (let i = 0; i < 2; i++) { this.v += ((h - this.p) * 60 - this.v * 5.2) * dt / 2; this.p += this.v * dt / 2; } if (this.p < -3 || this.p > 103) { this.p = kisit(this.p, -3, 103); this.v *= -.4; }
    this.pop *= Math.pow(.02, dt); if (this.yaziT > 0) this.yaziT -= dt; const b = basamakNo(h); if (b !== this.aday) { this.aday = b; this.adayT = 0; } this.adayT += dt; if (b !== this.bas && this.adayT > .7) { this.bas = b; this.pop = 1; Ses.basamak(); this.soyle(`${MM.basamak[b].ad}: ${SOZ.mm.satir[b]}`, 3); }
  },
  govde(x, y, s, p) { sp('mm', x, y, { s: s * .714 }); { const k = s * .714, B = MM.basamak, A = v => (-200 + 2.2 * v) * Math.PI / 180; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = Kalem.INK; c.beginPath(); c.arc(0, 0, 87, A(-1.6), A(101.6)); c.arc(0, 0, 50.5, A(102.6), A(-2.6), true); c.closePath(); c.fill(); B.forEach((b, i) => { const a = b.esik + (i ? .8 : 0), z = i < B.length - 1 ? B[i + 1].esik - .8 : 100; c.fillStyle = b.renk; c.beginPath(); c.arc(0, 0, 83.5, A(a), A(z)); c.arc(0, 0, 54, A(z), A(a), true); c.closePath(); c.fill(); }); c.restore(); } sp('mm_ibre', x, y, { s: s * .714, r: (-200 + 2.2 * p + 90) * Math.PI / 180 }); },
  ciz(gece, X, Y, k = 1) { // alet + altında basamak adı. Dokununca kademe paneli açılır
    this.yerim = [X ?? this.X, (Y ?? Ust.y + 84) + 12, Sahne.no]; const x = X ?? this.X, y = Y ?? Ust.y + 84, s = k * (1 + this.pop * .2), t = Math.sin(T * 13) * .3 + Math.sin(T * 5.3) * .35; this.govde(x, y, s * .8, this.p + t);
    c.save(); c.translate(x, y + 74 * k); c.scale(s, s); Kalem.kitabe(c, 224, 56, { golge: 0 }); yaz(MM.basamak[this.bas].ad, 0, 11, 32, { c: '#1b2f73' }); c.restore();
  },
  yaziCiz() { if (this.yaziT <= 0 || this.yaziT > this.yaziS) return; const a = Math.min(1, (this.yaziS - this.yaziT) * 5, this.yaziT * 4); c.font = fnt(33); const w = Math.min(1040, c.measureText(this.yazi).width + 96), x = kisit(this.X, w / 2 + 16, W - w / 2 - 16); c.save(); c.globalAlpha = a; c.translate(x, Ust.y + 226 + (1 - a) * -14); Kalem.kitabe(c, w, 82, { f: '#1b2f73', sd: '#0f1c4d', icr: '#f9dd7d' }); yaz(this.yazi, 0, 12, 33, { c: '#fff8e2' }); c.restore(); },
};
const kol = z => Math.min(2, z);
const komsuHal = h => h.m < 42 || h.z >= 3 ? 'perde' : h.m >= 70 ? 'acik' : 'bakar';
// söz seç: önce hâle uyan koşullular, sonra sıradakiler; duyulan tekrar edilmez
function soz(liste, ad, ek) { const h = Object.assign(hal(), ek), uy = liste.filter(x => !x.e || x.e(h)), y = Hafiza.yeni(ad, uy), k = y.filter(x => x.e), ilk = y.length === uy.length || S.gun === 1; return Hafiza.sec(ad, k.length && (ilk || Math.random() < .55) ? k : y.length ? y : uy).t; }
const cek = (ad, l) => Hafiza.sec(ad, l);

// ---- üst şerit ----
const Ust = {
  y: 0, para: 0, zip: 0, PX: 800, // PX: para levhasının ortası. Müritmetre tam ortada (Metre.X)
  yer() { this.y = Math.max(18, sT + 6); return this.y + 190; },
  ciz(v, gece, para, ad) {
    const y = this.y; kagit(0, y + 190, gece); sp(gece ? 'bant_gece' : 'bant_gun', 0, y + 190);
    this.gunNo = Sahne.no; this.levha(222, 368, gece, 0, () => { this.simge(v, -110, -2, 32); yaz(`Day ${S.gun}`, 40, -8, S.gun > 99 ? 41 : 46, { c: '#1b2f73' }); yaz(ad || GUNLER[v], 40, 33, 34, { c: '#c8262b' }); });
    if (para) { this.para += (S.para - this.para) * .16; if (Math.abs(S.para - this.para) < .6) this.para = S.para; this.zip *= .86; const t = tl(Math.round(this.para)); this.levha(this.PX, 264, gece, this.zip, () => { sp('para_dik', -84, -10); yaz(t, 24, 16, t.length > 7 ? 39 : 45, { f: 'sayi', c: '#1b2f73' }); }); }
    Metre.ciz(gece); this.ses(gece);
  },
  levha(x, w, gece, zip, ic) { // tavandan iki iple asılı tabela. Para değişince sallanır
    const y = this.y + 80; c.save(); c.translate(x, 0); c.rotate(Math.sin(T * 1.1 + x) * .0035 + Math.sin(T * 16) * zip * .02); c.strokeStyle = gece ? '#dca32e' : Kalem.INK; c.lineWidth = 6; c.beginPath(); for (const d of [-w * .32, w * .32]) { c.moveTo(d, -20); c.lineTo(d, y - 44); } c.stroke();
    c.translate(0, y); c.scale(1 + zip * .08, 1 + zip * .08); Kalem.kitabe(c, w, 104, { icr: '#dca32e' }); ic(); c.restore();
  },
  simge(v, x, y, r) { // sabah doğan güneş, öğle güneş, gece ay
    const daire = (q, f) => { c.fillStyle = f; c.beginPath(); c.arc(0, 0, q, 0, 7); c.fill(); }; c.save(); c.translate(x, y); c.scale(r / 34, r / 34);
    if (v === 2) { daire(38, '#dca32e'); daire(33.5, '#1b2f73'); c.fillStyle = '#f9dd7d'; c.beginPath(); c.arc(0, 0, 21, .75, 5.55); c.quadraticCurveTo(-8, 2, 15.4, 14.3); c.fill(); c.beginPath(); c.arc(14, -8, 3.5, 0, 7); c.arc(10, 6, 2.5, 0, 7); c.fill(); }
    else { for (const [R, q, f] of [[44, 30, Kalem.INK], [38, 27, '#f3b92f']]) { c.fillStyle = f; c.beginPath(); for (let i = 0; i < 24; i++) { const u = i * Math.PI / 12 + T * .08, k = i % 2 ? q : R; c.lineTo(Math.cos(u) * k, Math.sin(u) * k); } c.closePath(); c.fill(); } daire(26, Kalem.INK); daire(22, '#ffd34d'); if (v === 0) { c.save(); c.clip(); c.fillStyle = '#1f9a94'; c.fillRect(-30, 6, 60, 30); c.fillStyle = Kalem.INK; c.fillRect(-30, 4, 60, 4); c.restore(); } }
    c.restore();
  },
  ses() { // ayarlar düğmesi: dişli
    const x = 1004, y = this.y + 74; c.save(); c.translate(x, y); c.fillStyle = Kalem.INK; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.fillStyle = '#fff7e3'; c.beginPath(); c.arc(0, 0, 36.5, 0, 7); c.fill(); c.fillStyle = Kalem.INK; c.beginPath(); for (let i = 0; i < 8; i++) { const u = i * .7854; for (const [d, r] of [[-.3, 17], [-.2, 25.5], [.2, 25.5], [.3, 17]]) c.lineTo(Math.cos(u + d) * r, Math.sin(u + d) * r); } c.closePath(); c.fill(); c.fillStyle = '#fff7e3'; c.beginPath(); c.arc(0, 0, 8, 0, 7); c.fill(); c.restore();
  },
  bas(p) { if (Math.hypot(p.x - 1004, p.y - this.y - 74) < 66) { if (Sahne.gecis < 1) return true; Ses.dokun(); Panel.ac('ayar'); return true; } if (this.gunNo === Sahne.no && Math.abs(p.x - 222) < 190 && Math.abs(p.y - this.y - 80) < 62) { if (Sahne.gecis < 1) return true; Panel.defter(); return true; } const m = Metre.yerim; if (m && m[2] === Sahne.no && Math.hypot(p.x - m[0], p.y - m[1]) < 112) { if (Sahne.gecis < 1) return true; Ses.dokun(); Panel.ac('metre'); return true; } return false; },
};
function paraEkle(n, x, y, tane = 3) { // para uçup üst şeride girer
  S.para += n; const hx = Ust.PX - 84, hy = Ust.y + 66; for (let i = 0; i < tane; i++) { const p = { sp: 'para_orta', x, y, vx: 0, vy: 0, t: 0, o: 9, s: .8, sol: 0 }; toz.push(p); const mx = ara(x, hx, .5) + rs(-160, 160), my = Math.min(y, hy) - rs(20, 140); canlan(.55, t => { const u = yum(t); p.x = (1 - u) ** 2 * x + 2 * u * (1 - u) * mx + u * u * hx; p.y = (1 - u) ** 2 * y + 2 * u * (1 - u) * my + u * u * hy; p.s = ara(.8, .6, u); }, () => { p.t = 99; Ust.zip = 1; Ses.para(1, .7); }, i * .08).hep = true; }
}
// ---- konuşma kutusu ----
function konus(t, x, y, tx, ty, o = {}) { // x,y: kutu ortası, tx,ty: konuşanın ağzı
  const z = o.z || 35, q = satirla(t, z, o.en || 350), w = Math.max(190, q.en + 76), h = q.s.length * 44 + 52, X = kisit(x, w / 2 + 18, W - w / 2 - 18), a = o.a ?? 1; if (a <= 0) return;
  c.save(); c.globalAlpha *= Math.min(1, a * 1.6); c.translate(X, y); const s = ara(.7, 1, yay(Math.min(1, a))); c.scale(s, s); Kalem.balon(c, w, h, kisit(tx - X, -w * .36, w * .36), ty - y); q.s.forEach((l, i) => yaz(l, 0, (i - (q.s.length - 1) / 2) * 44 + 11, z)); c.restore();
}

// ---- ince belli ----
const CAM = '-54,-200* -52,-172 -40,-128 -34,-104 -42,-72 -51,-46 -46,-18 -34,-4* 34,-4* 46,-18 51,-46 42,-72 34,-104 40,-128 52,-172 54,-200*';
const camYol = (() => { const P = Kalem.egri(CAM), p = new Path2D(); P.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); return p; })();
const RENK = [[.10, 250, 200, 110], [.21, 240, 145, 44], [.40, 206, 46, 24], [.62, 156, 28, 26], [1, 96, 12, 22]];
function cayRengi(k, l = 0) { let i = 0; while (i < RENK.length - 2 && k > RENK[i + 1][0]) i++; const a = RENK[i], b = RENK[i + 1], t = kisit((k - a[0]) / (b[0] - a[0]), 0, 1); const f = j => { const v = ara(a[j], b[j], t); return Math.round(l > 0 ? v + (255 - v) * l : v * (1 + l)); }; return `rgb(${f(1)},${f(2)},${f(3)})`; }
function bardak(x, y, s, b, o = {}) { // b: {dem, su, kar (karışma 0-1), dalga}
  const top = (b.dem || 0) + (b.su || 0), k = top ? b.dem / top : 0, kar = b.kar ?? 1; c.save(); c.translate(x, y); if (o.r) c.rotate(o.r); c.scale(s, s);
  c.fillStyle = 'rgba(238,248,246,.55)'; c.fill(camYol); c.save(); c.clip(camYol); let g = c.createLinearGradient(-54, 0, 54, 0); [[0, 'rgba(207,233,234,.8)'], [.3, 'rgba(255,255,255,.25)'], [.75, 'rgba(255,255,255,.1)'], [1, 'rgba(169,207,214,.8)']].forEach(q => g.addColorStop(...q)); c.fillStyle = g; c.fillRect(-60, -205, 120, 205);
  if (top > .004) {
    const yy = -14 - top * 172, d = (b.dalga || 0); const alt = ara(1, k, kar), ust = ara(.12, k, kar);
    g = c.createLinearGradient(0, yy, 0, 0); g.addColorStop(0, cayRengi(b.su ? ust : k, .1)); g.addColorStop(1, cayRengi(b.su ? alt : k, -.05)); c.fillStyle = g; c.beginPath(); c.moveTo(-60, 5); c.lineTo(-60, yy); for (let i = 0; i <= 12; i++) c.lineTo(-60 + i * 10, yy + Math.sin(i * .9 + T * 9) * d * 4); c.lineTo(60, 5); c.fill();
    g = c.createLinearGradient(-52, 0, 52, 0); g.addColorStop(0, 'rgba(60,5,20,.5)'); g.addColorStop(.35, 'rgba(60,5,20,0)'); g.addColorStop(.62, 'rgba(255,170,70,.3)'); g.addColorStop(.82, 'rgba(60,5,20,0)'); g.addColorStop(1, 'rgba(60,5,20,.5)'); c.fillStyle = g; c.fillRect(-60, yy, 120, 210);
    c.fillStyle = cayRengi(k * .8, .28); c.globalAlpha = .55; c.beginPath(); c.ellipse(16, -40, 18, 24, 0, 0, 7); c.fill(); c.globalAlpha = 1;
    for (const q of b.kup || []) { const e = q.t / 2.2; if (e < 1) { c.globalAlpha = 1 - e * e; sp('seker_k', q.x, ara(yy, -26, Math.min(1, q.t * 2.4)), { s: (1 - e * .6) / 1.4, r: q.r + q.t }); c.globalAlpha = 1; } }
    c.fillStyle = cayRengi(b.su ? ust : k, .22); c.strokeStyle = cayRengi(Math.min(1, k + .3), -.2); c.lineWidth = 2; c.beginPath(); c.ellipse(0, yy, 52, 8, Math.sin(T * 7) * d * .05, 0, 7); c.fill(); c.stroke();
    if (b.halka) { c.strokeStyle = 'rgba(255,235,190,.8)'; c.lineWidth = 2; for (let i = 0; i < 2; i++) { const f = (T * 2.2 + i * .5) % 1; c.globalAlpha = 1 - f; c.beginPath(); c.ellipse(b.hx || 0, yy, 8 + f * 34, 1.5 + f * 5, 0, 0, 7); c.stroke(); } c.globalAlpha = 1; }
  }
  c.fillStyle = 'rgba(230,246,244,.85)'; c.fillRect(-60, -13, 120, 14); c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.moveTo(-45, -186); c.lineTo(-37, -186); c.quadraticCurveTo(-34, -140, -25, -106); c.lineTo(-32, -104); c.quadraticCurveTo(-42, -136, -45, -186); c.fill(); c.beginPath(); c.ellipse(-37, -48, 4, 17, 0, 0, 7); c.fill(); c.globalAlpha = .55; c.beginPath(); c.moveTo(40, -182); c.lineTo(46, -182); c.quadraticCurveTo(42, -146, 34, -126); c.lineTo(31, -128); c.fill(); c.restore();
  const q = Kalem.sekil(CAM, 3.4); c.fillStyle = Kalem.INK; c.fill(q.ink, 'evenodd'); c.strokeStyle = Kalem.INK; c.lineWidth = 2.6; c.beginPath(); c.ellipse(0, -200, 54, 9, 0, 0, 7); c.fillStyle = 'rgba(244,253,251,.5)'; c.fill(); c.stroke(); const tk = Takim.cam(); if (tk) { c.strokeStyle = tk[1]; c.lineWidth = 6; c.beginPath(); c.ellipse(0, -178, 49, 8, 0, .16, 2.98); c.stroke(); c.fillStyle = tk[2]; for (let i = 0; i < 6; i++) { const u = .42 + i * .46; c.beginPath(); c.arc(Math.cos(u) * 47, -165 + Math.sin(u) * 8, 3.6, 0, 7); c.fill(); } } c.strokeStyle = tk ? tk[0] : '#dca32e'; c.lineWidth = tk ? 4.4 : 3.2; c.beginPath(); c.ellipse(0, -191, 51, 8, 0, .15, 2.99); c.stroke(); c.strokeStyle = tk ? tk[0] : 'rgba(249,221,125,.8)'; c.lineWidth = 2; c.beginPath(); c.ellipse(0, -50, 49, 8, 0, .2, 2.94); c.stroke();
  if (o.cizgi) { const yy = -14 - o.cizgi * 172, en = yy < -150 ? 47 : yy < -115 ? 37 : yy < -85 ? 35 : 43, a = .75 + .25 * Math.sin(T * 5); for (const [ww, r] of [[6, '#fff'], [3.4, '#e4472c']]) { c.strokeStyle = r; c.lineWidth = ww; c.beginPath(); c.ellipse(0, yy, en, 7, 0, .1, 3.04); c.stroke(); } c.globalAlpha = a; c.fillStyle = Kalem.INK; c.beginPath(); c.moveTo(en + 8, yy + 3); c.lineTo(en + 31, yy - 11); c.lineTo(en + 31, yy + 17); c.fill(); c.fillStyle = '#e4472c'; c.beginPath(); c.moveTo(en + 12, yy + 3); c.lineTo(en + 29, yy - 7.5); c.lineTo(en + 29, yy + 13.5); c.fill(); c.globalAlpha = 1; }
  c.restore();
}
function akis(x, y0, y1, w, renk, isik) { // dökülen çay ya da su
  if (y1 - y0 < 4) return; const n = 14, L = [], R = []; for (let i = 0; i <= n; i++) { const u = i / n, y = ara(y0, y1, u), k = w * (1 - .35 * u) * (1 + .12 * Math.sin(T * 26 - u * 11)), d = Math.sin(T * 17 - u * 7) * 1.8 * u; L.push([x + d - k / 2, y]); R.push([x + d + k / 2, y]); }
  const p = new Path2D(); L.concat(R.reverse()).forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b)); p.closePath(); c.lineJoin = 'round'; c.strokeStyle = Kalem.INK; c.lineWidth = 5; c.stroke(p); c.fillStyle = renk; c.fill(p); c.strokeStyle = isik; c.lineWidth = Math.max(1.5, w * .22); c.beginPath(); c.moveTo(x - w * .14, y0 + 4); c.lineTo(x - w * .1, y1 - 4); c.stroke();
}

// ================= SABAH: ÇAY OCAĞI =================
const X3 = [208, 560, 912];
// kadrodan bugün gelebilecekler: günü gelmiş ve müritmetre basamağı uyan
const acik = kadro => { const b = kademe().bolge; return Object.keys(kadro).filter(k => { const q = kadro[k]; return S.gun >= (q.gunden || 1) && (!q.mm || (b >= q.mm[0] && b <= q.mm[1])); }); };
function misafirSec() {
  const h = hal(), H_ = gunHal() || {}, l = acik(AYAR.misafirler); let g = S.gun < 3 ? AYAR.gelenler[S.gun - 1].slice() : misafirSirala(l).slice(0, 3).sort(() => Math.random() - .5); if (S.gun > 2 && !g.includes('zengin') && (h.z >= 1 || h.bas <= 1) && Math.random() < (h.kt.cep >= 5 ? 1 : .6)) g[2] = 'zengin'; if (keyif('ziyafet') && !g.includes('zengin')) g[2] = 'zengin'; if (S.gun > 1 && S.kazanDun < 20 && h.m < 46) g = g.slice(0, 2); return misafirKur(g);
}
function misafirKur(g) { // sipariş, acele ve soru dağıtılır
  const H_ = gunHal() || {}, renkler = ['acik', 'tavsan', 'demli']; let son = ''; const ac = S.gun > 1 && g.length > 1 ? Math.random() * g.length | 0 : -1; S.geldi = S.geldi || {}; g.forEach(k => S.geldi[k] = S.gun); S.lafNo = S.gun > 1 ? Math.random() * g.length | 0 : -1;
  return g.map((id, i) => { if (S.gun === 1) return { id, renk: AYAR.ilkSiparis[i][0], seker: AYAR.ilkSiparis[i][1] }; let r; do r = sec(renkler); while (r === son); son = r; return { id, acele: i === ac ? 1 : 0, renk: H_.renk || r, seker: H_.seker ?? (id === 'zengin' ? 3 : Math.random() * 4 | 0) }; });
}
const Cay = {
  yer() { this.band = Ust.yer(); this.gy = H - sB * .8 - 150; this.YT = kisit(this.gy - 640, this.band + 775, this.band + 935); this.sy = this.gy - 225; },
  basla() { S.vakit = 0; if (!S.gelen) { S.gelen = misafirSec(); S.adim = 0; Kayit.yaz(); } this.yer(); Ses.sahne('sabah'); Ust.para = S.para; this.h = hal(); this.ruh = {}; this.verilen = []; this.soz = null; this.gir = S.gelen.map(() => 0); S.gelen.forEach((m, i) => { m.verildi ? (this.verilen[i] = { dem: AYAR.cay.renk[m.renk].dem * .5, su: .2 }) : 0; canlan(.45, t => this.gir[i] = cik(t), null, .15 + i * .14); }); this.kus = Array.from({ length: this.h.kazan >= G.bol ? 5 : this.h.kazan >= G.tok ? 3 : 1 }, (_, i) => ({ x: [96, 176, 260, 372, 440][i], f: i % 2, t: rs(0, 9) })); this.laf = null; this.yeni(); this.kirp = {}; if (!this.bekleyen().length) bekle(.6, ogleyeGec); },
  yeni() { // boş bardak; sırayı oyuncu seçer
    this.b = { dem: 0, su: 0, kar: 1, kup: [], x: 520, y: 0, gel: 0 }; this.asama = 'dem'; this.akan = null; this.egim = 0; this.tut = null; this.kup = null; this.demlikX = 1; this.suT = 0; this.m = null; this.i = -1; this.sek = 0; this.hedef = 0; this.tol = AYAR.cay.iyi * (this.h.kt.tamir >= 7 ? 1.95 : this.h.kt.tamir >= 3 ? 1.7 : 1) * (keyif('hamam') ? 1.5 : 1) * (kilik('akvaryum') ? 1.12 : 1);
    const l = this.bekleyen(), i = S.adim; if (!l.length) return; if (l.length === 1) this.secim(l[0], .5);
    canlan(.4, t => { this.b.gel = yay(t); this.demlikX = 1 - cik(t); }, () => Ses.cam(.7), i ? .1 : .5);
  },
  bekleyen() { return S.gelen.map((m, i) => i).filter(i => !S.gelen[i].verildi); },
  secim(i, g = 0) { // çay kime: dokununca seçilir, bardak verilene kadar değiştirilebilir
    if (this.i === i) return; this.i = i; const m = this.m = S.gelen[i]; this.hedef = AYAR.cay.renk[m.renk].dem; if (m.konustu) { this.soz = null; return; } m.konustu = 1; const s = this.soz = { i, t: soz(SOZ.misafir[m.id], 'm_' + m.id), a: 0 };
    canlan(.3, t => s.a = t, null, g); bekle(g + 2.9, () => { if (this.soz === s) canlan(.2, t => s.a = 1 - t, () => { if (this.soz === s) this.soz = null; }); });
  },
  kim(p) { if (p.y > this.YT + 10 || p.y < this.band) return -1; let en = -1, ed = 185; for (const i of this.bekleyen()) { const d = Math.abs(p.x - X3[i]); if (d < ed) { ed = d; en = i; } } return en; },
  uc() { const e = this.egim, a = -(.05 + .37 * e), co = Math.cos(a), si = Math.sin(a), tx = -220 * co + 95 * si, ty = -220 * si - 95 * co, x = this.b.x + ara(64, 6, e) + this.demlikX * 900, y = this.gy - 372 + ara(-34, 0, e) - this.demlikX * 60; return { x: x - tx, y: y - ty, a, ux: x, uy: y }; },
  musluk() { return [190 + 164, this.sy - 106]; },
  ipucu() { const b = this.b, m = this.m; if (this.asama === 'son') return ''; if (!m) return this.bekleyen().length ? "Whose tea is first?" : ''; const ilk = S.gun === 1 && !S.adim; if (ilk && !(b.dem > 0 && !this.dokuluyor && this.asama === 'dem') && (this.asama === 'dem' || this.asama === 'su')) return "Hold, let go at the line"; if (this.asama === 'dem') return b.dem > 0 && !this.dokuluyor ? "A bit more" : "Hold"; if (this.asama === 'su') return b.su > 0 && !this.dokuluyor ? "A bit more" : "Hold"; const n = m.seker - b.kup.length; return n > 0 ? `Add ${n} sugar` : "Take it to the guest"; },
  bas(p) {
    if (Laf.bas(this, p)) return; if (this.b.gel < .9 || this.asama === 'son') return; const b = this.b, k = this.kim(p);
    if (k >= 0) { if (k !== this.i) { Ses.dokun(); this.secim(k); } else if (this.asama === 'seker') this.ver(); return; } if (p.y < this.YT - 40) return;
    if (!this.m) { this.sek = 1; Ses.cam(.4); return; }
    if (this.asama === 'dem') { if (p.x < 400 && b.dem > .06 && p.y > this.sy - 560) return this.suya(); this.dokuluyor = true; this.py = p.y; this.hiz = 1; }
    else if (this.asama === 'su') { this.dokuluyor = true; this.py = p.y; this.hiz = 1; }
    else if (this.asama === 'seker') { if (Math.hypot(p.x - 850, p.y - this.gy + 70) < 170) { this.kup = { x: p.x, y: p.y, x0: p.x, y0: p.y }; Ses.dokun(); } else if (Math.abs(p.x - b.x) < 150 && p.y > this.gy - 350 && p.y < this.gy + 90) { this.tut = { dx: b.x - p.x, dy: -p.y, x0: p.x, y0: p.y, x: p.x, y: p.y }; Ses.cam(.35); } }
  },
  surukle(p) { if (this.dokuluyor) this.hiz = 1 + kisit((p.y - this.py) / 260, -.55, .8); if (this.kup) { this.kup.x = p.x; this.kup.y = p.y; } if (this.tut) { this.tut.x = p.x; this.tut.y = p.y; } },
  birak(p, iptal) {
    if (Laf.birak(this, p, iptal)) return; const b = this.b; if (this.dokuluyor) { this.dokuluyor = false; Ses.dokBit(); const top = b.dem + b.su; if (this.asama === 'dem' && (b.dem >= this.hedef - this.tol - .01)) this.demBitti(); else if (this.asama === 'su' && top >= AYAR.cay.dolu - .07) this.suBitti(); }
    if (this.kup) { const k = this.kup; this.kup = null; const yakin = Math.hypot(k.x - k.x0, k.y - k.y0) < 60; if (!iptal && (yakin || (Math.abs(k.x - b.x) < 170 && k.y < this.gy + 40))) this.at(yakin ? 850 : k.x, yakin ? this.gy - 110 : k.y); }
    if (this.tut) { const t = this.tut, dy = t.y - t.y0, yakin = Math.hypot(t.x - t.x0, dy) < 26; b.x = 520 + (t.x - t.x0); b.y = Math.min(20, dy); this.tut = null; if (!iptal && (this.gy + dy < this.YT + 330 || (yakin && b.kup.length >= this.m.seker))) { let en = this.i; if (!yakin) for (const i of this.bekleyen()) if (Math.abs(t.x - X3[i]) < Math.abs(t.x - X3[en])) en = i; this.secim(en); this.ver(); } else { const x = b.x, y = b.y; canlan(.25, u => { b.x = ara(x, 520, cik(u)); b.y = ara(y, 0, cik(u)); }, () => Ses.cam(.4)); } }
  },
  demBitti() { const f = this.b.dem - this.hedef, i = Math.abs(f) <= this.tol; puan(i ? "just right" : f > 0 ? "too strong" : "too weak", this.b.x, this.gy - 330, { z: 40, c: i ? '#f9dd7d' : '#fff8e2' }); if (i) Ses.sevinc(); this.asama = 'bekle'; bekle(.45, () => this.suya()); },
  suya() { this.asama = 'gec'; const b = this.b, hx = this.musluk()[0]; canlan(.45, t => { const u = yum(t); b.x = ara(520, hx, u); this.demlikX = u; b.dalga = Math.sin(t * 3.14); }, () => { this.asama = b.dem + b.su >= AYAR.cay.dolu ? 'su' : 'su'; Ses.cam(.5); if (b.dem >= AYAR.cay.dolu - .05) this.suBitti(); }); },
  suBitti() { if (this.asama !== 'su') return; this.asama = 'bekle'; this.dokuluyor = false; Ses.dokBit(); const b = this.b, x = b.x; canlan(.5, t => { b.x = ara(x, 520, yum(t)); b.dalga = Math.sin(t * 3.14); }, () => { this.asama = 'seker'; Ses.tepsi(); }, .35); },
  at(x, y) { const b = this.b, q = { x, y }; this.ucan = this.ucan || []; this.ucan.push(q); const y1 = this.gy - (14 + (b.dem + b.su) * 172) * 1.5, tx = b.x + rs(-16, 16); canlan(.34, t => { q.x = ara(x, tx, t); q.y = ara(y, y1, t * t) - Math.sin(t * 3.14) * 150; q.r = t * 5; }, () => { this.ucan.splice(this.ucan.indexOf(q), 1); b.kup.push({ t: 0, x: (tx - b.x) / 1.5, r: rs(0, 6) }); b.dalga = 1; sicra(tx, y1, cayRengi(b.dem / (b.dem + b.su), .15), 6); Ses.seker(); }); },
  ver() { // bardak misafire gider
    if (this.asama !== 'seker') return; this.asama = 'son'; const b = this.b, i = this.i, m = this.m, x = b.x, y = b.y, C = AYAR.cay; Ses.kasik();
    const bs = MM.basamak[this.h.kd]; const top = b.dem + b.su, f = b.dem - this.hedef, ds = b.kup.length - m.seker; let k, ruh, para;
    if (b.tasti) k = 'tasti'; else if (top < C.dolu - .16) k = 'eksik'; else if (f > C.orta) k = 'koyu'; else if (f < -C.orta) k = 'acik'; else if (ds > 1) k = 'tatli'; else if (ds < -1 || (ds < 0 && b.kup.length === 0)) k = 'sekersiz'; else if (Math.abs(f) <= this.tol && ds === 0) k = 'iyi'; else k = 'orta';
    ruh = k === 'iyi' ? 'mutlu' : k === 'orta' || k === 'tasti' ? '' : 'ters'; para = k === 'iyi' ? C.bahsis.iyi + (m.id === 'zengin' ? C.zenginEk : 0) : k === 'orta' || k === 'tasti' ? C.bahsis.orta : C.bahsis.kotu; if (para && S.kazanDun >= G.tok) para += C.tokEk; if (para) para += bs.bahsis + (this.h.kt.fakir >= 4 ? 5 : 0) + (this.h.kt.fakir >= 7 ? 5 : 0) + (this.h.kt.fakir >= 12 ? 10 : 0) + (this.h.kt.cep >= 8 ? 5 : 0); if (para && m.id === 'genc' && this.h.kt.fakir >= 1) para += 5; if (k === 'iyi' && this.h.kt.kazan >= 1) para += this.h.kt.kazan >= 8 ? 10 : 5; if (para) para += (gunHal() || {}).bahsis || 0; if (k === 'iyi' && takiliOcak('lale')) para += 5; if (para) para += (kilik('kostek') ? 3 : 0) + (kilik('fiyonk') ? 2 : 0) + (keyif('tepsi') ? CZ.bahsis : 0); if (para && dostMu(m.id)) para += 5;
    const ilk = S.adim === 0, sonuncu = S.adim === S.gelen.length - 1 && S.gelen.length > 1, ac = m.acele && ruh !== 'ters' ? (ilk ? 1 : sonuncu ? -1 : 0) : 0; if (ac > 0) para += C.aceleEk; if (ac < 0) para = Math.min(para, 5);
    canlan(.5, t => { const u = yum(t); b.x = ara(x, X3[i] + (i === 1 ? -122 : i === 0 ? 122 : 100), u); b.y = ara(y, this.YT + 6 - this.gy, u) - Math.sin(t * 3.14) * 60; b.s = ara(1.5, .56, u); }, () => {
      Ses.cam(.8); this.verilen[i] = { ...b, kup: [] }; this.m = null; b.gitti = 1; this.ruh[i] = ruh; m.verildi = 1; if (k === 'iyi') { Basari.say('iyi'); Metre.it(MM.iyiCay * ((gunHal() || {}).iyi || 1)); S.bugun.iyi = (S.bugun.iyi || 0) + 1; } if (ac > 0) { S.bugun.acele = 1; puan("made it!", X3[i], this.YT - 200, { z: 42, c: '#f9dd7d' }); }
      const zf0 = m.id === 'zengin' && ruh !== 'ters' ? Math.max(bs.zarf, this.h.kt.cep >= 6 ? [220, 250, 250, 290, 290, 340, 400][Math.min(6, this.h.kt.cep - 6)] + 10 * Math.max(0, this.h.kt.cep - 12) : this.h.kt.cep >= 4 ? 150 : G.zarf[Math.min(2, this.h.z)]) + (keyif('ziyafet') ? CZ.zarf : 0) : 0, zf = zf0 && zf0 + (kilik('papyon') ? 20 : 0) + (kilik('tablo') ? 15 : 0); this.soz = { i, t: zf ? cek('zarf', SOZ.zarf) : ac ? cek('ac' + ac, SOZ.acele[ac > 0 ? 'ilk' : 'son']) : k === 'iyi' && Math.random() < .6 ? cek('co_' + m.id, SOZ.cayOzel[m.id]) : cek('cay_' + k, SOZ.cay[k]), a: 0, son: 1 }; canlan(.3, t => this.soz && (this.soz.a = t)); if (ruh === 'mutlu') Ses.sevinc(); else if (ruh === 'ters') Ses.burus();
      if (para) bekle(.35, () => { paraEkle(para, X3[i], this.YT - 60, Math.ceil(para / 5)); puan('+' + tl(para), X3[i], this.YT - 120); });
      if (zf) bekle(.9, () => { Ses.kagit(); paraEkle(zf, X3[i], this.YT - 60, 5); puan('+' + tl(zf), X3[i], this.YT - 170, { c: '#f9dd7d' }); });
      S.adim++; bekle(1, () => Kayit.yaz()); const bitti = S.adim >= S.gelen.length; Kayit.yaz(); bekle(bitti ? 2.6 : 2.3, () => { this.soz = null; const son = () => bitti ? ogleyeGec() : this.yeni(); if (S.lafNo >= 0 && S.adim - 1 >= S.lafNo && ruh !== 'ters') { S.lafNo = -1; Laf.sor(this, i, m.id, 'c', () => { this.ruh[i] = 'mutlu'; son(); }); } else son(); });
    }, .25);
  },
  yuru(dt) {
    const b = this.b, C = AYAR.cay; if (!b) return; this.sek *= Math.pow(.02, dt); b.dalga = (b.dalga || 0) * Math.pow(.05, dt); for (const q of b.kup) q.t += dt; if (b.su > 0) b.kar = Math.min(1, b.kar + dt * .8);
    const dem = this.asama === 'dem', su = this.asama === 'su', tut = this.dokuluyor && (dem || su); this.egim += ((tut && dem ? 1 : 0) - this.egim) * Math.min(1, dt * 13);
    const yuz = this.gy + b.y - (14 + (b.dem + b.su) * 172) * 1.5; b.halka = 0;
    if (tut) { const hazir = su || this.egim > .72; if (hazir) { const u = dem ? this.uc().uy : this.musluk()[1]; if (!this.akan || this.akan.kop) this.akan = { ust: u, alt: u, v: 700, su }; const a = this.akan; a.v += 5200 * dt; a.alt = Math.min(yuz, a.alt + a.v * dt); a.ust = u; a.w = (su ? 13 : 11) * this.hiz; a.x = dem ? this.uc().ux : this.musluk()[0]; if (a.alt >= yuz - 1) { Ses.dokBasla(su); const o = b.dem + b.su; Ses.dokSeviye(o, this.hiz); b.halka = 1; b.hx = (a.x - b.x) / 1.5; b.dalga = Math.max(b.dalga, .5); if (Math.random() < dt * 22) sicra(a.x + rs(-8, 8), yuz, su ? '#dff3f8' : cayRengi(.6, .1), 1, 190); if (dem) b.dem += C.demHizi * this.hiz * dt; else { if (!b.su) b.kar = 0; b.su += C.suHizi * this.hiz * dt; b.kar = Math.max(0, b.kar - dt * .5); } } if (b.dem + b.su >= C.tasma) { b.tasti = 1; b.dem = Math.min(b.dem, C.tasma); b.su = C.tasma - b.dem; sicra(b.x, this.gy - 300, cayRengi(b.dem / C.tasma, .1), 26, 520); puan("spilled!", b.x, this.gy - 340, { z: 46 }); this.dokuluyor = false; Ses.dokBit(); if (dem) { this.asama = 'bekle'; bekle(.6, () => this.suya()); } else this.suBitti(); } } }
    else if (this.akan) { const a = this.akan; if (!a.kop) { a.kop = 1; a.v2 = 300; Ses.dokBit(); } a.v2 += 4200 * dt; a.ust += a.v2 * dt; a.alt = Math.min(yuz, a.alt + 2600 * dt); if (a.ust >= yuz) this.akan = null; }
    for (const k of this.kus) k.t += dt; if (Math.random() < dt * .3) { const i = Math.random() * 3 | 0; this.kirp[i] = .13; } for (const i in this.kirp) this.kirp[i] -= dt;
  },
  sahneCiz(h, YT, band) { // avlu, dergâhın hâli
    if (YT - 1088 > band) sp('gok', 0, YT - 1080); sp('avlu', 0, YT); if (h.boya || Takim.v.ev !== 'eski') sp('ev_boya', 0, YT); if (h.z >= 1) sp('altin1', 0, YT); if (h.z >= 2) sp('altin2', 0, YT); if (h.dam >= 1) sp('delik1', 0, YT); if (h.dam >= 2) sp('delik2', 0, YT); if (h.kazan >= G.tok) buhar(298, YT - 858, h.kazan >= G.bol ? 1.1 : .75, T);
    if (h.dam) { const f = (T * .7) % 1; c.save(); c.globalAlpha = 1 - f; c.fillStyle = '#a5dcf4'; c.strokeStyle = Kalem.INK; c.lineWidth = 2; c.beginPath(); c.ellipse(192, YT - 735 + f * f * 90, 5, 8, 0, 0, 7); c.fill(); c.stroke(); c.restore(); }
    if (h.z >= 3) sp('tavus', 0, YT + Math.sin(T * 1.3) * 2); if (h.cesme) sp('cesme', 0, YT); yolEsya(h, YT); if (Sahne.su !== Asure && yagmurVar(Sahne.su)) yagmurCiz(band, YT);
  },
  ciz() {
    const { YT, gy, h, b } = this, band = this.band; this.sahneCiz(h, YT, band); const kisa = YT - 999 < band - 110; if (kisa) sp('agac', 0, YT); Ust.ciz(0, false, S.para > 0); if (!kisa) sp('agac', 0, YT); Ust.ses();
    for (const [i, k] of this.kus.entries()) if (i !== 4 || h.z < 3) { const zip = Math.max(0, Math.sin(k.t * 1.1)) > .97 ? -5 : 0, x = i === 0 ? 222 : k.x, y = i === 0 ? Ust.y + 32 : YT - 800; sp('guvercin', x, y + zip, { s: i ? .56 : .62, sx: k.f ? -1 : 1, r: Math.sin(k.t * 2.3) > .8 ? .12 : 0 }); }
    const aktif = this.m ? this.i : this.soz ? this.soz.i : -1;
    S.gelen.forEach((m, i) => { const g = this.gir[i]; if (g <= 0) return; const id = m.id === 'genc' && h.fakir >= G.koli && S.gun > 1 ? 'genc2' : m.id, r = this.laf && this.laf.i === i && this.laf.ruh || this.ruh[i], gz = this.kirp[i] > 0 && !r ? '_kirp' : r ? '_' + r : '', ko = this.soz && this.soz.i === i ? Math.abs(Math.sin(T * 7)) * 4 * (this.soz.a) : 0; const dy = (1 - g) * 420 - ko + Math.sin(T * 1.7 + i * 2) * 2.2; c.save(); c.beginPath(); c.rect(0, 0, W, YT - 6); c.clip(); sp(id + gz, X3[i], YT + dy); c.restore(); });
    sp('tezgah', 0, YT); sp('pervaz', 0, YT); if (h.bas === 4) sp('lokum', 740, YT + 66); ocakCiz(YT); this.verilen.forEach((v, i) => { if (!v) return; const x = X3[i] + (i === 1 ? -122 : i === 0 ? 122 : 100); bardak(x, YT + 6, .56, v); buhar(x, YT - 104, .38, T + i, .7); });
    sp('semaver', 190, this.sy); buhar(190, this.sy - 536, .85, T + 3); sp('sini', 560, gy + 26); sp('sekerlik', 850, gy + 20);
    if (this.asama === 'su' && this.akan) akis(this.akan.x, this.akan.ust, this.akan.alt, this.akan.w, '#cdeef8', '#fff');
    if (b && !b.gitti && this.bekleyen().length) { const g = b.gel, dy = (1 - g) * 500, t = this.tut, x = t ? 520 + t.x - t.x0 : b.x, y = gy + dy + (t ? Math.min(20, t.y - t.y0) : b.y), s = b.s || 1.5; if (!t && s > 1.4 && b.y > -5) sp('tabak', x, y + 2); else if (s > 1) { c.save(); c.globalAlpha = .2; c.fillStyle = Kalem.INK; c.beginPath(); c.ellipse(x + 8, gy + 20, 70, 16, 0, 0, 7); c.fill(); c.restore(); sp('tabak', 520, gy + 2); }
      const cz = this.asama === 'dem' ? this.hedef : this.asama === 'su' ? AYAR.cay.dolu : 0; bardak(x, y, s, b, { cizgi: cz, r: t ? kisit((t.x - t.x0) / 3000, -.08, .08) : 0 }); if (b.dem + b.su > .3 && s > 1) buhar(x, y - 210 * s, .6, T, .8);
      if (this.akan && !this.akan.su) akis(this.akan.x, this.akan.ust, this.akan.alt, this.akan.w, '#a5211b', '#ff9a40'); }
    for (const q of this.ucan || []) sp('seker', q.x, q.y, { r: q.r }); if (this.kup) sp('seker', this.kup.x, this.kup.y - 30, { s: 1.15, r: Math.sin(T * 6) * .1 });
    if (this.demlikX < .98) { const u = this.uc(); sp((h.bas === 0 ? 'demlikA' : 'demlik') + kol(h.z), u.x, u.y, { r: u.a }); if (this.m && this.asama === 'dem' && !this.dokuluyor && b.gel > .95) Kalem.halka(c, u.x + 222, u.y - 6, 84 + Math.sin(T * 4) * 5, T); }
    if (this.asama === 'su' && !this.dokuluyor) { const [mx, my] = this.musluk(); Kalem.halka(c, mx - 6, my - 74, 70 + Math.sin(T * 4) * 5, T); }
    if (this.asama === 'seker' && this.m && !this.kup && !this.tut) this.m.seker > b.kup.length ? Kalem.halka(c, 850, gy - 88, 100 + Math.sin(T * 4) * 5, T) : Kalem.halka(c, b.x, gy - 160 - ((T * .7) % 1) * 90, 62, T);
    const ip = this.ipucu(); if (ip && b.gel > .9) { c.font = fnt(34); const w = c.measureText(ip).width + 104; c.save(); if (w > 460) c.translate(440, gy + 92); else c.translate(this.asama === 'su' ? 690 : 1062 - w / 2, this.asama === 'su' ? gy - 214 : this.asama === 'dem' ? gy - 176 : gy - 262); Kalem.kitabe(c, w, 88); yaz(ip, 0, 12, 34); c.restore(); }
    // siparişler ve sözler
    S.gelen.forEach((m, i) => { if (m.verildi || this.laf || this.gir[i] < .95) return; if (this.soz) { const a = this.soz.a * (Math.abs(i - this.soz.i) < 2 ? 1 : 0); if (a > .5) return; } const bos = !this.m && !b.gitti, on = i === aktif && this.m, y = YT - 650 - (i === 1 ? -16 : 0) - (bos ? Math.abs(Math.sin(T * 2.6 + i * .9)) * 10 + this.sek * 26 * Math.abs(Math.sin(T * 16)) : 0); c.save(); c.translate(i === 0 ? 226 : i === 1 ? 566 : m.renk === 'tavsan' ? 910 : 934, y); const s = on ? 1.1 + Math.sin(T * 3) * .012 : bos ? 1.02 : .94; c.scale(s, s); if (!on && !bos) c.globalAlpha = .82; const R = AYAR.cay.renk[m.renk], uz = m.renk === 'tavsan', gen = uz ? 286 : 210; Kalem.balon(c, gen, 132, 4, 104 - (i === 2 ? 22 : 0)); const d = R.dem / AYAR.cay.dolu; bardak(-gen / 2 + 54, 46, .5, { dem: .8 * d, su: .8 * (1 - d) }); const tx = uz ? 42 : 36; if (m.acele) { c.save(); c.translate(0, -94); c.rotate(Math.sin(T * 9) * .02); Kalem.kitabe(c, 206, 52, { f: '#e4472c', sd: '#ab2830', icr: '#f9dd7d', golge: 0 }); yaz("in a hurry", 0, 10, 29, { c: '#fff8e2' }); c.restore(); } yaz(uz ? "Deep red" : R.ad, tx, -8, uz ? 28 : 33, { en: uz ? 170 : 112 }); if (m.seker) for (let k = 0; k < m.seker; k++) sp('seker_k', tx + (k - (m.seker - 1) / 2) * 34, 28); else yaz("no sugar", tx + (DIL === 'en' ? 6 : 0), 36, 28, { f: 'govde', en: 104 }); c.restore(); });
    if (this.soz) konus(this.soz.t, [226, 560, 860][this.soz.i], YT - 706, X3[this.soz.i], YT - 590, { a: this.soz.a, en: 360 }); Laf.ciz(this);
  },
};
function ogleyeGec() {
  if ((ozel() === 'dugun' || (gunHal() || {}).tur) && S.tur !== S.gun) { const g = S.gelen.map(m => m.id); S.tur = S.gun; S.adim = 0; S.gelen = misafirKur(misafirSirala(acik(AYAR.misafirler).filter(k => !g.includes(k))).slice(0, 3)); Kayit.yaz(); git(Cay); return; }
  const F = AYAR.sofra, bugun = S.gelen.map(m => m.id); S.vakit = 1; S.adim = 0; S.gelen = null; S.gezdi = []; if (ozel() === 'asure' && ozelVar()) { S.sofra = null; Kayit.yaz(); git(Asure); return; }
  if (S.kazanDun >= F.esik) { const kisi = misafirSirala(acik(AYAR.misafirler).filter(k => k !== 'zengin'), bugun).slice(0, 3); kisi.forEach(k => S.geldi[k] = S.gun - 1); const kalan = Math.min(F.enCok, Math.floor(S.kazanDun / G.tabak)), L = kisi.map(id => ({ id, ister: 1 + (Math.random() * 3 | 0), ver: 0 })), top = () => L.reduce((a, m) => a + m.ister, 0), sinir = kalan >= F.enCok ? kalan : kalan + F.acik; while (top() > sinir) L.sort((a, b) => b.ister - a.ister)[0].ister--; /* kazan doluysa herkese yeter */ S.sofra = { kalan, kisi: kisi.map(id => L.find(m => m.id === id)) }; Kayit.yaz(); git(Sofra); } else { Kayit.yaz(); git(Sokak); }
}
// ---- ortak parçalar ----
const satisFiyat = () => AYAR.sofra.satis * (hal().kt.kazan >= 4 ? 2 : 1) + (kilik('bros') ? 5 : 0) + (hal().kt.kazan >= 9 ? 5 : 0);
const hak = () => AYAR.carsi.hak + (hal().kt.fakir >= 2 ? 1 : 0) + (hal().kt.fakir >= 5 ? 1 : 0) + (keyif('fayton') ? 1 : 0) + (kilik('sapka') ? 1 : 0) + ((gunHal() || {}).hak || 0);
const adi = k => AYAR.esnaflar[k] ? AYAR.esnaflar[k].ad : AYAR.adlar[k];
function kalp(x, y, r, dolu) { c.save(); c.translate(x, y); c.scale(r / 20, r / 20); c.beginPath(); c.moveTo(0, 17); c.bezierCurveTo(-26, -2, -18, -20, -8, -17); c.quadraticCurveTo(-2, -16, 0, -9); c.quadraticCurveTo(3, -17, 10, -17); c.bezierCurveTo(21, -17, 24, -1, 0, 17); c.closePath(); c.lineJoin = 'round'; c.fillStyle = '#e8d9b8'; c.fill(); if (dolu > 0) { c.save(); c.clip(); c.fillStyle = '#e4472c'; c.fillRect(-26, -24, 50 * dolu, 50); c.restore(); } c.strokeStyle = Kalem.INK; c.lineWidth = 3.4; c.stroke(); c.restore(); }
// yuvarlak içinde yüz; kilit: henüz tanışılmadı, yalnız gölgesi
const golgeBellek = {};
function golge(ad, renk = '#8f7f9c') { const an = ad + renk; let q = golgeBellek[an]; if (q) return q; const m = HARITA[ad], i = m && RES[m[0]]; if (!i) return null; q = golgeBellek[an] = document.createElement('canvas'); q.width = m[3]; q.height = m[4]; const g = q.getContext('2d'); g.drawImage(i, m[1], m[2], m[3], m[4], 0, 0, m[3], m[4]); g.globalCompositeOperation = 'source-in'; g.fillStyle = renk; g.fillRect(0, 0, m[3], m[4]); return q; }
const portreBellek = {};
function portre(id, x, y, r, o = {}) { // bir kez çizilir, sonra küçük resmi kullanılır
  const m = HARITA[id], k = tuval.width / W, ad = [id, Math.round(r), o.yuz, o.kilit ? 1 : 0, o.kepenk ? 1 : 0, k.toFixed(2)].join(); if (!RES[m[0]] || (o.kepenk && !RES.kepenk)) return portreCiz(id, x, y, r, o);
  let q = portreBellek[ad]; const n = r + 8; if (!q) { q = portreBellek[ad] = document.createElement('canvas'); q.width = q.height = Math.ceil(n * 2 * k); const e = c; c = q.getContext('2d'); try { c.imageSmoothingQuality = 'high'; c.scale(k, k); portreCiz(id, n, n, r, o); } finally { c = e; } } c.drawImage(q, x - n, y - n, q.width / k, q.height / k);
}
function portreCiz(id, x, y, r, o = {}) {
  const es = !!AYAR.esnaflar[id], s = r / (es ? 205 : 134), dy = (es ? 795 : 440) * s, dx = es ? 0 : -6 * s, ad = id + (o.yuz ? '_' + o.yuz : ''); c.save(); c.translate(x, y); c.fillStyle = Kalem.INK; c.beginPath(); c.arc(0, 0, r + 4, 0, 7); c.fill(); c.fillStyle = o.zemin || (o.kilit ? '#dccfb4' : es ? '#fbdc8c' : '#a9dcd6'); c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip();
  if (o.kilit) { const g = golge(id), m = HARITA[id]; if (g) { c.save(); c.translate(dx, dy); c.scale(s, s); c.drawImage(g, m[5], m[6]); c.restore(); } } else sp(ad, dx, dy, { s }); if (o.kepenk) { c.save(); c.translate(0, -r); c.scale(r / 260, r / 260); sp('kepenk', -540, 420); c.restore(); } c.restore();
}
// yolun ince çizgisi: geçilen duraklar dolu nokta
const yolBak = (k, i) => { const L = yolL(k, S.top[k]); while (L.length < i * 3 + 3) L.push(...yolL(k, L[L.length - 1][0]).slice(L.length)); return { no: i + 1, once: i ? L[i * 3 - 1][0] : 0, Y: L.slice(i * 3, i * 3 + 3) }; };
function yolCiz(ad, x, y, w, o = {}) {
  const B = o.bol || yolBol(ad), Y = B.Y, t = S.top[ad] + (S.gunPay ? S.gunPay[ad] : 0), n = Y.length, yer = i => w * (i + 1) / n, once = i => i < 0 ? B.once : Y[i][0]; let son = 0; for (let i = 0; i < n; i++) { const a = once(i - 1), b = Y[i][0]; son = t >= b ? yer(i) : t > a ? (i ? yer(i - 1) : 0) + (t - a) / (b - a) * w / n : son; if (t < b) break; }
  c.save(); c.translate(x, y); c.lineCap = 'round'; c.strokeStyle = Kalem.INK; c.lineWidth = 13; c.beginPath(); c.moveTo(5, 0); c.lineTo(w - 9, 0); c.stroke(); c.strokeStyle = o.bos || 'rgba(255,248,226,.45)'; c.lineWidth = 8; c.stroke(); if (son > 5) { c.strokeStyle = '#ffe06a'; c.beginPath(); c.moveTo(5, 0); c.lineTo(Math.min(w - 9, son), 0); c.stroke(); }
  for (let i = 0; i < n; i++) { const X = Math.min(w - 9, yer(i)), d = t >= Y[i][0]; c.fillStyle = Kalem.INK; c.beginPath(); c.arc(X, 0, 12, 0, 7); c.fill(); c.fillStyle = d ? '#ffe06a' : '#fff8e2'; c.beginPath(); c.arc(X, 0, 8.5, 0, 7); c.fill(); if (d) { c.fillStyle = '#e4472c'; c.beginPath(); c.arc(X, 0, 4.5, 0, 7); c.fill(); } } c.restore();
}
// yolda sonradan gelenler avluda görünür: kandil dizisi, güller, ikinci kazan
function yolEsya(h, YT) {
  if (h.kt.tamir >= 4) { const A_ = [20, YT - 742], B_ = [700, YT - 690], sark = 86, nk = u => [ara(A_[0], B_[0], u), ara(A_[1], B_[1], u) + Math.sin(u * 3.14) * sark]; c.save(); c.strokeStyle = Kalem.INK; c.lineWidth = 4; c.beginPath(); for (let i = 0; i <= 20; i++) c.lineTo(...nk(i / 20)); c.stroke(); for (let i = 0; i < 8; i++) { const [x, y] = nk((i + .5) / 8); c.save(); c.translate(x, y); c.rotate(Math.sin(T * 1.6 + i) * .08); Kalem.ciz(c, '-8,2* 8,2* 17,18 13,38 0,46 -13,38 -17,18', { f: ['#ffd34d', '#f2607d', '#36a9a2', '#f08a24'][i % 4], golge: 0 }); c.fillStyle = 'rgba(255,250,220,.85)'; c.beginPath(); c.ellipse(-3, 24, 5, 9, 0, 0, 7); c.fill(); c.restore(); } c.restore(); }
  if (h.kt.tamir >= 5) for (const [x, y, k, r] of [[60, -196, 1, '#e4472c'], [128, -160, .9, '#f2607d'], [560, -204, .95, '#f2607d'], [640, -170, 1.05, '#ffd34d'], [980, -190, 1, '#e4472c'], [1040, -150, .9, '#ffd34d']]) { c.save(); c.translate(x, YT + y); c.scale(k, k); c.rotate(Math.sin(T * 1.1 + x) * .03); c.strokeStyle = '#2f7a3a'; c.lineWidth = 7; for (const [a, b] of [[-22, -44], [0, -62], [22, -42]]) { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(a * .3, b * .6, a, b); c.stroke(); } for (const [a, b] of [[-22, -44], [0, -62], [22, -42]]) { c.fillStyle = Kalem.INK; c.beginPath(); c.arc(a, b, 16, 0, 7); c.fill(); c.fillStyle = r; c.beginPath(); c.arc(a, b, 12.5, 0, 7); c.fill(); c.strokeStyle = 'rgba(90,10,30,.55)'; c.lineWidth = 3; c.beginPath(); c.arc(a, b, 6, .4, 5); c.stroke(); } c.restore(); }
  if (h.kt.kazan >= 5) { sp('kazan', 640, YT - 236, { s: .34 }); buhar(640, YT - 330, .5, T + 2, .8); }
}
function dilekSec() { const h = hal(), l = DILEK.filter(d => d.id !== S.dilek && (!d.e || d.e(h))); S.dilek = l.length ? sec(l).id : null; }
const degerle = (v, h) => typeof v === 'function' ? v(h) : v;

// ================= ÖĞLE SOFRASI: dün kazana giden para bugün tabak olur. Önce kepçeyle doldurulur, sonra dağıtılır =================
const KAZAN = { y: -260, rx: 179, ry: 31 }; // kazanın ağzı, tabanından ölçülür
const Sofra = { // s.d: tabakların doluluğu (0-1), dağıtılan -1
  yer() {
    Cay.yer.call(this); this.ky = this.gy - 30; this.by = H - sB * .8 - 74; const n = S.sofra && S.sofra.d ? S.sofra.d.length : 0, bol = this.ky - this.YT - 560, sut = n > 4 ? Math.ceil(n / 2) : Math.max(1, n);
    const ara_ = kisit(102 + bol * .1, 102, 125), y0 = this.YT + (n > 4 ? kisit(180 + bol * .12, 180, 205) : kisit(205 + bol * .3, 205, 268)); this.ts = Math.min(n > 4 ? .64 : .7, 1010 / sut / 372); const dx = this.ts * 372;
    this.tb = Array.from({ length: n }, (_, i) => { const r = i / sut | 0, m = r ? n - sut : sut; return { x: 540 + (i % sut - (m - 1) / 2) * dx, y: y0 + r * ara_ }; });
    this.ks = Math.min(1, (this.ky - (n ? this.tb[n - 1].y : y0) - 58) / 302); this.ls = Math.max(.85, this.ks); this.ay = this.ky + KAZAN.y * this.ks;
  },
  basla() {
    S.vakit = 1; const s = this.s = S.sofra; if (!s.d || s.d.filter(v => v >= 0).length !== s.kalan) s.d = Array(s.kalan).fill(s.kisi.some(k => k.ver) ? 1 : 0); // önceki sürümde dağıtımı başlamış sofra dolu gelir
    this.yer(); Ses.sahne('sabah'); this.h = hal(); Ust.para = S.para; this.gir = s.kisi.map(() => 0); s.kisi.forEach((m, i) => canlan(.45, t => this.gir[i] = cik(t), null, .1 + i * .12)); this.ucan = []; this.soz = null; this.bit_ = false; this.tut = this.don = null; this.kirp = {}; this.zip = 0; this.b = 0; this.laf = null; this.artti = null;
    this.hazir = this.doldu(); this.tg = s.d.map(() => 0); this.pop = s.d.map(() => 0); s.d.forEach((v, i) => v >= 0 && canlan(.32, t => this.tg[i] = yay(t), null, .3 + i * .055)); this.p = null; this.k = { x: 528, y: this.ay, ic: 0, e: 0, bat: 1, r: 0 }; this.oto = -1; this.dal = false; this.hd = -1; this.ak = null; this.sek = this.hop = 0;
    if (s.kalan <= 0) this.sonu();
  },
  doldu() { return this.s.d.every(v => v < 0 || v >= 1); },
  eksik() { return this.s.d.reduce((a, v) => a + (v < 0 ? 0 : 1 - v), 0); },
  kim(p) { if (p.y > this.YT + 60 || p.y < this.band) return -1; const i = X3.findIndex(x => Math.abs(p.x - x) < 178); return i < this.s.kisi.length ? i : -1; },
  kazanda(p) { return (Math.abs(p.x - 540) < 262 * this.ks && p.y > this.ay - 30 && p.y < this.ky + 40) || (Math.abs(p.x - 540) < 170 * this.ks && Math.abs(p.y - 95 - this.ay) < 40); },
  hedef(p) { let en = -1, e = 1; this.tb.forEach((t, i) => { if (this.s.d[i] < 0) return; const u = Math.hypot((p.x - t.x) / 165, (p.y - 35 - t.y) / 112); if (u < e) { e = u; en = i; } }); return en >= 0 && this.s.d[en] < 1 ? en : -1; }, // parmağın gösterdiği tabak, henüz dolmadıysa
  enYakin(x, y) { let en = -1, e = 1e9; this.tb.forEach((t, i) => { if (this.s.d[i] < 0) return; const u = Math.hypot(x - t.x, y - t.y); if (u < e) { e = u; en = i; } }); return en; },
  bas(p) {
    if (Laf.bas(this, p) || this.bit_) return; const i = this.kim(p); if (i >= 0) { if (!this.hazir) { this.sek = 1; Ses.dokun(); return; } const k = this.enYakin(X3[i], this.YT), t = this.tb[k]; return t && this.ver(i, t.x, t.y, k); }
    if (p.y <= this.YT + 60 || this.s.kalan <= 0) return;
    if (this.hazir) { this.tut = { x: p.x, y: p.y, x0: p.x, y0: p.y, k: this.enYakin(p.x, p.y) }; Ses.cam(.4); } else { this.p = { x: p.x, y: p.y }; this.oto = -1; this.dal = this.kazanda(p); if (!this.dal) Ses.dokun(); }
  },
  surukle(p) { if (this.p) { this.p.x = p.x; this.p.y = p.y; } if (this.tut) { this.tut.x = p.x; this.tut.y = p.y; } },
  birak(p, iptal) {
    if (Laf.birak(this, p, iptal)) return;
    if (this.p) { const q = this.p; this.p = null; this.dal = !iptal && this.kazanda(q); if (!iptal && !this.dal) { if (this.k.ic > 0) this.oto = this.hd >= 0 && this.s.d[this.hd] < 1 ? this.hd : this.hedef(q); else if (this.hedef(q) >= 0) this.sek = 1; } Kayit.yaz(); } // bırakınca başlanan tabak tamamlanır
    const t = this.tut; if (!t) return; this.tut = null; const oynadi = Math.hypot(t.x - t.x0, t.y - t.y0) > 14, i = iptal ? -1 : this.kim({ x: p.x, y: p.y - 40 }); if (i >= 0 && this.ver(i, t.x, t.y - 40, t.k)) return;
    if (oynadi && this.s.d[t.k] >= 0) { const q = this.don = { x: t.x, y: t.y - 40, k: t.k }, g = this.tb[t.k], x = q.x, y = q.y; canlan(.2, u => { q.x = ara(x, g.x, cik(u)); q.y = ara(y, g.y, cik(u)); }, () => { if (this.don === q) this.don = null; Ses.cam(.3); }); }
  },
  ver(i, x, y, k) {
    const m = this.s.kisi[i]; if (this.bit_ || this.s.kalan <= 0) return; if (m.ver >= m.ister) { this.de(i, "I'm full, give it to them."); return; } this.s.kalan--; this.s.d[k] = -1; m.ver++; Kayit.yaz(); const q = { x, y, s: this.ts }; this.ucan.push(q); Ses.kasik(); const tx = X3[i] + (i === 1 ? -110 : i === 0 ? 118 : 74), ty = this.YT - 6 - (m.ver - 1) * 16;
    canlan(.36, t => { q.x = ara(x, tx, yum(t)); q.y = ara(y, ty, yum(t)) - Math.sin(t * 3.14) * 130; q.s = ara(this.ts, .42, t); }, () => { this.ucan.splice(this.ucan.indexOf(q), 1); m.g = (m.g || 0) + 1; Ses.cam(.5); if (m.ver >= m.ister && m.g >= m.ver) { m.mutlu = 1; Ses.sevinc(); this.de(i, cek('s_tok', SOZ.sofra.tok)); } if (this.s.kalan <= 0 || this.s.kisi.every(k => k.ver >= k.ister)) this.sonu(); });
    return true;
  },
  de(i, t) { const s = this.soz = { i, t, a: 0 }; canlan(.25, u => s.a = u); bekle(2, () => { if (this.soz === s) this.soz = null; }); },
  artan() { // herkes doyunca kalan tabaklar kendiliğinden satılır; para önce kasaya girer, tabaklar sonra uçar
    const n = this.s.kalan; if (!n) return; const p = n * satisFiyat(), l = this.s.d.map((v, i) => v >= 0 ? i : -1).filter(i => i >= 0); this.s.kalan = 0; S.para += p; this.artti = [n, p]; Ust.para = S.para - p;
    l.forEach((k, j) => bekle(.55 + j * .16, () => { this.s.d[k] = -1; const t = this.tb[k], q = { x: t.x, y: t.y, s: this.ts }; this.ucan.push(q); Ses.kasik(); canlan(.4, u => { q.x = ara(t.x, 1180, u * u); q.y = t.y - Math.sin(u * 3.14) * 90; q.s = ara(this.ts, .5, u); }, () => this.ucan.splice(this.ucan.indexOf(q), 1)); })); bekle(.75 + l.length * .16, () => { Ses.para(4); Ust.zip = 1; puan('+' + tl(p), Ust.PX, Ust.y + 190, { o: 1.4 }); });
  },
  sonu() {
    if (this.bit_) return; this.bit_ = true; const F = AYAR.sofra, ac = this.s.kisi.filter(k => k.ver < k.ister); this.s.bitti = 1; if (!ac.length) this.artan(); Kayit.yaz(); const uz = this.artti ? this.artti[0] * .16 + .5 : 0;
    bekle(.5, () => { if (!ac.length) { Metre.it(F.tok); Basari.say('sofra'); S.bugun.sofra = 1; for (const k in S.guven) S.guven[k] = kisit(S.guven[k] + 1, 0, 100); puan("everyone's full", 540, this.YT - 330, { z: 50, c: '#f9dd7d', o: 1.6 }); } else { Metre.it(F.ac * ac.length); ac.forEach(k => k.ters = 1); Ses.burus(); this.de(this.s.kisi.indexOf(ac[0]), cek('s_ac', SOZ.sofra.ac)); } Kayit.yaz(); });
    this.gec = () => { this.gec = null; Kayit.yaz(); const i = this.s.kisi.findIndex(k => !k.ters); if (i >= 0 && Math.random() < .65) { const l = this.s.kisi.map((k, j) => j).filter(j => !this.s.kisi[j].ters), j = sec(l); Laf.sor(this, j, this.s.kisi[j].id, 's', () => git(Sokak)); } else git(Sokak); }; bekle(2.9 + uz + (ac.length ? 1 : 0), () => this.gec && this.gec());
  },
  birakKepce() { this.p = null; this.oto = this.hd = -1; this.dal = false; this.k.ic = 0; Ses.dokBit(); },
  tabakDoldu(i) { this.s.d[i] = 1; this.pop[i] = 1; Ses.cam(.6); Kayit.yaz(); if (!this.doldu()) return; this.hazir = true; this.birakKepce(); Ses.sevinc(); this.hop = 1; this.s.d.forEach((v, k) => bekle(.12 + k * .05, () => this.pop[k] = 1)); },
  kepceYuru(dt) {
    const k = this.k, F = AYAR.sofra, d = this.s.d, p = this.p, l = this.ls; let x = 528, y = this.ay, bat = 1, hd = -1; const cok = Math.min(F.kepce, this.eksik());
    const icer = p ? this.kazanda(p) : this.dal; if (p) this.dal = icer;
    if (this.hazir) { /* işi bitti, kazanda durur */ }
    else if (icer) { x = 540 + (p ? kisit(p.x - 540, -92, 60) * this.ks : -12); if (k.bat > .6) { if (k.ic < cok - .001) { if (!this.dalSes) { this.dalSes = 1; this.zip = 1; Ses.kepce(); sicra(k.x + 40 * l, this.yuz(), '#f0b25a', 7, 300); } k.ic = Math.min(cok, k.ic + dt * F.kepce / .24); } else if (!p) this.dal = false; } }
    else { this.dalSes = 0; if (p) { bat = 0; x = p.x; y = p.y - 95; if (k.ic > 0) hd = this.hedef(p); } else if (this.oto >= 0) { if (k.ic > 0 && d[this.oto] < 1) hd = this.oto; else this.oto = -1; } if (hd >= 0) { bat = 0; x = this.tb[hd].x + 42 * l; y = this.tb[hd].y - 122 * l; } else if (!p && k.ic > 0) { bat = 0; x = 540; y = this.ay - 104 * l + Math.sin(T * 2.2) * 4; } }
    this.hd = hd; const h = 1 - Math.exp(-dt * (hd >= 0 ? 17 : 24)), ox_ = k.x; k.x += (x - k.x) * h; k.y += (y - k.y) * h; k.r += (kisit((k.x - ox_) / Math.max(dt, .001) / 5200, -.22, .22) - k.r) * Math.min(1, dt * 12); const yakin = Math.hypot(k.x - x, k.y - y) < 46; k.bat += ((bat && yakin ? 1 : 0) - k.bat) * (1 - Math.exp(-dt * 16));
    k.e += ((hd >= 0 && yakin ? 1 : 0) - k.e) * Math.min(1, dt * 15); const ak = hd >= 0 && k.e > .6 && k.ic > 0;
    if (ak) { const a = .92 * k.e, t = this.tb[hd], ux = k.x - 66 * l * Math.cos(a), uy = k.y + 66 * l * Math.sin(a), alt = t.y - 6 * this.ts; if (!this.ak || this.ak.kop) this.ak = { alt: uy, v: 900 }; const q = this.ak; q.v += 5200 * dt; q.x = ux; q.ust = uy; q.son = alt; q.alt = Math.min(alt, q.alt + q.v * dt); if (q.alt >= alt - 1) { Ses.dokBasla(0); const g = Math.min(dt / F.dok, k.ic, 1 - d[hd]); d[hd] += g; k.ic -= g; if (k.ic < .004) k.ic = 0; Ses.dokSeviye(d[hd], 1.2); if (Math.random() < dt * 20) sicra(ux + rs(-20, 20), alt, '#ffb45c', 1, 200); if (d[hd] > .996) this.tabakDoldu(hd); } }
    else if (this.ak) { const q = this.ak; if (!q.kop) { q.kop = 1; q.v2 = 300; Ses.dokBit(); } q.v2 += 4200 * dt; q.ust += q.v2 * dt; q.alt = Math.min(q.son, q.alt + 2600 * dt); if (q.ust >= q.son) this.ak = null; }
  },
  yuz() { const n = this.s.d.length || 1, v = kisit((this.eksik() - this.k.ic) / n, 0, 1); return this.ay + ara(28, 7, v) * this.ks; }, // yemeğin kazandaki yüzü: tabaklar doldukça iner
  yuru(dt) { this.zip *= Math.pow(.01, dt); this.sek *= Math.pow(.02, dt); this.hop *= Math.pow(.02, dt); for (const i in this.pop) this.pop[i] *= Math.pow(.004, dt); this.kepceYuru(dt); if (Math.random() < dt * .3) this.kirp[Math.random() * 3 | 0] = .13; for (const i in this.kirp) this.kirp[i] -= dt; },
  tabak(x, y, s, d = 1) { sp('tabak', x, y, { s }); if (d <= 0) return; if (d < 1) { const q = .3 + .7 * Math.sqrt(d); y -= (1 - q) * 5 * s; s *= q; } c.fillStyle = '#a5431c'; c.beginPath(); c.ellipse(x - 4 * s, y - 6 * s, 92 * s, 25 * s, 0, 0, 7); c.fill(); c.fillStyle = '#ea8a35'; c.beginPath(); c.ellipse(x - 4 * s, y - 9 * s, 86 * s, 21 * s, 0, 0, 7); c.fill(); c.fillStyle = '#ffd97a'; for (const [a, b] of [[-46, -12], [-8, -4], [30, -14], [52, -5], [-22, -20]]) { c.beginPath(); c.arc(x + a * s, y + b * s, 6.5 * s, 0, 7); c.fill(); } },
  kazanCiz() {
    const { ky, ks, ay } = this, yz = this.yuz(); c.fillStyle = 'rgba(30,20,60,.2)'; c.beginPath(); c.ellipse(540 + 20 * ks, ky + 14 * ks, 330 * ks, 46 * ks, 0, 0, 7); c.fill(); c.save(); c.translate(540, ky); c.scale(1 + this.zip * .03, 1 - this.zip * .03); c.translate(-540, -ky);
    sp('s_kazan', 540, ky, { s: ks }); c.save(); c.beginPath(); c.ellipse(541, ay + 1, (KAZAN.rx - 2) * ks, (KAZAN.ry - 2) * ks, 0, 0, 7); c.clip(); sp('s_corba', 541 + Math.sin(T * 1.3) * 2, yz, { s: ks }); c.restore(); c.restore(); buhar(500, ay - 20, .9 * ks, T, .85); buhar(596, ay - 24, .7 * ks, T + 1.4, .7);
  },
  kepceCiz() {
    const k = this.k, l = this.ls, yz = this.yuz(), gm = k.bat > .02; c.save(); if (gm) { c.beginPath(); c.rect(0, 0, W, yz + ara(60, 3, Math.min(1, k.bat * 1.5))); c.clip(); }
    c.translate(k.x, gm ? ara(k.y, yz + 66 * l, k.bat) : k.y); c.rotate(k.r - .92 * k.e); c.scale(l, l); sp('s_kepce', 0, 0); const f = k.ic / AYAR.sofra.kepce;
    if (f > .01) { const q = Math.min(1, .5 + .5 * Math.sqrt(f)), y = (1 - q) * 14; c.beginPath(); c.ellipse(0, 1, 63, 15.5, 0, 0, 7); c.clip(); c.fillStyle = '#a5431c'; c.beginPath(); c.ellipse(0, y + 1, 63 * q, 15 * q, 0, 0, 7); c.fill(); c.fillStyle = '#ea8a35'; c.beginPath(); c.ellipse(0, y - 1, 59 * q, 12.5 * q, 0, 0, 7); c.fill(); c.fillStyle = '#ffd97a'; for (const [a, b] of [[-32, -2], [-6, 4], [18, -5], [36, 2]]) { c.beginPath(); c.ellipse(a * q, y + b * q, 5.5, 3.6, 0, 0, 7); c.fill(); } }
    c.restore(); if (gm) { const x = k.x + ara(0, 84, k.bat) * l; c.save(); c.globalAlpha = k.bat; c.strokeStyle = '#ffe2a8'; c.lineWidth = 3; c.beginPath(); c.ellipse(x, yz + 3, (16 + this.zip * 26) * l, (4 + this.zip * 5) * l, 0, 0, 7); c.stroke(); c.restore(); }
  },
  ciz() {
    const { YT, h, band, s } = this, dolu = s.d.filter(v => v >= 1).length; Cay.sahneCiz(h, YT, band); const kisa = YT - 999 < band - 110; if (kisa) sp('agac', 0, YT); Ust.ciz(1, false, S.para > 0); if (!kisa) sp('agac', 0, YT); Ust.ses();
    this.s.kisi.forEach((m, i) => { const g = this.gir[i]; if (g <= 0) return; const id = m.id === 'genc' && h.kt.fakir >= 1 ? 'genc2' : m.id, e = m.mutlu || (this.laf && this.laf.i === i && this.laf.ruh) ? '_mutlu' : m.ters ? '_ters' : this.kirp[i] > 0 ? '_kirp' : ''; c.save(); c.beginPath(); c.rect(0, 0, W, YT - 6); c.clip(); sp(id + e, X3[i], YT + (1 - g) * 420 + Math.sin(T * 1.7 + i * 2) * 2.2); c.restore(); });
    sp('tezgah', 0, YT); sp('pervaz', 0, YT); this.s.kisi.forEach((m, i) => { for (let k = 0; k < (m.g || (this.bit_ || !this.ucan.length ? m.ver : 0)); k++) this.tabak(X3[i] + (i === 1 ? -110 : i === 0 ? 118 : 74), YT - 6 - k * 16, .42); });
    const el = this.tut && Math.hypot(this.tut.x - this.tut.x0, this.tut.y - this.tut.y0) > 14 ? this.tut.k : -1; this.tb.forEach((t, i) => { const v = s.d[i], g = this.tg[i]; if (v < 0 || g <= 0 || i === el || (this.don && this.don.k === i)) return; this.tabak(t.x, t.y - this.pop[i] * 16, this.ts * g * (1 + this.pop[i] * .05), v); if (v >= 1) buhar(t.x, t.y - 26, .34, T + i * .7, .7); });
    this.kazanCiz();
    { const n = s.kisi.reduce((a, k) => a + Math.max(0, k.ister - k.ver), 0), ar = Math.max(0, s.kalan - n), F = satisFiyat(), t = this.artti ? `${this.artti[0]} spare plates sold` : this.bit_ ? `${n} plates short. Tonight ${AYAR.sofra.enCok * G.tabak} ₺ in the pot is enough` : this.hazir ? ar ? `${s.kalan} plates, ${ar} spare ones will be sold` : n > s.kalan ? `${s.kalan} plates, they want ${n}` : `${s.kalan} plates left` : `${dolu} / ${s.d.length} plates full`; if (!this.bit_ || this.artti || n) { c.font = fnt(38); const w = Math.min(1040, c.measureText(t).width + 110); c.save(); c.translate(540, this.by); kitabeK(Math.ceil(w / 20) * 20, 92, {}); yaz(t, 0, 13, 38); c.restore(); } }
    this.s.kisi.forEach((m, i) => { if (this.gir[i] < .95 || (this.soz && Math.abs(this.soz.i - i) < 2) || m.ver >= m.ister) return; c.save(); c.translate([226, 566, 934 - Math.max(0, m.ister - 2) * 44][i], YT - 636 + (i === 1 ? 16 : 0) - Math.abs(Math.sin(T * 2.6 + i * .9)) * 8); Kalem.balon(c, 76 + m.ister * 88, 122, i === 2 ? 4 + Math.max(0, m.ister - 2) * 44 : 4, 98); for (let k = 0; k < m.ister; k++) { c.globalAlpha = k < m.ver ? .28 : 1; this.tabak((k - (m.ister - 1) / 2) * 88, 6, .25); } c.restore(); });
    if (!this.bit_) { c.save(); c.translate(540 + Math.sin(T * 34) * 14 * this.sek, YT + 96); c.scale(1 + this.hop * .16, 1 + this.hop * .16); Kalem.kitabe(c, 560, 78); yaz(this.hazir ? "Tap to serve the plate" : this.k.ic > 0 ? "Pour into the empty plates" : "Dip the ladle in the pot", 0, 11, 34); c.restore(); }
    if (!this.bit_ && !this.hazir && !this.p && !this.dal && this.oto < 0 && this.k.ic <= 0) Kalem.halka(c, 540, this.ay, 118 * this.ks + Math.sin(T * 4) * 5, T);
    if (this.ak) { const q = this.ak; akis(q.x, q.ust, q.alt, 20 * this.ls, '#ea8a35', '#ffd97a'); } this.kepceCiz(); Laf.ciz(this);
    for (const q of this.ucan) this.tabak(q.x, q.y, q.s); if (this.don) this.tabak(this.don.x, this.don.y, this.ts); if (el >= 0) this.tabak(this.tut.x, this.tut.y - 40, .62);
    if (this.soz) konus(this.soz.t, [226, 560, 860][this.soz.i], YT - 706, X3[this.soz.i], YT - 590, { a: this.soz.a, en: 360 });
  },
};

// ================= ÇARŞI YOLU: hangi esnafa uğranacağını oyuncu seçer =================
// her gün bir esnafın keyfi yerindedir: ricaya fazladan verir
const keyifli = () => { const l = acikDukkan(); return l.length ? l[(S.gun * 5 + 2) % l.length] : null; };
const Sokak = {
  liste: () => acikDukkan(),
  yer() { this.band = Ust.yer(); this.alt = H - sB - 96; const n = this.liste().length, y0 = this.band + 158; this.rh = Math.min(262, (this.alt - 84 - y0) / n); this.y0 = y0 + Math.max(0, (this.alt - 84 - y0 - this.rh * n) * .3); },
  basla() { S.vakit = 1; this.yer(); this.t = 0; this.b = -1; Ses.sahne('carsi'); Ust.para = S.para; for (const k of this.liste()) yukle('e_' + k).then(() => yukle('d_' + k)).catch(() => {}); }, yuru(dt) { this.t += dt; }, // günün dükkânları burada iner, açılışı yavaşlatmaz
  hangi(p) { if (Dukkan.acik()) { if (Math.abs(p.y - this.alt) < 64) return p.x < 540 ? 98 : 99; } else if (Math.abs(p.y - this.alt) < 64 && Math.abs(p.x - 540) < 260) return 99; const i = Math.floor((p.y - this.y0) / this.rh); return i >= 0 && i < this.liste().length ? i : -1; },
  bas(p) { if (this.t < .25) return; this.b = this.hangi(p); if (this.b >= 0) Ses.dokun(); },
  birak(p, iptal) { const b = this.b; this.b = -1; if (iptal || b < 0 || this.hangi(p) !== b) return; if (b === 99) return carsiBitti(); if (b === 98) { Dukkan.son = 0; return git(Dukkan); } const k = this.liste()[b]; if (S.gezdi.includes(k)) return; S.esnaf = k; yukle('d_' + k); if (k === 'berber') yukle('e_saat'); git(Carsi); },
  durum(k) { return S.gezdi.includes(k) ? "Visited today" : S.kapali[k] > 0 ? "Offended, shutter down" : S.kese[k] >= 85 ? "Till is full" : S.kese[k] >= 50 ? "Till is half full" : "Till is thin"; },
  not(k) { // kalplerin altındaki küçük satır: [yazı, renk]
    const g = S.gun - ((S.ugra || {})[k] || 0), v = (S.verdi || {})[k]; if (S.gezdi.includes(k)) return v ? [`Gave ${tl(v)} today`, '#7a5a3a'] : null; if (S.kapali[k] > 0) return ["Say hello to make up", '#7a68a0']; if (keyifli() === k) return [`Cheerful today, +${AYAR.carsi.keyif} ₺`, '#1a7a74'];
    if (!(S.ugra || {})[k]) return ["Waiting for you", '#7a5a3a']; if (g >= 6) return [`No visit for ${g} days`, '#ab2830']; return v ? [`Gave ${tl(v)} last time`, '#7a5a3a'] : [g === 1 ? "Visited yesterday" : `Visited ${g} days ago`, '#7a5a3a'];
  },
  ciz() {
    kagit(0, H); Ust.ciz(1, false, true); const n = Math.min(hak(), this.liste().length) - S.gezdi.length; yaz("Who shall we visit?", 46, this.band + 92, 58, { a: 'left', c: '#1b2f73' }); yaz(`${n} visits left`, 1034, this.band + 90, 34, { a: 'right', f: 'govde', c: '#7a5a3a' });
    this.liste().forEach((k, i) => { const a = kisit((this.t - i * .06) * 5, 0, 1); if (a <= 0) return; const y = this.y0 + this.rh * (i + .5), hh = this.rh - 26, r = Math.min(92, hh / 2 - 16), g = S.gezdi.includes(k), kp = S.kapali[k] > 0; c.save(); c.globalAlpha = a * (g ? .5 : 1); c.translate(540 + (1 - cik(a)) * 80, y); const s = this.b === i && !g ? .97 : 1; c.scale(s, s);
      Kalem.kitabe(c, 1010, hh, g ? { f: '#efe4c8' } : kp ? { f: '#d9cfe6', sd: '#a99bc0', icr: '#7a68a0' } : {}); portre(k, -388, 0, r, { yuz: kp ? '' : S.guven[k] > 74 ? 'mutlu' : S.guven[k] < 36 ? 'ters' : '', kepenk: kp && !g }); yaz(adi(k), -388 + r + 34, -8, 52, { a: 'left' }); yaz(this.durum(k), -388 + r + 34, 42, 33, { a: 'left', f: 'govde', c: '#7a5a3a' });
      for (let q = 0; q < 5; q++) kalp(236 + q * 50, -18, 19, kisit(S.guven[k] / 20 - q, 0, 1)); const nt = this.not(k); if (nt) yaz(nt[0], 454, 42, 29, { a: 'right', f: 'govde', c: nt[1] }); c.restore(); });
    if (Dukkan.acik()) { dugmeCiz(286, this.alt, 440, "To the junk stall", 1, this.b === 98); dugmeCiz(786, this.alt, 460, "Back to the lodge", 0, this.b === 99); } else dugmeCiz(540, this.alt, 480, "Back to the lodge", 0, this.b === 99);
  },
};
function carsiBitti() { S.olay = S.baskin === S.gun ? 'baskin' : olaySec(); S.adim = 0; if (S.olay) { Kayit.yaz(); git(olaySahne()); } else aksama(); }

// ================= KAPI: günün işi, iki yol =================
function olaySec() {
  if (S.gun < 2) return null; const h = hal(), uy = () => OLAY.filter(o => !o.hik && !S.olaylar.includes(o.id) && (!AYAR.esnaflar[o.kim] || S.gun >= AYAR.esnaflar[o.kim].gunden) && (!AYAR.misafirler[o.kim] || S.gun >= AYAR.misafirler[o.kim].gunden) && (!o.gun || (h.gun >= o.gun[0] && (h.gun <= o.gun[1] || S.gun > AYAR.gunSayisi))) && (!o.e || o.e(h, S.bay)));
  let l = uy(); if (!l.length) { const ne = id => Math.max(S.bay[id + '_a'] || 0, S.bay[id + '_b'] || 0); for (const o of OLAY) if (!o.zincir && ne(o.id) && S.gun - ne(o.id) > 11) for (const q of OLAY) if (q.id.replace(/\d$/, '') === o.id) { S.olaylar = S.olaylar.filter(x => x !== q.id); delete S.bay[q.id + '_a']; delete S.bay[q.id + '_b']; } l = uy(); } // hepsi bitince en eskiler yeniden kapıyı çalabilir
  const tm = l.find(q => q.tam === S.gun), is_ = tm ? null : isSec(); if (is_) return is_; const hk = tm ? null : hikayeSec(); if (hk) return hk; const o = tm || l.find(q => q.zincir) || (l.length ? Hafiza.sec('olay', l) : null); return o ? o.id : null;
}
const Kapi = {
  yer() { this.band = Ust.yer(); this.ch = kisit((H - this.band - sB) * .19, 290, 440); this.P1 = Math.min(H - sB * .8 - this.ch - 62, this.band + 1500); },
  basla() { S.vakit = 1; this.yer(); Ses.sahne('sabah'); Ust.para = S.para; this.h = hal(); this.o = OLAY.find(q => q.id === S.olay); this.soz = null; this.kart = 0; this.gir = 0; this.asama = 'gel'; this.b_ = null; this.kirp = 0; this.ruh = ''; const o = this.o; if (AYAR.esnaflar[o.kim]) yukle('e_' + o.kim); Ses.kapi(); canlan(.5, t => this.gir = cik(t), null, .35); bekle(.8, () => { this.de(degerle(o.t, this.h)); if (o.kim === 'kedi') Ses.miyav(); }); canlan(.35, t => this.kart = cik(t), () => this.asama = 'sec', 1.5); },
  de(t) { const s = this.soz = { t, a: 0 }; canlan(.3, u => s.a = u); },
  olur(i) { const q = this.o['ab'[i]]; return S.para + (degerle(q.para, this.h) || 0) >= 0; },
  bas(p) { if (this.asama === 'son') { this.gec && this.gec(); return; } if (this.asama !== 'sec' || p.y < this.P1 + 10) return; this.b_ = p.x < W / 2 ? 0 : 1; Ses.dokun(); if (!this.olur(this.b_)) this.b_ = null; },
  birak(p, iptal) { const i = this.b_; this.b_ = null; if (iptal || i === null || p.y < this.P1 - 40 || (p.x < W / 2 ? 0 : 1) !== i || this.asama !== 'sec') return; this.sec(i); },
  sec(i) {
    const q = this.o['ab'[i]], h = this.h, para = degerle(q.para, h) || 0, mm = degerle(q.mm, h) || 0, g = degerle(q.g, h) || 0; this.asama = 'ver'; this.secili = i; S.olaylar.push(this.o.id); S.bay[this.o.id + '_' + 'ab'[i]] = S.gun; S.olay = null; S.vakit = 2; S.aksam = S.gun >= AYAR.halka.gunden ? 'sec' : null;
    if (typeof g === 'number') { if (g) for (const k in S.guven) S.guven[k] = kisit(S.guven[k] + g, 5, 100); } else for (const k in g) S.guven[k] = kisit(S.guven[k] + g[k], 5, 100); for (const k in q.ver || {}) S.top[k] += q.ver[k]; S.yemekEk = (S.yemekEk || 0) + (q.yemek || (q.ver && q.ver.kazan) || 0);
    const cevap = degerle(q.s, h); if (para > 0) { paraEkle(para, 540, this.P1 - 260, 5); puan('+' + tl(para), 540, this.P1 - 520); } else if (para < 0) { S.para += para; Ust.zip = 1; Ses.para(3); puan(tl(para), Ust.PX, Ust.y + 190, { c: '#ffb3a0', o: 1.4 }); }
    this.ruh = mm > 0 || para < 0 ? 'mutlu' : mm < -2 ? 'ters' : ''; if (mm) bekle(.4, () => { Metre.it(mm); Kayit.yaz(); }); Kayit.yaz(); bekle(.35, () => { this.de(cevap); if (this.o.kim === 'kedi') Ses.miyav(); else if (this.ruh === 'mutlu') Ses.sevinc(); });
    this.gec = () => { this.gec = null; aksama(); }; bekle(1.2, () => this.asama = 'son'); bekle(4.2, () => this.gec && this.gec());
  },
  yuru(dt) { this.kirp -= dt; if (Math.random() < dt * .35) this.kirp = .13; },
  ciz() {
    const { P1, h, band, o } = this; Cay.sahneCiz(h, P1 + 40, band); sp('agac', 0, P1 + 40);
    c.save(); c.beginPath(); c.rect(0, 0, W, P1); c.clip(); const es = AYAR.esnaflar[o.kim], nef = Math.sin(T * 1.7) * 3 - (this.soz && this.soz.a > .5 && this.asama !== 'son' ? Math.abs(Math.sin(T * 6)) * 3 : 0), x = 540 + (1 - this.gir) * 760;
    if (o.kim === 'kedi') kediCiz(h.z ? 1 : 0, x, P1 + 6 + nef, 1.7); else { const id = o.kim === 'genc' && h.kt.fakir >= 1 ? 'genc2' : o.kim, e = this.ruh ? '_' + this.ruh : this.kirp > 0 ? '_kirp' : ''; es ? sp(id + e, x, P1 + 178 + nef, { s: .92 }) : sp(id + e, x, P1 + 8 + nef, { s: 1.38 }); } c.restore();
    c.save(); c.beginPath(); c.rect(0, P1, W, H); c.clip(); kagit(P1, H - P1); c.restore(); sp('cetvel', 0, P1 + 4); Ust.ciz(1, false, true, "afternoon"); if (this.soz) { const tepe = o.kim === 'kedi' ? 560 : es ? 860 : 860; konus(this.soz.t, 540, Math.max(band + 130, P1 - tepe - 130), 560, P1 - tepe + 24, { a: this.soz.a, en: 800, z: 42 }); }
    [0, 1].forEach(i => { const q = o['ab'[i]], y = P1 + 34, hh = this.ch, a = this.kart, ok = this.asama === 'ver' || this.asama === 'son' || this.olur(i), al = (this.asama === 'ver' || this.asama === 'son') && this.secili !== i ? .35 : ok ? 1 : .5; if (a <= 0) return; c.save(); c.translate(0, (1 - a) * 500); c.globalAlpha = al; const s = this.b_ === i ? .96 : 1, X = i ? 799 : 281; kartCiz(i ? 'k_mor' : 'k_saf', X, y, hh, { s }); c.translate(X, y + hh / 2); c.scale(s, s); const t = satirla(q.y, 48, 400), kk = satirla(ok ? degerle(q.k, h) : "Not that much in the jar", 34, 400, 'govde'), top = t.s.length * 56 + kk.s.length * 42 + 14; let Y = -top / 2 + 42; for (const l of t.s) { yaz(l, 0, Y, 48, { c: '#fff8e2' }); Y += 56; } Y += 10; for (const l of kk.s) { yaz(l, 0, Y, 34, { c: '#ffe9a0', f: 'govde' }); Y += 42; } c.restore(); });
  },
};

// ================= DEFTER: yollar ve tanışılanlar =================
const Defter = { // iki sayfa: yollar (dört pay, bölüm bölüm) ve kişiler (misafirler, esnaf)
  sy: 'yol', ac(geri) { this.geri = geri; this.sy = 'yol'; this.bk = {}; git(this); }, yer() { Ust.yer(); this.alt = H - sB - 100; this.ty = Ust.y + 306; this.u = this.ty + 62; }, basla() { this.yer(); this.t = 0; this.b = null; this.bk = this.bk || {}; for (const k in AYAR.esnaflar) yukle('e_' + k).catch(() => {}); Ses.sahne('sayfa'); }, yuru(dt) { this.t += dt; },
  hangi(p) { if (p.y > this.alt - 70) return p.x < 366 ? 'hikaye' : p.x < 734 ? 'basari' : 'kapat'; if (Math.abs(p.y - this.ty) < 50) return p.x < 540 ? '@yol' : '@kisi'; if (this.sy === 'yol' && p.y > this.u && p.y < this.alt - 80) return PAY[Math.min(3, Math.floor((p.y - this.u) / ((this.alt - 90 - this.u) / 4)))]; return null; },
  bas(p) { this.b = this.hangi(p); if (this.b) Ses.dokun(); }, birak(p, i) { const b = this.b; this.b = null; if (i || this.t < .4 || !b || this.hangi(p) !== b) return; if (b[0] === '@') { this.sy = b.slice(1); Ses.kagit(); return; } if (PAY.includes(b)) { const n = AYAR.yol[b].length / 3, su = yolBol(b).no - 1; this.bk[b] = ((this.bk[b] ?? su) + 1) % Math.max(n, su + 1); Ses.kagit(); return; } b === 'kapat' ? this.geri ? git(this.geri) : Panel.kapat() : Panel.ac(b); },
  ciz() {
    kagit(0, H); const y0 = Ust.y; yaz("Neighbourhood ledger", 46, y0 + 82, 66, { a: 'left', c: '#1b2f73' }); sp('yildiz', 66, y0 + 134, { s: .6 }); yaz(`${S.yildiz} wishes came true`, 100, y0 + 145, 33, { a: 'left', f: 'govde', c: '#7a5a3a' }); { const d = AYAR.halka.durak.find(q => S.halka < q[0]), t = d ? `Circle of ${S.halka}. At ${d[0]}: ${d[1].toLowerCase()}` : `Circle of ${S.halka}`; yaz(t, 1034, y0 + 145, t.length > 34 ? 28 : 33, { a: 'right', f: 'govde', c: '#ab2830' }); } sp('bant_gun', 0, y0 + 232);
    [['yol', "Paths", 290], ['kisi', "People", 790]].forEach(([k, ad, x]) => { const on = this.sy === k; c.save(); c.translate(x, this.ty); kitabeK(460, 86, on ? { f: '#2a9c96', sd: '#1a6663', icr: '#7fd4c4' } : { icr: '#dca32e' }); yaz(ad, 0, 13, 40, { c: on ? '#fff8e2' : '#1b2f73' }); c.restore(); });
    this.sy === 'yol' ? this.yollar() : this.kisiler();
    dugmeCiz(196, this.alt, 320, "Stories", 0, this.b === 'hikaye'); dugmeCiz(550, this.alt, 350, "Achievements", 0, this.b === 'basari'); dugmeCiz(893, this.alt, 300, "Close", 1, this.b === 'kapat'); if (!Panel.su) Ust.ses();
  },
  yollar() {
    const u = this.u, rh = (this.alt - 90 - u) / 4; PAY.forEach((ad, i) => { const y = u + rh * i, r = kisit(rh / 270, .8, 1.16), su = yolBol(ad).no - 1, bk = this.bk[ad] ?? su, B = yolBak(ad, bk), n = Math.max(AYAR.yol[ad].length / 3, su + 1), m = y + rh * .5 - 20 * r; if (i) { c.fillStyle = 'rgba(122,90,58,.22)'; c.fillRect(46, y, 988, 2); }
      sp(PRES[ad] || 'cep' + kol(hal().z), 112, m + 78 * r, { s: .56 * r }); yaz(PAD[ad].replace(/^Cebime$/, "The pocket"), 216, m - 62 * r, 42, { a: 'left', c: '#1b2f73' }); const w = c.measureText(PAD[ad].replace(/^Cebime$/, "The pocket")).width; yaz(`Chapter ${bk + 1}`, 216 + w + 18, m - 62 * r, 29, { a: 'left', f: 'govde', c: bk === su ? '#ab2830' : '#7a5a3a' }); for (let k = 0; k < Math.min(n, 8); k++) { c.fillStyle = k === bk ? '#e4472c' : k < su ? '#dca32e' : '#d9c9a2'; c.beginPath(); c.arc(216 + w + 170 + k * 26, m - 71 * r, k === bk ? 9 : 7, 0, 7); c.fill(); } yaz(tl(S.top[ad]), 1034, m - 62 * r, 38, { a: 'right', f: 'sayi' });
      yolCiz(ad, 216, m - 34 * r, 818, { bos: '#e3d3ac', bol: B });
      B.Y.forEach(([n_, isim, et], k) => { const d = S.top[ad] >= n_, x = 216 + 818 * (k + 1) / 3 - 9, q = satirla(d ? et : `${n_} ₺. ${et}`, 27, 256, 'govde'); c.save(); c.globalAlpha = d ? 1 : .72; yaz(isim, x, m + 14 * r, 30, { a: 'right', c: d ? '#ab2830' : Kalem.INK }); q.s.forEach((s, j) => yaz(s, x, m + 14 * r + 35 + j * 31, 27, { a: 'right', f: 'govde', c: '#7a5a3a' })); c.restore(); }); });
    yaz("Tap a path to see its other chapters", 540, this.alt - 82, 28, { f: 'govde', c: '#a08f70' });
    if (this.b && PAY.includes(this.b)) { c.fillStyle = 'rgba(251,220,140,.25)'; c.fillRect(0, u + rh * PAY.indexOf(this.b), W, rh); }
  },
  kisiler() {
    const u = this.u, M = Object.keys(AYAR.misafirler), E = Object.keys(AYAR.esnaflar), KS = 7, sm = Math.ceil(M.length / KS), se = Math.ceil(E.length / KS), bas = 62, rh = Math.min(226, (this.alt - 84 - u - 2 * bas) / (sm + se)), r = Math.min(62, (rh - 40) / 2 - 2), en = 1000 / KS;
    const grup = (L, ad, y) => { const ac = L.filter(k => S.gun >= (AYAR.misafirler[k] || AYAR.esnaflar[k]).gunden).length; yaz(ad, 46, y + 42, 38, { a: 'left', c: '#1b2f73' }); yaz(ac < L.length ? `${ac} of ${L.length} people have come` : "Everyone's here", 1034, y + 42, 29, { a: 'right', f: 'govde', c: '#7a5a3a' });
      L.forEach((k, i) => { const es = !!AYAR.esnaflar[k], g = (AYAR.misafirler[k] || AYAR.esnaflar[k]).gunden, x = 40 + en * (i % KS + .5), Y = y + bas + rh * (i / KS | 0) + r + 4, kl = S.gun < g; portre(k, x, Y, r, { kilit: kl, yuz: kl ? '' : es ? S.guven[k] > 74 ? 'mutlu' : '' : dostMu(k) ? 'mutlu' : '', kepenk: es && !kl && S.kapali[k] > 0 }); if (!kl && !es && dostMu(k)) kalp(x + r * .78, Y - r * .72, 17, 1); const t = kl ? `Day ${g}` : DIL === 'en' ? adi(k).replace(/^(The|Night|Dreamer) /, '').replace(/ Seller| Cream Man/, '') : adi(k).split(' ')[0], z = Math.min(25, 25 * 128 / Math.max(128, (c.font = fnt(25, 'govde'), c.measureText(t).width))); yaz(t, x, Y + r + 28, z, { f: 'govde', c: kl ? '#8f7f6a' : Kalem.INK }); }); return y + bas + rh * Math.ceil(L.length / KS); };
    grup(E, "Shops", grup(M, "Guests", u));
  },
};


// ================= ÖĞLE: ESNAFTAN BAĞIŞ =================
// karşı evlerin dört penceresi: [sol, üst, en, boy]. Komşu pencerenin içine sığdırılır, kirişin üstüne taşmaz; açık pencerenin saksısı kirişe oturur
const PENCERE = [[38, 413, 75, 75], [163.5, 411, 76.5, 76], [843.5, 404, 75.5, 83], [962.5, 403.5, 77, 83]];
function komsuCiz(i, n, dy) {
  const [x, y, w, h] = PENCERE[i], alt = y + h + dy, sy = n === 'acik' ? Math.max(h / 98, .84) : h / 98; c.save(); c.beginPath(); c.rect(x - 4, y + dy - 5, w + 8, h + 5); c.clip(); sp('komsu_' + n, x, y + dy, { sx: w / 74, sy }); c.restore();
  if (n === 'acik') { c.save(); c.beginPath(); c.rect(x - 12, alt - 3, w + 24, 30); c.clip(); sp('komsu_acik', x, alt - 100, { sx: w / 74 }); c.restore(); }
}
const Carsi = {
  yer() { this.band = Ust.yer(); this.ch = kisit((H - this.band - sB) * .2, 300, 486); this.P1 = Math.min(H - sB * .8 - this.ch - 62, this.band + 1444); },
  basla() { S.vakit = 1; this.yer(); Ses.sahne('carsi'); this.h = hal(); this.k = S.esnaf; const k = this.k; this.kese0 = S.kese[k] / 100; this.top_ = 0; this.kapaliydi = S.kapali[k] > 0; this.kep = this.kapaliydi ? 1 : 0; this.asama = 'gel'; this.kolA = 0; this.soz = null; this.yuz = ''; this.sars = 0; this.bas_ = null; this.kepS = 0; this.kart = 0; this.ziplama = 0; this.goz = 0; this.kirp = 0; this.dolu = true; this.coin = null; this.ricaS = cek('ricaK', SOZ.ricaKart); this.israrS = S.gun === 1 && !S.gezdi.length ? SOZ.israrKart[0] : cek('israrK', SOZ.israrKart);
    if (this.kapaliydi) { canlan(.35, t => this.kart = cik(t), () => this.asama = 'kapali', .7); } else { this.de(soz(SOZ.esnaf[k].gel, 'e_' + k, { guven: S.guven[k] }), .55); canlan(.35, t => this.kart = cik(t), () => this.asama = 'sec', 1); } },
  de(t, g = 0) { const s = this.soz = { t, a: 0 }; canlan(.3, u => s.a = u, null, g); },
  guven(n) { S.guven[this.k] = kisit(S.guven[this.k] + n, 0, 100); },
  kartlar() { const y = this.P1 + 34; return [{ x: 281, y }, { x: 799, y }]; },
  hangi(p) { if (p.y < this.P1 + 10) return -1; return p.x < W / 2 ? 0 : 1; },
  bas(p) {
    const i = this.hangi(p); if (i < 0) { if (this.asama === 'son' && this.bit) this.bit(); return; } this.bas_ = i; Ses.dokun();
    if (this.asama === 'sec' && i === 1) { this.asama = 'israr'; const g = S.guven[this.k]; this.sabir = (AYAR.carsi.sabirTaban + AYAR.carsi.sabirCarpan * g) * (.62 + .38 * this.kese0) * rs(.88, 1.14) * MM.basamak[this.h.kd].sabir * (kilik('gozluk') ? 1.15 : 1) * (this.h.kt.tamir >= 9 ? 1.12 : 1); this.gt = 0; this.say = 0; this.sonraki = 0; this.soz = null; canlan(.18, t => this.kolA = cik(t)); }
  },
  birak(p, iptal) {
    const i = this.bas_; this.bas_ = null; if (this.asama === 'israr') return this.israrBit(false); if (iptal || i === null || this.hangi(p) !== i) return;
    if (this.asama === 'sec' && i === 0) this.rica(); else if (this.asama === 'kapali') i === 0 ? this.cal() : this.selam(); else if (this.asama === 'son' && this.bit) this.bit();
  },
  paraDus(n) { // eldeki para kavanoza
    this.top_ += n;
    this.dolu = false; const y0 = this.P1 - 402, y1 = this.P1 - 336, q = this.coin = { y: y0 }; this.dip = 1; canlan(.11, t => q.y = ara(y0, y1, t * t), () => { this.coin = null; this.dolu = true; this.ziplama = 1; Ses.para(2, 1); S.para += n; Ust.zip = 1; puan('+' + n, 546 + rs(-50, 50), this.P1 - 420, { z: 50, vy: -190 }); sicra(546, y1, '#f9dd7d', 3, 240); });
  },
  rica() {
    this.asama = 'ver'; const g = S.guven[this.k], C = AYAR.carsi; let para = Math.max(5, Math.round((C.ricaTaban + C.ricaCarpan * g + rs(-6, 6)) * (C.keseTaban + (1 - C.keseTaban) * this.kese0) / 5) * 5); S.kese[this.k] = Math.max(0, S.kese[this.k] - C.keseRica); S.bugun.rica = (S.bugun.rica || 0) + 1; this.yuz = g > 35 ? 'mutlu' : ''; this.de(cek('r_' + this.k, SOZ.esnaf[this.k].rica)); canlan(.3, t => this.kolA = cik(t)); const n = para > 40 ? 4 : para > 25 ? 3 : 2, pay = Math.floor(para / n / 5) * 5; for (let i = 0; i < n; i++) bekle(.5 + i * .34, () => this.paraDus(i === n - 1 ? para - pay * (n - 1) : pay));
    bekle(.45, () => Metre.it(MM.rica)); let sure = .7 + n * .34; const ek = g < 40 ? 0 : Math.max(g >= C.gonulden ? C.gonuldenEk : 0, 0) + MM.basamak[this.h.kd].ek + (this.h.kt.tamir >= 2 ? 5 : 0) + (this.h.kt.tamir >= 5 ? 10 : 0) + (this.h.kt.tamir >= 8 ? 10 : 0) + (this.h.kt.fakir >= 10 ? 10 : 0) + (halkaDurak() >= 6 ? 10 : 0) + (kilik('gul') ? 5 : 0), ek_ = ek + (keyifli() === this.k ? C.keyif : 0); if (ek_) { bekle(sure + .5, () => { this.de(SOZ.gonulden); Ses.sevinc(); }); bekle(sure + 1, () => this.paraDus(ek_)); sure += 1.2; } this.guven(C.ricaGuven + ((gunHal() || {}).guven || 0)); bekle(sure + .1, () => { canlan(.25, t => this.kolA = 1 - t); this.sonra(1.9); });
  },
  israrBit(indi) {
    if (this.asama !== 'israr') return; const C = AYAR.carsi, f = Math.min(1, this.gt / this.sabir); this.asama = 'ver'; S.kese[this.k] = Math.max(0, S.kese[this.k] - C.keseIsrar); S.bugun.israr = 1; if (!this.say) { this.say = 1; this.paraDus(C.israrPara); Metre.it(MM.israrVurus); } canlan(.2, t => this.kolA = 1 - t, null, .15);
    if (indi) { Basari.say('kepenk'); Metre.it(MM.kepenk); this.guven(-C.kepenkGuven); S.kapali[this.k] = C.kepenkGun + 1; Ses.kepenk(); this.yuz = 'kizgin'; const k0 = this.kep; canlan(.26, t => this.kep = ara(k0, 1, t * t), () => { this.sars = 1; this.tabelaT = T; for (let i = 0; i < 14; i++) toz.push({ x: rs(80, 1000), y: this.P1 - 40, vx: rs(-160, 160), vy: rs(-160, -40), g: 100, t: 0, o: .7, s: rs(5, 12), c: '#e6d6c4' }); }); bekle(.6, () => { this.goz = 1; this.de(cek('kepenk', SOZ.kepenkInince)); }); this.sonra(3); }
    else { this.guven(-(C.israrGuven + C.israrGuvenEk * f)); this.yuz = f > .45 ? 'ters' : ''; const k0 = this.kep; canlan(.5, t => this.kep = ara(k0, 0, yay(t)), null, .2); if (S.guven[this.k] < C.kapaliEsik) S.kapali[this.k] = Math.max(S.kapali[this.k], 2); this.de(cek('i_' + this.k, SOZ.esnaf[this.k].israr), .1); this.sonra(2.2); }
  },
  cal() { this.asama = 'ver'; Ses.kapi(); this.sars = .4; const g = S.guven[this.k], C = AYAR.carsi, acar = Math.random() < g / 100 * C.calSans; bekle(.8, () => { this.goz = 1; Ses.tikir(1); }); bekle(1.3, () => { this.de(cek(acar ? 'kgel' : 'kyok', acar ? SOZ.kapali.gel : SOZ.kapali.yok)); }); if (acar) bekle(2.4, () => { S.kapali[this.k] = 0; this.kapaliydi = false; this.goz = 0; Ses.kepenkAc(); canlan(.6, t => this.kep = 1 - yum(t), () => { this.asama = 'sec'; }); }); else { this.guven(-C.calGuven); this.sonra(3.6); } },
  selam() { this.asama = 'ver'; S.bugun.selam = 1; this.guven(AYAR.carsi.selamGuven); bekle(.7, () => Metre.it(MM.selam)); S.kapali[this.k] = 1; bekle(.3, () => { this.goz = 1; Ses.tikir(1); }); bekle(.7, () => { this.de(cek('kselam', SOZ.kapali.selam)); Ses.sevinc(); }); this.sonra(3); },
  sonra(sn) { bekle(.5, () => { this.asama = 'son'; let y = false; this.bit = () => { if (y) return; y = true; S.gezdi.push(this.k); (S.ugra = S.ugra || {})[this.k] = S.gun; (S.verdi = S.verdi || {})[this.k] = this.top_; S.esnaf = null; Kayit.yaz(); if (S.gezdi.length >= hak() || S.gezdi.length >= Sokak.liste().length) Dukkan.ugra() ? (Dukkan.son = 1, git(Dukkan)) : carsiBitti(); else git(Sokak); }; bekle(sn - .5, this.bit); }); },
  yuru(dt) {
    this.sars *= Math.pow(.004, dt); this.ziplama *= Math.pow(.002, dt); this.dip = (this.dip || 0) * Math.pow(.0008, dt); this.kirp -= dt; if (Math.random() < dt * .35) this.kirp = .13;
    if (this.asama === 'israr') { const C = AYAR.carsi; this.gt += dt; const f = this.gt / this.sabir; if (this.gt > this.sonraki + .16) { this.sonraki += C.israrAra; this.say++; this.paraDus(C.israrPara); Metre.it(MM.israrVurus); Ses.tikir(Math.min(1, f)); } this.kep = .045 + .19 * f * f; this.yuz = f > .72 ? 'kizgin' : f > .34 ? 'ters' : ''; if (f > .72) { this.sars = Math.max(this.sars, .22); if (Math.random() < dt * 7) { Ses.puf(); for (const k of [-1, 1]) toz.push({ x: 546 + k * 130, y: this.P1 - 830, vx: k * rs(120, 220), vy: rs(-120, -40), g: -60, t: 0, o: .5, s: rs(10, 18), c: '#fff' }); } } if (f >= 1) this.israrBit(true); }
  },
  ciz() {
    const { P1, h, k, band } = this, dy = P1 - 1712, sx = this.sars ? Math.sin(T * 70) * this.sars * 14 : 0; c.save(); c.translate(sx, 0); sp('dukkan_' + k, 0, P1);
    const ko = komsuHal(h); (ko === 'perde' ? [[0, 'perde'], [1, 'perde'], [2, 'perde'], [3, 'perde']] : ko === 'acik' ? [[0, 'acik'], [1, 'acik'], [3, 'acik']] : [[1, 'bakar']]).forEach(([i, n]) => komsuCiz(i, n, dy));
    if (this.kep < 1) { const y = this.yuz || (this.kirp > 0 ? 'kirp' : ''), ko2 = this.soz && this.soz.a > .5 && this.asama !== 'son' ? Math.abs(Math.sin(T * 7)) * 4 : 0; sp(k + (y ? '_' + y : ''), 540, P1 + Math.sin(T * 1.8) * 2.5 - ko2); }
    if (this.kep > 0) { const alt = ara(664, 1712, this.kep) + dy; c.save(); c.beginPath(); c.rect(-20, 668 + dy, W + 40, 1100); c.clip(); sp('kepenk', 0, alt); c.restore(); if (this.kep >= 1) { sp('tabela', 540, P1 + 90, { r: this.tabelaT ? Math.sin((T - this.tabelaT) * 9) * .06 * Math.exp(-(T - this.tabelaT) * 1.6) : 0 }); if (this.goz) sp((T % 2.6) < .14 ? 'aralik_kirp' : 'aralik', 540, P1 - 6); } }
    if (this.kolA > 0) { const a = this.kolA; sp(this.dolu ? k + '_kol' : k + '_kol_bos', 566 + (1 - a) * 470, P1 + (1 - a) * 380 + (this.dip || 0) * 26); }
    sp(k + '_on', 0, P1); const jy = P1 - 24 - this.ziplama * 9, z = kol(h.z), p = S.para, sev = p <= 0 ? 0 : p < 60 ? 1 : p < 150 ? 2 : p < 280 ? 3 : 4; if (this.coin) sp('para_orta', 552, this.coin.y, { s: .9 }); sp('el_arka' + z, 546, jy); sp('kavanoz' + sev, 546, jy); sp('el_on' + z, 546, jy); c.restore();
    c.save(); c.beginPath(); c.rect(0, P1, W, H); c.clip(); kagit(P1, H - P1); c.restore(); sp('cetvel', 0, P1 + 4); Ust.ciz(1, false, true);
    // kaçıncı dükkân
    for (let i = 0, n = Math.min(hak(), Sokak.liste().length), j = S.gezdi.length; i < n; i++) { const x = Ust.PX + (i - (n - 1) / 2) * 34, y = Ust.y + 152; c.fillStyle = Kalem.INK; c.beginPath(); c.arc(x, y, i === j ? 11 : 8, 0, 7); c.fill(); c.fillStyle = i < j ? '#dca32e' : i === j ? '#e4472c' : '#fff7e3'; c.beginPath(); c.arc(x, y, i === j ? 8 : 5.5, 0, 7); c.fill(); }
    if (this.soz) konus(this.soz.t, 842, this.kep >= 1 ? P1 - 1010 : P1 - 952, this.kep >= 1 ? 640 : 690, this.kep >= 1 ? P1 - 880 : P1 - 806, { a: this.soz.a, en: this.kep >= 1 ? 480 : 340 });
    const kap = this.kapaliydi && this.asama !== 'sec', soluk = this.asama === 'sec' || this.asama === 'kapali' || this.asama === 'gel' ? 1 : .5; this.kartlar().forEach(({ x, y }, i) => {
      const bz = this.bas_ === i, israr = this.asama === 'israr' && i === 1, hh = this.ch, a = this.kart, al = israr ? 1 : soluk, s = bz ? .96 : 1; if (a <= 0) return; c.save(); c.translate(0, (1 - a) * 500); c.globalAlpha = al; kartCiz(kap ? ['k_saf', 'k_mor'][i] : ['k_tur', 'k_zin'][i], x, y, hh, { s }); c.translate(x, y + hh / 2); c.scale(s, s); const k_ = hh / 486; sp(kap ? ['i_cal', 'i_selam'][i] : ['i_acik', 'i_kapali'][i], 0, -hh * .18, { s: kisit(k_ * 1.02, .66, 1) }); const f1 = { c: '#fff8e2' }, y0 = hh * .5; const b = kap ? ["Knock", "Leave a greeting"][i] : ["Ask kindly", "Push"][i], z1 = kap ? ["They may open", "Leave it for tomorrow"][i] : [this.ricaS, this.israrS][i], z2 = kap ? '' : i ? "hold" : '';
      const tz = Math.round(ara(46, 54, kisit((k_ - .6) / .4, 0, 1))), az_ = Math.round(ara(30, 33, kisit((k_ - .6) / .4, 0, 1))); yaz(b, 0, y0 - hh * (z2 ? .30 : .27), tz, f1); yaz(z1, 0, y0 - hh * (z2 ? .195 : .16), az_, { ...f1, f: 'govde', en: 408 }); if (z2) yaz(z2, 0, y0 - hh * .10, az_, { c: '#ffe9a0' }); c.restore();
    });
  },
};

// ================= GECE KASASI =================
const PRES = { kazan: 'kazan', fakir: 'koli', tamir: 'takim' }, PAD = { kazan: "The pot", fakir: "The poor", tamir: "Repairs", cep: "My pocket" };
const Gece = {
  yer() { this.band = Ust.yer(); this.ch = kisit((H - this.band - sB) * .166, 256, 400); this.P1 = Math.min(H - sB * .8 - this.ch * 2 - 92, this.band + 1236); },
  kutu(i) { return { x: i % 2 ? 803 : 277, y: this.P1 + 34 + (i >> 1) * (this.ch + 24) }; },
  basla() { Basari.en('kasa', S.para); Reklam.geceBasla();
    S.vakit = 2; this.yer(); Ses.sahne('gece'); this.h = hal(); if (!S.gunPay) { S.gunPay = { kazan: 0, fakir: 0, tamir: 0, cep: 0 }; Kayit.yaz(); } this.tasi = null; this.karanlik = 0; this.kedi = 0; this.ruh = 0; this.zipla = [0, 0, 0, 0]; this.kirp = 0; this.kkirp = 0; this.bitti = false; this.damT = 0; this.damla = [];
    const dag = S.para - PAY.reduce((a, p) => a + S.gunPay[p], 0); let n = Math.max(0, Math.round(dag)); /* küsuru son desteye eklenir, toplam hep kasadaki kadar olur */ this.p = []; const al = v => { this.p.push({ v }); n -= v; }; while (n >= 300) al(100); let y = 0; while (n >= 130 && y++ < 4) al(50); while (n >= 40 && this.p.length < 14) al(20); while (n >= 10 && this.p.length < 20) al(10); if (n > 0) { if (this.p.length) this.p[this.p.length - 1].v += n; else this.p.push({ v: n }); }
    const yer = []; this.p.sort((a, b) => b.v - a.v).forEach((p, i) => { let en = null; for (let k = 0; k < 40; k++) { const a = rs(0, 6.28), r = Math.sqrt(Math.random()), q = [560 + Math.cos(a) * r * 285, 1244 + Math.sin(a) * r * 58]; const d = Math.min(...yer.map(z => Math.hypot(z[0] - q[0], (z[1] - q[1]) * 1.9)), 999); if (!en || d > en[2]) en = [...q, d]; } yer.push(en); p.x = en[0]; p.y = en[1]; p.r = rs(-.16, .16); p.g = 0; canlan(.35, t => p.g = yay(t), () => i % 3 ? 0 : Ses.para(1, .5), .4 + i * .05); });
  },
  resim: p => p.v >= 100 ? 'p100' : p.v >= 50 ? 'p50' : p.v >= 20 ? 'p20' : 'p10',
  kalan() { return Math.max(0, S.para - PAY.reduce((a, p) => a + S.gunPay[p], 0)); },
  ust(p) { for (let i = 0; i < 4; i++) { const k = this.kutu(i); if (Math.abs(p.x - k.x) < 262 && p.y > k.y - 14 && p.y < k.y + this.ch + 14) return i; } return -1; },
  dugme: () => ({ x: 236, w: 400 }), harca() { const k = this.kutu(3); return { x: k.x + 152, y: k.y + 54 }; }, // cep kartının köşesi: cüzdanı açar
  bas(p) {
    if (this.bitti || Reklam.bas(p)) return; const hx = this.harca(); if (Math.abs(p.x - hx.x) < 112 && Math.abs(p.y - hx.y) < 60) { Ses.dokun(); Panel.ac('cuzdan'); return; } const gy = this.P1 - 1440, b = this.dugme(); let en = null, ed = 130; for (const q of this.p) { const d = Math.hypot(p.x - q.x, p.y - q.y - gy); if (d < ed) { ed = d; en = q; } } if ((!en || ed > 74) && Math.abs(p.x - b.x) < b.w / 2 + 10 && Math.abs(p.y - this.P1 + 62) < 56) { this.bd = true; Ses.dokun(); return; } if (en) { this.tasi = en; en.tx = p.x; en.ty = p.y; en.el = 0; canlan(.12, t => en.el = t); en.v >= 50 ? Ses.kagit() : Ses.para(1, .6); return; }
    const i = this.ust(p); if (i >= 0) this.geri_ = i; else if (Math.hypot(p.x - 906, p.y - this.P1 + 400) < 170) { Ses.miyav(); this.kkirp = .5; }
  },
  surukle(p) { const q = this.tasi; if (q) { q.tx = p.x; q.ty = p.y; } },
  birak(p, iptal) {
    if (Reklam.birak(p, iptal)) return; if (this.bd) { this.bd = false; const b = this.dugme(); if (!iptal && Math.abs(p.x - b.x) < b.w / 2 + 30 && Math.abs(p.y - this.P1 + 62) < 80) this.bitir(); return; }
    const gy = this.P1 - 1440, q = this.tasi; if (q) { this.tasi = null; const i = iptal ? -1 : this.ust({ x: p.x, y: p.y }); if (i >= 0) this.koy(q, i, p); else { const x = q.tx, y = q.ty - gy - 40; let hx = q.x, hy = q.y; if (!iptal && Math.hypot((p.x - 540) / 440, (p.y - gy - 1266) / 130) < 1) { hx = p.x; hy = kisit(p.y - gy, 1180, 1300); } canlan(.22, t => { q.x = ara(x, hx, cik(t)); q.y = ara(y, hy, cik(t)); q.el = 1 - t; }, () => Ses.para(1, .5)); } return; }
    if (this.geri_ >= 0) { const i = this.geri_; this.geri_ = -1; if (!iptal && this.ust(p) === i) this.al(i); }
  },
  koy(q, i, p) { const k = this.kutu(i), ad = PAY[i], x = p.x, y = p.y - 40, tx = k.x, ty = k.y + this.ch * .36; this.p.splice(this.p.indexOf(q), 1); const u = { sp: this.resim(q), x, y, vx: 0, vy: 0, t: 0, o: 9, s: 1.15, sol: 0 }; toz.push(u); canlan(.2, t => { u.x = ara(x, tx, t); u.y = ara(y, ty, t * t) - Math.sin(t * 3.14) * 40; u.s = ara(1.15, .5, t); }, () => { u.t = 99; S.gunPay[ad] += q.v; Metre.dur(MM.pay[ad] * q.v / S.para * 6); (this.son = this.son || {})[ad] = ((this.son || {})[ad] || []).concat(q.v); this.zipla[i] = 1; q.v >= 50 ? Ses.kagit() : 0; Ses.para(q.v >= 20 ? 3 : 2); puan('+' + tl(q.v), k.x + 150, k.y + this.ch * .4, { vy: -150 }); if (ad === 'cep') { this.kedi = 3.2; if (Math.random() < .3) bekle(.5, () => Ses.miyav()); } else { this.ruh = 1.2; if (ad === 'kazan') Ses.damla(.8); } Kayit.yaz(); }); },
  al(i) { // karta dokununca son konan geri gelir
    const ad = PAY[i], L = (this.son || {})[ad]; let v = L && L.length ? L.pop() : Math.min(20, S.gunPay[ad]); if (!v) { this.zipla[i] = .5; Ses.dokun(); return; } S.gunPay[ad] -= v; Metre.dur(-MM.pay[ad] * v / S.para * 6); const k = this.kutu(i), gy = this.P1 - 1440, q = { v, x: k.x, y: k.y + 100 - gy, r: rs(-.16, .16), g: 1 }, x0 = q.x, y0 = q.y, x1 = rs(380, 760), y1 = rs(1195, 1300); this.p.push(q); canlan(.3, t => { q.x = ara(x0, x1, yum(t)); q.y = ara(y0, y1, yum(t)) - Math.sin(t * 3.14) * 60; }, () => Ses.para(1, .7)); Kayit.yaz(); },
  bitir() { this.bitti = true; Ses.lamba(); const no = S.gun; canlan(.9, t => this.karanlik = yum(t), () => { if (S.gun === no) gunBitir(); }, .1); },
  yuru(dt) {
    this.kedi = Math.max(0, this.kedi - dt); this.ruh = Math.max(0, this.ruh - dt); this.kirp -= dt; this.kkirp -= dt; if (Math.random() < dt * .3) this.kirp = .13; if (Math.random() < dt * .22 && !this.kedi) this.kkirp = .22; for (let i = 0; i < 4; i++) this.zipla[i] *= Math.pow(.01, dt);
    if (this.h.dam && !this.bitti) { this.damT -= dt; if (this.damT <= 0) { this.damT = this.h.dam > 1 ? .75 : 1.25; this.damla.push({ x: 867, y: 400, v: 0, b: 768 }); if (this.h.dam > 1) this.damla.push({ x: 546, y: 340, v: 0, b: 575, kafa: 1 }); } for (const d of this.damla) { d.v += 1500 * dt; d.y += d.v * dt; if (d.y > d.b) { d.bit = 1; Ses.damla(d.kafa ? .4 : .8); sicra(d.x, d.b + this.P1 - 1440, '#a5dcf4', 3, 200); if (d.kafa) this.kirp = .25; } } this.damla = this.damla.filter(d => !d.bit); }
  },
  altyazi(ad) { // önce yolda açılan, sonra yarın olacak, para yoksa sıradaki durak
    const v = S.gunPay[ad], t0 = S.top[ad], y = yolL(ad, t0 + v), acilan = y.filter(q => t0 < q[0] && t0 + v >= q[0]).pop(), s = y.find(q => t0 + v < q[0]); if (acilan) return `${acilan[1]} unlocks!`;
    if (ad === 'kazan' && v > 0) { const F = AYAR.sofra, n = Math.floor(v / G.tabak); return v < F.esik ? `${F.esik} ₺ lays tomorrow's table` : n < F.enCok ? `${n} plates tomorrow, ${F.enCok} feeds all` : "a full table tomorrow"; } if (ad === 'fakir' && v > 0 && v < G.koli * 2) return v < G.koliYarim ? "a loaf and some milk" : v < G.koli ? "half a box" : "a full box"; if (ad === 'cep' && v > 0) return SOZ.cep[v < 60 ? 0 : v < 140 ? 1 : v < 260 ? 2 : 3];
    return s ? `${s[1]}: ${s[0] - t0 - v} ₺ to go` : "the end of the path is in sight";
  },
  ciz() {
    const { P1, h, band } = this, gy = P1 - 1440, z = kol(h.z); c.fillStyle = '#1a2558'; c.fillRect(0, 0, W, H); sp(`oda${h.dam}${z}`, 0, P1); sp('cam' + (h.m < 42 ? 0 : h.fakir >= G.koli ? 3 : 1), 0, P1); if (z) sp('perde' + z, 0, P1); odaCiz(P1);
    c.fillStyle = '#a5dcf4'; for (const d of this.damla) { c.beginPath(); c.moveTo(d.x, d.y + gy - 20); c.quadraticCurveTo(d.x + 14, d.y + gy + 6, d.x, d.y + gy + 12); c.quadraticCurveTo(d.x - 14, d.y + gy + 6, d.x, d.y + gy - 20); c.strokeStyle = Kalem.INK; c.lineWidth = 5; c.stroke(); c.fill(); }
    const nef = Math.sin(T * 1.5) * 3, yz = this.kirp > 0 ? '_kirp' : this.ruh > 0 ? '_mutlu' : ''; muritCiz('cayci', z, yz, 540, P1 + nef); const kd = 'kedi' + (h.z ? '_t' : ''); sp(kd + (this.kedi > 0 ? '_iri' : this.kkirp > 0 ? '_kirp' : ''), 906, P1, { sy: 1 + Math.sin(T * 2.1) * .004 }); c.save(); c.translate(906, P1); kediSus(1); c.restore(); sp('yumruk' + z, 540, P1 + nef); sp('sofra', 0, P1); if (this.kalan() > 0) sp('devrik', 0, P1);
    for (const q of this.p.slice().sort((a, b) => a.y - b.y)) if (q !== this.tasi && q.g > 0) sp(this.resim(q), q.x, q.y + gy - (1 - q.g) * 60 - (q.el || 0) * 30, { r: q.r, s: q.g });
    const sal = Math.sin(T * .9) * .025, isik = 1 - this.karanlik; c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(690, 470 + gy, 20, 690, 470 + gy, 330); g.addColorStop(0, `rgba(255,190,90,${(.2 + Math.sin(T * 11) * .012) * isik})`); g.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = g; c.fillRect(300, 100 + gy, 780, 760); c.restore(); sp(z > 1 ? 'avize' : 'kandil', 690, 262 + gy, { r: sal });
    kagit(P1, H - P1, 1); sp('cetvel', 0, P1 + 4); Ust.ciz(2, true, true); Reklam.ciz(); const kal = this.kalan();
    const ust = this.tasi ? this.ust({ x: this.tasi.tx, y: this.tasi.ty }) : -1; PAY.forEach((ad, i) => { const k = this.kutu(i), hh = this.ch, a = this.zipla[i], u = ust === i; c.save(); kartCiz('g_' + ad, k.x, k.y, hh, { boy: 400, s: u ? 1.035 : 1 }); c.translate(k.x, k.y + hh / 2); if (u) c.scale(1.035, 1.035); const is = kisit((hh - 138) / 272, .46, 1); sp(PRES[ad] || 'cep' + z, ad === 'tamir' ? -12 : 0, -hh / 2 + hh - 138, { s: is, sx: 1 + a * .08, sy: 1 - a * .1 }); yolCiz(ad, -217, hh / 2 - 26, 436); yaz(PAD[ad], -217, hh / 2 - 82, 44, { a: 'left', c: '#fff8e2' }); { const bn = yolBol(ad).no; if (bn > 1) { const w = c.measureText(PAD[ad]).width; yaz(`Ch. ${bn}`, -217 + w + 14, hh / 2 - 82, 27, { a: 'left', c: '#ffe9a0', f: 'govde' }); } } yaz(this.altyazi(ad), -217, hh / 2 - 44, 30, { a: 'left', c: '#fff8e2', f: 'govde', en: 436 }); yaz(tl(S.gunPay[ad]), 219, hh / 2 - 80, 43, { a: 'right', c: '#fff1b8', f: 'sayi' }); c.restore(); });
    { const q = this.harca(); c.save(); c.translate(q.x, q.y); const s = S.cuzdan >= 60 ? 1 + Math.sin(T * 3) * .02 : 1; c.scale(s, s); Kalem.kitabe(c, 196, 76, { f: '#fbdc8c', sd: '#dcae3f', icr: '#b3712a', golge: 0 }); yaz("Spend", 0, -1, 31, { c: '#8a3b1c' }); yaz(tl(S.cuzdan), 0, 24, 22, { f: 'sayi', c: '#8a3b1c' }); c.restore(); }
    c.save(); c.translate(884, P1 - 62); Kalem.kitabe(c, 316, 84); yaz("Left " + tl(kal), 0, 15, 42, { f: 'sayi' }); c.restore(); const b = this.dugme(); c.save(); c.translate(b.x, P1 - 62); const nb = kal <= 0 ? 1 + Math.sin(T * 5) * .02 : 1; c.scale(this.bd ? .95 : nb, this.bd ? .95 : nb); Kalem.kitabe(c, b.w, 92, { f: '#e4472c', sd: '#ab2830', icr: '#f9dd7d' }); yaz("Put out the lamp", 0, 13, 38, { c: '#fff8e2' }); c.restore();
    const q = this.tasi; if (q) { c.save(); c.globalAlpha = .28; c.fillStyle = '#0b1238'; c.beginPath(); c.ellipse(q.tx, q.ty + 24, 62, 20, 0, 0, 7); c.fill(); c.restore(); sp(this.resim(q), q.tx, q.ty - 40 * q.el, { s: 1 + .18 * q.el, r: Math.sin(T * 5) * .04 }); } else if (S.gun === 1 && this.p.length && kal === S.para) { const p = this.p[0], f = (T * .55) % 1.3, k = this.kutu(0); if (f < 1) { const u = yum(f); c.globalAlpha = Math.sin(f * 3.14); Kalem.halka(c, ara(p.x, k.x, u), ara(p.y + gy, k.y + 130, u), 66, T); c.globalAlpha = 1; } }
    if (this.karanlik > 0) { const a = this.karanlik, g = c.createRadialGradient(690, 470 + gy, 0, 690, 470 + gy, ara(1900, 60, a)); g.addColorStop(0, `rgba(10,8,40,${a * .9})`); g.addColorStop(1, `rgba(10,8,40,${Math.min(1, a * 1.6)})`); c.fillStyle = g; c.fillRect(0, 0, W, H); for (const x of [-38, 38]) { c.globalAlpha = a; c.fillStyle = '#ffe06a'; c.beginPath(); c.ellipse(906 + x, P1 - 476, 19, 17, 0, 0, 7); c.fill(); c.fillStyle = '#1a1030'; c.beginPath(); c.ellipse(906 + x, P1 - 475, 6, 14, 0, 0, 7); c.fill(); c.globalAlpha = 1; } }
  },
};
// ---- dil değişince kayıttaki haberler yeni dilde yeniden yazılır. n: haberin resmi, t: eski yazı (sayısı ve türü ondan okunur) ----
const kepenkSoz = l => SOZ.haber.kepenk(l.map(k => AD[k]).join(', ').replace(/, ([^,]*)$/, " and $1"));
const baskinSoz = () => "The Inspector is collecting ledgers. He'll call on you today, your pocket has caught his eye.";
const yolSoz = k => { const q = yolL(k, S.top[k])[hal().kt[k] - 1]; return `${q[1]} is here. ${q[2]}.`; };
function haberSoz(n, t) {
  const H_ = SOZ.haber, [a, b] = n.split(':'), s = +(t.match(/\d+/) || [0])[0], lira = t.includes('₺');
  if (a === 'hava') return (GUN_HAL.find(q => q.id === b) || { t }).t; if (a === 'gun') return gunSoz(b, 'haber'); if (a === 'yol') return yolSoz(b); if (a === 'mal') return b === 'altin' ? H_.altin : H_.mal(malBul(b).ad);
  if (a === 'yeni') return b === 'eskici' ? H_.eskici : b === 'mufettis' && S.baskin === S.gun ? baskinSoz() : H_.yeni[b] || t;
  if (a === 'halka') return lira ? H_.halkaPara(s) : s ? H_.halka(s) : H_.halkaKur; if (a === 'kazan') return lira ? H_.sofraPara(s) : H_.tabak(s); if (a === 'koli') return /ayakkab|shoe/i.test(t) ? H_.ayakkabi : H_.koli;
  if (a === 'mm') return SOZ.mm.haber[basamakNo(S.mm)]; if (a === 'kapali') return kepenkSoz(Object.keys(S.kapali).filter(k => S.kapali[k] > 0)); if (a === 'tavus' || a.startsWith('cep')) return H_['z' + hal().z] || t;
  return { yildiz: H_.yildiz, takim: H_.damOldu, delik: H_.damKotu, ev: H_.boya, cesme: H_.cesme, perde: H_.perde, acik: H_.pencere, bos: H_.bos }[a] || t;
}
// ---- gece biter: paylar yerine gider, ertesi gün hazırlanır ----
function gunBitir() {
  const e = hal(), p = S.gunPay, mmG = mmGece(), hb = S.bugun.halka || 0, hd = halkaDurak(), oldu = S.dilek && DILEK.find(d => d.id === S.dilek)?.k(S.bugun, p), g0 = S.gun; for (const k of PAY) S.top[k] += p[k]; S.cuzdan += p.cep; S.sakli = (S.sakli || 0) + p.cep; S.para = Math.max(0, S.para - PAY.reduce((a, k) => a + p[k], 0)); const kapaliOnce = { ...S.kapali }, yeniMal = S.bugun.mal; S.kazanDun = p.kazan + (S.yemekEk || 0); S.yemekEk = 0; S.fakirDun = p.fakir; const son = S.gun === AYAR.gunSayisi, kt = hal().kt;
  const z = hal().z; for (const k in S.guven) { let d = 0; if (p.kazan >= G.tok) d += G.tokGuven; if (p.fakir >= G.koliYarim) d += G.koliGuven; d -= G.gosterisGuven * Math.min(2, z); if (kt.kazan >= 3) d += 5; if (kt.fakir >= 6) d += 4; if (kt.kazan >= 10) d += 2; if (kt.fakir >= 9) d += 2; if (kilik('atki')) d += 1; if (hd >= 2) d += 3; if (S.guven[k] > 66) d -= 3; if (S.guven[k] > 84) d -= 2; S.guven[k] = kisit(S.guven[k] + d, 5, 100); S.kese[k] = Math.min(100, S.kese[k] + AYAR.carsi.keseGun); if (S.kapali[k] > 0) S.kapali[k] = kt.fakir >= 3 ? 0 : S.kapali[k] - 1; }
  S.mm = mmIt(S.mm, mmG + (kt.fakir >= 8 ? .8 : 0)); S.gunPay = null; S.gelen = null; S.sira = null; S.adim = 0; S.vakit = 0; S.sofra = null; S.olay = null; S.esnaf = null; S.gezdi = []; S.bugun = {}; S.aksam = null; const hp = hd >= 8 ? 165 : hd >= 5 ? 85 : hd >= 4 ? 45 : hd >= 1 ? 15 : 0, sp_1 = (kt.kazan >= 2 ? 25 : 0) + (kt.kazan >= 5 ? 25 : 0) + (kt.kazan >= 7 ? 35 : 0) + (kt.kazan >= 12 ? 60 : 0); S.para += hp + sp_1; if (oldu) { S.yildiz++; S.para += AYAR.dilek.para; } S.para += 5 * yolYildiz(kt) + kilikSabah(); if (takiliOcak('radyo')) S.para += 10; if (!son) S.gun++; const hv = son ? null : havaSec(), y = hal(), H_ = SOZ.haber, L = [], b0 = basamakNo(S.mmGun); S.mmGun = S.mm; if (!son) for (const [K, q] of [['misafirler', AYAR.misafirler], ['esnaflar', AYAR.esnaflar]]) for (const k in q) if (q[k].gunden === S.gun && H_.yeni[k]) L.push(['yeni:' + k, H_.yeni[k]]); if (!son && S.gun === AYAR.halka.gunden) L.push(['halka', H_.halkaKur]); if (!son && ozel()) L.unshift(['gun:' + ozel(), gunSoz(ozel(), 'haber')]); if (hv) L.unshift(['hava:' + hv.id, hv.t]); if (!son && S.gun === AYAR.dukkan.gunden) L.push(['yeni:eskici', H_.eskici]); if (yeniMal === 'altin') L.push(['mal:altin', H_.altin]); else if (yeniMal) L.push(['mal:' + yeniMal, H_.mal(malBul(yeniMal).ad)]); if (oldu) L.push(['yildiz', H_.yildiz]); if (y.kd !== b0) L.push(['mm', SOZ.mm.haber[y.kd]]);
  if (!son && baskinKur()) L.unshift(['yeni:mufettis', baskinSoz()]);
  for (const k of PAY) if (y.kt[k] > e.kt[k] && y.kt[k] > 3) L.unshift(['yol:' + k, yolSoz(k)]);
  if (y.z > e.z) L.push([y.z >= 3 ? 'tavus' : 'cep' + kol(y.z), H_['z' + y.z]]); if (e.dam && !y.dam) L.push(['takim', H_.damOldu]); else if (y.dam > e.dam) L.push(['delik', H_.damKotu]); if (y.boya && !e.boya) L.push(['ev', H_.boya]); if (y.cesme && !e.cesme) L.push(['cesme', H_.cesme]);
  const kp = Object.keys(S.kapali).filter(k => S.kapali[k] > 0); if (kp.length) L.push(['kapali', kepenkSoz(kp)]); if (y.fakir >= G.koli && e.fakir < G.koli) L.push(['koli', H_.ayakkabi]); else if (p.fakir >= G.koliYarim) L.push(['koli', H_.koli]); const a = komsuHal(e), b = komsuHal(y); if (a !== b && b === 'perde') L.push(['perde', H_.perde]); if (a !== b && b === 'acik') L.push(['acik', H_.pencere]);
  if (hb > 0) L.push(['halka', H_.halka(S.halka)]); if (p.kazan >= G.tabak) L.push(['kazan', H_.tabak(Math.min(AYAR.sofra.enCok, Math.floor(p.kazan / G.tabak)))]); else L.push(['bos', H_.bos]); if (kt.kazan >= 2) L.push(['kazan', H_.sofraPara(sp_1)]); if (hd >= 1) L.push(['halka', H_.halkaPara(hp)]); S.haber = L.slice(0, 3); S.haberDil = DIL; dilekSec(); if (son) { S.bitti = 1; Kayit.yaz(); git(Son); } else { S.sayfa = 1; Kayit.yaz(); git(Sayfa); }
}
// küçük haber resmi
function haberResmi(n, x, y) { if (n.startsWith('yol:')) { const g = n.slice(4); c.save(); c.translate(x, y); cember(0, 0, 82, { kazan: '#8fd0cc', fakir: '#f7b3bd', tamir: '#f6bd42', cep: '#a9cf6a' }[g], 5); c.beginPath(); c.arc(0, 0, 82, 0, 7); c.clip(); sp(PRES[g] || 'cep' + kol(hal().z), 0, 66, { s: .5 }); c.restore(); return; } if (n.startsWith('gun:')) { const g = n.slice(4); c.save(); c.translate(x, y); cember(0, 0, 82, { kandil: '#2b2f7e', pazar: '#f9a88c', asure: '#8fc4d6', firtina: '#4a5cb0', dugun: '#fbdc8c' }[g], 5); if (g === 'kandil') kandilKap(0, -10, 1.15); else if (g === 'pazar') yaz('½', 0, 30, 92, { f: 'sayi', c: '#e4472c' }); else if (g === 'asure') { c.translate(0, 4); mlzCiz('nar', 56); } else if (g === 'firtina') { Kalem.ciz(c, '14,-60* -30,8* -2,8* -14,60* 34,-14* 6,-14*', { f: '#ffd34d', sd: '#d9961c', golge: 0 }); } else kalp(0, 4, 54, 1); c.restore(); return; } if (n.startsWith('hava:')) { c.save(); c.translate(x, y); cember(0, 0, 82, { sicak: '#8fc4d6', ayaz: '#6f9ad8', yagmur: '#4a5cb0', kalabalik: '#a9dcd6', neseli: '#fbdc8c' }[n.slice(5)] || '#fbdc8c', 5); c.beginPath(); c.arc(0, 0, 82, 0, 7); c.clip(); halResmi(n.slice(5)); c.restore(); return; } if (n.startsWith('mal:')) return malCiz(n.slice(4), x, y, 82); if (n.startsWith('yeni:')) return portre(n.slice(5), x, y, 82); c.save(); c.translate(x, y); c.fillStyle = Kalem.INK; c.beginPath(); c.arc(0, 0, 86, 0, 7); c.fill(); c.fillStyle = { bos: '#d8cbb2', kapali: '#5b3d8c', perde: '#8fc4d6', acik: '#8fc4d6', delik: '#f6bd42', tavus: '#f6bd42', ev: '#f6bd42' }[n] || '#fbdc8c'; c.beginPath(); c.arc(0, 0, 82, 0, 7); c.fill(); c.save(); c.beginPath(); c.arc(0, 0, 82, 0, 7); c.clip(); if (n === 'mm') Metre.govde(0, 4, .72, S.mm); else if (n === 'yildiz') sp('yildiz', 0, 0, { s: 1.75 }); else if (n === 'halka') Zikir.bendirCiz.call({ zip: 0, dalga: [] }, 0, 0, 58); else if (n === 'kazan') sp('kazan', 0, 62, { s: .52 }); else if (n === 'bos') { c.globalAlpha = .45; sp('kazan', 0, 62, { s: .52 }); } else if (n === 'koli') sp('koli', 0, 62, { s: .52 }); else if (n === 'takim') sp('takim', 0, 56, { s: .5 }); else if (n.startsWith('cep')) sp(n, 0, 64, { s: .56 }); else if (n === 'kapali') sp('i_kapali', -92, 8, { s: 1.05 }); else if (n === 'perde') sp('komsu_perde', -58, -72, { s: 1.6 }); else if (n === 'acik') sp('komsu_acik', -58, -72, { s: 1.6 }); else { const [ax, ay, s] = { delik: [470, -745, .55], tavus: [478, -850, .62], ev: [300, -560, .24], cesme: [742, -365, .62] }[n]; c.scale(s, s); if (n === 'ev') sp('ev_boya', -ax, -ay); else { if (n !== 'cesme') sp('avlu', -ax, -ay); sp(n === 'delik' ? 'delik2' : n, -ax, -ay); } } c.restore(); c.restore(); }
// ================= YENİ GÜN SAYFASI =================
const Sayfa = {
  yer() { Ust.yer(); this.alt = H - sB - 110; }, basla() { this.yer(); if (S.haberDil !== DIL) { S.haber = S.haber.map(([n, t]) => [n, haberSoz(n, t)]); S.haberDil = DIL; } if (!S.dilek) dilekSec(); this.kart = null; this.t = 0; this.b = 0; Ses.sahne('sayfa'); for (const [n] of S.haber) if (n.startsWith('yeni:') && AYAR.esnaflar[n.slice(5)]) yukle('e_' + n.slice(5)); }, yuru(dt) { const o = this.t; this.t += dt; if (o < 1.5 && this.t >= 1.5 && Haberci.sorulsun()) Haberci.sor(this); },
  ciz() {
    kagit(0, H); const y0 = Math.max(Ust.y + 150, H * .16), L = S.haber, alt = this.alt, dh = 196, dy = alt - 100 - dh; sp('bant_gun', 0, y0 - 60); Metre.ciz(0, 540, Math.max(Ust.y + 62, y0 - 172), 1.02); yaz(`Day ${S.gun}`, 540, y0 + 86, 92, { c: '#1b2f73' }); yaz("News from the street", 540, y0 + 142, 36, { f: 'govde', c: '#7a5a3a' });
    const ar = Math.min(226, (dy - 20 - y0 - 160) / Math.max(1, L.length)); L.forEach(([n, t], i) => { const a = kisit((this.t - .4 - i * .25) * 3, 0, 1); if (a <= 0) return; const y = y0 + 166 + ar / 2 + i * ar, k = Math.min(1, ar / 196); c.save(); c.globalAlpha = a; c.translate((1 - cik(a)) * 60, 0); c.save(); c.translate(160, y); c.scale(k, k); haberResmi(n, 0, 0); c.restore(); const q = satirla(t, 40, 730, 'govde'); q.s.forEach((s, j) => yaz(s, 286, y + 14 + (j - (q.s.length - 1) / 2) * 50, 40, { a: 'left', f: 'govde' })); c.restore(); });
    const a = kisit((this.t - .7 - L.length * .25) * 3, 0, 1), d = DILEK.find(q => q.id === S.dilek); if (a > 0) {
      c.save(); c.globalAlpha = a; if (d) { c.save(); c.translate(540, dy + dh / 2); Kalem.kitabe(c, 980, dh, { f: '#fbdc8c', sd: '#dcae3f', icr: '#b3712a' }); sp('yildiz', -400, 4, { s: 1.35, r: Math.sin(T * 1.2) * .12 }); yaz("Today's wish", -316, -34, 34, { a: 'left', c: '#8a3b1c' }); const q = satirla(d.t, 38, 720, 'govde'); q.s.forEach((s, j) => yaz(s, -316, 18 + j * 44, 38, { a: 'left', f: 'govde' })); yaz(q.s.length > 1 ? '' : "Grant it for a star and 25 ₺. If not, nobody minds.", -316, 64, 29, { a: 'left', f: 'govde', c: '#7a5a3a' }); c.restore(); }
      dugmeCiz(680, alt, 480, "To the tea stove", 1, this.b === 2); dugmeCiz(236, alt, 330, "Ledger", 0, this.b === 1); c.restore(); } Ust.ses(); kartG.ciz(this);
  },
  bas(p) { if (kartG.bas(this) || this.t < .7) return; this.b = p.y > this.alt - 80 && p.x < 416 ? 1 : 2; Ses.dokun(); },
  birak(p, i) { if (kartG.birak(this)) return; const b = this.b; this.b = 0; if (i || !b) return; if (b === 1) { if (p.x < 440 && p.y > this.alt - 120) Defter.ac(this); return; } S.sayfa = 0; Kayit.yaz(); git(Cay); },
};
// ================= GİRİŞ VE SON =================
function vitrin(P, h, kisi) { // dergâh resmi: P resmin alt kenarı
  Cay.sahneCiz(h, P + 40, Ust.y); sp('agac', 0, P + 40); if (h.kazan >= G.tok) [96, 176, 372].forEach((x, i) => sp('guvercin', x, P - 760, { s: .56, sx: i % 2 ? -1 : 1 })); const n = Math.sin(T * 1.5) * 3; if (kisi) { muritCiz('gunduz', kol(h.z), '', 540, P + n); sp('gkedi' + (h.z ? 1 : 0), 852, P + 2); }
}
const Giris = {
  yer() { Ust.yer(); this.P = H - sB * .8 - 470; }, basla() { this.yer(); this.eski = Kayit.oku(); if (this.eski && this.eski.bitti) this.eski = null; Ses.sahne('sabah'); this.b = -1; if (!S) S = this.eski || yeniOyun(); },
  dugme() { const y = this.P + 170; return this.eski ? [[540, y, 640, `Continue: day ${this.eski.gun}, ${GUNLER[this.eski.vakit]}`, 1], [300, y + 146, 400, "Start over", 0], [776, y + 146, 360, "Ledger", 0]] : [[540, y + 40, 460, "Start", 1]]; },
  ciz() { const h = hal(); kagit(0, H); const ust = Ust.y + 272; c.save(); c.beginPath(); c.rect(0, ust, W, this.P - ust); c.clip(); vitrin(this.P, h, 1); c.restore(); sp('bant_gun', 0, ust); sp('cetvel', 0, this.P); yaz("Mürit", 540, Ust.y + 106, 116, { c: '#1b2f73' }); yaz("Dervish Lodge Sim", 540, Ust.y + 168, 54, { c: '#c8262b' }); yaz("tea, bazaar, circle, the night's till", 540, Ust.y + 214, 32, { f: 'govde', c: '#7a5a3a' }); this.dugme().forEach(([x, y, w, t, a], i) => dugmeCiz(x, y, w, t, a, this.b === i)); Ust.ses(); },
  bas(p) { this.b = this.dugme().findIndex(([x, y, w]) => Math.abs(p.x - x) < w / 2 + 20 && Math.abs(p.y - y) < 62); if (this.b >= 0) Ses.dokun(); },
  birak(p, i) { const b = this.b; this.b = -1; if (i || b < 0) return; const d = this.dugme()[b]; if (Math.abs(p.y - d[1]) > 90) return; if (this.eski && b === 0) { S = this.eski; devam(); } else if (this.eski && b === 2) { S = this.eski; Defter.ac(this); } else { S = yeniOyun(); Kayit.yaz(); Tanit.geri = null; git(Tanit); } },
};
function dugmeCiz(x, y, w, t, ana, bas) { c.save(); c.translate(x, y); const s = bas ? .95 : ana ? 1 + Math.sin(T * 3) * .012 : 1; c.scale(s, s); ana ? Kalem.kitabe(c, w, 116, { f: '#e4472c', sd: '#ab2830', icr: '#f9dd7d' }) : Kalem.kitabe(c, w, 100); yaz(t, 0, 15, 42, { c: ana ? '#fff8e2' : Kalem.INK, en: w - 62 }); c.restore(); }
const SAYI = ['', "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const devam = () => { Basari.bak(); git(S.bitti ? Son : S.sayfa ? Sayfa : S.vakit === 2 ? (S.aksam ? aksamSahne() : Gece) : S.vakit === 1 ? (ozel() === 'asure' && ozelVar() ? Asure : S.sofra && !S.sofra.bitti ? Sofra : S.olay ? olaySahne() : S.gezdi.length >= hak() ? (S.gun >= AYAR.halka.gunden ? (S.aksam = 'sec', aksamSahne()) : Gece) : Sokak) : Cay); };
const Son = {
  yer() { Ust.yer(); this.P = Math.min(H * .52, Ust.y + 1120); }, basla() { this.yer(); this.t = 0; Ses.sahne('sabah'); this.h = hal(); this.b = 0; if (!S.sonSoz || S.sonDil !== DIL) { S.sonDil = DIL; S.sonSoz = SOZ.son.filter(x => !x.e || x.e(this.h)).slice(0, 3).map(x => x.t); Kayit.yaz(); } }, yuru(dt) { this.t += dt; },
  ciz() { const h = this.h, P = this.P; kagit(0, H); const ust = Ust.y + 170; c.save(); c.beginPath(); c.rect(0, ust, W, P - ust); c.clip(); vitrin(P, h, 1); c.restore(); sp('bant_gun', 0, ust); sp('cetvel', 0, P); yaz(`${SAYI[S.gun] || S.gun} days have passed`, 40, Ust.y + (S.yildiz ? 62 : 92), 62, { a: 'left', c: '#1b2f73' }); Metre.ciz(0, 790);
    const y0 = P + 60, alt = H - sB - 110; PAY.forEach((k, i) => { const x = 146 + i * 263; sp(PRES[k] || 'cep' + kol(h.z), x, y0 + 116, { s: .44 }); yaz(tl(S.top[k]), x, y0 + 172, 38, { f: 'sayi' }); }); const a0 = y0 + 316, ar = Math.min(136, (alt - 90 - a0) / 2.6); yaz("What people are saying", 540, y0 + 246, 34, { f: 'govde', c: '#7a5a3a' }); S.sonSoz.forEach((t, i) => { const a = kisit((this.t - .6 - i * .5) * 3, 0, 1); if (!a) return; const q = satirla(t, 38, 900, 'govde'); c.save(); c.globalAlpha = a; q.s.forEach((s, j) => yaz(s, 540, a0 + i * ar + j * 46, 38, { f: 'govde' })); c.restore(); }); dugmeCiz(700, alt, 460, "Stay here", 1, this.b === 2); dugmeCiz(246, alt, 390, "Start over", 0, this.b === 1); if (S.yildiz) { sp('yildiz', 58, Ust.y + 98, { s: .5 }); yaz(`${S.yildiz} wishes came true`, 88, Ust.y + 108, 31, { a: 'left', f: 'govde', c: '#7a5a3a' }); } Ust.ses(); },
  bas(p) { this.b = p.y > H - sB - 190 ? (p.x < 456 ? 1 : 2) : 0; if (this.b) Ses.dokun(); }, birak(p, i) { const b = this.b; this.b = 0; if (!b || i || p.y < H - sB - 220) return; if (b === 1) { S = yeniOyun(); Kayit.yaz(); git(Cay); } else { S.bitti = 0; S.gun++; S.sayfa = 1; S.vakit = 0; delete S.sonSoz; Kayit.yaz(); git(Sayfa); } },
};
// ================= AÇILIŞ =================
async function baslat(sicak) {
  boyutla(); dinle(); Basari.oku(); if (ayarOku('-ses') === '0') Ses.sustur(true); if (ayarOku('-muzik') === '0') Ses.muzik(false); Titre.acik = ayarOku('-titre') !== '0'; Takim.oku(); Haberci.bagla();
  if (sicak && sicak.v === 1 && !Kayit.oku()) { S = sicak; Kayit.yaz(); S = null; }
  const cub = document.getElementById('cubuk'), bir = ['ortak', 'kagit', 'avlu', 'cay', 'kisi', 'kisi2', 'kisi3', 'kisi4', 'kisi5', 'isler', 'tezgah', 'gunduz', 'gok', 'sofra', 'sade']; let n = 0; const ilerle = () => { n++; if (cub) cub.style.width = n / (bir.length + 1) * 100 + '%'; };
  try { await Promise.all([Promise.all([document.fonts.load('40px "Laila Oyun"', 'ğşİ'), document.fonts.load('40px "Laila Oyun Ince"', 'ğşİ'), document.fonts.load('40px "Baloo Oyun"', '1₺')]).then(ilerle, ilerle), ...bir.map(a => yukle(a).then(ilerle))]); } catch (e) { document.getElementById('durum').textContent = "The pictures didn't load. Could you refresh and try again?"; return; }
  document.getElementById('acilis').hidden = true; git(Giris, true); requestAnimationFrame(t => { sonT = t; kare(t); });
  for (const a of ['carsi', 'kepenk', 'd_baharat', 'e_baharat', 'd_manav', 'e_manav', 'gece', 'kagit_g', 'd_terzi', 'e_terzi', 'd_saat', 'e_saat', 'oda10', 'd_berber', 'e_berber', 'd_kasap', 'e_kasap', 'oda00', 'oda11', 'oda01', 'oda12', 'oda02', 'oda20', 'oda21', 'oda22']) { await new Promise(r => setTimeout(r, 160)); try { await yukle(a); } catch (e) { setTimeout(() => yukle(a).catch(() => {}), 4000); } }
}
if (!window.__deneme) { const sicak = window.claude && window.claude.hot; if (sicak && sicak.snapshot) sicak.snapshot(() => S || {}); sicak && sicak.ready ? sicak.ready(d => baslat(d)) : baslat(sicak && sicak.data); }
