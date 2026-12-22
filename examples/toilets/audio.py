exec(open('audio_base.py').read())
def steps(t0,t1,rate=0.42,g=0.07):
    for k in np.arange(t0,t1,rate): add(step(),k,g)
def coins(t,n=4,g=0.08):
    for i in range(n): add(jingle(),t+i*0.07+rng.uniform(0,0.02),g)
def flush(t,g=0.25): add(whoosh(1.4),t,g); add(slurp(1.2),t+0.1,g*0.6); add(bubble(),t+0.8,g*0.5); add(bubble(),t+1.0,g*0.4)
def rollw(t0,t1,g=0.05): add(rumble(t1-t0),t0,g); [add(tick(),k,0.03) for k in np.arange(t0,t1,0.12)]
music(43.4, quiet=34.9, resume=47.5, seed_prog=2)
# cold open: queue outside the restrooms
add(whoosh(0.8),0.0,0.18); steps(0.1,1.9,0.38,0.04); coins(0.4); coins(1.2,3,0.06)
add(rustle(0.3),2.05,0.1); add(tick(),2.9,0.4); add(knock(),2.92,0.2); add(tick(),3.15,0.35); add(buzz(0.35,110),3.3,0.2)
add(boing(0.3,500,250),3.7,0.06)
for k in np.arange(4.35,5.9,0.3): add(beep(880,0.12),k,0.07)
add(ding(1320),4.5,0.08)
add(bass_hit(0.9),6.25,0.6); add(whoosh(0.4),6.2,0.15)
# mall: businessman, the tip screen
steps(8.2,10.0,0.4,0.07); coins(8.6,3,0.06); add(sparkle(),8.3,0.04)
add(beep(1800,0.08),11.1,0.12); add(beep(2200,0.08),11.2,0.1); add(chime(),12.0,0.07)
add(boing(0.35,300,900),13.15,0.08); add(squeak(0.25,900,1500),13.4,0.04)
add(pop(),15.25,0.45); add(sparkle(),15.25,0.06)
add(chime(),16.4,0.08); [add(tick(),k,0.06) for k in np.arange(16.5,17.3,0.05)]; flush(16.6,0.2)
# plumber
steps(18.4,20.3,0.38,0.08); add(clank(),18.6,0.08); add(clank(),19.4,0.06)
for k in np.arange(21.0,22.4,0.14): add(clank(),k,0.05)
add(thud(),21.1,0.15)
add(boing(0.3,250,700),23.2,0.07); [add(knock(),k,0.12) for k in (24.0,24.13,24.26)]
add(scratch(),24.9,0.45); add(whoosh(0.4),24.8,0.1)
# council
add(rumble(2.4),27.4,0.08); [add(clap(),27.6+i*0.17+rng.uniform(0,0.05),0.06) for i in range(8)]
for i,k in enumerate(np.arange(29.85,31.1,0.28)): add(beep(500+i*180,0.1),k,0.08)
add(pop(),31.2,0.35); add(sadtrom(),31.3,0.05)
add(knock(),32.45,0.45); add(thud(),32.45,0.2); add(knock(),33.55,0.45); add(thud(),33.55,0.2); coins(33.7,5,0.08)
steps(34.7,36.0,0.45,0.07)
# a toilet rolls in
add(knock(),38.2,0.2); add(creak(1.0),38.25,0.05); rollw(38.3,39.9,0.06); add(squeak(0.3,1200,800),39.8,0.05); add(whoosh(0.6),38.2,0.12)
for i,k in enumerate(np.arange(40.75,42.5,0.36)): add(beep(1400,0.07),k,0.08); add(tick(),k+0.02,0.05)
add(sparkle(),42.7,0.07); add(ding(1047),42.75,0.06)
# reveal (music stopped at 43.4), hold
add(bass_hit(0.6),43.45,0.12)
for k in np.arange(45.5,47.4,0.7): add(cricket(),k,0.03)
# next morning: suitcase and shades
add(chime(),47.55,0.08); rollw(47.6,49.5,0.05); add(sparkle(),48.0,0.04)
add(whoosh(1.2),49.6,0.18); rollw(49.6,51.5,0.07); add(horn(0.4),50.4,0.04)
# airport
add(ding(1047),51.7,0.12); add(ding(1319),51.95,0.1); add(rumble(2.5),51.7,0.04); rollw(51.6,52.5,0.05)
add(sparkle(),52.9,0.08)
for k in np.arange(54.45,55.75,0.22): add(squeak(0.12,1100,1600),k,0.03); add(step(),k+0.1,0.05)
add(engine(2.6),55.8,0.06); add(whoosh(2.4),56.0,0.18); add(rumble(2.5),55.9,0.08)
add(bass_hit(1.6),58.4,0.62)
finish()
