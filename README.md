# Mürit: Dergâh Simülatörü

Dikey, telefonda oynanan bir mahalle dergâhı oyunu. Sabah çay, öğlen sofra ve çarşı, ikindi kapıyı çalanlar, gece kasası. Oyuncunun seçimleri müritmetreyi ve mahalleyi değiştirir.

Derleme adımı yok, `index.html` doğrudan bir web sunucusundan açılır.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `ayar.js` | Bütün denge: günler, fiyatlar, kimin ne zaman geldiği, dört yolun ödülleri |
| `sozler.js` | Misafir, esnaf ve haber sözleri |
| `olaylar.js` | Kapıyı çalan hikâyeler ve günün dilekleri |
| `aksam.js` | Akşam: zikir halkası, sohbet, erken yatma |
| `ekler.js` | Titreşim, başarımlar ve ayarlar paneli |
| `dukkan.js` | Eskici dükkânı, dolap, çalgı, tesbih ve kedi eşyaları |
| `cuzdan.js` | Cüzdan: yarın için alınanlar, kıyafet, oda ve kedi süsleri (24 parça) |
| `takim.js` | Görünüşler: çay ve sofra takımları, kediler, dergâhın hâli. `satis` açılınca yalnız alınanlar takılır |
| `tanit.js` | Rüyacı dedenin altı sayfalık kısa tanıtımı |
| `dugun.js` | Avluda düğün: kadınlar ve erkekler ayrı, kadınların başı örtülü |
| `kafile.js` | Sonradan gelen misafir ve esnaf: sözleri, soruları, kapı işleri |
| `hikaye.js` | Misafirlerin üç bölümlük hikâyeleri ve müfettiş baskını |
| `elisi.js` | El işleri: tespih dizme, halı yıkama, hat yazma |
| `hayir.js` | Hayır işleri: zikirden sonra ayakkabılık, ikindi vakti lokma dökme |
| `isler.js` | İkindi işleri: bisikletle koli dağıtımı ve ara buluculuk |
| `gunler.js` | Özel günler: kandil, çarşı pazarı, aşure, fırtına, düğün |
| `cesit-soz.js` | Sonradan eklenen kişiler, sözler, ocak soruları, kapı işleri, günün hâlleri |
| `cesit.js` | Hafıza (duyulmamış söz önce gelir), ocakta soru-cevap, günün hâli, her gün değişen dükkânlar |
| `kayitlar.js` | Ses kayıtları ve üretilmiş zikir korosu; `ses-yap/kayit-paket.py` yazar. Kayıtlar CC0: Kenney, OpenGameArt, Freesound (github.com/ChrisWu132/game-sfx derlemesi) |
| `sohbet.js` | Sohbette sorulan sorular ve cevaplar |
| `oyun.js` | Ekranlar, kurallar ve kayıt |
| `motor.js` | Ekran, dokunma, zaman ve çizim yardımcıları |
| `kalem.js` | Çalışırken çizilen mürekkepli kutular |
| `ses.js` | Sesler (tarayıcıda üretilir, kayıt dosyası yok) |
| `harita.js`, `img/` | Resimler ve resim içindeki yerleri |
| `cizim/` | Simitçi, şoför, hemşire, pehlivan, bekçi (`kisi3-paket.py` bunları `img/kisi3.webp` yapar), berber, kasap, öğretmen, müfettiş ve öğle sofrasının kazanı ile kepçesinin çizim kodu; oyuna girmez |
| `bildirim.js`, `ios/Murit/Haberci.swift` | Oyuna 1, 3 ve 7 gün girilmeyince gelen haberler. Telefonda kurulur, sunucu yok |
| `reklam.js`, `ios/Murit/Reklamci.swift` | Gece kasasındaki isteğe bağlı ödüllü reklam ve "Reklamsız" ürünü. AdMob numaraları `ios/project.yml`'de |
| `en/` | Oyunun İngilizcesi. Elle değiştirilmez, `dil/uret.js` (yazılar) ve `dil/resim.py` (tabelalar) üretir |
| `dil/` | `en.json` Türkçe yazıların İngilizce karşılıkları. Türkçe bir yazı değişince ya da eklenince önce buraya karşılığı yazılır, sonra `uret.js` çalıştırılır |
| `ios/` | iPhone uygulama kabuğu |

Kayıt telefonda durur (`murit-deneme-1`). Bu ad değişirse eski kayıtlar açılmaz.

## iPhone

Her değişiklikte uygulama derlenir ve simülatörde ekran ekran açılır. TestFlight'a buradan yükleme yapılmaz.

**Zikir korosu:** Piper `en_US-libritts_r-medium` modeliyle söyletildi. Ses verisi LibriTTS-R (Google), CC BY 4.0, openslr.org/141.
