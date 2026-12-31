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



# ---- original church organ theme in D minor for the court, plucked sneaking tune for the funny parts, tolling bells
def organ(m,d):
    t=tt(d);return sum(np.sin(2*np.pi*f(m)*h*t+h)*g for h,g in((.5,.5),(1,1),(2,.6),(3,.25),(4,.3),(6,.1)))*.22*np.minimum(1,t*22)*np.minimum(1,(d-t)*9)*(1+.05*np.sin(t*36))
OR=[(62,2),(65,1),(64,1),(62,2),(57,2),(58,1),(62,1),(61,1),(64,1),(62,4),(69,2),(67,1),(65,1),(64,2),(61,2),(62,1),(65,1),(64,1),(61,1),(62,4)]
OB=[38,38,34,33,38,38,33,33,38,38]
def church(a,b_,q=.3,g=1):
    t=a;i=0;k=0
    while t<b_:
        m,l=OR[i%len(OR)];d=min(l*q+.08,b_-t+.1);add(mus,t,organ(m,d),.34*g);add(mus,t,organ(m-(4 if m in(69,65) else 3),d),.16*g)
        while a+k*4*q<t+l*q and a+k*4*q<b_: add(mus,a+k*4*q,organ(OB[k%10],min(4*q,b_-a-k*4*q+.1)),.36*g);k+=1
        t+=l*q;i+=1
PZ=[50,0,57,0,53,0,57,56,55,0,52,0,49,0,45,0,50,0,57,0,62,0,60,58,57,0,61,0,62,0,0,0]
def sneak(a,b_,q=.17,g=1):
    for i,t in enumerate(np.arange(a,b_,q)):
        if PZ[i%32]: add(mus,t,pl(PZ[i%32]+12,.4),.8*g);add(mus,t,pl(PZ[i%32],.4),.7*g)
        if i%4==2: add(mus,t,click(),.08*g)
def fly_(d):
    t=tt(d);return np.sign(np.sin(2*np.pi*np.cumsum(215+40*np.sin(t*7)+25*np.sin(t*17))/sr))*.07*(.55+.45*np.sin(t*5))*np.sin(np.pi*t/d)**.5
def slam():
    t=tt(1.2);return sum(np.sin(2*np.pi*q*t)*np.exp(-t*k) for q,k in((143,6),(391,8),(622,9),(1130,14)))*.35+noise(1.2,2500)*np.exp(-t*20)
def grind(d):
    t=tt(d);return noise(d,500)*(.6+.4*np.sign(np.sin(2*np.pi*17*t+3*np.sin(t*5))))*np.sin(np.pi*t/d)**.5*.9
S0=S
score([(S0["rome"],S0["but"]),(W("grave","they",1)-.1,S0["quiet"]),(S0["yell"],W("guilty","the",1)-.1),(S0["wash"],S0["jail"]),(S0["rest"],T["dur"])],[(W("hook","but"),W("hook","dead")-.1),(W("quiet","silent")+.4,W("quiet","why"))])
church(S0["rome"]+.05,W("rome","he")-.15);church(W("grave","and")-.05,S0["quiet"]-.3);church(S0["yell"],W("yell","why")-.1);sneak(W("yell","and")-.1,W("guilty","guess"));church(S0["rest"],W("rest","and",1)-.15,.33,.8);sneak(W("rest","and",1),S0["end"]-.2,.15);sneak(S0["end"],W("end","just")-.1,.18,.8);sneak(W("end","class")+1.1,T["dur"]-.4,.13,.9)
for t in np.arange(S0["wash"]+.2,S0["mob"]-.3,.3): add(mus,t,mbox([74,78,81,86,81,78,76,79][int(round((t-S0["wash"])/.3))%8]),.2)
for i,t in enumerate(np.arange(S0["mob"],S0["jail"]-.2,.21)): add(mus,t,drum(),.5 if i%4==0 else .25);i%4==0 and add(mus,t,boom_(.5),.5)
g_=W("guilty","guilty");r_=W("guilty","then")
e=[(W("hook","dead")-.05,sting(1.2),1),(.1,bell(45,2.6),.8),(W("hook","problem")+.5,riser(.7),.5),(W("hook","months")+.4,fly_(.7),1.3),(S0["rome"]+.1,bell(62,2),.6),(S0["rome"]+1,bell(57,2),.6),(W("rome","old")-.2,popx(),.8),(W("rome","he")-.12,whoosh(),.6),(W("rome","court")+.35,thud(),.9),
(W("but","dead")+.35,honk(),.6),(W("but","him")+.3,boom_(1.1),1),(W("grave","open")-.05,grind(1.5),1.2),(W("grave","tomb")+.35,wind(1.2),.7),(W("grave","they",1)-.15,whoosh(),.6),(W("grave","best"),popx(),.8),(W("grave","robes")+.2,popx(),.7),(W("grave","throne")+.35,thud(),1.2),
(W("quiet","silent")+.35,fly_(.9),1.6),(W("quiet","smiling")+.45,sting(.8),.7),(W("yell","why")-.12,whoosh(),.7),(W("yell","answer")-.1,thud(),1),(W("yell","me")+.35,fly_(1),2),(W("yell","nothing")+.45,creak(),.7),
(W("deacon","sorry")+.35,slide(600,250,.4),.7),(W("deacon","um")-.2,popx(),.6),(W("guilty","guess")+.6,riser(max(.6,g_-W("guilty","guess")-.6)),.8),(g_,boom_(1.3),1.2),(g_+.1,thud(),1.2),(W("guilty","cut")-.05,snip(),1),(W("guilty","three"),snip(),1),(W("guilty","fingers"),snip(),1),
(r_+.1,whoosh(),1),(r_+.2,slide(1100,300,1.1),.6),(r_+1.42,splash(1.2),1.6),(S0["wash"]+.4,splash(.8),.8),(W("wash","body")+.7,crunch(),.7),(W("mob","angry")-.5,cheer(1.4),.8),(W("mob","sleep")+.3,cheer(.7),.8),
(S0["jail"]+1.0,grind(.35),.7),(S0["jail"]+1.32,slam(),1.2),(W("jail","alive")+.35,bell(45,2.4),.9),(W("rest","give")-.1,grind(1.6),.8),(W("rest","proper")+.8,thud(),1),(W("rest","make"),popx(),.9),(W("rest","dead")+.4,cheer(1.1),.8),
(W("end","just"),creak(),.8),(W("end","stephen")+.1,creak(),.7),(W("end","class")+.7,grind(.4),1),(W("end","class")+1.05,honk(),.5)]+[(W("end","class")+1.15+q*.11,tock(),1) for q in range(9)]+[(S0["mob"]-.2,wind(3),.3),(S0["jail"],wind(S0["rest"]-S0["jail"]),.5)]
for a,x,g in e: add(fx,a,x,g)
env=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.minimum(1,env/.08)
rms=lambda x:np.sqrt(np.mean(x[abs(x)>.004]**2))
M=mus*duck;M*=rms(v)*10**(-20/20)/rms(M);x=v+M+fx*.33*(1-.86*np.minimum(1,env/.035));x=np.tanh(x*1.05)*.92
x[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr));sf.write("mix.wav",x,sr);print("sfx",len(e),"per10s",len(e)/T["dur"]*10,"dur",len(x)/sr)
