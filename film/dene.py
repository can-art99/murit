import sys; sys.path.insert(0,'/home/claude/film'); from cek import *; from PIL import Image
fmt=sys.argv[1]; L=[(a.split(':')[0],int(a.split(':')[1])) for a in sys.argv[2:]]
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); R=[]
    for ad,k in L:
        try: R.append(dene(br,fmt,ad,k,max(4,k//8)))
        except Exception as e: print(ad,'!!',str(e)[:500])
w,h=R[0][0].size; n=max(len(r) for r in R); o=Image.new('RGB',(n*(w+4),len(R)*(h+6)))
for j,r in enumerate(R):
    for i,q in enumerate(r): o.paste(q,(i*(w+4),j*(h+6)))
o.save('/home/claude/film/dene.png'); print(o.size)
