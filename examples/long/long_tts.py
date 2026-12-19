import json, numpy as np, soundfile as sf, os, sys
sys.path.insert(0, os.getcwd()); from beats import BEATS
from kokoro_onnx import Kokoro
V=os.environ.get("VOICE_DIR","/home/claude/voice"); k=Kokoro(V+"/kokoro-v1.0.onnx",V+"/voices-v1.0.bin")
sr=24000; TOTAL=600.0; END_AT=596.4
clips=[]
for b in BEATS:
    spk,voice,sp,text,gap,shots=b
    if text is None: clips.append(None); continue
    a,_=k.create(text,voice=voice,speed=sp,lang="en-us"); idx=np.where(np.abs(a)>0.01)[0]; a=a[max(0,idx[0]-200):idx[-1]+800].astype(np.float32); clips.append(a)
D=sum(len(c)/sr for c in clips if c is not None); G=sum(b[4] for b in BEATS if b[3] is not None); FIX=sum(b[4] for b in BEATS if b[3] is None)
scale=(END_AT-0.4-D-FIX-0.1*sum(1 for b in BEATS if b[3] is None))/G; print('speech',round(D,1),'gaps',round(G,1),'gap scale',round(scale,2))
total=np.zeros(int(TOTAL*sr),dtype=np.float32); t=0.0; meta=[]; plan=[]; cards={}
for b,c in zip(BEATS,clips):
    spk,voice,sp,text,gap,shots=b
    if text is None:
        st=t+0.1; dur=gap; seg=(st,st+dur)
    else:
        st=t+gap*scale; dur=len(c)/sr; i0=int(st*sr); total[i0:i0+len(c)]+=c; meta.append({"spk":spk,"text":text,"start":round(st,3),"dur":round(dur,3)}); seg=(st-0.25,st+dur)
    plan.append((seg,shots)); t=st+dur
print('ends at',round(t,1))
# shot starts: each beat's shots split the time from this beat's start to the next beat's start
P=[]; 
for i,(seg,shots) in enumerate(plan):
    s0=max(0,seg[0]) if i else 0.0; s1=plan[i+1][0][0] if i+1<len(plan) else END_AT
    for j,sh in enumerate(shots): P.append([sh, round(s0+(s1-s0)*j/len(shots),2)])
P.append(["endCardShot", END_AT])
sf.write("voice.wav",total,sr); json.dump(meta,open("timing.json","w"),indent=1)
open("plan.js","w").write("const PLAN_RAW = "+json.dumps(P)+";\n")
print(len(P),'shots; shortest', min(P[i+1][1]-P[i][1] for i in range(len(P)-1)), 'longest', max(P[i+1][1]-P[i][1] for i in range(len(P)-1)))
