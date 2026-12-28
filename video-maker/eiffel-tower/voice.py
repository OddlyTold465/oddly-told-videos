import json,re,numpy as np,soundfile as sf,difflib,os
os.environ["OMP_NUM_THREADS"]="2"
from concurrent.futures import ThreadPoolExecutor
from kokoro_onnx import Kokoro
import sherpa_onnx
k=Kokoro("../tts/k.onnx","../tts/voices.bin")
N,F,G,B="am_michael","am_puck","bm_george","bm_lewis"
# shot, text, gap after, voice, speed
L=[("hook","See this man? He just sold the Eiffel Tower. One problem. He doesn't own it.",.7,N,1.08),
("paris","Okay, picture this. It's nineteen twenty five. The tower costs a fortune to look after. And it was only supposed to stand for twenty years!",.5,N,1.18),
("idea","So a con man named Victor gets an idea. A terrible, beautiful idea.",.5,N,1.08),
("invite","He pretends to work for the government, and invites six scrap metal dealers to a fancy hotel.",.4,N,1.2),
("pitch","Gentlemen, this is top secret. We are tearing it down.",.45,G,1.06),
("scrap","And the best offer gets the whole thing. For scrap!",.55,N,1.12),
("mark","Now, one dealer really wants it. His name is Andre. But Andre is nervous.",.45,N,1.14),
("bribe","So what does Victor do? He leans in, and quietly asks for a bribe.",.6,N,1.06),
("relax","You'd think that scares him off, right? Nope! Now he's sure this guy definitely works for the government.",.75,N,1.16),
("pay","He pays. Victor grabs the cash, and runs to Austria!",.5,N,1.16),
("papers","And every day, he checks the newspaper, waiting to be caught. And guess what he finds?",.6,N,1.14),
("nothing","Nothing.",.65,N,.92),
("shame","Why? Because Andre is so embarrassed, he never tells the police.",.55,N,1.12),
("wait","Wait. So nobody knows it's a scam?",.55,N,1.04),
("again","So guess what Victor does. He goes back to Paris, and sells it again!",.75,N,1.12),
("cops","But this time, the buyer calls the cops, and Victor has to run!",.55,N,1.2),
("capone","Now, this next part is wild. The story goes, he takes fifty thousand dollars from Al Capone, the scariest gangster in America.",.45,N,1.16),
("back","And then, he just gives it all back. Capone is so impressed, he tips him five thousand!",.7,N,1.14),
("caught","Finally, he gets caught printing fake money, and lands in Alcatraz.",.6,N,1.12),
("tower","So, what about the Eiffel Tower?",.55,N,1.06),
("end","Still not for sale. Class dismissed!",1.0,N,1.02)]
def trim(a):
    i=np.where(abs(a)>.012)[0];return a[max(0,i[0]-240):i[-1]+700]
def syn(l):
    a,_=k.create(l[1],voice=l[3],speed=l[4]*1.05,lang="en-gb" if l[3][0]=="b" else "en-us")
    a=trim(a);
    # keep storyteller pauses, up to .27s
    w=240;e=np.array([abs(a[i:i+w]).max() for i in range(0,len(a),w)]);keep=[];run=0
    for i,x in enumerate(e):
        run=run+1 if x<.012 else 0
        if run<=27: keep.append(a[i*w:(i+1)*w])
    a=np.concatenate(keep);return a/np.sqrt(np.mean(a[abs(a)>.02]**2))*.12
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
    for i,x in enumerate(ref): words.append([x,t+st[i],t+(st[i+1] if i+1<len(ref) else d),l[0]])
    shots.append([l[0],t,t+d+l[2]]);out+=[a,np.zeros(int(l[2]*sr))];t+=d+l[2]
shots[0][1]=0;v=np.concatenate(out);sf.write("voice.wav",v,sr);
W=[]
for x in words:
    if x[0]=="nineteen": x[0]="1925."
    elif x[0] in("twenty","five.") and x[3]=="paris" and W[-1][0]=="1925.": W[-1][2]=x[2]; continue
    W.append(x)
words=W
json.dump(dict(shots=shots,words=words,dur=t),open("timing.json","w"));print("dur",t,"words",len(words),len(words)/t)
