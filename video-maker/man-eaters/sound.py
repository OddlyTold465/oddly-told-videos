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




# ---- original marimba and hand-drum groove in A minor pentatonic, a slow stalking version, lions, owl, train
def mar(m,d=.5):
    t=tt(d);return (np.sin(2*np.pi*f(m)*t)*np.exp(-t*7)+.35*np.sin(2*np.pi*f(m)*4*t)*np.exp(-t*22)+.1*np.sin(2*np.pi*f(m)*10*t)*np.exp(-t*50))*np.minimum(1,t*700)*.6
def conga(k=1.):
    t=tt(.22);return np.sin(2*np.pi*(190*k*t+2.2*(1-np.exp(-t*45))))*np.exp(-t*17)*.75+noise(.22,2500)*np.exp(-t*90)*.3
MR=[[69,0,72,74,0,76,74,72],[69,0,67,69,0,64,67,0],[69,0,72,74,0,76,79,76],[81,0,79,76,74,0,72,0],[74,0,76,79,0,76,74,72],[69,67,69,72,0,69,67,64]];MB=[45,40,45,48,43,45]
def groove(a,b_,q=.135,g=1):
    for i,t in enumerate(np.arange(a,b_,q)):
        br=(i//8)%6;m=MR[br][i%8]
        if m: add(mus,t,mar(m),.62*g);add(mus,t,mar(m-12),.25*g)
        if i%8 in(0,3,6): add(mus,t,pl(MB[br],.45),.85*g)
        k=[1,0,1.5,0,.75,1.5,0,1.5][i%8]
        if k: add(mus,t,conga(k),.5*g)
def prowl(a,b_,q=.25,g=1):
    N=[45,0,0,52,0,0,51,0,50,0,0,48,0,0,47,0]
    for i,t in enumerate(np.arange(a,b_,q)):
        if N[i%16]: add(mus,t,mar(N[i%16]+12,.9),.7*g);add(mus,t,pl(N[i%16],.6),.7*g)
        if i%4==0: add(mus,t,conga(.55),.6*g)
        if i%4==3: add(mus,t,conga(.7),.3*g)
def flap(): return noise(.16,700)*np.sin(np.pi*tt(.16)/.16)**2*1.4
def roar(d=1.2):
    t=tt(d);e_=np.minimum(1,t*9)*np.minimum(1,(d-t)*2.6);ph=np.cumsum(92+46*np.sin(np.pi*t/d)+7*np.sin(t*60))/sr
    return np.tanh((np.sign(np.sin(2*np.pi*ph))*.5+np.sin(4*np.pi*ph)*.5+noise(d,900)*.9)*(.75+.25*np.sin(t*145))*2)*e_*.5
def growl(d=.9):
    t=tt(d);ph=np.cumsum(62+10*np.sin(t*7))/sr;return np.tanh((np.sign(np.sin(2*np.pi*ph))*.6+noise(d,500)*.8)*(.55+.45*np.sin(2*np.pi*24*t))*2)*np.sin(np.pi*t/d)*.38
def hoot():
    t=tt(.3);return np.sin(2*np.pi*(400*t-60*t*t))*np.sin(np.pi*t/.3)*.5+np.sin(2*np.pi*800*t)*np.sin(np.pi*t/.3)*.07
def shot():
    t=tt(.5);return np.tanh(noise(.5,300)*np.exp(-t*13)*3+np.sin(2*np.pi*70*t)*np.exp(-t*14)*2)
def clang(): 
    t=tt(1.);return sum(np.sin(2*np.pi*q*t)*np.exp(-t*(5+i*2)) for i,q in enumerate([410,1093,1730,2610]))*.3+noise(1.,1500)*np.exp(-t*40)
def cricket(d):
    t=tt(d);return np.sin(2*np.pi*4300*t)*np.maximum(0,np.sin(2*np.pi*16*t))*(np.sin(2*np.pi*.9*t)>.1)*.06
def toot(d=.9):
    t=tt(d);return sum(np.sin(2*np.pi*q*t+.2*np.sin(40*t)) for q in(587,740,880))*np.sin(np.pi*t/d)**.4*.17+noise(d,4000)*.06*np.sin(np.pi*t/d)
T0=W("hook","then");St=W("hook","steals");H_=W("hook","hey");An=W("where","and");Dv=W("devils","theyre");Li=W("walls","lions");So=W("walls","so",1);Wk=W("trap","works");We=W("trap","we");Bt=W("trap","but");Sh=W("trap","shoot");Oh=W("trap","oh");Go=W("leave","go");Hi=W("night","hits");F1=W("win","gets");A3=W("win","and");F2=W("win","gets",1);J=W("end","class");Z=J+.95
score([(H_-.1,W("hook","and")-.1),(S["where"],An-.1),(S["walls"],Li-.2),(So-.1,S["trap"]),(We-.1,S["night"]-.2),(Hi-.1,S["win"]),(A3,T["dur"])],[(T0-.1,St),(Dv-1.2,Dv),(W("night","but"),W("night","then")-.1),(F1-1.1,F1-.05)])
prowl(.9,T0-.2);groove(H_-.1,W("hook","and")-.2,.11,1);groove(S["where"],An-.15,.13);prowl(An,Dv-.15);groove(S["walls"],Li-.15,.12);groove(So-.1,S["trap"]-.3,.12);prowl(S["trap"],Wk-.5,.2);groove(We-.15,Bt-.2,.1,1.05);groove(Bt,Oh-.5,.1);groove(S["leave"],S["night"]-.5,.1,1.1);prowl(S["night"]+.2,Hi-.6,.27);groove(A3-.05,S["number"]-.25,.115,1.05);groove(S["number"],S["why"]-.25,.15,.8);prowl(S["why"],W("why","well")-.1,.2);groove(W("why","well"),S["end"]-.25,.14,.85);groove(S["end"],W("end","just")-.15,.135,.9);groove(J,Z-.1,.11,1)
e=[(0,cricket(S["where"]),1),(An,cricket(Li-An),1),(So,cricket(S["trap"]-So),.9),(S["night"],cricket(A3-S["night"]),1),(.2,snore(),.9),(1.6,snore(),.8),(T0-.05,growl(1),1.3),(St+.05,whoosh(),.9),(St+.3,slide(700,300,.5),.5),(H_-.2,popx(),.6),(W("hook","and")+.2,growl(.9),1),(S["where"]+.3,bell(88,.5),.5),(S["where"]+.75,bell(88,.5),.5),(S["where"]+1.2,bell(88,.5),.5),(W("where","building"),bell(88,.5),.45),(W("where","building")+.45,bell(88,.5),.45),(An+.2,growl(1.1),1.1),(W("where","dinner")+.3,growl(.9),1.1),
(W("devils","manes"),growl(.7),.7),(Dv-.15,roar(1.3),1.3),(Dv-.1,sting(1),.8),(Li-.15,crunch(),1.2),(Li+.02,crunch(),1.2),(Li+.2,roar(1),1.2),(So-.1,popx(),.7),(W("walls","trees")+.2,bell(81,.7),.5),
(Wk-.18,clang(),1.7),(Wk+.15,roar(.9),1),(We-.1,cheer(.7),.5),(W("trap","scared"),boom_(.6),.6),(Oh-.35,slide(700,200,.5),.7),(Sh+.55,clang(),1),
(S["leave"],toot(),.9),(Go-.3,toot(.6),.9),(W("leave","jump"),whoosh(),.6),(W("leave","jump")+.3,thud(),.7),(W("night","waiting")+.3,growl(.8),.8),(W("night","hunting")-.1,sting(1.2),.8),(W("night","round"),growl(1),1.1),(W("night","for"),growl(1),1),(W("night","then")-.1,riser(max(.5,Hi-W("night","then"))),.9),(Hi+.02,thud(),1.8),(Hi+.05,flap(),1),(Hi+.2,flap(),1),
(W("owl","owl")+.3,hoot(),1),(W("owl","owl")+.62,hoot(),1),(F1,shot(),2),(F1+.5,roar(.8),.7),(F2,shot(),2),(W("win","hooray")-.05,cheer(1.8),.9),(W("number","135")-.05,thud(),1),(W("number","35")-.05,bell(84,.8),.7),(W("why","one")-.05,honk(),.5),(W("why","bad")+.1,growl(.8),.9),(W("why","catch")+.3,munch(),.6),
(W("end","snack")+.1,munch(),1.2),(W("end","snack")+.3,munch(),1.1),(W("end","just")-.1,boom_(1),.8),(Z-.02,click(),1.6),(Z+.15,growl(1.1),1.6),(Z+.95,sting(.9),1)]
e+=[(Sh-.1+q,shot(),1.1) for q in(.0,.2,.38,.6,.78)]+[(q,noise(.14,2200)*np.sin(np.pi*tt(.14)/.14),.35) for q in np.arange(S["leave"]+.2,S["night"]-.3,.3)]+[(W("night","round")+k*.33,drum(),.28) for k in range(6)]
for a,x,g in e: add(fx,a,x,g)
env=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.minimum(1,env/.08)
rms=lambda x:np.sqrt(np.mean(x[abs(x)>.004]**2))
M=mus*duck;M*=rms(v)*10**(-20/20)/rms(M);x=v+M+fx*.33*(1-.86*np.minimum(1,env/.035));x=np.tanh(x*1.05)*.92
x[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr));sf.write("mix.wav",x,sr);print("sfx",len(e),"per10s",len(e)/T["dur"]*10,"dur",len(x)/sr)
