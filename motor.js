// MOTOR: ekran, dokunma, resim, zaman ve küçük çizim yardımcıları
const W = 1080; let H = 2340, sT = 0, sB = 0, olcek = 1, ox = 0, oy = 0;
const tuval = document.getElementById('oyun'); let c = tuval.getContext('2d', { alpha: false }); // c: portreler önbelleğe çizilirken kısa süre değişir
const kisit = (v, a, b) => v < a ? a : v > b ? b : v, ara = (a, b, t) => a + (b - a) * t;
const yum = t => t * t * (3 - 2 * t), cik = t => 1 - Math.pow(1 - t, 3), yay = t => { const s = 1.6; t -= 1; return t * t * ((s + 1) * t + s) + 1; };
const rs = (a, b) => a + Math.random() * (b - a), sec = a => a[Math.random() * a.length | 0];
const az = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

function boyutla() {
  const vw = window.innerWidth || 390, vh = window.innerHeight || 844, st = getComputedStyle(document.getElementById('pay'));
  const px = k => parseFloat(st[k]) || 0; let h = W * vh / vw;
  if (h < 1720) { H = 1720; olcek = vh / H; } else if (h > 2520) { H = 2520; olcek = vw / W; } else { H = Math.round(h); olcek = vw / W; }
  ox = (vw - W * olcek) / 2; oy = (vh - H * olcek) / 2;
  sT = Math.max(0, px('paddingTop') - oy) / olcek; sB = Math.max(0, px('paddingBottom') - oy) / olcek;
  const d = Math.min(window.devicePixelRatio || 1, 3), k = Math.min(d, 1230 / (W * olcek));
  tuval.style.left = ox + 'px'; tuval.style.top = oy + 'px'; tuval.style.width = W * olcek + 'px'; tuval.style.height = H * olcek + 'px';
  tuval.width = Math.round(W * olcek * k); tuval.height = Math.round(H * olcek * k);
}
// ---- resimler ----
const RES = {}, bekleyen = {}, YAZILI = /^(d_.+|carsi|kisi2|e_(baharat|manav|berber))$/; // içinde yazı olan resimler, İngilizceleri en/img'de (dil/resim.py)
function yukle(ad) { return bekleyen[ad] = bekleyen[ad] || new Promise((ok, no) => { const i = new Image(); i.onload = () => { const son = () => { RES[ad] = i; ok(i); }; i.decode ? i.decode().then(son, son) : son(); }; i.onerror = () => { delete bekleyen[ad]; no(new Error(ad)); }; i.src = (DIL === 'en' && YAZILI.test(ad) ? 'en/' : '') + 'img/' + ad + '.webp'; }); }
// parça çiz: (x,y) parçanın çapası
function sp(ad, x, y, o) { sp_(YERINE[ad] || ad, x, y, o); const t = TK[ad]; if (t) sp_(t, x, y, o); } // takılı takımın deseni üstüne gelir
function sp_(ad, x, y, o) {
  const m = HARITA[ad]; if (!m) return; const i = RES[m[0]]; if (!i) return;
  if (!o) { c.drawImage(i, m[1], m[2], m[3], m[4], x + m[5], y + m[6], m[3], m[4]); return; }
  const s = o.s ?? 1; if (o.a !== undefined && o.a <= 0) return;
  c.save(); c.translate(x, y); if (o.r) c.rotate(o.r); c.scale(s * (o.sx ?? 1), s * (o.sy ?? 1)); if (o.a !== undefined) c.globalAlpha *= o.a; c.drawImage(i, m[1], m[2], m[3], m[4], m[5], m[6], m[3], m[4]); c.restore();
}
// boyu uzayan kart: üst ve alt dilim sabit, orta esner
const kartBellek = {};
function kartCiz(ad, x, y, h, o = {}) { const m = HARITA[ad], i = m && RES[m[0]]; if (!i) return; const hh = Math.round(h + (m[4] - (o.boy || 486))), k = ad + hh; let q = kartBellek[k]; if (!q) { q = kartBellek[k] = document.createElement('canvas'); q.width = m[3]; q.height = hh; const g = q.getContext('2d'), u = 70, a = m[4] - 2 * u; g.drawImage(i, m[1], m[2] + u, m[3], a, 0, u, m[3], hh - 2 * u); g.drawImage(i, m[1], m[2], m[3], u, 0, 0, m[3], u); g.drawImage(i, m[1], m[2] + u + a, m[3], u, 0, hh - u, m[3], u); } c.save(); c.translate(x, y + h / 2); if (o.s) c.scale(o.s, o.s); if (o.a !== undefined) c.globalAlpha *= o.a; c.drawImage(q, m[5], m[6] - h / 2); c.restore(); }
function kagit(y, h, gece) { const i = RES[gece ? 'kagit_g' : 'kagit']; if (!i) return; c.save(); c.beginPath(); c.rect(0, y, W, h); c.clip(); for (let k = 0, n = 0; k < h; k += 1168, n++) { c.save(); c.translate(0, y + k + (n % 2 ? 1169 : 0)); if (n % 2) c.scale(1, -1); c.drawImage(i, 3, 3, 1078, 1168, 0, 0, W, 1169); c.restore(); } c.restore(); }
// ---- yazı ----
const YAZI = { baslik: '"Laila Oyun"', govde: '"Laila Oyun Ince"', sayi: '"Baloo Oyun"' };
const fnt = (z, f) => `${z}px ${YAZI[f || 'baslik']}, Georgia, serif`;
function yaz(t, x, y, z, o = {}) { t = tirnak(t, o.f); c.font = fnt(z, o.f); if (o.en) { const g = c.measureText(t).width; if (g > o.en) c.font = fnt(z * o.en / g, o.f); } /* o.en: en çok bu kadar yer, sığmazsa küçülür */ c.textAlign = o.a || 'center'; c.textBaseline = 'alphabetic'; if (o.k) { c.lineJoin = 'round'; c.lineWidth = o.kw || 9; c.strokeStyle = o.k; c.strokeText(t, x, y); } c.fillStyle = o.c || Kalem.INK; c.fillText(t, x, y); }
const satirBellek = new Map();
const tirnak = (t, f) => f === 'govde' && typeof t === 'string' ? t.replace(/“/g, '‘‘') : t; // ince yazı tipinde açılış tırnağı bozuk
let denge_ = false;
function satirla(t, z, en, f) { const k = t + z + en + f; let q = satirBellek.get(k); if (q) return q; c.font = fnt(z, f); t = tirnak(t, f).replace(/(\d) ₺/g, '$1\u00a0₺'); /* sayı ile ₺ ayrılmasın */ const s = []; let l = ''; for (const w of t.split(' ')) { const y = l ? l + ' ' + w : w; if (c.measureText(y).width > en && l) { s.push(l); l = w; } else l = y; } s.push(l); if (s.length > 1 && !denge_) { /* son kelime tek başına kalmasın: satır sayısı artmadan en dar kutu */ denge_ = true; let a = en * .5, b = en; for (let i = 0; i < 7; i++) { const o = (a + b) / 2; satirla(t, z, o, f).s.length > s.length ? a = o : b = o; } const d = satirla(t, z, b, f); denge_ = false; if (d.s.length === s.length) { s.length = 0; s.push(...d.s); } c.font = fnt(z, f); } q = { s, en: Math.max(...s.map(x => c.measureText(x).width)) }; if (satirBellek.size > 300) satirBellek.clear(); satirBellek.set(k, q); return q; }
const tl = n => n + ' ₺';
// ---- zaman ----
let isler = [];
const canlan = (d, f, son, once = 0) => { const i = { t: -once, d, f, son, s: Sahne.no }; isler.push(i); return i; };
const bekle = (d, f) => canlan(d, () => {}, f);
function islerYuru(dt) { const L = isler; isler = []; const kal = []; for (const i of L) { if (i.s !== Sahne.no && !i.hep) continue; i.t += dt; if (i.t < 0) { kal.push(i); continue; } i.f(Math.min(1, i.t / i.d)); if (i.t >= i.d) { i.son && i.son(); } else kal.push(i); } isler = kal.concat(isler); }
// ---- parçacıklar ----
let toz = [];
function tozYuru(dt) { for (const p of toz) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g || 0) * dt; } toz = toz.filter(p => p.t < p.o && !(p.dur && p.y > p.dur)); }
function tozCiz() { for (const p of toz) { const k = p.t / p.o; c.save(); c.globalAlpha = p.sol === 0 ? 1 : Math.min(1, (1 - k) * 2); if (p.yazi) yaz(p.yazi, (c.font = fnt(p.z || 52, 'sayi'), kisit(p.x, c.measureText(p.yazi).width / 2 + 16, W - c.measureText(p.yazi).width / 2 - 16)), p.y, p.z || 52, { f: 'sayi', c: p.c || '#fff8e2', k: Kalem.INK, kw: 12 }); else if (p.sp) sp(p.sp, p.x, p.y, { s: p.s || 1, r: (p.r || 0) * p.t }); else { c.fillStyle = Kalem.INK; c.beginPath(); c.arc(p.x, p.y, p.s + 2, 0, 7); c.fill(); c.fillStyle = p.c; c.beginPath(); c.arc(p.x, p.y, p.s, 0, 7); c.fill(); } c.restore(); } }
const puan = (t, x, y, o = {}) => toz.push({ yazi: t, x, y, vx: 0, vy: -120, g: 90, t: 0, o: 1.1, ...o });
const sicra = (x, y, renk, n, v = 260) => { for (let i = 0; i < n; i++) toz.push({ x, y, vx: rs(-v, v) * .5, vy: rs(-v, -v * .3), g: 1100, t: 0, o: .5, s: rs(2.5, 6), c: renk }); };
// ---- buhar ----
function buhar(x, y, s, t, a = 1) { for (let k = 0; k < 2; k++) { const f = (t * .32 + k * .5) % 1, h = 130 * s; c.save(); c.globalAlpha = a * Math.sin(f * Math.PI) * .9; c.translate(x + (k ? 14 : -10) * s, y - f * 70 * s); c.beginPath(); for (let i = 0; i <= 12; i++) { const u = i / 12, X = Math.sin(u * 5 + t * 1.6 + k * 2) * 15 * s * (.3 + u), Y = -u * h; i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 15 * s; c.strokeStyle = '#7b86b8'; c.stroke(); c.lineWidth = 10 * s; c.strokeStyle = '#fff'; c.stroke(); c.restore(); } }
// ---- sahneler ve sayfa çevirme ----
const Sahne = { no: 0, su: null, gecis: 1, eski: null };
function git(s, hizli) {
  if (Sahne.su && !hizli) { const e = Sahne.eski || (Sahne.eski = document.createElement('canvas')); e.width = tuval.width; e.height = tuval.height; e.getContext('2d').drawImage(tuval, 0, 0); Sahne.gecis = 0; Ses.sayfa(); } else Sahne.gecis = 1;
  Sahne.no++; isler = isler.filter(i => i.hep); toz = []; Sahne.su = s; basili = null; Ses.dokBit(); Ses.tutBit(); if (s !== Firtina && yagmurVar(s) !== !!git.y) Ses.yagmur(git.y = yagmurVar(s)); s.basla && s.basla(); if (Metre.S !== S) { Metre.S = S; Metre.otur(); }
}
let basili = null, T = 0;
const nokta = e => ({ x: (e.clientX - ox) / olcek, y: (e.clientY - oy) / olcek });
function kareCiz() {
  const k = tuval.width / W; c.setTransform(k, 0, 0, k, 0, 0); c.globalAlpha = 1;
  if (Panel.su) { Panel.ciz(); Basari.ciz(); return; } Sahne.su && Sahne.su.ciz(); tozCiz(); Metre.yaziCiz(); Basari.ciz();
  if (Sahne.gecis < 1) { const g = yum(Sahne.gecis), x = -g * (W + 90); c.save(); c.fillStyle = 'rgba(20,10,40,' + .45 * (1 - g) + ')'; c.fillRect(0, 0, W, H); const gr = c.createLinearGradient(x + W, 0, x + W + 80, 0); gr.addColorStop(0, 'rgba(20,10,40,.55)'); gr.addColorStop(1, 'rgba(20,10,40,0)'); c.fillStyle = gr; c.fillRect(x + W, 0, 80, H); c.transform(1, -.05 * Math.sin(g * Math.PI), 0, 1, x, 0); c.drawImage(Sahne.eski, 0, 0, W, H); c.fillStyle = '#f8edd3'; c.fillRect(W - 10, 0, 10, H); c.restore(); }
}
function yuru(dt) { Ses.nabiz(); Basari.yuru(dt); if (Panel.su) { Panel.yuru(dt); Ses.ezgi(); return; } T += dt; if (Sahne.gecis < 1) Sahne.gecis = Math.min(1, Sahne.gecis + dt / (az ? .15 : .55)); islerYuru(dt); Sahne.su && Sahne.su.yuru && Sahne.su.yuru(dt); tozYuru(dt); S && Metre.yuru(dt); Ses.ezgi(); }
let sonT = 0, payOnce = '', payT = 0;
// çentik payı iPhone uygulamasında açılıştan sonra gelebilir: değişince ekran yeniden yerleşir
function payBak() { const st = getComputedStyle(document.getElementById('pay')), y = st.paddingTop + st.paddingBottom; if (y === payOnce) return; const ilk = payOnce === ''; payOnce = y; if (!ilk || parseFloat(st.paddingTop) > 0) { boyutla(); Sahne.su && Sahne.su.yer && Sahne.su.yer(); Panel.su && Panel.yer(); } }
function kare(t) { if (t - payT > 400) { payT = t; payBak(); } const dt = Math.min(.05, (t - sonT) / 1000 || .016); sonT = t; yuru(dt); kareCiz(); requestAnimationFrame(kare); }
function dinle() {
  const t = tuval;
  t.addEventListener('pointerdown', e => { e.preventDefault(); Ses.uyan(); if (basili !== null || (e.button || 0) > 0) return; basili = e.pointerId; try { t.setPointerCapture(e.pointerId); } catch (x) {} const p = nokta(e); if (Panel.su) { Panel.bas(p); return; } if (Ust.bas(p)) { basili = null; return; } if (Sahne.gecis > .6) Sahne.su.bas && Sahne.su.bas(p); });
  t.addEventListener('pointermove', e => { if (e.pointerId !== basili) return; e.preventDefault(); if (Panel.su) return; Sahne.su.surukle && Sahne.su.surukle(nokta(e)); });
  const birak = (e, iptal) => { Ses.uyan(); if (e.pointerId !== basili) return; basili = null; if (Panel.su) { Panel.birak(nokta(e), iptal); return; } Sahne.su.birak && Sahne.su.birak(nokta(e), iptal); };
  t.addEventListener('pointerup', e => birak(e)); t.addEventListener('pointercancel', e => birak(e, true));
  // sayfa kaymasın, büyümesin, menü açılmasın
  for (const n of ['touchstart', 'touchmove', 'gesturestart', 'dblclick', 'contextmenu', 'selectstart']) document.addEventListener(n, e => { if (e.cancelable !== false) e.preventDefault(); }, { passive: false });
  for (const n of ['touchend', 'click']) document.addEventListener(n, () => Ses.uyan());
  document.addEventListener('visibilitychange', () => { if (document.hidden) { Ses.uyut(); if (basili !== null) { basili = null; if (Panel.su) Panel.b = null; else Sahne.su.birak && Sahne.su.birak({ x: -999, y: -999 }, true); } } else { sonT = performance.now(); if (Ses.durum()) Ses.uyan(); } });
  window.addEventListener('resize', () => { boyutla(); Sahne.su && Sahne.su.yer && Sahne.su.yer(); Panel.su && Panel.yer(); });
}
