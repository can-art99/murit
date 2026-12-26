import sys,subprocess,numpy as np; from plan import plan,BAR; from scipy.signal import butter,sosfilt
from scipy.ndimage import maximum_filter1d,uniform_filter1d
fmt,cikti=sys.argv[1:3]; SR=48000; P=plan(fmt); top=P[-1][1]+P[-1][2]; N=top*1600; T0={a:(b/30,(b+c)/30) for a,b,c in P}
sfx=np.zeros((N+4*SR,2)); K={'giris':1.0,'cay':1.1,'corba':1.1,'carsi':.95,'lokma':1.2,'ayak':1,'hali':1.1,'tespih':1.2,'hat':1.2,'zikir':.6,'gece':1,'son':1,'koli':1,'kandil':1.1,'dugun':.9,'firtina':3.2,'kiyafet':1.2}
for ad,a,n in P:
    x=np.load(f'{fmt}/{ad}.npy').astype(float)*K[ad]; i=a*1600; m=min(len(x),n*1600+int(.7*SR)); x=x[:m].copy(); q=int(.004*SR); x[:q]*=np.linspace(0,1,q)[:,None]
    if m>n*1600: t=m-n*1600; x[n*1600:]*=(np.linspace(1,0,t)**1.6)[:,None]
    sfx[i:i+m]+=x; print(ad,'tepe %.2f rms %.1f dB'%(abs(x).max(),20*np.log10(np.sqrt((x[:n*1600]**2).mean())+1e-9)))
rt=np.load('m_ritim.npy')[int(.298*SR):].astype(float); ny=np.load('m_ney.npy').astype(float); L=len(sfx); mz=np.zeros((L,2)); k=min(L,len(rt)); mz[:k]+=rt[:k]*1.55; k=min(L,len(ny)); mz[:k]+=ny[:k]*1.5
g=np.ones(L); S=lambda t:int(t*SR)
def kis(ad,v):
    if ad in T0: a,b=T0[ad]; g[S(a):S(b)]=np.minimum(g[S(a):S(b)],v)
kis('zikir',0); kis('dugun',0); kis('firtina',.45); kis('carsi',.85); kis('gece',.8); g[S(T0['son'][1]-1.0):]=0
g=uniform_filter1d(g,int(.07*SR)); mz*=g[:,None]
e=np.sqrt(np.maximum(0,uniform_filter1d((sfx**2).mean(1),int(.05*SR)))); d=1/(1+np.maximum(0,uniform_filter1d(maximum_filter1d(e,int(.06*SR)),int(.12*SR))-.05)*3.2); m=sfx+mz*d[:,None]
m=sosfilt(butter(2,32,'high',fs=SR,output='sos'),m,axis=0)[:N]; f=int(.35*SR); m[-f:]*=np.linspace(1,0,f)[:,None]
import tempfile,re; 
def yaz(x,p): subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','48000','-ac','2','-i','-',p],input=x.astype(np.float32).tobytes(),check=True)
yaz(m*.8,'/tmp/ham.wav'); o=subprocess.run(['ffmpeg','-hide_banner','-i','/tmp/ham.wav','-af','loudnorm=I=-14.5:TP=-1.2:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr; J=dict(re.findall(r'"(\w+)" : "([^"]*)"',o)); g0=-14.5-float(J['input_i']); print('ham',J['input_i'],'LUFS, kazanç %.1f'%g0)
open('liste.txt','w').write(''.join(f"file '{fmt}/{a}.mp4'\n" for a,_,_ in P))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','liste.txt','-i','/tmp/ham.wav','-map','0:v','-map','1:a','-c:v','libx264','-b:v','11500k','-maxrate','12000k','-bufsize','16000k','-profile:v','high','-level','4.0','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-af',f'volume={g0:.2f}dB,alimiter=limit=0.84:attack=3:release=80:level=false,aresample=48000','-c:a','aac','-b:a','256k','-ar','48000','-ac','2','-movflags','+faststart','-t',f'{top/30:.4f}',cikti],check=True)
print(subprocess.run(f"ffprobe -v error -show_entries stream=codec_name,profile,level,width,height,r_frame_rate,nb_frames,bit_rate,duration,channels -of compact {cikti}; ls -la {cikti}; ffmpeg -hide_banner -i {cikti} -af ebur128=peak=true -f null - 2>&1 | tail -12 | grep -E 'I:|Peak:'",shell=True,capture_output=True,text=True).stdout)
