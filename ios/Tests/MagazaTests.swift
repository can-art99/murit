import StoreKit
import StoreKitTest
import XCTest
@testable import Murit

/// Satın almayı Apple'ın sahte mağazasıyla dener: fiyat, alma, vazgeçme, onay bekleme, geri yükleme, iade. Gerçek para çekilmez.
@MainActor
final class MagazaTests: XCTestCase {
    private var sahte: SKTestSession!
    private let kod = "com.canart99.murit.takim.lale"

    override func setUp() async throws {
        sahte = try SKTestSession(configurationFileNamed: "Murit")
        sahte.resetToDefaultState()
        sahte.clearTransactions()
        sahte.disableDialogs = true
    }

    func testFiyatlarGelir() async {
        do { print("FIYAT ham", try await Product.products(for: Magaza.kodlar).count, "ulke", await Storefront.current?.countryCode ?? "-") } catch { print("FIYAT hata", error) }
        let f = await Magaza().fiyatlar()
        XCTAssertEqual(f.count, 11)
        XCTAssertTrue(f.allSatisfy { !$0[1].isEmpty })
        print("FIYAT", f)
    }

    func testAlVeKalir() async {
        let m = Magaza()
        var h = await m.haklar()
        XCTAssertEqual(h, [])
        let s = await m.al(kod)
        XCTAssertEqual(s, "oldu")
        h = await m.haklar()
        XCTAssertEqual(h, [kod])
        // Oyun yeniden açılmış gibi: hak yerinde durur
        h = await Magaza().haklar()
        XCTAssertEqual(h, [kod])
    }

    func testOnayBekler() async throws {
        sahte.askToBuyEnabled = true
        let m = Magaza(); let geldi = expectation(description: "onay"); geldi.assertForOverFulfill = false
        m.hakDegisti = { if $0 == [self.kod] { geldi.fulfill() } }
        let s = await m.al(kod)
        XCTAssertEqual(s, "bekliyor")
        let h = await m.haklar()
        XCTAssertEqual(h, [])
        let i = try XCTUnwrap(sahte.allTransactions().first)
        try sahte.approveAskToBuyTransaction(identifier: i.identifier)
        await fulfillment(of: [geldi], timeout: 15)
    }

    func testIadeGeriAlir() async throws {
        let m = Magaza()
        let s = await m.al(kod)
        XCTAssertEqual(s, "oldu")
        let i = try XCTUnwrap(sahte.allTransactions().first)
        try sahte.refundTransaction(identifier: i.identifier)
        for _ in 0..<20 { if await m.haklar().isEmpty { break }; try await Task.sleep(nanoseconds: 500_000_000) }
        let h = await m.haklar()
        XCTAssertEqual(h, [])
    }

    func testOlmayanUrun() async {
        let s = await Magaza().al("com.canart99.murit.takim.yok")
        XCTAssertEqual(s, "hata")
    }
}
