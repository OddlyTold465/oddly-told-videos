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
# ---- score: same playful pulse, mood follows story
b=60/118;end=S["end"]
A1=[(50,[62,65,69]),(45,[61,64,69]),(50,[62,65,69]),(43,[62,67,70]),(46,[62,65,70]),(45,[61,64,67])]
A2=[(50,[62,66,69]),(55,[62,67,71]),(57,[61,64,69]),(50,[62,66,69])]
mute=[(W("bang","shoot"),S["pay"]),(W("stand","nobody"),S["order"]),(W("nope","no")-.35,W("nope","no")+.45),(S["wait"],S["years"])]
t=.0;i=0
while t<end-.1:
    if not any(a<=t<c for a,c in mute):
        ch=A2 if t>S["party"] else A1;r,c=ch[(i//4)%len(ch)]
        tense=S["ships"]<t<S["order"]
        add(mus,t,pl(r if i%2==0 else r+7,.45),.6)
        for m in c: add(mus,t+b/2,pl(m),.22)
        if i%4 in(1,3): add(mus,t+b*.75,pl(c[i//2%3]+12),.2)
        if tense or S["threat"]<t<S["ships"]:
            for q in(0,.5,.75): add(mus,t+q*b,drum(),.35)
        if i%16==0: add(mus,t,bell(c[0]+24),.12)
    i+=1;t+=b
for j,m in enumerate([74,69,65,62,57]): add(mus,end+.05+j*.5,pl(m,1.2),.45)
P=S["pig"]
for j,m in enumerate([62,66,69,74,78]): add(mus,P+.05+j*.05,pl(m,1.3),.4)
# ---- foley locked to what is on screen
e=[(0,boom(),1),(.15,oink(),.5),(W("hook","five")-.3,whoosh(),1.1),(W("hook","five")+.2,splash(),.6),
(S["map"]+.6,whoosh(),.8),(W("map","america"),popx(),.4),(W("map","border")-.1,whoosh(),.7),(W("map","border"),noise(1.4,5000)*.25,.5),
(W("two","two"),slide(300,900),.6),(W("two","island")-.1,thud(),1),(W("two","island"),bell(86),.3),(W("two","small"),popx(),.4),
(S["movein"]+.32,thud(),1.1),(S["movein"]+.7,thud(),1.1),(S["wake"]+.1,creak(),.8),(W("wake","looks"),whoosh(),.7),(W("wake","giant")-.3,whoosh(),.9),(W("wake","pig"),oink(),.55),
(S["again"]+.05,bell(55),.4),(W("bang","shoot")+.12,boom(),1.2),(W("bang","shoot")+.35,slide(400,1500,.7),.35),
(W("pay","ten"),cash(),.45),(W("pay","hundred")-.1,cash(),.8),(S["arg1"],popx(),.4),(S["arg2"],popx(),.4),(W("threat","british"),thud(),.8),(W("threat","so")-.1,whoosh(),1),
(W("ships","warship")-.35,splash(),.7),(W("ships","another")-.2,splash(),.8),(W("ships","five")+.32,splash(1.2),.6),(W("ships","five")+.32,thud(),.7),
(W("stand","two")-.1,whoosh(),.9),(W("stand","cannons")-.1,creak(),.8),(W("stand","everybody"),whoosh(),.8),(W("stand","nobody"),slide(250,700,1.0),.3),(W("stand","sneezes")+.3,popx(),.6),
(W("order","land")-.1,thud(),.8),(W("nope","no")-.02,noise(.3,9000)*(rng.random(int(.3*sr))>.5),.6),(W("nope","no"),thud(),1),(W("why","great")-.2,whoosh(),.8),(W("why","pig")-.4,whoosh(),.7),(W("why","pig"),oink(),.5),
(S["wait"]+.4,slide(700,300,.25),.6),(W("years","staring"),whoosh(),.7),(W("years","twelve"),bell(81),.35),(W("party","playing")-.2,whoosh(),.9),(W("party","sports"),bell(86),.4),(W("party","sports")+.25,popx(),.4),
(S["kaiser"]+.05,bell(62),.5),(S["kaiser"]+.05,bell(69),.4),(W("kaiser","pick")-.1,whoosh(),.7),(W("kaiser","america")-.05,cash(),.7),(W("kaiser","america"),bell(74),.5),(W("kaiser","america"),bell(78),.4),
(S["end"]+.55,whoosh(),.6),(W("end","exactly"),whoosh(),.5),(P,popx(),.7),(P+.02,bell(86),.5),(P+.05,boom(),.45),(P+.25,boom(),.35),(P+.55,oink(),.6)]
for q in np.arange(0,1.5,.3): e.append((W("threat","so")+q,drum(),.7))
for w in("wake","again"):
    for q in np.arange(0,1.6 if w=="wake" else .7,.2): e.append(((W("wake","eating")-.2 if w=="wake" else S["again"])+q,munch(),.55))
for q in range(16): e.append((W("years","staring")+.3+q*.13,popx(),.16))
for q in np.arange(0,2,.4): e.append((W("party","playing")+q,creak(),.35))
for a,x,g in e: add(fx,a,x,g)
sea=noise(len(v)/sr,700)[:n];sea=np.pad(sea,(0,n-len(sea)))*(.5+.5*np.sin(np.arange(n)/sr*1.7))
g=np.zeros(n)
for k in("hook","ships","order","nope","why","end","pig"):
    q=[s for s in T["shots"] if s[0]==k][0];g[int(q[1]*sr):int(q[2]*sr)]=1
g=np.convolve(g,np.ones(9600)/9600,'same')
env=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.minimum(1,env/.08)
rms=lambda x:np.sqrt(np.mean(x[abs(x)>.004]**2))
M=mus*duck;M*=rms(v)*10**(-17/20)/rms(M);x=v+M+fx*.33+sea*g*.025;x=np.tanh(x*1.05)*.92
x[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr));sf.write("mix.wav",x,sr);print("sfx",len(e),"per10s",len(e)/T["dur"]*10,"dur",len(x)/sr)
