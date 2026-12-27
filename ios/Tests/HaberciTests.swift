import UserNotifications
import XCTest
@testable import Murit

@MainActor
final class HaberciTests: XCTestCase {
    /// İzin sorulmadan da kurulan haber telefonda bekler: sayı, metin ve tarih doğru mu, ikinci kurulum eskisinin yerine geçiyor mu
    func testKurVeSil() async throws {
        let h = Haberci(), merkez = UNUserNotificationCenter.current()
        let d = await h.durum()
        XCTAssertTrue(["sor", "izin", "yok"].contains(d))
        h.sil()
        let l: [[String: Any]] = [["id": "gun1", "b": "Bir", "t": "Yazı", "z": [2030, 1, 2, 10, 5]], ["id": "gun3", "b": "Üç", "t": "Yazı", "z": [2030, 1, 4, 10, 5]], ["id": "bozuk"]]
        h.kur(l)
        h.kur([["id": "gun1", "b": "Yeni", "t": "Yazı", "z": [2030, 1, 2, 20, 30]]])
        try await Task.sleep(nanoseconds: 1_500_000_000)
        let q = await merkez.pendingNotificationRequests()
        print("HABER durum", d, "bekleyen", q.map { [$0.identifier, $0.content.title] })
        if d == "izin" || !q.isEmpty {
            XCTAssertEqual(Set(q.map(\.identifier)), ["gun1", "gun3"])
            XCTAssertEqual(q.first { $0.identifier == "gun1" }?.content.title, "Yeni")
            XCTAssertEqual((q.first { $0.identifier == "gun1" }?.trigger as? UNCalendarNotificationTrigger)?.dateComponents.hour, 20)
        }
        h.sil()
    }
}
