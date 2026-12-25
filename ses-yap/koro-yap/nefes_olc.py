import numpy as np, soundfile as sf, json,re,base64,subprocess
SR=32000
def coz(b): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','-','-f','f32le','-ac','1','-ar','32000','-'],input=base64.b64decode(b),capture_output=True).stdout,np.float32).astype(float)
def kay(p): return json.loads(re.search(r'KAYITLAR = (\{.*\});',open(p).read())[1])
B=[(80,160),(160,300),(300,500),(500,800),(800,1300),(1300,2200),(2200,3500),(3500,6000)]
def olc(x): # her bantta düzey ve "nefeslik" (1: tamamen hava, 0: tamamen perdeli ses)
    n=4096; S=np.array([np.abs(np.fft.rfft(x[i:i+n]*np.hanning(n)))**2 for i in range(0,max(1,len(x)-n),1024)]).mean(0); f=np.fft.rfftfreq(n,1/SR); L=[];D=[]
    Sx=[np.abs(np.fft.rfft(x[i:i+n]*np.hanning(n)))**2 for i in range(0,max(1,len(x)-n),1024)]
    for a,b in B:
        m=(f>=a)&(f<b); L.append(10*np.log10(S[m].mean()+1e-12)); D.append(np.mean([np.exp(np.log(s[m]+1e-12).mean())/(s[m].mean()+1e-12) for s in Sx]))
    L=np.array(L); return np.round(L-L.max()).astype(int),np.round(np.array(D)/.56,2)
if __name__=='__main__':
    print('bant   ',B)
    for f,cyc in(('/home/claude/ref/r1.wav',.8586),('/home/claude/ref/r2.wav',None)):
        x,_=sf.read(f); x=x.astype(float); hop=320; e=np.array([np.sqrt((x[i:i+640]**2).mean()) for i in range(0,len(x)-640,hop)])
        X=np.array([np.abs(np.fft.rfft(x[i:i+1024]*np.hanning(1024))) for i in range(0,len(x)-1024,hop)]); fr=np.fft.rfftfreq(1024,1/SR); fl=np.maximum(0,np.diff(np.log1p(40*X[:,(fr>150)&(fr<5000)]),axis=0)).sum(1); on=[i for i in range(8,len(fl)-40) if fl[i]==fl[i-8:i+9].max() and fl[i]>np.percentile(fl,88)]; print(f,'vuruş',len(on),'ara medyan %.2f'%(np.median(np.diff(on))*.01))
        P=np.concatenate([x[int((i*.01+.12)*SR):int((i*.01+.36)*SR)] for i in on if (i*.01+.4)*SR<len(x)]); print(' vuruş ardı söz',*olc(P)); 
        P=np.concatenate([x[int((i*.01-.12)*SR):int((i*.01-.02)*SR)] for i in on]); print(' vuruş öncesi  ',*olc(P))
        en=np.mean([e[i-10:i+42]/e[i-10:i+42].max() for i in on if i+42<len(e)],0); print(' zarf',' '.join('%d'%round(9*v) for v in en[::3]))
    Y=kay('/tmp/e/k18.js'); 
    for k in('huAz','huCok','huUzun','al'): print('1.8 %s'%k,*olc(np.concatenate([coz(b) for b in Y[k]])))
    Y=kay('/home/claude/murit-repo/kayitlar.js')
    for k in('huCok','hayCok'): print('son %s'%k,*olc(np.concatenate([coz(b) for b in Y[k]])))
