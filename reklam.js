// ================= REKLAM: "Gecenin bereketi" =================
// Gece kasasında, isteyen bir reklam izler ve kasaya para gelir. Gecede bir kez, 3. geceden sonra. Kendiliğinden reklam hiç çıkmaz.
// "Reklamsız" ürününü alan izlemeden alır. Reklamı iPhone kabuğu gösterir (ios/Murit/Reklamci.swift); tarayıcıda köprü yoktur, düğme de çıkmaz.
const REKLAM = { urun: 'com.canart99.murit.reklamsiz', gunden: 3, enAz: 40, oran: .2 }; // oran: gecenin parasının kaçta kaçı
const Reklam = {
  hal_: '', tercihVar: false, bk: false, t: 0, not: '', nt: 0, // hal_: '' istenmedi, bekle, hazir, riza (önce izin formu), yok, oynuyor
  kopru: () => window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.reklam, varMi() { return !!this.kopru(); },
  de(is) { const k = this.kopru(); if (k) try { k.postMessage(is); } catch (e) {} },
  bedava: () => Satis.alinan.has(REKLAM.urun), pay: () => Math.max(REKLAM.enAz, Math.round(S.para * REKLAM.oran / 10) * 10),
  bugun: () => S.gun >= REKLAM.gunden && S.reklam !== S.gun,
  // düğme görünür mü: hakkı var, gece sürüyor ve reklam elde (ya da reklamsız)
  gor() { return this.varMi() && this.bugun() && !Gece.bitti && (this.bedava() || this.hal_ === 'hazir' || this.hal_ === 'riza'); },
  geceBasla() { this.t = 0; this.bk = false; if (this.varMi() && this.bugun() && !this.bedava()) { if (this.hal_ !== 'hazir') this.hal_ = 'bekle'; this.de('hazirla'); } },
  izle() { if (this.hal_ !== 'hazir' && this.hal_ !== 'riza') return; this.n = this.pay(); this.gun = S.gun; this.hal_ = 'oynuyor'; this.de('izle'); },
  // iPhone'dan gelenler
  hal(d) {
    if (d === 'acildi') { this.hal_ = 'oynuyor'; Ses.uyut(); return; }
    if (d === 'odul' || d === 'bos') { this.hal_ = ''; Ses.uyan(); if (d === 'odul' && S && S.gun === this.gun && S.reklam !== S.gun) this.ver(this.n); else if (S && Sahne.su === Gece) { this.soyle('Reklam yarıda kaldı, para gelmedi'); this.geceBasla(); } return; }
    if (d === 'yok' && this.hal_ === 'oynuyor') { Ses.uyan(); this.soyle('Şu an reklam yok, biraz sonra dene'); } this.hal_ = d;
  },
  soyle(t) { this.not = t; this.nt = performance.now(); },
  ver(n) { // para sofraya desteler hâlinde düşer
    S.reklam = S.gun; S.para += n; Kayit.yaz(); if (Sahne.su !== Gece || Gece.bitti) return; let k = n; const v = []; for (const d of [100, 50, 20]) while (k >= d && v.length < 9) { v.push(d); k -= d; } if (k > 0) v.length ? v[v.length - 1] += k : v.push(k);
    v.forEach((q, i) => { const p = { v: q, x: 400 + (i % 5) * 90, y: 1212 + (i % 2) * 44, r: .1 - i * .06, g: 0 }; Gece.p.push(p); canlan(.4, t => p.g = yay(t), () => Ses.para(2, .7), .15 + i * .14); }); puan('+' + tl(n), 540, Gece.P1 - 330, { vy: -120 }); Ses.sevinc(); Titre.yap('basari');
  },
  // ---- gece sahnesindeki düğme ----
  x: 178, y: () => Gece.P1 - 392, uzer(p) { return this.gor() && Math.abs(p.x - this.x) < 160 && Math.abs(p.y - this.y()) < 88; },
  bas(p) { if (!this.uzer(p)) return false; this.bk = true; Ses.dokun(); return true; },
  birak(p, iptal) { if (!this.bk) return false; this.bk = false; if (!iptal && this.uzer(p)) this.bedava() ? this.ver(this.pay()) : (Satis.tazele(), Panel.ac('reklam')); return true; },
  ciz(dt) {
    if (this.not && performance.now() - this.nt < 3500 && Sahne.su === Gece) { c.save(); c.translate(540, Gece.P1 - 620); kitabeK(820, 92, {}); yaz(this.not, 0, 12, 36, { en: 740 }); c.restore(); }
    if (!this.gor()) { this.t = 0; return; } this.t = Math.min(1, this.t + .06); const b = this.bk ? .95 : (1 + Math.sin(T * 3) * .015) * yay(this.t); c.save(); c.translate(this.x, this.y()); c.scale(b, b); kitabeK(310, 150, { f: '#2a9c96', sd: '#1a6663', icr: '#f9dd7d' }); yaz(`+${this.pay()} ₺`, 0, -4, 54, { c: '#fff8e2', en: 250 }); yaz(this.bedava() ? 'gecenin bereketi' : 'reklam izle', 0, 42, 32, { c: '#ffe9a8', en: 250 }); c.restore();
  },
  // ---- soru paneli ----
  boy: 1010, fiyat: () => Satis.fiyat[REKLAM.urun],
  dugme(y, h) { const f = this.fiyat(), al = this.bedava() ? [] : f ? [['rkal', 540, y + h - 262, 760, `Reklamsız ol, ${f}`, 0]] : []; return [['rkizle', 540, y + h - (f ? 412 : 330), 760, `Reklam izle, ${this.pay()} ₺ al`, 1], ...al, ['kapat', 540, y + h - 110, 420, 'Şimdi değil', 0]]; },
  panel(y) { yaz('Gecenin bereketi', 540, y + 128, 68, { c: '#1b2f73' }); sp('p50', 430, y + 300, { s: 1.1 }); sp('p50', 640, y + 290, { s: 1.1 }); sp('p20', 540, y + 330, { s: 1.1 }); const n = Satis.yazi(); yaz(n || 'Gecede bir kez. İstemezsen hiç çıkmaz.', 540, y + 452, 38, { f: 'govde', en: 860, c: n ? '#ab2830' : Kalem.INK }); if (this.fiyat()) yaz('Reklamsız olursan izlemeden alırsın.', 540, y + 502, 36, { f: 'govde', c: '#7a5a3a', en: 860 }); },
  birakPanel(b) { if (b === 'rkizle') { Panel.kapat(); this.izle(); return true; } if (b === 'rkal') { if (!Satis.isle && this.fiyat()) { Satis.isle = REKLAM.urun; Satis.gonder('al', REKLAM.urun); } return true; } if (b === 'rktercih') { this.de('tercih'); return true; } return false; },
  alindi() { if (Panel.su === 'reklam') Panel.kapat(); Ses.sevinc(); if (Sahne.su === Gece && this.bugun() && !Gece.bitti) this.ver(this.pay()); }, // Reklamsız alınınca o gecenin bereketi hemen gelir
};
