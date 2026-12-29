import * as X from 'three';
import * as A from './art.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const {S,PI,cl,mix,ez,pop,rnd,at,P,poly,line,el,box:rb,txt,man,pig,gun,INK}=A;
const T=window.TIMING,W=1080,H=1920,RS=window.RS||1;
const V=(x,y,z)=>new X.Vector3(x,y,z),R=new X.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});
R.setSize(W*RS,H*RS,false);R.shadowMap.enabled=true;R.shadowMap.type=X.PCFShadowMap;R.outputColorSpace=X.LinearSRGBColorSpace;
const sc=new X.Scene(),cam=new X.PerspectiveCamera(50,W/H,.25,600);
const sun=new X.DirectionalLight('#fff2d8',2.7),hemi=new X.HemisphereLight('#cfe6ff','#8a7a9a',1.75);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:90});sun.shadow.bias=-.0015;sun.shadow.normalBias=.03;sc.add(sun,sun.target,hemi);
const gm=new X.DataTexture(new Uint8Array([120,200,255].flatMap(v=>[v,v,v,255])),3,1);gm.minFilter=gm.magFilter=X.NearestFilter;gm.needsUpdate=true;
const ctex=(w,h,f,rx=1,ry=1)=>{const k=document.createElement('canvas');k.width=w;k.height=h;const g=k.getContext('2d');A.setC(g);f(g);const t=new X.CanvasTexture(k);t.colorSpace=X.SRGBColorSpace;t.wrapS=t.wrapT=X.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t};
const mats={};const mat=(col,o={})=>{if(o.map)return new X.MeshToonMaterial({color:col,gradientMap:gm,side:X.DoubleSide,...o});const k=col+JSON.stringify(o);return mats[k]||(mats[k]=new X.MeshToonMaterial({color:col,gradientMap:gm,side:X.DoubleSide,...o}))};
function M(g,col,x=0,y=0,z=0,p=sc,o){const m=new X.Mesh(g,typeof col=='string'?mat(col,o):col);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
const B=(w,h,d,col,x,y,z,p,o)=>M(new X.BoxGeometry(w,h,d),col,x,y,z,p,o),C=(a,b,h,col,x,y,z,p,n=14)=>M(new X.CylinderGeometry(a,b,h,n),col,x,y,z,p),Sp=(r,col,x,y,z,p)=>M(new X.SphereGeometry(r,16,12),col,x,y,z,p);
const G=(p=sc)=>{const g=new X.Group();p.add(g);return g};
// ---------- textures
const planks=(a,b,n=6)=>ctex(512,512,g=>{for(let i=0;i<n;i++){g.fillStyle=i%2?a:b;g.fillRect(0,i*512/n,512,512/n);g.fillStyle='rgba(40,20,20,.13)';for(let j=0;j<7;j++)g.fillRect(rnd(i*9+j)*512,(i+rnd(i+j*5))*512/n,60+rnd(j)*160,3);g.fillStyle=INK;g.fillRect(0,i*512/n-3,512,6);g.fillRect((rnd(i)*400+50)|0,i*512/n,6,512/n)}});
const patch=(base,cols,n=90)=>ctex(1024,1024,g=>{g.fillStyle=base;g.fillRect(0,0,1024,1024);for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];g.beginPath();g.ellipse(rnd(i)*1024,rnd(i+200)*1024,20+rnd(i+7)*70,10+rnd(i+3)*30,0,0,7);g.fill()}g.strokeStyle='rgba(20,60,30,.55)';g.lineWidth=4;for(let i=0;i<150;i++){const x=rnd(i+31)*1024,y=rnd(i+77)*1024;g.beginPath();g.moveTo(x-8,y-12);g.lineTo(x,y);g.lineTo(x+2,y-17);g.moveTo(x,y);g.lineTo(x+10,y-11);g.stroke()}});
const flagT=k=>ctex(540,330,g=>{const w=540,h=330;if(k=='us'){for(let j=0;j<13;j++){g.fillStyle=j%2?'#fff6e8':'#d6283c';g.fillRect(0,j*h/13,w,h/13+1)}g.fillStyle='#273a85';g.fillRect(0,0,w*.42,h*7/13);g.fillStyle='#fff';for(let a=0;a<6;a++)for(let b=0;b<5;b++){g.beginPath();g.arc(22+a*36,20+b*34,8,0,7);g.fill()}}else{g.fillStyle='#273a85';g.fillRect(0,0,w,h);const d=(l,s)=>{g.strokeStyle=s;g.lineWidth=l;g.beginPath();g.moveTo(0,0);g.lineTo(w,h);g.moveTo(w,0);g.lineTo(0,h);g.stroke()};d(66,'#fff6e8');d(24,'#d6283c');const e=(l,s)=>{g.fillStyle=s;g.fillRect(w/2-l/2,0,l,h);g.fillRect(0,h/2-l/2,w,l)};e(104,'#fff6e8');e(60,'#d6283c')}g.strokeStyle=INK;g.lineWidth=12;g.strokeRect(0,0,w,h)});
const FT={us:flagT('us'),uk:flagT('uk')},flags=[];
function flag(k,x,y,z,h,p=sc,s=1){const g=G(p);g.position.set(x,y,z);C(.05*s,.06*s,h,'#8b5a35',0,h/2,0,g,8);Sp(.1*s,'#ffc83d',0,h,0,g);const m=M(new X.PlaneGeometry(1.7*s,1.05*s,14,3),new X.MeshBasicMaterial({map:FT[k],side:X.DoubleSide}),.87*s,h-.6*s,0,g);m.geometry.userData.o=m.geometry.attributes.position.array.slice();m.userData.s=s;flags.push(m);return g}
function sign(t,x,y,z,w,h,p=sc,o={}){const g=G(p);g.position.set(x,y,z);const m=ctex(1024,Math.round(1024*h/w),k=>{k.fillStyle=o.bg||'#f7e3b5';k.fillRect(0,0,1024,3000);k.strokeStyle=INK;k.lineWidth=22;k.strokeRect(0,0,1024,1024*h/w);t.forEach(([s,yy,sz,col])=>txt(s,512,yy*1024*h/w,sz,col||INK))});B(w,h,.08,new X.MeshBasicMaterial({map:m}),0,0,0,g);if(o.post)C(.06,.06,o.post,'#7a4a2e',0,-h/2-o.post/2+.05,-.05,g,8);return g}
// ---------- actors: ink cards living in the 3D world
const U=300,actors=[];
class Art{constructor(b,sc2,f){this.b=b;this.k=document.createElement('canvas');this.k.width=(b[2]-b[0])*sc2|0;this.k.height=(b[3]-b[1])*sc2|0;this.g=this.k.getContext('2d');this.s=sc2;this.f=f;this.t=new X.CanvasTexture(this.k);this.t.colorSpace=X.SRGBColorSpace;this.t.generateMipmaps=true;this.t.minFilter=X.LinearMipmapLinearFilter;this.n=-1}
 paint(o,id){if(this.n===id)return;this.n=id;const g=this.g;A.setC(g);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,this.k.width,this.k.height);g.setTransform(this.s,0,0,this.s,-this.b[0]*this.s,-this.b[1]*this.s);this.f(o);this.t.needsUpdate=true}}
class Card{constructor(art,p){this.a=art;const b=art.b;const g=new X.PlaneGeometry((b[2]-b[0])/U,(b[3]-b[1])/U);g.translate((b[0]+b[2])/2/U,(art.foot-(b[1]+b[3])/2)/U,0);this.m=new X.Mesh(g,new X.MeshBasicMaterial({map:art.t,transparent:true,alphaTest:.35,side:X.DoubleSide}));this.m.castShadow=true;this.m.userData.card=1;p.add(this.m);this.m.visible=false}
 put(x,y,z,o={}){const m=this.m;m.visible=true;m.position.set(x,y,z);const s=o.s||1;m.scale.set(s*(o.sx||1),s*(o.sy||1),s);this.roll=o.roll||0;m.material.opacity=o.al??1;m.material.alphaTest=o.al<1?.05:.35;return this}
 face(){const m=this.m,w=m.getWorldPosition(V(0,0,0));m.rotation.set(0,Math.atan2(cam.position.x-w.x,cam.position.z-w.z),this.roll||0,'YXZ')}}
const cards=[];let FID=0;
function person(p,q=1.25,b=[-300,-400,300,275]){const a=new Art(b,q,o=>man(0,0,1,o));a.foot=258;const k=new Card(a,p);cards.push(k);k.do=(o,x,y,z,po)=>{a.paint(o,FID);k.put(x,y,z,po)};return k}
function hog(p){const a=new Art([-260,-270,280,190],1.5,o=>{pig(0,0,1,o);if(o.halo)P(()=>c2().ellipse(130,-205,62,17,0,0,7),null,14,'#ffd84a')});a.foot=132;const k=new Card(a,p);cards.push(k);k.do=(o,x,y,z,po)=>{a.paint(o,FID);k.put(x,y,z,po)};return k}
let c2c;const c2=()=>c2c;{const o=A.setC;const f=Art.prototype.paint;Art.prototype.paint=function(a,b){c2c=this.g;f.call(this,a,b)}}
function crowd(p,n,q=.8,vars=3){const vs=[...Array(vars)].map(()=>{const a=new Art([-300,-400,300,275],q,o=>man(0,0,1,o));a.foot=258;return a});const ks=[...Array(n)].map((_,i)=>{const k=new Card(vs[i%vars],p);cards.push(k);return k});ks.each=(oF,pF)=>{vs.forEach((a,i)=>a.paint(oF(i),FID));ks.forEach((k,i)=>{const r=pF(i);r&&k.put(...r)})};return ks}
const US={kind:'sol',coat:'#2c55b0',pants:'#8fb4e6'},UK={kind:'sol',brit:1,coat:'#d42f40',pants:'#f0e8da'},LY={kind:'farm',coat:'#d0523c',stache:'#7a4a2e'},GR={kind:'gent',coat:'#2f7f74',stache:'#e8e2d2'},AD={kind:'adm',coat:'#273a75',stache:'#f0ebdf'},KA={kind:'kai',coat:'#3d5a8c',stache:'#f0ebdf'};
const skin=['#ffe3c4','#f0c39a','#c98d62'];
// ---------- smoke
class Smoke{constructor(p,n=14,col='#ffffff'){this.m=[...Array(n)].map((_,i)=>{const m=Sp(1,mat(col,{emissive:'#666677'}),0,0,0,p);m.visible=false;return m})}
 at(x,y,z,t,s=1,dx=1,dy=0,dz=0){this.m.forEach((m,i)=>{const k=t/(.7+rnd(i)*.5);m.visible=k>0&&k<1;if(!m.visible)return;const d=ez(Math.min(1,k*1.8))*(.4+rnd(i+4)*1.3)*s,a=rnd(i+8)*6.3;m.position.set(x+dx*d+Math.cos(a)*.35*d,y+dy*d+S(a)*.35*d+k*.5*s,z+dz*d+Math.cos(a*2)*.3*d);m.scale.setScalar(Math.pow(s,.8)*(.1+rnd(i+2)*.15)*Math.sqrt(k)*2*(k>.55?1-(k-.55)/.45:1)+.001)})}}
// ================= SKY + SEA
const skyT=new X.Mesh(new X.SphereGeometry(450,24,16),new X.ShaderMaterial({side:X.BackSide,depthWrite:false,uniforms:{a:{value:new X.Color()},b:{value:new X.Color()},d:{value:new X.Color()}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform vec3 a,b,d;void main(){float h=p.y;vec3 c=mix(b,a,smoothstep(.03,.55,h));c=mix(d,c,smoothstep(-.02,.13,h));gl_FragColor=vec4(c,1.);}'}));skyT.userData.no=1;sc.add(skyT);
const cloudM=new X.MeshToonMaterial({color:'#fff',gradientMap:gm,emissive:'#8a93a8'});const clouds=G();for(let i=0;i<12;i++){const g=G(clouds),a=-2.9+i*.5+rnd(i)*.2;g.position.set(Math.cos(a)*170,38+rnd(i+3)*60,S(a)*170);for(let j=0;j<5;j++){const m=Sp(7+rnd(i*5+j)*6,cloudM,(j-2)*9,rnd(j+i)*5,0,g);m.scale.y=.62;m.castShadow=false}g.lookAt(0,30,0)}
const sg=new X.PlaneGeometry(500,500,150,150);sg.rotateX(-PI/2);const seaM=new X.ShaderMaterial({uniforms:{lv:{value:2.2},am:{value:1},t:{value:0},a:{value:new X.Color('#1c6fb5')},b:{value:new X.Color('#36a3d9')},s:{value:new X.Color('#e8fbff')},o:{value:new X.Vector2()}},vertexShader:'varying vec3 p;uniform float t,lv,am;uniform vec2 o;float w(vec2 q){return sin(q.x*.55+t*1.9)*.28+sin(q.y*.8-t*1.5+q.x*.3)*.22+sin((q.x+q.y)*1.4+t*2.6)*.09;}void main(){vec3 q=position;q.xz+=o;q.y+=w(q.xz)*am;p=q;gl_Position=projectionMatrix*viewMatrix*vec4(q.x,q.y-lv,q.z,1.);}',fragmentShader:'varying vec3 p;uniform float t;uniform vec3 a,b,s;void main(){float h=p.y;vec3 c=mix(a,b,step(-.05,h));float k=sin(p.x*1.1+sin(p.z*.9+t)*1.6+t*.8)+sin(p.z*2.3-t*1.2+sin(p.x*.7)*2.);float d=length(p.xz-cameraPosition.xz);c=mix(c,s,step(1.72,k+h*.5)*(1.-smoothstep(40.,120.,d)));c=mix(c,b*1.15,smoothstep(50.,230.,d));gl_FragColor=vec4(c,1.);}'});const sea=new X.Mesh(sg,seaM);sea.userData.flat=1;sea.frustumCulled=false;sc.add(sea);




// ================= SNOW VILLAGE
const snowT=ctex(512,512,g=>{g.fillStyle='#e4ecfa';g.fillRect(0,0,512,512);for(let i=0;i<40;i++){g.fillStyle=['#d8e2f4','#eef4ff','#cfdbf0'][i%3];g.beginPath();g.ellipse(rnd(i)*512,rnd(i+90)*512,20+rnd(i+7)*70,5+rnd(i+3)*12,0,0,7);g.fill()}},40,40);const snowM=mat('#ffffff',{map:snowT}),snowP=mat('#eef3ff');
{const g=new X.PlaneGeometry(900,500);g.rotateX(-PI/2);M(g,snowM,150,0,0).userData.soft=1}
const winM=new X.MeshBasicMaterial({color:'#ffcf6a'});const stoneM=['#8f7f78','#7f8590','#94806c'].map((c,k)=>mat('#ffffff',{map:ctex(512,256,g=>{g.fillStyle='#4a4048';g.fillRect(0,0,512,256);for(let r=0;r<5;r++)for(let i=0;i<6;i++){g.fillStyle=c;g.globalAlpha=.8+.2*rnd(i*7+r+k);g.beginPath();g.roundRect(i*90-(r%2)*45+3,r*52+3,83,45,12);g.fill()}g.globalAlpha=1},k==9?1:.35,.4)}));
function prism(w,d,h){const k=new X.Shape();k.moveTo(-d,0);k.lineTo(0,h);k.lineTo(d,0);const f=new X.ExtrudeGeometry(k,{depth:w,bevelEnabled:false});f.rotateY(PI/2);f.translate(-w/2,0,0);return f}
function house(x,z,o={}){const w=o.w||5.2,h=2.8,g=G(o.p||sc);g.position.set(x,0,z);g.rotation.y=o.ry||0;const m=stoneM[o.k||0];B(w,h,4,m,0,h/2,0,g);M(prism(w-.02,2,1.5),m,0,h,0,g);M(prism(w+.5,2.32,1.76),'#4a4654',0,h-.16,0,g);M(prism(w+.7,2.42,1.84),snowP,0,h-.06,0,g);B(.7,1.5,.7,'#7a5a52',w*.3,4.6,-.3,g);B(.85,.22,.85,snowP,w*.3,5.4,-.3,g);
 for(const X2 of o.win||[1.3]){B(1.15,1.1,.1,'#3d2a20',X2,1.65,2.02,g);B(.95,.9,.12,winM,X2,1.65,2.03,g);B(.07,.9,.16,'#3d2a20',X2,1.65,2.04,g);B(.95,.07,.16,'#3d2a20',X2,1.65,2.04,g);B(1.3,.14,.3,snowP,X2,1.05,2.12,g)}
 if(!o.nodoor){B(1.4,2.25,.06,'#3d2a20',-1.3,1.12,2.02,g);B(1.15,2.1,.08,mat('#ffffff',{map:planks('#7a3a34','#8a4540',5)}),-1.3,1.05,2.05,g)}return g}
// main house: front wall z=-6, door x=-1.3, roof edge z=-5.6, ridge z=-8
const hm=house(0,-8,{nodoor:1,win:[.1]});B(1.45,2.3,.06,'#3d2a20',-1.5,1.15,2.02,hm);B(1.2,2.12,.08,new X.MeshBasicMaterial({color:'#07060c'}),-1.5,1.06,2.03,hm);B(1.7,.16,.8,'#8a8790',-1.5,.08,2.4,hm);
const door=G(hm);door.position.set(-2.1,0,2.1);B(1.2,2.12,.1,mat('#ffffff',{map:planks('#8c2f38','#9c3a42',5)}),.6,1.06,0,door);Sp(.07,'#ffc83d',1.03,1.05,.1,door);
// drain pipe on the right corner
{C(.13,.13,2.2,'#3a4258',2.2,1.45,2.2,hm,14);const e=M(new X.TorusGeometry(.3,.13,10,14,PI/2),'#3a4258',2.2,.35,2.5,hm);e.rotation.y=PI/2;e.rotation.x=0;e.rotation.z=PI;for(const y of[1,2.4])C(.18,.18,.12,'#26222e',2.2,y,2.2,hm,14);const q=C(.105,.105,.03,new X.MeshBasicMaterial({color:'#05040a'}),2.2,.05,2.5,hm,14)}
const near=[house(-7.4,-13,{k:1,ry:.25}),house(7.8,-13.5,{k:2,ry:-.3}),house(-8.2,-3,{k:2,ry:1}),house(9.4,-4,{k:1,ry:-1.1}),house(1,-22,{k:1})];
function tree(x,z,s=1,p=sc){const g=G(p);g.position.set(x,0,z);g.scale.setScalar(s);C(.12,.24,3,'#3a2f3a',0,1.5,0,g,7);for(let i=0;i<7;i++){const b=C(.03,.08,1.7,'#3a2f3a',0,0,0,g,5);const a=i*2.4;b.position.set(Math.cos(a)*.6,2+i*.24,S(a)*.5);b.rotation.set(S(a)*.9,0,-Math.cos(a)*.9);if(i%2)Sp(.2,snowP,Math.cos(a)*.9,2.5+i*.24,S(a)*.7,g).scale.y=.5}}
tree(-4.6,-4.5,1.2);tree(5.3,-7,1.3);tree(-11,2,1.4);tree(12,3,1.3);tree(4.4,-16,1.6);tree(26,-9,1.3);tree(37,-8,1.5);tree(52.5,-9,1.5);tree(67,-8,1.3);
function church(x,z){const g=G();g.position.set(x,0,z);B(6,4.4,9,stoneM[1],0,2.2,-3,g);const r=M(prism(9.5,3.5,2.6),snowP,0,4.3,-3,g);r.rotation.y=PI/2;B(3,8.4,3,stoneM[1],0,4.2,2.4,g);const s=M(new X.ConeGeometry(2.3,5,4),snowP,0,10.8,2.4,g);s.rotation.y=PI/4;B(.12,1.3,.12,'#26222e',0,13.8,2.4,g);B(.7,.12,.12,'#26222e',0,14,2.4,g);B(1.4,2.4,.1,'#3d2a20',0,1.2,3.95,g);B(.7,1.3,.1,winM,0,5.8,3.95,g)}
church(60,-12);church(-14,-30);house(53,-11,{k:0,ry:.4});house(68,-12,{k:2,ry:-.4});
const hay=G();hay.position.set(30,0,-4);{const hm2=mat('#ffffff',{map:ctex(512,512,g=>{g.fillStyle='#d9ae48';g.fillRect(0,0,512,512);for(let i=0;i<420;i++){g.strokeStyle=['#b98a30','#eccb6c','#c79a3a'][i%3];g.lineWidth=4;const x=rnd(i)*512,y=rnd(i+500)*512;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd(i+3)-.5)*40,y+34);g.stroke()}},2,1)});C(1.75,1.55,2,hm2,0,1,0,hay,20);const t=M(new X.ConeGeometry(2,1.8,20),hm2,0,2.85,0,hay);const s=M(new X.ConeGeometry(1.75,1.55,20),snowP,0,3.12,0,hay);C(.05,.05,1,'#7a5436',0,4,0,hay,6)}
// the many villages: x=300
const mapG=G();mapG.position.set(300,0,0);const MP=[];for(let i=0;i<=60;i++){const u=i/60;MP.push([S(u*11)*(5+u*7),0,14-u*92])}
for(let i=0;i<36;i++){const u=(i+.5)/36,q=MP[Math.round(u*60)],s=i%2?1:-1;house(q[0]+s*(4.6+rnd(i)*3),q[2]-1,{k:i%3,ry:-s*(.7+rnd(i+4)*.6),p:mapG,w:4+rnd(i)*2})}for(let i=0;i<14;i++)tree(rnd(i)*50-25,-rnd(i+30)*80,1.5,mapG);
// hoof prints
const hoofG=(()=>{const g=new X.RingGeometry(.105,.215,18,1,-PI*.3,PI*1.6);g.scale(.86,1.12,1);return g})(),hoofM=new X.MeshBasicMaterial({color:'#34406e',side:X.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
function trail(segs,s=.88,step=.64,p=sc){const g=G(p);for(const[a,b,n]of segs){const A1=V(...a),d=V(...b).sub(A1),l=d.length(),k=Math.max(1,Math.round(l/step));d.normalize();const N=V(...n).normalize(),mx=new X.Matrix4().makeBasis(d.clone().cross(N),d,N);for(let i=0;i<k;i++){const m=new X.Mesh(hoofG,hoofM);m.userData.no=1;m.position.copy(A1).addScaledVector(d,(i+.5)*l/k).addScaledVector(N,.035);m.quaternion.setFromRotationMatrix(mx);m.scale.setScalar(s);m.receiveShadow=true;g.add(m)}}g.show=k=>g.children.forEach((m,i)=>m.visible=i<k);g.n=g.children.length;return g}
const RN=[0,2.42,1.84],TX=1.45;
const tG=trail([[[TX,0,9],[TX,0,-5.8],[0,1,0]]]),tW=trail([[[TX,.25,-5.97],[TX,2.6,-5.97],[0,0,1]]],.88,.6),tR=trail([[[TX,2.86,-5.62],[TX,4.5,-7.78],RN]],.88,.6),tL=trail([[[-2.3,3.48,-6.44],[1.7,3.48,-6.44],RN]],1.05,.56),
tD=trail([[[-1.5,0,5],[-1.5,0,-5.1],[0,1,0]]]),tP=trail([[[2.2,0,-1.6],[2.2,0,-5.05],[0,1,0]]],.62,.33),tQ=trail([[[1.9,0,-5],[.3,0,-2.2],[0,1,0]]],.62,.33),tH1=trail([[[25.5,0,-1.2],[28.7,0,-2.9],[0,1,0]]]),tH2=trail([[[31.6,0,-3.3],[35.4,0,-1.2],[0,1,0]]]),tF=trail([[[60,0,3],[60,0,-7],[0,1,0]]]),
tM=trail(MP.slice(0,-1).map((q,i)=>[q,MP[i+1],[0,1,0]]),2.6,1.55,mapG);const trails=[tG,tW,tR,tL,tD,tP,tQ,tH1,tH2,tF,tM];
const moon=(()=>{const m=new X.Mesh(new X.PlaneGeometry(26,26),new X.MeshBasicMaterial({map:ctex(256,256,g=>{const q=g.createRadialGradient(128,128,40,128,128,128);q.addColorStop(0,'rgba(220,232,255,.5)');q.addColorStop(1,'rgba(200,220,255,0)');g.fillStyle=q;g.fillRect(0,0,256,256);g.fillStyle='#f4f1dc';g.beginPath();g.arc(128,128,46,0,7);g.fill();g.fillStyle='#ddd9c0';for(const[x,y,r]of[[112,116,11],[142,140,14],[136,104,6]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}}),transparent:true,depthWrite:false,fog:false}));m.userData.no=1;sc.add(m);return m})();
const inch=sign([['4 INCHES',.5,170,'#c02a3a']],0,0,0,1.15,.36);const bd=['BADGER?','KANGAROO?','MICE?'].map(s=>sign([[s,.52,s.length>7?126:180,'#c02a3a']],0,0,0,1.7,.55));
// ================= CAST
const mum=person(sc,1.4),boy=person(sc,1.4),far=person(sc,1.4),vic=person(sc,1.4),prf=person(sc,1.4),clk=person(sc,1.4);
const item=(b,f,q=1.4)=>{const a=new Art(b,q,f);a.foot=0;const k=new Card(a,sc);cards.push(k);k.m.castShadow=false;k.do=(o,x,y,z,pp)=>{a.paint(o,FID);k.put(x,y,z,pp)};return k};
const lan=item([-110,-70,110,150],o=>A.lantern(0,0,1,o.t)),dev=item([-220,-350,220,280],o=>A.devil(o)),stamp=item([-90,-20,90,330],o=>{line([[0,0],[0,250]],16,'#8b5a35');P(()=>{c2().moveTo(-52,250);c2().lineTo(52,250);c2().lineTo(62,316);c2().lineTo(-62,316);c2().closePath()},'#4a5270',10)});
const MU={kind:'lady',skirt:'#7a3f5e',shawl:'#d9c08a',shoe:'#26222e'},BO={kind:'boy',coat:'#d9d4c8',pants:'#5a4a3e',shoe:'#26222e'},FA={kind:'farm',coat:'#5f7a4a',beard:.4,bc:'#8a4a2a'},VI={kind:'vicar',coat:'#26222e',pants:'#26222e',skin:'#f3cdb0'},PR={kind:'prof',coat:'#4a5a7a',beard:.3,bc:'#d9d4c8',pants:'#26222e'},CL={kind:'gent',coat:'#7a5a3a',stache:'#5a3825',pants:'#3a3040'};

// ================= TIMING
const SH={};T.shots.forEach(s=>SH[s[0]]={a:s[1],b:s[2],d:s[2]-s[1]});
const wt=(s,w,n=0)=>{const q=T.words.filter(x=>x[3]==s&&x[0].toLowerCase().replace(/[^a-z0-9]/g,'').startsWith(w));return q[n]?q[n][1]-SH[s].a:(console.log('ERR noword',s,w),0)};
// camera: fast move into each composition, then slow drift, never parked
// key = [time, pos, look, fov, roll, driftPos, driftLook, moveDur]
const lerp3=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));
function shotCam(K,t,seed=0){const st=(k,t)=>{const e=Math.max(-.3,t-k[0]);const d=k[5]||[0,0,-.12],l=k[6]||[0,0,0];return{p:k[1].map((v,i)=>v+d[i]*e),l:k[2].map((v,i)=>v+l[i]*e),f:k[3],r:(k[4]||0)+S(e*.9+seed)*.012}};
 let i=0;while(i+1<K.length&&t>=K[i+1][0])i++;let q=st(K[i],t);if(i>0){const m=K[i][7]||.5,k=cl((t-K[i][0])/m);if(k<1){const e=1-Math.pow(1-k,3),o=st(K[i-1],t),h=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,u=mix(h,e,.55);q={p:lerp3(o.p,q.p,u),l:lerp3(o.l,q.l,u),f:mix(o.f,q.f,u),r:mix(o.r,q.r,u)+S(k*PI)*.05*(i%2?1:-1)}}}
 q.p[0]+=dolly;q.l[0]+=dolly;cam.position.set(...q.p);cam.position.x+=S(t*2.3+seed)*.018;cam.position.y+=S(t*3.1+seed*2)*.014;cam.up.set(0,1,0);cam.lookAt(...q.l);cam.rotateZ(q.r);cam.fov=2*Math.atan(Math.tan(q.f*PI/360)*1.34)*180/PI;cam.setViewOffset(W,H,0,H*.025,W,H);cam.updateProjectionMatrix();return Math.hypot(...q.p.map((v,j)=>v-q.l[j]))}
let shake=0,flash=0,focus=null;const shk=(t,a=1)=>{if(t>0)shake+=Math.exp(-t*7)*a};
const lamp=new X.PointLight('#ffcb94',0,11,1.1);sc.add(lamp);const TC=new X.Color();let tint='#ffffff',rainy=0,snowy=0,gloom=.5;sc.fog=new X.Fog('#000',30,200);
const L={night:['#04060f','#0f1a3c','#2a3c70','#9fb8ff',1.5,.8,[-10,16,14],'#a9b8e0','#2a3350','#0a0e1c','#0c1a33','#17305a','#8fa8d8',34,190],
dawn:['#4a5a92','#c08fb0','#ffc8a0','#ffd8b0',1.7,1.1,[-14,12,12],'#f4e2e4','#f0c0c0','#5a3a50','#0c1a33','#17305a','#fff',34,170],
day:['#6f8cb8','#a9c0dc','#dbe6f2','#fff4e4',1.6,1.25,[10,18,14],'#f0f3fa','#e8eef8','#5a6880','#0c1a33','#17305a','#fff',40,190],
dusk:['#141838','#3d3a70','#8a6a98','#c8a8ff',1.5,.95,[12,13,14],'#c4bfe6','#5a4f80','#1a1630','#0c1a33','#17305a','#fff',30,170]};
// name: [sky top, sky mid, horizon, sun colour, sun, ambient, sun dir, card tint, cloud, cloud glow, sea a, sea b, foam, fog near, fog far]
function light(k,cx,cy,cz){const q=L[k],u=skyT.material.uniforms,s=seaM.uniforms;u.a.value.set(q[0]);u.b.value.set(q[1]);u.d.value.set(q[2]);sun.color.set(q[3]);sun.intensity=q[4];hemi.intensity=q[5];sun.target.position.set(cx,cy,cz);sun.position.set(cx+q[6][0]*1.6,cy+q[6][1]*1.6,cz+q[6][2]*1.6);sun.target.updateMatrixWorld();tint=q[7];cloudM.color.set(q[8]);cloudM.emissive.set(q[9]);s.a.value.set(q[10]);s.b.value.set(q[11]);s.s.value.set(q[12]);sc.fog.color.set(q[2]);sc.fog.near=q[13];sc.fog.far=q[14]}
const glow=(x,y,z,i=30,d=11)=>{lamp.position.set(x,y,z);lamp.intensity=i;lamp.distance=d};
const hop=(t,f=9)=>Math.abs(S(t*f))*.09;
const moods=(t,a)=>a[Math.floor(t/.62)%a.length];
const usO=(t,o={})=>i=>({...US,t:t+i*.7,skin:skin[i%3],stache:i%3==1?'#5a3825':0,mood:'angry',look:.8,L:[-40,60],R:[70,45],front:gunF(-.12),...o}),ukO=(t,o={})=>i=>({...UK,t:t+i*.7+2,flip:1,skin:skin[(i*2)%3],stache:i%3==0?'#6b4226':0,mood:'angry',look:.8,L:[-40,60],R:[70,45],front:gunF(-.12),...o});
const ranks=(s,n)=>i=>i<n?[39+s*(2.15+Math.floor(i/6)*1.5),0,-3.8+(i%6)*1.55+Math.floor(i/6)*.5]:null;



let NT=0;const says=w=>T.words.some(x=>x[4]==w&&NT>=x[1]&&NT<Math.min(x[2],x[1]+.75));
const SPK={Farmer:far,Mum:mum,Boy:boy,Prof:prf,Vicar:vic,Clerk:clk};for(const k of new Set(Object.values(SPK))){const d=k.do,ns=Object.keys(SPK).filter(n=>SPK[n]===k);k.do=(o,...a)=>d({...o,talk:ns.some(says)},...a)}
const CAPC={Farmer:'#b8f08a',Mum:'#ffa8c8',Boy:'#ffe08a',Prof:'#8fe0ff',Vicar:'#ffb870',Clerk:'#c8b0ff'};
let dolly=0,seaOn=false,indoor=false;


function resetAll(){dolly=0;seaOn=false;indoor=false;trails.forEach(q=>q.visible=false);door.rotation.y=0;winM.color.set('#ffcf6a');inch.visible=false;bd.forEach(b=>b.visible=false);mapG.visible=false;moon.visible=false}
const RESTORE=()=>{};const on=(...a)=>a.forEach(q=>{q.visible=true;q.show(q.n)});const part=(q,u)=>{q.visible=true;q.show(Math.floor(cl(u)*q.n+.001))};
const luna=(x,y,z,s=1)=>{moon.visible=true;moon.position.set(x,y,z);moon.scale.setScalar(s)};
const wave=(t,q=15)=>({L:[-104,-100+S(t*q)*18],R:[104,-100-S(t*q)*18]});
const D={
hook(t){const k=wt('hook','and'),s=wt('hook','walking'),e=wt('hook','roof')+.4;light('night',0,0,-7);snowy=1;winM.color.set('#1a2340');luna(-9,19,-50);if(t>k-.2){const n=Math.floor((t-s+.35)/.27);tL.visible=true;tL.show(n);const d=t-s+.35-n*.27;if(n>0&&n<=tL.n)shk(d,.022)}
 return[[-1,[-3.2,4.6,9],[.4,3.6,-9],54,.04,[.3,-.1,-.6]],[k-.1,[-2.4,5.2,-2.4],[-.9,3.55,-6.6],50,-.05,[.35,-.02,-.12],0,.7]]},
dawn(t){light('dawn',0,0,-4);const m=wt('dawn','good'),w=wt('dawn','what');on(tG,tW,tR);const o=ez((t-m+.5)/.4);door.rotation.y=-o*1.9;if(t>m-.3){const a=ez((t-m+.3)/.5),q=t>w-.25;mum.do({...MU,t,mood:q?'shock':'happy',look:q?.9:-.1,walk:t<m+.2,...(q?{L:[-58,-52],R:[96,-20]}:{L:[-60,60],R:[112,-96+S(t*12)*16]})},mix(-1.5,-.35,a),0,mix(-5.7,-3.9,a))}
 return[[-1,[-5,6.5,14],[0,2,-8],54,.05,[.9,-.35,-.9]],[m-.45,[.2,1.7,1.1],[-.4,1.45,-5],52,-.05,[0,0,-.2],0,.6],[w-.2,[1.7,1.75,.2],[-.1,1.35,-4.2],50,.06,[-.05,0,-.25],0,.4]]},
print(t){light('dawn',0,0,0);const n=wt('print','but'),h=wt('print','hoof');on(tG);mum.do({...MU,t,mood:'shock',look:.4,L:[-58,-52],R:[58,-52]},.2,0,-1.9);boy.do({...BO,t:t+1,mood:t<h?'worry':'shock',look:-.4,L:[-60,50],R:[60,50]},2.7,0,-1.7,{s:.72});
 return[[-1,[2.6,1.5,4.3],[1.4,.5,-1],54,.05,[-.12,0,-.3]],[n-.15,[1.45,1.1,3.6],[1.45,.55,-1],50,-.05,[0,0,-.35],0,.5],[h-.12,[1.45,1.75,1.9],[1.45,0,.75],46,.1,[0,-.12,0],0,.01]]},
follow(t){light('day',0,0,2);on(tG,tW,tR);const g=wt('follow','and'),u=t*1.05,q=t>g;const w=(k,o,x,z,i,s=1)=>k.do({...o,t:t+i,walk:1,mood:q?'shock':'worry',look:q?0:S(t*4+i)*.8,L:[-70,50],R:[70,50]},x,hop(t+i,9),z-u,{s});w(far,FA,.55,6.2,1);w(mum,MU,2.5,5.8,2);w(boy,BO,1.5,4.4,3,.72);w(vic,VI,-.3,8,.5);w(clk,CL,3.3,6.9,1.7);
 return[[-1,[1.3,1.6,.2],[1.5,1.25,6],56,.05,[0,0,-.35]],[g-.1,[4.6,3.3,12.4],[1.3,1.7,-3],56,-.05,[-.25,.1,-.6],0,.01]]},
roof(t){light('day',0,0,-5);const a=wt('roof','and'),m=wt('roof','mum');on(tG);part(tW,(t-.05)/1.1);part(tR,(t-a+.1)/1.3);if(t>m-.3){boy.do({...BO,t,mood:'cry',look:.5,L:[-60,50],R:[92,-60]},.35,0,-1.9,{s:.78});mum.do({...MU,t:t+1,mood:'shock',look:-.6,L:[-58,-52],R:[58,-52]},1.6,0,-2.2)}
 return[[-1,[3.6,1.4,-1.6],[1.4,1.2,-6],52,.06,[-.1,.25,-.1]],[a-.1,[3.9,5.3,-1.6],[1.2,3.6,-6.8],52,-.06,[-.2,.05,-.2],0,.55],[m-.2,[.7,1.35,1.8],[.95,1.5,-3],52,.04,[0,0,-.25],0,.01]]},
hay(t){light('day',30,0,-3);const s=wt('hay','then'),b=wt('hay','but'),p=wt('hay','stop');part(tH1,(t+.4)/(p+.4));part(tH2,(t-s+.05)/1.3);if(t>b-.3)far.do({...FA,t,mood:'shock',look:S(t*7)*.7,...wave(t)},30.4,hop(t,12)*.6,-1.3);
 return[[-1,[25.6,2.9,3.6],[29.1,1.15,-4],56,.05,[.2,0,-.15]],[s-.15,[34.8,2.9,3.4],[31,1.15,-4],56,-.05,[-.2,0,-.15],0,.6],[b-.2,[30.2,1.7,3.7],[30.3,1.75,-2],52,.05,[0,0,-.25],0,.45]]},
pipe(t){light('day',2,0,-4);const s=wt('pipe','see'),f=wt('pipe','4')||wt('pipe','its'),i=wt('pipe','they'),o=wt('pipe','they',1);part(tP,(t-i+.25)/.8);part(tQ,(t-o+.15)/.8);if(t>f-.17&&t<i-.17)0;else if(t<i){boy.do({...BO,t,mood:'worry',look:.6,L:[-60,50],R:[92,-10]},1.1,0,-4.4,{s:.72})}else boy.do({...BO,t,mood:'shock',look:.4,L:[-58,-52],R:[58,-52]},.45,0,-4.9,{s:.72});if(t>f-.1&&t<i-.05){inch.visible=true;inch.position.set(1.62,.8,-5.1);inch.scale.setScalar(Math.max(.01,pop((t-f+.1)/.2))*.82)}
 return[[-1,[1.4,1.8,.4],[1.7,1.3,-6],52,.05,[.05,0,-.3]],[f-.15,[1.9,1,-2.4],[1.95,.62,-5.6],50,-.04,[0,0,-.1],0,.45],[i-.15,[1.5,1.8,-.9],[1.6,.35,-4.7],50,.06,[0,0,-.12],0,.4]]},
door(t){light('dusk',0,0,-4);snowy=.7;const a=wt('door','and',1),s=wt('door','stop'),m=wt('door','did');part(tD,(t+.6)/(s+.3));glow(.2,2,-4.6,14,7);if(t>m-.45){door.rotation.y=-ez((t-m+.45)/.4)*1.3;mum.do({...MU,t,mood:'worry',look:S(t*5)*.8,L:[-58,-52],R:[58,-52]},-1.35,.1,-5.35);glow(-.9,1.9,-3.6,18,7)}
 return[[-1,[-1.3,1.1,4.6],[-1.45,1,-5],54,.04,[0,0,-.55]],[a-.1,[-1,1.3,-.4],[-1.5,.75,-5.8],50,-.05,[0,0,-.12],0,.6],[m-.3,[-.9,1.6,-1.6],[-1.35,1.4,-5.6],48,.04,[0,0,-.12],0,.4]]},
map(t){const s=wt('map','some'),n=wt('map','in'),i=wt('map','its',1);light(t<n-.1?'day':'night',300,0,-10);mapG.visible=true;if(t<n-.1)winM.color.set('#5a6a8a');part(tM,(t+.1)/(n+.2));gloom=.35;
 return[[-1,[296,7,24],[300,0,4],56,.06,[.3,.6,-.8]],[i-.2,[312,20,22],[300,0,-14],58,-.06,[-.6,.8,-.6],0,.7],[s-.1,[300,34,30],[300,0,-26],58,.05,[0,.8,-1.4],0,.7],[n-.15,[300,24,34],[300,0,-24],56,0,[0,-.2,-2],0,.01]]},
fear(t){light('night',0,0,-5);snowy=.8;const b=wt('fear','because'),d=wt('fear','it'),v=wt('fear','devil');on(tD);const q=t<b-.2;if(q){const a=ez((t-.7)/.7);door.rotation.y=-1.5*(1-a);if(a<.75)mum.do({...MU,t,mood:'shock',look:.6,L:[-58,-52],R:[92,-10]},-1.3,.1,-5.5);glow(0,2,-3.8,16,8)}else{const w=t>d-.15;mum.do({...MU,t,mood:w?'shock':'worry',look:w?0:-.5,...(w?wave(t,14):{L:[-58,-52],R:[70,40]})},-.35,0,-2.9);far.do({...FA,t:t+1,mood:w?'shock':'worry',look:-.7,L:[-60,50],R:[60,50]},.95,0,-3.4);vic.do({...VI,t:t+2,mood:w?'shock':'worry',look:.7,L:[-34,-30],R:[34,-30]},-1.7,0,-3.4);if(!w)lan.do({t},.25,1,-2.7);glow(.3,1.6,-1.2,22,9);if(t>v-.1){luna(2.6,26,-50,1.9);dev.do({t,eyes:0},.3,3.4+1.2*ez((t-v+.1)/.3),-9.8,{s:2.2});shk(t-v,.06)}}
 return[[-1,[-.6,1.7,1.2],[-.9,1.5,-6],52,.05,[0,0,-.2]],[b-.2,[-.3,1.7,2.3],[-.35,1.75,-4],54,-.05,[0,0,-.3],0,.01],[d-.12,[-.3,1.35,.7],[-.3,2.05,-4],56,.05,[0,0,-.15],0,.35]]},
expert(t){light('day',60,0,-2);const p=wt('expert','it'),v=wt('expert','it',1),c=wt('expert','it',2),r=wt('expert','on');if(t<r-.15){on(tF);const P3=[[prf,PR,58.55,p],[vic,VI,60,v],[clk,CL,61.45,c]];P3.forEach(([k,o,x,a],i)=>{const n=[v,c,r][i],me=t>a-.12&&t<n-.12;k.do({...o,t:t+i,mood:me?['smug','happy','smug'][i]:t>a?'smug':'flat',look:me?0:(x<(t<v?58.6:t<c?60:61.5)?.7:-.7),L:[-60,50],R:me?[96,-104+S(t*11)*12]:[60,50]},x,me?hop(t,12)*.6:0,-1-(i==1?.3:0));if(t>a-.08){bd[i].visible=true;bd[i].position.set(x+[-.02,0,.02][i],2.95+(i==1?.62:0),-1.4);bd[i].scale.setScalar(Math.max(.01,pop((t-a+.08)/.2))*.92)}})}else{light('dusk',0,0,-7);on(tR,tW)}
 return[[-1,[60,1.9,6.6],[60,2.1,-2],54,.04,[0,0,-.3]],[p-.15,[59,1.7,3.6],[58.9,1.95,-1.5],52,-.05,[0,0,-.15],0,.35],[v-.13,[60,1.7,3.6],[60,2.1,-1.5],52,.05,[0,0,-.15],0,.3],[c-.13,[61,1.7,3.6],[61.1,1.95,-1.5],52,-.05,[0,0,-.15],0,.3],[r-.15,[3.4,4.9,-2.4],[1.35,3.5,-6.6],48,.06,[-.15,0,-.2],0,.01]]},
wait(t){const h=wt('wait','what'),b=wt('wait','thirty')||wt('wait','30'),n=wt('wait','and');const w=t<b-.15;light('night',w?0:300,0,w?0:-10);snowy=.8;if(w){on(tD);luna(-7,16,-50);if(t<h-.1)0;const j=Math.abs(S(t*5));far.do({...FA,t,mood:t<h-.1?'shock':'sly',look:t<h-.1?0:S(t*2.5)*.8,L:[-64,-10-j*22],R:[118,-6-j*30]},-.2,0,1);if(t>h-.1)stamp.do({},.62,316*1.05/U+j*.3,1.1,{s:1.05});glow(.8,1.8,2.8,16,8)}else{mapG.visible=true;winM.color.set('#1a2340');part(tM,1);luna(300,26,-120)}
 return[[-1,[-.1,1.6,4.4],[-.2,1.6,.6],50,.05,[0,0,-.25]],[h-.12,[.9,1.7,6.2],[-.3,1.45,.6],52,-.05,[-.1,0,-.2],0,.4],[b-.15,[300,16,32],[300,1,-20],56,.03,[0,-.8,-1.4],0,.01],[n-.12,[301,4.4,22],[299.5,3.4,-10],54,-.03,[0,-.1,-1],0,.8]]},
still(t){light('dusk',0,0,-4);snowy=1;const n=wt('still','and');on(tG,tW,tR);gloom=.6;
 return[[-1,[1.5,.8,8.6],[1.45,1.7,-6],52,.03,[0,.06,-.75]],[n-.15,[-5,6.6,12],[.4,2.2,-7],52,-.05,[.3,.2,.5],0,.8]]},
end(t){light('night',0,0,-7);snowy=1;const c=wt('end','oh'),k=wt('end','check'),r=wt('end','roof')+.25,z=T.dur-SH.end.a-.38;luna(-8,17.5,-50);const off=t>r+.75;if(t>k-.1){tL.visible=true;tL.show(Math.floor((t-k+.1)/.17))}else 0;if(t>r&&t<z){dev.do({t,eyes:t>r+.35?(S(t*3.1)>.97?.1:1):0},-.2,4.3+.6*ez((t-r)/.5),-7.6,{s:1.25});shk(t-r-.3,.05)}if(off)winM.color.set('#10162c');gloom=t>z?1:.6;if(t>z)flash=0;
 return[[-1,[-2.6,2.6,7.6],[.1,2.7,-7],54,.04,[.1,0,-.35]],[k-.1,[-.6,2.5,1.6],[.3,4,-7.2],52,-.03,[.05,.02,-.25],0,.6],[r+.3,[-.2,3.4,-.6],[-.15,4.75,-7.4],46,.02,[0,.02,-.35],0,.3]]}};

// ================= PASSES
const rt=()=>new X.WebGLRenderTarget(W*RS,H*RS,{type:X.HalfFloatType,samples:0});const r0=new X.WebGLRenderTarget(W*RS,H*RS,{type:X.HalfFloatType,samples:4}),r1=rt(),rN=rt();rN.depthTexture=new X.DepthTexture(W*RS,H*RS,X.UnsignedIntType);
const nm=new X.MeshNormalMaterial({side:X.DoubleSide}),flatM=new X.MeshBasicMaterial({color:'#8080ff',side:X.DoubleSide}),seaN=seaM.clone();seaN.uniforms=seaM.uniforms;seaN.fragmentShader='void main(){gl_FragColor=vec4(.5,.5,1.,1.);}';
const cmats=new Map();
const fs=(u,f)=>{const s=new X.Scene(),m=new X.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:f,depthTest:false,depthWrite:false});s.add(new X.Mesh(new X.PlaneGeometry(2,2),m));return{s,m}};const oc=new X.OrthographicCamera(-1,1,1,-1,0,1);
const px=new X.Vector2(1/(W*RS),1/(H*RS));
const eP=fs({c:{value:r0.texture},n:{value:rN.texture},d:{value:rN.depthTexture},px:{value:px},k:{value:1.7*RS}},`varying vec2 v;uniform sampler2D c,n,d;uniform vec2 px;uniform float k;float D(vec2 o){return 1.-texture2D(d,v+o*px*k).r;}vec3 N(vec2 o){return texture2D(n,v+o*px*k).rgb;}void main(){vec4 q=texture2D(c,v);float w=D(vec2(0.));float a=D(vec2(1,0)),b=D(vec2(-1,0)),e=D(vec2(0,1)),f=D(vec2(0,-1));float l=(abs(a+b-2.*w)+abs(e+f-2.*w))/max(w,1e-5);vec3 m=N(vec2(0.));float s=length(N(vec2(1,0))-m)+length(N(vec2(-1,0))-m)+length(N(vec2(0,1))-m)+length(N(vec2(0,-1))-m);float g=max(smoothstep(.035,.09,l),smoothstep(.45,.95,s));float z=.25/max(w,1e-5);g*=1.-smoothstep(60.,170.,z)*.75;gl_FragColor=vec4(mix(q.rgb,vec3(.011,.007,.015),g),1.);}`);
const dP=fs({c:{value:r1.texture},d:{value:rN.depthTexture},px:{value:px},f:{value:5},fl:{value:0},s:{value:RS}},`varying vec2 v;uniform sampler2D c,d;uniform vec2 px;uniform float f,fl,s;float Z(vec2 u){return .25/max(1.-texture2D(d,u).r,4e-4);}float K(float z){return clamp(abs(1./z-1./f)*f-.32,0.,1.)*(z>f?5.5:9.);}void main(){float z=Z(v),r=K(z);vec3 a=texture2D(c,v).rgb;float w=1.;if(r>.4){for(int i=1;i<17;i++){float t=float(i)*2.4,q=sqrt(float(i)/16.)*r*s;vec2 u=v+vec2(cos(t),sin(t))*q*px;float y=Z(u),g=(y>z-.6||K(y)>r*.6)?1.:0.;a+=texture2D(c,u).rgb*g;w+=g;}}a/=w;vec2 e=v-.5;a*=1.-smoothstep(.28,.78,length(e*vec2(.9,1.)))*.38;a=mix(a,vec3(1.),fl);a=mix(vec3(dot(a,vec3(.3,.59,.11))),a,1.1);a=mix(a*12.92,1.055*pow(max(a,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031),a));gl_FragColor=vec4(a,1.);}`);
const sets=[];const all=[];sc.traverse(m=>m.isMesh&&all.push(m));for(const k of cards){k.m.renderOrder=2}
const nMat=m=>{if(m===sea)return seaN;if(m.userData.card){let q=cmats.get(m);if(!q){q=new X.MeshBasicMaterial({map:m.material.map,alphaTest:.5,side:X.DoubleSide});q.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','gl_FragColor=vec4(.5,.5,1.,1.);')};cmats.set(m,q)}return q}return m.userData.soft?flatM:nm};
const outC=document.createElement('canvas');outC.width=W;outC.height=H;const oc2=outC.getContext('2d');
function renderShot(name,t){FID++;for(const k of cards)k.m.visible=false;resetAll();RESTORE();clouds.rotation.y=t*.01;shake=0;flash=0;focus=null;lamp.intensity=0;rainy=snowy=0;gloom=.5;
 const tt=SH[name].a+t;NT=tt;const K=D[name](t);const dist=shotCam(K,t,name.length);if(shake>0){cam.position.x+=S(tt*97)*shake;cam.position.y+=S(tt*83)*shake;cam.rotateZ(S(tt*71)*shake*.15)}cam.updateMatrixWorld();
 const inn=indoor;sea.visible=seaOn;clouds.visible=!inn;seaM.uniforms.t.value=tt;seaM.uniforms.o.value.set(Math.round(cam.position.x/10)*10,Math.round(cam.position.z/10)*10-60);skyT.position.copy(cam.position);
 for(const m of flags){if(!m.visible)continue;const p=m.geometry.attributes.position,o=m.geometry.userData.o,s=m.userData.s;for(let i=0;i<p.count;i++){const u=o[i*3]/s+.85;p.setZ(i,S(u*3.4-tt*7+m.id)*.13*u*s);p.setY(i,o[i*3+1]+S(u*3-tt*6)*.04*u*s)}p.needsUpdate=true}
 for(const k of cards)if(k.m.visible){k.face();k.m.material.color.set(k.tn||tint);k.tn=0};sc.updateMatrixWorld();
 R.setRenderTarget(r0);R.render(sc,cam);const sv=all.map(m=>m.material),vis=[];all.forEach(m=>{if(m.userData.no){vis.push([m,m.visible]);m.visible=false}else m.material=nMat(m)});R.shadowMap.enabled=false;R.setRenderTarget(rN);R.setClearColor('#8080ff',1);R.render(sc,cam);R.shadowMap.enabled=true;all.forEach((m,i)=>m.material=sv[i]);vis.forEach(([m,v])=>m.visible=v);
 R.setRenderTarget(r1);R.render(eP.s,oc);dP.m.uniforms.f.value=focus||dist;dP.m.uniforms.fl.value=flash;R.setRenderTarget(null);R.render(dP.s,oc);return R.domElement}

function weather(t){if(gloom){const g=oc2.createRadialGradient(540,860,260,540,900,1250);g.addColorStop(0,'rgba(4,2,16,0)');g.addColorStop(1,`rgba(4,2,16,${gloom})`);oc2.fillStyle=g;oc2.fillRect(0,0,W,H)}
 if(rainy){oc2.strokeStyle='rgba(190,215,255,.42)';oc2.lineCap='round';for(let i=0;i<150*rainy;i++){const v=2300+rnd(i)*1500,l=50+rnd(i+3)*90,y=((rnd(i+9)*2200+t*v)%2200)-140,x=rnd(i+5)*1500-60-y*.24;oc2.lineWidth=2+rnd(i+1)*3;oc2.beginPath();oc2.moveTo(x,y);oc2.lineTo(x-l*.24,y+l);oc2.stroke()}}
 if(snowy){oc2.fillStyle='rgba(240,246,255,.9)';for(let i=0;i<120*snowy;i++){const s=rnd(i+2),v=110+s*260,y=((rnd(i+9)*2100+t*v)%2100)-80,x=((rnd(i+5)*1300+S(t*.9+i)*50+t*40)%1300)-100;oc2.globalAlpha=.35+s*.6;oc2.beginPath();oc2.arc(x,y,3+s*s*11,0,7);oc2.fill()}oc2.globalAlpha=1}}

// ---------- captions: 1-2 words, real word timings
const CG=[];{let g=[];const f=()=>{if(g.length)CG.push(g);g=[]};T.words.forEach((w,i)=>{if(g.length&&(g[0][3]!=w[3]||g[0][4]!=w[4]))f();g.push(w);const n=T.words[i+1];if(/[.,?!]$/.test(w[0])||g.length>=2&&g.map(q=>q[0]).join(' ').length>7||!n||(g.map(q=>q[0]).join(' ')+n[0]).length>12)f()})}
function caps(t){const i=CG.findIndex((g,i)=>t>=g[0][1]&&(i+1==CG.length||t<CG[i+1][0][1]));if(i<0)return;const g=CG[i];if(t>g[g.length-1][2]+.45)return;A.setC(oc2);const s=g.map(w=>w[0].replace(/[.,]$/,'')).join(' ');const k=.82+.18*pop((t-g[0][1])/.1);at(540,1400,k,0,()=>txt(s,0,0,Math.min(96,96*12/Math.max(12,s.length*.92)),CAPC[g[0][4]]||'#fff',{st:'#120c16',lw:26}))}
const DIS=4/30,order=T.shots;
window.frame=(n,q=.93)=>{const t=n/30;let i=order.findIndex(s=>t<s[2]);if(i<0)i=order.length-1;const s=order[i],hard=(a)=>['door','fear','wait','end','roof','still'].includes(a);oc2.globalAlpha=1;
 const next=order[i+1],a=s[1],b=s[2];
 if(next&&t>b-DIS&&!hard(next[0])){oc2.drawImage(renderShot(s[0],t-a),0,0,W,H);oc2.globalAlpha=.5*ez((t-(b-DIS))/DIS);oc2.drawImage(renderShot(next[0],t-next[1]),0,0,W,H)}
 else if(i&&t<a+DIS&&!hard(s[0])){oc2.drawImage(renderShot(order[i-1][0],t-order[i-1][1]),0,0,W,H);oc2.globalAlpha=.5+.5*ez((t-a)/DIS);oc2.drawImage(renderShot(s[0],t-a),0,0,W,H)}
 else oc2.drawImage(renderShot(s[0],t-a),0,0,W,H);
 oc2.globalAlpha=1;weather(t);if(window.after)after(oc2,t,s[0],t-a);caps(t);return outC.toDataURL('image/jpeg',q)};
