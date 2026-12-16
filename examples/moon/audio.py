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

def bell(f,d=1.2):
    tt=np.arange(int(d*sr))/sr; s=np.sin(2*np.pi*f*tt)+0.4*np.sin(2*np.pi*2*f*tt)*np.exp(-3*tt); return s*np.exp(-2.8*tt)*np.minimum(1,tt*200)
def pad(f,d):
    tt=np.arange(int(d*sr))/sr; s=sum(np.sin(2*np.pi*f*k*tt+np.sin(2*np.pi*0.3*tt)*0.3)/k for k in (1,2,3)); return s*np.minimum(1,tt/1.0)*np.minimum(1,(d-tt)/1.0)
def buzz(d=0.35,f=110): n=int(d*sr); tt=np.arange(n)/sr; return np.sign(np.sin(2*np.pi*f*tt))*0.35*env(n,0.005,0.04)
def beep(f=1800,d=0.08): n=int(d*sr); tt=np.arange(n)/sr; return np.sin(2*np.pi*f*tt)*env(n,0.003,0.02)
def knock(): return sine(160,0.15,25)+0.5*noise(0.15,6)*np.exp(-35*np.arange(int(0.15*sr))/sr)


def squeak(d=0.25,f0=900,f1=1500): n=int(d*sr); tt=np.arange(n)/sr; f=f0+(f1-f0)*np.sin(np.pi*tt/d); return np.sin(2*np.pi*np.cumsum(f+60*np.sin(2*np.pi*30*tt))/sr)*env(n,0.01,0.05)
def squeal(d=0.6): n=int(d*sr); tt=np.arange(n)/sr; return (np.sin(2*np.pi*np.cumsum(2400+200*np.sin(2*np.pi*11*tt))/sr)*0.5+0.2*noise(d,2))*env(n,0.03,0.2)
def hiss(d=0.6): n=int(d*sr); x=noise(d,1); x=x-np.convolve(x,np.ones(6)/6,'same'); return x*env(n,0.01,0.4)
def zap(d=0.4): n=int(d*sr); tt=np.arange(n)/sr; return np.sign(np.sin(2*np.pi*np.cumsum(1200*np.exp(-6*tt)+80)/sr))*0.4*np.exp(-5*tt)+0.3*noise(d,1)*np.exp(-9*tt)
def engine(d): n=int(d*sr); tt=np.arange(n)/sr; return (np.sign(np.sin(2*np.pi*48*tt))*0.2+np.sin(2*np.pi*96*tt)*0.3)*(0.7+0.3*np.sin(2*np.pi*7*tt))*env(n,0.2,0.3)
def ding(f=1320): return sine(f,0.5,7)*0.6+sine(f*2,0.5,10)*0.2


def crunch(): n=int(0.18*sr); x=noise(0.18,2)*np.exp(-np.linspace(0,7,n)); y=x*(0.5+0.5*(rng.uniform(0,1,n)>0.6)); y=y/np.abs(y).max(); return y*0.7+0.5*sine(90,0.18,18)
def whistle(d=1.6): n=int(d*sr); tt=np.arange(n)/sr; return np.sin(2*np.pi*np.cumsum(1800-1300*tt/d)/sr)*env(n,0.05,0.1)*0.6
def bubble(): n=int(0.12*sr); tt=np.arange(n)/sr; return np.sin(2*np.pi*np.cumsum(300+1500*tt/0.12)/sr)*np.exp(-25*tt)
# --- music: bouncy plucks 108 bpm, quieter from 34.3, stops 43.3 before the reveal line ---
beat=60/108; END=43.3
N={'C4':261.6,'E4':329.6,'G4':392,'C5':523.3,'A3':220,'A4':440,'F3':174.6,'F4':349.2,'G3':196,'B3':246.9,'D4':293.7,'D5':587.3}
prog=[(['A3','C4','E4','A4'],55),(['F3','A3','C4','F4'],43.7),(['C4','E4','G4','C5'],65.4),(['G3','B3','D4','G4'],49)]
cache={}; t=0.0; bar=0
while t<END:
    pat,bass=prog[bar%4]
    for k in range(8):
        tt=t+k*beat/2
        if tt>=END: break
        nn=pat[[0,1,2,3,2,1,0,2][k]]
        if nn not in cache: cache[nn]=pluck(N[nn])
        add(cache[nn],tt,0.12 if tt<34.3 else 0.04)
        if k%2==1 and tt<34.3: add(noise(0.025)*env(int(0.025*sr),0.001,0.02),tt,0.03)
    for k in (0,2,4,6):
        tt=t+k*beat/2
        if tt<END: add(sine(bass*2,0.3,7),tt,0.2 if tt<34.3 else 0.07)
    t+=4*beat; bar+=1
# subtle background bed (soft pads + bells, about -20 dB), silent through the reveal hold
for t0,f in ((0,110),(11,87.3),(22,130.8),(33,98)): add(pad(f,11.2),t0,0.03,bed)
bed[int(43.3*sr):]=0
for t0,f in ((47.2,98),(52.5,87.3)): add(pad(f,5.6),t0,0.022,bed)
C=[523.3,659.3,784,1046.5]; tt=0.5; k=0
while tt<43.0: add(bell(C[k%4],0.9),tt,0.018,bed); tt+=beat*2; k+=1
tt=47.4; k=0
while tt<58.2: add(bell(C[k%4],0.9),tt,0.014,bed); tt+=beat*2; k+=1
# --- sfx ---
add(whoosh(0.8),0.0,0.3); add(sparkle(),0.3,0.1)
for k in np.arange(0.3,2.0,0.27): add(step(),k,0.1)
add(crunch(),1.35,0.5)
add(whoosh(0.4),1.95,0.2)
for t0 in (2.3,2.8,3.3): add(crunch(),t0,0.4); add(thud(),t0,0.15)
for k in np.arange(4.3,5.9,0.35): add(boing(0.15,500,900),k,0.05)
add(bass_hit(0.9),6.0,0.6)
add(creak(1.4),8.2,0.06); add(sparkle(),8.4,0.06)
add(squeak(0.2),10.6,0.06); add(boing(0.35,250,800),10.9,0.1)
add(whoosh(0.4),12.05,0.15); for_ = [add(beep(1600,0.06),12.4+i*0.35,0.06) for i in range(3)]
add(pop(),14.0,0.6)
add(whistle(1.65),16.95,0.12)
add(thud(),18.62,0.45); add(bass_hit(0.6),18.62,0.2); add(rumble(0.8),18.62,0.15)
for k in np.arange(18.8,19.6,0.12): add(knock(),k,0.06)
add(ding(1400),21.35,0.12); add(pop(),21.35,0.4)
for k in np.arange(22.6,24.2,0.22): add(step(),k,0.14)
add(thud(),24.4,0.35); add(scratch(),24.45,0.4)
add(rumble(1.9),27.3,0.35); add(whoosh(1.2),27.6,0.25)
add(whoosh(0.9),29.0,0.25); add(engine(1.6),29.1,0.08)
for i in range(4): add(beep(1900 if i%2 else 1500,0.07),30.9+i*0.4,0.05)
add(rustle(0.3),31.2,0.12)
for i in range(4): add(beep(1200+200*i,0.06),33.1+i*0.3,0.04)
for i,k in enumerate(np.arange(34.3,43.0,0.62)): add(drum(),k,0.26+0.01*i)
add(rumble(1.2),39.5,0.18); add(rustle(0.4),39.8,0.15); add(crunch(),40.2,0.25)
add(rumble(1.3),41.1,0.3); add(whoosh(0.6),41.1,0.2)
for k in (41.9,42.3,42.7): add(crunch(),k,0.2)
for k in np.arange(45.5,46.9,0.45): add(cricket(),k,0.04)
add(whoosh(0.5),47.2,0.2); add(boing(0.4,150,600),47.5,0.25); add(sparkle(),47.6,0.1)
for k in np.arange(47.9,55.0,0.31): add(bubble(),k+0.07*np.sin(k*7),0.08)
add(sizzle(6.0),48.4,0.03)
add(slurp(0.8),53.6,0.12)
add(wobble(0.6),55.8,0.05)
add(bass_hit(1.6),58.4,0.62)
out=mix+bed
sf.write('sfx_music.wav',np.clip(out,-1,1).astype(np.float32),sr)
print('peak bed dB', 20*np.log10(np.abs(bed).max()+1e-9), 'peak mix', np.abs(out).max())
