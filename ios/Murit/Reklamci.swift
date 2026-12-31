import GoogleMobileAds
import UIKit
import UserMessagingPlatform

/// Gece kasasındaki isteğe bağlı ödüllü reklam (reklam.js). Oyuncu istemeden hiçbir reklam açılmaz.
/// Takip izni istenmez, kişiye özel reklam kapalıdır, içerik herkese uygun sınıfla sınırlıdır.
/// Google'ın kütüphanesi ilk kez gece kasasında başlatılır; "Reklamsız" alanlarda hiç başlatılmaz.
@MainActor
final class Reklamci: NSObject, FullScreenContentDelegate {
    #if DEBUG
    /// Google'ın deneme birimi: gerçek reklam çıkmaz
    private let birim = "ca-app-pub-3940256099942544/1712485313", deneme = true
    #else
    private let birim = Bundle.main.object(forInfoDictionaryKey: "ReklamBirimi") as? String ?? "", deneme = false
    #endif
    private var reklam: RewardedAd?
    private var geldi = Date.distantPast
    private var basladi = false, yukleniyor = false, odul = false, izinSoruldu = false
    /// Oyuna haber: hazir, riza, yok, acildi, odul, bos
    var soyle: ((String) -> Void)?

    /// Avrupa gibi yerlerde oyuncu reklam iznini sonradan değiştirebilmeli; ayarlarda düğmesi bununla görünür
    var tercihVar: Bool { izinSoruldu && ConsentInformation.shared.privacyOptionsRequirementStatus == .required }

    func hazirla() async {
        // Reklam bir saat geçerli
        if reklam != nil, Date().timeIntervalSince(geldi) < 3300 { soyle?("hazir"); return }
        reklam = nil
        await izinSor()
        if izinFormuGerek { soyle?("riza"); return }
        await yukle()
        soyle?(reklam == nil ? "yok" : "hazir")
    }

    func izle(_ ekran: UIViewController?) async {
        if izinFormuGerek {
            try? await ConsentForm.loadAndPresentIfRequired(from: ekran)
            await yukle()
        }
        guard let reklam, let ekran else { soyle?("yok"); return }
        odul = false
        reklam.present(from: ekran) { [weak self] in self?.odul = true }
    }

    func tercih(_ ekran: UIViewController?) async {
        try? await ConsentForm.presentPrivacyOptionsForm(from: ekran)
    }

    private var izinFormuGerek: Bool { izinSoruldu && ConsentInformation.shared.consentStatus == .required && ConsentInformation.shared.formStatus == .available }

    private func izinSor() async {
        guard !izinSoruldu else { return }
        izinSoruldu = await withCheckedContinuation { son in
            ConsentInformation.shared.requestConsentInfoUpdate(with: RequestParameters()) { hata in son.resume(returning: hata == nil) }
        }
    }

    private func yukle() async {
        guard !yukleniyor, !birim.isEmpty, deneme || ConsentInformation.shared.canRequestAds else { return }
        yukleniyor = true
        defer { yukleniyor = false }
        if !basladi {
            basladi = true
            let a = MobileAds.shared.requestConfiguration
            a.maxAdContentRating = .general
            a.publisherPrivacyPersonalizationState = .disabled
            a.setPublisherFirstPartyIDEnabled(false)
            await MobileAds.shared.start()
        }
        do {
            let r = try await RewardedAd.load(with: birim, request: Request())
            r.fullScreenContentDelegate = self
            reklam = r
            geldi = Date()
        } catch {
            #if DEBUG
            print("REKLAM hata", error.localizedDescription)
            #endif
        }
    }

    // Ödül, reklam kapanmadan önce bildirilir; para reklam kapanınca verilir
    func adWillPresentFullScreenContent(_ ad: FullScreenPresentingAd) { soyle?("acildi") }
    func adDidDismissFullScreenContent(_ ad: FullScreenPresentingAd) { reklam = nil; soyle?(odul ? "odul" : "bos") }
    func ad(_ ad: FullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: Error) { reklam = nil; soyle?("yok") }
}
