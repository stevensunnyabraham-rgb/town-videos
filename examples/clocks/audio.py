exec(open('audio_base.py').read())
def ring(t0, t1, g=0.05):
    for k in np.arange(t0, t1, 0.045): add(sine(2650, 0.05, 40) + 0.6 * sine(3170, 0.05, 45), k, g)
def steps(t0, t1, rate=0.3, g=0.06):
    for k in np.arange(t0, t1, rate): add(step(), k, g); add(tick(), k + rate / 2, g * 0.6)
def yawn(d=1.5):
    n = int(d * sr); tt = np.arange(n) / sr; f = 320 - 170 * (tt / d) + 8 * np.sin(2 * np.pi * 6 * tt)
    return (np.sin(2 * np.pi * np.cumsum(f) / sr) * 0.6 + 0.25 * noise(d, 12)) * np.sin(np.linspace(0, np.pi, n))
def snore(d=1.0):
    n = int(d * sr); tt = np.arange(n) / sr; return (noise(d, 50) * 2.2 + np.sin(2 * np.pi * np.cumsum(60 + 20 * tt) / sr)) * np.sin(np.linspace(0, np.pi, n)) ** 2
def siren(t0, t1, g=0.025):
    k = t0
    while k < t1:
        n = int(0.6 * sr); tt = np.arange(n) / sr; f = 700 + 300 * np.sin(np.pi * tt / 0.6)
        add(np.sin(2 * np.pi * np.cumsum(f) / sr) * env(n, 0.02, 0.05), k, g); k += 0.6
def clicks(t0, t1, n=6):
    for k in np.sort(rng.uniform(t0, t1, n)): add(snip(), k, 0.12)

music(41.0, quiet=32.3, resume=46.6, seed_prog=2)
# cold open: the patrol marches, bells ring
steps(0.0, 1.9, 0.28, 0.05); ring(0.6, 1.9, 0.03)
# bedroom arrest
ring(1.9, 3.1, 0.06); add(boing(0.3, 250, 700), 2.95, 0.07); add(pop(), 3.0, 0.2)
add(clank(), 3.15, 0.35); add(snip(), 3.2, 0.25)
steps(3.9, 5.5, 0.32, 0.05)
# witness shout
add(bass_hit(0.9), 5.75, 0.6); add(whoosh(0.5), 5.6, 0.1); ring(5.5, 7.8, 0.025)
# snooze slap and ticket
ring(7.95, 9.35, 0.05); add(thud(), 9.4, 0.45); add(pop(), 9.4, 0.3); add(wobble(0.5), 9.55, 0.05)
add(boing(0.35, 300, 900), 10.5, 0.07); add(rustle(0.3), 11.0, 0.12); add(sparkle(), 11.05, 0.04)
add(sadtrom(), 12.7, 0.035)
add(pop(), 14.0, 0.45); add(sparkle(), 14.0, 0.05)
# mattress store raid
steps(17.0, 19.4, 0.16, 0.05); ring(17.0, 19.3, 0.03); add(rumble(1.8), 17.2, 0.06)
add(thud(), 19.5, 0.55); add(clank(), 19.5, 0.3); add(bass_hit(0.4), 19.5, 0.2); ring(19.5, 20.4, 0.035)
for k in np.arange(20.5, 21.9, 0.06): add(tick(), k, 0.08)
add(whoosh(0.4), 22.0, 0.12); [add(rustle(0.25), 22.1 + i * 0.1, 0.1) for i in range(3)]; add(boing(0.3, 250, 800), 22.05, 0.05)
add(scratch(), 23.4, 0.45)
steps(25.2, 26.4, 0.3, 0.05); add(ding(1320), 25.4, 0.06)
# the mayor's office
add(creak(1.4), 26.6, 0.04); [add(tick(), k, 0.1) for k in np.arange(26.5, 28.6, 0.5)]
add(rustle(0.4), 28.9, 0.12); add(squeak(0.2, 900, 1400), 29.2, 0.03)
add(tick(), 31.4, 0.25); add(knock(), 31.9, 0.12); add(tick(), 31.9, 0.2)
steps(32.3, 33.7, 0.4, 0.05)
# press conference
clicks(36.0, 38.2, 8); steps(36.0, 37.6, 0.45, 0.05); add(snip(), 38.6, 0.15); add(snip(), 39.4, 0.15)
add(yawn(1.6), 38.85, 0.12)
# reveal hold (music stopped at 41.0)
for k in np.arange(43.2, 44.6, 0.7): add(cricket(), k, 0.03)
add(snore(0.9), 43.4, 0.05)
# officers react, pounce
ring(45.6, 46.6, 0.05)
add(whoosh(0.5), 46.6, 0.15); add(thud(), 47.05, 0.5); add(bass_hit(0.5), 47.05, 0.2); add(clank(), 47.3, 0.35); add(snip(), 47.35, 0.2); clicks(47.1, 49.4, 7)
add(snore(1.0), 50.2, 0.05); add(snore(1.0), 52.4, 0.05)
# carried to the van
steps(52.2, 55.2, 0.32, 0.05); siren(52.2, 57.9, 0.02); add(snore(1.0), 54.0, 0.05)
add(engine(2.4), 55.6, 0.05)
add(bass_hit(1.6), 58.4, 0.62)
i = np.argmax(np.abs(mix)); print("peak at", i / sr)
mix = np.clip(mix, -0.9, 0.9) if False else mix * (0.9 / max(0.9, np.abs(mix + bed).max()))
finish()
