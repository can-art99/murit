// DENGE SAYILARI. Oyunun bütün rakamları burada; değiştirip sayfayı yenilemek yeter.
const AYAR = {
  gunSayisi: 14,
  cay: {
    renk: { acik: { ad: 'Açık', dem: .18 }, tavsan: { ad: 'Tavşan kanı', dem: .34 }, demli: { ad: 'Demli', dem: .52 } }, // dem: bardağın ne kadarı dem olacak
    dolu: .84, tasma: .965,              // su çizgisi ve taşma sınırı
    demHizi: .20, suHizi: .30,           // saniyede dolan pay
    iyi: .05, orta: .115,                // çizgiden sapma payı
    bahsis: { iyi: 10, orta: 5, kotu: 0 }, zenginEk: 10, tokEk: 5, // tokEk: dün kazan kaynadıysa
    aceleEk: 10,                         // acelesi olan ilk çayı alırsa
  },
  // KADRO: kim ne zaman açılır. gunden: hangi günden sonra gelir, mm: müritmetrenin hangi bölgelerinde gelir ([en az, en çok], 0-4; yoksa hep).
  // Yeni kişi eklemek: buraya satır, sozler.js'ye sözleri, cizim/ içine resmi.
  misafirler: { ruya: { gunden: 1 }, zengin: { gunden: 1 }, genc: { gunden: 1 }, teyze: { gunden: 2 }, postaci: { gunden: 2 }, balikci: { gunden: 4 }, ogretmen: { gunden: 6 }, mufettis: { gunden: 9 }, simitci: { gunden: 3 }, sofor: { gunden: 4 }, hemsire: { gunden: 5 }, pehlivan: { gunden: 7 }, bekci: { gunden: 8 } },
  esnaflar: { baharat: { ad: 'Baharatçı', gunden: 1 }, manav: { ad: 'Manav', gunden: 1 }, terzi: { ad: 'Terzi', gunden: 1 }, saat: { ad: 'Saatçi', gunden: 3 }, berber: { ad: 'Berber', gunden: 5 }, kasap: { ad: 'Kasap', gunden: 8 } },
  adlar: { ruya: 'Rüyacı dede', zengin: 'Zengin bey', genc: 'Genç', teyze: 'Teyze', postaci: 'Postacı', balikci: 'Balıkçı', ogretmen: 'Öğretmen', mufettis: 'Müfettiş', simitci: 'Simitçi', sofor: 'Şoför', hemsire: 'Hemşire', pehlivan: 'Pehlivan', bekci: 'Bekçi', kedi: 'Kedi' },
  // ilk günlerin elle dizilmiş programı; liste bitince kadrodan sırayla seçilir
  gelenler: [['ruya', 'zengin', 'genc'], ['teyze', 'postaci', 'ruya'], ['simitci', 'zengin', 'genc'], ['balikci', 'sofor', 'ruya'], ['hemsire', 'zengin', 'postaci'], ['ogretmen', 'genc', 'simitci'], ['pehlivan', 'ogretmen', 'zengin'],
    ['bekci', 'balikci', 'teyze'], ['mufettis', 'zengin', 'sofor'], ['genc', 'ruya', 'hemsire'], ['pehlivan', 'postaci', 'zengin'], ['mufettis', 'simitci', 'bekci'], ['teyze', 'ruya', 'sofor'], ['zengin', 'pehlivan', 'genc']],
  // MÜRİTMETRE: 0-100 arası gizli sayı, ekranda yalnız ibre ve basamak adı görünür
  mm: {
    bas: 50, uc: .1, yokus: 1.5, inis: 1.1,                                   // başlangıç; uçlara yaklaştıkça adımlar küçülür (uc: en küçük pay, yokus / inis: büyükse yukarıdaki / aşağıdaki ünvanlar daha zor)
    iyiCay: .25, rica: .2, selam: .8, israrVurus: -.2, kepenk: -2, // o anda oynatanlar
    gece: 4, pay: { kazan: .8, fakir: .9, tamir: .25, cep: -2.3 },   // gece: bütün para tek yere giderse ibrenin oynayacağı pay
    // esik: bu sayıdan başlar. zarf: zengin beyin zarfı, sabir: ısrar ederken esnafın sabrı kaç katı, ek: ricada esnafın kendiliğinden eklediği, bahsis: her bahşişe ek,
    // halka: her akşam kendiliğinden gelen (eksiyse giden) kişi, bolge: sözlerin ve resimlerin baktığı beş bölge (0 en kurnaz, 4 en gönlü bol)
    basamak: [
      { ad: 'Fırıldak', esik: 0, zarf: 120, sabir: 1.3, ek: 0, bahsis: 0, halka: -3, bolge: 0, renk: '#7b2f8f' },
      { ad: 'Köşe Dönen', esik: 14, zarf: 90, sabir: 1.2, ek: 0, bahsis: 0, halka: -2, bolge: 0, renk: '#c23a8a' },
      { ad: 'Uyanık', esik: 24, zarf: 60, sabir: 1.12, ek: 0, bahsis: 0, halka: -1, bolge: 1, renk: '#e8663a' },
      { ad: 'Acemi', esik: 34, zarf: 30, sabir: 1.05, ek: 0, bahsis: 0, halka: 0, bolge: 2, renk: '#f2b632' },
      { ad: 'Çırak', esik: 44, zarf: 0, sabir: 1, ek: 0, bahsis: 0, halka: 1, bolge: 2, renk: '#3d63c4' },
      { ad: 'Kalfa', esik: 52, zarf: 0, sabir: 1, ek: 5, bahsis: 0, halka: 1, bolge: 2, renk: '#4aa7dc' },
      { ad: 'Mürit', esik: 60, zarf: 0, sabir: 1, ek: 10, bahsis: 0, halka: 2, bolge: 3, renk: '#2a9c96' },
      { ad: 'Derviş', esik: 74, zarf: 0, sabir: 1, ek: 15, bahsis: 5, halka: 2, bolge: 4, renk: '#7ab648' },
      { ad: 'Gönül Ehli', esik: 88, zarf: 0, sabir: 1, ek: 20, bahsis: 10, halka: 3, bolge: 4, renk: '#f0728c' },
    ],
  },
  ilkSiparis: [['tavsan', 2], ['demli', 3], ['acik', 1]],
  carsi: {
    keyif: 15,                                          // günün keyifli esnafı ricaya kaç ₺ ekler
    hak: 3,                                             // günde kaç dükkâna uğranır (bisikletle bir fazla)
    keseRica: 45, keseIsrar: 32, keseGun: 34, keseTaban: .3, // esnafın kasası: verdikçe incelir, her gün biraz dolar
    guvenBas: 60,
    ricaTaban: 14, ricaCarpan: .42, ricaGuven: 4,      // rica: taban + güven × çarpan
    gonulden: 75, gonuldenEk: 15,                       // güven bu kadarsa kendiliğinden ekler
    israrPara: 10, israrAra: .27,                       // basılı tutarken düşen para ve arası
    sabirTaban: 1.3, sabirCarpan: .028,                 // sabır süresi: taban + güven × çarpan (sn)
    israrGuven: 8, israrGuvenEk: 18, kepenkGuven: 34, kepenkGun: 1,
    kapaliEsik: 26, calSans: .7, calGuven: 3, selamGuven: 14,
  },
  // YOLLAR: her pay kendi yolunu açar. [toplam para, ad, ne işe yarar]
  yol: {
    kazan: [[150, 'Büyük kepçe', 'Güzel çaya bahşiş +5 ₺'], [800, 'Mahalle sofrası', 'Her sabah kavanozda 25 ₺'], [2000, 'Taşan kazan', 'Esnaf sana daha çok güvenir'], [2600, 'Bakır tabaklar', 'Artan her tabak 10 ₺ eder'], [3400, 'İkinci kazan', 'Her sabah kavanozda 25 ₺ daha'], [4400, 'Aşevi', 'Halkaya her akşam bir kişi fazla gelir'],
      [5600, 'Taş ocak', 'Her sabah kavanozda 35 ₺ daha'], [6800, 'Bal küpü', 'Güzel çaya bahşiş 5 ₺ daha'], [8200, 'Kış turşusu', 'Artan her tabak 15 ₺ eder'], [9700, 'Komşu bostanı', 'Esnafın güveni her gece artar'], [11300, 'Üçüncü kazan', 'Halkaya her akşam bir kişi daha gelir'], [13100, 'Mahalle şenliği', 'Her sabah kavanozda 60 ₺ daha']],
    fakir: [[60, 'Ayakkabı', 'Genç daha çok bahşiş bırakır'], [600, 'Bisiklet', 'Günde bir dükkân fazla'], [1700, 'İmece', 'İnen kepenk ertesi gün açılır'], [2300, 'Kışlık mont', 'Her bahşişe 5 ₺ eklenir'], [3100, 'İkinci bisiklet', 'Günde bir dükkân daha'], [4100, 'Mahalle okulu', 'Esnafın güveni her gece artar'],
      [5300, 'Dikiş atölyesi', 'Her bahşişe 5 ₺ daha eklenir'], [6500, 'Oyun parkı', 'Müritmetre her gece biraz yükselir'], [7900, 'Ücretsiz berber', 'Esnafın güveni daha da artar'], [9400, 'Okuma bursu', 'Ricaya 10 ₺ eklenir'], [11000, 'Sıcak yuva', 'Halkaya her akşam bir kişi gelir'], [12800, 'İyilik vakfı', 'Her bahşişe 10 ₺ daha eklenir']],
    tamir: [[100, 'Dam', 'Artık damlamaz'], [450, 'Boya', 'Ricaya 5 ₺ eklenir'], [1200, 'Çeşme', 'Çayı tutturmak kolaylaşır'], [1800, 'Kandil dizisi', 'Zikirde vuruşu tutturmak kolaylaşır'], [2600, 'Gül bahçesi', 'Ricaya 10 ₺ daha eklenir'], [3600, 'Kubbe', 'Zikir müritmetreyi daha çok iter'],
      [4800, 'Şadırvan', 'Çayı tutturmak daha da kolaylaşır'], [6000, 'Ahşap balkon', 'Ricaya 10 ₺ daha eklenir'], [7400, 'Saat kulesi', 'Esnaf ısrara daha uzun dayanır'], [8900, 'Yeni minderler', 'Halkaya her akşam bir kişi gelir'], [10500, 'Kitaplık', 'Zikir müritmetreyi daha da çok iter'], [12300, 'Fenerli yol', 'Güzel zikirde bir kişi daha gelir']],
    cep: [[150, 'Yeni hırka', 'Zengin bey 60 ₺ zarf verir'], [800, 'Avize', 'Zarf 100 ₺ olur'], [1700, 'Tavus kuşu', 'Bakan bir daha bakar'], [2600, 'Altın semaver', 'Zarf 150 ₺ olur'], [3600, 'Kadife koltuk', 'Zengin bey her sabah gelir'], [5000, 'Saltanat kayığı', 'Zarf 220 ₺ olur'],
      [6200, 'İpek perde', 'Zarf 250 ₺ olur'], [7400, 'Altın tepsi', 'Her bahşişe 5 ₺ eklenir'], [8900, 'Süslü fayton', 'Zarf 290 ₺ olur'], [10500, 'Eskici ahbabı', 'Eskicide her şey onda bir ucuz'], [12300, 'Yazlık köşk', 'Zarf 340 ₺ olur'], [14300, 'Kendi heykelin', 'Zarf 400 ₺ olur, güvercinler de sever']],
  },
  // yol bitince her 'ara' lirada bir yıldız gelir; yol hiç bitmez
  yildiz: { ara: 1200, iyi: ['Hayır yıldızı', 'Her sabah kavanozda 5 ₺ daha'], cep: ['Şan yıldızı', 'Zarfa 10 ₺ eklenir'] },
  sofra: { esik: 30, enCok: 8, acik: 2, kepce: 2, dok: .42, satis: 5, tok: .4, ac: -.4 }, // dün kazana en az esik konduysa öğlen sofra kurulur. enCok tabak herkesi doyurur, azsa en çok acik tabak eksik kalır. kepce: bir kepçe kaç tabak doldurur, dok: bir tabak kaç saniyede dolar, satis: herkes doyunca artan tabağın parası
  dilek: { para: 25 },
  // AKŞAM: gunden: hangi günden sonra kurulur. bas: ilk halka kaç kişi. durak: [kişi, ad, ne işe yarar]
  halka: {
    gunden: 2, bas: 5, esnafGuven: 58,
    durak: [[12, 'Ortak sofra', 'her sabah kavanoza 15 ₺'], [22, 'Esnaf halkada', 'esnafın güveni her gece artar'], [33, 'Tesbih tamam', 'zikir müritmetreyi daha çok yükseltir'], [50, 'Kalabalık avlu', 'her sabah kavanoza 30 ₺ daha'], [120, 'Dolup taşan avlu', 'her sabah kavanoza 40 ₺ daha'], [160, 'Komşu mahalle', 'ricaya 10 ₺ eklenir'], [220, 'Bütün çarşı', 'zikir müritmetreyi daha da çok yükseltir'], [300, 'Şehir duydu', 'her sabah kavanoza 80 ₺ daha']],
    enCok: 999,
    zikir: { mm: 1.7, guven: 1.5, kavanozMm: -1.4, para: 25, kisiPara: 3 },   // mm: hepsi tutarsa. kavanoz ortadaysa para + kişi × kisiPara
    sohbet: { icten: .55, guldur: .3, ovun: -.8, para: 20 },                 // söz başına
  },
  // ÖZEL GÜNLER: hangi günde ne var. sure: saniye, tur: kaç tam karıştırma, damla: kaç damla düşer (saglam: dam onarılmışsa)
  ozel: { gun: { 4: 'kandil', 6: 'pazar', 8: 'asure', 10: 'firtina', 12: 'dugun' }, kandil: { sure: 26, iyi: 18, orta: 9, mm: 2 }, asure: { tur: 3, kase: 40, guven: 6, mm: 2, yemek: 60 }, firtina: { damla: 22, saglam: 14, mm: 1.8 }, dugun: { para: 60, paraEk: 90, guven: 5, mm: 1.5 } },
  // ESKİCİ: her gün üç parça getirir. f: fiyat, gun: en erken gün, mm: alınca müritmetreye (gösterişli olan düşürür)
  dukkan: { gunden: 2, mal: [
    { id: 'kudum', tur: 'calgi', ad: 'Kudüm', f: 220, t: 'Uzun taneyi erken bıraksan da sayılır' }, { id: 'zilli', tur: 'calgi', ad: 'Zilli def', f: 160, t: 'Üst üste sekiz vuruş müritmetreyi iter' }, { id: 'halile', tur: 'calgi', ad: 'Halile', f: 280, gun: 4, t: 'Zikirde bir kez vur, uyum toplansın' },
    { id: 'ney', tur: 'calgi', ad: 'Ney', f: 0, hep: 1, t: 'Üfledikçe sürer' }, { id: 'rebap', tur: 'calgi', ad: 'Rebap', f: 240, gun: 3, t: 'Yayı çektikçe ağlar. Müritmetreyi iter' }, { id: 'tambur', tur: 'calgi', ad: 'Tambur', f: 210, t: 'Mızrapla, tok sesli. Esnaf durup dinler' }, { id: 'kanun', tur: 'calgi', ad: 'Kanun', f: 280, gun: 5, t: 'Parlak telli. Vuruşu tutturmak kolay' },
    { id: 'hicaz', tur: 'makam', ad: 'Hicaz makamı', f: 180, t: 'Ağır ağır, yanık. Tutturmak kolay' }, { id: 'rast', tur: 'makam', ad: 'Rast makamı', f: 140, t: 'Neşeli, aydınlık. Esnafın güveni artar' }, { id: 'segah', tur: 'makam', ad: 'Segâh makamı', f: 240, gun: 4, t: 'Akıcı, hızlı. Halka daha çok büyür' },
    { id: 'zeytin', tur: 'tesbih', ad: 'Zeytin tesbih', f: 60, t: 'Zeytin çekirdeğinden, sade' }, { id: 'kehribar', tur: 'tesbih', ad: 'Kehribar tesbih', f: 120, t: 'Taneler bal rengi parlar' }, { id: 'oltu', tur: 'tesbih', ad: 'Oltu tesbih', f: 150, t: 'Simsiyah, gümüş işlemeli' }, { id: 'altin', tur: 'tesbih', ad: 'Altın tesbih', f: 400, gun: 5, mm: -6, t: 'Göz alır ama müritmetreyi indirir' },
    { id: 'tasma', tur: 'kedi', ad: 'Çıngıraklı tasma', f: 50, t: 'Kedi gelince haber verir' }, { id: 'minder', tur: 'kedi', ad: 'Kedi minderi', f: 80, t: 'Halkada kendi yeri olur' }, { id: 'takke', tur: 'kedi', ad: 'Kedi takkesi', f: 70, t: 'Takar mı, ona kalmış' },
    { id: 'mazhar', tur: 'calgi', ad: 'Mazhar', f: 260, gun: 6, t: 'Büyük, zincirli, gür. Müritmetreyi daha çok iter' }, { id: 'nevbe', tur: 'calgi', ad: 'Nevbe', f: 190, gun: 3, t: 'Küçük bakır davul. Vuruşu tutturmak kolay' }, { id: 'kasik', tur: 'calgi', ad: 'Tahta kaşık', f: 90, t: 'Teyzenin çekmecesinden. Esnaf buna bayılır' },
    { id: 'huseyni', tur: 'makam', ad: 'Hüseynî makamı', f: 160, t: 'Yayla havası. Uzun taneler kolay' }, { id: 'nihavend', tur: 'makam', ad: 'Nihavend makamı', f: 200, gun: 5, t: 'İnce ince. Müritmetreyi iter' }, { id: 'saba', tur: 'makam', ad: 'Saba makamı', f: 260, gun: 8, t: 'Sabaha karşı. Ağır ve dokunaklı' },
    { id: 'mercan', tur: 'tesbih', ad: 'Mercan tesbih', f: 170, gun: 3, t: 'Denizden, kıpkırmızı' }, { id: 'sedef', tur: 'tesbih', ad: 'Sedef tesbih', f: 200, gun: 5, t: 'Ay ışığı gibi parlar' }, { id: 'gulagaci', tur: 'tesbih', ad: 'Gül ağacı tesbih', f: 100, t: 'Elde durdukça kokar' },
    { id: 'papyon', tur: 'kedi', ad: 'Kedi papyonu', f: 45, t: 'Düğüne hazır, davet bekliyor' }, { id: 'gozluk', tur: 'kedi', ad: 'Kedi gözlüğü', f: 65, gun: 4, t: 'Her şeyi görüyordu, artık net görüyor' }, { id: 'atki', tur: 'kedi', ad: 'Kedi atkısı', f: 55, t: 'Teyze ördü, fazlası kediye kaldı' },
    { id: 'yesilhali', tur: 'hali', ad: 'Yeşil halı', f: 180, t: 'Halkanın ortasına, çayır gibi' }, { id: 'mavihali', tur: 'hali', ad: 'Mavi halı', f: 180, gun: 4, t: 'Halkanın ortasına, deniz gibi' }, { id: 'morhali', tur: 'hali', ad: 'Mor halı', f: 240, gun: 7, t: 'Halkanın ortasına, akşamüstü gibi' },
    { id: 'lale', tur: 'ocak', ad: 'Lale saksısı', f: 110, t: 'Tezgâhta durur. Güzel çaya bahşiş +5 ₺' }, { id: 'radyo', tur: 'ocak', ad: 'Eski radyo', f: 150, gun: 3, t: 'Dinleyen bozuk bırakır, her sabah 10 ₺' }, { id: 'fener', tur: 'ocak', ad: 'Kandil dizisi', f: 210, gun: 5, t: 'Akşamları halkanın üstüne asılır' }] },
  // zikirde ne değişir. tempo: büyükse yavaş, iyi/uz: vuruş payı (sn), tut/son: uzun taneyi erken bırakma payı
  zikirEtki: { temel: { tempo: 1, iyi: .115, uz: .27, tut: .6, son: .3, buyu: 0, mm: 1, guven: 1, seri: 0 }, kudum: { tut: .85, son: .8 }, zilli: { seri: .12 }, hicaz: { tempo: 1.12, iyi: .14, uz: .29 }, rast: { guven: 1.8 }, segah: { tempo: .9, buyu: 1 }, mazhar: { mm: 1.25 }, nevbe: { iyi: .135, uz: .29 }, kasik: { guven: 1.6 }, rebap: { mm: 1.15 }, tambur: { guven: 1.4 }, kanun: { iyi: .13, uz: .285 }, huseyni: { tut: .8, son: .6 }, nihavend: { mm: 1.2 }, saba: { tempo: 1.1, mm: 1.15, iyi: .125 }, altin: { mm: .6 } },
  gece: {
    tabak: 10,                                          // 10 ₺ = 1 tabak
    tok: 60, bol: 120,                                  // kazan seviyeleri
    koliYarim: 30, koli: 60,                            // yardım kolisi
    dam: 100, boya: 450, cesme: 1200,                    // tamire toplam giden para
    gosteris: [150, 800, 1700],                          // cebe toplam giden para: hırka ve perde, avize ve altın dam, tavus kuşu
    tokGuven: 3, koliGuven: 3, gosterisGuven: 4,
    zarf: [0, 60, 100],                                 // gösterişli dergâha zenginin bıraktığı zarf
  },
};
if (typeof module !== 'undefined') module.exports = AYAR;
