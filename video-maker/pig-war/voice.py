import json,re,numpy as np,soundfile as sf,difflib,os
os.environ["OMP_NUM_THREADS"]="2"
from concurrent.futures import ThreadPoolExecutor
from kokoro_onnx import Kokoro
import sherpa_onnx
k=Kokoro("../tts/k.onnx","../tts/voices.bin")
N,F,G,B="am_michael","am_puck","bm_george","bm_lewis"
# shot, text, gap after, voice, speed
L=[("hook","He shot one pig, and five warships showed up.",.10,N,1.12),
("map","It's eighteen fifty nine. America and Britain put their border down the middle of a channel.",.05,N,1.3),
("two","Small problem. There are two channels, and an island stuck in between.",.10,N,1.2),
("movein","So both sides just move in.",.10,N,1.2),
("wake","Then one morning, a farmer named Lyman looks outside, and a giant black pig is eating his potatoes.",.06,N,1.3),
("again","Again.",.16,N,1.0),
("bang","So he shoots it.",.38,N,1.15),
("pay","Lyman offers ten dollars. The owner wants a hundred.",.08,N,1.2),
("arg1","It was eating my potatoes!",.05,F,1.2),
("arg2","Then keep your potatoes out of my pig!",.14,G,1.15),
("threat","The British threaten to arrest him. So America sends sixty six soldiers.",.05,N,1.22),
("ships","So Britain sends a warship. Then another. Then five.",.12,N,1.15),
("stand","Now it's four hundred men against two thousand, cannons loaded, everybody praying that nobody sneezes.",.14,N,1.36),
("order","Then the order comes in. Land the troops.",.10,N,1.15),
("nope","And the British admiral says no.",.14,N,1.1),
("why","He is not dragging two great nations into a war over a pig.",.14,N,1.2),
("wait","Wait, so who won?",.14,N,1.12),
("years","Nobody. Both armies just stay there, staring at each other, for twelve years.",.08,N,1.2),
("party","They get so bored, they start playing sports together.",.10,N,1.2),
("kaiser","Finally, they ask the German emperor to pick a winner. He picks America.",.12,N,1.2),
("end","And the whole war had exactly one casualty.",.16,N,1.15),
("pig","The pig.",.75,N,.95)]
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
    if x[0]=="eighteen": x[0]="1859."
    elif x[0] in("fifty","nine.") and x[3]=="map": W[-1][2]=x[2]; continue
    W.append(x)
words=W
json.dump(dict(shots=shots,words=words,dur=t),open("timing.json","w"));print("dur",t,"words",len(words),len(words)/t)
