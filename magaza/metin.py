"""App Store sayfasının metinleri ve seçenekleri. asc_magaza.py bunları yazar."""
AD = "Mürit: Dergâh Simülatörü"
ALT = "Para kazana mı, cebe mi?"
SATIS = True  # 1.0 satın almasız ve reklamsız çıktı; 1.1 ile açık. Bu metinler 1.1 sayfası içindir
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
• Türkçe ve İngilizce
• Hesap yok, kendiliğinden çıkan reklam yok

Oyunun tamamı ücretsizdir. İsteyen, çay takımı, kedi ve dergâh görünüşlerini uygulama içinden satın alabilir. Bunlar yalnızca görünüşü değiştirir, oyunda avantaj sağlamaz. Almadan önce ekranda deneyebilirsin.

Gece kasasında istersen gecede bir kez reklam izleyip oyun parası alırsın. İstemezsen hiç reklam görmezsin. "Reklamsız" ürününü alan bu parayı izlemeden alır.

Mürit kurgu bir oyundur. Karakterlerin ve olayların gerçek kişi, kurum ya da topluluklarla ilgisi yoktur."""
SITE = "https://can-art99.github.io/murit/"
TELIF = "2026 Erol Can Turşucu"
NOT = """Mürit is a single-player, offline life simulation set in a fictional dervish lodge in a Turkish neighbourhood. The game is fully playable in English and Turkish; it follows the device language, and it can be changed with the link at the bottom left of the settings screen (gear icon). No account or sign-in. The game plays fully offline; a connection is needed only for the optional ad and to buy or restore items.

HOW TO PLAY
Tap "Start". A short guide explains each screen. One day has these parts: serve tea to guests, hand out soup, visit shops, do an afternoon job (mini game), join the evening gathering (a rhythm game) or give advice, then divide the day's money at night (soup pot, the poor, repairs, own pocket). The gauge at the top centre shows how the player's choices are seen. The gear opens settings, where progress can be reset.

OPTIONAL REWARDED AD
From night 3, at the night till, a green button on the left ("watch an ad") offers one ad per night in exchange for game money. It never appears by itself and the game can be finished without it. Served by Google AdMob with personalised ads off, content rating G, no tracking and no ATT prompt. The button is hidden when offline or when no ad is available. The non-consumable "Ad-free" item, offered in the same panel, gives the same nightly money without watching; the ad SDK is then never started.

IN-APP PURCHASES
Besides "Ad-free", eleven non-consumable, purely cosmetic looks: 4 tea sets, 4 cats, 3 house colours. They give no gameplay advantage. Where to find them: gear icon (top right) > "Looks" > tabs "Tea set", "Cat", "Lodge". Tapping a row previews the look for free; tapping the red price button buys it. "Restore purchases" at the bottom left restores purchases. There are no loot boxes, currencies or subscriptions.

ABOUT THE THEME
The tone is warm and humorous. The humour is about the player's own small temptations, not about any faith. The game does not depict or refer to any real person, order or organisation, does not quote religious texts and gives no religious guidance. The money inside the game is fictional and cannot be bought or cashed out.

NOTIFICATIONS
Optional. Permission is asked on the morning of day 3 or from the settings screen. They are local reminders scheduled on the device 1, 3 and 7 days after the last play, never at night, and can be turned off in the game's settings.

DATA
We collect no data ourselves. Google AdMob may collect data to show the optional ad, as declared in App Privacy. Progress is stored only on the device. Purchases are handled by Apple through StoreKit; there is no server."""
YAS = dict(advertising=True, alcoholTobaccoOrDrugUseOrReferences="NONE", contests="NONE", datingAndRelationships=False, gambling=False, gamblingSimulated="NONE", gunsOrOtherWeapons="NONE",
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
    ("reklamsiz", "Reklamsız", "Gecenin bereketi reklam izlemeden gelir", 199.99),
]
URUN_NOT_R = "Gives the optional nightly game money without watching the rewarded ad. From night 3, at the night till, tap the green button on the left, then the second button in the panel. Non-consumable, restorable in gear icon > \"Looks\" > \"Restore purchases\"."
URUN_NOT = "Cosmetic look only, no gameplay effect. Open the gear icon (top right) > \"Görünüşler\" > the \"%s\" tab. Tap the row to preview, tap the red price button to buy. Non-consumable, restorable with \"Satın alımı geri yükle\"."

# İngilizce sayfa
EN = dict(
    ad="Mürit: Dervish Lodge Sim", alt="For the pot or your pocket?",
    anahtar="turkish,tea,bazaar,rhythm,ney,sufi,cat,story,offline,village,cozy,funny,cooking,choices,mini games",
    tanitim="Morning tea, noon bazaar, evening circle, and then the night's money: for the pot, or for your pocket? You choose.",
    aciklama="""You are the newest member of a neighbourhood dervish lodge. Brew the tea, walk the bazaar, keep the beat in the evening circle. When night falls, sit down with the day's money and decide: for the soup pot, or for your own pocket?

The game never forces you. Ask kindly or push hard. Do good or cut corners. The mürit-meter keeps track of it all.

A DAY AT THE LODGE
Serve each guest the tea they like. Ladle out soup at noon, then choose which of 14 shops to visit. Lend a hand in the afternoon. In the evening, join the rhythm circle or give advice. At night, split the money four ways: pot, poor, repairs, pocket.

18 MINI GAMES
Wash carpets, fry sweets, match shoes, string beads, draw calligraphy, deliver boxes by bike, settle quarrels. Special days bring candles, storms and a wedding.

JOIN THE CIRCLE
Start on the frame drum, then move on to ney, kudüm, rebab and kanun. Hold the rhythm and the circle grows night after night.

TREAT YOURSELF
Clothes, glasses, instruments, things for your room, a crown for the cat.

• New guests, questions and events every day
• A house that gets prettier as you repair it
• A warm, illustrated neighbourhood, and a cat
• In English and Turkish
• Plays offline, no account, no ad unless you ask for one

The whole game is free. Optional looks for the tea set, the cat and the house can be bought in the app. They only change appearance and give no advantage. You can preview each one before buying.

At the night till you may watch one ad a night for game money. If you don't want to, you never see one. The "Ad-free" item gives you that money without watching.

Mürit is a work of fiction. Its characters and events are not connected to any real person, institution or community.""")
URUN_EN = {"takim.lale": ("Tulip Tea Set", "White tea and soup set with red tulips"), "takim.telkari": ("Filigree Tea Set", "Silver swirls with turquoise stones"), "takim.gece": ("Night Tea Set", "Moon, stars and gold on deep blue"), "takim.karpuz": ("Watermelon Tea Set", "Tea and soup set with a watermelon look"),
    "kedi.sarman": ("Sarman the Cat", "The lodge cat becomes an orange tabby"), "kedi.komur": ("Kömür the Cat", "The lodge cat becomes dark grey"), "kedi.pamuk": ("Pamuk the Cat", "The lodge cat becomes snow white"), "kedi.tekir": ("Tekir the Cat", "The lodge cat becomes a brown tabby"),
    "ev.gul": ("Rose Lodge", "Dusty rose house with a blossoming tree"), "ev.limon": ("Lemon Lodge", "Yellow house with a fresh green tree"), "ev.lavanta": ("Lavender Lodge", "Purple house with a wisteria tree"),
    "reklamsiz": ("Ad-Free", "Get the nightly gift without watching ads")}

if not SATIS:
    def _cikar(s, a, b): i = s.index(a); return s[:i] + s[s.index(b, i):]
    ACIKLAMA = _cikar(ACIKLAMA, "Oyunun tamamı ücretsizdir.", "Mürit kurgu bir oyundur.")
    EN["aciklama"] = _cikar(EN["aciklama"], "The whole game is free.", "Mürit is a work of fiction.")
    NOT = _cikar(NOT, "IN-APP PURCHASES", "ABOUT THE THEME").replace("The game plays fully offline; a connection is needed only to buy or restore the optional looks.", "No in-app purchases in this version. The game plays fully offline.").replace(" Purchases are handled by Apple through StoreKit; there is no server.", "")
