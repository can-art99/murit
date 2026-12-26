import sys,os,time; sys.path.insert(0,'/home/claude/film'); from cek import *; from plan import plan
fmt=sys.argv[1]; sadece=sys.argv[2].split(',') if len(sys.argv)>2 else None; os.makedirs(f'/home/claude/film/{fmt}',exist_ok=True)
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for ad,a,n in plan(fmt):
        y=f'/home/claude/film/{fmt}/{ad}'
        if sadece and ad not in sadece or (not sadece and os.path.exists(y+'.mp4') and os.path.exists(y+'.npy')): continue
        t=time.time()
        try: cek(br,fmt,ad,n,y); print(fmt,ad,n,round(time.time()-t),'sn',flush=True)
        except Exception as e: print('!!',fmt,ad,str(e)[:600],flush=True)
print('BITTI',fmt,flush=True)
