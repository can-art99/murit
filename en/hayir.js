// HAYIR İŞLERİ: zikirden sonra ayakkabılık, ikindi vakti lokma dökme.
const AY = { gun: 5, ara: 3, kisi: 9, sahte: 11, sure: 55, ceza: 2.5, bahsis: 5, mm: 2, halka: 3 }, LK = { gun: 5, sure: 50, enCok: 12, pis: [2.3, 1.5], altin: [2.7, 1.5], yan: 1.1, ilerle: 8, mm: .3 };
Object.assign(ISLER_GUN, { lokma: LK.gun });
const HAYIR_SOZ = {
  yanlis: ["That's not mine.", "Both my feet would fit in that.", "Could that be the cat's?", "Mine looked younger.", "It didn't even look at me.", "My foot doesn't know it."],
  tamam: ["Ah, that's it!", "My foot is celebrating.", "I knew it by the smell.", "God bless you.", "It's still warm.", "I was looking for that."],
  ek: ["You'll know it by the smell.", "One always goes missing.", "From last year's feast.", "It creaks a bit.", "Borrowed from next door.", "The left one's lucky."],
  cig: ["Still dough!", "Wait a little.", "That's not done."], yandi: ["It's coal!", "Burnt!", "Even the cat won't eat it."], tok: ["Enjoy it!", "Smells divine!", "Is there another plate?", "The syrup's a blessing too.", "Bless your hands."],
  aGir: ["The zikir is over and the doorway is full of shoes. Everyone found the left one, nobody the right.", "Find the matching shoe, tap it or drag it to its owner."], aHep: ["It's a muddle at the door again.", "They say three shoes look the same. Let's see."],
  aSon: ["Half of them went home barefoot. Collect slippers tomorrow.", "A few left in the neighbour's shoes, but laughing.", "Nobody went barefoot. They blessed you at the door."],
  lGir: ["It's lokma day, free sweet fritters for all. The oil is hot and there's a queue.", "Tap the oil to drop dough. Scoop it when golden. Too late and it burns."], lHep: ["The pan is hot, and the street has caught the smell.", "Scoop the golden ones, don't let them burn."],
  lSon: ["Long queue, few fritters. They said the smell was enough.", "Those who ate gave thanks, those who missed out had a sniff.", "The whole street has sticky fingers."],
};
// ================= AYAKKABI ÇİZİMİ: altı biçim, altı renk =================
const AK_R = [["Red", '#e4472c', '#ab2830'], ["Yellow", '#f3b92f', '#c98a1c'], ["Green", '#3f9a5a', '#276b3c'], ["Blue", '#3f74cf', '#264d96'], ["Purple", '#8a57b8', '#5f3885'], ["Black", '#4d4558', '#322b3b']];
const AK_T = ["shoes", "ankle boots", "slippers", "trainers", "curly slippers", "boots"];
function ayakkabi(k, x, y, s, r = 0, sx = 1) { // k: tür * 6 + renk. Burnu sağda, tabanı y = 44
  const t = k / 6 | 0, [, f, sd] = AK_R[k % 6]; c.save(); c.translate(x, y); c.rotate(r); c.scale(s * sx, s);
  kalip('ayk' + k, [-125, -150, 260, 215], 1.4, () => {
    const G = (p, a, b) => Kalem.ciz(c, p, { f: a, sd: b, golge: 0, w: 4 }), cz = (P, w, r_) => { c.strokeStyle = r_; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); P.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.stroke(); }, I = Kalem.INK;
    if (t === 0) { G('-98,26* 104,26* 106,44* -28,44* -34,36* -44,56* -98,56*', '#6b4a35', '#4b3224'); G('-98,30* -102,-24 -88,-56* -4,-52* 26,-20 74,-8 104,10 106,30*', f, sd); G('-78,-52* -8,-50* -14,-34 -70,-36', '#2b1d3a', '#2b1d3a'); for (const [a, b] of [[2, -36], [16, -24], [30, -15]]) cz([[a - 10, b + 14], [a + 12, b - 4]], 6, '#fff3d6'); cz([[62, -10], [58, 26]], 4, I); }
    else if (t === 1) { G('-96,28* 106,28* 106,50* -96,50*', '#5b4636', '#3d2e23'); G('-96,32* -98,-60 -92,-112* 4,-112* 8,-50 34,-20 84,-10 106,12 106,32*', f, sd); G('-98,-116* 8,-116* 8,-92* -98,-92*', '#f3e2c0', '#d1b98e'); for (const b of [-74, -54, -34]) cz([[-14, b], [14 + (b + 74) * .35, b + 5]], 6, '#fff3d6'); cz([[66, -10], [62, 30]], 4, I); }
    else if (t === 2) { G('-102,24* 100,20* 108,34 98,48* -98,48*', '#e8cfa0', '#c4a56f'); G('-12,24* 0,-24 34,-42 72,-26 94,22*', f, sd); G('24,-22 44,-28 60,-18 44,-8', '#fff3d6', '#fff3d6'); }
    else if (t === 3) { G('-102,22* 104,22* 112,40 100,52* -98,52*', '#fffaf0', '#d8cdb8'); G('-100,26* -104,-20 -92,-54* -70,-44 -34,-50* 6,-54* 30,-22 80,-10 106,14 106,26*', f, sd); G('66,26* 68,0 84,-4 104,12 106,26*', '#fffaf0', '#d8cdb8'); cz([[-56, 14], [-30, -26]], 9, '#fffaf0'); cz([[-32, 16], [-8, -24]], 9, '#fffaf0'); for (const [a, b] of [[8, -36], [24, -22]]) cz([[a - 10, b + 12], [a + 10, b - 4]], 6, '#fffaf0'); }
    else if (t === 4) { G('-96,30* 70,30* 78,42* -92,46*', '#c79a5e', '#94703f'); G('-96,34* -104,-14 -92,-38* -50,-22 0,-26 40,-14 72,-2 92,-30 88,-58 66,-58 74,-74 108,-66 114,-24 92,24 66,34*', f, sd); G('-84,-32 -48,-20 -4,-24 -30,-10 -66,-14', '#2b1d3a', '#2b1d3a'); c.fillStyle = I; c.beginPath(); c.arc(68, -64, 17, 0, 7); c.fill(); c.fillStyle = '#ffd34d'; c.beginPath(); c.arc(68, -64, 12.5, 0, 7); c.fill(); cz([[4, -6], [44, 8]], 5, '#ffd34d'); }
    else { G('-92,30* 108,30* 108,50* -92,50*', '#e8dcc4', '#bfae8c'); G('-92,34* -86,-60 -92,-136* 0,-136* 2,-60 20,-20 78,-10 108,12 108,34*', f, sd); G('-96,-140* 4,-140* 4,-118* -96,-118*', '#fff3d6', '#d1b98e'); cz([[-66, -100], [-64, -30]], 9, 'rgba(255,255,255,.5)'); }
  }); c.restore();
}
// ================= AYAKKABILIK =================
const ayakVar = () => S.gun >= AY.gun && S.halka >= 9 && S.gun - (S.ayakGun || 0) >= AY.ara && !ozel();
const Ayakkabi = {
  yer() { this.band = Ust.yer(); this.P1 = Math.round(Math.min(this.band + 850, this.band + (H - this.band - sB) * .47)); this.ks = kisit((this.P1 - this.band) / 850, .74, 1); this.alt = H - sB * .8 - 30; },
  basla() {
    const ilk = !S.ayakGun; S.vakit = 2; S.aksam = null; S.ayakGun = S.gun; Kayit.yaz(); this.yer(); Ust.para = S.para; Ses.sahne('gece'); this.h = hal(); this.t = AY.sure; this.asama = 'kart'; this.n = 0; this.soz = null; this.tut = null; this.ucan = [];
    const K = halkaKisi().filter(k => k !== 'ruya' && !AYAR.esnaflar[k] && HARITA[k] && RES[HARITA[k][0]]).sort(() => Math.random() - .5), renk = [0, 1, 2, 3, 4, 5]; const ist = [], al = new Set(); while (ist.length < AY.kisi) { const k = Math.random() * 36 | 0; if (!al.has(k)) { al.add(k); ist.push(k); } }
    this.sira = ist.map((k, i) => ({ id: K[i % K.length], k, yazi: i % 3 === 2 })); const hep = ist.slice(); let g = 0; while (hep.length < AY.kisi + AY.sahte && g++ < 400) { const o = sec(ist), k = Math.random() < .5 ? (o / 6 | 0) * 6 + sec(renk) : (Math.random() * 6 | 0) * 6 + o % 6; if (!al.has(k)) { al.add(k); hep.push(k); } }
    hep.sort(() => Math.random() - .5); const y0 = this.P1 + 190, y1 = this.alt - 90, sat = 5, sut = 4; this.y = hep.map((k, i) => ({ k, x: 150 + (i % sut) * 260 + rs(-52, 52), y: y0 + (y1 - y0) * ((i / sut | 0) + .5) / sat + rs(-34, 34), r: rs(-.7, .7), sx: Math.random() < .5 ? -1 : 1, sal: 0 }));
    this.yuva = [null, null, null]; kartG.ac(this, "Shoe trouble at the door", HAYIR_SOZ[ilk ? 'aGir' : 'aHep'], "Open the door", () => { this.asama = 'oyna'; for (let i = 0; i < 3; i++) this.gelsin(i, .12 * i); Ses.kapi(); });
  },
  gelsin(i, g = .1) { const o = this.sira.shift(); if (!o) { this.yuva[i] = null; if (this.yuva.every(q => !q)) this.bitir(); return; } const q = this.yuva[i] = { ...o, gir: 0, yuz: '' }; canlan(.35, t => q.gir = cik(t), null, g); },
  s() { return kisit((this.alt - this.P1) / 1100, .74, .98); },
  bul(p) { const s = this.s(); for (let i = this.y.length - 1; i >= 0; i--) { const q = this.y[i]; if (Math.abs(p.x - q.x) < 112 * s && Math.abs(p.y - q.y) < 84 * s) return q; } return null; },
  bas(p) { if (kartG.bas(this)) return; if (this.asama !== 'oyna') return; const q = this.bul(p); if (!q) return; this.y.splice(this.y.indexOf(q), 1); this.y.push(q); this.tut = { q, x0: p.x, y0: p.y, dx: q.x - p.x, dy: q.y - p.y }; Ses.tikir(.4); },
  surukle(p) { const t = this.tut; if (t) { t.q.x = p.x + t.dx; t.q.y = p.y + t.dy; } },
  birak(p, iptal) {
    if (kartG.birak(this)) return; const t = this.tut; this.tut = null; if (!t || this.asama !== 'oyna') return; const q = t.q; if (iptal) { q.x = kisit(q.x, 110, 970); q.y = kisit(q.y, this.P1 + 150, this.alt - 70); return; }
    if (Math.hypot(p.x - t.x0, p.y - t.y0) < 18) { const i = this.yuva.findIndex(o => o && !o.gitti && o.k === q.k); i >= 0 ? this.ver(i, q) : this.yanlis(-1, q); return; }
    if (q.y < this.P1 + 70) { let i = p.x < 390 ? 0 : p.x < 700 ? 1 : 2; const o = this.yuva[i]; if (o && !o.gitti) { if (o.k === q.k) { this.ver(i, q); return; } this.yanlis(i, q); } }
    q.x = kisit(q.x, 110, 970); q.y = kisit(q.y, this.P1 + 150, this.alt - 70);
  },
  yanlis(i, q) { q.sal = 1; this.t = Math.max(0, this.t - AY.ceza); Ses.burus(); Titre.yap('orta'); puan(`-${String(AY.ceza)} s`, q.x, Math.max(this.P1 + 120, q.y - 90), { z: 44, c: '#ab2830', o: .9 }); if (i >= 0) { const o = this.yuva[i]; o.yuz = 'ters'; bekle(1, () => { if (!o.gitti) o.yuz = ''; }); this.de(i, Hafiza.sec('ay_y', HAYIR_SOZ.yanlis)); } },
  ver(i, q) { const o = this.yuva[i], x = q.x, y = q.y; o.gitti = 1; this.n++; this.y.splice(this.y.indexOf(q), 1); this.ucan.push(q); canlan(.3, t => { q.x = ara(x, X3[i], yum(t)); q.y = ara(y, this.P1 - 170 * this.ks, yum(t)) - Math.sin(t * 3.14) * 90; q.r *= .9; }, () => { this.ucan.splice(this.ucan.indexOf(q), 1); o.yuz = 'mutlu'; Ses.sevinc(); Titre.yap('hafif'); paraEkle(AY.bahsis, X3[i], this.P1 - 200, 1); this.de(i, Hafiza.sec('ay_t', HAYIR_SOZ.tamam)); bekle(.75, () => canlan(.3, t => o.gir = 1 - cik(t), () => this.gelsin(i))); }); },
  de(i, t) { const s = this.soz = { i, t, a: 0 }; canlan(.2, u => s.a = u); bekle(1.1, () => { if (this.soz === s) this.soz = null; }); },
  yuru(dt) { for (const q of this.y) q.sal *= Math.pow(.02, dt); if (this.asama === 'oyna') { this.t -= dt; if (this.t <= 0) { this.t = 0; this.bitir(); } } },
  bitir() {
    if (this.asama !== 'oyna') return; this.asama = 'son'; if (this.tut) this.birak({ x: 0, y: 0 }, true); const o = this.n / AY.kisi, k = o >= 1 ? 2 : o >= .6 ? 1 : 0, ek = Math.round(AY.halka * o); this.yuva.forEach(q => { if (q && !q.gitti) q.yuz = 'ters'; }); S.halka = kisit(S.halka + ek, 3, HR.enCok); Kayit.yaz(); k ? Ses.sevinc() : Ses.burus(); bekle(.6, () => { Metre.it(AY.mm * (o - .25)); Kayit.yaz(); });
    bekle(1.1, () => kartG.ac(this, k === 2 ? "Everyone's sorted!" : `${this.n} of ${AY.kisi} sorted`, [HAYIR_SOZ.aSon[k], ek ? `Tips ${tl(this.n * AY.bahsis)}. ${ek} more people will come tomorrow.` : "Sweep the doorway and go to the till."], "To the till", () => git(Gece)));
  },
  ciz() {
    const { P1, h, band, ks } = this; Halka.arka(this, kol(h.z)); c.fillStyle = 'rgba(16,10,50,.2)'; c.fillRect(0, band, W, P1 - band); sp(kol(h.z) > 1 ? 'avize' : 'kandil', 690, 262 + P1 - 1440, { r: Math.sin(T * .9) * .025 });
    c.save(); c.beginPath(); c.rect(0, band, W, P1 - band + 4); c.clip(); this.yuva.forEach((o, i) => { if (!o || o.gir <= 0) return; const id = o.id === 'genc' && h.kt.fakir >= 1 ? 'genc2' : o.id; sp(id + (o.yuz ? '_' + o.yuz : ''), X3[i], P1 + 6 + (1 - o.gir) * 560 + Math.sin(T * 1.8 + i * 2) * 3, { s: ks }); }); c.restore();
    // eşik ve tahta zemin
    kalip('esik' + [P1, this.alt].map(Math.round), [0, P1 - 4, W, H - P1 + 4], 1, () => { c.fillStyle = '#e6c08a'; c.fillRect(0, P1, W, H - P1); const n = Math.ceil((H - P1) / 132); for (let i = 0; i < n; i++) { const y = P1 + 64 + i * 132; c.fillStyle = i % 2 ? '#dfb67d' : '#ecca98'; c.fillRect(0, y, W, 132); c.fillStyle = 'rgba(122,74,34,.55)'; c.fillRect(0, y - 3, W, 5); for (let j = 0; j < 3; j++) { const x = (j * 410 + i * 173) % 1080; c.fillRect(x, y, 5, 130); c.strokeStyle = 'rgba(150,96,48,.35)'; c.lineWidth = 4; c.beginPath(); c.ellipse(x + 180, y + 64, 90, 20, 0, 0, 7); c.stroke(); c.beginPath(); c.ellipse(x + 180, y + 64, 44, 9, 0, 0, 7); c.stroke(); } } c.fillStyle = Kalem.INK; c.fillRect(0, P1 - 4, W, 72); c.fillStyle = '#a5662a'; c.fillRect(0, P1 + 2, W, 58); c.fillStyle = '#c98645'; c.fillRect(0, P1 + 2, W, 14); });
    const s = this.s(); for (const q of this.y) { const el = this.tut && this.tut.q === q; c.fillStyle = 'rgba(60,30,20,.22)'; c.beginPath(); c.ellipse(q.x + 8, q.y + 44 * s + (el ? 34 : 6), 104 * s, 20 * s, q.r * .6, 0, 7); c.fill(); if (!el) ayakkabi(q.k, q.x, q.y, s, q.r + Math.sin(T * 40) * .12 * q.sal, q.sx); }
    Ust.ciz(2, true, true, "evening");
    if (this.asama !== 'kart') { this.yuva.forEach((o, i) => { if (!o || o.gir < .95 || o.gitti || (this.soz && this.soz.i === i)) return; const x = [206, 548, 880][i], y = P1 - 660 * ks; if (o.yazi) konus(`${AK_R[o.k % 6][0]} ${AK_T[o.k / 6 | 0]}. ${HAYIR_SOZ.ek[o.k % 6]}`, x, y, X3[i], P1 - 570 * ks, { en: 270, z: 33 }); else { c.save(); c.translate(x, y); Kalem.balon(c, 250, 176, X3[i] - x, 176 * .5 + 34); { const uz = [1, 5].includes(o.k / 6 | 0); ayakkabi(o.k, 0, uz ? 40 : 24, uz ? .72 : .82); } c.restore(); } }); suresi(150, P1 + 22, 780, this.t / AY.sure, this.t < 10 ? '#e4472c' : '#35b3a4'); }
    if (this.soz) konus(this.soz.t, [226, 548, 860][this.soz.i], P1 - 650 * ks, X3[this.soz.i], P1 - 570 * ks, { a: this.soz.a, en: 300 });
    if (this.asama === 'oyna') { c.save(); c.translate(540, this.alt - 6); kitabeK(300, 76, {}); yaz(`${this.n} / ${AY.kisi} people`, 0, 12, 36); c.restore(); }
    if (this.tut) ayakkabi(this.tut.q.k, this.tut.q.x, this.tut.q.y - 16, s * 1.12, this.tut.q.r * .5, this.tut.q.sx); for (const q of this.ucan) ayakkabi(q.k, q.x, q.y, s, q.r, q.sx); kartG.ciz(this);
  },
};
// ================= LOKMA DÖKME =================
const LK_R = [[0, 255, 240, 206], [.7, 250, 214, 138], [1, 244, 176, 58], [1.7, 224, 138, 40], [2.1, 142, 76, 34], [2.8, 58, 38, 40]];
const lkRenk = (u, l = 0) => { let i = 0; while (i < LK_R.length - 2 && u > LK_R[i + 1][0]) i++; const a = LK_R[i], b = LK_R[i + 1], t = kisit((u - a[0]) / (b[0] - a[0]), 0, 1), f = j => Math.round(l > 0 ? ara(a[j], b[j], t) + (255 - ara(a[j], b[j], t)) * l : ara(a[j], b[j], t) * (1 + l)); return `rgb(${f(1)},${f(2)},${f(3)})`; };
function lokma(x, y, r, u = 1.2) { c.fillStyle = Kalem.INK; c.beginPath(); c.arc(x, y, r + 4, 0, 7); c.fill(); c.fillStyle = lkRenk(u, -.22); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = lkRenk(u); c.beginPath(); c.arc(x - r * .1, y - r * .12, r * .84, 0, 7); c.fill(); c.fillStyle = lkRenk(u, .55); c.beginPath(); c.ellipse(x - r * .34, y - r * .42, r * .28, r * .17, -.6, 0, 7); c.fill(); }
const lkTabak = (x, y, s, n) => { sp('tabak', x, y, { s }); const P = [[-56, -14], [-18, -8], [22, -8], [58, -14], [-36, -44], [2, -40], [40, -44]]; for (let i = 0; i < Math.min(n, 7); i++) lokma(x + P[i][0] * s, y + P[i][1] * s - 8 * s, 23 * s); };
const Lokma = {
  yer() { Cay.yer.call(this); const u = this.YT + 150, a = H - sB * .8 - 40; this.ry = Math.min(300, (a - u - 110) / 2); this.rx = Math.min(446, this.ry * 1.75); this.cy = u + this.ry + Math.max(0, (a - u - 110 - 2 * this.ry) * .45); this.r = kisit(this.rx / 9.4, 38, 47); },
  basla() {
    const ilk = !S.lokmaSay; S.vakit = 1; this.yer(); Ses.sahne('sabah'); Ust.para = S.para; this.h = hal(); this.t = LK.sure; this.asama = 'kart'; this.n = 0; this.yan = 0; this.top = []; this.kop = []; this.ucan = []; this.soz = null; this.sur = 0; this.gec = 0; this.kep = { x: 540, y: this.cy, a: 0 }; this.kad = isKisi().filter(k => k !== 'mufettis' && HARITA[k] && RES[HARITA[k][0]]).sort(() => Math.random() - .5); this.ki = 0; this.yuva = [null, null, null];
    kartG.ac(this, "Lokma day", HAYIR_SOZ[ilk ? 'lGir' : 'lHep'], "Heat the pan", () => { this.asama = 'oyna'; for (let i = 0; i < 3; i++) this.gelsin(i, .12 * i); });
  },
  gelsin(i, g = .05) { const id = this.kad[this.ki++ % this.kad.length], q = this.yuva[i] = { id: id === 'genc' && this.h.kt.fakir >= 1 ? 'genc2' : id, ister: 4 + (Math.random() * 3 | 0), ver: 0, yol: 0, gir: 0, yuz: '' }; canlan(.35, t => q.gir = cik(t), null, g); },
  icinde(p, k = .92) { return Math.hypot((p.x - 540) / this.rx, (p.y - this.cy) / this.ry) < k; },
  hangi(p, r = 1.35) { let e = r * this.r, b = null; for (const q of this.top) { const d = Math.hypot(p.x - q.x, p.y - q.y); if (d < e) { e = d; b = q; } } return b; },
  u: q => q.t < q.p ? q.t / q.p : q.t < q.p + q.a ? 1 + (q.t - q.p) / q.a * .7 : 1.7 + (q.t - q.p - q.a) / LK.yan * .4, // 1–1,7 altın, 2,1 yandı
  bas(p) {
    if (kartG.bas(this)) return; if (this.asama !== 'oyna') return; this.sur = 1; this.kep.x = p.x; this.kep.y = p.y; const q = this.hangi(p); if (q) { this.al(q, 1); return; } if (!this.icinde(p, .9)) return; this.sur = 0; if (this.top.length >= LK.enCok) { puan("The pan is full", 540, this.cy, { z: 44, c: '#fff8e2', o: .8 }); return; }
    const k = 1 - this.t / LK.sure, y = { x: p.x, y: p.y, t: 0, p: ara(LK.pis[0], LK.pis[1], k), a: ara(LK.altin[0], LK.altin[1], k), dus: 1 }; for (const z of this.top) { const d = Math.hypot(y.x - z.x, y.y - z.y) || 1; if (d < 2 * this.r) { y.x += (y.x - z.x) / d * (2 * this.r - d); y.y += (y.y - z.y) / d * (2 * this.r - d); } } this.top.push(y); canlan(.16, t => y.dus = 1 - t, () => { Ses.damla(.8); Titre.yap('hafif'); sicra(y.x, y.y, '#ffd98a', 5, 220); });
  },
  surukle(p) { if (this.asama !== 'oyna' || !this.sur) return; this.kep.x = p.x; this.kep.y = p.y; const q = this.hangi(p, 1.1); if (q && this.u(q) >= 1) this.al(q); },
  birak() { if (kartG.birak(this)) return; this.sur = 0; },
  al(q, dok) {
    const u = this.u(q); if (u < 1) { if (dok) puan(sec(HAYIR_SOZ.cig), q.x, q.y - 50, { z: 38, c: '#fff8e2', o: .7 }); return; } this.top.splice(this.top.indexOf(q), 1);
    if (u >= 2.1) { Ses.puf(); this.ucan.push({ x: q.x, y: q.y, x0: q.x, y0: q.y, tx: q.x < 540 ? -90 : 1170, ty: q.y - 60, t: 0, u: 2.8 }); return; }
    const a = this.yuva.map((o, i) => [o, i]).filter(([o]) => o && !o.gitti && o.gir > .5 && o.yol < o.ister).sort((x, y) => y[0].yol / y[0].ister - x[0].yol / x[0].ister)[0]; if (!a) { this.top.push(q); return; } const [o, i] = a; o.yol++; Ses.seker(); Titre.yap('hafif');
    this.ucan.push({ x: q.x, y: q.y, x0: q.x, y0: q.y, tx: this.TX(i), ty: this.YT - 40, t: 0, u: 1.25, son: () => { o.ver++; Ses.cam(.35); if (o.ver >= o.ister) { o.gitti = 1; o.yuz = 'mutlu'; this.n++; Ses.sevinc(); this.de(i, Hafiza.sec('lk_t', HAYIR_SOZ.tok)); bekle(.8, () => canlan(.3, t => o.gir = 1 - cik(t), () => this.asama === 'oyna' && this.gelsin(i))); } } });
  },
  TX: i => X3[i] + (i === 1 ? -104 : i === 0 ? 112 : 74),
  de(i, t) { const s = this.soz = { i, t, a: 0 }; canlan(.2, u => s.a = u); bekle(1.2, () => { if (this.soz === s) this.soz = null; }); },
  yuru(dt) {
    for (const q of this.ucan) { q.t = Math.min(1, q.t + dt * 3.2); q.x = ara(q.x0, q.tx, yum(q.t)); q.y = ara(q.y0, q.ty, yum(q.t)) - Math.sin(q.t * 3.14) * 150; if (q.t >= 1 && q.son) { q.son(); q.son = null; } } this.ucan = this.ucan.filter(q => q.t < 1);
    for (const q of this.top) { const o = this.u(q); q.t += dt; q.x += Math.sin(T * 2 + q.y) * 5 * dt; if (o < 1 && this.u(q) >= 1) q.par = 1; if (q.par) q.par = Math.max(0, q.par - dt * 1.6); if (o < 2.1 && this.u(q) >= 2.1) { this.yan++; Ses.puf(); puan(sec(HAYIR_SOZ.yandi), q.x, q.y - 50, { z: 40, c: '#ffb3a0', o: .9 }); } } for (let i = 0; i < this.top.length; i++) for (let j = i + 1; j < this.top.length; j++) { const a = this.top[i], b = this.top[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = 2.06 * this.r - d; if (f > 0) { a.x -= dx / d * f / 2; a.y -= dy / d * f / 2; b.x += dx / d * f / 2; b.y += dy / d * f / 2; } } const sx = (this.rx - this.r * .9) , sy = (this.ry - this.r * .9); for (const q of this.top) { const m = Math.hypot((q.x - 540) / sx, (q.y - this.cy) / sy); if (m > 1) { q.x = 540 + (q.x - 540) / m; q.y = this.cy + (q.y - this.cy) / m; } }
    if (Math.random() < dt * (6 + this.top.length * 3)) { const q = this.top.length ? sec(this.top) : null, a = rs(0, 6.28), e = q ? 0 : Math.random(); this.kop.push(q ? { x: q.x + Math.cos(a) * this.r * 1.25, y: q.y + Math.sin(a) * this.r * 1.1, t: 0, r: rs(5, 11) } : { x: 540 + Math.cos(a) * this.rx * e * .85, y: this.cy + Math.sin(a) * this.ry * e * .85, t: 0, r: rs(5, 11) }); } for (const k of this.kop) k.t += dt * 2.4; this.kop = this.kop.filter(k => k.t < 1);
    if (this.asama === 'oyna') { this.t -= dt; if (this.t <= 0) { this.t = 0; this.bitir(); } }
  },
  bitir() {
    this.asama = 'son'; this.sur = 0; const k = this.n >= 12 ? 2 : this.n >= 6 ? 1 : 0, il = this.n * LK.ilerle; S.top.kazan += il; S.lokmaSay = (S.lokmaSay || 0) + 1; if (k === 2) S.halka = kisit(S.halka + 2, 3, HR.enCok); for (const e in S.guven) S.guven[e] = kisit(S.guven[e] + k, 5, 100); isBitti(); this.yuva.forEach(o => { if (o && !o.gitti) o.yuz = k ? '' : 'ters'; }); k ? Ses.sevinc() : Ses.kagit(); const mm = Math.min(3, this.n * LK.mm); bekle(.6, () => { Metre.it(mm); Kayit.yaz(); });
    bekle(1, () => kartG.ac(this, `${this.n} plates of lokma`, [HAYIR_SOZ.lSon[k], `The pot's path moved ${tl(il)} along.` + (k === 2 ? " 2 people joined the circle." : '')], "On to evening", () => { if (!this.gec) { this.gec = 1; aksama(); } }));
  },
  ciz() {
    const { YT, h, band, cy, rx, ry, r } = this; Cay.sahneCiz(h, YT, band); const kisa = YT - 999 < band - 110; if (kisa) sp('agac', 0, YT); Ust.ciz(1, false, true, "afternoon"); if (!kisa) { sp('agac', 0, YT); Ust.ses(); }
    c.save(); c.beginPath(); c.rect(0, 0, W, YT - 6); c.clip(); this.yuva.forEach((o, i) => { if (o && o.gir > 0) sp(o.id + (o.yuz ? '_' + o.yuz : ''), X3[i], YT + (1 - o.gir) * 560 + Math.sin(T * 1.7 + i * 2) * 2.4); }); c.restore(); sp('tezgah', 0, YT); sp('pervaz', 0, YT); this.yuva.forEach((o, i) => { if (o && o.gir > .9) lkTabak(this.TX(i), YT - 6, .5, o.ver); });
    // tava
    const E = (a, b, f, y = cy) => { c.fillStyle = f; c.beginPath(); c.ellipse(540, y, a, b, 0, 0, 7); c.fill(); }; E(rx + 56, ry + 40, 'rgba(30,20,60,.22)', cy + 62); for (const s of [-1, 1]) { c.strokeStyle = Kalem.INK; c.lineWidth = 40; c.lineCap = 'round'; c.beginPath(); c.arc(540 + s * (rx + 24), cy, 42, 0, 7); c.stroke(); c.strokeStyle = '#dca32e'; c.lineWidth = 28; c.stroke(); } E(rx + 44, ry + 38, Kalem.INK, cy + 34); E(rx + 37, ry + 31, '#a5502a', cy + 33); E(rx + 44, ry + 36, Kalem.INK); E(rx + 37, ry + 30, '#e08a4e'); E(rx + 26, ry + 21, '#c56a36'); E(rx + 6, ry + 5, Kalem.INK); E(rx, ry, '#c98a1e'); E(rx - 8, ry - 7, '#e0a52c', cy + 5);
    c.save(); c.beginPath(); c.ellipse(540, cy, rx, ry, 0, 0, 7); c.clip(); c.strokeStyle = 'rgba(255,232,150,.55)'; c.lineWidth = 8; for (const [a, b, z] of [[.8, .3, 1.1], [.56, 2.2, .9], [.88, 3.7, .8]]) { c.beginPath(); c.ellipse(540, cy, rx * a, ry * a, 0, b + Math.sin(T * .7) * .1, b + z); c.stroke(); } for (const k of this.kop) { c.globalAlpha = 1 - k.t; c.strokeStyle = '#fff0b8'; c.lineWidth = 4; c.beginPath(); c.arc(k.x, k.y, k.r * (.5 + k.t), 0, 7); c.stroke(); } c.globalAlpha = 1;
    for (const q of this.top) { c.fillStyle = 'rgba(122,70,10,.35)'; c.beginPath(); c.ellipse(q.x + 4, q.y + r * .5, r * 1.12, r * .8, 0, 0, 7); c.fill(); } c.restore();
    for (const q of this.top) { const u = this.u(q), z = r * (.72 + .28 * Math.min(1, u)); if (u >= 1 && u < 1.7) { c.strokeStyle = `rgba(255,250,215,${.65 + .3 * Math.sin(T * 9)})`; c.lineWidth = 7; c.beginPath(); c.arc(q.x, q.y, z + 9, 0, 7); c.stroke(); } lokma(q.x, q.y - q.dus * 260 + Math.sin(T * 6 + q.x) * 2, z * (1 + (q.par || 0) * .16), u); if (u >= 1.9) buhar(q.x, q.y - 20, .4, T + q.x, .9); } buhar(300, cy - ry * .5, .9, T, .6); buhar(780, cy - ry * .4, .8, T + 2, .6);
    if (this.asama !== 'kart') { this.yuva.forEach((o, i) => { if (!o || o.gir < .95 || o.gitti || (this.soz && Math.abs(this.soz.i - i) < 2)) return; const x = [206, 548, 880][i]; c.save(); c.translate(x, YT - 640 + (i === 1 ? 14 : 0)); Kalem.balon(c, 208, 116, 6, 94); lokma(-46, 0, 25, 1.25); yaz(`${o.yol}/${o.ister}`, 34, 16, 46, { f: 'sayi' }); c.restore(); }); suresi(150, YT + 66, 780, this.t / LK.sure, this.t < 10 ? '#e4472c' : '#f0b42e'); }
    if (this.asama === 'oyna') { const a = this.top.some(q => this.u(q) >= 1 && this.u(q) < 2.1); c.save(); c.translate(540, H - sB * .8 - 52); kitabeK(620, 76, {}); yaz(!this.top.length ? "Tap the oil to drop dough" : a ? "Scoop up the golden ones" : `You served ${this.n} plates`, 0, 12, 35); c.restore(); }
    if (this.sur) { c.save(); c.translate(this.kep.x, this.kep.y); for (const [w, f] of [[24, Kalem.INK], [14, '#cfd6de']]) { c.strokeStyle = f; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, -30); c.lineTo(190, -250); c.stroke(); } c.strokeStyle = Kalem.INK; c.lineWidth = 16; c.beginPath(); c.ellipse(0, 0, 60, 48, 0, 0, 7); c.stroke(); c.strokeStyle = '#cfd6de'; c.lineWidth = 8; c.stroke(); c.restore(); }
    for (const q of this.ucan) lokma(q.x, q.y, ara(r, 14, q.t), q.u); if (this.soz) konus(this.soz.t, [226, 548, 860][this.soz.i], YT - 640, X3[this.soz.i], YT - 556, { a: this.soz.a, en: 330 }); kartG.ciz(this);
  },
};
