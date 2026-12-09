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
# --- bouncy plucked music, 116 bpm, quieter from 35.4, stops at 43.6 before the reveal line ---
beat=60/116; END=43.6
N={'D4':293.7,'F#4':370,'A4':440,'D5':587.3,'B3':246.9,'G4':392,'E4':329.6,'B4':493.9,'C#5':554.4,'A3':220,'G3':196}
prog=[(['D4','F#4','A4','D5'],73.4),(['B3','D4','F#4','B4'],61.7),(['G3','B3','D4','G4'],49),(['A3','C#5','E4','A4'],55)]
cache={}; t=0.0; bar=0
while t<END:
    pat,bass=prog[bar%4]
    for k in range(8):
        tt=t+k*beat/2
        if tt>=END: break
        nn=pat[[0,1,2,3,2,1,3,2][k]]
        if nn not in cache: cache[nn]=pluck(N[nn])
        add(cache[nn],tt,0.15 if tt<35.4 else 0.05)
        if k%2==1 and tt<35.4: add(noise(0.025)*env(int(0.025*sr),0.001,0.02),tt,0.035)
    for k in (0,3,4,6):
        tt=t+k*beat/2
        if tt<END: add(sine(bass*2,0.35,6),tt,0.26 if tt<35.4 else 0.1)
    t+=4*beat; bar+=1
# --- soft bell/pad bed (under -18 dB) ---
def bell(f,d=1.2):
    tt=np.arange(int(d*sr))/sr; s=np.sin(2*np.pi*f*tt)+0.4*np.sin(2*np.pi*2*f*tt)*np.exp(-3*tt); return s*np.exp(-2.8*tt)*np.minimum(1,tt*200)
def pad(f,d):
    tt=np.arange(int(d*sr))/sr; s=sum(np.sin(2*np.pi*f*k*tt+np.sin(2*np.pi*0.3*tt)*0.3)/k for k in (1,2,3)); return s*np.minimum(1,tt/1.0)*np.minimum(1,(d-tt)/1.0)
for t0,f in ((0,146.8),(11,123.5),(22,98),(33,110)): add(pad(f,11.5),t0,0.03,bed)
bed[int(43.6*sr):]=0
for t0,f in ((49.4,146.8),(53.4,98)): add(pad(f,4.6),t0,0.025,bed)
C=[587.3,740,880,1174.7]; tt=0.5; k=0
while tt<43.2: add(bell(C[k%4],0.9),tt,0.02,bed); tt+=beat*2; k+=1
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
add(whoosh(0.8),0.0,0.3)
add(whoosh(0.4),1.85,0.35); add(chime(),2.35,0.18); add(pop(),2.35,0.5)          # mirror eyes open
add(pop(),3.75,0.6); add(boing(0.4,250,1100),3.78,0.2)                          # lady jumps
add(bass_hit(0.9),5.1,0.8)                                                      # witness shout
add(whoosh(0.5),7.25,0.3)
for k in np.arange(7.6,9.8,0.98): add(clank(),k,0.12)                           # dumbbell clanks
add(whoosh(0.4),9.75,0.25)
add(wobble(1.0),12.6,0.18)                                                      # wobbly legs
add(whoosh(0.4),13.75,0.25); add(pop(),14.4,0.7); add(boing(0.3,400,180),14.42,0.2)  # yoga ball bonk
for k in np.arange(16.25,17.6,0.628): add(thud(),k,0.22)                        # squats
add(whoosh(0.5),17.55,0.3)
for k in np.arange(17.8,20.2,0.224): add(snip(),k,0.25)                         # scissors
add(bass_hit(0.6),20.3,0.4)
add(clank(),23.1,0.25)                                                          # scissors drop
add(whoosh(0.3),24.1,0.2); add(pop(),24.35,0.6); add(sparkle(),24.45,0.2)       # hat on
add(scratch(),25.6,0.5)                                                         # record scratch
add(whoosh(0.6),28.55,0.3)
add(whoosh(0.7),29.9,0.45); add(chime(),30.1,0.3); add(sparkle(),30.2,0.25)     # unveil
add(sparkle(),32.3,0.12)
for k in np.arange(34.0,35.4,0.35): add(step(),k,0.2)                           # reporter footsteps
for i,k in enumerate(np.arange(35.5,43.4,0.65)): add(drum(),k,0.36+0.02*i)      # low suspense drums
add(whoosh(1.0),39.4,0.3); add(sparkle(),40.3,0.12)
add(bass_hit(1.4),43.75,0.75)                                                   # reveal
for k in np.arange(47.3,48.6,0.5): add(cricket(),k,0.08)                        # awkward hold
for k in np.arange(50.0,51.3,0.08): add(rustle(0.12),k,0.06)                    # invoice unroll
add(boing(0.5,600,200),52.05,0.18)                                              # mirror shocked
add(slurp(0.9),55.3,0.12)
add(bass_hit(1.6),58.4,0.9)                                                     # final bass hit
out=mix+bed
sf.write('sfx_music.wav',np.clip(out,-1,1).astype(np.float32),sr)
print('peak bed dB', 20*np.log10(np.abs(bed).max()+1e-9))
