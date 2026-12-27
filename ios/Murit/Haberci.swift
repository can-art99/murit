import UIKit
import UserNotifications

/// Oyuncu uzun süre girmezse gelen haberler. Sözleri ve günleri oyun seçer (bildirim.js), burada yalnızca telefona kurulur. Sunucu yoktur.
@MainActor
final class Haberci: NSObject, UNUserNotificationCenterDelegate {
    private let merkez = UNUserNotificationCenter.current()

    override init() {
        super.init()
        merkez.delegate = self
    }

    func durum() async -> String {
        await withCheckedContinuation { son in
            merkez.getNotificationSettings { a in
                switch a.authorizationStatus {
                case .notDetermined: son.resume(returning: "sor")
                case .denied: son.resume(returning: "yok")
                default: son.resume(returning: "izin")
                }
            }
        }
    }

    func izin() async -> String {
        _ = try? await merkez.requestAuthorization(options: [.alert, .sound])
        return await durum()
    }

    /// Eskilerin yerine yenilerini kurar. `z`: yıl, ay, gün, saat, dakika
    func kur(_ liste: [[String: Any]]) {
        for h in liste.prefix(8) {
            guard let kimlik = h["id"] as? String, let z = h["z"] as? [Int], z.count == 5, let icerik = icerik(h) else { continue }
            let an = DateComponents(year: z[0], month: z[1], day: z[2], hour: z[3], minute: z[4])
            merkez.add(UNNotificationRequest(identifier: kimlik, content: icerik, trigger: UNCalendarNotificationTrigger(dateMatching: an, repeats: false)))
        }
    }

    /// İzin verilince gelen ilk selam
    func hemen(_ h: [String: Any]) {
        guard let icerik = icerik(h) else { return }
        merkez.add(UNNotificationRequest(identifier: "selam", content: icerik, trigger: UNTimeIntervalNotificationTrigger(timeInterval: 2, repeats: false)))
    }

    func sil() {
        merkez.removeAllPendingNotificationRequests()
        merkez.removeAllDeliveredNotifications()
    }

    func okundu() { merkez.removeAllDeliveredNotifications() }

    private func icerik(_ h: [String: Any]) -> UNNotificationContent? {
        guard let baslik = h["b"] as? String, let yazi = h["t"] as? String else { return nil }
        let i = UNMutableNotificationContent()
        i.title = baslik
        i.body = yazi
        i.sound = .default
        return i
    }

    /// Oyun açıkken yalnızca ilk selam görünür
    nonisolated func userNotificationCenter(_ merkez: UNUserNotificationCenter, willPresent bildirim: UNNotification,
                                            withCompletionHandler son: @escaping (UNNotificationPresentationOptions) -> Void) {
        son(bildirim.request.identifier == "selam" ? [.banner] : [])
    }
}
