import numpy as np, soundfile as sf
sr=48000; T=60; m=np.zeros(T*sr)
def add(sig,t,g):
    i=int(t*sr); n=min(len(sig),len(m)-i)
    if n>0: m[i:i+n]+=sig[:n]*g
def bell(f,d=1.2):
    t=np.arange(int(d*sr))/sr
    s=np.sin(2*np.pi*f*t)+0.4*np.sin(2*np.pi*2*f*t)*np.exp(-3*t)+0.15*np.sin(2*np.pi*3.01*f*t)*np.exp(-5*t)
    return s*np.exp(-2.8*t)*np.minimum(1,t*200)
def pad(f,d):
    t=np.arange(int(d*sr))/sr
    s=sum(np.sin(2*np.pi*f*k*t+np.sin(2*np.pi*0.3*t)*0.3)/k for k in (1,2,3))
    e=np.minimum(1,t/1.0)*np.minimum(1,(d-t)/1.0); return s*e
# creepy music box in A minor, 0 - 41.5 (quieter under dialogue via sidechain later)
A=440; notes=[A, A*1.189, A*1.498, A*1.335, A*1.189, A, A*0.891, A*0.749]  # A C E D C A G# E-ish
mel=[0,1,2,1,3,2,1,0, 0,1,2,4,6,5,1,0]
t=1.2; k=0
while t<41.3:
    add(bell(notes[mel[k%16]]*0.5*2),t,0.05); t+=0.55; k+=1
for t0,f in ((0,55),(10,58.3),(20,55),(30,49)): add(pad(f*2,10.5),t0,0.035)
# after reveal: soft warm pad + gentle bells in C major, 42.3 - 58.1
for t0,f in ((42.3,130.8),(46.3,174.6),(50.3,196),(54.3,130.8)): add(pad(f,4.2),t0,0.03)
C=[523.3,659.3,784,659.3,698.5,880,784,587.3]; t=42.4; k=0
while t<58.0: add(bell(C[k%8],0.9),t,0.03); t+=0.44; k+=1
sf.write('bgmusic.wav',np.clip(m,-1,1).astype(np.float32),sr)
