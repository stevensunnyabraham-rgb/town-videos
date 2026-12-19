import numpy as np, soundfile as sf, os
from kokoro_onnx import Kokoro
V=os.environ.get("VOICE_DIR","/home/claude/voice"); k=Kokoro(V+"/kokoro-v1.0.onnx",V+"/voices-v1.0.bin")
sr=24000; out=np.zeros(int(2.2*sr)); rng=np.random.default_rng(3)
texts=["Ha ha ha ha!","Hahaha!","Ha! Ha ha ha!","Hee hee hee!","Ho ho ho!","Ha ha haaa!"]
voices=["am_adam","af_bella","am_eric","af_nicole","am_liam","af_sky","bf_emma","am_puck","af_heart","am_michael"]
for i,v in enumerate(voices):
    a,_=k.create(texts[i%len(texts)],voice=v,speed=1.25+0.1*(i%3),lang="en-us")
    a=a/ (np.abs(a).max()+1e-9); off=int(rng.uniform(0,0.25)*sr); n=min(len(a),len(out)-off); out[off:off+n]+=a[:n]*rng.uniform(0.5,1.0)
out=out/np.abs(out).max(); e=np.ones(len(out)); r=int(0.6*sr); e[-r:]=np.linspace(1,0,r); out*=e
import scipy.signal as ss
out48=ss.resample_poly(out,2,1); sf.write('laugh.wav',out48.astype(np.float32),48000); print('ok',len(out48)/48000)
