# libritts_r içinden erkek sesleri seç: aynı sözü söyletip perdesine bak
from ses import *; import pickle
class Cok(Ses):
    def __init__(s):
        d='m/vits-piper-en_US-libritts_r-medium'; s.o=ort.InferenceSession(glob.glob(d+'/*.onnx')[0],providers=['CPUExecutionProvider']); s.k=json.load(open(glob.glob(d+'/*.onnx.json')[0])); s.fs=s.k['audio']['sample_rate']; s.m=s.k['phoneme_id_map']; s.n=s.k['num_speakers']
    def de(s,ph,uzun=1.0,ns=.667,nw=.8,sid=0):
        ids=[*s.m['^']]+s.m['_']
        for p in ph: ids+=s.m[p]+s.m['_']
        ids+=s.m['$']; return s.o.run(None,{'input':np.array([ids],np.int64),'input_lengths':np.array([len(ids)],np.int64),'scales':np.array([ns,uzun,nw],np.float32),'sid':np.array([sid],np.int64)})[0].squeeze().astype(np.float64)
if __name__=='__main__':
    t=Cok(); print(t.n,t.fs); L=[]
    for sid in range(0,t.n,3):
        x=t.de('hˈaɪ.',2.0,sid=sid); f0,_=pw.dio(x,t.fs,f0_floor=60,f0_ceil=350); v=f0>0
        if v.sum()<40: continue
        m=np.median(f0[v]); d=np.abs(np.diff(np.log(f0[v]))).mean(); L.append((sid,m,d,v.sum()*.005,np.abs(x).max()))
    E=[q for q in L if q[1]<140]; print(len(L),'ses,',len(E),'erkek'); E.sort(key=lambda q:q[2]); print([(q[0],round(q[1]),round(q[3],2)) for q in E[:40]]); pickle.dump(E,open('erkek.pkl','wb'))
