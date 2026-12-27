// ================= BİLDİRİM: oyuna girilmeyince telefondan haber =================
// Sunucu yok: her kayıtta 1, 3 ve 7 gün sonrasına birer söz kurulur, oyuna dönülünce yenilenir. Gönderen iPhone kabuğu (ios/Murit/Haberci.swift).
const HABER = {
  gun: [1, 3, 7], erken: 10 * 60, gec: 20 * 60 + 30, soran: 3, // gece gelmez. İzin 3. günün sabahında sorulur
  ozledik: [["The tea is ready", "Your glass is empty. We even saved your sugar."], ["Your cushion is still here", "Nobody sat on it. Not counting the cat."], ["People were asking about you", "We said you were fine. Drop by and prove us right."]],
  kedi: [["The cat is on your cushion", "It won't move. Maybe it will for you."], ["Meow", "The cat said it three times, so it must matter."], ["The cat is watching the door", "It won't say who for. We can guess."]],
  ozel: { kandil: ["Candle night is next", "The simit are on the tray, the windows are waiting."], pazar: ["Market day is next", "Half price at the junk stall. The junk man's back hurts."], asure: ["Aşure day is next", "The pot is ready, it needs someone to stir."], firtina: ["A storm is coming", "The roof may drip. Someone has to hold the bowl."], dugun: ["There's a wedding in the street", "You have the drum, and everyone's in the yard."] },
  tamam: ["Leave it to me", "If you're away for long, I'll call you from here. Signed, the cat."],
};
const Haberci = {
  acik: true, durum: 'sor', // sor: hiç sorulmadı, izin: verildi, yok: telefon ayarında kapalı
  kopru: () => window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.haber, varMi() { return !!this.kopru(); },
  de(is, l) { const k = this.kopru(); if (k) try { k.postMessage({ is, l: l || [] }); } catch (e) {} },
  bagla() {
    this.acik = ayarOku('-haber') !== '0'; const y = Kayit.yaz; Kayit.yaz = (...a) => { const r = y.apply(Kayit, a); clearTimeout(this.z); this.z = setTimeout(() => this.kur(), 1500); return r; };
    document.addEventListener('visibilitychange', () => { document.hidden ? this.kur() : this.de('durum'); }); this.de('durum');
  },
  hal(d) { const o = this.durum; this.durum = d; if (this.bekle && d !== 'sor') { this.bekle = 0; if (d === 'izin') this.de('hemen', [{ b: HABER.tamam[0], t: HABER.tamam[1] }]); } if (d === 'izin' || o !== d) this.kur(); }, // kabuktan cevap
  kur() { if (!this.varMi() || this.durum !== 'izin') return; if (!this.acik) this.de('sil'); else if (S) this.de('kur', this.liste()); },
  izin() { this.bekle = 1; this.de('izin'); },
  dokun() { // ayarlardaki düğme
    if (!this.varMi()) return; if (this.durum === 'yok') { this.de('ayar'); return; } if (this.durum === 'sor') { this.acik = true; ayarYaz('-haber', '1'); this.izin(); return; } this.acik = !this.acik; ayarYaz('-haber', this.acik ? '1' : '0'); this.kur();
  },
  sorulsun() { return this.varMi() && this.durum === 'sor' && this.acik && S.gun >= HABER.soran && !ayarOku('-haberSoru'); },
  sor(o) { ayarYaz('-haberSoru', '1'); kartG.ac(o, "Shall we keep you posted?", ["If you don't drop by for a few days, the cat can send you word. It writes little, and never at night.", "Your phone will now ask for permission. You can turn it off in the settings any time."], "Next", () => this.izin()); },
  zaman(n) { const d = new Date(); d.setDate(d.getDate() + n); const t = d.getHours() * 60 + d.getMinutes(), u = kisit(t, HABER.erken, HABER.gec); d.setHours(u / 60 | 0, u % 60, 0, 0); return [d.getFullYear(), d.getMonth() + 1, d.getDate(), d.getHours(), d.getMinutes()]; },
  // oyuncunun kaldığı yere uyan sözler
  yer() {
    const g = S.gun; if (S.vakit === 0) return [`Day ${g}, morning`, "The water has boiled and the guests are here."];
    if (S.vakit === 1) { const l = Object.keys(AYAR.esnaflar).filter(k => g >= AYAR.esnaflar[k].gunden && !S.kapali[k] && !S.gezdi.includes(k)).sort((a, b) => S.kese[b] - S.kese[a]); return [`Day ${g}, noon`, l.length ? `The ${adi(l[0])} has opened up and is looking out for you.` : "The bazaar is busy, someone asked for you."]; }
    return [`Day ${g}, night`, S.para > 0 ? "The day's money is on the table. Pot or pocket?" : "The lamp is on and the cat is dozing."];
  },
  ozel() { const bak = g => OZ.gun[(g - 1) % 14 + 1], k = !S.bitti && (bak(S.gun) && S.ozelBitti !== S.gun ? bak(S.gun) : bak(S.gun + 1)); return HABER.ozel[k] || null; },
  hikaye() { const k = Object.keys(HIKAYE).map(q => [q, hikNe(q)]).filter(([, q]) => q.n > 0 && q.n < 3).sort((a, b) => b[1].son - a[1].son)[0]; return k ? [`${/^(The|Mr|Auntie|Dreamer)/.test(adi(k[0])) ? '' : 'The '}${adi(k[0])} is looking for you`, "There is more of the story to tell."] : null; },
  az() { const l = PAY.map(k => { const s = yolL(k, S.top[k]).find(q => S.top[k] < q[0]); return s && [s[1], s[0] - S.top[k]]; }).filter(q => q && q[1] <= 90).sort((a, b) => a[1] - b[1])[0]; return l ? [`${l[0]}: ${tl(l[1])} to go`, "One night's work. Come, let's finish it."] : null; },
  liste() {
    const u = [], al = (...l) => { const q = l.find(x => x && !u.includes(x)); u.push(q); }, { ozledik, kedi } = HABER, g = S.gun, O = this.ozel(), H_ = this.hikaye(), A = this.az(), Y = this.yer();
    al(O, H_, A, Y); al(A, H_, Y, kedi[g % 3]); al(g % 2 ? kedi[(g + 1) % 3] : ozledik[g % 3], ozledik[g % 3]);
    return u.map(([b, t], i) => ({ id: 'gun' + HABER.gun[i], b, t, z: this.zaman(HABER.gun[i]) }));
  },
};
