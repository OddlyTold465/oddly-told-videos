import json,re,numpy as np,soundfile as sf,difflib,os
os.environ["OMP_NUM_THREADS"]="2"
from concurrent.futures import ThreadPoolExecutor
from kokoro_onnx import Kokoro
import sherpa_onnx
k=Kokoro("../tts/k.onnx","../tts/voices.bin")
N,F,G,B="am_michael","am_puck","bm_george","bm_lewis"
# delivery: name -> (share of lively voice, speed, pitch shift in semitones, pitch movement x, loudness dB)
import parselmouth
from parselmouth.praat import call
E=dict(tell=(.5,1.2,0,1.2,0),up=(.85,1.27,1.6,1.4,1.5),shock=(.95,1.14,2.6,1.5,2),ask=(.7,1.16,1.2,1.4,0),hush=(.15,1.02,-1.2,1.15,-4),
 dread=(.1,1.0,-2.2,1.15,0),punch=(.4,1.0,-.6,1.4,1),sad=(.2,1.02,-1.0,1.25,-2),sly=(.35,1.08,-.8,1.4,-1),boss=("bm_george",1.08,-.5,1.25,0))
mic,fen=k.get_voice_style(N),k.get_voice_style("am_fenrir")
# shot, [(delivery, phrase, pause after)], gap after the scene
# cast: speaker -> (voice, extra pitch shift, speed x). No prefix = the narrator, who never plays a character
C=dict(Victor=("bm_george",-1,1.0),Andre=("bm_fable",4,1.06),Capone=("am_onyx",-2,.98),Buyer=("bm_daniel",2,1.05),Cop=("bm_lewis",0,1.0))
who=lambda p:p[0].split(":")[0] if ":" in p[0] else ""
L=[("hook",[("ask","See this man?",.16),("up","He just sold the Eiffel Tower!",.3),("dread","One problem.",.22),("punch","He doesn't own it.",0)],.7),
("paris",[("tell","Okay, picture this. It's nineteen twenty five.",.16),("shock","The tower costs a fortune to look after!",.18),("sly","And it was only supposed to stand for twenty years.",0)],.45),
("idea",[("tell","So a con man named Victor gets an idea.",.3),("dread","A terrible,",.24),("up","beautiful idea!",0)],.5),
("invite",[("sly","He pretends to work for the government,",.12),("up","and invites six scrap metal dealers to a fancy hotel!",0)],.4),
("pitch",[("Victor:sly","Gentlemen, this is top secret.",.24),("Victor:punch","We are tearing it down.",0)],.4),
("scrap",[("Victor:up","And the best offer gets the whole thing!",.26),("Victor:sly","As scrap metal.",0)],.55),
("mark",[("up","Now, one dealer really wants it!",.16),("Andre:shock","Ooh! I want it!",.26),("tell","His name is Andre.",.2),("hush","But Andre is nervous.",0)],.45),
("bribe",[("ask","So what does Victor do?",.24),("hush","He leans in, and quietly asks",.16),("hush","for a bribe.",.24),("Victor:sly","A little something for me?",0)],.6),
("relax",[("ask","You'd think that scares him off, right?",.26),("Andre:shock","Nope!",.24),("up","Now he's sure this guy definitely works for the government!",0)],.7),
("pay",[("tell","He pays.",.18),("Victor:up","Thank you!",.2),("up","Victor grabs the cash, and runs to Austria!",0)],.45),
("papers",[("tell","And every day, he checks the newspaper,",.12),("hush","waiting to be caught.",.24),("ask","And guess what he finds?",0)],.65),
("nothing",[("Victor:ask","Nothing?",0)],.65),
("shame",[("ask","Why?",.2),("sad","Because Andre is so embarrassed,",.18),("Andre:sad","Oh no. Oh no.",.24),("sad","he never tells the police.",0)],.5),
("wait",[("Victor:shock","Wait.",.24),("Victor:ask","So nobody knows it's a scam?",0)],.5),
("again",[("sly","So guess what Victor does.",.26),("tell","He goes back to Paris,",.14),("shock","and sells it again!",.26),("Victor:up","Sold!",0)],.7),
("cops",[("dread","But this time,",.14),("up","the buyer calls the cops!",.2),("Buyer:shock","Police! Police!",.24),("up","And Victor has to run!",0)],.5),
("capone",[("up","Now, this next part is wild!",.2),("sly","The story goes, he takes fifty thousand dollars from",.1),("dread","Al Capone,",.2),("dread","the scariest gangster in America.",.26),("Capone:sly","Don't lose it.",0)],.45),
("back",[("sly","And then,",.22),("shock","he just gives it all back!",.28),("Capone:up","An honest man!",.26),("up","Capone is so impressed, he tips him five thousand!",0)],.65),
("caught",[("tell","Finally, he gets caught printing fake money.",.2),("Cop:shock","Hands up!",.28),("dread","And he lands in Alcatraz.",0)],.6),
("tower",[("ask","So, what about the Eiffel Tower?",0)],.55),
("end",[("Cop:punch","Still not for sale.",.36),("up","Class dismissed!",0)],1.0)]
L=[(n," ".join(p[1] for p in ps),g,ps) for n,ps,g in L]
def trim(a):
    i=np.where(abs(a)>.012)[0];return a[max(0,i[0]-240):i[-1]+700]
def act(a,st,rng):
    # reshape the melody of a phrase: shift it and widen its rises and falls
    m=call(parselmouth.Sound(a.astype(float),24000),"To Manipulation",.01,65,420);p=call(m,"Extract pitch tier");n=call(p,"Get number of points")
    if n<3: return a
    md=np.median([call(p,"Get value at index",i+1) for i in range(n)])
    call(p,"Formula",f"min(400,max(68,{md}*2^({st}/12)*(self/{md})^{rng}))");call([m,p],"Replace pitch tier")
    return call(m,"Get resynthesis (overlap-add)").values[0].astype("float32")
def say(p):
    mixv,sp,st,rng,db=E[p[0].split(":")[-1]];w_=who(p);v=fen*mixv+mic*(1-mixv)
    if w_: v,ds,sx=C[w_];sp*=sx;st+=ds
    a,_=k.create(p[1],voice=v,speed=sp,lang="en-gb" if w_ not in ("","Capone") else "en-us");a=act(trim(a),st,rng)
    w=240;e=np.array([abs(a[i:i+w]).max() for i in range(0,len(a),w)]);keep=[];run=0
    for i,x in enumerate(e):
        run=run+1 if x<.012 else 0
        if run<=16: keep.append(a[i*w:(i+1)*w])
    a=np.concatenate(keep);a=a/np.sqrt(np.mean(a[abs(a)>.02]**2))*.12*10**(db/20);f=np.minimum(1,np.arange(len(a))/120);return a*f*f[::-1]
def syn(l): return np.concatenate([x for p in l[3] for x in (say(p),np.zeros(int(p[2]*24000)))]).astype("float32")
rec=sherpa_onnx.OfflineRecognizer.from_nemo_ctc(model="../tts/asr/model.int8.onnx",tokens="../tts/asr/tokens.txt",num_threads=2)
def asr(a):
    s=rec.create_stream();s.accept_waveform(16000,np.interp(np.arange(0,len(a),1.5),np.arange(len(a)),a).astype("float32"));rec.decode_stream(s);r=s.result
    ws=[]
    for tk,t in zip(r.tokens,r.timestamps):
        if tk[0] in " ▁" or not ws: ws.append([tk.strip(" ▁"),t])
        else: ws[-1][0]+=tk
    return r.text,ws
with ThreadPoolExecutor(2) as e: A=list(e.map(syn,L))
sr=24000;t=.05;out=[np.zeros(int(.05*sr))];shots=[];words=[]
nz=lambda s:re.sub(r"[^a-z0-9']","",s.lower())
for l,a in zip(L,A):
    d=len(a)/sr;txt,hw=asr(a);ref=l[1].split();print(f"{l[0]:7}{t:6.2f} {len(ref)/d:4.1f}w/s | {txt}")
    st=[None]*len(ref)
    for m in difflib.SequenceMatcher(None,[nz(x) for x in ref],[nz(h[0]) for h in hw]).get_matching_blocks():
        for q in range(m.size): st[m.a+q]=max(0,hw[m.b+q][1]-.03)
    st[0]=0.
    kn=[i for i in range(len(ref)) if st[i] is not None]
    for i in range(len(ref)):
        if st[i] is None:
            p=max(j for j in kn if j<i);nx=[j for j in kn if j>i];q,Q=(nx[0],st[nx[0]]) if nx else (len(ref),d)
            c=[len(ref[z])+1.5 for z in range(p,q)];st[i]=st[p]+(Q-st[p])*sum(c[:i-p])/sum(c)
    sp_=[who(p) for p in l[3] for _ in p[1].split()]
    for i,x in enumerate(ref): words.append([x,t+st[i],t+(st[i+1] if i+1<len(ref) else d),l[0],sp_[i]])
    shots.append([l[0],t,t+d+l[2]]);out+=[a,np.zeros(int(l[2]*sr))];t+=d+l[2]
shots[0][1]=0;v=np.concatenate(out);sf.write("voice.wav",v,sr);
W=[]
for x in words:
    if x[0]=="nineteen": x[0]="1925."
    elif x[0] in("twenty","five.") and x[3]=="paris" and W[-1][0]=="1925.": W[-1][2]=x[2]; continue
    W.append(x)
words=W
json.dump(dict(shots=shots,words=words,dur=t),open("timing.json","w"));print("dur",t,"words",len(words),len(words)/t)
