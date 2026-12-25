import kala, numpy as np, pickle, soundfile as sf, re
from solo import yaz
SR=32000; IYL={'hay':r'^(hi|high|hai|hay|haay|heigh)$','ey':r'^(hey|hay|ey|eh|heh|hei)$','hu':r'^(who|hoo|hu|huh|whoo|ooh|ho|hoooo*|whooo*)$'}
def hk(L,kac,dg,yk): # h nefesi öne çıkar, ünlü yumuşak girer
    M=[]
    for s,t,y,on,w in L:
        y=y.copy(); a=int(on*22050); r=np.sqrt((y[a:a+5000]**2).mean()); h=np.sqrt((y[max(0,a-1800):a-150]**2).mean())+1e-9; y[:a]*=min(4,max(1,.33*r/h)); u=int(.055*22050); y[a:a+u]*=np.linspace(.35,1,u); M.append((s,t,y,on,w))
    return kala.kalabalik(M,kac,dg,yk)
def puan(x):
    p=0
    for t in(x,np.concatenate([np.r_[x,np.zeros(int(.25*SR))]]*4)):
        w=[q for q in re.split(r'[^a-z]+',yaz(t,SR)) if q]; p+=np.mean([bool(re.match(IY,q)) for q in w]) if w else 0
    return p
for ad in('hu','hay','ey'):
    IY=IYL[ad]; o=pickle.load(open(f'solo_{ad}.pkl','rb'))
    for k,tip,kac,dg,yk,al,den in(('Az','kisa',4,.008,.22,3,10),('Cok','kisa',15,.014,.42,4,20),('Uzun','uzun',14,.02,.42,2,12)):
        A=[]
        for _ in range(den): x=(hk if ad=='hu' else kala.kalabalik)(o[tip],kac,dg,yk); A.append((puan(x),len(A),x))
        A.sort(key=lambda q:-q[0]); print(ad,k,[round(float(q[0]),1) for q in A[:9]],flush=True)
        for j in range(al): sf.write(f'cikti/{ad}{k}{j}.flac',A[j][2],SR)
