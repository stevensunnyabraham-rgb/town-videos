import numpy as np, soundfile as sf
sr=48000; T=60; mix=np.zeros(T*sr); rng=np.random.default_rng(2)
def add(sig,t,g=1.0):
    i=int(t*sr); n=min(len(sig),len(mix)-i)
    if n>0: mix[i:i+n]+=sig[:n]*g
def env(n,a=0.005,r=None):
    e=np.ones(n); na=max(1,int(a*sr)); e[:na]=np.linspace(0,1,na)
    if r: nr=int(r*sr); e[-nr:]*=np.linspace(1,0,nr)
    return e
def pluck(f,d=0.3):
    n=int(d*sr); N=int(sr/f); buf=rng.uniform(-1,1,N); out=np.zeros(n)
    for i in range(n): out[i]=buf[i%N]; buf[i%N]=0.5*(buf[i%N]+buf[(i+1)%N])*0.995
    return out*env(n,0.002,0.05)
def sine(f,d,decay=6):
    t=np.arange(int(d*sr))/sr; return np.sin(2*np.pi*f*t)*np.exp(-decay*t)
def noise(d,smooth=1): x=rng.normal(0,1,int(d*sr)); return np.convolve(x,np.ones(smooth)/smooth,'same') if smooth>1 else x
# music: bouncy, 120 bpm, C-F-G-C staccato, stops at 49.8; quieter in restaurant
bpm=120; beat=0.5; END=49.8
N={'C4':261.6,'E4':329.6,'G4':392,'A4':440,'F4':349.2,'D4':293.7,'B3':246.9,'C5':523.3,'G3':196,'A3':220}
prog=[(['C4','G4','E4','G4'],65.4),(['A3','E4','C4','E4'],55),(['F4','C5','A4','C5'],87.3),(['G3','D4','B3','D4'],49)]
cache={}; t=0.0; bar=0
while t<END:
    pat,bass=prog[bar%4]
    for k in range(8):
        tt=t+k*beat/2
        if tt>=END: break
        nn=pat[k%4]
        if nn not in cache: cache[nn]=pluck(N[nn])
        g=0.2 if not (38.8<tt<49.8) else 0.12
        add(cache[nn],tt,g)
        if k%2==1: add(noise(0.025)*env(int(0.025*sr),0.001,0.02),tt,0.04)
    for k in (0,3,4):
        tt=t+k*beat/2
        if tt<END: add(sine(bass*2,0.35,6),tt,0.35)
    t+=4*beat; bar+=1
def boing(d=0.35,f0=200,f1=900):
    n=int(d*sr); tt=np.arange(n)/sr; f=f0+(f1-f0)*(tt/d)**0.5; return np.sin(2*np.pi*np.cumsum(f)/sr+8*np.sin(2*np.pi*14*tt))*env(n,0.005,0.08)
def crash(d=0.6): n=int(d*sr); return (noise(d,3)*np.exp(-6*np.arange(n)/sr)+sine(70,d,8))
def glass(d=0.8):
    n=int(d*sr); tt=np.arange(n)/sr; x=noise(d); x=x-np.convolve(x,np.ones(4)/4,'same'); s=x*np.exp(-7*tt)
    for f in (2300,3100,4200,5200): s+=0.3*np.sin(2*np.pi*f*tt)*np.exp(-9*tt)*(rng.random()>0.3)
    return s
def thud(): return sine(55,0.4,9)+0.4*noise(0.4,20)*np.exp(-12*np.arange(int(0.4*sr))/sr)
def click(): return noise(0.03)*env(int(0.03*sr),0.001,0.02)
def whoosh(d=0.8): n=int(d*sr); return noise(d,40)*np.sin(np.linspace(0,np.pi,n))*3
add(boing(),3.0,0.35); add(crash(),3.15,0.6)
add(crash(0.5),4.8,0.4)
add(sine(1568,0.6,4),8.85,0.2)
add(boing(),11.2,0.35); add(thud(),12.15,0.8)
add(boing(0.2,300,1100),14.15,0.35); add(glass(),14.32,0.7)
for k in (15.85,16.2,16.55): add(thud(),k,0.9); add(crash(0.4),k,0.25)
add(boing(1.6,120,500),22.25,0.3); add(sine(1200,0.15,20),24.2,0.3)
add(sine(880,0.2,10),26.1,0.2)
add(boing(0.15,300,1200),28.9,0.35); add(glass(1.0),29.08,0.8)
for i,k in enumerate(np.linspace(30.75,32.4,6)): add(glass(0.6),k,0.5)
for k in rng.uniform(35.2,38.6,9): add(click(),k,0.5)
add(boing(0.3,250,700),49.25,0.35)
add(crash(0.8),50.25,0.7); add(whoosh(3.5),50.2,0.25)
add(crash(0.8),51.25,0.5)
add(whoosh(1.4),52.6,0.3); add(whoosh(1.6),53.9,0.2)
for k in (55.7,56.0): add(np.sign(np.sin(2*np.pi*880*np.arange(int(0.12*sr))/sr))*0.3,k,0.25)
add(sine(45,1.4,2)+0.5*sine(90,1.4,4),58.6,0.9)
sf.write('sfx_music.wav',np.clip(mix,-1,1).astype(np.float32),sr)
