// mağaza görselleri: çekim sahnesini istenen kareye götürür, oyunun ekranını olduğu gibi verir
async function gorsel(ad, kare) {
  const SH = GORSEL[ad] || CEKIM[ad]; cikis(8, 8); tohum = SH.tohum || 7; await SH.hazir(); const g = SH.oyna ? SH.oyna() : dur(1); D.a = 0;
  for (let i = 0; i < kare; i++) adimla(g, SH); if (SH.son) SH.son(); kareCiz(); return tuval.toDataURL('image/png').slice(22);
}
const GORSEL = {
  sohbet: { hazir() { temel(20, { halka: 150 }); S.vakit = 2; S.aksam = 'sohbet'; git(Sohbet, true); geç(3); } },
  mm: { hazir() { temel(20); git(Cay, true); geç(1.5); Panel.ac('metre'); geç(1); } },
  cuzdan: { hazir() { temel(18); S.vakit = 2; git(Gece, true); geç(1.6); Ust.para = S.para; Panel.ac('cuzdan'); geç(1); } },
  sokak: { async hazir() { temel(12); S.vakit = 1; git(Sokak, true); geç(3); } },
};
Object.assign(GORSEL, {
  mm: { hazir() { temel(20, { mm: 66 }); git(Gece, true); geç(1.6); kareCiz(); Panel.ac('metre'); geç(1); } },
});
const KED = ['tekir', 'sarman', 'pamuk', 'komur'];
async function resimAc(b) { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); return i; }
function yildiz(x, y, r) { c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, q = i % 2 ? r * .62 : r; c.lineTo(x + Math.sin(a) * q, y - Math.cos(a) * q); } c.closePath(); }
function cerceve(im, x, y, w, h, r, k = 1) {
  c.fillStyle = 'rgba(10,6,30,.35)'; c.beginPath(); c.roundRect(x - 8 * k, y + 10 * k, w + 16 * k, h + 16 * k, r + 8); c.fill(); c.fillStyle = Kalem.INK; c.beginPath(); c.roundRect(x - 17 * k, y - 17 * k, w + 34 * k, h + 34 * k, r + 17 * k); c.fill();
  c.fillStyle = '#e8ae35'; c.beginPath(); c.roundRect(x - 12 * k, y - 12 * k, w + 24 * k, h + 24 * k, r + 12 * k); c.fill(); c.fillStyle = Kalem.INK; c.beginPath(); c.roundRect(x - 4 * k, y - 4 * k, w + 8 * k, h + 8 * k, r + 4 * k); c.fill();
  c.save(); c.beginPath(); c.roundRect(x, y, w, h, r); c.clip(); const o = Math.max(w / im.width, h / im.height); c.drawImage(im, x + (w - im.width * o) / 2, y + (im._ust ? 0 : (h - im.height * o) / 2), im.width * o, im.height * o); c.restore();
}
async function afis(o, resimler) { // o: s başlık satırları, c renkleri, z zemin, kedi
  S = S || yeniOyun(); const G = document.createElement('canvas'); G.width = 1320; G.height = 2868; const e = c, k = 1320 / 1080, HH = 2868 / k; c = G.getContext('2d', { alpha: false }); c.imageSmoothingQuality = 'high'; c.setTransform(k, 0, 0, k, 0, 0);
  c.fillStyle = o.z[0]; c.fillRect(0, 0, 1080, HH); c.fillStyle = o.z[1]; c.globalAlpha = .5; for (let j = 0, y = 30; y < HH + 60; y += 90, j++) for (let x = j % 2 ? 90 : 0; x < 1140; x += 180) { yildiz(x, y, 30); c.fill(); } c.globalAlpha = 1;
  const g = c.createRadialGradient(540, 240, 40, 540, 240, 760); g.addColorStop(0, o.z[0]); g.addColorStop(.45, o.z[0]); g.addColorStop(1, o.z[0] + '00'); c.fillStyle = g; c.fillRect(0, 0, 1080, 760);
  const L = []; for (const b of resimler) L.push(await resimAc(b)); const y0 = 500, w = 944, h = HH - y0 - 50, x0 = (1080 - w) / 2;
  if (L.length === 1) cerceve(L[0], x0, y0, w, h, 46); else { const a = 34, ww = (w - a) / 2, hh = (h - 2 * a) / 3; L.forEach((im, i) => { const q = document.createElement('canvas'); q.width = im.width; q.height = Math.round(im.width * hh / ww); q.getContext('2d').drawImage(im, 0, -o.kes[i]); cerceve(q, x0 + (i % 2) * (ww + a), y0 + (i >> 1) * (hh + a), ww, hh, 34, .72); }); }
  o.s.forEach((q, i) => { let z = o.b || 118; c.font = fnt(z); const m = c.measureText(q).width; if (m > 980) z *= 980 / m; yaz(q, 540, 180 + i * 130, z, { c: (o.c || [])[i] || '#fff6df' }); });
  S.takili.kedi = o.sus || []; S.kediR = o.kedi; if (window.KEDI_SEC) KEDI_SEC(o.kedi); kediCiz(o.goz || 0, o.kx || 880, y0 - 12, .43);
  c = e; return G.toDataURL('image/png').slice(22);
}
