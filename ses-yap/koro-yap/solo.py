import parselmouth as pm, numpy as np, pickle, sys, time, soundfile as sf
from parselmouth.praat import call
from adamlar import Cok, Ses
import sherpa_onnx
FS=22050; SR=32000; R=np.random.default_rng(5); d='sherpa-onnx-whisper-small/small-'; W=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',tokens=d+'tokens.txt',language='en',num_threads=2)
def yaz(x,fs):
    s=W.create_stream(); y=np.r_[np.zeros(4000),x/np.abs(x).max()*.7,np.zeros(6000)].astype(np.float32); s.accept_waveform(fs,y); W.decode_stream(s); return s.result.text.strip().lower().strip('.!?, ')
def sola(x,nota,sure): # perde notaya yaklaşır (insani iniş çıkış kalır), sesli bölüm istenen süreye gelir; dalga gerçek kayıttan dizilir
    s=pm.Sound(x,FS); m=call(s,'To Manipulation',.01,70,320); pt=call(m,'Extract pitch tier'); n=call(pt,'Get number of points')
    if n<12: return None
    t=np.array([call(pt,'Get time from index',i+1) for i in range(n)]); f=np.array([call(pt,'Get value at index',i+1) for i in range(n)]); med=np.median(f); a,b=t[0],t[-1]; L=b-a; u=(t-a)/L
    if not 85<med<185 or L<.2 or a<.02: return None
    c=np.clip(f/med,.75,1.35)**.22; g=nota*c*(1-.045*np.exp(-(t-a)/.045))*np.exp(np.cumsum(R.normal(0,.0035,n)))*(1-.07*np.clip((u-.72)/.28,0,1)**2)
    call(pt,'Remove points between',0,s.duration+1); [call(pt,'Add point',float(q),float(w)) for q,w in zip(t,g)]; call([pt,m],'Replace pitch tier')
    dt=call(m,'Extract duration tier'); k=sure/L; bas,son=a+.07,b-.09
    if k>1.05 or k<.95: kk=max(.35,(sure-.16)/max(.05,L-.16)); [call(dt,'Add point',float(q),float(w)) for q,w in((0,1),(bas-.001,1),(bas,kk),(son,kk),(son+.001,1))]; call([dt,m],'Replace duration tier')
    y=call(m,'Get resynthesis (overlap-add)').values[0]; h0=max(0,a-.17); y=y[int(h0*FS):]; return y,a-h0,med,k
if __name__=='__main__':
    T=Cok(); F=Ses('fahrettin'); E=[q[0] for q in pickle.load(open('erkek.pkl','rb'))]; ad=sys.argv[1]; PH={'hay':'hˈaɪ.','ey':'hˈeɪ.','hu':'hhˈuː.'}[ad]; IY={'hay':('hi','high','hai','hay','bye','hey','aye','hae'),'ey':('hey','hay','ay','a','eh','hei'),'hu':('who','hoo','ooh','woo','hu','huh','you','whoo','oh','ho','hoo-hoo')}[ad]; o={'kisa':[],'uzun':[]}; t0=time.time(); red=[]
    for tip,u,al,us,iste in(('kisa',1.9,.3,.42,26),('uzun',3.4,.75,1.05,18)):
        j=0
        while len(o[tip])<iste and time.time()-t0<560*(.55 if tip=='kisa' else 1):
            sid=int(R.choice(E)); j+=1; x=T.de(PH,u,.6,.7,sid=sid); taban=123.5
            r=sola(x,taban,R.uniform(al,us))
            if r is None or not .6<r[3]<2.1 or not .62<taban/r[2]<1.6: continue
            w=yaz(r[0],FS); 
            if w.split(' ')[0].strip('.,!') in IY and len(w)<14: o[tip].append((sid,taban,r[0],r[1],w))
            else: red.append(w[:16])
        print(ad,tip,len(o[tip]),'/',j,'%.0f sn'%(time.time()-t0),[q[4] for q in o[tip]][:12],'elenen',red[:14],flush=True)
    pickle.dump(o,open(f'solo_{ad}.pkl','wb'))
