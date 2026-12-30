exec(open('audio_base.py').read())
def steps(t0, t1, rate=0.32, g=0.06):
    for k in np.arange(t0, t1, rate): add(step(), k, g)
def chirp(t, g=0.025): add(squeak(0.09, 2600, 3400), t, g); add(squeak(0.08, 2800, 3600), t + 0.12, g)
def moo(d=1.1):
    n=int(d*sr); tt=np.arange(n)/sr; f=150-40*tt/d+6*np.sin(2*np.pi*5*tt)
    x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*0.5+np.sin(2*np.pi*np.cumsum(f)/sr)
    x=np.convolve(x,np.ones(12)/12,'same'); return x*env(n,0.08,0.3)
def quack(): n=int(0.22*sr); tt=np.arange(n)/sr; f=520-200*tt/0.22; x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr)); x=np.convolve(x,np.ones(5)/5,'same'); return x*env(n,0.005,0.08)*0.6
def baa(d=0.7): n=int(d*sr); tt=np.arange(n)/sr; f=330*(1+0.06*np.sign(np.sin(2*np.pi*14*tt))); x=np.sign(np.sin(2*np.pi*np.cumsum(f)/sr)); x=np.convolve(x,np.ones(6)/6,'same'); return x*env(n,0.03,0.2)*0.5
def cheer(d=1.2): n=int(d*sr); return noise(d,14)*env(n,0.15,0.6)*1.5
def laugh(t0, n=7, g=0.06):
    for i in range(n):
        tt=t0+i*0.19; f=220+(i%3)*60; d=0.12; m=int(d*sr); x=np.sign(np.sin(2*np.pi*f*np.arange(m)/sr))*0.3+noise(d,3)*0.4; add(np.convolve(x,np.ones(8)/8,'same')*env(m,0.01,0.05), tt, g)
def hum(d):
    n=int(d*sr); tt=np.arange(n)/sr
    x=np.sin(2*np.pi*60*tt)+0.6*np.sin(2*np.pi*120*tt)+0.3*np.sign(np.sin(2*np.pi*180*tt))*0.4+0.25*noise(d,30)
    x*=0.8+0.2*np.sin(2*np.pi*3*tt); return x*env(n,0.1,0.15)
def dialup(d):
    out=np.zeros(int(d*sr)); p=0
    def put(sig):
        nonlocal p; m=min(len(sig),len(out)-p)
        if m>0: out[p:p+m]+=sig[:m]
        p+=len(sig)
    for a,b in ((697,1209),(770,1336),(852,1477),(941,1336)): put(sine(a,0.09,1)+sine(b,0.09,1)); put(np.zeros(int(0.04*sr)))
    put(sine(2100,0.35,1)*0.7)
    for k in range(8):
        m=int(0.09*sr); tt=np.arange(m)/sr; put(np.sin(2*np.pi*(1200 if k%2 else 2400)*tt)*0.6)
    m=int(0.4*sr); put(noise(0.4,1)*0.5+np.sin(2*np.pi*1800*np.arange(m)/sr)*0.3*np.sign(np.sin(2*np.pi*40*np.arange(m)/sr)))
    while p<len(out):
        m=int(0.25*sr); tt=np.arange(m)/sr; put((noise(0.25,1)*0.6+np.sin(2*np.pi*(980+rng.uniform(0,900))*tt)*0.4)*(0.6+0.4*np.sign(np.sin(2*np.pi*23*tt))))
    return out*env(len(out),0.01,0.2)
music(44.0, quiet=35.0, resume=47.6, seed_prog=1)
# cold open: birds, then odd animal voices from residents
for k in (0.2, 0.9, 1.6, 2.4): chirp(k)
steps(0.0, 1.9, 0.3, 0.04)
add(moo(0.9), 0.4, 0.05); add(quack(), 0.8, 0.07); add(quack(), 1.0, 0.06); add(baa(), 1.2, 0.05); add(horn(0.3), 1.5, 0.04)
add(moo(1.2), 2.35, 0.09); add(clank(), 3.2, 0.1); add(thud(), 3.25, 0.15)
steps(3.7, 4.25, 0.27, 0.06); add(baa(0.6), 4.1, 0.04)
add(whoosh(0.5), 5.2, 0.08); add(bass_hit(0.9), 5.5, 0.6)
# playground
for k in (7.9, 8.6, 9.7, 10.3): chirp(k, 0.02)
add(creak(0.5), 8.0, 0.03); add(creak(0.5), 9.2, 0.03)
add(whoosh(1.0), 11.1, 0.12); add(thud(), 12.15, 0.25); add(cheer(1.4), 12.2, 0.05); add(horn(0.5), 12.25, 0.05); add(sparkle(), 12.2, 0.05)
add(pop(), 14.4, 0.45); add(sparkle(), 14.42, 0.05)
# town hall
add(cheer(2.6), 17.1, 0.025); steps(17.1, 18.5, 0.35, 0.05)
for k in (19.3, 19.6): add(knock(), k, 0.25)
add(squeal(0.4), 19.85, 0.025)
for k in (20.85, 21.45, 22.05): add(squeak(0.18, 1500, 2300), k, 0.06)
laugh(22.8, 8, 0.07); add(squeak(0.25, 1400, 2200), 23.4, 0.05)
add(scratch(), 24.4, 0.45)
# opera
for k in np.arange(26.8, 28.4, 0.08): add(clap(), k + rng.uniform(0, 0.05), 0.04)
steps(26.9, 28.5, 0.5, 0.04)
add(hum(2.0), 29.75, 0.12); add(clank(), 31.65, 0.14); add(thud(), 31.7, 0.3)
add(sparkle(), 32.3, 0.05); add(chime(), 32.4, 0.03)
steps(33.4, 35.0, 0.36, 0.05)
# radio station
for k in np.arange(38.7, 40.3, 0.6): add(beep(1400, 0.1), k, 0.03)
add(whoosh(0.7), 41.1, 0.12); add(sparkle(), 41.6, 0.06); add(chime(), 41.7, 0.04)
for k in np.arange(42.3, 43.9, 0.22): add(squeak(0.12, 600, 900), k, 0.02)
# reveal 44.0: music stops, silence, one tiny beep in the hold
add(beep(900, 0.05), 46.9, 0.02)
for k in np.arange(47.8, 50.2, 0.3): add(tick(), k, 0.12); add(squeak(0.1, 500, 700), k + 0.1, 0.015)
# sneeze
add(rustle(0.3), 51.4, 0.04)
add(whoosh(0.4), 52.9, 0.1); add(thud(), 53.05, 0.35); add(clank(), 53.1, 0.15); add(zap(0.4), 53.15, 0.05)
for k in np.arange(53.2, 53.9, 0.1): add(boing(0.15, 300, 900), k, 0.025)
# dial-up town
add(dialup(2.5), 54.0, 0.11); add(dialup(2.3), 54.15, 0.05)
add(dialup(2.0), 56.1, 0.045)
add(bass_hit(1.6), 58.4, 0.62)
finish()
