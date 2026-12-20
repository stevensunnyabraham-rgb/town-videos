exec(open('audio_base.py').read())
def patter(t0,t1,rate=0.09,g=0.05):
    for k in np.arange(t0,t1,rate): add(step(),k,g)
music(39.8, quiet=32.4, resume=44.0, seed_prog=2)
# cold open: tiny sneakers pattering down the street
add(whoosh(0.8),0.0,0.25); patter(0.1,2.0,0.08,0.05)
add(squeak(0.25,1400,2000),0.9,0.05); add(boing(0.3,300,900),1.4,0.08)
# box pops
add(rustle(0.4),2.2,0.15); add(boing(0.35,250,1100),2.55,0.3); add(pop(),2.55,0.4); add(sparkle(),2.6,0.08); patter(3.05,3.9,0.07,0.06)
add(whoosh(0.6),3.9,0.25); patter(3.9,5.6,0.06,0.09); add(whoosh(0.5),5.0,0.3)
add(bass_hit(0.9),5.8,0.6)
# pizzeria
add(sizzle(1.5),8.2,0.03); add(pop(),8.8,0.25); add(pop(),8.9,0.22); add(pop(),9.0,0.24); add(pop(),9.1,0.2)
patter(9.0,10.9,0.05,0.04); add(whoosh(0.3),10.2,0.15); add(boing(0.25,500,900),10.25,0.12)
add(thud(),13.1,0.45); add(clank(),13.15,0.15); for_ = [add(boing(0.2,600,1200),13.0+i*0.12,0.08) for i in range(4)]
add(pop(),14.2,0.6); patter(14.1,17.0,0.07,0.03)
# street chase
add(engine(4.2),17.0,0.12); patter(17.0,19.4,0.06,0.05); add(engine(1.8),19.4,0.15); add(horn(0.4),20.9,0.08)
add(whoosh(0.7),21.3,0.35); patter(21.3,22.3,0.05,0.08); add(wobble(0.6),21.6,0.06)
add(scratch(),22.4,0.45)
# stadium
add(rumble(2.4),24.2,0.2); 
for k in np.arange(24.3,28.3,0.6): add(clap(),k+rng.uniform(0,0.2),0.15)
patter(24.4,28.4,0.07,0.04); add(whistle(0.8),26.7,0.05)
add(squeak(0.2,900,1300),28.5,0.08); add(squeak(0.2,900,1300),28.85,0.08)
add(buzz(0.3,220),29.3,0.06)
for k in np.arange(31.3,32.6,0.45): add(step(),k,0.08)
# mic
add(sparkle(),36.8,0.08); add(chime(),37.0,0.1)
for k in (37.9,38.4,38.8,39.3): add(snip(),k,0.15)
for k in np.arange(39.8,42.5,0.7): add(cricket(),k,0.025)
add(bass_hit(0.5),41.5,0.2)
# bakery
add(ding(1760),43.9,0.12); patter(44.0,46.0,0.12,0.04)
add(sparkle(),46.7,0.04)
# eight cuts
for i in range(8): add(snip(),50.9+i*0.16,0.3); add(thud(),50.9+i*0.16,0.12)
add(ding(1320),52.3,0.12)
add(thud(),52.85,0.3); add(thud(),53.0,0.25); add(thud(),53.15,0.25); add(squeak(0.3,1200,1800),53.1,0.06)
patter(55.0,58.2,0.13,0.035); add(rustle(0.3),55.7,0.08)
add(bass_hit(1.6),58.4,0.62)
finish()
