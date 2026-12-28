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
b=60/126;end=S["wait"]
ch=[(48,[64,67,72]),(48,[64,67,72]),(45,[61,64,67]),(45,[61,64,67]),(50,[62,66,69]),(43,[62,65,71]),(48,[64,67,72]),(43,[62,65,71])]
mel=[[76,0,79,76,0,79,76,72],[72,74,76,0,79,0,76,0],[73,0,76,73,0,76,79,76],[81,0,79,76,0,73,0,0],[74,0,78,74,0,78,81,78],[83,0,81,79,0,77,74,71],[72,0,76,72,0,76,79,84],[83,79,77,74,0,71,74,0]]
mute=[(W("cut","shorts")-.05,W("cut","good")-.1),(W("nap","during")-.1,S["dogs"]),(S["bust"],S["tom"]),(W("poison","which")-.05,S["why"]),(S["wait"],S["fourth"])]
t=0.;i=0
stop=S["end"]
while t<stop-.1:
    if not any(a<=t<c for a,c in mute):
        bar=i//4;r_,c=ch[bar%8];lo=-3 if S["tom"]<t<S["carry"] else 0
        if i%2==0: add(mus,t,pl((r_ if i%4==0 else r_-5)+lo,.45),.6)
        else:
            for m in c: add(mus,t,pl(m+lo,.25),.2)
        for h in(0,1):
            n_=mel[bar%8][(i%4)*2+h]
            if n_: add(mus,t+h*b/2*.95,pl(n_+lo,.4),.27)
        if S["dogs"]<t<S["fred"] or S["finish"]<t<S["bust"]:
            for q in(0,.5): add(mus,t+q*b,drum(),.3)
    i+=1;t+=b/2*1.7
P=S["end"]
for q,m in enumerate([72,76,79,84]): add(mus,P+.05+q*.09,pl(m,.5),.2)
for q,m in enumerate([79,76,72,60]): add(mus,W("end","nap")+.55+q*.16,pl(m,1.0),.4)
e=[(0,putt(2.8),1.2),(.05,whoosh(),.8),(W("hook","in")-.2,whoosh(),1),(W("hook","car")+.42,honk(),.9),
(S["year"]+.1,bell(72),.4),(W("year","thirty")-.15,whoosh(),.8),(W("year","ninety"),slide(300,1200,.5),.5),(W("year","dust")-.1,boom(),.7),
(S["water"],whoosh(),.6),(S["water"]+.3,creak(),.6),(S["water"]+.9,creak(),.6),(W("water","one"),popx(),.7),(W("water","one")+.35,bell(91,.4),.5),
(W("felix","mailman")-.1,whoosh(),.8),(W("felix","mailman"),popx(),.5),(S["dice"]+.35,thud(),.5),(S["dice"]+.55,thud(),.6),(S["dice"]+.72,thud(),.5),(W("dice","all"),cash(),.8),(W("dice","all")+.35,slide(700,200,.5),.5),(W("dice","shows")-.1,whoosh(),.8),(W("dice","regular"),bell(76),.3),
(W("cut","shorts"),noise(.35,9000)*(rng.random(int(.35*sr))>.5),.7),(W("cut","shorts")+.1,popx(),.5),(W("cut","good"),bell(84),.45),
(W("apple","eats")-.1,popx(),.4),(W("apple","rotten"),slide(500,180,.5),.6),(W("apple","awful")-.05,slide(220,120,.6),.8),
(S["nap"]+.55,thud(),1),(W("nap","nap"),snore(),.9),(W("nap","during")+.45,snore(),.7),(W("nap","during")-.2,whoosh(),.7),
(W("dogs","angry")-.15,whoosh(),.8),(W("dogs","off"),slide(900,250,.7),.4),(W("fred","tired"),slide(500,250,.4),.5),(W("fred","so")-.4,putt(2.2),1),(W("fred","gets")-.1,honk(),.7),(W("fred","ride")-.4,slide(300,800,.35),.25),(W("fred","ride")+.36,thud(),.6),
(S["finish"],putt(1.4),1),(W("finish","hops")-.1,slide(300,800,.35),.6),(W("finish","hops")+.38,thud(),.7),(W("finish","jogs")-.15,whoosh(),.8),(W("finish","crowd")-.1,cheer(1.9),1.3),(W("finish","crowd"),boom(),.4),
(S["bust"]-.02,noise(.3,9000)*(rng.random(int(.3*sr))>.5),.8),(W("bust","car")+.35,thud(),.7),(W("out","out"),slide(300,1400,.6),.6),(W("out","out")+.12,thud(),1.4),
(S["tom"],bell(84),.5),(S["tom"]+.08,bell(88),.4),(W("tom","and")-.1,slide(600,250,.5),.5),(W("poison","egg"),popx(),.6),(W("poison","brandy"),popx(),.6),(W("poison","strych"),popx(),.6),(W("poison","which"),boom(),.9),(W("poison","rat"),bell(50),.6),
(W("why","energy"),boom(),.7),(W("why","energy"),slide(400,1800,.6),.5),(W("carry","line")-.3,whoosh(),.8),(W("carry","he"),cheer(1.3),1.2),(W("carry","wins"),bell(84),.5),(W("count","only")-.1,whoosh(),.6),(W("count","fourteen"),bell(72),.5),
(W("boston","boston")-.1,whoosh(),.8),(W("boston","marathon")+.2,cheer(1.6),1.1),(W("boston","foot"),popx(),.6),(S["wait"]+.02,slide(700,300,.3),.6),
(S["fourth"]+.02,snore(),.6),(S["fourth"]+.32,slide(300,1100,.25),.6),(W("fourth","finishes")-.1,whoosh(),.8),(W("fourth","fourth")+.25,cheer(1.4),1.1),(W("fourth","fourth")+.3,bell(84),.5),
(W("end","nap")+.45,thud(),1),(W("end","nap")+.7,snore(),1)]
for q in np.arange(0,.9,.13): e.append((S["cut"]+q,snip(),.8))
for q in np.arange(0,1.0,.16): e.append((W("apple","eats")+q,munch(),.6))
for q in np.arange(0,2.0,.21): e.append((W("dogs","angry")+q,bark(),.65*(1-q*.3)))
for q in range(6): e.append((S["count"]+.45+q*.15,thud(),.4))
for a,d in((S["dogs"],1.6),(S["fred"],1.3),(W("finish","jogs"),1.3),(S["tom"],2.6),(S["why"],1.8),(S["carry"],1.8),(S["boston"],2.4),(W("fourth","keeps"),1.8)): e+=steps(a,d)
for a,x,g in e: add(fx,a,x,g)
env=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.minimum(1,env/.08)
rms=lambda x:np.sqrt(np.mean(x[abs(x)>.004]**2))
M=mus*duck;M*=rms(v)*10**(-17/20)/rms(M);x=v+M+fx*.33*(1-.72*np.minimum(1,env/.05));x=np.tanh(x*1.05)*.92
x[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr));sf.write("mix.wav",x,sr);print("sfx",len(e),"per10s",len(e)/T["dur"]*10,"dur",len(x)/sr)
