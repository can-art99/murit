"""Mürit Simülatörü'nün App Store Connect hazırlığı. Mağaza incelemesine bir şey göndermez, başka uygulamanın kaydını değiştirmez.
1) Paket kimliği yoksa ekler. 2) Uygulama kaydı açılmış mı bakar. 3) Kayıt varsa dahili test grubunu kurar.
Kayıtlar herkese açık olduğu için e-posta ve ad yazdırmaz."""
import json, os, sys, time, urllib.error, urllib.parse, urllib.request
import jwt

KEY, ISSUER, P8, BUNDLE = os.environ["KEY"], os.environ["ISSUER"], os.environ["P8_PATH"], os.environ["BUNDLE_ID"]
AD, GRUP, ORNEK = "Murit", "Mürit Test", os.environ.get("ORNEK_BUNDLE", "")
API = "https://api.appstoreconnect.apple.com/v1"

def call(method, path, body=None, **q):
    now = int(time.time())
    tok = jwt.encode({"iss": ISSUER, "iat": now, "exp": now + 600, "aud": "appstoreconnect-v1"}, open(P8).read(), algorithm="ES256", headers={"kid": KEY})
    url = API + path + ("?" + urllib.parse.urlencode(q) if q else "")
    req = urllib.request.Request(url, method=method, data=json.dumps(body).encode() if body else None,
                                 headers={"Authorization": "Bearer " + tok, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req) as r:
            raw = r.read()
            return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
        hatalar = json.loads(e.read() or b"{}").get("errors", [])
        sys.exit(f"HATA {method} {path.split('/')[1]} {e.code}: " + "; ".join(h.get("title", "") + " / " + h.get("detail", "") for h in hatalar)[:500])

def uygulama(kimlik):
    return next((a["id"] for a in call("GET", "/apps", **{"filter[bundleId]": kimlik})["data"] if a["attributes"]["bundleId"] == kimlik), None)

var = [b for b in call("GET", "/bundleIds", **{"filter[identifier]": BUNDLE, "limit": 200})["data"] if b["attributes"]["identifier"] == BUNDLE]
if var:
    print("SONUC kimlik: zaten var")
else:
    call("POST", "/bundleIds", {"data": {"type": "bundleIds", "attributes": {"identifier": BUNDLE, "name": AD, "platform": "IOS"}}})
    print("SONUC kimlik: eklendi")

app = uygulama(BUNDLE)
if not app:
    print("SONUC uygulama: kayit henuz acilmamis"); sys.exit(0)
print("SONUC uygulama: kayit var")

grup = next((g for g in call("GET", f"/apps/{app}/betaGroups", limit=50)["data"] if g["attributes"].get("isInternalGroup")), None)
if not grup:
    grup = call("POST", "/betaGroups", {"data": {"type": "betaGroups", "attributes": {"name": GRUP, "isInternalGroup": True, "hasAccessToAllBuilds": False},
                "relationships": {"app": {"data": {"type": "apps", "id": app}}}}})["data"]
    print("SONUC grup: kuruldu")
else:
    print("SONUC grup: zaten var")
sayi = len(call("GET", f"/betaGroups/{grup['id']}/betaTesters", limit=50)["data"])
if not sayi and ORNEK and (o := uygulama(ORNEK)):
    # Öbür oyunun dahili gruplarında tek kişi varsa o hesabın sahibidir. Birden çoksa kimseyi kendiliğinden eklemez.
    kisi = {t["id"] for g in call("GET", f"/apps/{o}/betaGroups", limit=50)["data"] if g["attributes"].get("isInternalGroup")
            for t in call("GET", f"/betaGroups/{g['id']}/betaTesters", limit=50)["data"]}
    if len(kisi) == 1:
        # Apple bazen "Tester(s) cannot be assigned" der: hazırlık durmasın, kişi App Store Connect'ten elle eklenir
        try:
            call("POST", f"/betaGroups/{grup['id']}/relationships/betaTesters", {"data": [{"type": "betaTesters", "id": kisi.pop()}]}); sayi = 1
        except SystemExit as e:
            print("SONUC test kullanicisi: elle eklenecek,", e)
    else:
        print("SONUC test kullanicisi: elle secilecek, aday", len(kisi))
print("SONUC gruptaki kisi:", sayi)
