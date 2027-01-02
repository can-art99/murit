"""Dış test grubunu ve herkese açık TestFlight bağlantısını kurar (en çok SINIR kişi), test bilgilerini doldurur. Gruba sürüm EKLEMEZ, yani Apple'ın test incelemesine bir şey göndermez."""
import base64, sys
from asc_ortak import call, uygulama, BUNDLE
GRUP, SINIR = "Mürit Dış Test", 50
app = uygulama(BUNDLE)["id"]
BILGI = {
 "tr": "Dergâhın yeni müridi sensin. Sabah çay demle, çarşıyı dolaş, akşam halkada ritmi tut. Gece paranın başına otur: Kazana mı, cebe mi? Takıldığın ya da garip gelen yeri ekran görüntüsüyle yollaman yeterli.",
 "en-US": "You are the newest member of a neighbourhood dervish lodge. Brew tea, walk the bazaar, keep the beat in the evening circle, and decide at night: for the pot or your pocket? If something looks odd, just send a screenshot."}
var = {x["attributes"]["locale"]: x["id"] for x in call("GET", f"/apps/{app}/betaAppLocalizations")["data"]}
for dil, y in BILGI.items():
    at = dict(description=y, feedbackEmail="tursucuerolcan2@gmail.com", privacyPolicyUrl="https://can-art99.github.io/murit/privacy.html")
    if dil in var: call("PATCH", f"/betaAppLocalizations/{var[dil]}", {"data": {"type": "betaAppLocalizations", "id": var[dil], "attributes": at}})
    else: call("POST", "/betaAppLocalizations", {"data": {"type": "betaAppLocalizations", "attributes": {"locale": dil, **at}, "relationships": {"app": {"data": {"type": "apps", "id": app}}}}})
    print("TAMAM test bilgisi", dil)
s = next(x for x in call("GET", f"/apps/{app}/appStoreVersions")["data"] if x["attributes"]["versionString"] == "1.0")
o = call("GET", f"/appStoreVersions/{s['id']}/appStoreReviewDetail")["data"]["attributes"]; d = call("GET", f"/apps/{app}/betaAppReviewDetail")["data"]["id"]
call("PATCH", f"/betaAppReviewDetails/{d}", {"data": {"type": "betaAppReviewDetails", "id": d, "attributes": {**{k: o[k] for k in ("contactFirstName", "contactLastName", "contactPhone", "contactEmail")}, "demoAccountRequired": False, "notes": o["notes"]}}}); print("TAMAM iletişim ve not")
g = next((x for x in call("GET", f"/apps/{app}/betaGroups", limit=50)["data"] if not x["attributes"].get("isInternalGroup")), None)
at = dict(publicLinkEnabled=True, publicLinkLimitEnabled=True, publicLinkLimit=SINIR, feedbackEnabled=True)
if g: call("PATCH", f"/betaGroups/{g['id']}", {"data": {"type": "betaGroups", "id": g["id"], "attributes": at}})
else: g = call("POST", "/betaGroups", {"data": {"type": "betaGroups", "attributes": {"name": GRUP, **at}, "relationships": {"app": {"data": {"type": "apps", "id": app}}}}})["data"]
a = call("GET", f"/betaGroups/{g['id']}")["data"]["attributes"]
print("SONUÇ", a["name"], "iç grup", a["isInternalGroup"], "link açık", a["publicLinkEnabled"], "sınır", a["publicLinkLimitEnabled"], a["publicLinkLimit"], "sürüm sayısı", len(call("GET", f"/betaGroups/{g['id']}/builds")["data"]))
print("KOD", base64.b64encode((a.get("publicLink") or "yok").encode()).decode())
print("sürüm durumu", s["attributes"]["appVersionState"])
