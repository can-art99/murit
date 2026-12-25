import numpy as np, pickle, soundfile as sf, sys, os
FS=22050; SR=32000; R=np.random.default_rng(3)
def suz(x,al,ust):
    X=np.fft.rfft(np.r_[x,np.zeros(SR//4)]); f=np.fft.rfftfreq(len(x)+SR//4,1/SR); X*=1/np.sqrt(1+(al/np.maximum(f,1))**4)/np.sqrt(1+(f/ust)**4); return np.fft.irfft(X)[:len(x)]
def kalabalik(L,kac,dagil,yanki=.3): # her kişi bir kez; herkes kendi zamanında girer, kendi nefesi kadar tutar
    s=R.permutation(len(L))[:kac]; N=int(2.6*SR); o=np.zeros(N)
    for n,i in enumerate(s):
        _,_,y,on,_=L[i]; y=np.interp(np.arange(int(len(y)*SR/FS))/SR,np.arange(len(y))/FS,y); a=int(on*SR); y=y/(np.sqrt((y[a:a+int(.28*SR)]**2).mean())+1e-9); y[:a]*=.75; g=min(900,a); y[:g]*=np.linspace(0,1,g)**2; e=int(.05*SR); y[-e:]*=np.linspace(1,0,e)
        d=int(max(0,.15-on+R.normal(0,dagil))*SR); m=min(len(y),N-d); o[d:d+m]+=y[:m]*R.uniform(.5,1)
    n=int(.65*SR); ir=R.normal(0,1,n)*np.exp(-np.arange(n)/(.15*SR)); ir=suz(ir,150,2600); ir/=np.sqrt((ir**2).sum()); M=N+n; y=np.fft.irfft(np.fft.rfft(o,M)*np.fft.rfft(ir,M),M)[:N]; y=suz(o+yanki*y,80,8500)
    e=np.abs(y); y=y[max(0,np.argmax(e>.012*e.max())-60):]; u=np.nonzero(np.abs(y)>.006*e.max())[0][-1]; y=y[:u]; f=min(len(y)//5,2200); y[-f:]*=np.cos(np.linspace(0,np.pi/2,f))**2; return y/np.abs(y).max()*.8
if __name__=='__main__':
    os.makedirs('cikti',exist_ok=True)
    for ad in('hay','ey','hu'):
        o=pickle.load(open(f'solo_{ad}.pkl','rb')); 
        for j in range(3): sf.write(f'cikti/{ad}Az{j}.flac',kalabalik(o['kisa'],4,.012,.25),SR)
        for j in range(4): sf.write(f'cikti/{ad}Cok{j}.flac',kalabalik(o['kisa'],16,.02),SR)
        for j in range(2): sf.write(f'cikti/{ad}Uzun{j}.flac',kalabalik(o['uzun'],15,.028),SR)
        print(ad,len(o['kisa']),len(o['uzun']),[round(sf.info(f'cikti/{ad}{k}0.flac').duration,2) for k in('Az','Cok','Uzun')])
