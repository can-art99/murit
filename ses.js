// SES. Dokunma, para, cam, çay, kepenk, kâğıt ve kedi gerçek kayıttır (kayitlar.js); ney, kanun, kuşlar ve bendirin tınısı burada üretilir. Kayıt açılmamışsa üretilmişi çalar.
const Ses = (() => {
  let huYol = null, A = null, ana, yanki, gur, kapali = false, sahne = '', sonNota = 0, adim = 0, kusT = 0, dok = null, titre = null, mzVar = true, mz = null, mzY = null, mzCal = false;
  const r = (a, b) => a + Math.random() * (b - a), sec = a => a[Math.random() * a.length | 0];
  function kur(ctx) {
    A = ctx; const t = A.sampleRate;
    ana = A.createGain(); ana.gain.value = 1.9;
    const yum = A.createBiquadFilter(); yum.type = 'lowpass'; yum.frequency.value = 12500; yum.Q.value = .3;
    const sik = A.createDynamicsCompressor(); sik.threshold.value = -16; sik.ratio.value = 4; sik.attack.value = .004; sik.release.value = .2;
    ana.connect(yum); yum.connect(sik); const son = A.createWaveShaper(), eg = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = (i / 512 - 1) * 2, a = Math.abs(x); eg[i] = Math.sign(x) * (a < .6 ? a : .6 + .36 * Math.tanh((a - .6) / .36)); } son.curve = eg; const y2 = A.createGain(); y2.gain.value = .5; sik.connect(y2); y2.connect(son); son.connect(A.destination); huYol = son; // tepeler yumuşak kapanır, çatlamaz
    // ahşap odanın yumuşak yankısı
    const b = A.createBuffer(2, t * 1.5, t); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l = 0; for (let i = 0; i < d.length; i++) { l += ((Math.random() * 2 - 1) - l) * .32; d[i] = l * Math.pow(1 - i / d.length, 3.2); } }
    const k = A.createConvolver(); k.buffer = b; yanki = A.createGain(); yanki.gain.value = .55; yanki.connect(k); k.connect(ana); mz = A.createGain(); mzY = A.createGain(); mz.gain.value = mzY.gain.value = mzVar ? 1 : 0; mz.connect(ana); mzY.connect(yanki);
    gur = A.createBuffer(1, t * 2, t); const g = gur.getChannelData(0); for (let i = 0; i < g.length; i++) g[i] = Math.random() * 2 - 1; huB = null; S.hazir = kayitAc(A);
  }
  // --- kayıtlar: ad -> tamponlar. Baştaki boşluk atılır, aynı ses art arda gelmez ---
  const kayit = {}, sonK = {}; let kayitT = 0;
  function kayitAc(ctx) {
    if (kayitT || typeof KAYITLAR === 'undefined') return Promise.resolve(); kayitT = 1; const is = [];
    for (const ad in KAYITLAR) { kayit[ad] = []; KAYITLAR[ad].forEach((q, i) => { const h = atob(q), u = new Uint8Array(h.length); for (let j = 0; j < h.length; j++) u[j] = h.charCodeAt(j); is.push(new Promise(ok => { const bit = b => { if (b) { const d = b.getChannelData(0); let m = 0, j = 0; for (const v of d) m = Math.max(m, Math.abs(v)); while (j < d.length && Math.abs(d[j]) < m * .015) j++; kayit[ad][i] = { b, bas: Math.max(0, j / b.sampleRate - .002) }; } ok(); }; try { const p = ctx.decodeAudioData(u.buffer, bit, () => bit()); p && p.catch && p.catch(() => {}); } catch (e) { ok(); } })); }); }
    return Promise.all(is);
  }
  function cal(ad, t, k, o = {}) { // kayıt çal; hazır değilse null
    const l = (kayit[ad] || []).filter(Boolean); if (!l.length) return null; let i = o.no ?? (Math.random() * l.length | 0); if (l.length > 1 && o.no === undefined && i === sonK[ad]) i = (i + 1) % l.length; sonK[ad] = i; const q = l[i % l.length];
    const s = A.createBufferSource(), g = A.createGain(); s.buffer = q.b; s.playbackRate.value = (o.hiz || 1) * r(1 - (o.oy ?? .04), 1 + (o.oy ?? .04)); g.gain.value = k; let n = s; if (o.ust) { const f = A.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.ust; s.connect(f); n = f; } n.connect(g); if (o.hat) g.connect(o.hat); else cik(g, o.y ?? .12); s.start(t, q.bas); if (o.sure) { g.gain.setValueAtTime(k, t + o.sure); g.gain.linearRampToValueAtTime(0, t + o.sure + .08); s.stop(t + o.sure + .1); } return { s, g };
  }
  const zarf = (t, tepe, at, sus) => { const g = A.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(tepe, t + at); g.gain.exponentialRampToValueAtTime(.0001, t + at + sus); return g; };
  const cik = (n, y = .2) => { n.connect(mzCal ? mz : ana); if (y) { const g = A.createGain(); g.gain.value = y; n.connect(g); g.connect(mzCal ? mzY : yanki); } };
  function ton(f, t, tepe, at, sus, o = {}) { const v = A.createOscillator(), g = zarf(t, tepe, at, sus); v.type = o.tip || 'sine'; v.frequency.setValueAtTime(f, t); if (o.f2) v.frequency.exponentialRampToValueAtTime(o.f2, t + (o.kay || sus)); v.connect(g); cik(g, o.y); v.start(t); v.stop(t + at + sus + .05); }
  function hisir(t, sure, f, q, tepe, o = {}) { const s = A.createBufferSource(), b = A.createBiquadFilter(), g = zarf(t, tepe, o.at || .005, sure); s.buffer = gur; s.loop = true; b.type = o.tip || 'bandpass'; b.frequency.setValueAtTime(f, t); if (o.f2) b.frequency.exponentialRampToValueAtTime(o.f2, t + sure); b.Q.value = q; s.connect(b); b.connect(g); cik(g, o.y ?? .15); s.start(t, Math.random()); s.stop(t + sure + (o.at || 0) + .05); }
  const sim = () => A.currentTime + .005;
  const var_ = () => A && !kapali && !donuk; let donuk = false, nbS = -1, nbT = 0, tazele = 0;
  const S = {
    dokun() { if (!var_()) return; const t = sim(); if (cal('dokun', t, .6, { y: .05 })) return; ton(320, t, .12, .002, .07, { f2: 180 }); hisir(t, .03, 1400, 1, .05); },
    // --- çay ---
    dokBasla(su) { if (!var_() || dok) return; const t = sim(), s = A.createBufferSource(), b = A.createBiquadFilter(), b2 = A.createBiquadFilter(), g = A.createGain(), l = A.createOscillator(), lg = A.createGain(); const ak = kayit.akis && kayit.akis[0]; s.buffer = ak ? ak.b : gur; if (ak) { s.loopStart = ak.bas; s.loopEnd = ak.bas + 1.27; s.playbackRate.value = su ? .95 : 1.08; } s.loop = true; b.type = 'bandpass'; b.Q.value = ak ? .5 : 3.2; b.frequency.value = 600; b2.type = 'highpass'; b2.frequency.value = 300; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(su ? .36 : .3, t + .09); l.frequency.value = su ? 9 : 13; lg.gain.value = 90; l.connect(lg); lg.connect(b.frequency); s.connect(b); b.connect(b2); b2.connect(g); cik(g, .25); s.start(t); l.start(t); dok = { s, l, b, g, n: 0, ak }; },
    dokSeviye(v, hiz) { if (!dok) return; const t = A.currentTime; dok.b.frequency.setTargetAtTime(520 + 1500 * v * v + 420 * v, t, .06); dok.g.gain.setTargetAtTime(.19 + .16 * Math.min(1.6, hiz || 1), t, .05); if (dok.ak) dok.s.playbackRate.setTargetAtTime(.92 + .4 * v, t, .1); else if (t > dok.n) { dok.n = t + r(.045, .13); ton(r(420, 760) * (1 + v * 1.3), t, r(.015, .045), .004, r(.03, .07), { f2: r(700, 1300) * (1 + v), kay: .05, y: .3 }); } },
    dokBit() { if (!dok) return; const t = A.currentTime, d = dok; dok = null; d.g.gain.cancelScheduledValues(t); d.g.gain.setTargetAtTime(0, t, .04); d.s.stop(t + .3); d.l.stop(t + .3); if (var_() && !d.ak) for (let i = 0; i < 3; i++) ton(r(900, 1200), t + .1 + i * r(.08, .13), .05 - i * .012, .003, .06, { f2: 1700, kay: .05, y: .4 }); },
    damla(k = 1) { if (!var_()) return; const t = sim(), f = r(780, 940); ton(f, t, .055 * k, .003, .11, { f2: f * 1.9, kay: .06, y: .7 }); ton(f * 2.6, t + .012, .012 * k, .002, .16, { y: .6 }); },
    seker() { if (!var_()) return; const t = sim(); if (cal('sap', t, .32, { hiz: 1.25 })) { cal('porselen', t + .02, .16, { hiz: 1.5, no: 0 }); return; } hisir(t, .05, 1900, 1.2, .16); ton(520, t + .01, .11, .003, .12, { f2: 1150, kay: .07, y: .4 }); ton(2900, t, .03, .001, .12, { y: .4 }); },
    cam(k = 1) { if (!var_()) return; const t = sim(); if (cal('cam', t, .42 * k, { hiz: 1.12, y: .2 })) return; [2093, 3320, 4710, 6240].forEach((f, i) => ton(f * r(.995, 1.005), t, .07 * k / (i + 1), .001, .34 / (1 + i * .4), { y: .4 })); hisir(t, .02, 3800, 1, .06 * k); },
    kasik() { if (!var_()) return; const t = sim(); if (kayit.cam && kayit.cam[0]) { for (let i = 0; i < 5; i++) cal('cam', t + i * .12 + r(0, .02), r(.1, .18), { hiz: i % 2 ? 1.75 : 1.9, y: .2 }); return; } for (let i = 0; i < 6; i++) { const z = t + i * .105 + r(0, .014), f = i % 2 ? 2480 : 2760; [1, 2.31, 3.7].forEach((k, j) => ton(f * k * r(.99, 1.01), z, .045 / (j + 1), .001, .13, { y: .35 })); } },
    tepsi() { if (!var_()) return; const t = sim(); if (cal('tabak', t, .42)) return; [392, 611, 1048, 1533].forEach((f, i) => ton(f, t, .05 / (i + 1), .002, .5, { y: .5 })); },
    kepce() { if (!var_()) return; const t = sim(); if (cal('sap', t, .3, { hiz: .8 })) { cal('metal', t, .12, { no: 0, hiz: 1.2 }); return; } hisir(t, .16, 420, 1.1, .2, { f2: 900, at: .03, y: .3 }); [[0, 190, .16], [.07, 250, .12], [.15, 330, .08]].forEach(([d, f, k]) => ton(f * r(.95, 1.05), t + d, k, .006, .1, { f2: f * 1.9, kay: .07, y: .35 })); }, // kepçe kazana dalar
    // --- para ---
    para(n = 1, k = 1) { if (!var_()) return; const t = sim(); if (kayit.para && kayit.para[0]) { if (n >= 4) cal('avuc', t, .5 * k); for (let i = 0; i < Math.min(n, 3); i++) cal('para', t + i * r(.06, .1) + (n >= 4 ? .1 : 0), .42 * k, { oy: .07 }); return; } for (let i = 0; i < n; i++) { const z = t + i * r(.045, .085), f = r(2050, 2750); [1, 1.52, 2.17, 2.94].forEach((m, j) => ton(f * m, z, .06 * k / (1 + j * .7), .001, r(.07, .16), { y: .28 })); hisir(z, .016, 5200, 1.4, .06 * k); } },
    kagit() { if (!var_()) return; const t = sim(); if (cal('sayfa', t, .3, { hiz: 1.25 })) return; hisir(t, .13, 2600, .8, .12, { f2: 5200, at: .02 }); hisir(t + .1, .08, 4200, 1, .07); },
    // --- çarşı ---
    tikir(v) { if (!var_()) return; const t = sim(); if (cal('tahta', t, .38, { hiz: 1.1 + v * .35 })) return; hisir(t, .04, 900 + v * 500, 1.6, .13, { y: .3 }); ton(170 + v * 50, t, .08, .002, .06, { tip: 'triangle' }); },
    kepenk() { if (!var_()) return; const t = sim(); if (cal('kepenk', t, .4, { hiz: .9 })) { cal('kepenk', t + .12, .35, { hiz: .75 }); cal('kapan', t + .3, .42, { hiz: .85, y: .3 }); cal('metal', t + .31, .18, { no: 1, hiz: .7, y: .3 }); return; } for (let i = 0; i < 9; i++) { hisir(t + i * .028, .035, 800 + i * 90, 1.4, .16, { y: .4 }); } ton(98, t + .27, .5, .004, .34, { f2: 46, y: .5 }); hisir(t + .27, .2, 420, .7, .42, { y: .7 }); [310, 497, 742].forEach((f, i) => ton(f, t + .275, .06 / (i + 1), .002, .4, { tip: 'triangle', y: .6 })); },
    kepenkAc() { if (!var_()) return; const t = sim(); if (cal('mandal', t, .35, { no: 0 })) { cal('kepenk', t + .08, .4); cal('kepenk', t + .3, .36, { hiz: 1.15 }); return; } for (let i = 0; i < 12; i++) hisir(t + i * .045, .04, 1500 - i * 60, 1.4, .1, { y: .4 }); },
    kapi() { if (!var_()) return; const t = sim(); if (kayit.tahta && kayit.tahta[0]) { [0, .19, .37].forEach((d, i) => cal('tahta', t + d, [.4, .33, .44][i], { hiz: .82, y: .25 })); return; } [0, .17, .34].forEach(d => { ton(190, t + d, .3, .002, .09, { f2: 110, y: .5 }); hisir(t + d, .03, 900, 1, .14, { y: .5 }); }); },
    puf() { if (!var_()) return; { const t = sim(); if (cal('kumas', t, .34)) return; }  hisir(sim(), .22, 700, .8, .1, { f2: 1900, at: .03 }); },
    // --- gece, sayfa ---
    sayfa() { if (!var_()) return; const t = sim(); if (cal('sayfa', t, .5)) return; hisir(t, .34, 900, .7, .16, { f2: 4600, at: .08 }); hisir(t + .3, .09, 2400, 1, .12); },
    lamba() { if (!var_()) return; const t = sim(); if (cal('mandal', t, .3, { no: 1, hiz: .9 })) return; hisir(t, .3, 1200, .8, .2, { f2: 260, at: .03 }); ton(130, t + .02, .1, .01, .2, { f2: 70 }); },
    miyav() { if (!var_()) return; const t = sim(), v = A.createOscillator(), b = A.createBiquadFilter(), b2 = A.createBiquadFilter(), g = A.createGain(); if (cal('miyav', t, .4, { oy: .06, y: .2 })) return; v.type = 'sawtooth'; v.frequency.setValueAtTime(410, t); v.frequency.linearRampToValueAtTime(610, t + .14); v.frequency.linearRampToValueAtTime(380, t + .52); b.type = b2.type = 'bandpass'; b.Q.value = 5; b2.Q.value = 6; b.frequency.setValueAtTime(600, t); b.frequency.linearRampToValueAtTime(1250, t + .2); b.frequency.linearRampToValueAtTime(620, t + .5); b2.frequency.value = 2500; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.12, t + .09); g.gain.setValueAtTime(.12, t + .28); g.gain.exponentialRampToValueAtTime(.0001, t + .56); v.connect(b); v.connect(b2); b.connect(g); const g2 = A.createGain(); g2.gain.value = .25; b2.connect(g2); g2.connect(g); cik(g, .4); v.start(t); v.stop(t + .6); },
    // --- müritmetre: pirinç yay ---
    ibre(d) { if (!var_()) return; const t = sim(), f = d > 0 ? 980 : d < 0 ? 720 : 850; if (kayit.cam && kayit.cam[0]) { for (let i = 0; i < 3; i++) cal('cam', t + i * .06, .13 / (1 + i * .5), { hiz: .8 + (d > 0 ? .12 : d < 0 ? -.08 : 0) * i, oy: .01, y: .3 }); return; } for (let i = 0; i < 3; i++) ton(f * (d > 0 ? 1 + i * .12 : d < 0 ? 1 - i * .1 : 1), t + i * .055, .035 / (1 + i * .5), .001, .09, { y: .4 }); hisir(t, .02, 3400, 2, .03); },
    basamak() { if (!var_()) return; const t = sim(); if (cal('can', t, .34, { oy: 0, y: .4 })) { [0, 2, 4].forEach((n, i) => kanun(MAKAM[n + 2], t + .06 + i * .1, .07)); return; } [587, 882, 1481, 2217].forEach((f, i) => ton(f, t, .075 / (1 + i * .6), .003, 1 / (1 + i * .3), { y: .7 })); },
    // --- kuşlar ---
    serce() { if (!var_()) return; const t = sim(), f = r(3300, 4200), n = 2 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) ton(f * r(.94, 1.06), t + i * r(.09, .14), r(.012, .028), .008, .06, { f2: f * r(.7, 1.35), kay: .05, y: .7 }); },
    guvercin() { if (!var_()) return; const t = sim(); [[0, 330, .16], [.2, 390, .34], [.62, 330, .2]].forEach(([d, f, s]) => { ton(f, t + d, .045, .05, s, { f2: f * .88, y: .5 }); ton(f * 2, t + d, .008, .05, s, { f2: f * 1.8 }); }); },
    cirlak() { if (!var_()) return; const t = sim(), f = r(4100, 4500); for (let i = 0; i < 4; i++) ton(f, t + i * .055, .011, .008, .03, { y: .5 }); },
    sahne(s) { sahne = s; adim = 0; if (A) { sonNota = A.currentTime + (s === 'carsi' ? .3 : 1); kusT = A.currentTime + .5; } },
    sevinc() { if (!var_()) return; const t = sim(); [0, 2, 4].forEach((n, i) => kanun(MAKAM[n + 2], t + i * .09, .1)); },
    burus() { if (!var_()) return; const t = sim(); [3, 2, 0].forEach((n, i) => kanun(MAKAM[n] / 2, t + i * .12, .09)); },
  };
  // --- akşam: bendir, topluluğun mırıltısı, ney. gec: şu andan kaç saniye sonra duyulsun ---
  let sonNefes = null, huB = null;
  const gecikme = () => Math.min(.3, A.outputLatency || A.baseLatency || 0);
  S.saat = () => A && A.state === 'running' && !donuk ? A.currentTime - gecikme() : null; // duyulan sesin saati
  // iPhone bazen "çalıyor" deyip ses saatini durdurur (bildirim, kulaklık, arama). Her karede bakılır, durduysa ses yeniden uyandırılır.
  S.nabiz = () => {
    if (!A) return; const p = performance.now(); if (A.state !== 'running') { if (nbS >= 0 && p > tazele) { tazele = p + 1500; A.resume().catch(() => {}); } nbT = p; donuk = false; return; }
    if (A.currentTime !== nbS) { nbS = A.currentTime; nbT = p; if (donuk) { donuk = false; S.sahne(sahne); } return; }
    if (p - nbT > 200) { if (!donuk) { donuk = true; dok = null; } if (p - nbT > 900 && p > tazele) { tazele = p + 3000; A.suspend().then(() => A.resume()).catch(() => {}); } }
  };
  const ileri = g => Math.max(A.currentTime + .003, A.currentTime + g - gecikme());
  // zikir çalgıları ve makamları (dükkândan alınır). p: perdeler, c: ezgi cümleleri, alet: kim çalar
  let calgi = 'bendir', mk = 'ussak'; S.takim = (c, m) => { calgi = c; mk = m; };
  const MK = {
    hicaz: { p: [0, 1.15, 3.9, 5, 7, 8, 10, 12, 13.15, 15.9], c: [[[4, 1.4], [3, .5], [2, 1], [1, .5], [0, 1.6]], [[2, .9], [3, .5], [4, 1.2], [5, .5], [4, 1.3]], [[0, .6], [1, .5], [2, 1.5], [1, .6], [0, 1.4]], [[7, 1.2], [6, .5], [5, .5], [4, 1.6]]], alet: 'rebap' },
    rast: { p: [0, 2, 3.65, 5, 7, 9, 10.65, 12, 14, 15.65], c: [[[0, .5], [1, .5], [2, 1], [4, 1], [2, 1]], [[4, .5], [5, .5], [4, .5], [3, .5], [2, 1], [1, 1]], [[7, 1], [6, .5], [5, .5], [4, 1], [2, 1]], [[2, .5], [3, .5], [4, 1], [1, .5], [2, .5], [0, 1]]], alet: 'tambur' },
    segah: { p: [0, 1.4, 3.4, 5.4, 7.1, 8.4, 10.4, 12, 13.4, 15.4], c: [[[0, .5], [2, .5], [4, .5], [2, .5], [1, .5], [0, .5], [1, 1]], [[4, .5], [5, .5], [4, .5], [2, .5], [4, 1], [2, 1]], [[7, .5], [6, .5], [5, .5], [4, .5], [2, .5], [1, .5], [0, 1]], [[2, .5], [4, .5], [5, .5], [4, .5], [2, .5], [1, .5], [0, 1]]], alet: 'kanun' },
  };
  Object.assign(MK, {
    huseyni: { p: [0, 1.5, 3, 5, 7, 8.6, 10, 12, 13.5, 15], c: [[[4, 1], [5, .5], [4, .5], [3, .5], [2, .5], [3, .5], [4, 1.4]], [[7, 1.2], [6, .5], [5, .5], [4, .6], [5, .5], [4, 1.4]], [[4, .6], [3, .5], [2, .6], [1, .5], [0, 1.8]], [[0, .5], [2, .5], [4, 1.2], [5, .5], [4, 1.4]]], alet: 'ney' },
    nihavend: { p: [0, 2, 3, 5, 7, 8, 11, 12, 14, 15], c: [[[4, 1], [3, .5], [2, .5], [1, .5], [0, 1.5]], [[0, .5], [1, .5], [2, 1], [3, .5], [2, .5], [4, 1]], [[7, .5], [6, .5], [7, 1], [5, .5], [4, 1.5]], [[4, .5], [5, .5], [3, .5], [4, .5], [2, .5], [1, .5], [0, 1]]], alet: 'tambur' },
    saba: { p: [0, 1.5, 3, 4.2, 7, 8, 10, 12, 13, 15], c: [[[0, .6], [1, .6], [2, 1.2], [3, .6], [2, 1.6]], [[3, 1], [2, .5], [1, .5], [2, .5], [1, .5], [0, 1.6]], [[5, 1.2], [4, .5], [3, .5], [2, 1.6]], [[2, .6], [3, .6], [2, .6], [1, .6], [0, 1.8]]], alet: 'rebap' },
  });
  MK.dugun = { p: MK.rast.p, c: [[[4, .5], [4, .5], [5, .5], [4, .5], [3, .5], [2, .5], [1, 1]], [[2, .5], [3, .5], [4, 1], [5, .5], [4, .5], [3, .5], [2, .5]], [[7, .5], [7, .5], [6, .5], [5, .5], [4, .5], [3, .5], [4, 1]], [[4, .5], [3, .5], [2, .5], [1, .5], [0, 1], [2, .5], [0, .5]]], alet: 'kanun' };
  let yag = null; S.yagmur = ac => { if (yag) { const y = yag; yag = null; try { y.g.gain.setTargetAtTime(0, A.currentTime, .5); y.s.stop(A.currentTime + 2.5); } catch (e) {} } if (!ac || !var_()) return; const s = A.createBufferSource(), b = A.createBiquadFilter(), g = A.createGain(); s.buffer = gur; s.loop = true; b.type = 'lowpass'; b.frequency.value = 1500; g.gain.setValueAtTime(0, A.currentTime); g.gain.linearRampToValueAtTime(.035, A.currentTime + 1.5); s.connect(b); b.connect(g); cik(g, .2); s.start(); yag = { s, g }; };
  S.gok = () => { if (!var_()) return; const t = sim(); hisir(t + .15, 2.4, 130, .5, .5, { tip: 'lowpass', f2: 55, at: .12, y: .6 }); hisir(t + .1, .5, 420, .6, .16, { f2: 160, at: .02, y: .6 }); };
  S.alkis = () => { if (!var_()) return; const t = sim(); if (!cal('alkis', t, .4, { y: .25 })) S.sevinc(); };
  function rebap(f, t, s, k, once) { // yaylı, genizden
    const v = A.createOscillator(), g = A.createGain(), b1 = A.createBiquadFilter(), b2 = A.createBiquadFilter(), l = A.createOscillator(), lg = A.createGain(), g2 = A.createGain(); v.type = 'sawtooth'; v.frequency.setValueAtTime(once || f * .96, t); v.frequency.exponentialRampToValueAtTime(f, t + .14); l.frequency.value = 5.6; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .011, t + Math.min(s, .6)); l.connect(lg); lg.connect(v.frequency);
    b1.type = 'bandpass'; b1.frequency.value = 620; b1.Q.value = 1.6; b2.type = 'bandpass'; b2.frequency.value = 1350; b2.Q.value = 3; g2.gain.value = .5; v.connect(b1); v.connect(b2); b2.connect(g2); b1.connect(g); g2.connect(g); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.085 * k, t + .1); g.gain.setValueAtTime(.075 * k, t + Math.max(.12, s - .1)); g.gain.linearRampToValueAtTime(.0001, t + s + .1); cik(g, .7); for (const o of [v, l]) { o.start(t); o.stop(t + s + .15); }
  }
  const cumle = (m, z, sure, i, k) => { const Q = MK[m], C = Q ? Q.c : NEY, P = Q ? Q.p.map(n => RE * Math.pow(2, n / 12)) : MAKAM, L = C[i % C.length], top = L.reduce((a, q) => a + q[1], 0); let u = z, on = 0; for (const [n, s] of L) { const d = s / top * sure, f = P[n]; if (!Q || Q.alet === 'ney') ney(f, u, d, .62 * k, on); else if (Q.alet === 'rebap') rebap(f, u, d, k, on); else if (Q.alet === 'tambur') { kanun(f / 2, u, .085 * k); if (d > .5) kanun(f / 2, u + d / 2, .05 * k); kanun(P[0] / 2, u + .012, .025 * k); } else { kanun(f, u, .07 * k); if (d > .3) { kanun(f, u + d / 2, .045 * k); kanun(f * 2, u + d / 2, .02 * k); } } on = f; u += d; } };
  S.tadim = m => { if (var_()) cumle(m, A.currentTime + .05, 3, 0, 1); };
  S.halile = () => { if (!var_()) return; const t = A.currentTime + .002; cal('zil', t, .55, { hiz: .9, oy: .01, y: .3 }); cal('zil', t + .012, .3, { hiz: 1.13, oy: .01, y: .3 }); };
  S.dene = c => { const e = calgi; calgi = c; if (c === 'halile') S.halile(); else [0, .3, .45, .6].forEach((d, i) => setTimeout(() => { calgi = c; S.bendir(i !== 1 && i !== 2, .9); calgi = e; }, d * 1000)); calgi = e; };
  S.bendir = (dum, k = 1) => { if (!var_()) return; const t = A.currentTime + .002; if (sahne === 'zikir') S.huCekil(); if (calgi === 'kasik') { cal('tahta', t, (dum ? 1.35 : .85) * k, { hiz: dum ? 1.7 : 2.1, oy: .02, y: .2 }); cal('tahta', t + .055, (dum ? .85 : .5) * k, { hiz: 2.3, oy: .03, y: .2 }); if (dum) ton(620, t, .05 * k, .001, .05, { f2: 480, y: .3 }); return; } if (calgi === 'nevbe') { cal('deri', t, (dum ? .5 : .34) * k, { no: 0, hiz: dum ? 1.35 : 1.8, y: .35 }); ton(dum ? 236 : 330, t, (dum ? .3 : .16) * k, .001, .2, { f2: dum ? 190 : 285, y: .5 }); hisir(t, .02, 2600, 1.2, .1 * k); return; } if (calgi === 'mazhar') { for (const [q, z] of [[0, 1.7], [.035, 2], [.075, 2.3]]) cal('zil', t + q, .07 * k, { hiz: z, y: .25, sure: .14 }); if (dum) { ton(78, t, .55 * k, .003, .5, { f2: 58, y: .5 }); ton(156, t, .2 * k, .002, .2, { f2: 120, y: .4 }); cal('deri', t, .5 * k, { no: 0, hiz: .82, y: .35 }); } else cal('kasnak', t, .3 * k, { hiz: .85, y: .3 }); return; } if (calgi === 'kudum') { cal('deri', t, (dum ? .6 : .3) * k, { no: 0, hiz: dum ? .8 : 1.35, y: .35 }); ton(dum ? 92 : 168, t, (dum ? .5 : .2) * k, .002, dum ? .42 : .2, { f2: dum ? 66 : 132, y: .5 }); ton(dum ? 184 : 330, t, .14 * k, .002, .16, { f2: dum ? 150 : 280, y: .4 }); return; } if (calgi === 'zilli') { cal('zil', t, (dum ? .16 : .1) * k, { hiz: 2.1, y: .2, sure: .1 }); cal('zil', t + .03, .08 * k, { hiz: 2.5, y: .2, sure: .06 }); } if (dum) cal('deri', t, .42 * k, { no: 0, y: .3 }); cal('kasnak', t, dum ? .12 * k : .3 * k, { y: .3 }); bendir(t, dum, dum ? 2.5 * k : 2.2 * k); if (dum) { ton(208, t, .17 * k, .002, .16, { f2: 150, y: .5 }); for (let i = 0; i < 3; i++) hisir(t + .012 + i * .014, .03, 5200, 2.4, .018 * k); } };
  S.bendirPlan = (g, dum, k) => { if (!var_()) return; if (dum) cal('deri', ileri(g), .34 * k, { no: 1, y: .3 }); bendir(ileri(g), dum, k * (dum ? 1 : 1.5)); };
  S.neyPlan = (g, bt, i, k) => { if (var_()) cumle(mk, ileri(g), bt * 3.8, i >> 2, k); };
  // zikrin arkasındaki nefes: iki kalabalık, iki ses düzeyi. a: üç beş kişi, fısıltıya yakın; c: bütün halka. Vurdukça L yükselir, c öne çıkar.
  // Nefesin yolu çalgıdan ayrıdır: bastırıcıya girmez, davulun kalın sesine yer açar (190 Hz altı kesilir), insan sesinin bandı öne çıkar. Vurunca bir an çekilir.
  const huKur = () => { if (huB) return huB; const a = A.createGain(), c = A.createGain(), y = A.createGain(), alt = A.createBiquadFilter(), on = A.createBiquadFilter(), ust = A.createBiquadFilter(), cek = A.createGain(), g = A.createGain(); a.gain.value = c.gain.value = 0; y.gain.value = .3; alt.type = 'highpass'; alt.frequency.value = 190; on.type = 'peaking'; on.frequency.value = 820; on.Q.value = .8; on.gain.value = 5; ust.type = 'lowpass'; ust.frequency.value = 5200; g.gain.value = kapali ? 0 : 1.25; a.connect(alt); c.connect(alt); alt.connect(on); on.connect(ust); ust.connect(cek); cek.connect(g); g.connect(huYol); cek.connect(y); y.connect(yanki); return huB = { a, c, cek, g }; };
  S.huCekil = () => { if (!A || !huB) return; const g = huB.cek.gain, t = A.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(.6, t, .006); g.setTargetAtTime(1, t + .07, .07); };
  S.huSeviye = L => { if (!A) return; const h = huKur(), t = A.currentTime; h.a.gain.setTargetAtTime(L <= 0 ? 0 : .2 + .22 * L, t, .15); h.c.gain.setTargetAtTime(L <= 0 ? 0 : .44 * Math.pow(L, 1.4), t, .15); };
  S.huPlan = (g, i, bt, L) => { // i: ölçüdeki vuruş. 0 ve 2: hu. Arada nefes alınır; ses yükselince aradaki vuruşlar da dolar.
    if (!var_()) return; const h = huKur(), t = ileri(g) + .05, z = Math.min(1.12, Math.max(.94, .78 / bt)); // davulun hemen ardından
    if (i % 2 === 0) { const k = i % 4 ? .82 : 1; cal('huAz', t, .8 * k, { hat: h.a, hiz: z, oy: .015 }); cal('huCok', t, k, { hat: h.c, hiz: z, oy: .012 }); }
    else { if (L > .62) cal('huCok', t, .42, { hat: h.c, hiz: z * 1.03, oy: .015, sure: bt * .45 }); cal('al', t + bt * .42, .5, { hat: h.a, oy: .08 }); }
  };
  S.nefes = sure => { if (!var_()) return; const h = huKur(); sonNefes = cal('huUzun', A.currentTime + .004, .95, { hat: h.c, oy: .01, sure }); }; // uzun tane: hep birlikte uzayan hu
  S.nefesBit = () => { if (!sonNefes) return; const t = A.currentTime; try { sonNefes.g.gain.cancelScheduledValues(t); sonNefes.g.gain.setTargetAtTime(0, t, .12); } catch (e) {} sonNefes = null; };
  S.laf = () => { if (!var_()) return; const t = sim(), f = r(150, 205); ton(f, t, .05, .012, r(.05, .1), { tip: 'triangle', f2: f * r(.85, 1.2), y: .25 }); ton(f * r(3.4, 5), t, .012, .01, .05, { y: .2 }); }; // sohbetin mırıl mırıl sesi
  // --- ezgi: uşşak tadında dizi, ney ve kanun; cümleler bu oyun için yazıldı ---
  const RE = 293.66, MAKAM = [0, 1.5, 3, 5, 7, 8, 10, 12, 13.5, 15].map(n => RE * Math.pow(2, n / 12));
  function ney(f, t, s, k = 1, once) {
    const v = A.createOscillator(), v2 = A.createOscillator(), g = A.createGain(), g2 = A.createGain(), lf = A.createOscillator(), lg = A.createGain(), n = A.createBufferSource(), b = A.createBiquadFilter(), ng = A.createGain();
    v.type = 'sine'; v2.type = 'triangle'; const f0 = once || f * .97; [[v, 1], [v2, 2]].forEach(([o, m]) => { o.frequency.setValueAtTime(f0 * m, t); o.frequency.exponentialRampToValueAtTime(f * m, t + .11); });
    lf.frequency.value = 5.1; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .009, t + Math.min(s, .7)); lf.connect(lg); lg.connect(v.frequency); lg.connect(v2.frequency);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.062 * k, t + .13); g.gain.setValueAtTime(.062 * k, t + Math.max(.14, s - .15)); g.gain.linearRampToValueAtTime(.0001, t + s + .12); g2.gain.value = .16;
    n.buffer = gur; n.loop = true; b.type = 'bandpass'; b.frequency.value = f * 2; b.Q.value = 5; ng.gain.value = .55; n.connect(b); b.connect(ng); ng.connect(g); v.connect(g); v2.connect(g2); g2.connect(g); cik(g, .9);
    [v, v2, lf, n].forEach(o => { o.start(t); o.stop(t + s + .2); });
  }
  function kanun(f, t, k) { if (cal('kanun', t, k * 3.2, { hiz: f / 293.66, oy: .0015, y: .3 })) return; ton(f, t, k, .002, .9, { tip: 'triangle', y: .5 }); ton(f * 2.003, t, k * .4, .001, .5, { y: .4 }); ton(f * 3.01, t, k * .16, .001, .25); hisir(t, .015, 3000, 1, k * .4); }
  function bendir(t, dum, k = 1) { if (dum) { ton(104, t, .26 * k, .003, .34, { f2: 72, y: .45 }); hisir(t, .1, 260, .8, .09 * k, { y: .3 }); } else { ton(236, t, .06 * k, .002, .09, { f2: 190, y: .4 }); hisir(t, .05, 1900, 1.1, .055 * k, { y: .4 }); } }
  const NEY = [[[4, 1.2], [3, .4], [2, .5], [1, .5], [0, 1.6]], [[0, .5], [2, .5], [3, .9], [4, 1.5]], [[7, 1.1], [6, .4], [5, .4], [4, 1.4]], [[3, .7], [4, .4], [3, .4], [2, .6], [0, 1.5]], [[4, .5], [5, .4], [4, .4], [3, .5], [1, .5], [0, 1.8]]];
  const KAN = [[0, 2, 3, 4], [4, 3, 2, 3], [7, 6, 4, 5], [3, 2, 1, 0], [4, 6, 7, 6], [2, 3, 1, 0]];
  const muz = f => { mzCal = true; try { f(); } finally { mzCal = false; } };
  function ezgi() { // her karede çağrılır, ileriyi çalar
    if (!var_() || A.state !== 'running') return; const t = A.currentTime;
    if (sahne === 'sabah' || sahne === 'sayfa') { if (t > kusT) { Math.random() < .72 ? S.serce() : S.guvercin(); kusT = t + r(1.4, 4.2); } if (mzVar && t > sonNota) muz(() => { let z = t + .1, on = 0; for (const [n, s] of sec(NEY)) { ney(MAKAM[n], z, s, .8, on); on = MAKAM[n]; z += s; } sonNota = z + r(3.5, 6); }); }
    else if (sahne === 'gece') { if (t > kusT) { S.cirlak(); kusT = t + r(.7, 1.7); } if (mzVar && t > sonNota) muz(() => { let z = t + .1, on = 0; for (const [n, s] of sec(NEY)) { const f = MAKAM[n] / 2; ney(f, z, s * 1.35, .95, on); on = f; z += s * 1.35; } bendir(z + .1, 1, .5); sonNota = z + r(4, 7); }); }
    else if (sahne === 'carsi') { const v = .29; if (mzVar) muz(() => { while (sonNota < t + .25) { const a = adim % 8, o = adim >> 3; if (a === 0 || a === 4) bendir(sonNota, 1, .72); if (a === 1 || a === 3 || a === 6) bendir(sonNota, 0, .8); if (a % 2 === 0 && o % 4 !== 3) kanun(MAKAM[KAN[(o * 5 + (o >> 2)) % 6][a >> 1]], sonNota, .05); if (a === 7 && o % 2) kanun(MAKAM[4], sonNota, .03); adim++; sonNota += v; } }); if (t > kusT) { S.serce(); kusT = t + r(5, 11); } }
  }
  return Object.assign(S, {
    ezgi, kur,
    uyan() { try { if (A && donuk && performance.now() - nbT > 2500) { A.close().catch(() => {}); A = null; dok = null; sonNefes = null; donuk = false; nbS = -1; } if (!A) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; kur(new C()); S.sahne(sahne); } if (A.state !== 'running') A.resume().catch(() => {}); } catch (e) {} },
    sustur(k) { kapali = k; if (k) S.dokBit(); if (ana) ana.gain.setTargetAtTime(k ? 0 : 1.9, A.currentTime, .03); if (huB) huB.g.gain.setTargetAtTime(k ? 0 : 1.25, A.currentTime, .03); }, sessiz: () => kapali,
    muzik(k) { mzVar = k; if (A) { for (const g of [mz, mzY]) g.gain.setTargetAtTime(k ? 1 : 0, A.currentTime, .06); if (k) S.sahne(sahne); } }, muzikVar: () => mzVar,
    durum: () => A && A.state, uyut() { S.dokBit(); if (A && A.state === 'running') A.suspend().catch(() => {}); },
  });
})();
if (typeof module !== 'undefined') module.exports = Ses;
