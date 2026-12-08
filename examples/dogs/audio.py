import numpy as np, soundfile as sf
sr=48000; T=60; mix=np.zeros(T*sr); bed=np.zeros(T*sr); rng=np.random.default_rng(4)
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
# --- bouncy plucked music, 116 bpm, stops at 45.2 before the reveal ---
beat=60/116; END=44.9
N={'C4':261.6,'E4':329.6,'G4':392,'A4':440,'F4':349.2,'D4':293.7,'B3':246.9,'C5':523.3,'G3':196,'A3':220}
prog=[(['C4','G4','E4','G4'],65.4),(['F4','C5','A4','C5'],87.3),(['A3','E4','C4','E4'],55),(['G3','D4','B3','D4'],49)]
cache={}; t=0.0; bar=0
while t<END:
    pat,bass=prog[bar%4]
    for k in range(8):
        tt=t+k*beat/2
        if tt>=END: break
        nn=pat[k%4]
        if nn not in cache: cache[nn]=pluck(N[nn])
        g=0.17 if tt<37.3 else 0.08
        add(cache[nn],tt,g)
        if k%2==1: add(noise(0.025)*env(int(0.025*sr),0.001,0.02),tt,0.035)
    for k in (0,3,4):
        tt=t+k*beat/2
        if tt<END: add(sine(bass*2,0.35,6),tt,0.3 if tt<37.3 else 0.15)
    t+=4*beat; bar+=1
# --- soft bell/pad bed (kept under -18 dB) ---
def bell(f,d=1.2):
    tt=np.arange(int(d*sr))/sr; s=np.sin(2*np.pi*f*tt)+0.4*np.sin(2*np.pi*2*f*tt)*np.exp(-3*tt); return s*np.exp(-2.8*tt)*np.minimum(1,tt*200)
def pad(f,d):
    tt=np.arange(int(d*sr))/sr; s=sum(np.sin(2*np.pi*f*k*tt+np.sin(2*np.pi*0.3*tt)*0.3)/k for k in (1,2,3)); return s*np.minimum(1,tt/1.0)*np.minimum(1,(d-tt)/1.0)
for t0,f in ((0,130.8),(11,174.6),(22,130.8),(33,196)): add(pad(f,11.5),t0,0.03,bed)
bed[int(44.9*sr):]=0
for t0,f in ((49.3,130.8),(53.6,174.6)): add(pad(f,4.6),t0,0.025,bed)
C=[523.3,659.3,784,659.3]; tt=0.5; k=0
while tt<44.4: add(bell(C[k%4],0.9),tt,0.02,bed); tt+=beat*2; k+=1
# --- sfx ---
def boing(d=0.35,f0=200,f1=900):
    n=int(d*sr); tt=np.arange(n)/sr; f=f0+(f1-f0)*(tt/d)**0.5; return np.sin(2*np.pi*np.cumsum(f)/sr+8*np.sin(2*np.pi*14*tt))*env(n,0.005,0.08)
def pop(): n=int(0.09*sr); tt=np.arange(n)/sr; return np.sin(2*np.pi*np.cumsum(900-6000*tt)/sr)*np.exp(-40*tt)
def chime(): return sum(sine(f,0.9,5)*g for f,g in ((1568,0.5),(2093,0.35),(2637,0.25)))
def thud(): return sine(55,0.4,9)+0.4*noise(0.4,20)*np.exp(-12*np.arange(int(0.4*sr))/sr)
def bass_hit(d=1.2):
    s=sine(45,d,2.5)+0.5*sine(90,d,4); c=0.3*noise(0.08,4)*env(int(0.08*sr),0.001,0.05); s[:len(c)]+=c; return s
def whoosh(d=0.8): n=int(d*sr); return noise(d,40)*np.sin(np.linspace(0,np.pi,n))*3
def scratch():
    n=int(0.45*sr); tt=np.arange(n)/sr; f=900*np.abs(np.sin(2*np.pi*3.2*tt))+150; return noise(0.45,3)*np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-2*tt)
def jingle(): return sum(sine(f,0.25,14)*0.3 for f in (3200,4100,5300))
def drum(): return sine(70,0.5,7)+0.2*noise(0.5,30)*np.exp(-15*np.arange(int(0.5*sr))/sr)
def cricket():
    n=int(0.3*sr); tt=np.arange(n)/sr; return np.sin(2*np.pi*4300*tt)*(np.sin(2*np.pi*30*tt)>0)*np.sin(np.linspace(0,np.pi,n))
add(whoosh(0.8),0.0,0.3)
for k in (2.05,2.5,2.95,3.4): add(thud()*0.3,k,0.25)                         # paw steps
add(bass_hit(0.9),5.65,0.8)                                                  # witness shout
for k in np.arange(7.55,9.6,0.45): add(boing(0.22,220,700),k,0.18)            # Gary bouncing
add(thud(),11.4,0.5); add(pop(),11.45,0.4)                                    # sit
add(whoosh(0.5),12.6,0.3); add(pop(),13.1,0.7); add(chime(),13.15,0.2)       # nugget chomp
add(pop(),16.75,0.7)                                                          # comedic pop
add(whoosh(0.6),18.85,0.4); add(boing(0.3,300,900),19.7,0.2)
eng=noise(1.6,60)*np.sin(np.linspace(0,np.pi,int(1.6*sr)))*2; add(eng,20.0,0.5)
add(noise(0.5,6)*env(int(0.5*sr),0.01,0.3),21.4,0.15)                          # brake hiss
horn=(np.sign(np.sin(2*np.pi*370*np.arange(int(0.35*sr))/sr))+np.sign(np.sin(2*np.pi*466*np.arange(int(0.35*sr))/sr)))*env(int(0.35*sr),0.01,0.05)*0.3
add(horn,21.6,0.25); add(horn,22.0,0.25)
add(scratch(),25.95,0.5)                                                      # record scratch
add(whoosh(1.0),28.3,0.6)
for k in np.arange(33.1,35.1,0.2): add(thud()*0.4,k,0.3)                       # rushing
for i,k in enumerate(np.arange(37.6,44.8,0.6)): add(drum(),k,0.4+0.03*i)       # low suspense drums
add(sine(1760,0.4,6),41.9,0.1)
for k in np.arange(48.2,49.3,0.5): add(cricket(),k,0.08)                       # awkward hold
add(chime(),49.5,0.2)
add(sine(2400,0.03,80)+noise(0.03)*0.3,53.55,0.8)                             # click
n=int(0.8*sr); tt=np.arange(n)/sr; add(np.sin(2*np.pi*np.cumsum(600*np.exp(-4*tt))/sr)*np.exp(-2*tt),53.6,0.3)  # power down
add(bass_hit(1.6),58.4,0.9)                                                  # final bass hit
out=mix+bed
sf.write('sfx_music.wav',np.clip(out,-1,1).astype(np.float32),sr)
print('peak bed dB', 20*np.log10(np.abs(bed).max()+1e-9))
