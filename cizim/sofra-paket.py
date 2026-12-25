# sofra-kepce.js'nin çizdiklerini paket.py'nin kâğıt dokusuyla ../out/img/sofra.webp içine dizer, harita.js satırlarını yazar
import json, os
import paket
L = json.load(open(paket.RAW + '/liste.json')); ad, sz, b, m = paket.atlas(('sofra', L)); print(ad, sz, b // 1024, 'KB')
print(',\n'.join('"%s":%s' % (k, json.dumps(v, separators=(',', ':'))) for k, v in m.items()))
