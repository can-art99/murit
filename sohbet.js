// SOHBET SORULARI. kim: soran, s: soru, c: üç cevap. tip: icten (müritmetreyi yükseltir), guldur (biraz yükseltir), ovun (para getirir, düşürür). y: düğmedeki ad, t: anlatılan söz.
const SOHBET = [
  { kim: 'genc', s: 'Abi çok çalışıyorum, olmuyor. Bıraksam mı?', c: [
    { tip: 'icten', y: 'Benim ilk çayımı anlat', t: 'Ben çayı üç sene açık yaptım, herkes sustu içti. Dördüncü sene biri “oldu” dedi. Sen daha ikinci demliktesin.' },
    { tip: 'guldur', y: 'Semaverden örnek ver', t: 'Bizim semaver de her sabah “olmuyor” diye söylenir, öğlene kaynar. Kimse ona istifa et demiyor.' },
    { tip: 'ovun', y: 'Ben ilk seferde yaptım', t: 'Ben neye elimi attıysam ilk seferde oldu. Nasıl oldu, ben de kendime hayran kaldım.' }] },
  { kim: 'manav', s: 'Karşı dükkânla küsüz. İlk adımı kim atsın?', c: [
    { tip: 'icten', y: 'Bir tabak börek götür', t: 'Küslük iki kişiyle olur, barışmak bir kişiyle başlar. Bir tabak börek götür, gerisini börek anlatır.' },
    { tip: 'guldur', y: 'Kedi araya girsin', t: 'Bizim kedi iki evden de yemek yiyor, kimseyle küs değil. Demek ki sır, böreğe yakın oturmakta.' },
    { tip: 'ovun', y: 'Bana küsen olmadı', t: 'Bana küsen olmadı. Olduysa da haberim yok, çünkü o sırada ben konuşuyordum.' }] },
  { kim: 'postaci', s: 'Herkese mektup taşıyorum, bana gelen yok.', c: [
    { tip: 'icten', y: 'Bu akşam sana yazalım', t: 'Bu akşam herkes sana iki satır yazsın, ilk satır benden. Yarın çantanda senin adın da olsun.' },
    { tip: 'guldur', y: 'Kendine yaz, bakalım', t: 'Kendine yaz, postaya ver. Hem mektubun olur hem de postacı zamanında geliyor mu, görürsün.' },
    { tip: 'ovun', y: 'Bana kırk tane geliyor', t: 'Bana günde kırk mektup geliyor. Otuz dokuzu fatura ama zarfları çok güzel.' }] },
  { kim: 'balikci', s: 'Denizde fırtına görünce korkuyorum. Ayıp mı?', c: [
    { tip: 'icten', y: 'Korkan kaptan iyidir', t: 'Korku insana dümeni sıkı tutturur. Hiç korkmayan kaptanın teknesini soran çok, gören yok.' },
    { tip: 'guldur', y: 'Balıklar da korkuyor', t: 'Balıklar da seni görünce korkuyor. Fırtınada hepiniz eşitsiniz, bir tek martı keyifli.' },
    { tip: 'ovun', y: 'Ben hiç korkmam', t: 'Ben korkmam. Geçen gece kedi lambayı devirdi, bağıran ben değildim, sesim öyle çıktı.' }] },
  { kim: 'zengin', s: 'Çok hayır yapıyorum ama kimse bilmiyor. Ne yapsam?', c: [
    { tip: 'icten', y: 'Bırak, bilmesinler', t: 'Kimse bilmiyorsa tam olmuş demektir. Gizlice bırakılan ekmek de doyuruyor, üstelik boğaza dizilmiyor.' },
    { tip: 'guldur', y: 'Kedi biliyor', t: 'Kedi biliyor ama kimseye söylemiyor. Ağzı sıkıdır, kuyruğu biraz konuşkan.' },
    { tip: 'ovun', y: 'Pankart asalım', t: 'Bir pankart asalım, altına ben de imza atayım. Harfler büyük olsun, uzaktan da görünsün.' }] },
  { kim: 'saat', s: 'Çırağım sorunca “bilmiyorum” diyemiyorum.', c: [
    { tip: 'icten', y: 'Bir kere de, bak', t: 'Bir kere “bilmiyorum, beraber bakalım” de. Bütün dükkân aramaya başlar, çırak en çok o gün öğrenir.' },
    { tip: 'guldur', y: 'Tavana bak', t: 'Tavana bakıp “güzel soru” de, saatler çalana kadar da bak. Ben bizim damdaki delikle idare ediyorum.' },
    { tip: 'ovun', y: 'Ben hepsini bilirim', t: 'Bana sorsunlar. Nehirleri bilirim, dağları bilirim, bilmediğimi de çok inandırıcı söylerim.' }] },
  { kim: 'mufettis', s: 'Kırk yıl kusur aradım. Artık evde de arıyorum.', c: [
    { tip: 'icten', y: 'Bir de güzeli yaz', t: 'Defterin arka sayfasını çevir, her gün bir güzel şey yaz. İlk hafta zorlanırsın, sonra sayfa yetmez.' },
    { tip: 'guldur', y: 'Yastığı teftiş et', t: 'Akşam yastığı teftiş et, sabaha kadar sürsün. Raporu da horlayarak verirsin.' },
    { tip: 'ovun', y: 'Bende kusur yok', t: 'Bende ara, bulamazsın. Buldun mu? O kusur değil, süs.' }] },
  { kim: 'ruya', s: 'Gece uyuyamıyorum evladım. Aklım dükkân gibi, kapanmıyor.', c: [
    { tip: 'icten', y: 'Üç iyi şey say', t: 'Yatmadan o günün üç iyi şeyini say, kepenk öyle iner. Ben daha hiç beşinciye varamadım.' },
    { tip: 'guldur', y: 'Deve say', t: 'Koyun sayma, sen deve say. Deve yavaş geçer, o gelene kadar uyursun.' },
    { tip: 'ovun', y: 'Beni dinle, uyursun', t: 'Beni dinleyen uyur, kırk kişide denedim. Derinliğimden yani, yanlış anlaşılmasın.' }] },
  { kim: 'baharat', s: 'Torun hep telefona bakıyor, bana bakmıyor.', c: [
    { tip: 'icten', y: 'Yanına otur, sor', t: 'Yanına otur, “bana da göster” de. İki gün o anlatır, üçüncü gün sıra sana gelir.' },
    { tip: 'guldur', y: 'Yan odadan ara', t: 'Yan odadan ara, hemen açar. “Sofra hazır” de, kapat. Bak nasıl geliyor.' },
    { tip: 'ovun', y: 'Bana herkes bakar', t: 'Ben odaya girince bütün telefonlar kapanır. Elektrik de kesiliyor ama bence benden.' }] },
  { kim: 'balikci', s: 'Az tutunca üzülüyorum, çok tutunca taşıyamıyorum.', c: [
    { tip: 'icten', y: 'Fazlasını böl', t: 'Çok tuttuğun gün kapı kapı bırak. Az tuttuğun gün o kapılardan biri sana açılır.' },
    { tip: 'guldur', y: 'Balıklarla anlaş', t: 'Balıklara haber sal, her gün aynı sayıda gelsinler. İmzasız geleni geri çevir.' },
    { tip: 'ovun', y: 'Ben tam tuttururum', t: 'Ben bir kere denize girdim, balıklar sıraya dizildi. Şahidim yok ama hikâyem sağlam.' }] },
  { kim: 'postaci', s: 'Merdivenli sokağa çıkarken içimden söyleniyorum.', c: [
    { tip: 'icten', y: 'Yukarıda bekleyen var', t: 'Her basamakta yukarıda bekleyeni düşün. Mektup ağır değil, beklemek ağır. Sen onu hafifletiyorsun.' },
    { tip: 'guldur', y: 'Merdiveni yatırsınlar', t: 'Dilekçe yaz, merdiveni yatırsınlar. Yatık merdivene yol deniyor, çok kullanışlı.' },
    { tip: 'ovun', y: 'Ben koşarak çıkarım', t: 'Ben o sokağı koşarak çıkarım. Yarısında oturup manzaraya bakıyorum, o ayrı.' }] },
  { kim: 'ruya', s: 'Yaşlandım. İşe yaramıyorum gibi geliyor.', c: [
    { tip: 'icten', y: 'Hikâyeni sen anlat', t: 'Sen anlatmasan bu ocağın ilk çayını kimin demlediğini bilmeyecektik. Yarın yine anlat, yeni gelen var.' },
    { tip: 'guldur', y: 'Baston senden yaşlı', t: 'Bastonun senden yaşlı, hâlâ her yere o götürüyor. İkiniz de emekli olmayın.' },
    { tip: 'ovun', y: 'Ben hiç yaşlanmam', t: 'Ben yaşlanmıyorum, demleniyorum. Aynaya da buhardan bakıyorum, çok iyi görünüyorum.' }] },
  { kim: 'genc', s: 'Abi herkes bir şey oldu, ben hâlâ bardak yıkıyorum.', c: [
    { tip: 'icten', y: 'Ben de yıkadım', t: 'Bu ocakta herkes bardaktan başladı. Temiz bardağı fark eden, bir gün seni de fark eder.' },
    { tip: 'guldur', y: 'Bardaklar seni konuşuyor', t: 'Bardaklar raftan seni konuşuyor, “eli hafif” diyorlar. Tabaklar biraz kıskanıyor.' },
    { tip: 'ovun', y: 'Ben hiç yıkamadım', t: 'Ben hiç bardak yıkamadım, bardaklar kendi temizlendi. Saygıdan herhâlde.' }] },
  { kim: 'berber', s: 'Yeni çırak hiç konuşmuyor. Nasıl konuştursam?', c: [
    { tip: 'icten', y: 'Önce sen sus', t: 'Yanına otur, bir şey sorma. Sessizlik ikinizin olunca ilk sözü o söyler.' },
    { tip: 'guldur', y: 'Buraya getir', t: 'Buraya getir, rüyacı dedenin yanına otursun. Araya girip susturmak için mecbur konuşur.' },
    { tip: 'ovun', y: 'Beni dinletsen yeter', t: 'Bana yarım saat ver, ben konuşayım. Çırak konuşmaz ama en azından susmanın sebebi olur.' }] },
  { kim: 'simitci', s: 'Akşama simit kalınca üzülüyorum. Ne yapsam?', c: [
    { tip: 'icten', y: 'Kapıya as, alan alsın', t: 'Bir torbaya koy, kapıya as. Akşam kimin aldığını sorma, sabah torba boşsa kârdasın.' },
    { tip: 'guldur', y: 'Serçelere bilet kes', t: 'Serçelere bilet kes. Yirmi serçe her gün geliyor, kapalı gişe oynuyorsun.' },
    { tip: 'ovun', y: 'Bende hiç kalmaz', t: 'Ben satsam kalmazdı. Bir kere simit tuttum, fotoğrafımı çektiler. Çeken bendim.' }] },
  { kim: 'simitci', s: 'Sabah dörtte kalkıyorum, kimse görmüyor.', c: [
    { tip: 'icten', y: 'Kokuyu herkes duyuyor', t: 'Görmüyoruz ama sokak o kokuyla uyanıyor. Bazı işin imzası görünmez, buharı görünür.' },
    { tip: 'guldur', y: 'Horoz görüyor', t: 'Horoz görüyor, hatta kıskanıyor. Senden sonra ötünce işi yardımcı kadroda kalmış.' },
    { tip: 'ovun', y: 'Ben üçte kalkarım', t: 'Ben üçte kalkarım. Sonra yatarım ama kalkmış sayılırım.' }] },
  { kim: 'sofor', s: 'Trafikte hemen kızıyorum. Nasıl geçer?', c: [
    { tip: 'icten', y: 'Bir yol ver, bak', t: 'Yarın bir kişiye yol ver, el sallasın. O el akşama kadar seni idare eder.' },
    { tip: 'guldur', y: 'Kornayı değiştir', t: 'Kornanı kuş sesi yap. Kızdıkça bahar gelir, karşıdaki de camı açıp dinler.' },
    { tip: 'ovun', y: 'Bana yol verirler', t: 'Bana herkes yol verir. Yaya olduğum için olabilir ama ben saygı diyorum.' }] },
  { kim: 'sofor', s: 'Bütün gün aynı yol. Hiçbir yere varmıyorum.', c: [
    { tip: 'icten', y: 'Yolcular varıyor', t: 'Sen aynı yoldasın ama her gün yüz kişi senin sayende bir yere varıyor. Varmak bölüşülünce çoğalır.' },
    { tip: 'guldur', y: 'Bir gün ters git', t: 'Bir gün hattı tersten git. Aynı yol ama manzara şaşırır.' },
    { tip: 'ovun', y: 'Ben çoktan vardım', t: 'Ben çoktan vardım, sizi bekliyorum. Beklerken de kendimi izliyorum, sıkılmıyorum.' }] },
  { kim: 'pehlivan', s: 'Herkes benden güçlü olmamı bekliyor. Yoruldum.', c: [
    { tip: 'icten', y: 'Bugün sen otur', t: 'Güçlü olan da oturur. Bugün minder senin, çayı da ben taşırım.' },
    { tip: 'guldur', y: 'Kavanozu açama', t: 'Turşu kavanozunu bir kere açama. Bütün mahalle rahatlar, sen de turşudan kurtulursun.' },
    { tip: 'ovun', y: 'Ben hiç yorulmam', t: 'Ben yorulmam. Semaveri tek elle kaldırdım, boştu ama kimse sormadı.' }] },
  { kim: 'pehlivan', s: 'Yenilince iki gün evden çıkmıyorum.', c: [
    { tip: 'icten', y: 'Yeneni çaya çağır', t: 'Seni yeneni çaya çağır. Sırtın yere geldiyse gökyüzünü de bir tek sen gördün, onu anlat.' },
    { tip: 'guldur', y: 'Minder yendi de', t: '“Rakip değil, minder yendi” de. Minder itiraz etmez, üstünde oturuyoruz.' },
    { tip: 'ovun', y: 'Ben yenilmedim', t: 'Ben hiç yenilmedim. Hiç güreşmedim de. İkisi birbirini çok iyi tutuyor.' }] },
  { kim: 'bekci', s: 'Gece sokakta tek başımayım. İnsan kendi sesinden sıkılıyor.', c: [
    { tip: 'icten', y: 'Işık yanan eve bak', t: 'Işığı yanan pencerelere bak. Hepsi sen dışarıdasın diye rahat. Yarın gece termosu ben getiririm.' },
    { tip: 'guldur', y: 'Düdüğe cevap ver', t: 'Düdüğü çal, köşeyi dön, kendine cevap ver. İki bekçi var sanırlar, maaşı da sorarsın.' },
    { tip: 'ovun', y: 'Ben sesimi severim', t: 'Ben kendi sesimden hiç sıkılmam. Bakın kırk dakikadır konuşuyorum, bana kısa geldi.' }] },
  { kim: 'bekci', s: 'Kırk yıldır bekliyorum, hiçbir şey olmadı.', c: [
    { tip: 'icten', y: 'Olmaması senin işin', t: 'Olmayan şeyin alkışı olmaz ama değeri olur. Kırk yıl rahat uyuyan bir mahalle senin eserin.' },
    { tip: 'guldur', y: 'Kedi bir şey yaptı', t: 'Oldu ya, kedi balıkçıdan hamsi çaldı. Dosya hâlâ açık, şüpheli de kucağında uyuyor.' },
    { tip: 'ovun', y: 'Benden korktular', t: 'Olmaz tabii, ben buradaydım. Hırsızlar beni duyup başka mahalleye ev bile almış.' }] },
];
if (typeof module !== 'undefined') module.exports = SOHBET;
