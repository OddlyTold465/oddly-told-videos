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
b=60/118
ch=[(46,[62,65,70]),(46,[62,65,70]),(41,[60,63,69]),(46,[62,65,70]),(43,[62,67,70]),(48,[60,64,70]),(41,[60,65,69]),(46,[62,65,70])]
mel=[[82,0,77,79],[82,82,86,0],[84,81,77,79],[82,0,0,77],[79,82,86,84],[82,79,76,0],[77,79,81,84],[82,0,82,0]]
mute=[(W("hook","or")-.2,W("hook","or")),(W("sit","sit")-.2,S["farm"]),(W("emus","and")-.1,S["beg"]),(W("try","wait")-.1,W("try","fire")),(W("jam","jammed"),W("jam","leave")),(W("count","guess"),S["quote"]),(S["wait"]-.05,S["again"]+.2),(W("again","and",2)-.1 if len([x for x in T["words"] if x[3]=="again" and x[0].lower().startswith("and")])>2 else W("again","and")-.1,S["medal"]),(W("end","zero")-.1,W("end","class"))]
t=0.;i=0;stop=T["dur"]-1.0
while t<stop:
    if not any(p<=t<c for p,c in mute):
        r_,c=ch[(i//4)%8];lo=-2 if S["beg"]<=t<S["guns"] or S["leave"]<=t<S["wait"] else 0
        if i%2==0: add(mus,t,tuba((r_ if i%4==0 else r_-5)+lo,.5),.62)
        else:
            for m in c: add(mus,t,brass(m+lo,.13),.3)
        n_=mel[(i//4)%8][i%4]
        if n_: add(mus,t,whis(n_+lo,b*.46),.2)
        for h in (0,.5) if i%4!=3 else (0,.25,.5,.75): add(mus,t+h*b/2*1.0,noise(.07,5200)*np.exp(-tt(.07)*48),.2 if h else .32)
    i+=1;t+=b/2*1.25
for q,m in enumerate([70,74,77,82]): add(mus,W("end","dismissed")+.25+q*.09,brass(m,.7),.4)
e=[(.02,whoosh(),.5),(W("hook","army")-.1,whoosh(),.7),(W("hook","machine")+.6,click(),1),(W("hook","or")-.05,whoosh(),.8),(W("hook","birds")+.35,squawk(),1.1),(W("hook","giant"),emuboom(),.6),
(W("sit","sit")-.1,squawk(),1),(W("sit","sit")+.25,popx(),.8),(W("sit","hat")+.4,slide(700,250,.45),.6),
(S["farm"]+.1,bell(77),.3),(W("farm","farmers")-.15,whoosh(),.6),(W("farm","wheat")+.4,bell(84),.5),
(W("emus","twenty")-.2,boom(),.8),(W("emus","emus")-.1,whoosh(),.7),(W("emus","show"),squawk(),.8),(W("emus","wheat")+.35,squawk(),.7),(W("emus","hungry")+.35,emuboom(),1),
(W("beg","beg"),slide(520,300,.6),.45),(W("beg","guess")-.1,whoosh(),.7),
(W("guns","march")+.35,whistle(),.4),(W("guns","two")+.1,thud(),.8),(W("guns","machine")+.1,thud(),.8),(W("guns","ten")+.05,boom(),.8),(W("guns","bullets")+.4,cash(),.6),
(W("try","spots")-.1,whoosh(),.6),(W("try","emus")+.3,emuboom(),.9),(W("try","wait")+.35,tick(),1.2),(W("try","wait")+.6,tick(),1.2),(W("try","wait",1)+.35,tick(),1.4),(W("try","wait",1)+.6,tick(),1.4),(W("try","fire")+.5,gunfire(S["jam"]-W("try","fire")-.4),1.1),(W("try","fire")+.65,squawk(),.7),
(W("jam","jammed")+.3,click(),1.3),(W("jam","jammed")+.45,click(),1.2),(W("jam","leave")+.35,emuboom(),.9),
(S["truck"]+.02,engine(W("truck","emus")-S["truck"]),.45),(W("truck","faster")-.15,whoosh(),.9),(W("truck","truck",1)+.35,squawk(),1.1),(W("truck","truck",1)+.4,honk(),.7),
(W("count","2")-.05,popx(),.7),(W("count","bullets")+.35,cash(),.6),(W("count","guess")-.1,whoosh(),.6),(W("count","fifty")+.32,popx(),.8),(W("count","fifty")+.5,slide(500,160,.7),.7),(W("count","fifty")+.8,squawk(),.7),
(W("quote","can"),slide(1500,500,.2),.35),(W("quote","machine")+.1,slide(1700,600,.2),.35),(W("quote","with")-.1,engine(2.2),.5),(W("quote","tanks")+.35,boom(),1.4),
(S["leave"]+.05,engine(1.6),.4),(S["wait"]-.35,squawk(),.6),(S["wait"]+.02,slide(700,300,.3),.6),(W("wait","won")+.45,popx(),.6),(W("wait","obviously")+.6,bell(86),.7),
(W("again","round"),bell(74),.6),(W("again","two")+.2,bell(74),.6),(W("again","this")-.1,gunfire(.8),.6),(W("again","takes"),gunfire(.8),.5),(W("again","ten")-.03,popx(),.7),(W("again","bird")+.3,squawk(),.8),(W("again","still")-.05,whoosh(),.7),(W("again","here")+.3,emuboom(),1.1),
(W("medal","and")-.12,whoosh(),.6),(W("medal","and")-.02,popx(),.4),(W("medal","emus")+.3,cheer(1.0),1.1),(W("medal","emus")+.35,squawk(),.8),
(W("end","one")+.1,thud(),1),(W("end","one")+.2,bell(88),.6),(W("end","zero")+.1,thud(),1),(W("end","zero")+.35,slide(400,150,.5),.5),(W("end","class"),bell(93,1.2),.7),(W("end","class")+.18,bell(93,1.2),.7),(W("end","dismissed")+.4,cheer(.9),.9)]
for a,d in((S["guns"],1.1),(S["again"],1.2)): e+=steps(a,d)
e+=steps(W("emus","twenty"),1.8,.4,.11)+steps(W("truck","faster"),1.3,.35,.1)
for a,x,g in e: add(fx,a,x,g)
env=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.minimum(1,env/.08)
rms=lambda x:np.sqrt(np.mean(x[abs(x)>.004]**2))
M=mus*duck;M*=rms(v)*10**(-20/20)/rms(M);x=v+M+fx*.33*(1-.86*np.minimum(1,env/.035));x=np.tanh(x*1.05)*.92
x[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr));sf.write("mix.wav",x,sr);print("sfx",len(e),"per10s",len(e)/T["dur"]*10,"dur",len(x)/sr)
