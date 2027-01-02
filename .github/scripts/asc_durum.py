"""Mağaza sayfasının şu anki hali. Yalnızca okur, hiçbir şeyi değiştirmez."""
import os, json
from asc_ortak import call, dene, uygulama, BUNDLE
def yaz(ad, v): print(f"{ad}: {json.dumps(v, ensure_ascii=False)}")
def oku(kimlik, kisa=False):
    a = uygulama(kimlik); i = a["id"]; print("=====", kimlik, i); yaz("app", a["attributes"])
    for inf in call("GET", f"/apps/{i}/appInfos")["data"]:
        yaz("appInfo " + inf["id"], inf["attributes"])
        for l in call("GET", f"/appInfos/{inf['id']}/appInfoLocalizations")["data"]: yaz("  dil " + l["id"], l["attributes"])
        for k in ("primaryCategory", "primarySubcategoryOne", "primarySubcategoryTwo", "secondaryCategory"):
            d = dene("GET", f"/appInfos/{inf['id']}/{k}"); yaz("  " + k, d and d.get("data") and d["data"]["id"])
        d = dene("GET", f"/appInfos/{inf['id']}/ageRatingDeclaration"); yaz("  yas", d and d["data"]["attributes"])
    for v in call("GET", f"/apps/{i}/appStoreVersions")["data"]:
        yaz("surum " + v["id"], v["attributes"])
        b = dene("GET", f"/appStoreVersions/{v['id']}/build"); yaz("  derleme", b and b.get("data") and b["data"]["attributes"]["version"])
        r = dene("GET", f"/appStoreVersions/{v['id']}/appStoreReviewDetail")
        yaz("  inceleme bilgisi", r and r.get("data") and {k: (x if k == "demoAccountRequired" else bool(x)) for k, x in r["data"]["attributes"].items()})
        if r and r.get("data"):
            e = dene("GET", f"/appStoreReviewDetails/{r['data']['id']}/appStoreReviewAttachments"); yaz("  inceleme ekleri", [(x["attributes"].get("fileSize"), (x["attributes"].get("fileName") or "")[-4:], (x["attributes"].get("assetDeliveryState") or {}).get("state")) for x in (e or {}).get("data", [])]); yaz("  notta video satırı", "VIDEO" in (r["data"]["attributes"].get("notes") or ""))
        for l in call("GET", f"/appStoreVersions/{v['id']}/appStoreVersionLocalizations")["data"]:
            yaz("  dil " + l["id"], l["attributes"])
            for tur in ("appScreenshotSets", "appPreviewSets"):
                for s in call("GET", f"/appStoreVersionLocalizations/{l['id']}/{tur}")["data"]:
                    al = "appScreenshots" if "Screen" in tur else "appPreviews"
                    yaz("    " + tur, [s["attributes"], [(x["attributes"]["fileName"], (x["attributes"].get("assetDeliveryState") or {}).get("state")) for x in call("GET", f"/{tur}/{s['id']}/{al}")["data"]]])
    p = dene("GET", f"/apps/{i}/appPriceSchedule"); yaz("fiyat", p and p.get("data") and p["data"]["id"])
    if p and p.get("data"):
        m = dene("GET", f"/appPriceSchedules/{p['data']['id']}/manualPrices", include="appPricePoint,territory"); yaz("  fiyat noktasi", m and [x["attributes"] for x in m.get("included", [])])
    av = dene("GET", f"/apps/{i}/appAvailabilityV2"); yaz("ulkeler", av and av.get("data") and av["data"]["attributes"])
    if av and av.get("data"):
        t = dene("GET", f"/v2/appAvailabilities/{av['data']['id']}/territoryAvailabilities", limit=200, include="territory")
        if t: yaz("  acik/kapali", [sum(1 for x in t["data"] if x["attributes"]["available"]), [x["relationships"]["territory"]["data"]["id"] for x in t["data"] if not x["attributes"]["available"]]])
    e = dene("GET", f"/apps/{i}/endUserLicenseAgreement"); yaz("eula", bool(e and e.get("data")))
oku(BUNDLE)
if os.environ.get("ORNEK_BUNDLE"): oku(os.environ["ORNEK_BUNDLE"])
