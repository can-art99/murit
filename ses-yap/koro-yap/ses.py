import onnxruntime as ort, numpy as np, glob, json, pyworld as pw
class Ses:
    def __init__(s,ad):
        d=glob.glob(f'm/vits-piper-tr_TR-{ad}-medium')[0]; s.o=ort.InferenceSession(glob.glob(d+'/*.onnx')[0],providers=['CPUExecutionProvider']); s.k=json.load(open(glob.glob(d+'/*.onnx.json')[0])); s.fs=s.k['audio']['sample_rate']; s.m=s.k['phoneme_id_map']
    def de(s,ph,uzun=1.0,ns=.8,nw=.9):
        ids=[*s.m['^']];  ids+=s.m['_']
        for p in ph: ids+=s.m[p]+s.m['_']
        ids+=s.m['$']; f={'input':np.array([ids],np.int64),'input_lengths':np.array([len(ids)],np.int64),'scales':np.array([ns,uzun,nw],np.float32)}
        return s.o.run(None,f)[0].squeeze().astype(np.float64)
