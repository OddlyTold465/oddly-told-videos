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
# ---- score: original Paris street waltz, A minor, accordion lead
def acc(m,d):
    t=tt(d);w=sum(np.sin(2*np.pi*f(m)*h*(1+z)*t)/h for h in range(1,7) for z in(0,.006));return w*.22*np.minimum(1,t*30)*np.minimum(1,(d-t)*14)
def tick(): return noise(.03,9000)*np.exp(-tt(.03)*120)
def train(d): 
    z=np.zeros(int(d*sr))
    for q,n in enumerate(np.arange(0,d-.2,.15)): x=noise(.13,1800)*np.exp(-tt(.13)*22)*(1 if q%4==0 else .55);a=int(n*sr);z[a:a+len(x)]+=x
    return z
def toot():
    t=tt(.7);return sum(np.sign(np.sin(2*np.pi*h*t)) for h in(466,587,698))*.1*np.minimum(1,t*20)*np.minimum(1,(.7-t)*8)
def whistle():
    t=tt(.55);return np.sin(2*np.pi*(2300*t+3*np.sin(2*np.pi*34*t)))*np.minimum(1,t*50)*np.minimum(1,(.55-t)*20)*.5
b=60/168
ch=[(45,[57,60,64]),(45,[57,60,64]),(50,[57,62,65]),(45,[57,60,64]),(40,[56,59,62]),(40,[56,59,62]),(45,[57,60,64]),(40,[56,59,62]),(43,[59,62,65]),(48,[60,64,67]),(50,[57,62,65]),(45,[57,60,64]),(47,[57,62,65]),(40,[56,59,62]),(45,[57,60,64]),(45,[57,60,64])]
mel=[[76,0,75],[76,81,0],[77,76,74],[76,0,72],[71,0,74],[80,0,77],[76,72,69],[71,0,0],[79,0,77],[76,0,79],[81,79,77],[76,0,81],[83,81,77],[80,76,74],[72,71,69],[69,0,0]]
mute=[(W("hook","one")-.1,W("hook","own")+.4),(W("idea","a",1)-.1 if 0 else W("idea","terrible")-.3,W("idea","beautiful")-.1),(W("bribe","quietly")-.1,W("relax","nope")),(W("papers","guess")-.1,S["shame"]),(S["wait"]-.05,S["again"]),(S["tower"]-.1,W("end","sale"))]
t=0.;i=0;stop=T["dur"]-1.0
while t<stop:
    if not any(p<=t<c for p,c in mute):
        r_,c=ch[(i//3)%16];lo=-5 if S["capone"]<=t<S["tower"] else 0
        if i%3==0: add(mus,t,pl(r_+lo,.6),.75)
        else:
            for m in c: add(mus,t,pl(m+lo,.2),.22)
        n_=mel[(i//3)%16][i%3]
        if n_: add(mus,t,acc(n_+lo,b*(1.9 if mel[(i//3)%16][(i+1)%3]==0 and i%3<2 else .92)),.22)
    i+=1;t+=b
for q,m in enumerate([69,72,76,81]): add(mus,W("end","sale")+.35+q*.1,acc(m,.7),.3)
e=[(.02,whoosh(),.6),(W("hook","sold")+.2,thud(),1.0),(W("hook","tower")+.4,cash(),.7),(W("hook","one"),popx(),.6),(W("hook","one")+.1,slide(700,300,.4),.5),
(W("paris","costs")-.1,whoosh(),.6),(W("paris","fortune")+.3,cash(),.8),(W("paris","supposed")-.2,whoosh(),.8),(W("paris","twenty")+.5,slide(600,250,.5),.5),
(W("idea","idea"),bell(88),.7),(W("idea","idea"),popx(),.6),(W("idea","terrible")-.1,boom(),.6),(W("idea","beautiful"),bell(84),.5),(W("idea","beautiful")+.12,bell(91),.4),
(W("invite","invites")-.15,whoosh(),.8),(W("invite","fancy"),bell(84),.4),(W("invite","fancy")+.12,bell(88),.4),
(W("pitch","top"),drum(),.6),(W("pitch","we")-.12,whoosh(),.8),(W("pitch","tearing")+.05,creak(),1),(W("pitch","tearing")+.52,boom(),1),
(W("scrap","best"),cheer(1.6),.9),(W("scrap","scrap")-.35,popx(),.8),(W("scrap","scrap")+.4,cash(),.8),
(W("mark","really"),slide(300,700,.3),.5),(W("mark","but")-.1,whoosh(),.6),(W("mark","nervous"),slide(900,600,.5),.4),
(W("bribe","leans"),creak(),.7),(W("bribe","bribe")-.1,popx(),1),(W("bribe","bribe")+.35,bell(57),.5),
(W("relax","nope"),popx(),.8),(W("relax","nope")+.05,bell(84),.5),(W("relax","definitely")-.18,whoosh(),.6),(W("relax","government")+.05,thud(),1.3),(W("relax","government")+.4,bell(88),.4),
(S["pay"]+.12,whoosh(),.6),(W("pay","grabs")+.3,thud(),.6),(W("pay","cash")+.35,cash(),.7),(W("pay","runs")-.1,toot(),.8),(W("pay","runs"),train(1.9),1),
(W("papers","checks"),noise(.2,5000),.6),(W("papers","waiting"),slide(500,800,.5),.3),(W("papers","guess")-.05,popx(),.4),(S["nothing"]-.3,whoosh(),.4),(W("nothing","nothing")+.7,bell(48,1.0),.6),
(W("shame","embarrassed")-.1,slide(300,1200,.5),.5),(W("shame","never")-.2,whoosh(),.5),(W("shame","police")+.3,popx(),.6),
(S["wait"]+.02,slide(700,300,.3),.6),(W("wait","scam")+.1,bell(88),.8),(W("wait","scam")+.1,popx(),.6),
(S["again"],toot(),.6),(S["again"]+.1,train(max(.6,W("again","sells")-S["again"]-.4)),.9),(W("again","sells")+.02,thud(),1),(W("again","again")+.15,boom(),1),(W("again","sold")+.4,cash(),.9),(W("again","sold")+.4,cheer(.8),.8),
(W("cops","calls"),whistle(),.6),(W("cops","victor")-.15,whoosh(),.9),(W("cops","run")+.4,whistle(),.6),
(S["capone"]+.02,boom(),.5),(W("capone","fifty")-.25,thud(),1.1),(W("capone","dollars")+.2,cash(),.7),(W("capone","al")-.1,boom(),.8),(W("capone","scariest"),bell(45,1.2),.6),
(W("back","gives"),whoosh(),.8),(W("back","gives")+.45,thud(),.8),(W("back","impressed"),slide(300,900,.5),.4),(W("back","five")-.1,whoosh(),.7),(W("back","thousand")+.45,cash(),.9),
(W("caught","printing")-.1,whoosh(),.5),(W("caught","hands")+.4,whistle(),.5),(W("caught","lands")-.05,splash(1.6),.8),(W("caught","alcatraz")+.62,boom(),1),(W("caught","alcatraz")+.68,bell(50),.7),
(S["tower"],whoosh(),.6),(W("end","not")+.08,thud(),1.4),(W("end","sale")+.35,cheer(1.0),.9),(W("end","class"),bell(93,1.2),.8),(W("end","class")+.18,bell(93,1.2),.8),(W("end","class")+.36,bell(93,1.2),.7)]
for q in np.arange(0,W("caught","hands")-S["caught"]-.4,.45): e.append((S["caught"]+q+.1,thud(),.5));e.append((S["caught"]+q+.3,creak(),.25))
for q in np.arange(W("papers","checks")-S["papers"],W("papers","guess")-S["papers"],.52): e.append((S["papers"]+q,noise(.12,5000)*np.exp(-tt(.12)*20),.5))
for q in np.arange(0,.9,.12): e.append((W("scrap","best")+q,popx(),.25))
for a,d in((S["idea"],1.1),(W("invite","six"),1.4),(W("shame","never"),1.3)): e+=steps(a,d)
e+=steps(W("cops","victor"),1.4,.4,.13)
for a,x,g in e: add(fx,a,x,g)
env=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.minimum(1,env/.08)
rms=lambda x:np.sqrt(np.mean(x[abs(x)>.004]**2))
M=mus*duck;M*=rms(v)*10**(-20/20)/rms(M);x=v+M+fx*.33*(1-.86*np.minimum(1,env/.035));x=np.tanh(x*1.05)*.92
x[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr));sf.write("mix.wav",x,sr);print("sfx",len(e),"per10s",len(e)/T["dur"]*10,"dur",len(x)/sr)
