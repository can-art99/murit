"""App Store Connect çağrıları. Kayıtlar herkese açık: e-posta, telefon ve kişi adı yazdırılmaz."""
import json, os, time, urllib.error, urllib.parse, urllib.request
import jwt
KEY, ISSUER, P8, BUNDLE = os.environ["KEY"], os.environ["ISSUER"], os.environ["P8_PATH"], os.environ["BUNDLE_ID"]
KOK = "https://api.appstoreconnect.apple.com"
class Hata(Exception): pass
def call(method, path, body=None, **q):
    now = int(time.time())
    tok = jwt.encode({"iss": ISSUER, "iat": now, "exp": now + 600, "aud": "appstoreconnect-v1"}, open(P8).read(), algorithm="ES256", headers={"kid": KEY})
    if not path.startswith(("/v1", "/v2", "/v3")): path = "/v1" + path
    url = KOK + path + ("?" + urllib.parse.urlencode(q) if q else "")
    req = urllib.request.Request(url, method=method, data=json.dumps(body).encode() if body is not None else None,
                                 headers={"Authorization": "Bearer " + tok, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            raw = r.read(); return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
        try: h = json.loads(e.read() or b"{}").get("errors", [])
        except ValueError: h = []
        raise Hata(f"{method} {path[:90]} {e.code}: " + "; ".join(x.get("title", "") + " / " + x.get("detail", "") + " " + json.dumps(x.get("source", {})) for x in h)[:700])
def dene(*a, **k):
    try: return call(*a, **k)
    except Hata as e: print("  !!", e); return None
def uygulama(kimlik):
    return next((a for a in call("GET", "/apps", **{"filter[bundleId]": kimlik})["data"] if a["attributes"]["bundleId"] == kimlik), None)
