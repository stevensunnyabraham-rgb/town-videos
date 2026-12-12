import numpy as np, soundfile as sf
sr=48000; T=60; mix=np.zeros(T*sr); bed=np.zeros(T*sr); rng=np.random.default_rng(8)
def add(sig,t,g=1.0,buf=None):
    b=mix if buf is None else buf; i=int(t*sr); n=min(len(sig),len(b)-i)
    if n>0: b[i:i+n]+=sig[:n]*g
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

# --- bouncy plucked music, 112 bpm, quieter from 31.4, stops at 43.4 (before the reveal line) ---
beat=60/112; END=42.0
N={'C4':261.6,'E4':329.6,'G4':392,'C5':523.3,'A3':220,'A4':440,'F3':174.6,'F4':349.2,'G3':196,'B3':246.9,'D4':293.7,'D5':587.3}
prog=[(['C4','E4','G4','C5'],65.4),(['A3','C4','E4','A4'],55),(['F3','A3','C4','F4'],43.7),(['G3','B3','D4','G4'],49)]
cache={}; t=0.0; bar=0
while t<END:
    pat,bass=prog[bar%4]
    for k in range(8):
        tt=t+k*beat/2
        if tt>=END: break
        nn=pat[[0,1,2,3,2,1,3,2][k]]
        if nn not in cache: cache[nn]=pluck(N[nn])
        add(cache[nn],tt,0.15 if tt<31.6 else 0.05)
        if k%2==1 and tt<31.6: add(noise(0.025)*env(int(0.025*sr),0.001,0.02),tt,0.035)
    for k in (0,3,4,6):
        tt=t+k*beat/2
        if tt<END: add(sine(bass*2,0.35,6),tt,0.26 if tt<31.6 else 0.1)
    t+=4*beat; bar+=1
def bell(f,d=1.2):
    tt=np.arange(int(d*sr))/sr; s=np.sin(2*np.pi*f*tt)+0.4*np.sin(2*np.pi*2*f*tt)*np.exp(-3*tt); return s*np.exp(-2.8*tt)*np.minimum(1,tt*200)
def pad(f,d):
    tt=np.arange(int(d*sr))/sr; s=sum(np.sin(2*np.pi*f*k*tt+np.sin(2*np.pi*0.3*tt)*0.3)/k for k in (1,2,3)); return s*np.minimum(1,tt/1.0)*np.minimum(1,(d-tt)/1.0)
for t0,f in ((0,130.8),(11,110),(22,87.3),(33,98)): add(pad(f,11.5),t0,0.03,bed)
bed[int(42.0*sr):]=0
for t0,f in ((47.6,98),(51.6,87.3)): add(pad(f,4.6),t0,0.022,bed)
C=[523.3,659.3,784,1046.5]; tt=0.5; k=0
while tt<41.6: add(bell(C[k%4],0.9),tt,0.02,bed); tt+=beat*2; k+=1
# --- sfx ---
def boing(d=0.35,f0=200,f1=900):
    n=int(d*sr); tt=np.arange(n)/sr; f=f0+(f1-f0)*(tt/d)**0.5; return np.sin(2*np.pi*np.cumsum(f)/sr+8*np.sin(2*np.pi*14*tt))*env(n,0.005,0.08)
def pop(): n=int(0.09*sr); tt=np.arange(n)/sr; return np.sin(2*np.pi*np.cumsum(900-6000*tt)/sr)*np.exp(-40*tt)
def chime(): return sum(sine(f,0.9,5)*g for f,g in ((1568,0.5),(2093,0.35),(2637,0.25)))
def sparkle(): return sum(sine(f,0.6,7)*g for f,g in ((2637,0.4),(3136,0.3),(3951,0.25),(5274,0.15)))
def thud(): return sine(55,0.4,9)+0.4*noise(0.4,20)*np.exp(-12*np.arange(int(0.4*sr))/sr)
def clank(): return sum(sine(f,0.3,14)*g for f,g in ((820,0.5),(1230,0.35),(1910,0.2)))+0.3*noise(0.05,2)[:int(0.3*sr)].tolist().__len__()*0
def bass_hit(d=1.2):
    s=sine(45,d,2.5)+0.5*sine(90,d,4); c=0.3*noise(0.08,4)*env(int(0.08*sr),0.001,0.05); s[:len(c)]+=c; return s
def whoosh(d=0.8): n=int(d*sr); return noise(d,40)*np.sin(np.linspace(0,np.pi,n))*3
def scratch():
    n=int(0.45*sr); tt=np.arange(n)/sr; f=900*np.abs(np.sin(2*np.pi*3.2*tt))+150; return noise(0.45,3)*np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-2*tt)
def drum(): return sine(70,0.5,7)+0.2*noise(0.5,30)*np.exp(-15*np.arange(int(0.5*sr))/sr)
def rustle(d=0.25): n=int(d*sr); return noise(d,2)*np.exp(-np.linspace(0,6,n))*env(n,0.01)
def snip(): n=int(0.05*sr); return noise(0.05,1)*np.exp(-np.linspace(0,9,n))+0.5*sine(3200,0.05,60)
def cricket():
    n=int(0.3*sr); tt=np.arange(n)/sr; return np.sin(2*np.pi*4300*tt)*(np.sin(2*np.pi*30*tt)>0)*np.sin(np.linspace(0,np.pi,n))
def wobble(d=0.9): n=int(d*sr); tt=np.arange(n)/sr; return np.sin(2*np.pi*np.cumsum(300-150*tt/d+40*np.sin(2*np.pi*12*tt))/sr)*env(n,0.01,0.1)
def slurp(d=0.8): n=int(d*sr); tt=np.arange(n)/sr; return noise(d,6)*(0.5+0.5*np.sin(2*np.pi*9*tt))*np.sin(np.linspace(0,np.pi,n))
def step(): return sine(120,0.12,30)+0.3*noise(0.12,8)*np.exp(-30*np.arange(int(0.12*sr))/sr)

def rumble(d): n=int(d*sr); return noise(d,60)*(0.6+0.4*np.sin(2*np.pi*30*np.arange(n)/sr))*env(n,0.2,0.4)*2
def creak(d=1.6): n=int(d*sr); tt=np.arange(n)/sr; f=180+60*np.sin(2*np.pi*0.7*tt); return np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.3*np.sin(np.linspace(0,np.pi,n))*(0.5+0.5*np.sin(2*np.pi*23*tt))
def growl(d=0.7): n=int(d*sr); tt=np.arange(n)/sr; return np.sin(2*np.pi*np.cumsum(70+25*np.sin(2*np.pi*6*tt))/sr)*(0.6+0.4*noise(d,30))*env(n,0.03,0.15)
def tick(): return sine(2400,0.04,80)*0.6

def sizzle(d): n=int(d*sr); x=noise(d,1); x=x-np.convolve(x,np.ones(8)/8,'same'); return x*(0.6+0.4*np.abs(noise(d,400)))*env(n,0.2,0.3)
def horn(d=0.6): n=int(d*sr); tt=np.arange(n)/sr; return np.sign(np.sin(2*np.pi*(420+40*np.sin(2*np.pi*7*tt))*tt))*0.35*env(n,0.01,0.1)
def clap(): return noise(0.08,2)*np.exp(-np.linspace(0,8,int(0.08*sr)))
def sadtrom():
    out=[];
    for f,d in ((311,0.35),(293.7,0.35),(277.2,0.35),(261.6,1.0)):
        n=int(d*sr); tt=np.arange(n)/sr; vib=1+0.01*np.sin(2*np.pi*5*tt)*(d>0.5); s=np.sign(np.sin(2*np.pi*np.cumsum(f*vib)/sr))*0.3+np.sin(2*np.pi*np.cumsum(f*vib)/sr)*0.5; out.append(s*env(n,0.02,0.08))
    return np.concatenate(out)

def jingle(): return sum(sine(f,0.25,18)*g for f,g in ((2900,0.3),(3600,0.25),(4400,0.2)))
add(whoosh(0.8),0.0,0.3)
for k in (0.2,0.9): add(bell(523.3,1.4),k,0.18)
add(wobble(1.2),0.7,0.12)
add(whoosh(0.4),1.75,0.25)
for k in (2.0,2.2,2.45): add(pop(),k,0.3)
add(whoosh(0.4),3.3,0.25); add(wobble(1.0),3.5,0.12)
add(bass_hit(0.9),5.0,0.8)
add(whoosh(0.6),6.95,0.3); add(sparkle(),7.5,0.15); add(boing(0.4,300,900),8.4,0.12)
add(boing(0.3,500,1000),9.6,0.1)
add(wobble(1.0),11.2,0.1); add(sparkle(),11.4,0.15)
add(pop(),14.6,0.6); add(boing(0.3,900,300),14.65,0.12)
add(sparkle(),15.0,0.1)
add(rumble(2.2),15.95,0.4); add(creak(1.6),16.3,0.18); add(whoosh(0.5),17.95,0.25)
add(wobble(1.2),19.5,0.1)
add(scratch(),22.7,0.55)
add(whoosh(0.4),24.55,0.25)
for k in np.arange(24.7,26.2,0.25): add(rustle(0.15),k,0.15)
add(thud(),27.6,0.6); add(clank(),27.62,0.2)
add(wobble(1.4),28.8,0.08)
for k in np.arange(31.45,33.0,0.36): add(step(),k,0.2)
for i,k in enumerate(np.arange(33.1,42.0,0.65)): add(drum(),k,0.34+0.015*i)
for k in np.arange(36.65,38.7,0.4): add(step(),k,0.22); add(jingle(),k+0.05,0.12)
add(sparkle(),39.1,0.2); add(chime(),39.15,0.15)
for k in (40.7,41.1): add(jingle(),k,0.12)
for k in np.arange(44.7,45.9,0.45): add(cricket(),k,0.06)
add(boing(0.4,700,150),46.1,0.1)
add(clank(),48.05,0.35); add(clank(),48.55,0.5); add(bass_hit(0.8),48.6,0.5); add(rumble(1.2),48.6,0.35); add(sparkle(),48.7,0.2)
add(whoosh(0.4),49.75,0.3); add(bass_hit(1.0),50.0,0.9); add(thud(),50.0,0.7); add(thud(),50.08,0.5)
for k in (51.25,51.33,51.41): add(thud(),k,0.4); add(pop(),k,0.25)
add(boing(0.5,600,120),52.6,0.12)
add(sparkle(),53.7,0.12)
add(sadtrom(),55.6,0.12)
add(bass_hit(1.6),58.4,0.9)
out=mix+bed
sf.write('sfx_music.wav',np.clip(out,-1,1).astype(np.float32),sr)
print('peak bed dB', 20*np.log10(np.abs(bed).max()+1e-9))
