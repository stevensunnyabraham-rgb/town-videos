exec(open('audio_base.py').read())
def steps(t0,t1,rate=0.42,g=0.07):
    for k in np.arange(t0,t1,rate): add(step(),k,g)
def roll(t0,t1,g=0.04):
    for k in np.arange(t0,t1,0.09): add(tick(),k,g*(0.7+0.3*rng.uniform()))
music(41.5, quiet=33.0, resume=45.5, seed_prog=1)
# cold open: street, whispering bananas
steps(0.0,1.8,0.38,0.05); add(rustle(0.3),0.5,0.06); add(rustle(0.3),0.9,0.06); add(sparkle(),0.9,0.04)
add(rustle(0.4),2.05,0.07); add(boing(0.3,300,900),2.6,0.1); add(squeak(0.2,900,1400),2.62,0.05)
add(whoosh(0.4),3.4,0.1); add(pop(),3.6,0.3); add(hiss(1.0),3.85,0.05); add(hiss(4.0),4.6,0.03)
add(bass_hit(0.9),5.55,0.6); add(whoosh(0.5),5.6,0.12)
# supermarket
roll(8.0,10.0,0.035); steps(8.0,10.0,0.4,0.04); add(ding(1568),10.5,0.08); add(sparkle(),10.55,0.04)
add(whoosh(0.3),11.45,0.08); add(pop(),12.1,0.25)
steps(13.1,13.5,0.2,0.06); add(creak(0.4),13.2,0.04); add(whoosh(0.4),13.55,0.12); add(thud(),13.95,0.45); add(slurp(0.6),13.95,0.15); add(crunch(),13.97,0.2); add(bass_hit(0.3),13.95,0.12)
add(pop(),14.3,0.45); add(sparkle(),14.3,0.05)
add(pop(),15.0,0.35); roll(15.3,17.5,0.03); steps(15.3,17.5,0.4,0.04)
# fruit stand + traffic
add(engine(2.0),17.5,0.04); steps(17.5,19.4,0.45,0.04); add(rustle(0.3),18.0,0.05)
add(boing(0.3,250,800),20.15,0.1); add(pop(),21.05,0.2); add(pop(),21.75,0.22); add(horn(0.3),22.45,0.08)
for i,k in enumerate(np.arange(23.3,27.4,0.33)): add(horn(0.25+0.1*(i%3)),k,0.05+0.02*(i%2))
add(rumble(4.0),23.3,0.05)
add(scratch(),25.0,0.45)
# lab investigation
steps(27.5,30.0,0.45,0.05); add(buzz(3.0,110),27.5,0.015); add(beep(),28.2,0.04); add(beep(1400),29.6,0.04)
add(rustle(0.3),31.0,0.04)
add(wobble(1.2),36.45,0.06); add(chime(),36.7,0.06); add(whoosh(1.0),37.0,0.08); [add(rustle(0.25),k,0.04) for k in np.arange(37.1,39.5,0.35)]; add(sparkle(),38.2,0.04)
add(zap(0.4),40.6,0.03)
# reveal: music stops at 41.5, then silent hold with crickets
for k in np.arange(43.6,45.4,0.6): add(cricket(),k,0.03)
# rescue + twist
add(whoosh(0.4),45.9,0.1); add(jingle(),46.0,0.06); add(sparkle(),46.1,0.05); steps(45.5,46.3,0.25,0.05)
[add(rustle(0.2),k,0.04) for k in np.arange(48.0,50.2,0.33)]
add(pop(),51.3,0.3); add(sparkle(),51.35,0.05); add(ding(1760),52.3,0.06)
add(boing(0.4,200,800),53.35,0.14); add(whoosh(0.5),53.4,0.12); add(slurp(0.6),54.0,0.12); add(bubble(),54.05,0.08)
for i in range(3): add(pop(),54.3+i*0.15,0.2)
add(clank(),54.75,0.35); add(thud(),54.75,0.3); add(sparkle(),54.95,0.05); add(chime(),55.0,0.05)
add(jingle(),56.0,0.04)
add(bass_hit(1.6),58.4,0.62)
finish()
