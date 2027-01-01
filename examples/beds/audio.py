exec(open('audio_base.py').read())
def scuttle(t0,t1,g=0.05,rate=0.07):
    for k in np.arange(t0,t1,rate): add(knock(),k,g*(0.7+0.3*rng.uniform()))
def steps(t0,t1,rate=0.42,g=0.07):
    for k in np.arange(t0,t1,rate): add(step(),k,g)
music(41.7, quiet=35.2, resume=46.0, seed_prog=2)
# cold open: bed trots across the street, pajama man chasing
scuttle(0.0,1.7,0.05); steps(0.0,1.7,0.3,0.05); add(whoosh(0.6),0.2,0.1)
# bed bucks a sleeper off
add(creak(0.6),1.9,0.05); add(boing(0.4,180,700),2.4,0.12); add(whoosh(0.5),2.45,0.12); add(thud(),2.95,0.5); add(bass_hit(0.3),2.95,0.15); add(rustle(0.4),2.5,0.06)
add(squeak(0.2,800,1300),3.9,0.05); add(sparkle(),3.9,0.04)
add(rumble(1.2),4.6,0.08); scuttle(4.6,5.7,0.06,0.06)
add(bass_hit(0.9),5.75,0.6); add(whoosh(0.5),6.0,0.12); scuttle(6.0,8.0,0.04)
# dorm
add(slurp(0.6),8.6,0.0); add(wobble(0.8),8.8,0.04)
add(whoosh(0.5),10.2,0.15); scuttle(10.2,10.9,0.07,0.05); add(thud(),10.65,0.55); add(bass_hit(0.3),10.65,0.15)
scuttle(11.7,13.9,0.03,0.09)
add(pop(),14.05,0.45); add(sparkle(),14.05,0.06); scuttle(14.6,16.2,0.05)
steps(16.0,17.0,0.25,0.05)
# hotel
add(ding(1568),17.05,0.15); add(rumble(1.8),17.0,0.05); [add(clap(),k,0.03) for k in np.arange(17.2,18.8,0.23)]
scuttle(18.9,19.6,0.06,0.05); add(whoosh(0.6),19.0,0.15); add(clank(),19.65,0.25); add(crunch(),19.65,0.4); add(crunch(),19.75,0.3); add(sparkle(),19.7,0.08)
add(scratch(),24.8,0.45)
scuttle(24.9,27.5,0.04)
# peace talks
[add(camf,k,0.0) for camf,k in []]
for k in (27.9,28.6,29.3,30.0): add(snip(),k,0.08)
steps(27.6,28.5,0.3,0.05)
add(rustle(0.3),31.5,0.05)
for k in np.arange(32.8,34.6,0.36): add(bubble(),k,0.05); add(rustle(0.2),k,0.04)
add(pop(),34.5,0.2)
# picket line (low drums from quiet=35.2 until stop 41.7)
[add(clap(),k,0.03) for k in np.arange(39.0,41.5,0.5)]
steps(39.6,41.0,0.35,0.07)
# reveal: music stops 41.7, hold with crickets
for k in np.arange(44.4,45.9,0.7): add(cricket(),k,0.03)
# twist
add(ding(1320),46.2,0.14); add(jingle(),46.9,0.06); add(sparkle(),47.2,0.05)
add(chime(),48.3,0.05)
add(slurp(0.5),49.9,0.0); add(sparkle(),51.0,0.05)
for k in (52.0,53.5): add(rustle(0.3),k,0.03)
add(crunch(),53.4,0.35); add(knock(),53.45,0.2)
add(sadtrom(),54.3,0.05)
add(bass_hit(1.6),58.4,0.62)
finish()
