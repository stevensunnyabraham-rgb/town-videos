exec(open('audio_base.py').read())
def steps(t0, t1, rate=0.32, g=0.06):
    for k in np.arange(t0, t1, rate): add(step(), k, g)
def ringing(t0, t1, g=0.05):
    for k in np.arange(t0, t1, 0.06): add(beep(2400 if int(k * 16) % 2 else 2000, 0.05), k, g)
def crow(t, g=0.08): add(squeak(0.25, 700, 1100), t, g); add(squeak(0.5, 900, 1400), t + 0.28, g)
music(44.4, quiet=35.4, resume=48.4, seed_prog=1)
# cold open: night crickets in the morning, a clock chiming nine
for k in np.arange(0.2, 3.6, 0.7): add(cricket(), k, 0.03)
for i in range(3): add(bell(523.3, 1.0), 0.4 + i * 0.5, 0.04)
steps(0.0, 1.9, 0.4, 0.03); add(whoosh(0.5), 1.8, 0.08); add(buzz(0.12, 180), 2.4, 0.04); add(buzz(0.12, 180), 2.75, 0.04)
# alarm clock rings, man jolts awake
ringing(3.65, 5.3, 0.05); add(boing(0.3, 300, 900), 4.15, 0.06)
# witness shout + bass hit, papers flutter
add(whoosh(0.5), 5.3, 0.08); add(bass_hit(0.9), 5.6, 0.6)
for k in np.arange(5.65, 7.4, 0.15): add(rustle(0.2), k, 0.05)
# commute under the moon
steps(7.8, 10.0, 0.28, 0.06); add(beep(1200, 0.05), 8.2, 0.03)
for k in np.arange(10.0, 11.4, 0.8): add(cricket(), k, 0.03)
add(slurp(0.6), 12.4, 0.05); add(boing(0.35, 400, 260), 13.4, 0.04)
# reporter + pop, sunbather gag
add(pop(), 15.2, 0.45); add(sparkle(), 15.2, 0.05); add(tick(), 16.4, 0.15); add(tick(), 16.5, 0.15)
add(squeak(0.3, 600, 400), 18.2, 0.05)
# farm: flashlight clicks, crowing
for k in (19.3, 20.0): add(tick(), k, 0.3)
crow(20.3, 0.06); crow(22.95, 0.07)
for k in np.arange(23.0, 24.3, 0.22): add(tick(), k, 0.2)
add(scratch(), 24.6, 0.45)
# launch pad
add(engine(2.0), 26.4, 0.05); steps(26.4, 28.6, 0.35, 0.04)
for k in np.arange(28.6, 30.4, 0.25): add(tick(), k, 0.25); add(creak(0.5), 29.0, 0.04)
for i in range(3): add(beep(880, 0.15), 30.6 + i * 0.5, 0.06)
add(thud(), 32.0, 0.4); add(buzz(0.3, 90), 32.0, 0.08)
add(rumble(2.0), 32.7, 0.35); add(whoosh(1.4), 32.9, 0.2); ringing(32.9, 34.2, 0.05)
steps(34.2, 35.4, 0.34, 0.05); add(whoosh(1.2), 34.3, 0.06)
# investigation (low drums from 35.4); clock rings in the sky
ringing(38.8, 40.2, 0.06)
add(wobble(1.6), 40.6, 0.03); add(pad(98, 2.4), 40.2, 0.03)
add(whoosh(1.6), 42.6, 0.12); add(sparkle(), 43.2, 0.05); add(chime(), 43.9, 0.06)
# reveal: music stops at 44.4; hold with one cricket
add(cricket(), 47.3, 0.03); add(cricket(), 47.9, 0.025)
# clock in, leave form, approved
steps(48.4, 49.6, 0.3, 0.06); add(clank(), 50.0, 0.2); add(ding(1568), 50.1, 0.1); add(sparkle(), 50.2, 0.05)
add(rustle(0.3), 51.5, 0.06); add(pop(), 52.9, 0.15)
add(thud(), 54.3, 0.35); add(clap(), 54.32, 0.2); add(whistle(1.2), 54.6, 0.06)
for k in np.arange(56.0, 58.2, 0.7): add(cricket(), k, 0.03)
add(bass_hit(1.6), 58.4, 0.62)
finish()
