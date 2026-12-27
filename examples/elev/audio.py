exec(open('audio_base.py').read())
def steps(t0, t1, rate=0.32, g=0.06):
    for k in np.arange(t0, t1, rate): add(step(), k, g)
def press(t0, t1, rate=0.18, g=0.08):
    for k in np.arange(t0, t1, rate): add(tick(), k, g); add(beep(1400, 0.04), k, g * 0.4)
def sob(t, g=0.03): add(squeak(0.3, 700, 520), t, g); add(squeak(0.25, 650, 480), t + 0.35, g * 0.8)
def sniff(t, g=0.05): add(hiss(0.5), t, g)
music(44.8, quiet=38.6, resume=49.3, seed_prog=2)
# cold open: lobby, ding, buttons that do nothing
add(ding(1320), 0.5, 0.09); steps(0.0, 1.8, 0.45, 0.03)
add(whoosh(0.5), 1.8, 0.08); add(beep(880, 0.12), 2.4, 0.05); add(beep(660, 0.16), 2.55, 0.05)
press(3.65, 5.3, 0.13, 0.09); add(buzz(0.35, 110), 4.35, 0.12)
add(chime(), 5.6, 0.07); add(whoosh(0.5), 6.85, 0.1); add(bass_hit(0.9), 7.15, 0.6)
# the banker
steps(8.6, 10.5, 0.5, 0.03); add(squeak(0.2, 1200, 1500), 9.6, 0.03)
add(pop(), 12.9, 0.15)
add(ding(1568), 14.0, 0.1); add(sparkle(), 14.2, 0.06); add(chime(), 15.3, 0.07)
add(boing(0.9, 150, 1400), 16.0, 0.1); add(whoosh(1.0), 16.0, 0.12); add(pop(), 17.15, 0.45); add(sparkle(), 17.15, 0.05)
# support group
for k in (20.6, 21.6, 22.7): add(rustle(0.3), k, 0.07)
sob(21.0); sob(22.4, 0.025); sniff(24.3); add(pop(), 25.1, 0.2); sob(25.8, 0.03)
add(scratch(), 27.0, 0.45)
add(whoosh(0.7), 28.6, 0.1); sob(28.8, 0.04); sob(29.2, 0.035)
for k in np.arange(28.7, 29.8, 0.2): add(rustle(0.2), k, 0.05)
# the mayor stuck
add(creak(1.4), 29.8, 0.05); add(clank(), 30.0, 0.12); add(thud(), 30.05, 0.25)
add(squeak(0.25, 900, 1600), 33.0, 0.03); add(pop(), 34.1, 0.2)
add(ding(990), 35.1, 0.08); add(buzz(0.18, 220), 36.4, 0.08); add(buzz(0.18, 220), 36.7, 0.08); add(buzz(0.18, 220), 37.0, 0.08)
steps(37.2, 38.6, 0.36, 0.05)
# investigation (drums from 38.6), technician hears sniffing
sniff(42.3, 0.06); sniff(42.9, 0.06); add(whoosh(1.0), 43.6, 0.1); add(wobble(0.9), 43.8, 0.05)
# reveal: music stops at 44.8, hold with crickets
for k in np.arange(47.2, 49.3, 0.6): add(cricket(), k, 0.03)
# hug and doors
for i in range(3): add(clap(), 49.6 + i * 0.25, 0.04)
add(sparkle(), 50.7, 0.06); add(chime(), 51.2, 0.06)
add(ding(1320), 52.2, 0.12); add(whoosh(0.8), 52.9, 0.12); add(sparkle(), 53.0, 0.07); add(chime(), 53.1, 0.08)
steps(54.2, 55.6, 0.3, 0.06); add(jingle(), 54.5, 0.06)
for k in np.arange(56.0, 58.2, 0.7): add(cricket(), k, 0.025)
add(bass_hit(1.6), 58.4, 0.62)
finish()
