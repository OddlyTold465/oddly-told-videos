let c;export const setC=x=>{c=x};export const INK='#1b1420';
const S=Math.sin,PI=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k;
const ez=x=>{x=cl(x);return x*x*(3-2*x)},pop=x=>{x=cl(x);return x==0?0:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2)};
const rnd=n=>{let x=S(n*127.1+3.3)*43758.5453;return x-Math.floor(x)};
function at(x,y,s,r,f){c.save();c.translate(x,y);c.rotate(r||0);Array.isArray(s)?c.scale(s[0],s[1]):c.scale(s,s);f();c.restore()}
function P(f,fill,lw=9,st=INK){c.beginPath();f();if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=st;c.lineJoin=c.lineCap='round';c.stroke()}}
const poly=(a,fill,lw,st)=>P(()=>{a.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath()},fill,lw,st);
const line=(a,lw=9,st=INK)=>P(()=>a.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)),null,lw,st);
const el=(x,y,a,b,fill,lw,r=0)=>P(()=>c.ellipse(x,y,a,b,r,0,7),fill,lw);
const box=(x,y,w,h,r,fill,lw)=>P(()=>c.roundRect(x,y,w,h,r),fill,lw);
const grad=(y0,y1,...cs)=>{let g=c.createLinearGradient(0,y0,0,y1);cs.forEach((k,i)=>g.addColorStop(i/(cs.length-1),k));return g};
function txt(s,x,y,sz,fill,o={}){c.font=`900 ${sz}px ${o.f||'Inter'}`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';if(o.st){c.lineWidth=o.lw||sz*.22;c.strokeStyle=o.st;c.strokeText(s,x,y)}c.fillStyle=fill;c.fillText(s,x,y)}
// shade the inside of a shape on its right side
function shade(f,dx=-22,a=.16){c.save();c.beginPath();f();c.clip();c.beginPath();c.rect(-4000,-4000,8000,8000);c.translate(dx,-10);f();c.fillStyle=`rgba(30,10,60,${a})`;c.fill('evenodd');c.restore()}
function cam(z,x,y,f){c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-x,-y);f();c.restore()}
function sky(a,b,d){c.fillStyle=grad(0,1500,a,b,d||b);c.fillRect(-600,-600,W+1200,H+1200)}
function cloud(x,y,s,al=1){c.save();c.globalAlpha=al;at(x,y,s,0,()=>{const f=()=>{for(const[a,b,r]of[[-110,10,55],[-45,-25,75],[45,-15,65],[115,15,48]]){c.moveTo(a+r,b);c.arc(a,b,r,0,7)}c.rect(-115,10,235,54)};c.beginPath();f();c.fillStyle='#fff';c.fill();c.beginPath();c.roundRect(-140,38,280,28,14);c.fillStyle='rgba(120,140,200,.25)';c.fill()});c.restore()}
function hill(y,amp,col,seed,lw=9){P(()=>{c.moveTo(-600,H+600);for(let x=-600;x<=W+600;x+=30)c.lineTo(x,y+S(x/210+seed)*amp+S(x/97+seed*2)*amp*.3);c.lineTo(W+600,H+600);c.closePath()},col,lw)}
function grass(y0,y1,n,col,seed){for(let i=0;i<n;i++){let x=-200+rnd(i+seed)*(W+400),y=y0+rnd(i*3+seed)*(y1-y0),s=.6+(y-y0)/(y1-y0);line([[x-9*s,y-15*s],[x,y],[x+2,y-22*s],[x,y],[x+12*s,y-13*s]],5*s,col)}}
function tree(x,y,s,t=0){at(x,y,s,S(t+x)*.015,()=>{box(-14,-60,28,70,4,'#7a4a2e',8);[[0,-90,95],[0,-160,78],[0,-225,56]].forEach(([a,b,w],i)=>{poly([[-w,b+45],[0,b-75],[w,b+45]],['#1f6b4c','#26805a','#2f9869'][i],8);poly([[10,b+40],[4,b-60],[w-14,b+40]],'rgba(10,20,60,.18)',0)})})}
function flag(x,y,s,k,t,r=0){at(x,y,s,r,()=>{box(-7,-430,14,440,6,'#8b5a35',7);el(0,-438,14,14,'#ffc83d',6);const w=270,h=165,n=18;c.save();
 const wave=(u)=>S(u*5-t*6)*11*u;const o=()=>{for(let i=0;i<=n;i++)c.lineTo(7+w*i/n,-420+wave(i/n));for(let i=n;i>=0;i--)c.lineTo(7+w*i/n,-420+h+wave(i/n));c.closePath()};
 c.beginPath();o();c.clip();
 for(let i=0;i<n;i++){c.save();c.beginPath();c.rect(7+w*i/n-.5,-460,w/n+1.5,300);c.clip();c.translate(7,-420+wave((i+.5)/n));
  if(k=='us'){for(let j=0;j<9;j++){c.fillStyle=j%2?'#fff6e8':'#d6283c';c.fillRect(0,j*h/9-(j?0:20),w,h/9+1+(j==8?20:0))}c.fillStyle='#273a85';c.fillRect(0,-20,w*.45,h*5/9+20);c.fillStyle='#fff';for(let a=0;a<5;a++)for(let b=0;b<4;b++){c.beginPath();c.arc(14+a*23,12+b*22,5,0,7);c.fill()}}
  else{c.fillStyle='#273a85';c.fillRect(0,-20,w,h+40);const d=(lw,s)=>{c.strokeStyle=s;c.lineWidth=lw;c.beginPath();c.moveTo(0,0);c.lineTo(w,h);c.moveTo(w,0);c.lineTo(0,h);c.stroke()};d(34,'#fff6e8');d(12,'#d6283c');const e=(lw,s)=>{c.fillStyle=s;c.fillRect(w/2-lw/2,-20,lw,h+40);c.fillRect(0,h/2-lw/2,w,lw)};e(52,'#fff6e8');e(30,'#d6283c')}
  c.fillStyle=`rgba(20,0,60,${.13+.13*S((i/n)*5-t*6+1)})`;c.fillRect(0,-40,w,h+80);c.restore()}
 c.restore();P(o,null,8)})}
function pig(x,y,s,o={}){const t=o.t||0,b=S(t*7)*4;at(x,y,s,o.r||0,()=>{
 for(const[lx,q]of[[-95,0],[-50,1.5],[60,3],[105,4.5]]){let a=o.walk?S(t*14+q)*18:0;box(lx-19+a,55,38,75,10,'#57505f',9);box(lx-19+a,100,38,32,6,'#f3e9dc',7)}
 P(()=>{c.moveTo(-160,-20);c.bezierCurveTo(-215,-30,-205,-85,-175,-70);c.bezierCurveTo(-150,-55,-190,-30,-212,-58)},null,10,'#57505f');
 const B=()=>c.ellipse(0,b*.5,170,115+b,0,0,7);P(B,'#5f586a',10);shade(B,-18);
 at(130,-55+b,1,(o.nod||0),()=>{
  poly([[-72,-62],[-70,-138],[-18,-88]],'#4d4656',9);poly([[72,-62],[70,-138],[18,-88]],'#4d4656',9);
  const F=()=>c.ellipse(0,0,102,92,0,0,7);P(F,'#6b6378',10);shade(F,-14);if(o.shine)el(-10,-60,40,14,'rgba(255,255,255,.16)',0);
  el(-62,28,17,11,'rgba(240,90,120,.45)',0);el(68,28,17,11,'rgba(240,90,120,.45)',0);
  const bl=o.shut||(t%2.6)<.12||o.dead;for(const e of[-38,40]){if(o.happy||bl)P(()=>c.arc(e,-14,14,o.dead?0:PI,o.dead?PI:2*PI),null,8);else{el(e,-18,17,21,'#fff',6);el(e+(o.look||0)*7,-16,8,11,INK,0);el(e+(o.look||0)*7+3,-21,3,4,'#fff',0)}}
  if(o.sus){line([[-60,-46],[-18,-40]],9);line([[62,-46],[20,-40]],9)}
  el(2,24,43,31,'#ff9db4',8);el(-13,24,7,11,'#8a3a52',0);el(17,24,7,11,'#8a3a52',0);
  const m=o.chew?Math.abs(S(t*16))*13:4;P(()=>{c.moveTo(-24,60);c.quadraticCurveTo(2,72+m,28,60)},m>7?'#8a2a42':null,8);
  if(o.chew){for(let i=0;i<5;i++){const q=(t*2.2+i/5)%1;el(-30+i*16+(i-2)*q*40,66+q*110-60*q*(1-q),7,6,'#d9a45b',4)}}
 })})}
function man(x,y,s,o={}){const t=o.t||0,b=S(t*5+x)*5,m=o.mood||'flat';at(x,y,[s*(o.flip?-1:1),s],o.r||0,()=>{
 const co=o.coat||'#2c4a9e',sk=o.skin||'#ffe3c4';
 for(const q of[-1,1]){let a=o.walk?S(t*13+(q>0?PI:0))*30:0,u=o.walk?Math.max(0,S(t*13+1+(q>0?PI:0)))*26:0;line([[q*32,130],[q*34+a*.6,190],[q*34+a,245-u]],28);line([[q*32,130],[q*34+a*.6,190],[q*34+a,235-u]],13,o.pants||'#e8e2d2');box(q*34+a-22,235-u,54,24,10,'#3a2530',7)}
 const B=()=>{c.moveTo(-72,150);c.bezierCurveTo(-92,30,-66,-38,0,-42);c.bezierCurveTo(66,-38,92,30,72,150);c.closePath()};
 P(B,co,10);shade(B,-20);
 if(o.kind=='kai'){line([[-60,0],[50,110]],26,'#c8283a');for(const q of[-1,1])box(q*66-34,-34,68,22,9,'#ffc83d',7);el(30,30,16,16,'#ffc83d',6);el(30,70,16,16,'#e8e2d2',6)}
 if(o.kind=='sol'){line([[-52,-15],[52,118]],16,'#fff3dc');line([[52,-15],[-52,118]],16,'#fff3dc');box(-72,108,144,20,3,'#3a2530',6);box(-13,104,26,26,4,'#ffc83d',5)}
 else if(o.kind=='adm'){for(let i=0;i<4;i++){el(-22,0+i*34,8,8,'#ffc83d',5);el(22,0+i*34,8,8,'#ffc83d',5)}for(const q of[-1,1]){box(q*66-34,-34,68,22,9,'#ffc83d',7);for(let i=0;i<5;i++)line([[q*66-26+i*13,-12],[q*66-26+i*13,6]],7,'#e0a21e')}}
 else if(o.kind=='farm'){box(-44,50,88,96,8,'#4c6fa8',7);line([[-40,52],[-46,-14]],14,'#4c6fa8');line([[40,52],[46,-14]],14,'#4c6fa8')}
 else if(o.kind=='gent'){poly([[-22,-36],[22,-36],[0,50]],'#fff3dc',7);poly([[-9,-24],[9,-24],[12,20],[0,36],[-12,20]],'#c02a3a',5)}
 const arm=(h,q)=>{if(!h)return;const ax=q*66,ay=8,mx=(ax+h[0])/2+q*24,my=(ay+h[1])/2+18;const f=()=>{c.moveTo(ax,ay);c.quadraticCurveTo(mx,my,h[0],h[1])};P(f,null,36);P(f,null,20,co);el(h[0],h[1],19,19,sk,8)};
 const L=o.L===undefined?[-92,110+b]:o.L,R=o.R===undefined?[92,110-b]:o.R;
 if(o.behind)o.behind();arm(L,-1);
 at(0,-135+b,1,(o.tilt||0),()=>{
  const F=()=>c.ellipse(0,0,112,104,0,0,7);P(F,sk,11);shade(F,-18,.13);
  if(o.beard){const k=o.beard;P(()=>{c.moveTo(-100,20);c.quadraticCurveTo(-96,90+90*k,0,104+150*k);c.quadraticCurveTo(96,90+90*k,100,20);c.quadraticCurveTo(50,40,0,34);c.quadraticCurveTo(-50,40,-100,20)},o.bc||'#a8683a',9)}
  const lk=(o.look||0)*9,bl=((t+x*.013)%2.9)<.11;
  for(const e of[-36,42]){if(bl||m=='smug')line([[e-15,-6],[e+15,-6]],9);else{const g=m=='shock'?1.45:1;el(e+4,-8,17*g,21*g,'#fff',6);el(e+4+lk,-6,8,10,INK,0)}}
  const by={angry:[-18,10],shock:[-14,-14],flat:[-4,-4],smug:[-4,-4],sad:[8,-12],happy:[-12,-12]}[m]||[-4,-4];const Y=m=='shock'?-46:-36;
  line([[-60,Y+by[0]],[-16,Y+by[1]]],11);line([[66,Y+by[0]],[24,Y+by[1]]],11);
  const mt=o.talk?Math.abs(S(t*17))*.8+.2:0;
  if(o.talk)P(()=>c.ellipse(4,46,m=='angry'?34:24,6+20*mt,0,0,7),'#7a1f33',8);
  else if(m=='shock')el(4,50,15,20,'#7a1f33',8);
  else if(m=='angry'||m=='sad')P(()=>{c.moveTo(-22,56);c.quadraticCurveTo(4,36,30,56)},null,9);
  else if(m=='happy'||m=='smug')P(()=>{c.moveTo(-24,40);c.quadraticCurveTo(4,64,32,40)},null,9);
  else line([[-20,48],[28,48]],9);
  if(o.stache){P(()=>{c.moveTo(4,24);c.bezierCurveTo(-30,10,-50,34,-72,20);c.bezierCurveTo(-60,52,-20,48,4,34);c.bezierCurveTo(28,48,68,52,80,20);c.bezierCurveTo(58,34,38,10,4,24)},o.stache,7)}
  if(m=='sweat'||o.sweat){const q=(t*.8)%1;P(()=>{const X=-92,V=-40+q*70;c.moveTo(X,V-22);c.quadraticCurveTo(X+20,V+12,X,V+14);c.quadraticCurveTo(X-20,V+12,X,V-22)},'#7fd6ff',6)}
  if(m=='angry'&&o.red)el(0,0,106,98,'rgba(255,40,40,.2)',0);
  if(!o.nohat){
  if(o.kind=='sol'){if(o.brit){P(()=>c.roundRect(-74,-205,148,142,[16,16,6,6]),'#26222e',10);box(-22,-168,44,48,8,'#ffc83d',7);P(()=>c.ellipse(0,-64,94,17,0,0,7),'#3a2530',8);el(0,-222,20,28,'#d6283c',8)}
    else{P(()=>{c.moveTo(-88,-58);c.lineTo(-66,-146);c.quadraticCurveTo(10,-172,58,-128);c.lineTo(88,-58);c.closePath()},'#28407f',10);P(()=>c.ellipse(26,-58,86,17,.04,0,7),'#26222e',8);box(-20,-114,46,30,6,'#ffc83d',6)}}
  if(o.kind=='kai'){P(()=>{c.moveTo(-96,-52);c.bezierCurveTo(-100,-190,100,-190,96,-52);c.closePath()},'#2a2433',10);poly([[-12,-150],[0,-250],[12,-150]],'#ffc83d',7);box(-100,-70,200,22,8,'#ffc83d',7);el(0,-112,24,24,'#ffc83d',7)}
  if(o.kind=='adm'){P(()=>{c.moveTo(-168,-58);c.quadraticCurveTo(-90,-190,0,-196);c.quadraticCurveTo(90,-190,168,-58);c.quadraticCurveTo(0,-104,-168,-58)},'#1f2b57',10);P(()=>{c.moveTo(-146,-74);c.quadraticCurveTo(0,-118,146,-74)},null,9,'#ffc83d');el(0,-140,22,22,'#ffc83d',7)}
  if(o.kind=='farm'){P(()=>{c.moveTo(-68,-66);c.quadraticCurveTo(-62,-170,0,-152);c.quadraticCurveTo(62,-170,68,-66)},'#e2b45a',10);P(()=>c.ellipse(0,-64,152,25,0,0,7),'#f0c76c',10);line([[-60,-88],[60,-88]],15,'#b5432f')}
  if(o.kind=='gent'){P(()=>c.roundRect(-70,-228,140,166,8),'#2a2433',10);box(-68,-104,136,26,0,'#c02a3a',6);P(()=>c.ellipse(0,-64,116,19,0,0,7),'#2a2433',9)}}
 });
 if(o.front)o.front();arm(R,1)})}
function gun(x,y,r,s=1){at(x,y,s,r,()=>{poly([[-150,8],[-60,-10],[-50,14],[-140,52]],'#8b5a35',8);box(-70,-12,120,22,6,'#8b5a35',8);box(-20,-14,240,13,4,'#6d7486',7)})}
function puff(x,y,s,k,col='#fff'){c.save();c.globalAlpha=cl(1.5-k*1.5);for(let i=0;i<9;i++){const a=i*.7+rnd(i)*.5,d=(40+rnd(i+9)*70)*ez(k*1.6)*s;el(x+Math.cos(a)*d,y+S(a)*d*.7-k*40*s,(26+rnd(i+3)*30)*s*(.6+k),(26+rnd(i+3)*30)*s*(.6+k),col,6*s)}c.restore()}

export{S,PI,cl,mix,ez,pop,rnd,at,P,poly,line,el,box,txt,man,pig,gun,puff,shade};
