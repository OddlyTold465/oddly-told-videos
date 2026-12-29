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
E=dict(tell=(.25,1.06,-.6,1.3,0),up=(.7,1.16,.8,1.4,1),shock=(.95,1.12,2.4,1.5,2),ask=(.45,1.04,.4,1.45,0),hush=(.1,.94,-1.6,1.2,-3),
 dread=(.05,.92,-2.8,1.2,0),punch=(.25,.94,-1.2,1.4,1),sad=(.15,.98,-1.2,1.25,-1),sly=(.3,1.02,-1.0,1.4,-1))
mic,fen=k.get_voice_style(N),k.get_voice_style("am_fenrir")
# shot, [(delivery, phrase, pause after)], gap after the scene
# cast: speaker -> (voice, extra pitch shift, speed x). No prefix = the narrator, who never plays a character
C=dict(Farmer=("bm_fable",1,1.0),Mum=("bf_emma",0,1.0),Boy=("bf_lily",4,1.0),Prof=("bm_george",-2,1.02),Vicar=("bm_daniel",2,1.02),Clerk=("bm_lewis",0,1.04))
L=[("hook",[("hush","It's the middle of the night. Everyone is asleep.",.4),("dread","And something is walking on the roof.",0)],1.0),
("dawn",[("tell","February, eighteen fifty five. Devon, England.",.25),("Mum:up","Good morning!",.45),("Mum:shock","What is that?",0)],.7),
("print",[("tell","Footprints, in the snow.",.35),("dread","But not from a foot.",.4),("punch","From a hoof.",0)],.75),
("follow",[("up","So the whole village follows them.",.3),("ask","And guess where they go?",0)],.5),
("roof",[("hush","Up the wall.",.35),("dread","And over the roof.",.4),("Boy:sad","Mum? That's our house.",0)],.8),
("hay",[("tell","They walk right up to a haystack, and stop.",.35),("up","Then they start again, on the other side!",.25),("Farmer:shock","But nobody touched the hay!",0)],.65),
("pipe",[("ask","It gets worse. See this drainpipe?",.25),("tell","It's four inches wide.",.35),("dread","They go in, and they come out.",0)],.75),
("door",[("hush","And some of them walk right up to people's front doors.",.4),("dread","And stop.",.6),("Mum:ask","Did somebody knock on my door?",0)],.9),
("map",[("up","It's not just one village! It's more than thirty places.",.25),("shock","Some say, a hundred miles of tracks!",.3),("dread","In one night.",0)],.75),
("fear",[("tell","People lock their doors, and stay inside.",.25),("ask","Because everyone has the same idea.",.3),("Mum:shock","It was the Devil!",0)],.75),
("expert",[("tell","So, the experts take a guess.",.25),("Prof:punch","It was a badger.",.25),("Vicar:up","It was a kangaroo!",.25),("Clerk:sly","It was mice.",.4),("punch","On a roof?",0)],.7),
("wait",[("shock","Wait.",.35),("ask","What if somebody just made it up?",.35),("dread","Thirty places. One freezing night. And nobody saw a thing.",0)],.8),
("still",[("tell","That was more than a hundred and fifty years ago.",.3),("hush","And nobody has ever explained all of it.",0)],.7),
("end",[("tell","Class dismissed.",.45),("hush","Oh, and if it snows tonight,",.3),("dread","check your roof.",0)],1.9)]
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
NUM={("eighteen","fifty","five"):"1855"}
i=0
while i<len(words):
    for k,r in NUM.items():
        n=len(k);q=[nz(w[0]) for w in words[i:i+n]]
        if tuple(q)==k: W.append([r+(words[i+n-1][0][-1] if words[i+n-1][0][-1] in ",.?!" else ""),words[i][1],words[i+n-1][2],words[i][3],words[i][4]]);i+=n;break
    else: W.append(words[i]);i+=1
words=W
json.dump(dict(shots=shots,words=words,dur=t),open("timing.json","w"));print("dur",t,"words",len(words),len(words)/t)
