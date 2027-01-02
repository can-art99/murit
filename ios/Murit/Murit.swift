import AVFoundation
import SwiftUI
import UIKit
import WebKit

@main
struct MuritApp: App {
    init() {
        // Telefon sessizdeyken oyun da susar, arkada çalan müziği kesmez.
        try? AVAudioSession.sharedInstance().setCategory(.ambient)
    }
    private var oyun: some View {
        OyunGorunumu()
            .ignoresSafeArea()
            .statusBarHidden(true)
            .persistentSystemOverlays(.hidden)
            .defersSystemGestures(on: .all)
    }
    var body: some Scene {
        WindowGroup {
            #if DEBUG
            // Satın alma denemesinde oyun açılmaz, gerçek mağazaya bağlanıp sahte mağazayı bozmasın.
            if ProcessInfo.processInfo.environment["XCTestConfigurationFilePath"] != nil { Color.clear } else { oyun }
            #else
            oyun
            #endif
        }
    }
}

/// Oyun dosyalarını uygulamanın içinden `murit://localhost/` adresiyle sunar.
/// Böylece ses dosyaları ve kayıt, internet olmadan web sürümündeki gibi çalışır.
final class DosyaSunucusu: NSObject, WKURLSchemeHandler {
    private let turler = ["html": "text/html", "js": "text/javascript", "woff2": "font/woff2", "mp3": "audio/mpeg",
                          "m4a": "audio/mp4", "wav": "audio/wav", "png": "image/png", "webp": "image/webp"]

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, let kok = Bundle.main.resourceURL?.standardizedFileURL else { return }
        let yol = url.path.isEmpty || url.path == "/" ? "index.html" : String(url.path.dropFirst())
        let dosya = kok.appendingPathComponent(yol).standardizedFileURL
        let tur = turler[dosya.pathExtension.lowercased()]
        let veri = tur != nil && dosya.path.hasPrefix(kok.path + "/") ? try? Data(contentsOf: dosya) : nil
        let basliklar = ["Content-Type": tur ?? "text/plain", "Content-Length": String(veri?.count ?? 0), "Cache-Control": "no-store"]
        guard let yanit = HTTPURLResponse(url: url, statusCode: veri == nil ? 404 : 200, httpVersion: "HTTP/1.1", headerFields: basliklar) else { return }
        task.didReceive(yanit)
        task.didReceive(veri ?? Data())
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

struct OyunGorunumu: UIViewRepresentable {
    func makeCoordinator() -> Koordinator { Koordinator() }

    func makeUIView(context: Context) -> WKWebView {
        let ayar = WKWebViewConfiguration()
        ayar.setURLSchemeHandler(DosyaSunucusu(), forURLScheme: "murit")
        ayar.websiteDataStore = .default()
        // Oyunun sesi dokunuş beklemeden açılabilsin.
        ayar.mediaTypesRequiringUserActionForPlayback = []
        ayar.allowsInlineMediaPlayback = true
        ayar.userContentController.add(context.coordinator, name: "titre")
        ayar.userContentController.add(context.coordinator, name: "satis")
        ayar.userContentController.add(context.coordinator, name: "haber")
        ayar.userContentController.add(context.coordinator, name: "reklam")
        // Telefonun dili: oyun Türkçe telefonda Türkçe, öbürlerinde İngilizce açılır (index.html bakar)
        let dil = (Locale.preferredLanguages.first ?? "tr").lowercased().hasPrefix("tr") ? "tr" : "en"
        ayar.userContentController.addUserScript(WKUserScript(source: "window.TELEFON_DILI='\(dil)'", injectionTime: .atDocumentStart, forMainFrameOnly: true))
        #if DEBUG
        ayar.userContentController.addUserScript(WKUserScript(
            source: "window.hataListesi=[];addEventListener('error',e=>hataListesi.push(String(e.message)));addEventListener('unhandledrejection',e=>hataListesi.push(String(e.reason)));{const w=console.warn;console.warn=(...a)=>{hataListesi.push(a.join(' '));w(...a)}}",
            injectionTime: .atDocumentStart, forMainFrameOnly: true))
        #endif
        let web = WKWebView(frame: .zero, configuration: ayar)
        web.navigationDelegate = context.coordinator
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 0.973, green: 0.929, blue: 0.827, alpha: 1)
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.isScrollEnabled = false
        web.scrollView.bounces = false
        web.allowsLinkPreview = false
        context.coordinator.web = web
        context.coordinator.ac(web)
        return web
    }

    func updateUIView(_ web: WKWebView, context: Context) {}

    final class Koordinator: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
        weak var web: WKWebView?
        private let magaza = Magaza()
        private let haberci = Haberci()
        private let reklamci = Reklamci()
        private let secim = UISelectionFeedbackGenerator()
        private let bildirim = UINotificationFeedbackGenerator()
        private let darbe: [String: UIImpactFeedbackGenerator] = [
            "yumusak": .init(style: .soft), "hafif": .init(style: .light), "orta": .init(style: .medium), "agir": .init(style: .heavy),
        ]

        /// Oyundan gelen titreşim isteği. Motor her vuruştan sonra hazır tutulur, zikirde gecikme olmasın.
        func userContentController(_ denetci: WKUserContentController, didReceive ileti: WKScriptMessage) {
            if ileti.name == "satis" { satis(ileti.body as? [String: Any] ?? [:]); return }
            if ileti.name == "reklam" { reklam(ileti.body as? String ?? ""); return }
            if ileti.name == "haber" { haber(ileti.body as? [String: Any] ?? [:]); return }
            guard let tur = ileti.body as? String else { return }
            switch tur {
            case "secim": secim.selectionChanged(); secim.prepare()
            case "basari": bildirim.notificationOccurred(.success)
            case "uyari": bildirim.notificationOccurred(.warning)
            default: darbe[tur]?.impactOccurred(); darbe[tur]?.prepare()
            }
        }

        /// Oyundaki mağaza düğmeleri. Cevap yine oyuna, Satis nesnesine gider.
        private func satis(_ istek: [String: Any]) {
            let kod = istek["kod"] as? String ?? ""
            Task { @MainActor in
                switch istek["is"] as? String {
                case "ac":
                    oyuna("Satis.hak(l)", ["l": await magaza.haklar()])
                    oyuna("Satis.urunler(l)", ["l": await magaza.fiyatlar()])
                case "urunler":
                    oyuna("Satis.urunler(l)", ["l": await magaza.fiyatlar()])
                case "al", "geri":
                    let geri = istek["is"] as? String == "geri"
                    guard geri || Magaza.kodlar.contains(kod) else { return }
                    let sonuc = geri ? await magaza.geriYukle() : await magaza.al(kod)
                    var haklar = await magaza.haklar()
                    if sonuc == "oldu", !haklar.contains(kod) { haklar.append(kod) }
                    oyuna("Satis.hak(l);Satis.sonuc(k,s)", ["l": haklar, "k": kod, "s": sonuc])
                default: break
                }
            }
        }

        /// Bildirimler: oyun izin ister, sözleri kurar ya da siler. Cevap Haberci nesnesine gider.
        private func haber(_ istek: [String: Any]) {
            let liste = istek["l"] as? [[String: Any]] ?? []
            Task { @MainActor in
                switch istek["is"] as? String {
                case "durum": haberci.okundu(); let d = await haberci.durum(); oyuna("Haberci.hal(d)", ["d": d])
                case "izin": let d = await haberci.izin(); oyuna("Haberci.hal(d)", ["d": d])
                case "kur": haberci.kur(liste)
                case "hemen": if let ilk = liste.first { haberci.hemen(ilk) }
                case "sil": haberci.sil()
                case "ayar": if let u = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(u, options: [:], completionHandler: nil) }
                default: break
                }
            }
        }

        /// Ödüllü reklam: oyun hazırlatır, oyuncu isterse izler. Cevap Reklam nesnesine gider.
        private func reklam(_ istek: String) {
            Task { @MainActor in
                let ekran = web?.window?.rootViewController
                switch istek {
                case "hazirla": await reklamci.hazirla()
                case "izle": await reklamci.izle(ekran)
                case "tercih": await reklamci.tercih(ekran)
                default: break
                }
                oyuna("Reklam.tercihVar=v", ["v": reklamci.tercihVar])
            }
        }

        private func oyuna(_ js: String, _ veri: [String: Any]) {
            web?.callAsyncJavaScript(js, arguments: veri, in: nil, in: .page, completionHandler: nil)
        }

        override init() {
            super.init()
            reklamci.soyle = { [weak self] d in
                #if DEBUG
                print("REKLAM", d); fflush(stdout)
                #endif
                self?.oyuna("Reklam.hal(d)", ["d": d])
                if d == "odul" || d == "bos" { try? AVAudioSession.sharedInstance().setCategory(.ambient); self?.sesiUyandir() }
            }
            magaza.hakDegisti = { [weak self] l in self?.oyuna("Satis.hak(l)", ["l": l]) }
            let merkez = NotificationCenter.default
            merkez.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in self?.sesiUyandir() }
            merkez.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { [weak self] not in
                guard let ham = not.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
                      AVAudioSession.InterruptionType(rawValue: ham) == .ended else { return }
                self?.sesiUyandir()
            }
        }

        /// Çentik ve alt çizgi payını oyuna bildirir. Sayfanın kendi okuduğu değer ilk açılışta sıfır kalabiliyor.
        func payBildir() {
            guard let web, let pay = web.window?.safeAreaInsets else { return }
            web.evaluateJavaScript("(()=>{const p=document.getElementById('pay');if(p)p.style.padding='\(pay.top)px 0 \(pay.bottom)px'})();0", completionHandler: nil)
        }

        private func sesiUyandir() {
            payBildir()
            try? AVAudioSession.sharedInstance().setActive(true)
            web?.evaluateJavaScript("typeof Ses!=='undefined'&&Ses.durum()&&Ses.uyan();0", completionHandler: nil)
        }

        func ac(_ web: WKWebView) {
            guard let url = URL(string: "murit://localhost/index.html") else { return }
            web.load(URLRequest(url: url))
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            payBildir()
            DispatchQueue.main.asyncAfter(deadline: .now() + 1) { [weak self] in self?.payBildir() }
            #if DEBUG
            dene(webView)
            #endif
        }

        #if DEBUG
        // Simülatör denemesi: SAHNE ortam değişkenindeki ekranı açar, kayıt, ses ve yazı tipini denetler, sonucu derleme kaydına yazar.
        private func dene(_ webView: WKWebView) {
            let sahne = ProcessInfo.processInfo.environment["SAHNE"] ?? "giris"
            DispatchQueue.main.asyncAfter(deadline: .now() + 4) {
                let js = """
                const once=localStorage.getItem('deneme');localStorage.setItem('deneme','1');
                for(let i=0;i<60&&!(document.getElementById('acilis').hidden&&RES.oda22&&RES.e_kasap);i++)await new Promise(r=>setTimeout(r,250));
                Ses.uyan();
                if(sahne!=='giris'){
                 S=yeniOyun();S.gun=9;S.para=190;S.mm=63;S.kazanDun=80;S.top={kazan:320,fakir:70,tamir:120,cep:20};
                 if(sahne==='cay'){S.gelen=[{id:'ogretmen',renk:'tavsan',seker:1},{id:'mufettis',renk:'acik',seker:2,acele:1},{id:'teyze',renk:'demli',seker:0}];git(Cay)}
                 else if(sahne==='sofra'){S.gelen=[{id:'ruya'}];ogleyeGec()}
                 else if(sahne==='sokak')git(Sokak)
                 else if(sahne==='carsi'){S.esnaf='kasap';git(Carsi)}
                 else if(sahne==='kapi'){S.olay='mufettis';git(Kapi)}
                 else if(sahne==='aksam'){S.halka=14;git(Aksam)}
                 else if(sahne==='zikir'){S.halka=20;git(Zikir)}
                 else if(sahne==='sohbet'){S.halka=14;git(Sohbet)}
                 else if(sahne==='dukkan'){S.para=400;git(Dukkan)}
                 else if(sahne==='kandil'){S.gun=4;git(KandilGece)}
                 else if(sahne==='asure'){S.gun=8;git(Asure)}
                 else if(sahne==='firtina'){S.gun=10;S.halka=20;git(Firtina)}
                 else if(sahne==='dugun'){S.gun=12;git(Dugun)}
                 else if(sahne==='gece')git(Gece)
                 else if(sahne==='reklam'||sahne==='reklamizle'){git(Gece);for(let i=0;i<100&&Reklam.hal_!=='hazir';i++)await new Promise(r=>setTimeout(r,250));if(sahne==='reklam')Panel.ac('reklam');else Reklam.izle()}
                 else if(sahne==='sayfa'){S.haber=[['yeni:mufettis',SOZ.haber.yeni.mufettis],['kazan',SOZ.haber.tabak(8)]];git(Sayfa)}
                 else if(sahne==='defter')Defter.ac(Sayfa);
                 else if(sahne==='gorunus'){git(Sokak);await new Promise(r=>setTimeout(r,1500));Panel.ac('ayar');Takim.tb='kedi';Takim.hepsi();Panel.ac('takim');await new Promise(r=>setTimeout(r,1500));Takim.tak('sarman')}
                 else if(sahne==='ayarlar'||sahne==='basarim'){git(Sokak);await new Promise(r=>setTimeout(r,1500));Panel.ac(sahne==='ayarlar'?'ayar':'basari');for(const t of Object.keys(Titre.MS))Titre.yap(t)}
                }else{S=S||yeniOyun();Kayit.yaz()}
                await new Promise(r=>setTimeout(r,2500));
                let kare=0;const t0=performance.now();await new Promise(r=>{const f=()=>{kare++;performance.now()-t0<3000?requestAnimationFrame(f):r()};f()});
                return JSON.stringify({sahne,en:innerWidth,boy:innerHeight,dpr:devicePixelRatio,H,ust:Math.round(sT),alt:Math.round(sB),kareSn:Math.round(kare/3),
                 yaziTipi:document.fonts.check('40px "Laila Oyun"'),ses:Ses.durum(),resim:Object.keys(RES).length,
                 titre:Titre.varMi(),reklam:Reklam.hal_,satis:[Takim.satis,Satis.durum,Object.keys(Satis.fiyat).length,Takim.kul.kedi,Takim.v.kedi],kayit:(localStorage.getItem(KAYIT)||'').length,oncekiAcilis:once,hatalar:window.hataListesi});
                """
                webView.callAsyncJavaScript(js, arguments: ["sahne": sahne], in: nil, in: .page) { sonuc in
                    switch sonuc {
                    case .success(let v): print("DENEME", v)
                    case .failure(let e): print("DENEME HATA", e)
                    }
                    fflush(stdout)
                }
            }
        }
        #endif

        // iOS belleği boşaltırsa oyun yeniden açılır, kayıt yerinde durur.
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { ac(webView) }

        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            decisionHandler(navigationAction.request.url?.scheme == "murit" ? .allow : .cancel)
        }
    }
}
