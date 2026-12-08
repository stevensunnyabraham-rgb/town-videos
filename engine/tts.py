import json, soundfile as sf, numpy as np, subprocess
from kokoro_onnx import Kokoro
import os
VOICE_DIR=os.environ.get("VOICE_DIR","/home/claude/voice")
k = Kokoro(VOICE_DIR+"/kokoro-v1.0.onnx", VOICE_DIR+"/voices-v1.0.bin")
L = [tuple(x) for x in json.load(open("lines.json"))]  # [speaker, voice, speed, text, start_seconds]
prev_end=0.0
sr=24000; total=np.zeros(int(61*sr),dtype=np.float32); meta=[]
for spk,v,sp,txt,st in L:
    a,sr=k.create(txt,voice=v,speed=sp,lang="en-us")
    idx=np.where(np.abs(a)>0.01)[0]; a=a[max(0,idx[0]-200):idx[-1]+800].astype(np.float32)
    if spk=="a":
        sf.write("tmp.wav",a,sr); subprocess.run(["ffmpeg","-y","-loglevel","error","-i","tmp.wav","-af","highpass=f=400,lowpass=f=3000,acrusher=bits=10:mix=0.3,volume=1.4","tmp2.wav"]); a,_=sf.read("tmp2.wav",dtype="float32")
    if st is None: st=round(prev_end+0.15,2)
    i0=int(st*sr); total[i0:i0+len(a)]+=a; prev_end=st+len(a)/sr
    meta.append({"spk":spk,"text":txt,"start":st,"dur":round(len(a)/sr,3)})
sf.write("voice.wav",total[:int(60*sr)],sr); json.dump(meta,open("timing.json","w"),indent=1)
for m in meta: print(m["start"], round(m["start"]+m["dur"],2), m["spk"], m["text"])
