// Oyunun İngilizcesi: kaynak dosyalardaki Türkçe yazıları dil/en.json'daki karşılıklarıyla değiştirip en/ klasörüne yazar.
// Kaynak hep Türkçe dosyalardır; en/ elle değiştirilmez. Türkçe bir yazı eklenince ya da değişince: en.json'a karşılığını yaz, sonra
//   npm i --prefix /tmp/dil acorn acorn-walk && NODE_PATH=/tmp/dil/node_modules node dil/uret.js
// Karşılığı olmayan yazı Türkçe kalır ve burada listelenir.
const fs = require('fs'), path = require('path'), ac = require('acorn'), w = require('acorn-walk'), KOK = path.join(__dirname, '..'), C = JSON.parse(fs.readFileSync(path.join(__dirname, 'en.json')));
const F = fs.readFileSync(path.join(KOK, 'index.html'), 'utf8').match(/DOSYA = '([^']+)'/)[1].split(' ').filter(f => !/^(harita|kalem|kayitlar)$/.test(f));
const KISA = { sabah: 'morning', gece: 'night', uyum: 'harmony', tane: 'beads', halile: 'cymbals', dinle: 'listen', sor: 'ask', 'yine dinle': 'again', kandil: 'candles', ikindi: 'afternoon', yemeni: 'curly slippers', kundura: 'shoes', bot: 'ankle boots', terlik: 'slippers', akşam: 'evening', bir: 'one', iki: 'two' }; // başka yerde anahtar olarak da geçen kısa sözler, yalnız ekrana yazıldıkları yerde çevrilir
const metin = s => /[A-Za-zÇĞİÖŞÜçğıöşüâîû]{2,}/.test(s) && (/[ÇĞİÖŞÜçğıöşüâ]/.test(s) || / /.test(s.trim()) || /^[A-ZÇĞİÖŞÜ][a-zçğıöşü]+/.test(s)) && !/^(#|rgba|@|\d+px)|\{f:|^[\d\s,.*-]+$/.test(s);
fs.mkdirSync(path.join(KOK, 'en'), { recursive: true }); const eksik = []; let n = 0;
for (const f of F) {
  const s = fs.readFileSync(path.join(KOK, f + '.js'), 'utf8'), D = [];
  const ekran = (n, A) => A.some((p, i) => (p.type === 'CallExpression' && p.callee.name === 'yaz' && p.arguments[0].start <= n.start && p.arguments[0].end >= n.end && A[i + 1] !== undefined && !(A.slice(i + 1).some(q => q.type === 'BinaryExpression'))) || (p.type === 'VariableDeclarator' && ['GUNLER', 'AK_T'].includes(p.id.name)) || (p.type === 'CallExpression' && p.callee.object && p.callee.object.name === 'Ust' && p.arguments[3] === n) || (p.type === 'VariableDeclarator' && p.id.name === 'w' && !A.slice(i + 1).some(q => q.type === 'BinaryExpression') && ['dinle', 'sor', 'yine dinle'].includes(n.value)) || (p.type === 'ArrayExpression' && p.elements.some(e => e && e.value === 'üç')));
  w.ancestor(ac.parse(s, { ecmaVersion: 2022 }), {
    Literal(d, _, A) { const p = A[A.length - 2]; if (typeof d.value !== 'string' || (p.type === 'Property' && p.key === d)) return; const v = C.duz[d.value]; if (v) D.push([d.start, d.end, JSON.stringify(v)]); else if (KISA[d.value] && ekran(d, A)) D.push([d.start, d.end, JSON.stringify(KISA[d.value])]); else if (v === undefined && metin(d.value)) eksik.push(f + ': ' + d.value); },
    TemplateLiteral(d) { const h = s.slice(d.start, d.end), v = C.kalip[h]; if (v) D.push([d.start, d.end, v]); else if (v === undefined && metin(d.quasis.map(q => q.value.cooked).join('§'))) eksik.push(f + ': ' + h); },
  });
  D.sort((a, b) => a[0] - b[0]); let o = '', k = 0; for (const [a, b, v] of D) { if (a < k) continue; o += s.slice(k, a) + v; k = b; n++; } o += s.slice(k); // iç içe kalıplarda dıştaki geçerli
  ac.parse(o, { ecmaVersion: 2022 }); fs.writeFileSync(path.join(KOK, 'en', f + '.js'), o);
}
console.log(`${F.length} dosya, ${n} yazı`, eksik.length ? 'EKSİK:\n' + eksik.join('\n') : 'eksik yok'); if (eksik.length) process.exitCode = 1;
