exec(open('audio_base.py').read().replace('T=60','T=600'))
import json, re
TM=json.load(open('timing.json')); P=json.loads(open('plan.js').read().split('=',1)[1].rstrip().rstrip(';'))
st=lambda n: [t for (s,t) in P if s==n]
cards=[(n,st(n)[0]) for n in ['L.titleCard','L.cardMon','L.cardTue','L.cardWed','L.cardThu','L.cardFri','L.cardSat']]
END=596.4; beat=60/108
N={'C4':261.6,'E4':329.6,'G4':392,'C5':523.3,'A3':220,'A4':440,'F3':174.6,'F4':349.2,'G3':196,'B3':246.9,'D4':293.7,'D5':587.3}
PR=[[(['C4','E4','G4','C5'],65.4),(['A3','C4','E4','A4'],55),(['F3','A3','C4','F4'],43.7),(['G3','B3','D4','G4'],49)],
    [(['A3','C4','E4','A4'],55),(['F3','A3','C4','F4'],43.7),(['C4','E4','G4','C5'],65.4),(['G3','B3','D4','G4'],49)],
    [(['F3','A3','C4','F4'],43.7),(['G3','B3','D4','G4'],49),(['A3','C4','E4','A4'],55),(['C4','E4','G4','C5'],65.4)]]
cache={}
def plucks(t0,t1,prog,g=0.09,pat=(0,2,1,3,2,1,0,2)):
    t=t0; bar=0
    while t<t1:
        notes,bass=prog[bar%4]
        for k in range(8):
            tt=t+k*beat/2
            if tt>=t1: break
            nn=notes[pat[k]]
            if nn not in cache: cache[nn]=pluck(N[nn])
            add(cache[nn],tt,g)
            if k%2==1: add(noise(0.025)*env(int(0.025*sr),0.001,0.02),tt,0.02)
        for k in (0,2,4,6):
            tt=t+k*beat/2
            if tt<t1: add(sine(bass*2,0.3,7),tt,g*1.6)
        t+=4*beat; bar+=1
# holds / silence windows: hold shots and the reveal lead-up
holds=[(t,t+1.6) for n in ('lava.holdReact','doors.holdReact','sheep.holdReact','signs.holdReact','brain.holdReact','L.holdBasement') for t in st(n)]
sat=st('L.cardSat')[0]; wheel=st('L.wheelReveal')[0]; dance=st('L.reporterDance')[0]; final=st('L.reporterLowerFinal')[0]
seg=[c[1] for c in cards]+[sat]
for i,(n,t0) in enumerate(cards):
    t1=cards[i+1][1] if i+1<len(cards) else wheel-0.5
    if n=='L.cardSat': plucks(t0+3.2,t1,PR[i%3],0.05)
    else: plucks(t0+(3.2 if i else 0),t1,PR[i%3],0.085 if n!='L.titleCard' else 0.1)
    for f,g0 in ((261.6,0.25),(329.6,0.2),(392,0.18)): add(bell(f*2,1.6),t0+0.1,g0*0.25)
    add(whoosh(0.8),t0,0.3); add(bass_hit(1.0),t0+0.15,0.35)
# reveal section: soft pads, then dance music
for t0 in np.arange(wheel,dance-0.3,5.4): add(pad(98,min(5.6,dance-t0)),t0,0.03,bed)
plucks(dance,final,PR[0],0.11,(0,1,2,3,2,1,0,3))
for i in range(len(mix)//sr):
    pass
for a,b in holds:
    i0,i1=int(a*sr),int(b*sr); mix[i0:i1]*=np.linspace(1,0,i1-i0)**0+0  # silence music under hold
    for k in np.arange(a+0.1,b,0.42): add(cricket(),k,0.045)
# pads under everything except holds
for t0 in np.arange(0,wheel,11): add(pad([130.8,110,87.3,98][int(t0/11)%4],11.2),t0,0.022,bed)
for a,b in holds: bed[int(a*sr):int(b*sr)]=0
# line-driven sfx
for L in TM:
    t=L['start']; tx=L['text'].lower(); s=L['spk']
    if s=='w' and '!' in L['text'] and 'out of hand' not in tx: add(bass_hit(0.8),t,0.45)
    if 'normal day' in tx: add(pop(),t,0.5)
    if 'out of hand' in tx: add(scratch(),t,0.35)
    if 'searching for an explanation' in tx or 'searching for' in tx:
        for i,k in enumerate(np.arange(t,t+L['dur']+2.5,0.62)): add(drum(),k,0.18)
# chapter ambience
def amb(n0,n1,fn,step,g):
    a=st(n0)[0]; b=st(n1)[0]
    for k in np.arange(a+3.5,b,step): add(fn(),k,g)
def blub(): n=int(0.18*sr); tt=np.arange(n)/sr; return np.sin(2*np.pi*np.cumsum(120+500*tt/0.18)/sr)*np.exp(-14*tt)
def baa(d=0.6,f=320): n=int(d*sr); tt=np.arange(n)/sr; v=1+0.06*np.sin(2*np.pi*18*tt); return (np.sign(np.sin(2*np.pi*np.cumsum(f*v)/sr))*0.25+np.sin(2*np.pi*np.cumsum(f*v)/sr)*0.4)*env(n,0.03,0.2)
def notif(): return sum(sine(f,0.25,12)*g for f,g in ((1320,0.4),(1760,0.3)))
def think(): return sum(sine(f,0.5,6)*g for f,g in ((880,0.3),(1108,0.25),(1318,0.2)))
amb('L.cardMon','L.cardTue',blub,0.9,0.05); amb('L.cardTue','L.cardWed',lambda: creak(0.4),5.3,0.05)
amb('L.cardWed','L.cardThu',lambda: baa(0.6,280+40*rng.random()),6.1,0.08); amb('L.cardThu','L.cardFri',notif,2.7,0.05)
amb('L.cardFri','L.cardSat',think,6.6,0.07)
a=st('L.basementDoor')[0]; add(rumble(final-a),a,0.05)
# shot-driven sfx
for n,g in (('lava.jellyTransform',0.25),('doors.closetOpen',0.3),('sheep.shearing',0.2),('signs.detourLive',0.25),('brain.bubbleGarlic',0.2)):
    for t in st(n): add(boing(0.5,150,700),t+0.4,g); add(sparkle(),t+0.5,0.1)
for t in st('doors.policeDoor'): add(rumble(0.8),t+0.25,0.35); add(thud(),t+0.95,0.4)
for t in st('L.doorOpen'): add(creak(1.2),t+0.8,0.12); add(chime(),t+1.2,0.15)
for t in st('L.wheelSpinDemo'):
    for k in np.arange(t+0.6,t+4.5,0.09+0.01*(np.arange(1)[0])): add(tick(),k,0.06)
ws=st('L.wheelSpinBig')[0]; wl=st('L.wheelLand')[0]; tt=st('L.reporterSpin')[0]+0.9; gapk=0.06
while tt<wl+0.6: add(tick(),tt,0.08); tt+=gapk; gapk=min(0.5,gapk*1.025 if tt>ws+2 else gapk)
add(ding(1600),wl+0.6,0.25); add(bass_hit(1.0),wl+0.6,0.3); add(sparkle(),wl+0.65,0.15)
for t in st('L.townDance'):
    for k in np.arange(t,t+4,0.12): add(clap(),k,0.05)
add(wobble(0.6),final+1.4,0.05)
add(bass_hit(1.6),END,0.62)
finish()
