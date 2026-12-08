import numpy as np, soundfile as sf
sr=48000; T=60; mix=np.zeros(T*sr); bed=np.zeros(T*sr); rng=np.random.default_rng(7)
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
# --- bouncy plucked music, 120 bpm, quieter from 35.6, stops at 46.1 before the reveal line ---
beat=60/120; END=46.1
N={'C4':261.6,'E4':329.6,'G4':392,'A4':440,'F4':349.2,'D4':293.7,'B3':246.9,'C5':523.3,'G3':196,'A3':220,'E5':659.3}
prog=[(['C4','E4','G4','C5'],65.4),(['A3','C4','E4','A4'],55),(['F4','A4','C5','A4'],87.3),(['G3','B3','D4','G4'],49)]
cache={}; t=0.0; bar=0
while t<END:
    pat,bass=prog[bar%4]
    for k in range(8):
        tt=t+k*beat/2
        if tt>=END: break
        nn=pat[[0,1,2,3,2,1,3,2][k]]
        if nn not in cache: cache[nn]=pluck(N[nn])
        g=0.16 if tt<35.6 else 0.06
        add(cache[nn],tt,g)
        if k%2==1 and tt<35.6: add(noise(0.025)*env(int(0.025*sr),0.001,0.02),tt,0.035)
    for k in (0,3,4,6):
        tt=t+k*beat/2
        if tt<END: add(sine(bass*2,0.35,6),tt,0.28 if tt<35.6 else 0.12)
    t+=4*beat; bar+=1
# --- soft bell/pad bed (kept under -18 dB) ---
def bell(f,d=1.2):
    tt=np.arange(int(d*sr))/sr; s=np.sin(2*np.pi*f*tt)+0.4*np.sin(2*np.pi*2*f*tt)*np.exp(-3*tt); return s*np.exp(-2.8*tt)*np.minimum(1,tt*200)
def pad(f,d):
    tt=np.arange(int(d*sr))/sr; s=sum(np.sin(2*np.pi*f*k*tt+np.sin(2*np.pi*0.3*tt)*0.3)/k for k in (1,2,3)); return s*np.minimum(1,tt/1.0)*np.minimum(1,(d-tt)/1.0)
for t0,f in ((0,130.8),(11.5,110),(23,174.6),(34.5,196)): add(pad(f,11.6),t0,0.03,bed)
bed[int(46.1*sr):]=0
for t0,f in ((50.2,130.8),(54.2,174.6)): add(pad(f,4.2),t0,0.025,bed)
C=[523.3,659.3,784,1046.5]; tt=0.5; k=0
while tt<45.6: add(bell(C[k%4],0.9),tt,0.02,bed); tt+=beat*2; k+=1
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
def coin(): return sum(sine(f,0.35,9)*g for f,g in ((2637,0.5),(3520,0.4),(4186,0.25)))
def drum(): return sine(70,0.5,7)+0.2*noise(0.5,30)*np.exp(-15*np.arange(int(0.5*sr))/sr)
def rustle(d=0.25): n=int(d*sr); return noise(d,2)*np.exp(-np.linspace(0,6,n))*env(n,0.01)
def cricket():
    n=int(0.3*sr); tt=np.arange(n)/sr; return np.sin(2*np.pi*4300*tt)*(np.sin(2*np.pi*30*tt)>0)*np.sin(np.linspace(0,np.pi,n))
def chop(d,rate=11):
    n=int(d*sr); tt=np.arange(n)/sr; return noise(d,25)*(0.5+0.5*np.sign(np.sin(2*np.pi*rate*tt)))*np.exp(-((tt*rate)%1)*5)*3
def squeak(): n=int(0.18*sr); tt=np.arange(n)/sr; return np.sin(2*np.pi*np.cumsum(1400+500*np.sin(2*np.pi*9*tt))/sr)*np.sin(np.linspace(0,np.pi,n))
add(whoosh(0.8),0.0,0.3)
for k in np.arange(0.3,4.0,0.37): add(rustle(),k,0.05)                          # paper flutter
add(whoosh(0.4),3.9,0.3); add(pop(),4.15,0.6); add(thud(),4.15,0.25)           # bill slaps face
add(chime(),5.15,0.12)
add(bass_hit(0.9),5.62,0.8)                                                    # witness shout
for k in (7.7,8.1,8.45,8.9,9.2): add(coin(),k,0.12)                            # cash into buckets
for k in np.arange(9.45,11.0,0.52): add(boing(0.22,220,700),k,0.16)            # kid jumps
for i,f in enumerate((784,988,1175,1568)): add(sine(f,0.5,5),11.15+i*0.09,0.13) # weather TV sting
add(whoosh(0.5),14.3,0.25)
add(whoosh(0.3),17.0,0.25); add(pop(),17.3,0.7); add(pop(),18.05,0.4)          # bill on sunglasses / mic
for k in np.arange(19.1,21.2,0.42): add(squeak(),k,0.07)                       # wheelbarrow squeak
add(whoosh(0.6),21.15,0.3)
add(chime(),23.85,0.22)                                                        # cookie reveal
add(scratch(),26.28,0.5)                                                       # record scratch
add(whoosh(0.4),28.5,0.3); add(thud(),28.7,0.6)
for k in np.arange(28.8,29.5,0.06): add(rustle(0.15),k,0.06)                   # cash spill
c=chop(4.0); c*=np.minimum(1,np.arange(len(c))/sr/1.2); add(c,29.8,0.09)         # helicopter
add(chop(2.0),33.6,0.05)
for i,k in enumerate(np.arange(35.7,44.2,0.65)): add(drum(),k,0.38+0.02*i)     # low suspense drums
add(chop(2.0),39.2,0.07); add(whoosh(1.2),39.3,0.35)
add(whoosh(0.7),41.2,0.5); add(thud(),41.45,0.3)                              # cloud break
add(bass_hit(0.7),43.35,0.45)                                                  # pilot shock
add(bass_hit(1.4),44.4,0.85); add(whoosh(1.0),44.2,0.4)                        # reveal
for k in np.arange(44.5,46.1,0.14): add(rustle(0.12),k,0.05)                   # box shaking
for k in np.arange(48.75,49.9,0.5): add(cricket(),k,0.08)                      # awkward hold
# vacuum whir 50.4 - 57.8
d=7.4; n=int(d*sr); tt=np.arange(n)/sr; vac=np.convolve(rng.normal(0,1,n),np.ones(6)/6,'same')*np.minimum(1,tt/1.5)*np.minimum(1,(d-tt)/0.6)
vac+=0.5*np.sin(2*np.pi*np.cumsum(90+tt*25)/sr)*np.minimum(1,tt/1.5)*np.minimum(1,(d-tt)/0.6); add(vac,50.4,0.16)
add(whoosh(1.2),52.4,0.5)
for k in np.arange(52.8,55.5,0.25): add(rustle(0.1),k,0.05)
add(pop(),54.75,0.6); add(boing(0.5,300,1400),54.8,0.2)                        # hat flies off
add(bass_hit(1.6),58.4,0.9)                                                    # final bass hit
out=mix+bed
sf.write('sfx_music.wav',np.clip(out,-1,1).astype(np.float32),sr)
print('peak bed dB', 20*np.log10(np.abs(bed).max()+1e-9))
