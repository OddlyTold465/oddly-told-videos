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




# ---- original banjo tune in G with bass and a slow creepy version; squishes, splats and vultures
def banjo(m,d=.45):
    t=tt(d);return sum(np.sin(2*np.pi*f(m)*k*(1+.0004*k*k)*t)*(.9 if k%2 else .6)/k**.8*np.exp(-t*(6+2.2*k)) for k in range(1,10))*np.minimum(1,t*900)*.34
BJ=[[74,71,67,71,74,79,78,74],[76,72,67,72,76,79,76,72],[74,69,66,69,74,78,76,74],[71,74,79,74,71,67,69,71],[74,71,67,71,79,83,81,79],[76,79,84,79,76,72,74,76],[78,74,69,74,81,78,76,74],[79,0,79,78,79,0,67,0]];BB=[43,48,38,43,43,48,38,43]
def reel(a,b_,q=.125,g=1):
    for i,t in enumerate(np.arange(a,b_,q)):
        br=(i//8)%8;m=BJ[br][i%8]
        if m: add(mus,t,banjo(m),(.62 if i%4==0 else .46)*g)
        if i%4==0: add(mus,t,pl(BB[br]+(7 if i%8==4 else 0),.4),.95*g)
        if i%4==2: add(mus,t,banjo(BB[br]+24,.2),.3*g);add(mus,t,click(),.07*g)
def creepb(a,b_,q=.27,g=1):
    N=[50,0,57,0,62,0,61,0,60,0,57,0,56,0,0,0]
    for i,t in enumerate(np.arange(a,b_,q)):
        if N[i%16]: add(mus,t,banjo(N[i%16]+12,.8),.6*g)
        if i%8==0: add(mus,t,pl(38,.7),1.0*g)
def splat(): 
    t=tt(.28);return noise(.28,1500)*np.exp(-t*22)*1.2+np.sin(2*np.pi*(120*t+9*(1-np.exp(-t*40))))*np.exp(-t*20)*.8
def fallw(d=.7): return slide(1700,420,d)*.55
def caw():
    t=tt(.38);return np.tanh((np.sign(np.sin(2*np.pi*np.cumsum(330-190*t+60*np.sin(t*210))/sr))*.5+noise(.38,3000)*.8)*2)*np.sin(np.pi*t/.38)**.7*.32
def barf():
    t=tt(.55);return (np.sin(2*np.pi*np.cumsum(150+70*np.sin(t*34)-60*t)/sr)*.6+noise(.55,1100)*.7*(.5+.5*np.sin(t*70)))*np.sin(np.pi*t/.55)
def flap(): return noise(.16,700)*np.sin(np.pi*tt(.16)/.16)**2*1.4
def bubb(): 
    t=tt(.09);return np.sin(2*np.pi*(240*t+2300*t*t))*np.sin(np.pi*t/.09)*.6

def cluck(k=1.):
    t=tt(.1);return np.tanh(np.sin(2*np.pi*np.cumsum((420+520*np.sin(np.pi*t/.1))*k)/sr)*2.2)*np.sin(np.pi*t/.1)**1.3*.42
def bawk():
    t=tt(.42);return np.tanh((np.sin(2*np.pi*np.cumsum(560+430*np.minimum(1,t*6)-300*t+25*np.sin(t*150))/sr))*2)*np.sin(np.pi*t/.42)**.6*.4+noise(.42,2500)*np.sin(np.pi*t/.42)*.08
def chopx(): return noise(.16,2200)*np.exp(-tt(.16)*34)*1.6+np.sin(2*np.pi*95*tt(.16))*np.exp(-tt(.16)*22)*1.5
def gurgle(d=.7):
    t=tt(d);return np.sin(2*np.pi*np.cumsum(210+120*np.sin(t*55)+60*np.sin(t*17))/sr)*np.sin(np.pi*t/d)*(.5+.5*np.sin(t*47))*.5
def music_box(a,b_,q=.3):
    for k,t in enumerate(np.arange(a,b_,q)):
        m=[74,71,67,71,76,72,67,72,74,69,66,69,71,67,62,0][k%16]
        if m: add(mus,t,mbox(m),.5)
        if k%4==0: add(mus,t,pl([43,48,38,43][(k//4)%4],.9),.7)

n0=W("hook","he");cl_=W("hook","lloyd");sw=W("chop","axe")+.55;J=W("end","class");f4=W("money","4500")
score([(0,n0-.1),(cl_-.1,S["chop"]-.1),(S["morning"],S["night"]-.1),(S["gone"],T["dur"])],[(S["chop"]+.1,sw-.1),(W("night","mike"),S["gone"]-.35)])
reel(.05,n0-.15,.14);reel(cl_,W("hook","and")-.1,.1,1);creepb(W("hook","and"),S["farm"]-.3,.22);reel(S["farm"],W("farm","sorry")-.15,.135)
music_box(S["morning"],W("morning","hes")-.1);reel(W("morning","hes"),S["feed"]-.2,.13,.9);reel(S["feed"],W("feed","open")-.1,.125);reel(S["how"],S["fame"]-.25,.145,.8);reel(S["fame"],W("fame","no")-.15,.108,1.05);reel(S["money"]-.1,S["night"]-.35,.1,1.05)
music_box(S["gone"],S["town"]-.2,.33);reel(S["town"]-.1,S["end"]-.25,.105,1.05);creepb(S["end"],W("end","just")-.1,.22);reel(W("end","just"),J-.1,.135,.9);reel(J,J+.8,.11,1)
d_=S["feed"];r_=W("feed","right")
e=[(.3,cluck(),.9),(.55,cluck(1.1),.9),(n0-.12,sting(1),.9),(W("hook","head")+.35,honk(),.5),(cl_-.1,whoosh(),.6),(W("hook","walking")+.2,gurgle(.5),.5),(W("farm","lloyd")-.1,whoosh(),.5),(W("farm","dinner")+.3,bell(81,.8),.6),(W("farm","sorry")-.3,cluck(1.3),1),(W("farm","buddy")+.35,bawk(),1.1),
(sw-.95,riser(.85),.9),(sw-.22,whoosh(),1.3),(sw,chopx(),2.4),(sw+.02,boom_(1),1.2),(sw+.55,wind(.9),.3),(W("chop","but")-.05,popx(),.7),(W("chop","but")+.15,flap(),.9),(W("chop","but")+.32,flap(),.9),(W("chop","but")+.5,flap(),.9),(W("chop","up")+.3,sting(.9),.6),(W("chop","uh")-.1,slide(600,300,.3),.4),
(S["morning"]+.3,creak(),.8),(W("morning","hes")-.1,popx(),.7),(W("morning","hes")+.5,snore(),.8),(W("morning","wing")+.3,snore(),.8),(W("feed","mike")-.05,bell(79,.9),.6),(W("feed","mike")+.1,bell(83,.9),.6),(W("feed","and")-.1,whoosh(),.5),(r_+.1,bubb(),1.1),(r_+1.0,bubb(),1.1),(W("feed","open")-.1,popx(),.5),(W("feed","wide")+.5,tick(),.8),(W("feed","wide")+.8,tick(),.8),(W("feed","right",1)+.35,slide(420,160,.5),.6),
(W("how","axe")-.1,whoosh(),.6),(W("how","missed")-.05,chopx(),1),(W("how","bottom"),bell(84,.8),.6),(W("how","and")-.1,popx(),.7),(S["fame"]+.1,cheer(2),.8),(W("fame","hes")-.1,whoosh(),.5),(W("fame","no")-.1,thud(),1),(W("fame","no")+.55,honk(),.5),(f4-.05,cash(),1.3),(f4+.1,cheer(1.8),.7),
(W("night","but")-.05,bell(52,2),.7),(W("night","mike")+.1,gurgle(.8),1),(W("night","choke")-.1,gurgle(.8),1),(W("night","and")-.1,whoosh(),.6),(W("night","and")+.3,thud(),.5),(W("night","cant"),thud(),.5),(W("night","eyedropper")+.5,sting(1),.6),(S["gone"],wind(3.5),.4),(W("gone","good"),cluck(.8),.5),(S["town"],cheer(2.6),1),(W("town","party")+.1,whistle(),.5),(W("town","party")-.5,bawk(),.6),
(W("end","just")-.1,whoosh(),.4),(J+.5,mbox(86),.7),(J+.75,mbox(90),.7),(J+1.0,mbox(93),.7),(J+1.5,bawk(),1.2),(J+1.95,cluck(1.2),.8),(J+2.3,sting(.5),.5)]
e+=[(S["farm"]+q,cluck(.9+.3*rng.random()),.4) for q in(.3,.5,1.4,2.3,2.45,3.3)]+[(W("night","and")+.5+k*.28,drum(),.4) for k in range(7)]
for a,x,g in e: add(fx,a,x,g)
env=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.minimum(1,env/.08)
rms=lambda x:np.sqrt(np.mean(x[abs(x)>.004]**2))
M=mus*duck;M*=rms(v)*10**(-20/20)/rms(M);x=v+M+fx*.33*(1-.86*np.minimum(1,env/.035));x=np.tanh(x*1.05)*.92
x[-int(.12*sr):]*=np.linspace(1,0,int(.12*sr));sf.write("mix.wav",x,sr);print("sfx",len(e),"per10s",len(e)/T["dur"]*10,"dur",len(x)/sr)
