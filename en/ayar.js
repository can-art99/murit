// DENGE SAYILARI. Oyunun bütün rakamları burada; değiştirip sayfayı yenilemek yeter.
const AYAR = {
  gunSayisi: 14,
  cay: {
    renk: { acik: { ad: "Light", dem: .18 }, tavsan: { ad: "Deep red", dem: .34 }, demli: { ad: "Strong", dem: .52 } }, // dem: bardağın ne kadarı dem olacak
    dolu: .84, tasma: .965,              // su çizgisi ve taşma sınırı
    demHizi: .20, suHizi: .30,           // saniyede dolan pay
    iyi: .05, orta: .115,                // çizgiden sapma payı
    bahsis: { iyi: 10, orta: 5, kotu: 0 }, zenginEk: 10, tokEk: 5, // tokEk: dün kazan kaynadıysa
    aceleEk: 10,                         // acelesi olan ilk çayı alırsa
  },
  // KADRO: kim ne zaman açılır. gunden: hangi günden sonra gelir, mm: müritmetrenin hangi bölgelerinde gelir ([en az, en çok], 0-4; yoksa hep).
  // Yeni kişi eklemek: buraya satır, sozler.js'ye sözleri, cizim/ içine resmi.
  misafirler: { ruya: { gunden: 1 }, zengin: { gunden: 1 }, genc: { gunden: 1 }, teyze: { gunden: 2 }, postaci: { gunden: 2 }, balikci: { gunden: 4 }, ogretmen: { gunden: 6 }, mufettis: { gunden: 9 }, simitci: { gunden: 3 }, sofor: { gunden: 4 }, hemsire: { gunden: 5 }, pehlivan: { gunden: 7 }, bekci: { gunden: 8 } },
  esnaflar: { baharat: { ad: "Spice Seller", gunden: 1 }, manav: { ad: "Greengrocer", gunden: 1 }, terzi: { ad: "Tailor", gunden: 1 }, saat: { ad: "Watchmaker", gunden: 3 }, berber: { ad: "Barber", gunden: 5 }, kasap: { ad: "Butcher", gunden: 8 } },
  adlar: { ruya: "Dreamer Grandpa", zengin: "Mr. Rich", genc: "The Lad", teyze: "Auntie", postaci: "Postman", balikci: "Fisherman", ogretmen: "Teacher", mufettis: "Inspector", simitci: "Simit Seller", sofor: "Driver", hemsire: "Nurse", pehlivan: "Wrestler", bekci: "Night Watchman", kedi: "Cat" },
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
      { ad: "Weathercock", esik: 0, zarf: 120, sabir: 1.3, ek: 0, bahsis: 0, halka: -3, bolge: 0, renk: '#7b2f8f' },
      { ad: "Corner Cutter", esik: 14, zarf: 90, sabir: 1.2, ek: 0, bahsis: 0, halka: -2, bolge: 0, renk: '#c23a8a' },
      { ad: "Sly One", esik: 24, zarf: 60, sabir: 1.12, ek: 0, bahsis: 0, halka: -1, bolge: 1, renk: '#e8663a' },
      { ad: "Novice", esik: 34, zarf: 30, sabir: 1.05, ek: 0, bahsis: 0, halka: 0, bolge: 2, renk: '#f2b632' },
      { ad: "Apprentice", esik: 44, zarf: 0, sabir: 1, ek: 0, bahsis: 0, halka: 1, bolge: 2, renk: '#3d63c4' },
      { ad: "Journeyman", esik: 52, zarf: 0, sabir: 1, ek: 5, bahsis: 0, halka: 1, bolge: 2, renk: '#4aa7dc' },
      { ad: "Mürit", esik: 60, zarf: 0, sabir: 1, ek: 10, bahsis: 0, halka: 2, bolge: 3, renk: '#2a9c96' },
      { ad: "Dervish", esik: 74, zarf: 0, sabir: 1, ek: 15, bahsis: 5, halka: 2, bolge: 4, renk: '#7ab648' },
      { ad: "Great Heart", esik: 88, zarf: 0, sabir: 1, ek: 20, bahsis: 10, halka: 3, bolge: 4, renk: '#f0728c' },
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
    kazan: [[150, "Big ladle", "Good tea earns a +5 ₺ tip"], [800, "Neighbourhood table", "25 ₺ in the jar every morning"], [2000, "Overflowing pot", "Shopkeepers trust you more"], [2600, "Copper plates", "Each spare plate is worth 10 ₺"], [3400, "Second pot", "25 ₺ more in the jar every morning"], [4400, "Soup kitchen", "One more person joins the circle each evening"],
      [5600, "Stone stove", "35 ₺ more in the jar every morning"], [6800, "Honey crock", "5 ₺ more tip for good tea"], [8200, "Winter pickles", "Each spare plate is worth 15 ₺"], [9700, "Neighbours' garden", "Shopkeepers' trust grows every night"], [11300, "Third pot", "Another person joins the circle each evening"], [13100, "Street festival", "60 ₺ more in the jar every morning"]],
    fakir: [[60, "Shoes", "The Lad leaves bigger tips"], [600, "Bicycle", "One extra shop a day"], [1700, "Helping hands", "A slammed shutter reopens the next day"], [2300, "Winter coats", "5 ₺ added to every tip"], [3100, "Second bicycle", "Another extra shop a day"], [4100, "Local school", "Shopkeepers' trust grows every night"],
      [5300, "Sewing workshop", "5 ₺ more added to every tip"], [6500, "Playground", "The mürit-meter rises a little every night"], [7900, "Free barber", "Shopkeepers' trust grows even more"], [9400, "Reading grant", "Asking earns 10 ₺ more"], [11000, "Warm home", "One person joins the circle each evening"], [12800, "Kindness trust", "10 ₺ more added to every tip"]],
    tamir: [[100, "Roof", "No more drips"], [450, "Paint", "Asking earns 5 ₺ more"], [1200, "Fountain", "Getting the tea right is easier"], [1800, "String of lamps", "Hitting the beat in the zikir is easier"], [2600, "Rose garden", "Asking earns another 10 ₺"], [3600, "Dome", "The zikir pushes the mürit-meter further"],
      [4800, "Fountain", "Getting the tea right is easier still"], [6000, "Wooden balcony", "Asking earns another 10 ₺"], [7400, "Clock tower", "Shopkeepers put up with pushing longer"], [8900, "New cushions", "One person joins the circle each evening"], [10500, "Bookcase", "The zikir pushes the mürit-meter further still"], [12300, "Lantern path", "A good zikir brings one more person"]],
    cep: [[150, "New robe", "Mr. Rich gives a 60 ₺ envelope"], [800, "Chandelier", "The envelope becomes 100 ₺"], [1700, "Peacock", "Everyone looks twice"], [2600, "Golden samovar", "The envelope becomes 150 ₺"], [3600, "Velvet chair", "Mr. Rich comes every morning"], [5000, "Royal boat", "The envelope becomes 220 ₺"],
      [6200, "Silk curtain", "The envelope becomes 250 ₺"], [7400, "Golden tray", "5 ₺ added to every tip"], [8900, "Fancy carriage", "The envelope becomes 290 ₺"], [10500, "Junk man's pal", "Everything at the junk stall is 10% off"], [12300, "Summer mansion", "The envelope becomes 340 ₺"], [14300, "Your own statue", "The envelope becomes 400 ₺, pigeons love it too"]],
  },
  // yol bitince her 'ara' lirada bir yıldız gelir; yol hiç bitmez
  yildiz: { ara: 1200, iyi: ["Charity star", "5 ₺ more in the jar every morning"], cep: ["Glory star", "10 ₺ added to the envelope"] },
  sofra: { esik: 30, enCok: 8, acik: 2, kepce: 2, dok: .42, satis: 5, tok: .4, ac: -.4 }, // dün kazana en az esik konduysa öğlen sofra kurulur. enCok tabak herkesi doyurur, azsa en çok acik tabak eksik kalır. kepce: bir kepçe kaç tabak doldurur, dok: bir tabak kaç saniyede dolar, satis: herkes doyunca artan tabağın parası
  dilek: { para: 25 },
  // AKŞAM: gunden: hangi günden sonra kurulur. bas: ilk halka kaç kişi. durak: [kişi, ad, ne işe yarar]
  halka: {
    gunden: 2, bas: 5, esnafGuven: 58,
    durak: [[12, "Shared table", "15 ₺ in the jar every morning"], [22, "Shopkeepers in the circle", "shopkeepers' trust grows every night"], [33, "A full string of beads", "the zikir lifts the mürit-meter more"], [50, "Busy courtyard", "30 ₺ more in the jar every morning"], [120, "Overflowing courtyard", "40 ₺ more in the jar every morning"], [160, "Next neighbourhood", "asking earns 10 ₺ more"], [220, "The whole bazaar", "the zikir lifts the mürit-meter even more"], [300, "The city heard", "80 ₺ more in the jar every morning"]],
    enCok: 999,
    zikir: { mm: 1.7, guven: 1.5, kavanozMm: -1.4, para: 25, kisiPara: 3 },   // mm: hepsi tutarsa. kavanoz ortadaysa para + kişi × kisiPara
    sohbet: { icten: .55, guldur: .3, ovun: -.8, para: 20 },                 // söz başına
  },
  // ÖZEL GÜNLER: hangi günde ne var. sure: saniye, tur: kaç tam karıştırma, damla: kaç damla düşer (saglam: dam onarılmışsa)
  ozel: { gun: { 4: 'kandil', 6: 'pazar', 8: 'asure', 10: 'firtina', 12: 'dugun' }, kandil: { sure: 26, iyi: 18, orta: 9, mm: 2 }, asure: { tur: 3, kase: 40, guven: 6, mm: 2, yemek: 60 }, firtina: { damla: 22, saglam: 14, mm: 1.8 }, dugun: { para: 60, paraEk: 90, guven: 5, mm: 1.5 } },
  // ESKİCİ: her gün üç parça getirir. f: fiyat, gun: en erken gün, mm: alınca müritmetreye (gösterişli olan düşürür)
  dukkan: { gunden: 2, mal: [
    { id: 'kudum', tur: 'calgi', ad: "Kudüm", f: 220, t: "Long beads count even if you let go early" }, { id: 'zilli', tur: 'calgi', ad: "Jingle drum", f: 160, t: "Eight hits in a row push the mürit-meter" }, { id: 'halile', tur: 'calgi', ad: "Cymbals", f: 280, gun: 4, t: "Strike once in the zikir to regain harmony" },
    { id: 'ney', tur: 'calgi', ad: "Ney flute", f: 0, hep: 1, t: "Lasts as long as you blow" }, { id: 'rebap', tur: 'calgi', ad: "Rebab", f: 240, gun: 3, t: "Weeps as you bow it. Pushes the mürit-meter" }, { id: 'tambur', tur: 'calgi', ad: "Tambur lute", f: 210, t: "Plucked and deep. Shopkeepers stop to listen" }, { id: 'kanun', tur: 'calgi', ad: "Kanun zither", f: 280, gun: 5, t: "Bright strings. The beat is easy to hit" },
    { id: 'hicaz', tur: 'makam', ad: "Hicaz mode", f: 180, t: "Slow and yearning. Easy to follow" }, { id: 'rast', tur: 'makam', ad: "Rast mode", f: 140, t: "Cheerful and bright. Shopkeepers trust you more" }, { id: 'segah', tur: 'makam', ad: "Segâh mode", f: 240, gun: 4, t: "Flowing and fast. The circle grows more" },
    { id: 'zeytin', tur: 'tesbih', ad: "Olive beads", f: 60, t: "Made of olive stones, plain" }, { id: 'kehribar', tur: 'tesbih', ad: "Amber beads", f: 120, t: "The beads glow like honey" }, { id: 'oltu', tur: 'tesbih', ad: "Jet beads", f: 150, t: "Pitch black with silver work" }, { id: 'altin', tur: 'tesbih', ad: "Golden beads", f: 400, gun: 5, mm: -6, t: "Dazzling, but lowers the mürit-meter" },
    { id: 'tasma', tur: 'kedi', ad: "Collar with a bell", f: 50, t: "Tells you when the cat is coming" }, { id: 'minder', tur: 'kedi', ad: "Cat cushion", f: 80, t: "Its own place in the circle" }, { id: 'takke', tur: 'kedi', ad: "Cat skullcap", f: 70, t: "If the cat agrees to wear it" },
    { id: 'mazhar', tur: 'calgi', ad: "Mazhar drum", f: 260, gun: 6, t: "Big, chained and loud. Pushes the mürit-meter more" }, { id: 'nevbe', tur: 'calgi', ad: "Nevbe drum", f: 190, gun: 3, t: "A small copper drum. The beat is easy to hit" }, { id: 'kasik', tur: 'calgi', ad: "Wooden spoons", f: 90, t: "From Auntie's drawer. Shopkeepers adore them" },
    { id: 'huseyni', tur: 'makam', ad: "Hüseynî mode", f: 160, t: "Highland air. Long beads are easy" }, { id: 'nihavend', tur: 'makam', ad: "Nihavend mode", f: 200, gun: 5, t: "Delicate. Pushes the mürit-meter" }, { id: 'saba', tur: 'makam', ad: "Saba mode", f: 260, gun: 8, t: "Towards dawn. Slow and touching" },
    { id: 'mercan', tur: 'tesbih', ad: "Coral beads", f: 170, gun: 3, t: "From the sea, bright red" }, { id: 'sedef', tur: 'tesbih', ad: "Mother-of-pearl beads", f: 200, gun: 5, t: "Shines like moonlight" }, { id: 'gulagaci', tur: 'tesbih', ad: "Rosewood beads", f: 100, t: "Smells sweeter the longer you hold it" },
    { id: 'papyon', tur: 'kedi', ad: "Cat bow tie", f: 45, t: "Wedding-ready, awaiting an invitation" }, { id: 'gozluk', tur: 'kedi', ad: "Cat glasses", f: 65, gun: 4, t: "It already saw everything, now in focus" }, { id: 'atki', tur: 'kedi', ad: "Cat scarf", f: 55, t: "Knitted by Auntie, the leftover went to the cat" },
    { id: 'yesilhali', tur: 'hali', ad: "Green carpet", f: 180, t: "For the middle of the circle, like a meadow" }, { id: 'mavihali', tur: 'hali', ad: "Blue carpet", f: 180, gun: 4, t: "For the middle of the circle, like the sea" }, { id: 'morhali', tur: 'hali', ad: "Purple carpet", f: 240, gun: 7, t: "For the middle of the circle, like dusk" },
    { id: 'lale', tur: 'ocak', ad: "Pot of tulips", f: 110, t: "Stands on the counter. Good tea earns a +5 ₺ tip" }, { id: 'radyo', tur: 'ocak', ad: "Old radio", f: 150, gun: 3, t: "Listeners leave change, 10 ₺ every morning" }, { id: 'fener', tur: 'ocak', ad: "String of lamps", f: 210, gun: 5, t: "Hangs above the circle in the evenings" }] },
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
