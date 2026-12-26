from cek import *
JS=r'''async([sn,ney,sahne])=>{tohum=21;const SR=48000,o=new OfflineAudioContext(2,SR*sn,SR);Object.defineProperty(o,'state',{get:()=>'running'});Ses.muzik(true);Ses.kur(o);await Ses.hazir;Ses.serce=()=>{};Ses.guvercin=()=>{};Ses.sahne('');Ses.sahne(sahne);Ses.takim('ney','ussak');
 const bar=2.32;let nb=0;const f=()=>{if(!ney)Ses.ezgi();else while(nb*bar<o.currentTime+.3){if(ney.includes(nb))Ses.neyPlan(Math.max(.01,nb*bar-o.currentTime+.005),bar/3.8,nb*4+1,1);nb++}};
 const s=t=>o.suspend(t).then(()=>{f();if(o.currentTime+.05<sn)s(o.currentTime+.04);o.resume()});s(.003);const b=await o.startRendering();const L=b.getChannelData(0),R=b.getChannelData(1),q=new Float32Array(L.length*2);for(let j=0;j<L.length;j++){q[2*j]=L[j];q[2*j+1]=R[j]}const u=new Uint8Array(q.buffer);let z='';for(let j=0;j<u.length;j+=32768)z+=String.fromCharCode.apply(null,u.subarray(j,j+32768));return btoa(z)}'''
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for ad,a in (('ritim',[50,None,'carsi']),('ney',[50,[1,2,4,5,7,8,10,11,13,14,16,17],'']) ):
        g,f=ac(br,'store'); x=np.frombuffer(base64.b64decode(g.evaluate(JS,a)),np.float32).reshape(-1,2); np.save(f'm_{ad}.npy',x); g.close(); print(ad,x.shape,abs(x).max(),np.sqrt((x**2).mean()))
x=np.load('m_ritim.npy').mean(1); sr=48000
from scipy.signal import butter,sosfilt
y=sosfilt(butter(4,180,'low',fs=sr,output='sos'),x); e=np.convolve(y**2,np.ones(480)/480,'same'); 
i=1; on=[]; th=e.max()*.12
while i<len(e) and len(on)<14:
    if e[i]>th and e[i-1]<=th: on.append(i/sr); i+=9000
    i+=1
print('kalın vuruşlar',np.round(on,3),'aralık',np.round(np.diff(on),3))
