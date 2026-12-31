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




// ================= STONE
const stoneT=(a,b2,n,m)=>ctex(512,512,g=>{g.fillStyle=a;g.fillRect(0,0,512,512);for(let r=0;r<8;r++)for(let i=0;i<5;i++){g.fillStyle=b2[(i*3+r*5)%b2.length];g.beginPath();g.roundRect(i*128-(r%2)*64+4,r*64+4,120,56,8);g.fill()}},n,m);
const tile=(a,b,n)=>ctex(512,512,g=>{const q=64;for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?a:b;g.fillRect(i*q,j*q,q,q)}g.strokeStyle='rgba(60,40,50,.25)';g.lineWidth=3;for(let i=0;i<8;i++){g.strokeRect(i*q,0,q,512);g.strokeRect(0,i*q,512,q)}},n,n);
const fl=(w,d,m,x,z,p,y=0)=>{const g=new X.PlaneGeometry(w,d);g.rotateX(-PI/2);const q=M(g,m,x,y,z,p);q.userData.soft=1;return q};
const fireM=new X.MeshBasicMaterial({color:'#ffd86a'}),winM=new X.MeshBasicMaterial({color:'#ffe2a0'});
const cand=(x,y,z,p,h=.5)=>{C(.06,.06,h,'#fff6dc',x,y+h/2,z,p,8);const f=Sp(.08,fireM,x,y+h+.1,z,p);f.scale.y=1.8;f.castShadow=false};
const stand=(x,z,p)=>{C(.05,.05,1.9,'#e0b23a',x,.95,z,p,8);C(.26,.3,.1,'#e0b23a',x,.05,z,p,12);B(.9,.07,.12,'#e0b23a',x,1.9,z,p);for(const s of[-1,0,1])cand(x+s*.38,1.94,z,p,.34)};
// ================= BASILICA at x=60
const bas=G();bas.position.set(60,0,0);{fl(24,40,mat('#ffffff',{map:tile('#d9cbb8','#a8897a',3.2)}),0,0,bas);fl(3,30,mat('#9c2a3a'),0,2,bas,.02);
 const wl=mat('#c9ab86'),hi=mat('#e0c49a');B(24,14,.5,wl,0,7,-14,bas);for(const s of[-1,1]){B(.5,14,34,wl,s*9.5,7,0,bas).castShadow=false;for(let i=0;i<4;i++){const z=-10+i*5;C(.52,.58,6,'#e8dcc8',s*5.4,3.4,z,bas,16);B(1.5,.4,1.5,'#e8dcc8',s*5.4,.2,z,bas);B(1.5,.55,1.5,'#e0b23a',s*5.4,6.6,z,bas);const a=M(new X.TorusGeometry(2.05,.3,8,18,PI),hi,s*5.4,6.9,z+2.5,bas);a.rotation.y=PI/2;const w=B(.2,2.6,1.2,winM,s*9.2,8.4,z+2.5,bas);w.castShadow=false}B(1,3,34,hi,s*5.4,10.8,0,bas).castShadow=false}
 B(13,.4,34,'#5f4030',0,12.6,0,bas).castShadow=false;for(let i=0;i<7;i++)B(12,.5,.4,'#4a3026',0,12.1,-12+i*4,bas).castShadow=false;
 // the round golden end wall
 B(8,8,.1,'#c9973a',0,4,-13.72,bas);M(new X.CircleGeometry(4,30,0,PI),'#c9973a',0,8,-13.68,bas);M(new X.TorusGeometry(4.1,.34,8,28,PI),'#f0e2c8',0,8,-13.6,bas);for(const s of[-1,1])B(.7,8,.7,'#f0e2c8',s*4.1,4,-13.6,bas);
 B(.24,2.9,.2,'#9c2a3a',0,8.7,-13.4,bas);B(1.8,.24,.2,'#9c2a3a',0,9.2,-13.4,bas);
 fl(11,5,mat('#b89a86'),0,-9,bas,.5);B(11,.5,5,'#cdb8a2',0,.25,-9,bas);B(11.8,.25,5.8,'#b89a86',0,.125,-9,bas);for(const x of[-4.2,4.2])stand(x,-5.6,bas)}
function throne(x,y,z,p,c){const g=G(p);g.position.set(x,y,z);B(1.7,.55,1.1,'#7a4a2e',0,.3,0,g);B(1.5,.16,1,c,0,.62,0,g);B(1.75,2.7,.2,'#7a4a2e',0,1.5,-.5,g);B(1.35,2,.1,c,0,1.55,-.38,g);const t=M(new X.CylinderGeometry(.87,.87,.2,22,1,false,-PI/2,PI),'#7a4a2e',0,2.85,-.5,g);t.rotation.x=-PI/2;t.rotation.z=0;for(const s of[-1,1]){B(.2,.55,1,'#e0b23a',s*.86,.82,0,g);Sp(.17,'#e0b23a',s*.86,2.95,-.5,g)}Sp(.2,'#e0b23a',0,3.75,-.5,g);return g}
const thF=throne(1.5,0,-2.6,bas,'#8a2f4a'),thS=throne(-1.9,.5,-7.4,bas,'#2f5a8c');
// ================= CRYPT at x=0
const cry=G();{fl(20,20,mat('#ffffff',{map:stoneT('#4a4450',['#6b6470','#625b68','#746c78'],3,3)}),0,2,cry);const w=mat('#ffffff',{map:stoneT('#4a4048',['#7a6c70','#6f6266','#857678'],2.4,1.3)});B(20,9,.5,w,0,4.5,-5.5,cry);for(const s of[-1,1]){B(.5,9,16,w,s*6.5,4.5,2,cry).castShadow=false;C(.6,.7,6,'#857678',s*3.9,3,-4.4,cry,12);B(1.7,.5,1.4,'#93858a',s*3.9,6,-4.4,cry)}M(new X.TorusGeometry(3.9,.45,8,24,PI),'#93858a',0,6.1,-4.6,cry);B(20,.4,16,'#3a333c',0,10.4,2,cry).castShadow=false;
 B(.24,2.4,.16,'#e0b23a',0,5.4,-5.1,cry);B(1.5,.24,.16,'#e0b23a',0,5.9,-5.1,cry);for(const s of[-1,1])stand(s*2.75,-3.2,cry)}
const sar=G(cry);sar.position.set(0,0,-1.2);{const m=mat('#c4b8a8');B(3.6,.3,1.9,'#a89a8c',0,.15,0,sar);for(const s of[-1,1]){B(3.3,1,.16,m,0,.8,s*.72,sar);B(.16,1,1.6,m,s*1.57,.8,0,sar)}B(3,.1,1.4,'#1a1218',0,.36,0,sar);for(const x of[-1,0,1])B(.7,.6,.06,'#b0a292',x,.8,.82,sar);B(.09,.42,.05,'#e0b23a',0,.8,.87,sar);B(.3,.09,.05,'#e0b23a',0,.88,.87,sar)}
const lid=G(sar);{B(3.6,.2,1.9,'#d3c8b8',0,1.4,0,lid);B(3,.14,1.3,'#c4b8a8',0,1.56,0,lid);B(1.7,.06,.2,'#e0b23a',0,1.66,0,lid);B(.2,.06,.8,'#e0b23a',-.35,1.66,0,lid)}
const flo=G(cry);for(let i=0;i<16;i++){const x=-1.7+(i%8)*.49,z=.15+(i>7?.35:0);C(.02,.02,.3,'#4f8a4a',x,.15,z,flo,5);Sp(.12,['#e8607a','#ffd86a','#fffaf0','#a87ad0'][i%4],x,.36,z,flo)}
// ================= THE RIVER TIBER at x=-200
const riv=G();riv.position.set(-200,0,0);{const br=mat('#ffffff',{map:stoneT('#8a7a68',['#c9b496','#bfa98a','#d3bf a0'.replace(' ',''),'#b8a184'],3,1)});const gr=mat('#c9b088');fl(120,30,gr,0,20.5,riv,0);B(120,3,.8,br,0,-1.5,5.4,riv);fl(160,60,mat('#a9a070'),0,-54,riv,-.2);B(160,3,.8,br,0,-1.6,-24,riv);
 // bridge
 for(let i=0;i<5;i++){const x=-18+i*9;B(2.2,5,3.4,br,x,-.4,-13,riv);const a=M(new X.TorusGeometry(3.6,.55,8,20,PI),br,x+4.5,-1.2,-11.35,riv)}B(60,1.3,3.6,br,0,2.9,-13,riv);B(60,.6,.3,'#d9c6a4',0,3.8,-11.3,riv);
 // houses and a big old church on the far bank
 for(let i=0;i<11;i++){const x=-34+i*6.6,h=5+rnd(i)*4.5,g=G(riv);g.position.set(x,0,-31-rnd(i+4)*5);const c=['#e6b98a','#f0d2a0','#d99a72','#f3dfb8'][i%4];B(5.6,h,5,c,0,h/2,0,g);B(6.3,.5,5.7,'#b8623f',0,h+.25,0,g);const r=M(new X.ConeGeometry(4.3,1.7,4),'#b8623f',0,h+1.3,0,g);r.rotation.y=PI/4;for(let k=0;k<2;k++)for(let j=0;j<Math.floor(h/2.4);j++)B(.9,1.2,.1,'#5a3f3a',-1.3+k*2.6,1.5+j*2.3,2.52,g)}
 const c=G(riv);c.position.set(9,0,-44);B(15,12,9,'#ecd0a4',0,6,0,c);const d=M(new X.CylinderGeometry(1,8.6,3.4,4),'#a8503a',0,13.7,0,c);d.rotation.y=PI/4;B(3.4,20,3.4,'#d99a72',-10,10,0,c);const e=M(new X.ConeGeometry(2.8,2.6,4),'#a8503a',-10,21.3,0,c);e.rotation.y=PI/4;B(.2,1.8,.2,'#e0b23a',-10,23.4,0,c);B(1,.2,.2,'#e0b23a',-10,23.6,0,c)}
// ================= PRISON at x=180
const jl=G();jl.position.set(180,0,0);{const w=mat('#ffffff',{map:stoneT('#3a3440',['#6b6474','#5f5868','#767082'],2,1.3)});fl(12,14,mat('#ffffff',{map:stoneT('#3a3440',['#5a5462','#524c5a'],2,2)}),0,2,jl);B(12,8,.4,w,0,4,-3.6,jl);for(const s of[-1,1])B(.4,8,10,w,s*3.6,4,1,jl).castShadow=false;B(1.7,1.7,.1,'#1a1a30',.9,4.7,-3.36,jl);B(1.4,1.4,.12,new X.MeshBasicMaterial({color:'#9fb8f0'}),.9,4.7,-3.34,jl);for(let i=0;i<3;i++)C(.05,.05,1.6,'#26222e',.45+i*.45,4.7,-3.2,jl,6);B(2.2,.2,.9,'#5a4030',-2,.75,-2.6,jl);for(const x of[-2.9,-1.1])B(.14,.7,.8,'#4a3426',x,.35,-2.6,jl)}
const gate=G(jl);{for(let i=0;i<8;i++)C(.055,.055,6,'#3a3a4a',-3.25+i*.93,3,0,gate,7);for(const y of[.35,5.6])B(6.6,.2,.16,'#3a3a4a',0,y,0,gate);B(.45,.45,.24,'#e0b23a',1.4,.9,.1,gate)}
const rule=sign([['NEW RULE',.2,120,'#a8283a'],['NO TRIALS FOR',.5,118],['DEAD PEOPLE',.78,140]],0,0,0,3.1,1.7);
const torT=[...Array(6)].map((_,i)=>{const g=G();C(.05,.07,1.3,'#6b4a2e',0,0,0,g,6);return g});const flV=[0,1].map(()=>{const a=new Art([-110,-330,110,20],.6,o=>A.flame(o.t,o.k));a.foot=0;return a}),flC=torT.map((_,i)=>{const k=new Card(flV[i%2],sc);k.m.castShadow=false;cards.push(k);return k});
const stars=[...Array(14)].map((_,i)=>{const m=M(new X.OctahedronGeometry(.1),new X.MeshBasicMaterial({color:'#fff0a0'}),0,0,0);m.castShadow=false;m.scale.y=1.7;return m});
const dust=new Smoke(sc,16,'#cfc4b4'),spl=new Smoke(sc,18,'#dff4ff');
// ================= CAST
const ste=person(sc,1.4),gua=person(sc,1.4),gu2=person(sc,1.2),pri=person(sc,1.4),dea=person(sc,1.4),wmn=person(sc,1.4);const cr=crowd(sc,26,1,6),mb=crowd(sc,26,1,6);
const bodA=new Art([-240,-590,240,275],1.5,o=>A.skel(o));bodA.foot=248;const bod=new Card(bodA,sc);cards.push(bod);bod.do=(o,x,y,z,pp)=>{bodA.paint(o,FID);bod.put(x,y,z,pp)};
const ST={kind:'pope',coat:'#c22f3a',sleeve:'#c22f3a',stache:'#3a2a24',beard:.3,bc:'#3a2a24',shoe:'#8a2438'},GU={kind:'grd',coat:'#4a6a9c',pants:'#6b5a4a',shoe:'#3a2a20',stache:'#6b4226'},G2={kind:'grd',coat:'#4a6a9c',pants:'#6b5a4a',shoe:'#3a2a20',skin:'#f0c39a'},PR={kind:'pri',coat:'#2f6a5a',th:'#d9d4c8',shoe:'#26222e'},DE={kind:'pri',coat:'#e8dcc0',th:'#c87a3a',shoe:'#5a3825',skin:'#ffe3cf'},WO={kind:'dame',coat:'#3a6a8c',skirt:'#4f86a8',lh:'#5a3420',coif:'#f3ead2'};
const FP=[{kind:'pri',coat:'#6b3f4a',th:'#4a3426'},{kind:'pri',coat:'#3f5a7a',th:'#b0a89a',beard:.5,bc:'#b0a89a'},{kind:'pri',coat:'#7a6a3a',th:'#26222e',skin:'#f0c39a'},{kind:'pri',coat:'#5a4a7a',th:'#d9d4c8'},{kind:'pri',coat:'#8a5a3a',th:'#6b4a34',stache:'#6b4a34'},{kind:'pri',coat:'#3a6a5a',th:'#8a4a2a',skin:'#c98d62'}];
const FO=[{kind:'tun',coat:'#b8623f',nohat:1,hair:'#3a2a20',pants:'#d9c8a8'},{kind:'dame',coat:'#8c2f4a',skirt:'#b04a62',lh:'#26222e',coif:'#e8c9c0'},{kind:'tun',coat:'#6f8a4a',nohat:1,hair:'#8a5a3a',beard:.35,bc:'#8a5a3a',pants:'#a8896a',skin:'#f0c39a'},{kind:'dame',coat:'#a8793a',skirt:'#c99a4a',lh:'#7a3a24'},{kind:'tun',coat:'#4f7a9c',nohat:1,hair:'#d9d4c8',stache:'#d9d4c8',pants:'#4a4654'},{kind:'dame',coat:'#5a3f7a',skirt:'#7a5a9c',lh:'#3a2a20',coif:'#f3ead2',skin:'#c98d62'}];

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
const L={hall:['#7aa8d0','#a8cbe6','#dbe8f0','#ffe6c0',1.45,1.3,[5,13,14],'#fff6ea','#fff','#889','#0f3a4a','#1d5f6a','#bfe6e0',40,120],
day:['#3f8fd0','#9fd0ee','#ffe9c4','#fff0d0',2.3,1.6,[-7,13,11],'#ffffff','#fff','#8a93a8','#2a6f7a','#4a9a9a','#e6fbf4',60,190],
dusk:['#2a2050','#8a4a70','#ff9a5a','#ffb070',1.4,.95,[-8,8,11],'#ffe0c8','#d98a8a','#5a3050','#2a3a5a','#4a5a7a','#ffd0a8',50,170],
dawn:['#5a7ab8','#f0b8a8','#ffe0b0','#ffe0b8',1.7,1.25,[7,9,12],'#fff0e0','#ffe0d8','#8a7088','#3a6a80','#5a94a0','#fff0dc',50,170],
warm:['#1a1420','#2a2030','#4a3a40','#ffd8a0',1.3,1.05,[4,12,13],'#fff0dc','#445','#112','#0f3a4a','#1d5f6a','#bfe6e0',26,90],
crypt:['#0a0a1c','#1c1a34','#2a2440','#a8a4e8',.6,.62,[-5,12,12],'#cfc6e0','#445','#112','#0f3a4a','#1d5f6a','#bfe6e0',26,90],
jail:['#0a0a1c','#1c1a34','#2a2440','#a8b4f0',.75,.6,[5,12,12],'#c6cbe8','#445','#112','#0f3a4a','#1d5f6a','#bfe6e0',26,90],
dim:['#0a0a1c','#1c1a34','#2a2440','#a8a4e8',.7,.6,[-6,13,12],'#cfc6e0','#445','#112','#0f3a4a','#1d5f6a','#bfe6e0',30,90]};
// name: [sky top, sky mid, horizon, sun colour, sun, ambient, sun dir, card tint, cloud, cloud glow, sea a, sea b, foam, fog near, fog far]
function light(k,cx,cy,cz){const q=L[k],u=skyT.material.uniforms,s=seaM.uniforms;u.a.value.set(q[0]);u.b.value.set(q[1]);u.d.value.set(q[2]);sun.color.set(q[3]);sun.intensity=q[4];hemi.intensity=q[5];sun.target.position.set(cx,cy,cz);sun.position.set(cx+q[6][0]*1.6,cy+q[6][1]*1.6,cz+q[6][2]*1.6);sun.target.updateMatrixWorld();tint=q[7];cloudM.color.set(q[8]);cloudM.emissive.set(q[9]);s.a.value.set(q[10]);s.b.value.set(q[11]);s.s.value.set(q[12]);sc.fog.color.set(q[2]);sc.fog.near=q[13];sc.fog.far=q[14]}
const glow=(x,y,z,i=30,d=11)=>{lamp.position.set(x,y,z);lamp.intensity=i;lamp.distance=d};
const hop=(t,f=9)=>Math.abs(S(t*f))*.09;
const moods=(t,a)=>a[Math.floor(t/.62)%a.length];
const usO=(t,o={})=>i=>({...US,t:t+i*.7,skin:skin[i%3],stache:i%3==1?'#5a3825':0,mood:'angry',look:.8,L:[-40,60],R:[70,45],front:gunF(-.12),...o}),ukO=(t,o={})=>i=>({...UK,t:t+i*.7+2,flip:1,skin:skin[(i*2)%3],stache:i%3==0?'#6b4226':0,mood:'angry',look:.8,L:[-40,60],R:[70,45],front:gunF(-.12),...o});
const ranks=(s,n)=>i=>i<n?[39+s*(2.15+Math.floor(i/6)*1.5),0,-3.8+(i%6)*1.55+Math.floor(i/6)*.5]:null;



let NT=0;const says=w=>T.words.some(x=>x[4]==w&&NT>=x[1]&&NT<Math.min(x[2],x[1]+.75));
const SPK={Stephen:ste,Guard:gua,Priest:pri,Deacon:dea,Woman:wmn};for(const k of new Set(Object.values(SPK))){const d=k.do,ns=Object.keys(SPK).filter(n=>SPK[n]===k);k.do=(o,...a)=>d({...o,talk:ns.some(says)},...a)}
const CAPC={Stephen:'#ff9a9a',Guard:'#9fd0ff',Priest:'#8fe8c0',Deacon:'#ffd890',Woman:'#c8b8ff'};
let dolly=0,seaOn=false,indoor=false;


function resetAll(){dolly=0;seaOn=false;indoor=true;lid.position.set(0,0,0);lid.rotation.set(0,0,0);lid.visible=true;flo.visible=false;rule.visible=false;gate.position.x=0;thF.position.set(1.5,0,-2.6);thF.visible=true;torT.forEach(g=>g.visible=false);stars.forEach(g=>g.visible=false);dust.m.concat(spl.m).forEach(m=>m.visible=false);seaM.uniforms.lv.value=1.5;seaM.uniforms.am.value=.5;winM.color.set('#ffe2a0')}
const RESTORE=()=>{};
const court=(t,l,o={})=>cr.each(i=>({...FP[i],t:t+i*.7,mood:'worry',look:0,L:[-58,70],R:[58,70],...o}),i=>l[i]?[60+l[i][0],hop(t+i,4)*.15,l[i][1]]:null);
const BEN=[[-4.6,-3.4],[4.4,-3.6],[-3.7,-4.6],[3.4,-4.7],[-5.6,-2.2],[5.4,-2.4],[-4.7,-1],[4.7,-1.2],[-.4,-5.2],[2.4,-5.6]];
const FX=61.5,FZ=-2.2;const body=(t,o={},p={})=>bod.do({t,tilt:.1+S(t*.8)*.02,...o},FX,.16,FZ,{s:1.12,...p});
const mob=(t,l,o={})=>mb.each(i=>({...FO[i],t:t+i*.8,mood:'angry',look:0,...o}),i=>l[i]?[-200+l[i][0],hop(t+i*.7,7)*(o.j??1),l[i][1]]:null);
const MOB=[[-2.6,3.2],[2.5,3.1],[-1.4,2.2],[1.5,2.1],[-3.4,1.7],[3.3,1.8],[0,1.4],[-2.4,.9],[2.3,.8],[-4.2,.6],[4.1,.7],[-.9,.4],[1.1,.2],[-3.2,-.2],[3.2,-.3]].map(([x,z])=>[x,z+5.8]);
const cndl=(t,x=60,z=-2,i=16)=>glow(x,3,z+2.4,i+S(t*19)*1.2,10);
const point=k=>({R:[128+S(k*22)*5,-30+S(k*18)*7]});
const D={
hook(t){light('dim',60,0,0);const b=wt('hook','but'),d=wt('hook','dead');cndl(t,61,-1,t<d-.1?7:20);gloom=t<d-.1?.85:.6;const u=ez((t-d+.05)/.3);court(t,BEN,{mood:t<d?'worry':'shock'});body(t,{hide:1-u,tilt:mix(.24,-.05,u)+(t>d?S(t*2)*.03:0),jaw:t>d+.3?.55+S((t-d)*3)*.1:0,fly:t>d});const f=t-d+.05;if(f>0){flash=Math.exp(-f*9)*.45;shk(f,.06)}
 return[[-1,[61.2,2.3,4.6],[61.3,1.5,-2.4],50,.05,[0,0,-.3]],[b-.12,[62.6,1.5,2],[61.5,1.35,-2.3],48,-.06,[-.12,0,-.15],0,.55],[d-.12,[61.5,1.65,.9],[61.5,1.55,-2.4],50,.04,[0,0,-.14],0,.25]]},
rome(t){const n=wt('rome','the'),h=wt('rome','he');if(t<n-.12){indoor=false;seaOn=true;light('day',-200,0,0);gloom=.3;return[[-1,[-203,6.5,17],[-199,4,-16],56,.04,[.5,-.2,-.7]]]}
 light('hall',60,0,0);const o=wt('rome','old'),sh=t>o-.25&&t<h-.12;court(t,BEN,{mood:t<h?'flat':'shock',look:-.4});const a=t>h-.12;ste.do({...ST,t,mood:a?'angry':t<wt('rome','hates')?'smug':'evil',red:a,look:sh?.6:.1,L:a?[-104,-60+S(t*16)*24]:[-60,64],...(a?point(t):{R:[60,64]})},59.6,a?hop(t,12)*.5:0,-3.2);thF.position.x=2.6;if(sh){const u=pop((t-o+.25)/.25);bod.do({t,tilt:.12,fly:1},61.45,.25+S(t*2)*.05,-3,{s:.72*Math.max(.01,u)})}
 return[[-1,[60,2.4,5],[60,2,-3],52,0],[n-.12,[59.9,2.2,3],[60.3,1.75,-3.2],52,.05,[.05,0,-.2],0,.01],[h-.14,[59.5,1.8,.3],[59.75,1.6,-3.2],50,-.06,[0,0,-.12],0,.3]]},
but(t){light('hall',60,0,0);const k=wt('but','i'),g=wt('but','go');court(t,BEN,{mood:t<k?'worry':'shock',look:0});gua.do({...GU,t,mood:t<k?'worry':'shock',look:-.7,L:[-46,30],R:[46,40]},61.1,0,-2.9);ste.do({...ST,t,mood:t<k-.15?'angry':'evil',look:.7,L:[-60,64],...(t>g-.1?point(t*.4):{R:[60,64]})},59.2,0,-2.9);if(t>k-.2)gloom=.8;thF.position.x=3.6;
 return[[-1,[61.1,1.8,.6],[60.95,1.55,-3],50,.05,[-.05,0,-.15]],[k-.3,[59.4,1.75,.2],[59.3,1.6,-3],48,-.06,[0,0,-.14],0,.4]]},
grave(t){const d=wt('grave','they',1),s=wt('grave','and'),o=wt('grave','open');if(t<d-.14){light('crypt',0,0,0);glow(0,2.6,1.2,9+S(t*17),8);const u=ez((t-o+.1)/1.4);lid.position.x=u*1.5;lid.rotation.z=-u*.16;lid.position.y=-u*.1;const p=t>o;gua.do({...GU,t,mood:u<.6?'angry':'shock',look:.8,L:p&&u<1?[60,30]:[-50,40],R:p&&u<1?[104,10]:[104,-60]},-2.3,0,-.4);gu2.do({...G2,t:t+1,mood:u<.6?'worry':'shock',look:-.8,L:[-104,-40-S(t*14)*14],R:[60,20]},2.55,0,.5);dust.at(.2,1.5,-.8,t-o-.2,1.5,.6,.5,.3);dust.at;if(u>.5)glow(-.4,2,-.4,6,5);
 return[[-1,[0,2.6,6.2],[0,1.5,-1.3],52,.05,[0,0,-.35]],[o+.35,[-.5,3.5,2.6],[-.35,1,-1.3],50,-.06,[0,.05,-.12],0,.7]]}
 light('hall',60,0,0);cndl(t);const r=wt('grave','best'),c=wt('grave','robes');const v=t<s;body(t,{robe:cl(pop((t-r+.1)/.35),0,1.05),cap:t>c-.05?1:0,capY:(1-ez((t-c+.05)/.3))*180,tilt:t>s?.1+S((t-s)*9)*Math.exp(-(t-s)*3)*.25:.14,jaw:0},{});if(t>s)shk(t-s-.75,.05);gua.do({...GU,t,mood:'worry',look:.7,L:[-60,40],R:[96,-20+S(t*9)*10]},59.95,0,-1.9);gu2.do({...G2,t:t+1,mood:t>s?'sad':'worry',look:-.7,L:[-96,-20-S(t*9)*10],R:[60,40]},63.1,0,-1.9);court(t,BEN);
 return[[-1,[0,2.6,6],[0,1.4,-1],52,0],[d-.14,[61.3,1.9,1.9],[61.5,1.45,-2.3],52,.05,[0,0,-.15],0,.01],[s-.1,[60.6,2.7,5.4],[60.8,2.2,-3],54,-.04,[.05,0,-.3],0,.5]]},
quiet(t){light('dim',60,0,0);cndl(t,61,-1,17);const w=wt('quiet','why');court(t,BEN,{mood:'worry',look:S(t*.7)*.5});body(t,{fly:1,tilt:.12});ste.do({...ST,t,mood:'angry',look:.8,L:[-60,64],R:[60,64]},58.3,0,-2.6);pri.do({...PR,t,mood:t<w?'worry':'shock',look:.8,sweat:1,L:[-34,-20],R:[36,-34]},59.95,0,-.6);gloom=.75;
 return[[-1,[60.5,3,6.8],[60.6,2.1,-3],54,.05,[0,-.05,-.35]],[w-.15,[60,1.75,2.5],[60.15,1.5,-1],50,-.05,[.02,0,-.13],0,.45],[w+.75,[61.5,1.6,.55],[61.5,1.55,-2.4],48,.05,[0,0,-.12],0,.25]]},
yell(t){light('hall',60,0,0);const w=wt('yell','why'),n=wt('yell','and'),z=wt('yell','nothing');court(t,BEN,{mood:'shock',look:0});const y=t<n-.45;body(t,{fly:t>n-.5,tilt:t>w&&y?-.1+S(t*13)*.015:.12});ste.do({...ST,t,mood:y?'angry':'shock',red:y,look:.8,L:y?[-104,-80+S(t*15)*26]:[-60,64],...(y?point(t):{R:[60,64]})},59.55,y?hop(t,12)*.7:0,-2);if(y&&t>w)shk(.12,.025);
 return[[-1,[60.2,2.3,4.6],[60.5,1.8,-2.4],52,.05,[0,0,-.3]],[w-.14,[59.8,1.7,1.1],[59.75,1.6,-2],50,-.07,[.03,0,-.13],0,.3],[wt('yell','answer')-.1,[60.3,1.9,1.9],[60.5,1.6,-2.2],50,.05,[0,0,-.15],0,.3],[n-.45,[61.5,1.6,.9],[61.5,1.5,-2.4],48,.04,[0,0,-.16],0,.35]]},
deacon(t){light('hall',60,0,0);const u=wt('deacon','um');court(t,BEN,{mood:t<u?'worry':'shock',look:.3});body(t,{tilt:t>u?-.2:.1,fly:1});dea.do({...DE,t,mood:t<u?'worry':'sad',look:t<u?S(t*4)*.8:-.6,sweat:1,L:[-44,30+S(t*20)*3],R:t>u?[40,-20]:[44,34]},62.75,0,-1.35,{s:.92});ste.do({...ST,t,mood:'angry',look:.8,L:[-60,64],R:[60,64]},58.7,0,-2.6);
 return[[-1,[61.2,2.2,4.6],[61.6,1.75,-2.2],52,.05,[.05,0,-.25]],[u-.14,[62.4,1.6,1.9],[62.35,1.4,-1.6],50,-.05,[0,0,-.13],0,.4]]},
guilty(t){const g=wt('guilty','guilty'),s=wt('guilty','the',1),r=wt('guilty','then');if(t<r-.14){light(t<s-.14?'hall':'dim',60,0,0);if(t>s-.14)cndl(t,61,-1,15);court(t,BEN,{mood:t<g?'worry':'shock'});const gg=t>g-.1&&t<s-.14;body(t,{jaw:t>g&&t<s?.6:0,tilt:gg?S(t*20)*.03:.12,H:t>s-.14?[[-104,58],[150,-70+S(t*2)*4]]:undefined});ste.do({...ST,t,mood:t<g-.1?'evil':gg?'angry':'evil',red:gg,look:.7,L:gg?[-110,-80]:[-60,64],R:gg?[110,-80]:[60,64]},59.55,gg?hop(t,13)*.8:0,-2);if(gg)shk(t-g,.09);
 return[[-1,[60.4,2.2,4.4],[60.5,1.8,-2.4],52,.05,[0,0,-.35]],[g-.12,[59.6,1.75,.9],[59.6,1.6,-2],52,-.06,[0,0,-.1],0,.2],[s-.14,[61.9,1.95,1.2],[61.65,1.55,-2.3],48,.05,[0,0,-.12],0,.5]]}
 indoor=false;seaOn=true;light('dusk',-200,0,0);gloom=.55;const u=(t-r-.15)/1.25;gua.do({...GU,t,mood:'angry',look:.5,L:[104,-50],R:[118,-30]},-201.4,3.5,-12);gu2.do({...G2,t,mood:'worry',look:-.5,L:[-118,-30],R:[-60,-40]},-198.4,3.5,-12);if(u<1)bod.do({t,jaw:.6,cap:0,robe:0},-200+S(cl(u)*3)*.5,mix(4,-2.4,cl(u)*cl(u))+S(cl(u)*PI)*2.4,mix(-11.4,-4.6,cl(u)),{roll:cl(u)*5.4,s:1.05});else{spl.at(-200,-1.2,-4.6,t-r-1.4,2.3,0,1.1,.2);shk(t-r-1.4,.05)}
 return[[-1,[-200,3,5],[-200,2,-12],54,0],[r-.14,[-198.6,2.6,6.8],[-200,2.1,-10],54,.05,[0,0,-.3],0,.01]]},
wash(t){indoor=false;seaOn=true;light('dawn',-200,0,0);gloom=.4;const p=wt('wash','and'),m=wt('wash','miracles');const w=ez((t-.1)/1.5);bod.do({t,cap:0,robe:1,coat:'#8a6fa0',jaw:.12,H:[[-120,20],[120,20]]},mix(-201.8,-198.95,w),w<.98?mix(-1.6,.42,w)+S(w*PI)*.5:.42,mix(3.6,7.1,w),{roll:mix(.5,1.42,w)+(w<1?S(t*5)*.06:0),s:.85});if(w<.9)spl.at(-200.4,-.6,5,t-.5,1.6,0,.8,.3);if(t>p-.15){glow(-200,2,5,14+S(t*4)*3,8);stars.forEach((g,i)=>{const q=(t*.45+rnd(i))%1;g.visible=true;g.position.set(-200+(rnd(i+3)-.5)*3.6,2-1.6+q*2.8,5.2+rnd(i+7)*.6);g.rotation.y=t*3+i;g.scale.set(1,1.7,1).multiplyScalar(S(q*PI)*.85+.01)})}mob(t,[[-1.25,5.95],[1.2,5.95],[-2.3,6.2],[2.25,6.2],[0,5.85]],{mood:t<p?'shock':t<m?'worry':'happy',look:0,L:t<p?[-104,-70]:[-30,-24],R:t<p?[104,-70]:[34,-24],j:.3});
 return[[-1,[-199.4,3.6,14.2],[-200,1.3,5.5],54,.05,[0,0,-.35]],[p-.14,[-200.4,2.6,12],[-200,1.2,6.2],50,-.05,[.05,0,-.25],0,.6]]},
mob(t){indoor=false;seaOn=true;light('dusk',-200,0,0);gloom=.55;const l=wt('mob','let');mob(t,MOB,{mood:'angry',L:[-104,-70+S(t*15)*26],R:[104,-60-S(t*15)*26]});torT.forEach((g,i)=>{g.visible=true;g.position.set(-200+[-3.2,3.1,-1.8,1.9,-4,4][i],2.35+hop(t+i,7)*1.5,[7.2,7.1,8,7.9,6.6,6.6][i]);g.rotation.z=S(t*6+i)*.14;flV[i%2].paint({t:t+i,k:i},FID);flC[i].tn='#ffffff';flC[i].put(g.position.x-S(g.rotation.z)*.6,g.position.y+.58,g.position.z,{s:.62})});glow(-200,3.2,9.6,20+S(t*18)*3,10);wmn.do({...WO,t,mood:'angry',red:t>l,look:0,L:[-104,-70+S(t*15)*22],R:[108,-84-S(t*15)*22]},-200,hop(t,8)*.8,9.9);
 return[[-1,[-199.4,3.4,17],[-200,2.4,6],54,.05,[0,0,-.4]],[l-.14,[-200.1,1.75,13],[-200,1.6,9.5],50,-.05,[0,0,-.13],0,.35]]},
jail(t){light('jail',180,0,0);const s=wt('jail','stephen'),n=wt('jail','and');const u=ez((t-.9)/.45);gate.position.x=mix(-6.4,0,u);if(t>1.3)shk(t-1.3,.08);glow(181,4,-1.5,12,8);lamp.color;gloom=t<n?.7:.9;ste.do({...ST,t,mood:t<1.2?'shock':t<n?'worry':'sad',look:t<n?S(t*3)*.7:0,sweat:t<n,L:t<n&&t>1.3?[-60,-20]:[-60,66],R:t<n&&t>1.3?[60,-20]:[60,66]},180.05,0,-1.1);
 return[[-1,[180.5,2.4,5.6],[180,1.9,-1.2],52,.05,[0,0,-.25]],[n-.15,[180,2,3.4],[180,1.65,-1.2],50,-.04,[0,.05,.35],0,.6]]},
rest(t){const a=wt('rest','and',1),n=wt('rest','no'),f=wt('rest','give');if(t<a-.14){light('warm',0,0,0);flo.visible=true;glow(0,3,1.6,13+S(t*11),9);const u=ez((t-f+.1)/1.7);lid.position.x=mix(1.5,0,u);lid.rotation.z=mix(-.16,0,u);lid.position.y=mix(-.1,0,u);if(u<.95)bod.do({t,tilt:0},-.75,.2,-1.25,{s:.62});gua.do({...GU,t,mood:'sad',look:.5,L:[-30,20],R:[30,20]},-2.5,0,-.2);dea.do({...DE,t,mood:'happy',look:-.5,L:[-30,-20],R:[34,-20]},2.5,0,-.2);
 return[[-1,[.3,2.9,6.4],[0,1.6,-1.2],52,.05,[0,0,-.25]],[f-.12,[-.3,2.6,4.9],[0,1.45,-1.2],50,-.04,[.04,0,-.15],0,.6]]}
 light('hall',60,0,0);thF.visible=false;court(t,[[-2.3,-1.6],[2.3,-1.7],[-3.2,-2.6],[3.2,-2.6],[-1.4,-3],[1.5,-3.1],[-4.2,-3.6],[4.2,-3.6],[-.1,-3.6]],{mood:'happy',look:0,...(t>n-.1?{L:[-100,-80+S(t*14)*22],R:[100,-80-S(t*14)*22]}:{})});const k=pop((t-a-.35)/.3);rule.visible=t>a+.35;rule.position.set(60,3.55,-1.4);rule.scale.setScalar(Math.max(.01,k));rule.rotation.z=S(t*2)*.02;dea.do({...DE,t,mood:'happy',look:0,L:[-84,-96],R:[84,-96]},60,hop(t,7)*.4,-1.2);
 return[[-1,[60,2.4,5],[60,2,-2],52,0],[a-.14,[60.2,2.5,5.4],[60,2.35,-1.6],52,.04,[0,0,-.25],0,.01],[n-.12,[59.8,2.7,3.9],[60,2.65,-1.5],52,-.04,[.03,0,-.12],0,.4]]},
end(t){light('crypt',0,0,0);flo.visible=true;glow(0,3,1.6,11+S(t*13)*1.2,9);const j=wt('end','just'),c=wt('end','class'),z=c+.7;const u=ez((t-z)/.35);if(t>j-.1){const v=ez((t-j)/.6);lid.rotation.x=0;lid.position.y=v*.1*(1+S(t*24)*.3);lid.position.x=S(t*21)*.02}if(t>z){lid.position.set(-1.5*u,.12,0);lid.rotation.z=.2*u;bod.do({t,eye:1,look:S(t*2)*.4,wink:t>z+.65&&t<z+1.05,jaw:.25+Math.abs(S(t*9))*.3,tilt:S(t*3)*.07,H:[[-108,-20],[112,-90+S(t*13)*16]]},.35,mix(-.9,.45,u),-1.25,{s:.92});shk(t-z,.05)}
 return[[-1,[.6,2.9,6.6],[0,1.7,-1.3],52,.05,[-.06,0,-.3]],[j-.12,[-.4,2.1,4.2],[0,1.4,-1.2],50,-.05,[.04,0,-.1],0,.6],[c-.1,[.2,2.35,4.7],[.15,1.95,-1.2],50,.04,[0,0,-.12],0,.45]]}};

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
window.frame=(n,q=.93)=>{const t=n/30;let i=order.findIndex(s=>t<s[2]);if(i<0)i=order.length-1;const s=order[i],hard=(a)=>['rome','grave','wash','mob','jail','rest','end'].includes(a);oc2.globalAlpha=1;
 const next=order[i+1],a=s[1],b=s[2];
 if(next&&t>b-DIS&&!hard(next[0])){oc2.drawImage(renderShot(s[0],t-a),0,0,W,H);oc2.globalAlpha=.5*ez((t-(b-DIS))/DIS);oc2.drawImage(renderShot(next[0],t-next[1]),0,0,W,H)}
 else if(i&&t<a+DIS&&!hard(s[0])){oc2.drawImage(renderShot(order[i-1][0],t-order[i-1][1]),0,0,W,H);oc2.globalAlpha=.5+.5*ez((t-a)/DIS);oc2.drawImage(renderShot(s[0],t-a),0,0,W,H)}
 else oc2.drawImage(renderShot(s[0],t-a),0,0,W,H);
 oc2.globalAlpha=1;weather(t);if(window.after)after(oc2,t,s[0],t-a);caps(t);return outC.toDataURL('image/jpeg',q)};
