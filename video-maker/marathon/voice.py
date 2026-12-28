import json,re,numpy as np,soundfile as sf,difflib,os
os.environ["OMP_NUM_THREADS"]="2"
from concurrent.futures import ThreadPoolExecutor
from kokoro_onnx import Kokoro
import sherpa_onnx
k=Kokoro("../tts/k.onnx","../tts/voices.bin")
N,F,G,B="am_michael","am_puck","bm_george","bm_lewis"
# shot, text, gap after, voice, speed
L=[("hook","This man is winning the Olympic marathon. In a car.",0.69,N,1.12),
("year","It's nineteen oh four, in Saint Louis. Thirty two runners, ninety degrees, and dust everywhere.",0.38,N,1.24),
("water","And for water, there is basically one well.",0.67,N,1.18),
("felix","This is Felix, a mailman from Cuba.",0.38,N,1.18),
("dice","He gambled away all his travel money, so he shows up in his regular clothes.",0.40,N,1.26),
("cut","Somebody cuts his pants into shorts. Good enough.",0.69,N,1.18),
("apple","Then he gets hungry, eats some rotten apples, and feels awful.",0.40,N,1.18),
("nap","So he lies down and takes a nap. During the race.",0.71,N,1.14),
("dogs","Meanwhile, Len is running great, until angry dogs chase him a mile off course.",0.65,N,1.24),
("fred","And Fred? After nine miles, Fred is tired. So he gets a ride.",0.44,N,1.18),
("finish","Eleven miles later, he hops out, jogs into the stadium, and the crowd goes wild.",0.67,N,1.24),
("bust","Hang on. Wasn't he in a car?",0.44,G,1.12),
("out","He was. And he's out.",0.69,N,1.12),
("tom","So the gold goes to Thomas. And Thomas is not doing great.",0.40,N,1.2),
("poison","His trainers keep feeding him egg whites, brandy, and strychnine. Which is rat poison.",0.44,N,1.2),
("why","Back then, they thought it was an energy boost.",0.65,N,1.22),
("carry","They practically carry him to the line. And he wins.",0.67,N,1.18),
("count","Out of thirty two runners, only fourteen even finish.",0.65,N,1.2),
("boston","And the next year, Fred wins the Boston Marathon. On foot this time.",0.69,N,1.2),
("wait","Wait, what about Felix?",0.46,N,1.12),
("fourth","He wakes up, keeps running, and finishes fourth.",0.73,N,1.16),
("end","After a nap.",0.80,N,1.0)]
def trim(a):
    i=np.where(abs(a)>.012)[0];return a[max(0,i[0]-240):i[-1]+700]
def syn(l):
    a,_=k.create(l[1],voice=l[3],speed=l[4],lang="en-gb" if l[3][0]=="b" else "en-us")
    a=trim(a);
    # shorten internal pauses to .16s
    w=240;e=np.array([abs(a[i:i+w]).max() for i in range(0,len(a),w)]);keep=[];run=0
    for i,x in enumerate(e):
        run=run+1 if x<.012 else 0
        if run<=16: keep.append(a[i*w:(i+1)*w])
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
    if x[0]=="nineteen": x[0]="1904,"
    elif x[0] in("oh","four,"): W[-1][2]=x[2]; continue
    W.append(x)
words=W
json.dump(dict(shots=shots,words=words,dur=t),open("timing.json","w"));print("dur",t,"words",len(words),len(words)/t)
