import sys,base64,subprocess,json,os
from playwright.sync_api import sync_playwright
import numpy as np
F={'store':dict(vw=540,vh=1170,st=50,sb=22,w=886,h=1920),'sosyal':dict(vw=540,vh=960,st=18,sb=8,w=1080,h=1920)}
IK='data:image/png;base64,'+base64.b64encode(open('/home/claude/murit-repo/ios/Murit/Assets.xcassets/AppIcon.appiconset/Icon.png','rb').read()).decode()
def ac(br,f):
    f=F[f]; g=br.new_page(viewport={'width':f['vw'],'height':f['vh']},device_scale_factor=2); g.on('pageerror',lambda e:print('HATA',str(e)[:400],flush=True))
    g.add_init_script("localStorage.setItem('murit-dil','%s')"%os.environ.get('DIL','TR').lower()); g.goto('http://localhost:8123/murit-repo/index.html'); g.wait_for_function("document.getElementById('acilis').hidden && RES.oda22",timeout=90000)
    g.evaluate("([a,b])=>{const q=document.getElementById('pay');q.style.paddingTop=a+'px';q.style.paddingBottom=b+'px';boyutla()}",[f['st'],f['sb']])
    for s in ('kayit.js','cekimler.js','cekimler2.js'):
        if os.path.exists('/home/claude/film/'+s): g.add_script_tag(path='/home/claude/film/'+s)
    g.evaluate("async u=>{const i=new Image();i.src=u;await i.decode();IKON=i;await Promise.all(Object.keys(bekleyen).map(k=>bekleyen[k]))}",IK); return g,f
def cek(br,fmt,ad,kare,yol):
    g,f=ac(br,fmt); ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','14','-profile:v','high','-level','4.0','-g','30','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','30000',yol+'.tmp.mp4'],stdin=subprocess.PIPE)
    g.expose_function('kareAl',lambda b: (ff.stdin.write(base64.b64decode(b)),None)[1])
    s=g.evaluate("([a,w,h,k])=>cekim(a,w,h,k,1,0)",[ad,f['w'],f['h'],kare]); ff.stdin.close(); assert ff.wait()==0; os.rename(yol+'.tmp.mp4',yol+'.mp4')
    np.save(yol+'.npy',np.frombuffer(base64.b64decode(s),np.float32).reshape(-1,2)); g.close()
def dene(br,fmt,ad,kare,adim=8):
    g,f=ac(br,fmt); o=g.evaluate("([a,w,h,k,d])=>cekim(a,w,h,k,0,d)",[ad,f['w'],f['h'],kare,adim]); g.close(); import io; from PIL import Image
    return [Image.open(io.BytesIO(base64.b64decode(q.split(',')[1]))) for q in o]
