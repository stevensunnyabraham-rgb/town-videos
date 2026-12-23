exec(open('audio_base.py').read())
def scuttle(t0,t1,g=0.05):
    for k in np.arange(t0,t1,0.07): add(knock(),k,g*(0.7+0.3*rng.uniform()))
def steps(t0,t1,rate=0.42,g=0.07):
    for k in np.arange(t0,t1,rate): add(step(),k,g)
music(39.5, quiet=32.9, resume=46.3, seed_prog=1)
# cold open: cafe chair scoots off, man hits the pavement
add(whoosh(0.8),0.0,0.15); steps(0.0,1.8,0.45,0.04)
scuttle(0.45,1.3,0.06); add(squeak(0.2,900,1400),0.5,0.04)
add(thud(),2.45,0.5); add(bass_hit(0.3),2.45,0.15); add(pop(),2.6,0.2)
scuttle(3.5,4.8,0.06); add(boing(0.3,300,800),3.6,0.06)
add(rumble(1.5),4.8,0.08); scuttle(4.8,6.2,0.05); add(horn(0.4),5.3,0.04)
add(bass_hit(0.9),6.35,0.6); add(whoosh(0.5),6.6,0.12); scuttle(6.6,7.6,0.04)
# wedding
add(ding(1047),8.45,0.08); add(ding(1319),8.75,0.07); add(ding(1568),9.05,0.06)
add(whoosh(0.4),10.1,0.12); [add(boing(0.25,250,700),10.12+i*0.02,0.03) for i in range(3)]
add(thud(),10.65,0.55); add(thud(),10.72,0.4); add(thud(),10.8,0.3); add(bass_hit(0.4),10.65,0.2)
scuttle(11.6,13.6,0.05); add(sparkle(),12.4,0.03)
add(pop(),13.85,0.45); add(sparkle(),13.85,0.06); scuttle(13.9,16.5,0.035); steps(14.0,16.6,0.3,0.05)
# court
[add(tick(),k,0.15) for k in np.arange(16.8,18.4,0.5)]
add(creak(1.2),18.6,0.05); add(sadtrom(),18.8,0.04)
add(knock(),20.25,0.5); add(thud(),20.25,0.2); add(knock(),20.8,0.5); add(thud(),20.8,0.2)
add(whoosh(0.6),21.1,0.15); scuttle(21.1,22.1,0.06)
add(whoosh(0.5),22.2,0.15); add(boing(0.35,250,900),22.4,0.07); scuttle(22.1,23.1,0.05)
add(scratch(),23.2,0.45)
# lab
for i,k in enumerate(np.arange(26.0,27.8,0.45)): add(beep(900+i*120,0.08),k,0.06)
add(sparkle(),26.5,0.04)
scuttle(28.25,28.8,0.07); add(whoosh(0.4),28.25,0.1)
add(clank(),28.7,0.4); add(thud(),28.7,0.4); add(bass_hit(0.3),28.7,0.15)
add(crunch(),29.3,0.25); add(crunch(),29.6,0.2)
add(knock(),30.3,0.1); add(wobble(0.6),31.4,0.08); add(crunch(),30.6,0.12)
steps(32.8,34.2,0.45,0.07)
# meeting
add(rumble(2.6),36.2,0.05); [add(squeak(0.12,700,1000),k,0.02) for k in np.arange(36.4,38.6,0.37)]
add(whoosh(0.45),38.9,0.12); add(thud(),39.35,0.5); add(bass_hit(0.5),39.35,0.2)
# reveal (music stopped at 39.5), hold
for k in np.arange(44.2,46.1,0.7): add(cricket(),k,0.03)
# thank you
add(rustle(0.4),46.8,0.06); add(pop(),47.2,0.3); add(chime(),47.25,0.06)
add(sparkle(),50.0,0.07); add(ding(1568),50.0,0.04)
# pounce
add(whoosh(0.8),50.95,0.15)
for i in range(6): t=51.4+i*0.12; add(boing(0.25,300,800),t-0.3,0.03); add(pop(),t,0.25); add(knock(),t,0.12)
add(thud(),51.5,0.2)
add(sparkle(),53.3,0.05); add(chime(),54.0,0.04)
add(bass_hit(1.6),58.4,0.62)
finish()
