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
C=dict(Major=("bm_george",-4,1.04),Farmer=("bm_fable",1.5,1.04),Gunner=("bm_daniel",4.5,1.02),Minister=("bm_lewis",0,1.0),Asker=("bm_fable",-3,1.0),Joker=("bm_lewis",2,1.05),Emu=("am_onyx",-3,.95))
L=[("hook",[("ask","Quick question. Who wins this fight?",.24),("dread","The army, with machine guns,",.16),("up","or a bunch of giant birds?",0)],.6),
("sit",[("sly","If you said the army,",.22),("punch","sit back down.",.3),("Major:shock","Hey! That was my hat!",0)],.6),
("farm",[("tell","It's nineteen thirty two, in Western Australia.",.14),("up","Farmers are trying to grow wheat.",.22),("Farmer:up","Look at that! Beautiful!",0)],.45),
("emus",[("shock","Then, twenty thousand emus show up!",.2),("Farmer:shock","My wheat!",.26),("dread","And they are hungry.",0)],.6),
("beg",[("sad","So the farmers beg the government for help.",.2),("Farmer:sad","Please! They're eating everything!",.26),("ask","And guess what the government sends?",.3),("Minister:sly","Leave it to me.",0)],.5),
("guns",[("Major:shock","Soldiers! March!",.24),("up","With two machine guns, and ten thousand bullets!",0)],.6),
("try",[("tell","The man in charge, Major Meredith, spots a thousand emus.",.24),("Major:hush","Wait for it.",.3),("Major:hush","Wait for it.",.36),("Major:shock","Fire!",0)],1.3),
("jam",[("Gunner:shock","Sir! The gun is jammed!",.34),("punch","And the emus just leave.",0)],.65),
("truck",[("up","So he puts the gun on a truck!",.18),("sad","But the ground is so bumpy.",.2),("Gunner:shock","I can't shoot, sir!",.24),("shock","And the emus are faster than the truck!",0)],.6),
("count",[("tell","In the first week, they fire about twenty five hundred bullets.",.18),("ask","Guess how many birds they got.",.36),("Major:sad","Maybe fifty.",0)],1.1),
("quote",[("tell","Then the Major says this about the emus.",.24),("Major:shock","They can face machine guns,",.1),("Major:shock","with the invulnerability of tanks!",0)],.7),
("leave",[("sad","So the army packs up, and goes home.",.26),("Gunner:sad","I hate birds.",0)],.55),
("wait",[("Farmer:shock","Wait.",.24),("Farmer:ask","The birds won?",.36),("Emu:punch","Obviously.",0)],.65),
("again",[("sly","Not yet. The army comes back for round two.",.2),("dread","This time, it takes about ten bullets for every single bird.",.26),("ask","And the emus?",.3),("Emu:punch","Still here.",0)],.7),
("medal",[("tell","In parliament, someone asks,",.16),("Asker:ask","Should anyone get a medal?",.26),("up","And a politician says,",.16),("Joker:up","Give it to the emus!",0)],1.1),
("end",[("punch","Final score.",.2),("up","Emus, one.",.16),("sad","Army, zero.",.34),("up","Class dismissed!",0)],1.0)]
who=lambda p:p[0].split(":")[0] if ":" in p[0] else ""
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
    a,_=k.create(p[1],voice=v,speed=sp,lang="en-gb" if w_ not in ("","Emu") else "en-us");a=act(trim(a),st,rng)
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
NUM={("nineteen","thirty","two"):"1932",("twenty","five","hundred"):"2,500"}
i=0
while i<len(words):
    for k,r in NUM.items():
        q=[nz(w[0]) for w in words[i:i+3]]
        if tuple(q)==k: W.append([r+("," if words[i+2][0].endswith(",") else ""),words[i][1],words[i+2][2],words[i][3],words[i][4]]);i+=3;break
    else: W.append(words[i]);i+=1
words=W
json.dump(dict(shots=shots,words=words,dur=t),open("timing.json","w"));print("dur",t,"words",len(words),len(words)/t)
