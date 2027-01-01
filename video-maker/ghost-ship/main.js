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




// ================= THE SHIP, points +x, waterline y=0, deck top y=2.4
const winM=new X.MeshBasicMaterial({color:'#ffcf6a'}),hullT=mat('#ffffff',{map:planks('#2f3040','#3a3b4e',9)}),deckT=mat('#ffffff',{map:planks('#a07c58','#b08a64',10)});
const DK=2.45,mc=G();{const s=new X.Shape();s.moveTo(-7.6,-1.6);s.lineTo(5,-1.6);s.quadraticCurveTo(8,-.6,9.4,3);s.lineTo(-8.4,3);s.closePath();
 const k=new X.ExtrudeGeometry(s,{depth:4.2,bevelEnabled:true,bevelSize:.2,bevelThickness:.3,bevelSegments:2});k.translate(0,0,-2.1);
 // open-topped hull: two side walls, bow and stern
 for(const q of[-1,1]){const w=new X.ExtrudeGeometry(s,{depth:.22,bevelEnabled:false});w.translate(0,0,q>0?2.1:-2.32);M(w,'#33344a',0,0,0,mc);B(17.6,.14,.34,'#c9a35a',.45,3.04,q*2.2,mc);B(16.4,.16,.06,'#c9a35a',.2,1.7,q*2.35,mc)}
 B(.3,4.2,4.5,'#33344a',-8,.9,0,mc);const bw=B(.3,4.9,4.5,'#33344a',7.9,.9,0,mc);bw.rotation.z=-.5;B(16.6,.2,4.3,deckT,0,DK-.1,0,mc);
 const bs=C(.09,.16,5,'#7a5236',10.6,3.9,0,mc,8);bs.rotation.z=-PI/2+.35;
 for(const[x,h]of[[3,12.5],[-3.4,11.5]]){C(.12,.2,h,'#8a6240',x,DK+h/2,0,mc,10);for(const z of[-2.1,2.1])for(let i=0;i<3;i++){const a=V(x-.7+i*.7,3,z),b=V(x,DK+h*.72,0),l=C(.022,.022,a.distanceTo(b),'#4a3a34',0,0,0,mc,4);l.position.copy(a).lerp(b,.5);l.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize())}}
 const jib=new X.Shape();}
const rag=(w,h,n,sd)=>{const s=new X.Shape();s.moveTo(-w/2,h/2);s.lineTo(w/2,h/2);s.quadraticCurveTo(w/2-.25,0,w/2,-h/2+rnd(sd)*h*.5);for(let i=1;i<n;i++)s.lineTo(w/2-w*i/n,-h/2+(i%2?h*(.28+rnd(i+sd)*.4):rnd(i+sd)*h*.16));s.lineTo(-w/2,-h/2+.2);s.quadraticCurveTo(-w/2+.25,0,-w/2,h/2);const hole=new X.Path();hole.absellipse(w*.16,h*.12,.26,.42,0,7,true,.4);s.holes.push(hole);return new X.ShapeGeometry(s)};
const sailM=mat('#e6dcc6'),sails=[];for(const[y,w,h,sd]of[[7.1,5,2.9,3],[10.6,4.2,2.6,9],[13.3,3.2,1.7,5]]){const g=G(mc);g.position.set(3.2,y,0);g.rotation.y=PI/2-.5;B(w+.5,.12,.12,'#7a5236',0,h/2,0,g);const m=M(rag(w,h,9,sd),sailM,0,0,.08,g);sails.push(m)}
const gaff=(()=>{const s=new X.Shape();s.moveTo(0,0);s.lineTo(0,5.6);s.lineTo(-3.4,7.2);s.lineTo(-3.7,4.6);s.lineTo(-3,4.1);s.lineTo(-4.1,2.8);s.lineTo(-3.2,2);s.lineTo(-4.5,.4);s.lineTo(-2.4,.7);s.closePath();const m=M(new X.ShapeGeometry(s),sailM,-3.6,DK+2.4,0,mc);sails.push(m);const b=C(.07,.07,5,'#7a5236',-5.9,DK+2.5,0,mc,7);b.rotation.z=PI/2-.06;return m})();
{const s=new X.Shape();s.moveTo(0,0);s.lineTo(-6.5,6.6);s.lineTo(-5.2,1.1);s.lineTo(-3.4,1.4);s.lineTo(-3,.4);s.closePath();sails.push(M(new X.ShapeGeometry(s),sailM,10.6,4.3,0,mc))}
// deck house with a door, hatch, wheel
{B(3,1.9,2.3,'#e6dfcf',-.6,DK+.95,-.75,mc);B(3.3,.16,2.6,'#5a6a86',-.6,DK+1.97,-.75,mc);B(.95,1.62,.05,'#0a0810',-1.3,DK+.82,.41,mc);for(const x of[-.05,.5])B(.42,.42,.06,winM,x,DK+1.15,.41,mc);B(1.5,.3,1.5,'#7a5236',4.6,DK+.15,0,mc)}
const hdoor=G(mc);hdoor.position.set(-1.78,DK,.45);{B(.95,1.6,.07,'#3f6a7a',.47,.82,0,hdoor);Sp(.05,'#ffc83d',.84,.8,.07,hdoor)}
const helm=G(mc);helm.position.set(-6.1,DK+1.05,0);helm.rotation.y=PI/2-.45;{B(.24,1.1,.3,'#6b4630',0,-.5,-.14,helm)}const whl=G(helm);{M(new X.TorusGeometry(.6,.075,8,26),'#a5683a',0,0,.1,whl);for(let i=0;i<4;i++){const b=C(.045,.045,1.75,'#8a5230',0,0,.1,whl,7);b.rotation.z=i*PI/4}Sp(.14,'#e0b23a',0,0,.16,whl)}
// the boat's place: over the main hatch
const ghostB=(()=>{const g=G(mc);g.position.set(4.9,DK+.85,0);g.rotation.y=PI/2;const e=new X.EdgesGeometry(new X.BoxGeometry(1.1,.7,2.6));g.add(new X.LineSegments(e,new X.LineBasicMaterial({color:'#ffe08a'})));const q=sign([['?',.53,720,'#c02a3a']],-.62,.1,0,.9,.9,g);q.rotation.y=-PI/2+.3;return g})();
// ================= ROWBOAT
const rwb=G();{const sh=new X.Shape();sh.moveTo(-1.9,0);sh.lineTo(1.7,0);sh.quadraticCurveTo(2.3,.3,2.6,.95);sh.lineTo(-2.1,.8);sh.closePath();for(const z of[-.85,.75]){const g=new X.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false});M(g,mat('#ffffff',{map:planks('#8c5a3a','#9c6844',4)}),0,-.2,z,rwb)}B(.1,.95,1.6,'#8c5a3a',-1.98,.18,0,rwb);const b=B(.1,1.1,1.6,'#8c5a3a',2.25,.28,0,rwb);b.rotation.z=-.5;B(3.9,.08,1.5,'#6b4630',0,.02,0,rwb);for(const x of[-1,.4])B(.3,.08,1.55,'#a87850',x,.42,0,rwb);for(const z of[-.82,.82])B(4.5,.07,.14,'#e0c48a',.2,.72,z,rwb)}
const rope=[...Array(16)].map(()=>{const m=C(.035,.035,1,'#e0c48a',0,0,0,sc,5);return m});
const ropeTo=(a,b,sag,k=1)=>rope.forEach((m,i)=>{const P2=u=>V(mix(a[0],b[0],u),mix(a[1],b[1],u)-S(u*PI)*sag,mix(a[2],b[2],u));const p=P2(i/16*k),q=P2((i+1)/16*k);m.visible=true;m.position.copy(p).lerp(q,.5);m.scale.y=p.distanceTo(q)*1.04;m.quaternion.setFromUnitVectors(V(0,1,0),q.sub(p).normalize())});
// ================= CABIN at x=100
const cab=G();cab.position.set(100,0,0);let lampG;{const g=new X.PlaneGeometry(11,10);g.rotateX(-PI/2);M(g,deckT,0,0,1,cab).userData.soft=1;const w=mat('#ffffff',{map:planks('#7a5a44','#87664e',9)});B(11,5,.3,w,0,2.5,-3.6,cab);for(const s of[-1,1]){const q=B(9,5,.3,w,s*3.9,2.5,0,cab);q.rotation.y=PI/2;q.castShadow=false}B(11,.3,9,'#5a4234',0,4.9,0,cab).castShadow=false;for(let i=0;i<5;i++)B(.25,.3,8,'#4a342a',-3.6+i*1.8,4.65,0,cab).castShadow=false;
 for(const x of[-1.5,1.3]){const c=M(new X.CircleGeometry(.48,22),new X.MeshBasicMaterial({color:'#6f9ab8'}),x,3.1,-3.42,cab);M(new X.TorusGeometry(.5,.09,8,24),'#d9a93a',x,3.1,-3.4,cab)}
 B(1.9,.5,3,'#6b4630',2.7,.35,-1.9,cab);B(1.8,.25,2.8,'#e9e3d6',2.7,.7,-1.9,cab);B(1.84,.2,1.7,'#a83c4a',2.7,.82,-1.35,cab).rotation.z=.04;B(1,.25,.6,'#fffaf0',2.7,.95,-2.9,cab);
 B(2.4,.12,1.3,'#8c5f40',-.7,1.05,-1.7,cab);for(const x of[-1.7,.3])for(const z of[-2.2,-1.2])B(.12,1,.12,'#6b4630',x,.5,z,cab);for(const x of[-1.3,-.1]){C(.3,.24,.06,'#f4f0e4',x,1.14,-1.5,cab,18);const b=Sp(.15,'#c98a4a',x,1.2,-1.5,cab);b.scale.y=.6}C(.1,.08,.24,'#d9a93a',-.7,1.23,-1.9,cab,12);
 for(const[x,c]of[[-2.9,'#2f4a6a'],[-2.2,'#8a6a3a']]){B(.7,1.25,.16,c,x,2.35,-3.35,cab);B(.3,.12,.2,'#26222e',x,3,-3.35,cab)}
 // the little girl's doll, left on the bed
 const d=G(cab);d.position.set(2.15,1.05,-.95);d.rotation.z=-.3;M(new X.ConeGeometry(.2,.42,12),'#e8a0b8',0,.05,0,d);Sp(.14,'#ffe3c4',0,.36,0,d);Sp(.14,'#a8562a',0,.42,-.09,d);for(const x of[-.05,.05])Sp(.02,'#1b1420',x,.38,.13,d);
 lampG=G(cab);lampG.position.set(-.2,4.6,-.9);C(.015,.015,.9,'#26222e',0,-.45,0,lampG,4);C(.17,.2,.42,winM,0,-1.1,0,lampG,10);C(.22,.22,.07,'#26222e',0,-.87,0,lampG,10);C(.22,.22,.07,'#26222e',0,-1.33,0,lampG,10)}
// ================= HOLD at x=160
const hold=G();hold.position.set(160,0,0);const brl=(x,y,z,p,r=0)=>{const g=G(p);g.position.set(x,y,z);g.rotation.y=r;const pts=[[.0,-.62],[.42,-.62],[.52,-.3],[.55,0],[.52,.3],[.42,.62],[0,.62]].map(q=>new X.Vector2(...q));const b=M(new X.LatheGeometry(pts,16),'#a06a40',0,0,0,g);for(const q of[-.42,.42])C(.505,.505,.09,'#4a4650',0,q,0,g,16);return g};
{const g=new X.PlaneGeometry(14,18);g.rotateX(-PI/2);M(g,deckT,0,0,-2,hold).userData.soft=1;const w=mat('#ffffff',{map:planks('#54424a','#604c54',8)});B(14,6,.3,w,0,3,-9,hold);for(const s of[-1,1])B(.3,6,18,w,s*4.6,3,-2,hold).castShadow=false;for(let i=0;i<6;i++){B(9.4,.35,.35,'#3f3036',0,5.4,-8+i*2.4,hold).castShadow=false;for(const s of[-1,1])B(.3,5.5,.3,'#3f3036',s*4.3,2.7,-8+i*2.4,hold)}
 for(let r=0;r<5;r++)for(const s of[-1,1])for(let k=0;k<2;k++){brl(s*(2+k*1.15),.62,-7.4+r*1.5,hold,r+k);brl(s*(2.1+k*1.15),1.88,-7.4+r*1.5,hold,r*2+k)}for(let i=0;i<3;i++)for(let k=0;k<3;k++)brl(-1.15+i*1.15,.62+k*1.26,-8.1,hold,i+k)}
const fum=[...Array(34)].map((_,i)=>{const m=Sp(.5,new X.MeshBasicMaterial({color:['#b8f0a0','#d6f8a8','#98dca0'][i%3],transparent:true,opacity:.2,depthWrite:false}),0,0,0);m.castShadow=false;m.userData.no=1;m.renderOrder=3;return m});
// the other ship's rail (foreground)
const dg=G();{B(9,.25,4,deckT,0,2.3,0,dg);B(9,.16,.3,'#c9a35a',0,3.25,-1.7,dg);B(9,.5,.12,'#5a3a30',0,2.75,-1.75,dg);C(.16,.2,12,'#8a6240',-2.6,8,.3,dg,10)}
const moon=(()=>{const m=new X.Mesh(new X.PlaneGeometry(26,26),new X.MeshBasicMaterial({map:ctex(256,256,g=>{const q=g.createRadialGradient(128,128,40,128,128,128);q.addColorStop(0,'rgba(220,232,255,.5)');q.addColorStop(1,'rgba(200,220,255,0)');g.fillStyle=q;g.fillRect(0,0,256,256);g.fillStyle='#f4f1dc';g.beginPath();g.arc(128,128,46,0,7);g.fill()}),transparent:true,depthWrite:false,fog:false}));m.userData.no=1;sc.add(m);return m})();
const bdP=sign([['PIRATES?',.52,180,'#a8283a']],0,0,0,1.9,.62),bdM=sign([['SEA MONSTER?',.52,108,'#2f6a5a']],0,0,0,1.9,.62);
const tent=[...Array(3)].map((_,i)=>{const pts=[...Array(9)].map((_,k)=>V(S(k*.55+i)*k*.14,k*.72-1,0));const g=G();const m=M(new X.TubeGeometry(new X.CatmullRomCurve3([...pts,V(pts[8].x+.9,pts[8].y+.4,0),V(pts[8].x+1.4,pts[8].y-.3,0)]),30,.38,10),'#4f9a7a',0,0,0,g);for(let k=1;k<8;k++)Sp(.16,'#c8f0c0',pts[k].x+.1,pts[k].y,.33,g);return g});
// ================= CAST
const cap=person(sc,1.4),sai=person(sc,1.4),sa2=person(sc,1.3),bri=person(sc,1.4),wif=person(sc,1.4),gir=person(sc,1.3);const cr=crowd(sc,8,1,4);
const item=(b,f,q=1.4)=>{const a=new Art(b,q,f);a.foot=0;const k=new Card(a,sc);cards.push(k);k.m.castShadow=false;k.do=(o,x,y,z,pp)=>{a.paint(o,FID);k.put(x,y,z,pp)};return k};const lan=item([-110,-70,110,150],o=>A.lantern(0,0,1,o.t));
const CA={kind:'keep',coat:'#2f4f7a',beard:.45,bc:'#d9d4c8',pants:'#26222e'},SA={kind:'scr',coat:'#c8a24a',hat:'#4a6a86',pants:'#3a4056',shoe:'#26222e',stache:'#6b4226'},S2={kind:'scr',coat:'#7a9a6a',hat:'#6b3a3a',pants:'#3a4056',shoe:'#26222e',skin:'#f0c39a'},BR={kind:'keep',coat:'#5a3550',beard:.35,bc:'#5a3420',pants:'#26222e'},WI={kind:'lady',skirt:'#4a6a7a',shawl:'#e0c8a0',bonnet:'#f0e6d0'},GI={kind:'dame',coat:'#d9788f',skirt:'#e893a8',lh:'#a8562a',apron:'#fffaf0'};
const FO=[{kind:'scr',coat:'#8a5a4a',hat:'#3a4a6a',pants:'#3a4056',stache:'#3a2a20'},{kind:'scr',coat:'#5a7a9a',hat:'#7a4a3a',pants:'#4a3e3a',skin:'#c98d62'},{kind:'scr',coat:'#a8a088',hat:'#4a5a4a',pants:'#3a4056',beard:.3,bc:'#8a5a3a'},{kind:'scr',coat:'#6a5a8a',hat:'#26222e',pants:'#4a4654',skin:'#f0c39a'}];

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
const L={fog:['#566a7c','#8fa3ae','#c2cdd0','#f0f4ff',1.5,1.25,[8,14,13],'#e2eaf0','#aab8c0','#56636e','#25505f','#3f7480','#dcebec',16,85],
dawn:['#4f9ad8','#a8d4ee','#ffe9c8','#fff0d0',2.1,1.5,[7,12,13],'#ffffff','#fff','#8a93a8','#1f6f9a','#3a9ac4','#eafaff',60,220],
dusk:['#2a2450','#8a4f6a','#f09a60','#ffb47a',1.5,1,[-7,9,13],'#ffe4cc','#c9808a','#4a2a4a','#2a3f66','#46608a','#ffd6b0',45,190],
night:['#05070f','#121c3c','#2a3a62','#9fb8ff',1.1,.8,[-7,13,13],'#b8c4e6','#2a3350','#0a0e1c','#0e1f3c','#1b3a62','#9fb8e0',34,170],
room:['#07060c','#0c0a14','#0c0a14','#a8b0d8',.5,.55,[4,10,12],'#eadccc','#222','#000','#123','#234','#fff',30,90]};
// name: [sky top, sky mid, horizon, sun colour, sun, ambient, sun dir, card tint, cloud, cloud glow, sea a, sea b, foam, fog near, fog far]
function light(k,cx,cy,cz){const q=L[k],u=skyT.material.uniforms,s=seaM.uniforms;u.a.value.set(q[0]);u.b.value.set(q[1]);u.d.value.set(q[2]);sun.color.set(q[3]);sun.intensity=q[4];hemi.intensity=q[5];sun.target.position.set(cx,cy,cz);sun.position.set(cx+q[6][0]*1.6,cy+q[6][1]*1.6,cz+q[6][2]*1.6);sun.target.updateMatrixWorld();tint=q[7];cloudM.color.set(q[8]);cloudM.emissive.set(q[9]);s.a.value.set(q[10]);s.b.value.set(q[11]);s.s.value.set(q[12]);sc.fog.color.set(q[2]);sc.fog.near=q[13];sc.fog.far=q[14]}
const glow=(x,y,z,i=30,d=11)=>{lamp.position.set(x,y,z);lamp.intensity=i;lamp.distance=d};
const hop=(t,f=9)=>Math.abs(S(t*f))*.09;
const moods=(t,a)=>a[Math.floor(t/.62)%a.length];
const usO=(t,o={})=>i=>({...US,t:t+i*.7,skin:skin[i%3],stache:i%3==1?'#5a3825':0,mood:'angry',look:.8,L:[-40,60],R:[70,45],front:gunF(-.12),...o}),ukO=(t,o={})=>i=>({...UK,t:t+i*.7+2,flip:1,skin:skin[(i*2)%3],stache:i%3==0?'#6b4226':0,mood:'angry',look:.8,L:[-40,60],R:[70,45],front:gunF(-.12),...o});
const ranks=(s,n)=>i=>i<n?[39+s*(2.15+Math.floor(i/6)*1.5),0,-3.8+(i%6)*1.55+Math.floor(i/6)*.5]:null;



let NT=0;const says=w=>T.words.some(x=>x[4]==w&&NT>=x[1]&&NT<Math.min(x[2],x[1]+.75));
const SPK={Captain:cap,Sailor:sai,Briggs:bri};for(const k of new Set(Object.values(SPK))){const d=k.do,ns=Object.keys(SPK).filter(n=>SPK[n]===k);k.do=(o,...a)=>d({...o,talk:ns.some(says)},...a)}
const CAPC={Captain:'#8fe0ff',Sailor:'#ffe08a',Briggs:'#ffb0c0'};
let dolly=0,seaOn=false,indoor=false;


function resetAll(){dolly=0;seaOn=true;indoor=false;seaM.uniforms.lv.value=0;seaM.uniforms.am.value=1;mc.visible=true;mc.position.set(0,0,0);mc.rotation.set(0,0,0);hdoor.rotation.y=0;whl.rotation.z=0;ghostB.visible=false;rwb.visible=false;rope.forEach(m=>m.visible=false);fum.forEach(m=>m.visible=false);dg.visible=false;moon.visible=false;bdP.visible=bdM.visible=false;tent.forEach(m=>m.visible=false);winM.color.set('#2a3040')}
const RESTORE=()=>{};const luna=(x,y,z,s=1)=>{moon.visible=true;moon.position.set(x,y,z);moon.scale.setScalar(s)};
// bob the ship; returns the deck height at x
const bob=(t,a=1,x=0,z=0)=>{const y=S(t*1.15)*.22*a,r=S(t*1.15+.9)*.028*a;mc.position.set(x,y,z);mc.rotation.set(S(t*.9)*.03*a,0,r);sails.forEach((m,i)=>{m.rotation.y=S(t*2.1+i)*.09*a;m.scale.x=1+S(t*3.3+i*1.7)*.03});return X2=>y+DK+S(r)*(X2-x)};
const turn=(t)=>whl.rotation.z=S(t*.75)*2.1+S(t*1.9)*.25;
const up=(t,q=14)=>({L:[-104,-90+S(t*q)*18],R:[104,-90-S(t*q)*18]});
const crew=(t,l,o={})=>cr.each(i=>({...FO[i],t:t+i*.8,mood:'worry',look:0,...o}),i=>l[i]?l[i]:null);
const afloat=(t,x,z,a=1)=>{rwb.visible=true;const y=.1+S(t*1.5+1)*.16*a;rwb.position.set(x,y,z);rwb.rotation.set(S(t*1.2)*.05*a,0,S(t*1.5)*.06*a);return y+.05};
const inBoat=(t,x,z,y,m,o={})=>{bri.do({...BR,t,mood:m,look:-.7,L:[-60,50],R:[60,50],...o},x+1.1,y,z-.1,{s:.8});wif.do({...WI,t:t+1,mood:m,look:-.7,L:[-34,-16],R:[34,-16]},x+.05,y,z-.2,{s:.8});gir.do({...GI,t:t+2,mood:m=='shock'?'cry':m,look:-.7,L:[-60,50],R:[60,50]},x+.55,y+.1,z+.25,{s:.5});crew(t,[[x-.85,y,z-.15,{s:.8}],[x-1.45,y,z+.1,{s:.8}]],{mood:m,look:-.7})};
const D={
hook(t){const c=wt('hook','hello'),n=wt('hook','nobody',1),b=wt('hook','but');light('fog',0,0,0);gloom=.55;if(t<c-.14||t>n-.14){bob(t,1.3);turn(t);return t<c-.14?[[-1,[13,3.4,17],[1,4,0],54,.05,[-.5,0,-.7]],[b-.12,[-8.2,4.5,5.4],[-5.9,3.3,0],50,-.05,[.06,0,-.2],0,.7]]:[[-1,[13,3.4,17],[1,4,0],54,.05,[0,0,-.3]],[n-.14,[16,2.2,9],[3,5.2,0],56,.07,[-.5,.05,-.3],0,.01]]}
 bob(t,1.3);dg.visible=true;dg.position.set(5.6,0,15.6);cap.do({...CA,t,mood:t<c+1.9?'shock':'worry',look:-.5,L:[-74,-96],R:[74,-96]},5.3,2.43,14.9);
 return[[-1,[0,3,20],[0,3,0],52,0],[c-.14,[6.2,4.2,18.3],[4.7,3.9,13.6],52,.04,[.02,0,-.12],0,.01]]},
year(t){const s=wt('year','so'),i=wt('year','i');light('fog',0,0,0);gloom=.5;const d=bob(t,1);if(t<s-.14){afloat(t,10-t*.5,11);crew(t,[[9.2-t*.5,.3,10.9,{s:.8}],[10.4-t*.5,.3,11,{s:.8}]],{mood:'worry',look:-.8});return[[-1,[17,5.5,23],[3,4.2,0],56,.05,[-.5,0,-.7]]]}
 const u=ez((t-s+.1)/.9);sai.do({...SA,t,mood:t>i-.1?'worry':'flat',look:t>i-.1?S(t*3)*.8:-.4,walk:u<1,sweat:t>i-.1,L:[-60,50],R:[74,10]},2.1,d(2.1)+(1-u)*-.9,mix(1.9,1,u));lan.do({t},2.38,d(2)+.5,1.12+(1-u)*.8,{s:.9});sa2.do({...S2,t:t+1,mood:'worry',look:.5,L:[-60,50],R:[60,50]},.9,d(.9)-(1-ez((t-s-.5)/.9))*2.2,.95);glow(2.6,DK+1.2,2,10+S(t*9),7);
 return[[-1,[3,4.5,9],[2,3.5,0],52,0],[s-.14,[1.2,4.7,7],[1.6,3.5,.4],54,-.04,[.04,0,-.2],0,.01],[i-.12,[2,4.1,4.2],[2.05,3.85,1],50,.05,[0,0,-.1],0,.4]]},
deck(t){light('fog',0,0,0);gloom=.65;const k=wt('deck','the',1),a=wt('deck','and');bob(t,1);turn(t);
 return[[-1,[5.6,6.2,8.6],[2.8,8.8,0],56,.06,[-.25,-.05,-.25]],[k-.14,[6.6,5.1,1.2],[-2,3.4,0],56,-.05,[-.35,0,.04],0,.6],[a-.1,[-4,4.2,2.6],[-6.05,3.4,0],50,.05,[-.1,0,-.14],0,.65]]},
cabin(t){indoor=true;seaOn=false;mc.visible=false;light('room',100,0,0);gloom=.6;winM.color.set('#ffcf6a');const f=wt('cabin','their'),cl2=wt('cabin','their',1),b=wt('cabin','their',2),s=wt('cabin','so');const sw=S(t*1.2)*.2;lampG.rotation.z=sw;glow(99.8+sw*1.2,3.4,-.5,18+S(t*13)*1.2,10);if(t>s-.2){sai.do({...SA,t,mood:'worry',look:S(t*3)*.8,sweat:1,L:[-60,50],R:[60,-20]},100.1,0,-.6)}
 return[[-1,[100.4,2.7,5.2],[100,1.8,-2],54,.05,[0,0,-.35]],[f-.12,[99.5,2.3,.5],[99.3,1.15,-1.7],50,-.05,[0,0,-.1],0,.45],[cl2-.12,[98.3,2.5,-.6],[97.5,2.45,-3.4],50,.05,[0,0,-.08],0,.35],[b-.12,[101.3,2.2,.7],[102.4,.95,-1.6],50,-.05,[.03,0,-.08],0,.35],[s-.14,[100,2,2.1],[100.1,1.6,-.8],50,.04,[0,0,-.1],0,.4]]},
who(t){light('dawn',0,0,0);gloom=.3;const d=bob(t,.7);winM.color.set('#ffe0a0');const g=wt('who','all'),c=wt('who','captain'),w=wt('who','his'),l=wt('who','their'),s=wt('who','seven');const gone=i=>t>g-.25+i*.07;const P3=(k,i,f)=>{if(!gone(i))f();};P3(0,1,()=>bri.do({...BR,t,mood:t>c&&t<w?'happy':'smug',look:0,L:[-60,60],R:t>c-.1&&t<w?[100,-90+S(t*12)*14]:[60,60]},1.9,d(1.9),1.1));P3(0,3,()=>wif.do({...WI,t:t+1,mood:'happy',look:0,L:[-50,50],R:t>w-.1&&t<l?[100,-80+S(t*12)*14]:[50,50]},2.95,d(3),1));P3(0,2,()=>gir.do({...GI,t:t+2,mood:'happy',look:0,...(t>l-.1?up(t,13):{L:[-60,60],R:[60,60]})},2.45,d(2.4)+(t>l?hop(t,9):0),1.6,{s:.56}));
 cr.each(i=>({...FO[i],t:t+i*.8,mood:'happy',look:0,L:[-60,60],R:t>s-.1?[98,-80+S(t*12+i)*14]:[60,60]}),i=>{if(i>6||gone(i+2))return null;const x=[.95,3.95,.3,4.6,1.45,3.4,2.45][i],z=[.6,.55,-.15,-.2,-.45,-.5,-.6][i];return[x,d(x)+(i>3?.32:0),z]});if(t>g-.3&&t<g+.4)flash=Math.exp(-Math.pow((t-g)*9,2))*.3;if(t>g)gloom=.75;
 return[[-1,[2.5,5,9.2],[2.45,3.65,0],54,.04,[0,0,-.3]],[c-.14,[2.4,4.1,5.2],[2.4,3.6,1],50,-.04,[0,0,-.06],0,.5],[s-.14,[2.45,4.6,7.2],[2.45,3.7,0],54,.03,[0,0,-.1],0,.4]]},
clue(t){light('fog',0,0,0);gloom=.5;bob(t,.8);turn(t);const l=wt('clue','the');ghostB.visible=t>l-.12;ghostB.scale.setScalar(Math.max(.01,pop((t-l+.12)/.25)));ghostB.position.y=DK+.85+S(t*3)*.06;
 return[[-1,[-4,8,20],[-.5,5,0],56,.05,[-.7,-.15,-.5]],[l-.25,[7.4,5.6,7.4],[4.7,3.4,0],50,-.06,[-.1,0,-.14],0,.55]]},
why(t){light('fog',0,0,0);gloom=.5;const n=wt('why','no'),m=wt('why','sea'),c=wt('why','come');const d=bob(t,.8);if(t>n-.14&&t<m-.55){indoor=true;seaOn=false;mc.visible=false;light('room',160,0,0);glow(160,3.4,1.5,24,13);return[[-1,[160,2.6,5],[160,1.6,-5],54,0],[n-.14,[160.6,2.6,5.4],[160,1.7,-5],54,-.04,[-.1,0,-.45],0,.01]]}
 const sm=t>m-.55;sai.do({...SA,t,mood:t>c-.1?'sad':sm?'shock':'worry',look:0,...(sm&&t<c?up(t,15):{L:[-60,50],R:[60,-20]})},2.1,d(2.1)+(sm&&t<c?hop(t,12)*.5:0),1.1);if(!sm){bdP.visible=true;bdP.position.set(2.1,DK+2.75+S(t*2)*.04,2.7);bdP.scale.setScalar(Math.max(.01,pop((t-.15)/.2))*.72)}else{bdM.visible=t>m-.1;bdM.position.set(2.1,DK+2.95+S(t*2)*.04,2.7);bdM.scale.setScalar(Math.max(.01,pop((t-m+.1)/.2)));const u=ez((t-m+.35)/.5)*(1-ez((t-c)/.5));tent.forEach((g,i)=>{g.visible=u>.01;g.position.set([-.1,4.3,2.6][i],mix(-5,1.3+i*.3,u),[-3.4,-3.6,-4.6][i]);g.rotation.z=S(t*2.2+i*2)*.14;g.rotation.y=i==1?PI:0})}
 return[[-1,[2.1,4.3,5.4],[2.1,4.05,.9],50,.04,[0,0,-.1]],[m-.55,[2.2,4.6,7],[2.1,4.3,0],54,-.05,[0,0,-.12],0,.01]]},
barrels(t){indoor=true;seaOn=false;mc.visible=false;light('room',160,0,0);gloom=.55;const u=wt('barrels','under'),s=wt('barrels','some');glow(160+S(t*1.2)*.5,3.6,1,22,13);if(t>s-.2){const k=cl((t-s+.2)/2.2);fum.forEach((m,i)=>{m.visible=true;const q=(t*.22+rnd(i))%1;m.position.set(160+(rnd(i+3)-.5)*6.4+S(t+i)*.3,.3+q*3.8,-6.6+rnd(i+5)*6.6);m.scale.setScalar((.6+rnd(i+8)*1.5)*S(q*PI)*k+.01)})}
 return[[-1,[161,2.3,2.4],[159.6,1.5,-5],52,.05,[-.08,0,-.25]],[u-.1,[159.8,3.2,5.6],[160,1.6,-5],56,-.05,[0,-.03,-.4],0,.6],[s-.14,[160.2,1.6,1.4],[161,1.5,-5],54,.06,[-.1,.05,-.25],0,.6]]},
boat(t){light('dusk',0,0,0);gloom=.5;const d=bob(t,1.2);const e=wt('boat','everybody'),bl=wt('boat','blow');const y=t>e-.12;shk(.12,.02);fum.forEach((m,i)=>{if(i>18)return;m.visible=true;const q=(t*.45+rnd(i))%1;m.position.set(4.6+(rnd(i+3)-.5)*1.3,DK+.3+q*3.4,(rnd(i+5)-.5)*1.2);m.scale.setScalar((.5+rnd(i+8)*.8)*S(q*PI)+.01)});bri.do({...BR,t,mood:y?'shock':'worry',look:y?0:.8,sweat:1,...(y?{L:[-118,-60+S(t*15)*16],R:[104,-96]}:{L:[-58,-52],R:[58,-52]})},2.2,d(2.2)+(y?hop(t,11)*.5:0),1.1);if(y){wif.do({...WI,t:t+1,mood:'shock',look:-.5,walk:1,L:[-58,-52],R:[58,-52]},3.3-(t-e)*.35,d(3),.5);gir.do({...GI,t:t+2,mood:'cry',look:-.5,walk:1,...up(t)},2.95-(t-e)*.35,d(2.9),1.75,{s:.56});crew(t,[[1-(t-e)*.9,d(0),.9,{}],[.1-(t-e)*.9,d(0),1.1,{}],[4.2-(t-e)*.6,d(4),.2,{}]],{mood:'shock',walk:1,look:-.8,...up(t,16)})}
 return[[-1,[3.1,4.7,6.4],[3.1,3.9,.6],52,.05,[0,0,-.18]],[bl-.1,[2.4,4.15,4.4],[2.4,3.8,1],50,-.05,[0,0,-.1],0,.35],[e-.12,[2.2,4.5,6.3],[2.1,3.75,.8],54,.06,[0,0,-.12],0,.3]]},
wait(t){light('dusk',0,0,0);gloom=.55;const r=wt('wait','and'),b=wt('wait','broke');bob(t,1.3);const br=t>b-.05,q=Math.max(0,t-b+.05);const rx=-13.5-q*.9,rz=4.5+q*.3,y=afloat(t,rx,rz,1.3);inBoat(t,rx,rz,y,br?'shock':'worry',br?{L:[-104,-90],R:[104,-90]}:{});const A1=[-8.1,3,1.2],B1=[rx+2.6,.95,rz];if(!br)ropeTo(A1,B1,.55+S(t*2)*.2);else if(q<1.6)ropeTo(A1,[mix(-10.8,-8.4,ez(q/.6)),mix(1.6,.2,ez(q/.6)),mix(2.8,1.4,ez(q/.6))],.1);
 return[[-1,[-14,6,17],[-9.5,2.6,1.5],56,.05,[.1,-.1,-.4]],[r-.14,[-12.2,2.7,9],[-10.6,1.6,2.8],50,-.06,[0,0,-.3],0,.5],[b+.05,[-13.6,2.3,9.3],[-13.5,1.35,4.5],52,.05,[-.5,0,0],0,.35]]},
gone(t){light('night',0,0,-10);gloom=.6;const a=wt('gone','and');const x=6+t*1.5;bob(t,1.2,x,-16-t*1.6);turn(t);luna(-4,22,-90,1.5);const y=afloat(t,-.5,6,1.2);inBoat(t,-.5,6,y,t<a?'shock':'sad',t<a?{L:[-104,-90+S(t*12)*16],R:[104,-90-S(t*12)*16],look:.6}:{look:.5});glow(-.3,2.3,8.2,9,7);
 return[[-1,[-1.6,3.6,15],[1.5,3,-4],54,.05,[.05,0,-.15]],[a-.14,[-1,7,18],[0,3.2,-4],54,-.04,[0,.55,.9],0,.9]]},
end(t){light('night',0,0,0);gloom=.65;const s=wt('end','so'),y=wt('end','stay'),c=wt('end','class'),z=c+.75;const d=bob(t,1);turn(t>z?z:t);luna(-10,24,-70,1.3);if(t<s-.14)return[[-1,[15,3.2,17],[1.5,4.6,0],56,.05,[-.6,.05,-.5]]];
 hdoor.rotation.y=t>z?-ez((t-z)/.5)*1.9:0;if(t>z)winM.color.set('#ffcf6a');glow(t>z+.1?-1.2:1.4,DK+1.3,t>z+.1?1.2:2.4,t>z+.1?22:10,8);const run=t-z-.75,w=run>0;const sx=w?1.1+run*3.2:1.1;const jy=w?S(Math.min(1,run/.9)*PI)*1.5-Math.max(0,run-.6)*4:0;sai.do({...SA,t,mood:t<y?'worry':t<z?'smug':'shock',look:t<z?S(t*2)*.6:-.9,run:w,sweat:t<y,...(t>z+.1?up(t,17):{L:[-60,50],R:[74,10]})},sx,d(1.1)+jy,1.2+(w?run*2:0));if(t<z)lan.do({t},1.38,d(1.1)+.5,1.32,{s:.9});if(t>z)shk(t-z-.4,.05);
 return[[-1,[1.2,4.6,7],[.9,3.6,0],52,0],[s-.14,[1.4,4.6,7],[.7,3.6,.2],54,.04,[-.05,0,-.2],0,.01],[y-.12,[1.1,4.1,4.3],[1,3.8,1],50,-.05,[0,0,-.1],0,.4],[c-.1,[.6,4.5,7],[.2,3.6,.2],54,.04,[0,0,-.1],0,.45]]}};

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
window.frame=(n,q=.93)=>{const t=n/30;let i=order.findIndex(s=>t<s[2]);if(i<0)i=order.length-1;const s=order[i],hard=(a)=>['cabin','who','clue','barrels','boat','gone','end'].includes(a);oc2.globalAlpha=1;
 const next=order[i+1],a=s[1],b=s[2];
 if(next&&t>b-DIS&&!hard(next[0])){oc2.drawImage(renderShot(s[0],t-a),0,0,W,H);oc2.globalAlpha=.5*ez((t-(b-DIS))/DIS);oc2.drawImage(renderShot(next[0],t-next[1]),0,0,W,H)}
 else if(i&&t<a+DIS&&!hard(s[0])){oc2.drawImage(renderShot(order[i-1][0],t-order[i-1][1]),0,0,W,H);oc2.globalAlpha=.5+.5*ez((t-a)/DIS);oc2.drawImage(renderShot(s[0],t-a),0,0,W,H)}
 else oc2.drawImage(renderShot(s[0],t-a),0,0,W,H);
 oc2.globalAlpha=1;weather(t);if(window.after)after(oc2,t,s[0],t-a);caps(t);return outC.toDataURL('image/jpeg',q)};
