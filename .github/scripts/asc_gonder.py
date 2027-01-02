"""Hazır sürümü App Store incelemesine gönderir. Yalnızca Erol Can açıkça isteyince çalıştırılır. Satılan ürünleri eklemez, yayına çıkışı elle kalır."""
import os, sys, time
from asc_ortak import call, uygulama, Hata, BUNDLE
SURUM, DERLEME = "1.0", "1.29"  # gönderilmesi istenen sürüm; başka bir şey bağlıysa durur
if "3940256099942544" in open("ios/project.yml").read(): sys.exit("SORUN reklam numaraları hâlâ Google'ın deneme numaraları, gönderilmedi")
app = uygulama(BUNDLE)["id"]
s = next((x for x in call("GET", f"/apps/{app}/appStoreVersions")["data"] if x["attributes"]["versionString"] == SURUM), None)
if not s: sys.exit("SORUN sürüm yok")
a = s["attributes"]; b = call("GET", f"/appStoreVersions/{s['id']}/build").get("data"); no = b and b["attributes"]["version"]
print("sürüm", SURUM, "derleme", no, "durum", a["appVersionState"], "çıkış", a["releaseType"])
if a["appVersionState"] != "PREPARE_FOR_SUBMISSION": sys.exit("SORUN sürüm gönderilecek durumda değil")
if no != DERLEME or a["releaseType"] != "MANUAL": sys.exit("SORUN beklenen derleme ya da çıkış ayarı değil")
acik = call("GET", "/reviewSubmissions", **{"filter[app]": app, "filter[platform]": "IOS", "filter[state]": "READY_FOR_REVIEW"})["data"]
g = acik[0]["id"] if acik else call("POST", "/reviewSubmissions", {"data": {"type": "reviewSubmissions", "attributes": {"platform": "IOS"}, "relationships": {"app": {"data": {"type": "apps", "id": app}}}}})["data"]["id"]
L = call("GET", f"/reviewSubmissions/{g}/items", include="appStoreVersion")["data"]; ids = [((x["relationships"].get("appStoreVersion") or {}).get("data") or {}).get("id") for x in L]
if any(i != s["id"] for i in ids): sys.exit("SORUN gönderide beklenmeyen bir öğe var, gönderilmedi")
if not ids: call("POST", "/reviewSubmissionItems", {"data": {"type": "reviewSubmissionItems", "relationships": {"reviewSubmission": {"data": {"type": "reviewSubmissions", "id": g}}, "appStoreVersion": {"data": {"type": "appStoreVersions", "id": s["id"]}}}}})
call("PATCH", f"/reviewSubmissions/{g}", {"data": {"type": "reviewSubmissions", "id": g, "attributes": {"submitted": True}}})
time.sleep(8)
print("SONUÇ gönderi", call("GET", f"/reviewSubmissions/{g}")["data"]["attributes"]["state"], "| sürüm", call("GET", f"/appStoreVersions/{s['id']}")["data"]["attributes"]["appVersionState"])
