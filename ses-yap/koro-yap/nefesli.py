# Nefesli zikir: 1.8'in erkek korosu altta mırıltı, üstünde gerçek nefes ve gerçek seslerden çıkarılmış fısıltı. Söz seçilmez, sezilir.
import numpy as np, pickle, subprocess, sys, os, soundfile as sf
from scipy.signal import lfilter
from scipy.linalg import solve_toeplitz
SR=32000; G='/home/claude/sesler/gse/game-sfx'; R=np.random.default_rng(21)
sys.path.insert(0,'/home/claude'); from nefes_olc import olc
def suz(x,al=0,ust=0,n=2):
    X=np.fft.rfft(np.r_[x,np.zeros(SR//4)]); f=np.fft.rfftfreq(len(x)+SR//4,1/SR)
    if al: X*=1/np.sqrt(1+(al/np.maximum(f,1))**(2*n))
    if ust: X*=1/np.sqrt(1+(f/ust)**(2*n))
    return np.fft.irfft(X)[:len(x)]
# --- 1.8'in koro üretici işlevleri aynen alınır
K18=subprocess.run(['git','-C','/home/claude/murit-repo','show','216b592:ses-yap/kayit-paket.py'],capture_output=True,text=True).stdout; i=K18.index('FU = ['); j=K18.index('def koro('); ns={'np':np,'SR':SR,'R':np.random.default_rng(5)}; exec(K18[i:j],ns); ses18=ns['ses']
def oku(n): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{G}/public/sounds/opengameart/breath-{n}.mp3','-f','f32le','-ac','1','-ar','32000','-'],capture_output=True).stdout,np.float32).astype(float)
b3=suz(oku(3),220); NEF=[b3[int(a*SR):int(b*SR)] for a,b in((.12,.62),(1.32,1.75),(2.42,2.98))]+[suz(oku(1),220)[:int(.3*SR)]]
def yerles(o,y,t,k=1):
    a=int(max(0,t)*SR); m=min(len(y),len(o)-a)
    if m>0: o[a:a+m]+=y[:m]*k
def rms(x): return x/(np.sqrt((x**2).mean())+1e-9)
def zarf(n,gir,cik): t=np.arange(n)/SR; return np.clip(t/gir,0,1)**1.2*np.clip((n/SR-t)/cik,0,1)**1.3
def nefes(kac,sure,dagil,T,gir=.07): # gerçek nefes kaydının farklı boy ve hızlardaki kişileri
    o=np.zeros(int(T*SR))
    for _ in range(kac):
        x=NEF[int(R.integers(len(NEF)))]; h=len(x)/SR/(sure*R.uniform(.8,1.15)); h=np.clip(h,.55,1.25); y=np.interp(np.arange(int(len(x)/h))*h,np.arange(len(x)),x); y=rms(y)*zarf(len(y),gir,.18); yerles(o,y,.02+abs(R.normal(0,dagil)),R.uniform(.5,1))
    return o
def fisilti(ad,kac,sure,dagil,T): # gerçek kişinin ağız biçimi, ses telleri susturulmuş: LPC süzgeci hava ile sürülür
    L=pickle.load(open(f'solo_{ad}.pkl','rb'))['uzun' if sure>.55 else 'kisa']; o=np.zeros(int(T*SR)); P=24; H=220; W=660
    for i in R.permutation(len(L))[:kac]:
        _,_,x,on,_=L[i]; x=lfilter([1,-.94],[1],x); n=(len(x)-W)//H; y=np.zeros(len(x)); e=R.normal(0,1,len(x)); w=np.hanning(W)
        for k in range(n):
            s=x[k*H:k*H+W]*w; r=np.correlate(s,s,'full')[W-1:W+P]; 
            if r[0]<1e-7: continue
            r[0]*=1.002; a=solve_toeplitz(r[:P],r[1:P+1]); g=np.sqrt(max(r[0]-a@r[1:P+1],1e-12)/W); y[k*H:k*H+W]+=lfilter([g],np.r_[1,-a],e[k*H:k*H+W]*w)
        y=lfilter([1],[1,-.90],y); h=len(y)/22050/ (sure+on) ; h=np.clip(h,.7,1.4); q=22050/SR*h; y=np.interp(np.arange(int(len(y)/q))*q,np.arange(len(y)),y); y=rms(y)*zarf(len(y),.05,.2); yerles(o,y,.03+abs(R.normal(0,dagil)),R.uniform(.5,1))
    return o
def miril(kac,sure,dagil,T,nf): # 1.8'in "hu" mırıltısı, sesli kısmı kısık
    o=np.zeros(int(T*SR))
    for i in range(kac):
        f0=[146.8,146.8,110.,146.8,146.8,110.][i%6]*2**(R.normal(0,18)/1200)/(2 if i%3==2 else 1); y=ses18(sure*R.uniform(.85,1.1),f0,R.uniform(.92,1.08),nf*R.uniform(.7,1.4),.2); t=np.arange(len(y))/SR; y*=1+.16*np.sin(2*np.pi*f0/2*t+R.uniform(0,6)); yerles(o,y,.03+abs(R.normal(0,dagil)),R.uniform(.6,1)) # f0/2: gırtlak pürüzü
    return o
HED=np.array([0,-6,-5,-10,-13,-23,-29,-35.]); BO=np.array([113,219,387,632,1020,1691,2775,4583.])
def bicim(x,tut=.75): # tayf eğimi kayıttaki toplu nefesinkine yaklaştırılır
    L=olc(x)[0]; d=(HED-L)*tut; d-=d[1:5].mean(); X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X*=10**(np.interp(np.log(np.maximum(f,30)),np.log(BO),np.clip(d,-14,14))/20); return np.fft.irfft(X)[:len(x)]
def oda(x):
    n=int(.8*SR); ir=R.normal(0,1,n)*np.exp(-np.arange(n)/(.17*SR)); ir=suz(ir,140,2400); ir/=np.sqrt((ir**2).sum()); N=len(x)+n; return x+.45*np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(ir,N),N)[:len(x)]
def bitir(x):
    x=suz(x,70,7000); e=np.abs(x); u=np.nonzero(e>.008*e.max())[0][-1]; x=x[:u].copy(); f=min(len(x)//4,5000); x[-f:]*=np.cos(np.linspace(0,np.pi/2,f))**2; x[:200]*=np.linspace(0,1,200); return x/np.abs(x).max()*.8
def ver(ad,kac,sure,T,ses_k,fis_k,nef_k,dg): 
    m=rms(miril(kac,sure,dg,T,.5))*ses_k; f=rms(fisilti(ad,min(kac,17),sure,dg,T))*fis_k; n=rms(nefes(kac,sure,dg*1.3,T))*nef_k; return bitir(oda(bicim(m+f+n)))
if __name__=='__main__':
    os.makedirs('n',exist_ok=True)
    for ad in('hu','hay','ey'):
        A=[(k,j,ver(ad,*p)) for k,al,p in(('Az',3,(5,.85,1.5,.9,.5,.6,.03)),('Cok',4,(24,.9,1.6,1.25,.45,.5,.045)),('Uzun',2,(22,1.7,2.6,1.3,.42,.45,.06))) for j in range(al)]
        for k,j,x in A: sf.write(f'n/{ad}{k}{j}.flac',x,SR)
        for k in('Az','Cok','Uzun'): print(ad,k,'%.2f sn'%(len([x for q,j,x in A if q==k][0])/SR),*olc(np.concatenate([x for q,j,x in A if q==k])))
    for j in range(3): x=bitir(oda(suz(nefes(16,.62,.07,1.3,.14),350,4200))); sf.write(f'n/al{j}.flac',x,SR); 
    print('al',len(x)/SR,*olc(x))
