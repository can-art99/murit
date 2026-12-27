"""App Store sayfasının metinleri ve seçenekleri. asc_magaza.py bunları yazar."""
AD = "Mürit: Dergâh Simülatörü"
ALT = "Para kazana mı, cebe mi?"
ANAHTAR = "derviş,tekke,zikir,ney,çay,çarşı,esnaf,mini oyun,hikâye,ritim,komik,mahalle,dergah,internetsiz,kedi"
TANITIM = "Sabah çayı, öğle çarşısı, akşam halkası derken gece kasası açılır: para kazana mı, cebe mi? Karar senin, müritmetre her şeyi yazıyor."
ACIKLAMA = """Dergâhın yeni müridi sensin. Çayı demle, çarşıyı dolaş, akşam halkada ritmi tut. Gece olunca kasanın başına otur ve karar ver: Para kazana mı, cebe mi?

Oyun seni hiçbir şeye zorlamaz. Rica da edebilirsin, ısrar da. İyilik de yapabilirsin, köşeyi de dönebilirsin. Müritmetre hepsini yazar.

BİR MÜRİDİN GÜNÜ
Sabah misafirlerin çayını sevdiği gibi demle. Öğlen çorbayı dağıt, çarşının 14 dükkânından seçtiklerini dolaş. İkindide bir işin ucundan tut. Akşam zikre katıl ya da dertlilere akıl ver. Gece parayı dörde böl: kazan, fakir, tamir, cep.

18 MİNİ OYUN
Halı yıka, lokma dök, ayakkabıları sahibine ver, tespih diz, hat yaz, bisikletle koli dağıt, küsleri barıştır. Kandil, aşure, fırtına ve düğün günlerinde bambaşka oyunlar çıkar.

HALKAYA KATIL
Bendirle başla, ney, kudüm, rebap ve kanunla devam et. Ritmi tutturdukça halka coşar, günler geçtikçe kalabalıklaşır.

MÜRİTMETRE
Fırıldak'tan Gönül Ehli'ne dokuz kademe. Her kademe çarşıda, halkada ve kasada başka bir kapı açar.

KENDİNE DE HARCA
Cebe attığın paranın da bir hayrı olsun: kıyafet, gözlük, çalgı, odana eşya, kedine taç.

• Her gün değişen misafirler, sorular ve olaylar
• Tamir ettikçe güzelleşen bir dergâh
• Elle çizilmiş gibi sıcak bir mahalle, bir de kedi
• İnternetsiz oynanır
• Reklam ve hesap yok

Oyunun tamamı ücretsizdir. İsteyen, çay takımı, kedi ve dergâh görünüşlerini uygulama içinden satın alabilir. Bunlar yalnızca görünüşü değiştirir, oyunda avantaj sağlamaz. Almadan önce ekranda deneyebilirsin.

Mürit kurgu bir oyundur. Karakterlerin ve olayların gerçek kişi, kurum ya da topluluklarla ilgisi yoktur."""
SITE = "https://can-art99.github.io/murit/"
TELIF = "2026 Erol Can Turşucu"
NOT = """Mürit is a single-player, offline life simulation set in a fictional dervish lodge in a Turkish neighbourhood. All in-game text is in Turkish. No account, sign-in or ads. The game plays fully offline; a connection is needed only to buy or restore the optional looks.

HOW TO PLAY
Tap "Başla" (Start). A short guide explains each screen. One day has these parts: serve tea to guests, hand out soup, visit shops, do an afternoon job (mini game), join the evening gathering (a rhythm game) or give advice, then divide the day's money at night (soup pot, the poor, repairs, own pocket). The gauge at the top centre shows how the player's choices are seen. The gear opens settings, where progress can be reset.

IN-APP PURCHASES
Eleven non-consumable, purely cosmetic looks: 4 tea sets, 4 cats, 3 house colours. They give no gameplay advantage. Where to find them: gear icon (top right) > "Görünüşler" (Looks) > tabs "Takım", "Kedi", "Dergâh". Tapping a row previews the look for free; tapping the red price button buys it. "Satın alımı geri yükle" at the bottom left restores purchases. There are no loot boxes, currencies or subscriptions.

ABOUT THE THEME
The tone is warm and humorous. The humour is about the player's own small temptations, not about any faith. The game does not depict or refer to any real person, order or organisation, does not quote religious texts and gives no religious guidance. The money inside the game is fictional and cannot be bought or cashed out.

DATA
The app collects no data. Progress is stored only on the device. Purchases are handled by Apple through StoreKit; there is no server."""
YAS = dict(advertising=False, alcoholTobaccoOrDrugUseOrReferences="NONE", contests="NONE", datingAndRelationships=False, gambling=False, gamblingSimulated="NONE", gunsOrOtherWeapons="NONE",
           healthOrWellnessTopics=False, lootBox=False, medicalOrTreatmentInformation="NONE", messagingAndChat=False, parentalControls=False, profanityOrCrudeHumor="NONE", ageAssurance=False,
           sexualContentGraphicAndNudity="NONE", sexualContentOrNudity="NONE", sharedLocation=False, socialMedia=False, socialMediaAgeRestricted=False, horrorOrFearThemes="NONE",
           matureOrSuggestiveThemes="INFREQUENT", unrestrictedWebAccess=False, userGeneratedContent=False, violenceCartoonOrFantasy="NONE",
           violenceRealisticProlongedGraphicOrSadistic="NONE", violenceRealistic="NONE")

# Uygulama içi satın alınanlar: kod, ad (en çok 30), açıklama (en çok 45), ₺ fiyat
URUN = [
    ("takim.lale", "Lale Takımı", "Beyaz üstüne kırmızı lale çay ve sofra takımı", 49.99),
    ("takim.telkari", "Telkâri Takımı", "Gümüş kıvrımlı, firuze taşlı servis takımı", 49.99),
    ("takim.gece", "Gece Takımı", "Ay, yıldız ve altın işlemeli servis takımı", 49.99),
    ("takim.karpuz", "Karpuz Takımı", "Karpuz desenli çay ve sofra takımı", 49.99),
    ("kedi.sarman", "Sarman Kedi", "Dergâhın kedisi turuncu bir sarman olur", 29.99),
    ("kedi.komur", "Kömür Kedi", "Dergâhın kedisi koyu gri Kömür olur", 29.99),
    ("kedi.pamuk", "Pamuk Kedi", "Dergâhın kedisi bembeyaz Pamuk olur", 29.99),
    ("kedi.tekir", "Tekir Kedi", "Dergâhın kedisi çizgili bir tekir olur", 29.99),
    ("ev.gul", "Gül Kurusu Dergâh", "Gül kurusu ev, avluda çiçek açmış ağaç", 49.99),
    ("ev.limon", "Limon Dergâh", "Sarı ev, avluda taze yapraklı ağaç", 49.99),
    ("ev.lavanta", "Lavanta Dergâh", "Mor ev, avluda salkımlı ağaç", 49.99),
]
URUN_NOT = "Cosmetic look only, no gameplay effect. Open the gear icon (top right) > \"Görünüşler\" > the \"%s\" tab. Tap the row to preview, tap the red price button to buy. Non-consumable, restorable with \"Satın alımı geri yükle\"."
