exec(open('audio_base.py').read())
def chirp(f0=2800, f1=4200, d=0.12): n=int(d*sr); tt=np.arange(n)/sr; return np.sin(2*np.pi*np.cumsum(f0+(f1-f0)*tt/d)/sr)*env(n,0.005,0.04)
def birds(t0, t1, g=0.025):
    for k in np.sort(rng.uniform(t0, t1, int((t1-t0)*2))): add(chirp(), k, g); add(chirp(3200, 4600, 0.08), k+0.14, g*0.8)
def ping(t, g=0.07): add(beep(1760, 0.09), t, g); add(beep(2640, 0.12), t+0.09, g*0.8)
def typing(t0, t1, g=0.05):
    for k in np.arange(t0, t1, 0.09): add(tick(), k + rng.uniform(0, 0.03), g)
def steps(t0, t1, rate=0.32, g=0.06):
    for k in np.arange(t0, t1, rate): add(step(), k, g)
def gameblips(t0, t1, g=0.035):
    fs=[880,1175,1568,1318,1760]
    for i,k in enumerate(np.arange(t0, t1, 0.18)): add(beep(fs[i%5], 0.07), k, g)

music(43.6, quiet=33.6, resume=49.3, seed_prog=1)
# cold open: park, birds, signal pings
birds(0.0, 8.0); ping(0.5); ping(1.4, 0.05)
add(whoosh(0.6), 1.85, 0.12); add(ding(1760), 2.95, 0.07); ping(3.3, 0.05)
for i in range(4): add(pop(), 4.25 + i * 0.12, 0.18)
add(sparkle(), 4.4, 0.05)
add(whoosh(0.5), 5.55, 0.1); add(bass_hit(0.9), 5.75, 0.6)
# students camping
typing(8.0, 13.0); birds(8.0, 17.0, 0.018); add(creak(1.2), 13.1, 0.03)
add(pop(), 14.4, 0.45); add(sparkle(), 14.4, 0.05)
# gamer and the pine
add(rustle(0.6), 17.5, 0.08); gameblips(19.7, 22.4); add(beep(2200, 0.15), 20.2, 0.05)
add(scratch(), 23.8, 0.45)
add(chime(), 25.85, 0.12); add(jingle(), 25.9, 0.1); add(sparkle(), 26.0, 0.06)
# the executive
add(engine(1.3), 27.0, 0.06); add(squeal(0.35), 27.95, 0.03); add(knock(), 28.2, 0.15); steps(28.0, 29.6, 0.34, 0.05)
add(clank(), 29.9, 0.08); add(rustle(0.35), 30.3, 0.12); add(rustle(0.3), 31.2, 0.1)
add(whistle(0.45), 32.3, 0.05); add(boing(0.35, 220, 900), 32.75, 0.1); add(thud(), 32.75, 0.45); add(pop(), 33.05, 0.25)
steps(33.5, 35.0, 0.36, 0.05)
# investigation: detector beeps speeding up
k = 38.5; r = 0.45
while k < 41.0: add(beep(1900, 0.06), k, 0.07); k += r; r = max(0.07, r * 0.8)
add(whoosh(1.2), 41.0, 0.1); add(squeak(0.25, 900, 1600), 42.45, 0.05); add(pop(), 42.5, 0.2)
# reveal (music stops at 43.6), hold
for k in np.arange(47.9, 49.3, 0.6): add(cricket(), k, 0.03)
# snack crunch
add(rustle(0.3), 49.6, 0.08)
for i in range(3): add(crunch(), 50.3 + i * 0.22, 0.4)
# squirrel unplugs everything
add(growl(0.5), 51.6, 0.05); add(zap(0.4), 52.1, 0.25); add(buzz(0.3, 90), 52.15, 0.12); add(sparkle(), 52.2, 0.03)
add(wobble(0.9), 54.3, 0.08); add(bass_hit(0.6), 54.35, 0.25); add(buzz(0.35, 70), 54.65, 0.12); add(sadtrom(), 54.9, 0.04)
for k in np.arange(55.9, 58.2, 0.7): add(cricket(), k, 0.025)
add(bass_hit(1.6), 58.4, 0.62)
finish()
