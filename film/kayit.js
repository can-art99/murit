// oyunun gerçek ekranını ve gerçek sesini kare kare yakalar
window.requestAnimationFrame = () => 0; Ses.nabiz = () => {}; Titre.yap = () => {}; Basari.bak = () => {}; Basari.sira = [];
let tohum = 7; const eskiR = Math.random; Math.random = () => { tohum = (tohum * 1664525 + 1013904223) >>> 0; return tohum / 4294967296; };
const D = { p: null, a: 0, bs: 0 }, KM = { z: 1, x: 540, y: 1000 }; // parmak izi ve kamera
D.bas = p => { D.p = { ...p }; D.bs = 1; D.eli = 1; if (Panel.su) Panel.bas(p); else Sahne.su.bas(p); };
D.sur = p => { D.p = { ...p }; if (!Panel.su && Sahne.su.surukle) Sahne.su.surukle(p); };
D.birak = () => { D.eli = 0; if (Panel.su) Panel.birak(D.p); else Sahne.su.birak && Sahne.su.birak(D.p); };
function* dur(n) { for (let i = 0; i < n; i++) yield; }
function* git_(p, n) { const a = D.p ? { ...D.p } : { x: p.x + 60, y: p.y + 160 }; for (let i = 1; i <= n; i++) { const t = yum(i / n); D.p = { x: ara(a.x, p.x, t), y: ara(a.y, p.y, t) }; D.gor = 1; yield; } }
function* dok(p, n = 3) { D.bas(p); yield* dur(n); D.birak(); }
function* cek_(p, n) { const a = { ...D.p }; for (let i = 1; i <= n; i++) { const t = yum(i / n); D.sur({ x: ara(a.x, p.x, t), y: ara(a.y, p.y, t) }); yield; } }
const kartGec = () => { const s = Sahne.su; for (let i = 0; i < 40; i++) yuru(1 / 60); kartG.bas(s); s.kart.a = 1; s.kart.bas = 1; kartG.birak(s); };
const kos = (g, max = 6000) => { for (let i = 0; i < max; i++) { yuru(1 / 60); yuru(1 / 60); if (g.next().done) return i; } return -1; };
const geç = n => { for (let i = 0; i < n * 60; i++) yuru(1 / 60); };
function temel(gun, o = {}) { S = yeniOyun(); Object.assign(S, { gun, halka: 95, halkaTanit: 1, mmTanit: 1, mm: 58, para: 640, cuzdan: 900, zikirSay: 12, top: { kazan: 2600, fakir: 2400, tamir: 2300, cep: 1500 } }, o); for (const e in S.guven) S.guven[e] = 78; if (window.Cesit && Cesit.kur) Cesit.kur(); }
// ---- son kare: kamera, parmak izi, tabela, geçiş ----
let OC, oc, OW, OH;
function cikis(w, h) { OW = w; OH = h; OC = document.createElement('canvas'); OC.width = w; OC.height = h; oc = OC.getContext('2d', { alpha: false }); oc.imageSmoothingQuality = 'high'; }
function tabela(L, t, son) { // oyunun asma tabelası gibi: yukarıdan iner, sallanır, geri çekilir
  const g = kisit(t / .42, 0, 1), k = kisit((son - t) / .22, 0, 1), y0 = L.y || 250, n = L.s.length, z = L.z || 92, ZZ = L.zz || L.s.map(() => z), h = ZZ.reduce((a, b) => a + b, 0) * 1.12 + 78, in_ = yay(g) * yum(k), y = ara(-h, y0, in_); if (in_ <= 0.001 || t < 0 || t > son) return;
  c.save(); const w = L.w || Math.min(1030, Math.max(...L.s.map((q, i) => { c.font = fnt(ZZ[i]); return c.measureText(q).width; })) + 190); c.translate(540, 0); c.rotate(Math.sin(t * 5.2) * .022 * Math.exp(-t * 1.6)); c.strokeStyle = Kalem.INK; c.lineWidth = 15; c.beginPath(); for (const x of [-w * .33, w * .33]) { c.moveTo(x, -200); c.lineTo(x, y - h / 2 + 24); } c.stroke(); c.strokeStyle = '#dca32e'; c.lineWidth = 7; c.stroke();
  c.translate(0, y); c.fillStyle = 'rgba(20,10,40,.28)'; c.beginPath(); c.roundRect(-w / 2 + 14, -h / 2 + 22, w - 28, h, 30); c.fill(); Kalem.kitabe(c, w, h, { icr: '#dca32e', ...(L.o || {}) }); L.s.forEach((q, i) => yaz(q, 0, -h / 2 + 39 + ZZ[i] * .84 + ZZ.slice(0, i).reduce((a, b) => a + b, 0) * 1.12, ZZ[i], { c: (L.c || [])[i] || '#1b2f73' })); c.restore();
}
function kapanis(t) { // son ekran: ikon, ad, slogan
  c.fillStyle = '#fff3d6'; c.fillRect(0, 0, W, OH / OW * W); const HH = OH / OW * W; for (let k = 0; k * 1168 < HH; k++) kagit(k * 1168, 1168); const m = HH * .335; c.save(); c.translate(540, m); for (let i = 0; i < 28; i++) { c.rotate(Math.PI / 14); c.fillStyle = i % 2 ? 'rgba(243,185,47,.30)' : 'rgba(243,185,47,.12)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-170, -1700); c.lineTo(170, -1700); c.fill(); } c.restore();
  const a = yay(kisit(t / .45, 0, 1)), r = 215; c.save(); c.translate(540, m - 150); c.scale(a, a); c.rotate(Math.sin(t * 5) * .03 * Math.exp(-t * 2)); c.fillStyle = 'rgba(20,10,40,.25)'; c.beginPath(); c.roundRect(-r + 6, -r + 26, 2 * r, 2 * r, 106); c.fill(); c.fillStyle = Kalem.INK; c.beginPath(); c.roundRect(-r - 8, -r - 8, 2 * r + 16, 2 * r + 16, 112); c.fill(); c.save(); c.beginPath(); c.roundRect(-r, -r, 2 * r, 2 * r, 104); c.clip(); c.drawImage(IKON, -r, -r, 2 * r, 2 * r); c.restore(); c.restore();
  const b = cik(kisit((t - .28) / .4, 0, 1)); c.save(); c.globalAlpha = b; c.translate(0, (1 - b) * 60); yaz('Mürit', 540, m + 272, 178, { c: '#1b2f73' }); yaz('Dergâh Simülatörü', 540, m + 392, 98, { c: '#c8262b' }); c.restore(); const d = cik(kisit((t - .6) / .4, 0, 1)); c.globalAlpha = d; yaz('çay, çarşı, halka, gece kasası', 540, m + 490, 50, { f: 'govde', c: '#5a4030' }); c.globalAlpha = 1; [['sihirbaz', 96, .82, .5], ['hemsire', 990, .82, .56], ['pehlivan', 268, .92, .42], ['ruya', 812, .92, .48], ['MURIT', 540, 1, .34]].forEach(([id, x, s, g]) => { const u = yay(kisit((t - g) / .42, 0, 1)), y = HH + 20 + (1 - u) * 620 + Math.sin(T * 3 + x) * 4; if (t < g) return; if (id === 'MURIT') { c.save(); c.translate(x, y); c.scale(1.02, 1.02); muritCiz('gunduz', 2, '', 0, 0); c.restore(); } else sp(id, x, y, { s }); });
}
function kompoz(t, sure, SH) { // t: çekim içi saniye
  const kk = OW / W, HH = OH / kk; if (SH.kapanis) { const e = c; c = oc; c.setTransform(kk, 0, 0, kk, 0, 0); kapanis(t + .14); c = e; }
  else { const z = SH.kam ? SH.kam(t, sure) : [1, 540, HH / 2], [Z, cx, cy] = z, w = tuval.width / Z, h = w * OH / OW, q = tuval.width / W; let sx = cx * q - w / 2, sy = cy * q - h / 2; sx = kisit(sx, 0, tuval.width - w); sy = kisit(sy, 0, tuval.height - h); oc.setTransform(1, 0, 0, 1, 0, 0); oc.drawImage(tuval, sx, sy, w, Math.min(h, tuval.height), 0, 0, OW, OH);
    if (D.p && D.a > .01) { const x = (D.p.x * q - sx) / w * OW, y = (D.p.y * q - sy) / w * OW, r = (54 - 10 * D.b) * kk * Z; oc.globalAlpha = D.a; oc.fillStyle = `rgba(255,255,255,${.30 + .25 * D.b})`; oc.strokeStyle = 'rgba(43,29,58,.55)'; oc.lineWidth = 5 * kk; oc.beginPath(); oc.arc(x, y, r, 0, 7); oc.fill(); oc.stroke(); oc.strokeStyle = 'rgba(255,255,255,.95)'; oc.lineWidth = 6 * kk; oc.beginPath(); oc.arc(x, y, r - 5 * kk, 0, 7); oc.stroke(); oc.globalAlpha = 1; }
    const e = c; c = oc; c.setTransform(kk, 0, 0, kk, 0, 0); for (const L of SH.yazi || []) tabela(L, t - (L.t || 0), L.son ?? sure + 1); if (SH.ust) SH.ust(t, sure, HH); c = e; }
  if (SH.ac && t < SH.ac) { oc.setTransform(1, 0, 0, 1, 0, 0); oc.fillStyle = `rgba(255,248,226,${1 - t / SH.ac})`; oc.fillRect(0, 0, OW, OH); } if (SH.kapa && t > sure - SH.kapa) { oc.setTransform(1, 0, 0, 1, 0, 0); oc.fillStyle = `rgba(20,10,40,${(t - sure + SH.kapa) / SH.kapa})`; oc.fillRect(0, 0, OW, OH); }
}
function adimla(g, SH) { const n = SH.hiz || 2; for (let i = 0; i < n; i++) yuru(1 / 60); D.gor = 0; if (!g.bitti && g.next().done) g.bitti = 1; const v = D.eli || D.gor ? 1 : 0; D.a += (v - D.a) * .45; D.b = (D.b || 0) + ((D.eli ? 1 : 0) - (D.b || 0)) * .5; }
async function cekim(ad, w, h, kare, ses, dene) { // kare: kare sayısı
  const SH = CEKIM[ad]; cikis(w, h); tohum = SH.tohum || 7; await SH.hazir(); const g = SH.oyna ? SH.oyna() : dur(1); D.a = 0; const sure = kare / 30;
  if (dene) { const o = []; for (let i = 0; i < kare; i++) { adimla(g, SH); if (i % dene === 0 || i === kare - 1) { kareCiz(); kompoz(i / 30, sure, SH); const q = document.createElement('canvas'); q.width = 222; q.height = 222 * h / w; q.getContext('2d').drawImage(OC, 0, 0, q.width, q.height); o.push(q.toDataURL('image/jpeg', .85)); } } return o; }
  const SR = 48000, o = new OfflineAudioContext(2, Math.ceil((sure + 1.5) * SR), SR); Object.defineProperty(o, 'state', { get: () => 'running' }); Ses.muzik(false); const sn = SH.sahne; Ses.kur(o); await Ses.hazir; if (sn) { Ses.sahne(''); Ses.sahne(sn); } if (SH.sesHazir) SH.sesHazir();
  let i = 0; const bir = async () => { adimla(g, SH); kareCiz(); kompoz(i / 30, sure, SH); await window.kareAl(OC.toDataURL('image/jpeg', .93).slice(23)); i++; }; const sira = t => o.suspend(t).then(async () => { await bir(); if (i < kare) sira(Math.max(o.currentTime + .004, i / 30)); else { Ses.dokBit(); Ses.tutBit(); if (Ses.huSeviye && ad.startsWith('zikir')) Ses.huSeviye(0); } o.resume(); });
  sira(.0027); const b = await o.startRendering(); const L = b.getChannelData(0), R = b.getChannelData(1), f = new Float32Array(L.length * 2); for (let j = 0; j < L.length; j++) { f[2 * j] = L[j]; f[2 * j + 1] = R[j]; } const u = new Uint8Array(f.buffer); let s = ''; for (let j = 0; j < u.length; j += 32768) s += String.fromCharCode.apply(null, u.subarray(j, j + 32768)); return btoa(s);
}
