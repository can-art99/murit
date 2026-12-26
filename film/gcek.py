import sys,io,base64; sys.path.insert(0,'/home/claude/film')
from cek import *; from PIL import Image
F['g']=dict(vw=580,vh=1099,st=14,sb=10,w=8,h=8)
def al(L):
    o={}
    with sync_playwright() as p:
        br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for ad,k in L:
            g,_=ac(br,'g'); g.add_script_tag(path='/home/claude/film/gorsel.js')
            try: o[ad+str(k)]=Image.open(io.BytesIO(base64.b64decode(g.evaluate("([a,k])=>gorsel(a,k)",[ad,k])))).convert('RGB')
            except Exception as e: print('!!',ad,str(e)[:300])
            g.close()
    return o
if __name__=='__main__':
    L=[(a.split(':')[0],int(a.split(':')[1])) for a in sys.argv[2:]]; o=al(L); n=len(o); kol=min(6,n); w=330; ims=[(k,i.resize((w,i.height*w//i.width))) for k,i in o.items()]; print([i.size for i in o.values()][:2]); h=ims[0][1].height
    s=Image.new('RGB',(kol*(w+6),(n+kol-1)//kol*(h+6)))
    for j,(k,i) in enumerate(ims): s.paste(i,(j%kol*(w+6),j//kol*(h+6)))
    s.save(sys.argv[1]); print([k for k,_ in ims])
