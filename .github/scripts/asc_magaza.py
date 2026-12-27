import urllib.error
"""Mağaza sayfasını doldurur: metinler, görseller, video, yaş soruları, kategori, fiyat, ülkeler, derleme. İNCELEMEYE GÖNDERMEZ.
Tekrar çalıştırılabilir: aynı olanı atlar. Metinler magaza/metin.py, görseller magaza-medya dalında."""
import hashlib, os, sys, time, urllib.request
sys.path.insert(0, "magaza")
import metin as M
from asc_ortak import call, dene, uygulama, Hata, BUNDLE
a = uygulama(BUNDLE); app = a["id"]; ORN = uygulama(os.environ["ORNEK_BUNDLE"])["id"]; sorun = []
def adim(ad, f):
    try: r = f(); print("TAMAM", ad, r or "")
    except Hata as e: sorun.append(ad); print("SORUN", ad, e)
def veri(t, i=None, attr=None, rel=None):
    d = {"type": t}
    if i: d["id"] = i
    if attr: d["attributes"] = attr
    if rel: d["relationships"] = {k: {"data": v if isinstance(v, list) else {"type": v[0], "id": v[1]}} for k, v in rel.items()}
    return {"data": d}
def oku(u):
    for i in range(12): # GitHub yoğunken 503 verebiliyor
        try:
            with urllib.request.urlopen(u, timeout=120) as r: return r.read()
        except (urllib.error.URLError, TimeoutError):
            if i == 11: raise
            time.sleep(10)
def sayfa(n):
    for i in range(20): # GitHub Pages birkaç dakikada yenilenir
        try:
            if b"tursucuerolcan2" in oku(M.SITE + n): return M.SITE + n
        except Exception: pass
        time.sleep(15)
    raise Hata("sayfa açılmıyor: " + n)
inf = next(x for x in call("GET", f"/apps/{app}/appInfos")["data"] if x["attributes"]["state"] == "PREPARE_FOR_SUBMISSION")["id"]
sur = next(x for x in call("GET", f"/apps/{app}/appStoreVersions")["data"] if x["attributes"]["appVersionState"] == "PREPARE_FOR_SUBMISSION")["id"]
def dil(ust, ust_id, tur, rel, kod, attr={}): # dildeki kayıt, yoksa açılır
    v = next((x["id"] for x in call("GET", f"/{ust}/{ust_id}/{tur}")["data"] if x["attributes"]["locale"] == kod), None)
    return v or call("POST", f"/{tur}", veri(tur, None, dict(locale=kod, **attr), {rel: (ust, ust_id)}))["data"]["id"]
il = dil("appInfos", inf, "appInfoLocalizations", "appInfo", "tr"); sl = dil("appStoreVersions", sur, "appStoreVersionLocalizations", "appStoreVersion", "tr")
adim("ad", lambda: call("PATCH", f"/appInfoLocalizations/{il}", veri("appInfoLocalizations", il, dict(name=M.AD))) and M.AD)
adim("alt başlık ve gizlilik adresi", lambda: call("PATCH", f"/appInfoLocalizations/{il}", veri("appInfoLocalizations", il, dict(subtitle=M.ALT, privacyPolicyUrl=sayfa("privacy.html")))) and None)
adim("açıklama, anahtar kelime, destek", lambda: call("PATCH", f"/appStoreVersionLocalizations/{sl}", veri("appStoreVersionLocalizations", sl, dict(description=M.ACIKLAMA, keywords=M.ANAHTAR, promotionalText=M.TANITIM, supportUrl=sayfa("support.html"), marketingUrl=M.SITE))) and None)
adim("kategori", lambda: call("PATCH", f"/appInfos/{inf}", veri("appInfos", inf, None, dict(primaryCategory=("appCategories", "GAMES"), primarySubcategoryOne=("appCategories", "GAMES_SIMULATION"), primarySubcategoryTwo=("appCategories", "GAMES_CASUAL")))) and None)
yid = call("GET", f"/appInfos/{inf}/ageRatingDeclaration")["data"]["id"]
adim("yaş soruları", lambda: call("PATCH", f"/ageRatingDeclarations/{yid}", veri("ageRatingDeclarations", yid, M.YAS)) and None)
adim("içerik hakları", lambda: call("PATCH", f"/apps/{app}", veri("apps", app, dict(contentRightsDeclaration="USES_THIRD_PARTY_CONTENT"))) and None)
adim("telif ve elle yayın", lambda: call("PATCH", f"/appStoreVersions/{sur}", veri("appStoreVersions", sur, dict(copyright=M.TELIF, releaseType="MANUAL"))) and None)
def derleme():
    b = call("GET", "/builds", **{"filter[app]": app, "sort": "-uploadedDate", "limit": 1, "filter[processingState]": "VALID"})["data"][0]
    call("PATCH", f"/appStoreVersions/{sur}/relationships/build", {"data": {"type": "builds", "id": b["id"]}}); return b["attributes"]["version"]
adim("derleme", derleme)
def inceleme(): # iletişim bilgisi aynı hesabın öbür oyunundan alınır, yazdırılmaz
    ov = call("GET", f"/apps/{ORN}/appStoreVersions")["data"][0]["id"]; o = call("GET", f"/appStoreVersions/{ov}/appStoreReviewDetail")["data"]["attributes"]
    at = {k: o[k] for k in ("contactFirstName", "contactLastName", "contactPhone", "contactEmail")}; at.update(demoAccountRequired=False, notes=M.NOT)
    try: v = call("GET", f"/appStoreVersions/{sur}/appStoreReviewDetail").get("data")
    except Hata: v = None
    if v: call("PATCH", f"/appStoreReviewDetails/{v['id']}", veri("appStoreReviewDetails", v["id"], at))
    else: call("POST", "/appStoreReviewDetails", veri("appStoreReviewDetails", None, at, dict(appStoreVersion=("appStoreVersions", sur))))
adim("inceleme bilgisi", inceleme)
def fiyat():
    p = next(x for x in call("GET", f"/apps/{app}/appPricePoints", **{"filter[territory]": "USA", "limit": 200})["data"] if float(x["attributes"]["customerPrice"]) == 0)["id"]
    call("POST", "/appPriceSchedules", {"data": {"type": "appPriceSchedules", "relationships": {"app": {"data": {"type": "apps", "id": app}}, "baseTerritory": {"data": {"type": "territories", "id": "USA"}}, "manualPrices": {"data": [{"type": "appPrices", "id": "${f}"}]}}},
         "included": [{"type": "appPrices", "id": "${f}", "attributes": {"startDate": None}, "relationships": {"appPricePoint": {"data": {"type": "appPricePoints", "id": p}}}}]}); return "ücretsiz"
adim("fiyat", fiyat)
def ulke():
    try:
        if call("GET", f"/apps/{app}/appAvailabilityV2").get("data"): return "zaten var"
    except Hata: pass
    o = call("GET", f"/apps/{ORN}/appAvailabilityV2")["data"]["id"]; t = call("GET", f"/v2/appAvailabilities/{o}/territoryAvailabilities", limit=200, include="territory")["data"]
    L = [(x["relationships"]["territory"]["data"]["id"], x["attributes"]["available"]) for x in t]
    call("POST", "/v2/appAvailabilities", {"data": {"type": "appAvailabilities", "attributes": {"availableInNewTerritories": False}, "relationships": {"app": {"data": {"type": "apps", "id": app}},
         "territoryAvailabilities": {"data": [{"type": "territoryAvailabilities", "id": "${%s}" % k} for k, _ in L]}}},
         "included": [{"type": "territoryAvailabilities", "id": "${%s}" % k, "attributes": {"available": v}, "relationships": {"territory": {"data": {"type": "territories", "id": k}}}} for k, v in L]}); return sum(v for _, v in L)
adim("ülkeler", ulke)
HAM = "https://raw.githubusercontent.com/can-art99/murit/magaza-medya/"
def yukle(tur, set_, alan, deger, dosyalar, ek={}, sl=sl):
    s = next((x for x in call("GET", f"/appStoreVersionLocalizations/{sl}/{set_}")["data"] if x["attributes"][alan] == deger), None) or call("POST", f"/{set_}", veri(set_, None, {alan: deger}, dict(appStoreVersionLocalization=("appStoreVersionLocalizations", sl))))["data"]
    eski = {x["attributes"]["fileName"]: x for x in call("GET", f"/{set_}/{s['id']}/{tur}")["data"]}; sira = []
    for d in dosyalar:
        b = oku(HAM + d); md = hashlib.md5(b).hexdigest(); e = eski.pop(d, None)
        if e and e["attributes"].get("sourceFileChecksum") == md and (e["attributes"].get("assetDeliveryState") or {}).get("state") != "FAILED": sira.append(e["id"]); continue
        if e: call("DELETE", f"/{tur}/{e['id']}")
        r = call("POST", f"/{tur}", veri(tur, None, dict(fileName=d, fileSize=len(b), **ek), {set_[:-1]: (set_, s["id"])}))["data"]
        for o in r["attributes"]["uploadOperations"]:
            q = urllib.request.Request(o["url"], method=o["method"], data=b[o["offset"]:o["offset"] + o["length"]], headers={h["name"]: h["value"] for h in o["requestHeaders"]}); urllib.request.urlopen(q, timeout=300).read()
        call("PATCH", f"/{tur}/{r['id']}", veri(tur, r["id"], dict(uploaded=True, sourceFileChecksum=md))); sira.append(r["id"])
    for x in eski.values(): call("DELETE", f"/{tur}/{x['id']}")
    call("PATCH", f"/{set_}/{s['id']}/relationships/{tur}", {"data": [{"type": tur, "id": i} for i in sira]})
    for _ in range(60):
        L = call("GET", f"/{set_}/{s['id']}/{tur}")["data"]; D = [(x["attributes"].get("assetDeliveryState") or {}).get("state") for x in L]
        if all(q in ("COMPLETE", "FAILED") for q in D): break
        time.sleep(15)
    if "FAILED" in D: raise Hata("Apple dosyayı reddetti: " + str([(x["attributes"]["assetDeliveryState"].get("errors")) for x in L]))
    return f"{len(L)} dosya {set(D)}"
for ek, sg, vg in (("69", "APP_IPHONE_67", "IPHONE_67"), ("63", "APP_IPHONE_61", "IPHONE_61")):
    adim("görseller " + ek, lambda: yukle("appScreenshots", "appScreenshotSets", "screenshotDisplayType", sg, [f"Murit-TR-{i}-{ek}.jpg" for i in range(1, 11)]))
    adim("video " + ek, lambda: yukle("appPreviews", "appPreviewSets", "previewType", vg, ["Murit-Tanitim-TR-2.mp4"], dict(mimeType="video/mp4", previewFrameTimeCode="00:00:00:20")))
def ingilizce():
    e = M.EN; i2 = dil("appInfos", inf, "appInfoLocalizations", "appInfo", "en-US", dict(name=e["ad"])); call("PATCH", f"/appInfoLocalizations/{i2}", veri("appInfoLocalizations", i2, dict(name=e["ad"], subtitle=e["alt"], privacyPolicyUrl=sayfa("privacy.html"))))
    global s2; s2 = dil("appStoreVersions", sur, "appStoreVersionLocalizations", "appStoreVersion", "en-US")
    call("PATCH", f"/appStoreVersionLocalizations/{s2}", veri("appStoreVersionLocalizations", s2, dict(description=e["aciklama"], keywords=e["anahtar"], promotionalText=e["tanitim"], supportUrl=sayfa("support.html"), marketingUrl=M.SITE))); return e["ad"]
s2 = None; adim("İngilizce metinler", ingilizce)
if s2:
    for ek, sg in (("69", "APP_IPHONE_67"), ("63", "APP_IPHONE_61")): adim("İngilizce görseller " + ek, lambda: yukle("appScreenshots", "appScreenshotSets", "screenshotDisplayType", sg, [f"Murit-EN-{i}-{ek}.jpg" for i in range(1, 11)], sl=s2))
    for ek, vg in (("69", "IPHONE_67"), ("63", "IPHONE_61")): adim("İngilizce video " + ek, lambda: yukle("appPreviews", "appPreviewSets", "previewType", vg, ["Murit-Tanitim-EN.mp4"], dict(mimeType="video/mp4", previewFrameTimeCode="00:00:00:20"), sl=s2))
# iOS 27: sayfanın üstündeki geniş görsel ve arama sonucu görseli. Önce uygulamanın görsel kitaplığına yüklenir, sonra sürümün diline yerleştirilir
kitaplik = {}
def yerlestir(tur, dosya, dl):
    b = oku(HAM + dosya); ad = dosya[:-4] + "-" + hashlib.md5(b).hexdigest()[:8] + ".png"
    c = call("GET", f"/appStoreVersionLocalizations/{dl}/placements?include=image"); isim = {x["id"]: x["attributes"].get("fileName") for x in c.get("included", [])}
    for x in c["data"]:
        if x["attributes"].get("placementType") != tur: continue
        if isim.get(((x["relationships"].get("image") or {}).get("data") or {}).get("id")) == ad: return "zaten var"
        call("DELETE", f"/appAssetLibraryPlacements/{x['id']}")
    if ad not in kitaplik:
        lib = call("GET", f"/apps/{app}/assetLibrary")["data"]["id"]
        r = call("POST", "/appAssetLibraryImages", veri("appAssetLibraryImages", None, dict(category="CREATIVE_ASSETS", fileName=ad, fileSize=len(b)), dict(assetLibrary=("appAssetLibraries", lib))))["data"]
        for o in r["attributes"]["uploadOperations"]:
            q = urllib.request.Request(o["url"], method=o["method"], data=b[o["offset"]:o["offset"] + o["length"]], headers={h["name"]: h["value"] for h in o["requestHeaders"]}); urllib.request.urlopen(q, timeout=300).read()
        call("PATCH", f"/appAssetLibraryImages/{r['id']}", veri("appAssetLibraryImages", r["id"], dict(uploaded=True)))
        for _ in range(40):
            d = call("GET", f"/appAssetLibraryImages/{r['id']}")["data"]["attributes"].get("state")
            if d not in ("AWAITING_UPLOAD", "UPLOAD_COMPLETE"): break
            time.sleep(10)
        if d != "PREPARE_FOR_SUBMISSION": raise Hata(f"görsel durumu {d}")
        kitaplik[ad] = r["id"]
    y = call("POST", "/appAssetLibraryPlacements", veri("appAssetLibraryPlacements", None, dict(placementType=tur), dict(appStoreVersionLocalization=("appStoreVersionLocalizations", dl), image=("appAssetLibraryImages", kitaplik[ad]))))["data"]
    return y["attributes"].get("state") or "yerleşti"
for ek, dl in (("TR", sl), ("EN", s2)):
    if dl:
        adim("üst görsel " + ek, lambda: yerlestir("PRODUCT_PAGE_HEADER_ASSET", "Murit-Ust.png", dl)); adim("arama görseli " + ek, lambda: yerlestir("APP_STORE_SEARCH_RESULTS_ASSET", f"Murit-Arama-{ek}.png", dl))
print("SONUÇ", "sorunlu: " + ", ".join(sorun) if sorun else "hepsi yazıldı, incelemeye gönderilmedi"); sys.exit(bool(sorun))
