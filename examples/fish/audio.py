exec(open('audio_base.py').read())
def steps(t0, t1, rate=0.32, g=0.06):
    for k in np.arange(t0, t1, rate): add(step(), k, g)
def waves(t0, t1, g=0.05):
    for k in np.arange(t0, t1, 2.2): add(whoosh(2.0), k, g)
def gull(t, g=0.03): add(squeak(0.18, 1300, 1700), t, g); add(squeak(0.22, 1200, 1600), t + 0.25, g)
def splashS(t, g=0.12): add(noise(0.5, 3) * np.exp(-np.linspace(0, 6, int(0.5 * sr))), t, g); add(thud(), t, g * 1.5); add(bubble(), t + 0.15, g * 0.6); add(bubble(), t + 0.3, g * 0.5)
def bubbles(t0, t1, g=0.05, rate=0.27):
    for i, k in enumerate(np.arange(t0, t1, rate)): add(bubble(), k + (i % 3) * 0.05, g)
music(45.8, quiet=35.0, resume=49.6, seed_prog=2)
# cold open: surf, gulls, fish bob with little bloops
waves(0.0, 7.4, 0.04); gull(0.5); gull(6.6, 0.025)
for k in (0.9, 1.4, 2.6): add(bubble(), k, 0.05)
for k in np.arange(2.1, 3.5, 0.33): add(knock(), k, 0.12)
add(jingle(), 2.5, 0.06); add(ding(1760), 3.2, 0.05)
steps(3.6, 4.15, 0.27, 0.06); add(boing(0.25, 500, 300), 4.2, 0.05)
add(whoosh(0.5), 5.2, 0.08); add(bass_hit(0.9), 5.5, 0.6)
# lifeguard invoice
for k in np.arange(7.4, 9.0, 0.125 * 2): add(boing(0.12, 300, 500), k, 0.035)
add(rustle(0.3), 9.6, 0.08); add(rustle(0.25), 10.3, 0.06); add(boing(0.4, 900, 250), 11.7, 0.05)
add(pop(), 13.6, 0.45); add(sparkle(), 13.62, 0.05); waves(13.3, 15.9, 0.03)
# toe dip + receipt
splashS(16.35, 0.08)
for k in np.arange(16.5, 17.6, 0.06): add(beep(2600, 0.03), k, 0.025)
# waves + crab toll
waves(17.6, 24.0, 0.05); gull(18.2, 0.025)
for k in np.arange(20.3, 22.2, 0.18): add(tick(), k, 0.18)
add(clank(), 22.8, 0.12); add(clank(), 22.9, 0.1); add(jingle(), 23.05, 0.08); add(creak(0.4), 23.15, 0.05); add(whoosh(0.6), 23.4, 0.08)
add(scratch(), 24.3, 0.45)
# the mayor dives
steps(26.4, 27.2, 0.16, 0.09); add(whoosh(0.6), 27.2, 0.1); splashS(27.75, 0.14)
# underwater boardroom
bubbles(28.0, 33.4, 0.04); add(wobble(1.6), 28.7, 0.02); add(pad(73.4, 4.6), 28.6, 0.03)
add(rustle(0.5), 31.25, 0.07); add(squeak(0.3, 500, 350), 32.3, 0.05); bubbles(32.5, 33.3, 0.06, 0.12)
steps(33.4, 34.8, 0.4, 0.05); waves(33.4, 39.4, 0.025)
# press conference
for k in np.arange(39.4, 41.2, 0.5): add(noise(0.5, 8) * env(int(0.5 * sr), 0.1, 0.2), k, 0.012)
for k in (39.7, 40.2, 40.5, 41.0, 41.7, 42.25): add(snip(), k, 0.15); add(tick(), k + 0.03, 0.15)
for k in np.arange(41.2, 42.2, 0.2): add(boing(0.1, 350, 550), k, 0.03)
add(creak(0.3), 43.2, 0.05); add(whoosh(0.5), 43.5, 0.1); add(thud(), 43.9, 0.25); add(sparkle(), 43.9, 0.06); add(chime(), 44.0, 0.06)
for k in np.arange(43.95, 45.6, 0.09): add(clap(), k + rng.uniform(0, 0.05), 0.07)
add(sparkle(), 44.7, 0.05)
# reveal 45.8: music stops; silent hold with one far gull
gull(49.0, 0.015)
add(wobble(0.8), 49.8, 0.02)
# shark
splashS(51.2, 0.1)
for k in np.arange(51.4, 53.1, 0.45): add(slurp(0.25), k, 0.04)
for k in np.arange(53.2, 55.8, 0.38): add(bubble(), k, 0.025)
add(ding(2200), 54.7, 0.12)
add(rustle(0.4), 56.3, 0.03)
add(bass_hit(1.6), 58.4, 0.62)
finish()
