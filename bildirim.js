// ================= BİLDİRİM: oyuna girilmeyince telefondan haber =================
// Sunucu yok: her kayıtta 1, 3 ve 7 gün sonrasına birer söz kurulur, oyuna dönülünce yenilenir. Gönderen iPhone kabuğu (ios/Murit/Haberci.swift).
const HABER = {
  gun: [1, 3, 7], erken: 10 * 60, gec: 20 * 60 + 30, soran: 3, // gece gelmez. İzin 3. günün sabahında sorulur
  ozledik: [['Çay demlendi', 'Bardağın boş duruyor. Şekerini de ayırdık.'], ['Minderin yerinde', 'Üstüne kimse oturmadı. Kediyi saymazsak.'], ['Mahalle seni sordu', '“İyidir” dedik. Bir uğra, yalancı çıkmayalım.']],
  kedi: [['Kedi minderine oturdu', 'Kalkmıyor. Belki sen gelince kalkar.'], ['Miyav', 'Kedi bunu üç kere söyledi, önemliymiş.'], ['Kedi kapıya bakıyor', 'Ne beklediğini söylemiyor. Biz anladık.']],
  ozel: { kandil: ['Sırada kandil gecesi var', 'Simitler tepside, pencereler açılmayı bekliyor.'], pazar: ['Sırada çarşı pazarı var', 'Eskicide her şey yarı fiyat, sırtı ağrıyor.'], asure: ['Sırada aşure günü var', 'Kazan hazır, karıştıracak biri lazım.'], firtina: ['Fırtına geliyor', 'Dam damlatabilir. Tası tutacak biri lazım.'], dugun: ['Mahallede düğün var', 'Davul sende, herkes avluda bekliyor.'] },
  tamam: ['Haber bende', 'Uzun süre gelmezsen buradan seslenirim. İmza: kedi.'],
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
  sor(o) { ayarYaz('-haberSoru', '1'); kartG.ac(o, 'Haberin olsun mu?', ['Birkaç gün uğramazsan kedi sana haber göndersin. Az yazar, gece hiç yazmaz.', 'Şimdi telefonun izin soracak. İstediğin an ayarlardan kapatırsın.'], 'Devam', () => this.izin()); },
  zaman(n) { const d = new Date(); d.setDate(d.getDate() + n); const t = d.getHours() * 60 + d.getMinutes(), u = kisit(t, HABER.erken, HABER.gec); d.setHours(u / 60 | 0, u % 60, 0, 0); return [d.getFullYear(), d.getMonth() + 1, d.getDate(), d.getHours(), d.getMinutes()]; },
  // oyuncunun kaldığı yere uyan sözler
  yer() {
    const g = S.gun; if (S.vakit === 0) return [`${g}. gün, sabah`, 'Su kaynadı, misafirler ocağın başında.'];
    if (S.vakit === 1) { const l = Object.keys(AYAR.esnaflar).filter(k => g >= AYAR.esnaflar[k].gunden && !S.kapali[k] && !S.gezdi.includes(k)).sort((a, b) => S.kese[b] - S.kese[a]); return [`${g}. gün, öğle`, l.length ? `${adi(l[0])} dükkânı açtı, gözü yolda.` : 'Çarşı kalabalık, seni soran var.']; }
    return [`${g}. gün, gece`, S.para > 0 ? 'Günün parası masada. Kazana mı, cebe mi?' : 'Lamba yanıyor, kedi uyukluyor.'];
  },
  ozel() { const bak = g => OZ.gun[(g - 1) % 14 + 1], k = !S.bitti && (bak(S.gun) && S.ozelBitti !== S.gun ? bak(S.gun) : bak(S.gun + 1)); return HABER.ozel[k] || null; },
  hikaye() { const k = Object.keys(HIKAYE).map(q => [q, hikNe(q)]).filter(([, q]) => q.n > 0 && q.n < 3).sort((a, b) => b[1].son - a[1].son)[0]; return k ? [`${adi(k[0])} seni arıyor`, 'Hikâyesinin devamını sana anlatacak.'] : null; },
  az() { const l = PAY.map(k => { const s = yolL(k, S.top[k]).find(q => S.top[k] < q[0]); return s && [s[1], s[0] - S.top[k]]; }).filter(q => q && q[1] <= 90).sort((a, b) => a[1] - b[1])[0]; return l ? [`${l[0]}: ${tl(l[1])} kaldı`, 'Bir gecelik iş. Gel, tamamlayalım.'] : null; },
  liste() {
    const u = [], al = (...l) => { const q = l.find(x => x && !u.includes(x)); u.push(q); }, { ozledik, kedi } = HABER, g = S.gun, O = this.ozel(), H_ = this.hikaye(), A = this.az(), Y = this.yer();
    al(O, H_, A, Y); al(A, H_, Y, kedi[g % 3]); al(g % 2 ? kedi[(g + 1) % 3] : ozledik[g % 3], ozledik[g % 3]);
    return u.map(([b, t], i) => ({ id: 'gun' + HABER.gun[i], b, t, z: this.zaman(HABER.gun[i]) }));
  },
};
