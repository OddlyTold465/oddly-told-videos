import json,numpy as np,soundfile as sf
sr=48000;T=json.load(open("timing.json"));n=int(T["dur"]*sr);rng=np.random.default_rng(1)
v,_=sf.read("voice.wav");v=np.interp(np.arange(n)/sr,np.arange(len(v))/24000,v,right=0);v=np.tanh(v*2.2/abs(v).max())*.8
mus=np.zeros(n);fx=np.zeros(n);S={s[0]:s[1] for s in T["shots"]}
def add(b,t,x,g=1):
    i=int(t*sr);
    if 0<=i<n: m=min(len(x),n-i);b[i:i+m]+=x[:m]*g
tt=lambda d:np.arange(int(d*sr))/sr
f=lambda m:440*2**((m-69)/12)
def pl(m,d=.35):
    t=tt(d);return sum(np.sin(2*np.pi*f(m)*k*t)/k**1.6*np.exp(-t*(7+3*k)) for k in range(1,6))*np.minimum(1,t*400)
def noise(d,lo): 
    x=rng.standard_normal(int(d*sr));k=int(sr/lo);return np.convolve(x,np.ones(k)/k,'same')*np.sqrt(k)*.5
def boom():
    t=tt(1.0);return np.sin(2*np.pi*(45*t+12*(1-np.exp(-t*14))))*np.exp(-t*5)+noise(1.0,2500)*np.exp(-t*9)*.6
def whoosh():
    t=tt(.35);return noise(.35,3000)*np.sin(np.pi*t/.35)**2*.35
def popx():
    t=tt(.12);return np.sin(2*np.pi*(300*t+2500*t*t))*np.exp(-t*30)
def oink():
    t=tt(.26);fr=170+60*np.sin(np.pi*t/.26);p=2*np.pi*np.cumsum(fr)/sr
    return np.sign(np.sin(p))*(.6+.4*np.sin(2*np.pi*38*t))*np.sin(np.pi*t/.26)*.35+noise(.26,1800)*np.sin(np.pi*t/.26)*.3
def drum():
    t=tt(.12);return noise(.12,6000)*np.exp(-t*40)

import re
def W(s,w,k=0):
    q=[x[1] for x in T["words"] if x[3]==s and re.sub(r"[^a-z0-9]","",x[0].lower()).startswith(w)];return q[k]
def bell(m,d=1.1):
    t=tt(d);return (np.sin(2*np.pi*f(m)*t)+.4*np.sin(2*np.pi*f(m)*2.76*t)*np.exp(-t*6))*np.exp(-t*4)
def slide(a,b,d=.35):
    t=tt(d);return np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(t)))/sr)*np.sin(np.pi*t/d)**.5*.5
def thud():
    t=tt(.3);return np.sin(2*np.pi*(70*t+6*(1-np.exp(-t*30))))*np.exp(-t*14)+noise(.3,900)*np.exp(-t*30)*.5
def creak():
    t=tt(.5);return np.sign(np.sin(2*np.pi*np.cumsum(90+50*np.sin(t*9))/sr))*np.sin(np.pi*t/.5)*.16
def splash(d=.9):
    t=tt(d);return noise(d,3500)*np.exp(-t*4)*np.minimum(1,t*25)*.7
def munch(): 
    return noise(.09,2500)*np.exp(-tt(.09)*35)*1.1
def cash():
    x=bell(96,.6)*.6;y=bell(100,.6)*.6;z=np.zeros(int(.75*sr));z[:len(x)]+=x;k=int(.08*sr);z[k:k+len(y)]+=y;return z
# ---- score: original ragtime stride, C major
def bark():
    t=tt(.16);p=2*np.pi*np.cumsum(420-900*t)/sr
    return (np.sign(np.sin(p))*.35+noise(.16,2200)*.5)*np.sin(np.pi*t/.16)
def honk():
    t=tt(.3);z=np.sign(np.sin(2*np.pi*233*t))+np.sign(np.sin(2*np.pi*294*t));return z*.2*np.minimum(1,(.3-t)*30)*np.minimum(1,t*80)
def putt(d):
    z=np.zeros(int(d*sr));
    for q in np.arange(0,d-.05,.085): x=np.sin(2*np.pi*75*tt(.05))*np.exp(-tt(.05)*60);a=int(q*sr);z[a:a+len(x)]+=x
    return z
def cheer(d):
    x=noise(d,2600);t=tt(d);w=sum(np.sin(2*np.pi*(700+k*137)*t+3*np.sin(t*(5+k)))for k in range(5))*.05
    return (x*.6+w)*np.minimum(1,t*6)*np.minimum(1,(d-t)*2.5)
def snip():
    return noise(.05,8000)*np.exp(-tt(.05)*60)
def snore():
    t=tt(.7);return noise(.7,500)*np.sin(np.pi*t/.7)**2*(.6+.4*np.sign(np.sin(2*np.pi*28*t)))
def steps(a,d,g=.3,r=.175): return [(a+q,drum(),g) for q in np.arange(0,d,r)]
# ---- score: original brass-band march, B flat, tuba, snare and whistled tune
def tuba(m,d): 
    t=tt(d);return sum(np.sin(2*np.pi*f(m)*h*t)/h**1.3 for h in range(1,6))*.5*np.minimum(1,t*40)*np.exp(-t*3.2)*np.minimum(1,(d-t)*20)
def brass(m,d):
    t=tt(d);b_=np.minimum(1,t*18);return sum(np.sin(2*np.pi*f(m)*h*t)/h*(b_**(h*.6)) for h in range(1,8))*.2*np.minimum(1,(d-t)*16)
def whis(m,d):
    t=tt(d);return np.sin(2*np.pi*f(m)*t+.25*np.sin(2*np.pi*5.5*t))*.5*np.minimum(1,t*30)*np.minimum(1,(d-t)*20)
def tick(): return noise(.03,9000)*np.exp(-tt(.03)*120)
def whistle():
    t=tt(.55);return np.sin(2*np.pi*(2300*t+3*np.sin(2*np.pi*34*t)))*np.minimum(1,t*50)*np.minimum(1,(.55-t)*20)*.5
def gunfire(d):
    z=np.zeros(int(d*sr));sh=noise(.11,4500)*np.exp(-tt(.11)*45)+np.sin(2*np.pi*95*tt(.11))*np.exp(-tt(.11)*35)*.7
    for n in np.arange(0,d-.12,.1): a=int(n*sr);z[a:a+len(sh)]+=sh*(.8+.2*rng.random())
    return z
def emuboom():
    t=tt(.5);return (np.sin(2*np.pi*88*t)*np.sin(np.pi*t/.5)+.4*np.sin(2*np.pi*176*t)*np.sin(np.pi*t/.5)**2)*(.75+.25*np.sin(2*np.pi*13*t))
def squawk():
    t=tt(.22);return np.sign(np.sin(2*np.pi*np.cumsum(520-900*t+90*np.sin(t*160))/sr))*np.sin(np.pi*t/.22)*.22+noise(.22,2600)*np.sin(np.pi*t/.22)*.18
def click():
    return noise(.04,7000)*np.exp(-tt(.04)*110)*1.4
def engine(d):
    t=tt(d);return np.sign(np.sin(2*np.pi*np.cumsum(46+9*np.sin(t*8))/sr))*.16*np.minimum(1,t*6)*np.minimum(1,(d-t)*6)+putt(d)*.6

# ---- score: original slow horror music, D minor: low drones, music box, heartbeat, wind
def pad(ms,d):
    t=tt(d);z=sum((np.sin(2*np.pi*f(m)*(1+q)*t+k)+.35*np.sin(4*np.pi*f(m)*(1-q)*t))for k,m in enumerate(ms)for q in(-.002,.0025));return z*np.minimum(1,t/1.2)*np.minimum(1,(d-t)/1.2)*(.8+.2*np.sin(t*2.1))
def mbox(m,d=1.6):
    t=tt(d);return (np.sin(2*np.pi*f(m)*t)+.5*np.sin(2*np.pi*f(m)*3.01*t)*np.exp(-t*5)+.2*np.sin(2*np.pi*f(m)*5.4*t)*np.exp(-t*12))*np.exp(-t*3)
def heart():
    z=np.zeros(int(.6*sr));x=np.sin(2*np.pi*(48*tt(.25)+3*(1-np.exp(-tt(.25)*30))))*np.exp(-tt(.25)*14)
    for q,g in((0,1),(.2,.7)): a=int(q*sr);z[a:a+len(x)]+=x*g
    return z
def wind(d):
    x=noise(d,700);t=tt(d);return x*(.45+.3*np.sin(t*.9)+.25*np.sin(t*2.3+1))
def thunder(d=2.2):
    t=tt(d);return (noise(d,260)*1.6+noise(d,2600)*np.exp(-t*9)*.7)*np.exp(-t*1.7)*(.75+.25*np.sin(t*17+2*np.sin(t*7)))*np.minimum(1,t*60)
def sting(d=1.3):
    t=tt(d);return sum(np.sign(np.sin(2*np.pi*f(m)*t+1.5*np.sin(2*np.pi*6*t)))for m in(74,75,80,81))*.09*np.exp(-t*2.6)*np.minimum(1,t*90)+boom_(d)
def boom_(d): 
    t=tt(d);return np.sin(2*np.pi*(38*t+10*(1-np.exp(-t*12))))*np.exp(-t*3.2)*.9
def riser(d):
    t=tt(d);return (noise(d,2400)*.35+np.sin(2*np.pi*np.cumsum(110+330*(t/d)**2)/sr)*.22)*(t/d)**2
def fog(d=1.0):
    t=tt(d);return sum(np.sin(2*np.pi*98*h*t)/h for h in range(1,7))*.35*np.minimum(1,t*14)*np.minimum(1,(d-t)*9)
def crunch():
    t=tt(.2);return noise(.2,5200)*(np.exp(-t*30)+.8*np.exp(-abs(t-.09)*60))*.9+np.sin(2*np.pi*60*t)*np.exp(-t*25)*.5
def tock(): return noise(.03,3000)*np.exp(-tt(.03)*150)*1.5+np.concatenate([np.sin(2*np.pi*900*tt(.03))*np.exp(-tt(.03)*120)])*.6
def door_():
    t=tt(1.1);return np.sin(2*np.pi*np.cumsum(170+130*np.sin(t*2.6)+26*np.sin(t*61))/sr)*np.sign(np.sin(2*np.pi*31*t))*np.sin(np.pi*t/1.1)*.17
def rock_(): 
    t=tt(1.1);return slide(500,2100,1.1)*np.exp(-t*.8)*.6+noise(1.1,5000)*.18*np.exp(-t)
def score(mute,beats):
    ch=[[38,50,57,65],[34,50,58,65],[31,50,55,58],[33,49,57,64]];ml=[74,0,77,0,81,80,0,77,74,0,70,0,69,0,0,0,70,0,74,0,79,78,0,74,73,0,76,0,69,0,0,0];t=0.;i=0;B_=.42;stop=T["dur"]-.9
    ok=lambda t:not any(p<=t<c for p,c in mute)
    L_=np.ones(n)
    for p,c in mute: L_[int(p*sr):int(c*sr)]=.12
    L_=np.convolve(L_,np.ones(4000)/4000,'same');pd=np.zeros(n)
    while t<stop:
        if i%8==0: add(pd,t,pad(ch[(i//8)%4],B_*8+1.2),.055)
        if ml[i%32] and ok(t): add(mus,t,mbox(ml[i%32]+12*(i//32%2)*0),.13)
        if ok(t) and i%8==0: add(mus,t,boom_(1.0),.22)
        i+=1;t+=B_
    mus[:]+=pd*L_
    for a,c in beats:
        q=a
        while q<c: add(fx,q,heart(),1.1);q+=.78





# ---- original ghostly sea waltz in A minor on a wheezy squeezebox; waves, creaking wood, ship bell
def squeeze(m,d):
    t=tt(d);z=sum(np.sign(np.sin(2*np.pi*f(m)*q*t+.3*np.sin(2*np.pi*5*t)))*.5+np.sin(2*np.pi*f(m)*q*t) for q in(.996,1.004));return np.convolve(z,np.ones(9)/9,'same')*.16*np.minimum(1,t*14)*np.minimum(1,(d-t)*10)*(.85+.15*np.sin(t*7))
WT=[(69,2),(72,1),(76,2),(74,1),(72,2),(71,1),(69,3),(67,2),(71,1),(74,2),(72,1),(71,3),(64,3),(69,2),(72,1),(77,2),(76,1),(74,2),(72,1),(71,2),(68,1),(69,2),(71,1),(68,2),(64,1),(69,3),(0,3)]
WB=[45,45,41,45,43,43,40,40,45,41,38,40,40,45,45]
def waltz(a,b_,q=.27,g=1):
    t=a;i=0
    while t<b_:
        m,l=WT[i%len(WT)];d=min(l*q+.04,b_-t+.1)
        if m and d>.06: add(mus,t,squeeze(m,d),.5*g);add(mus,t,squeeze(m-12,d),.18*g)
        t+=l*q;i+=1
    for k,t in enumerate(np.arange(a,b_,q)):
        r=WB[(k//3)%15]
        if k%3==0: add(mus,t,pl(r,.6),.85*g)
        else: add(mus,t,pl(r+12,.25),.35*g);add(mus,t,pl(r+19,.25),.3*g)
def waves(d):
    t=tt(d);return noise(d,900)*(.35+.3*np.sin(t*1.15)+.2*np.sin(t*.53+1))+noise(d,4000)*.12*np.maximum(0,np.sin(t*1.15))**2
def timber():
    t=tt(.9);return np.sign(np.sin(2*np.pi*np.cumsum(62+34*np.sin(t*5)+12*np.sin(t*19))/sr))*np.sin(np.pi*t/.9)**2*.13
def snap(): return noise(.25,6000)*np.exp(-tt(.25)*38)*1.3+pl(36,.25)[:int(.25*sr)]*.8
tr=T["dur"];J=W("end","class")
score([(S["year"],W("year","i")-.1),(S["who"],W("who","all")-.2),(S["why"],S["barrels"]-.1),(J-.05,J+.7)],[(W("deck","and"),S["cabin"]-.3),(W("clue","missing")-.2,W("clue","the")-.1),(W("barrels","some"),S["boat"]-.2),(W("wait","and")-.3,W("wait","broke"))])
waltz(S["year"]+.05,W("year","i")-.1);waltz(S["who"]+.05,W("who","all")-.3,.25,1);waltz(S["why"]+.05,S["barrels"]-.2,.19,.9);waltz(W("gone","and")-.1,W("end","so")-.1,.34,.8);waltz(J-.1,J+.7,.16,1)
for q in np.arange(W("boat","blow")-.1,S["wait"]-.2,.19): add(mus,q,drum(),.35);add(mus,q,boom_(.3),.35)
e=[(0,waves(S["cabin"]),.62),(S["who"],waves(W("why","no")-S["who"]),.5),(W("why","was",1)-.3,waves(S["barrels"]-W("why","was",1)+.2),.5),(S["boat"],waves(tr-S["boat"]-.1),.65),(S["cabin"],wind(S["who"]-S["cabin"]),.25),
(.2,bell(64,2.4),.6),(W("hook","but")-.1,timber(),1.2),(W("hook","hello")-.1,whoosh(),.5),(W("hook","nobody",1)-.15,sting(1.1),.8),(W("hook","nobody",1)-.85,bell(64,1.6),.45),(W("year","1872") if 0 else S["year"]+.2,bell(76,1.2),.5),(W("year","climb"),thud(),.7),(W("year","board")+.3,thud(),.7),(W("year","this")+.3,timber(),1.4),
(S["deck"]+.3,timber(),1.2),(W("deck","torn")+.2,flap_()if 0 else whoosh(),.8),(W("deck","empty")+.3,timber(),1.3),(W("deck","wheel"),creak(),.9),(W("deck","turning"),creak(),.9),(W("deck","itself")+.35,sting(1),.8),(W("cabin","food")-.1,whoosh(),.45),(W("cabin","clothes")-.1,whoosh(),.45),(W("cabin","beds")-.1,mbox(81),.6),(W("cabin","beds")+.25,mbox(77),.5),(W("cabin","everybody",1)+.45,timber(),1.2),
(W("who","seven"),cheer(.9),.5),(W("who","all")-.27,boom_(1.3),1.3),(W("who","gone")+.1,wind(1.4),.9),(W("clue","missing")+.35,riser(max(.5,W("clue","the")-W("clue","missing")-.45)),.9),(W("clue","the")-.1,thud(),1.1),(W("clue","lifeboat")+.5,popx(),.6),
(W("why","was")+.1,popx(),.8),(W("why","no")-.1,thud(),.8),(W("why","sea")-.5,splash(1.1),1.2),(W("why","sea")-.05,boom_(.9),.9),(W("why","come")-.05,slide(600,220,.45),.7),(W("barrels","under")-.1,whoosh(),.5),(W("barrels","leaked")+.1,noise(1.8,5000)*np.sin(np.pi*tt(1.8)/1.8)*.5,.8),
(W("boat","blow")-.9,riser(1),.9),(W("boat","everybody")-.1,bell(81,.7),.9),(W("boat","everybody")+.25,bell(81,.7),.9),(W("boat","everybody")+.6,bell(81,.7),.9),(W("boat","boat")+.45,splash(.8),1),(W("wait","rope")+.2,timber(),1.5),(W("wait","then")+.2,timber(),1.5),(W("wait","broke")-.05,snap(),2),(W("wait","broke")+.15,splash(.7),.9),(W("wait","broke")+.3,sting(1),.7),
(W("gone","without"),wind(2),.6),(W("gone","again")+.4,bell(52,2.4),.8),(W("end","so")-.1,timber(),1.2),(W("end","off")+.4,timber(),1),(J+.75,door_(),1.9),(J+1.05,sting(.9),1),(J+1.5,slide(500,1500,.3),.6),(J+2.35,splash(.5),1.4)]
for a,x,g in e: add(fx,a,x,g)
env=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.minimum(1,env/.08)
rms=lambda x:np.sqrt(np.mean(x[abs(x)>.004]**2))
M=mus*duck;M*=rms(v)*10**(-20/20)/rms(M);x=v+M+fx*.33*(1-.86*np.minimum(1,env/.035));x=np.tanh(x*1.05)*.92
x[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr));sf.write("mix.wav",x,sr);print("sfx",len(e),"per10s",len(e)/T["dur"]*10,"dur",len(x)/sr)
