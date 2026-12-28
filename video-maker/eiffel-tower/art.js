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
 for(const q of[-1,1]){const ws=o.run?17:13,wa=o.run?50:30;let a=o.walk||o.run?S(t*ws+(q>0?PI:0))*wa:0,u=o.walk||o.run?Math.max(0,S(t*ws+1+(q>0?PI:0)))*(o.run?48:26):0;line([[q*32,130],[q*34+a*.6,190],[q*34+a,245-u]],28);line([[q*32,130],[q*34+a*.6,190],[q*34+a,235-u]],13,o.pants||'#e8e2d2');if(o.shorts){line([[q*32,130],[q*33+a*.45,180]],44);line([[q*32,130],[q*33+a*.45,177]],28,o.shorts)}box(q*34+a-22,235-u,54,24,10,o.shoe||'#3a2530',7)}
 const B=()=>{c.moveTo(-72,150);c.bezierCurveTo(-92,30,-66,-38,0,-42);c.bezierCurveTo(66,-38,92,30,72,150);c.closePath()};
 P(B,co,10);shade(B,-20);
 if(o.kind=='kai'){line([[-60,0],[50,110]],26,'#c8283a');for(const q of[-1,1])box(q*66-34,-34,68,22,9,'#ffc83d',7);el(30,30,16,16,'#ffc83d',6);el(30,70,16,16,'#e8e2d2',6)}
 if(o.kind=='sol'){line([[-52,-15],[52,118]],16,'#fff3dc');line([[52,-15],[-52,118]],16,'#fff3dc');box(-72,108,144,20,3,'#3a2530',6);box(-13,104,26,26,4,'#ffc83d',5)}
 else if(o.kind=='adm'){for(let i=0;i<4;i++){el(-22,0+i*34,8,8,'#ffc83d',5);el(22,0+i*34,8,8,'#ffc83d',5)}for(const q of[-1,1]){box(q*66-34,-34,68,22,9,'#ffc83d',7);for(let i=0;i<5;i++)line([[q*66-26+i*13,-12],[q*66-26+i*13,6]],7,'#e0a21e')}}
 else if(o.kind=='farm'){box(-44,50,88,96,8,'#4c6fa8',7);line([[-40,52],[-46,-14]],14,'#4c6fa8');line([[40,52],[46,-14]],14,'#4c6fa8')}
 else if(o.kind=='gent'){poly([[-22,-36],[22,-36],[0,50]],'#fff3dc',7);poly([[-9,-24],[9,-24],[12,20],[0,36],[-12,20]],'#c02a3a',5)}
 if(o.kind=='run'){box(-40,30,84,66,8,'#fffaf0',7);at(2,65,[o.flip?-1:1,1],0,()=>txt(String(o.num||7),0,0,54,'#d6283c'))}
 if(o.kind=='felix'){poly([[-30,-38],[0,8],[30,-38]],'#f3e3c0',7);for(let i=0;i<3;i++)el(0,34+i*32,6,6,'#fff3dc',4);if(o.bag){line([[-50,-20],[66,100]],18,'#8b5a35');box(28,84,92,74,10,'#a86d42',8);line([[32,92],[74,122],[116,92]],7)}}
 if(o.kind=='vic'){poly([[-26,-38],[28,-38],[0,72]],'#fffaf0',7);poly([[-22,-26],[0,-16],[22,-26],[22,-4],[0,-14],[-22,-4]],'#c02a3a',6);line([[-28,-38],[0,74]],8);line([[30,-38],[0,74]],8);for(const y of[92,118])el(0,y,6,6,'#ffc83d',4);if(o.sash){line([[-60,-14],[66,128]],38);line([[-60,-14],[66,128]],24,'#2c55b0');el(30,86,24,24,'#ffc83d',7);at(30,87,[o.flip?-1:1,1],0,()=>txt('GOV',0,0,17,INK))}}
 if(o.kind=='and'){for(let i=-2;i<=2;i++)line([[i*27,-20+Math.abs(i)*12],[i*30,142]],5,'rgba(60,20,20,.35)');poly([[-24,-38],[26,-38],[0,26]],'#fff3dc',7);poly([[-7,-26],[9,-26],[14,18],[0,34],[-12,18]],'#2f7f74',5);line([[-64,70],[0,84],[64,70]],8,'#ffc83d')}
 if(o.kind=='scr'){box(-48,26,96,112,8,'#8a6a4a',7);line([[-42,28],[-46,-14]],12,'#8a6a4a');line([[42,28],[46,-14]],12,'#8a6a4a')}
 if(o.kind=='cop'){line([[-74,110],[74,110]],16,'#1a1420');box(-13,98,26,24,4,'#ffc83d',5);for(let i=0;i<3;i++)el(0,-8+i*36,8,8,'#ffc83d',4)}
 if(o.kind=='cap'){for(let i=-3;i<=3;i++)line([[i*20,-24+Math.abs(i)*9],[i*23,142]],3,'rgba(255,255,255,.4)');poly([[-26,-38],[28,-38],[0,54]],'#fffaf0',7);poly([[-9,-26],[11,-26],[14,26],[0,42],[-12,26]],'#c02a3a',5);el(46,18,13,13,'#ff8fa3',5)}
 if(o.stripes){for(let i=0;i<4;i++)line([[-74,2+i*40],[74,2+i*40]],17,'#26222e')}
 if(o.wreath)P(()=>c.arc(0,0,78,.25,PI-.25),null,20,'#2f9869'),[...Array(9)].forEach((_,i)=>{const z=.25+i*(PI-.5)/8;el(Math.cos(z)*78,S(z)*78,16,8,'#49b87f',4,z+(i%2?.6:-.6))});if(o.medal){line([[-34,-30],[0,58],[34,-30]],12,'#d6283c');el(0,74,30,30,'#ffc83d',8);txt('1',0,76,36,'#a86d12')}
 const arm=(h,q)=>{if(!h)return;const ax=q*66,ay=8,mx=(ax+h[0])/2+q*24,my=(ay+h[1])/2+18;const f=()=>{c.moveTo(ax,ay);c.quadraticCurveTo(mx,my,h[0],h[1])};P(f,null,36);P(f,null,20,o.sleeve||co);el(h[0],h[1],19,19,sk,8)};
 const L=o.L===undefined?[-92,110+b]:o.L,R=o.R===undefined?[92,110-b]:o.R;
 if(o.behind)o.behind();arm(L,-1);
 at(0,-135+b,1,(o.tilt||0),()=>{
  const F=()=>c.ellipse(0,0,112,104,0,0,7);P(F,sk,11);shade(F,-18,.13);
  if(o.beard){const k=o.beard;P(()=>{c.moveTo(-100,20);c.quadraticCurveTo(-96,90+90*k,0,104+150*k);c.quadraticCurveTo(96,90+90*k,100,20);c.quadraticCurveTo(50,40,0,34);c.quadraticCurveTo(-50,40,-100,20)},o.bc||'#a8683a',9)}
  if(o.sick)el(0,0,106,98,'rgba(90,190,60,.42)',0);
  const lk=(o.look||0)*9,bl=((t+x*.013)%2.9)<.11;
  for(const e of[-36,42]){if(m=='dizzy'){P(()=>{for(let i=0;i<=26;i++){const z=i*.55+t*7,q=i*.95;i?c.lineTo(e+4+Math.cos(z)*q,-8+S(z)*q):c.moveTo(e+4,-8)}},null,6)}else if(bl||m=='smug'||m=='sleep')line([[e-15,-6],[e+15,-6]],9);else{const g=m=='shock'?1.45:1;el(e+4,-8,17*g,21*g,'#fff',6);el(e+4+lk,-6,8,10,INK,0)}}
  const by={angry:[-18,10],shock:[-14,-14],flat:[-4,-4],smug:[-4,-4],sad:[8,-12],happy:[-12,-12]}[m]||[-4,-4];const Y=m=='shock'?-46:-36;
  line([[-60,Y+by[0]],[-16,Y+by[1]]],11);line([[66,Y+by[0]],[24,Y+by[1]]],11);
  const mt=o.talk?Math.abs(S(t*17))*.8+.2:0;
  if(o.tongue){P(()=>c.ellipse(4,46,28,14,0,0,7),'#7a1f33',8);P(()=>c.roundRect(-8,44,28,44+S(t*17)*5,14),'#ff8fa3',7)}
  else if(m=='dizzy')P(()=>{c.moveTo(-34,52);for(let i=1;i<=6;i++)c.lineTo(-34+i*12,52+(i%2?-9:7))},null,9);
  else if(m=='sleep')el(4,48,11+S(t*3)*4,9+S(t*3)*4,'#7a1f33',7);
  else if(o.talk)P(()=>c.ellipse(4,46,m=='angry'?34:24,6+20*mt,0,0,7),'#7a1f33',8);
  else if(m=='shock')el(4,50,15,20,'#7a1f33',8);
  else if(m=='angry'||m=='sad')P(()=>{c.moveTo(-22,56);c.quadraticCurveTo(4,36,30,56)},null,9);
  else if(m=='happy'||m=='smug')P(()=>{c.moveTo(-24,40);c.quadraticCurveTo(4,64,32,40)},null,9);
  else line([[-20,48],[28,48]],9);
  if(o.stache){P(()=>{c.moveTo(4,24);c.bezierCurveTo(-30,10,-50,34,-72,20);c.bezierCurveTo(-60,52,-20,48,4,34);c.bezierCurveTo(28,48,68,52,80,20);c.bezierCurveTo(58,34,38,10,4,24)},o.stache,7)}
  if(m=='sweat'||o.sweat){const q=(t*.8)%1;P(()=>{const X=-92,V=-40+q*70;c.moveTo(X,V-22);c.quadraticCurveTo(X+20,V+12,X,V+14);c.quadraticCurveTo(X-20,V+12,X,V-22)},'#7fd6ff',6)}
  if(m=='angry'&&o.red)el(0,0,106,98,'rgba(255,40,40,.2)',0);
  if(o.hair){P(()=>{c.moveTo(-108,-26);c.bezierCurveTo(-122,-140,122,-140,108,-26);c.quadraticCurveTo(70,-76,0,-70);c.quadraticCurveTo(-70,-76,-108,-26)},o.hair,9)}
  if(!o.nohat){
  if(o.kind=='felix'){P(()=>{c.moveTo(-104,-58);c.bezierCurveTo(-150,-150,60,-176,128,-104);c.quadraticCurveTo(140,-70,96,-56);c.quadraticCurveTo(0,-88,-104,-58)},'#3b4a86',10);line([[14,-146],[20,-168]],11)}
  if(o.kind=='vic'&&!o.stripes){P(()=>{c.moveTo(-70,-64);c.lineTo(-78,-236);c.quadraticCurveTo(0,-256,78,-236);c.lineTo(70,-64);c.closePath()},'#2a2438',10);line([[-70,-92],[70,-92]],22,'#c02a3a');P(()=>c.ellipse(0,-64,122,18,0,0,7),'#2a2438',9);line([[-52,-120],[-56,-216]],9,'rgba(255,255,255,.25)')}
  if(o.kind=='vic'&&!o.stripes){el(46,-8,31,33,null,6);line([[74,8],[92,90]],4)}
  if(o.kind=='scr'){P(()=>{c.moveTo(-100,-60);c.bezierCurveTo(-110,-150,90,-160,96,-66);c.closePath()},o.hat||'#6b7285',10);P(()=>c.ellipse(34,-60,96,15,.04,0,7),o.hat||'#6b7285',9)}
  if(o.kind=='cop'){P(()=>{c.moveTo(-80,-62);c.lineTo(-70,-150);c.lineTo(70,-150);c.lineTo(80,-62);c.closePath()},'#27346b',10);line([[-76,-88],[76,-88]],12,'#d6283c');P(()=>c.ellipse(20,-60,88,14,.03,0,7),'#1a1420',8);el(0,-120,14,14,'#ffc83d',5)}
  if(o.kind=='cap'){P(()=>{c.moveTo(-82,-66);c.bezierCurveTo(-92,-170,-40,-176,0,-150);c.bezierCurveTo(40,-176,92,-170,82,-66);c.closePath()},'#e9e3d6',10);line([[-82,-84],[82,-84]],22,'#26222e');P(()=>c.ellipse(0,-62,138,20,0,0,7),'#e9e3d6',10)}
  if(o.kind=='and'||o.kind=='bowl'){P(()=>{c.moveTo(-74,-62);c.bezierCurveTo(-84,-186,84,-186,74,-62)},o.hat||'#5a3f36',10);line([[-72,-80],[72,-80]],16,'#2a2433');P(()=>c.ellipse(0,-62,120,17,0,0,7),o.hat||'#5a3f36',9)}
  if(o.kind=='sol'){if(o.brit){P(()=>c.roundRect(-74,-205,148,142,[16,16,6,6]),'#26222e',10);box(-22,-168,44,48,8,'#ffc83d',7);P(()=>c.ellipse(0,-64,94,17,0,0,7),'#3a2530',8);el(0,-222,20,28,'#d6283c',8)}
    else{P(()=>{c.moveTo(-88,-58);c.lineTo(-66,-146);c.quadraticCurveTo(10,-172,58,-128);c.lineTo(88,-58);c.closePath()},'#28407f',10);P(()=>c.ellipse(26,-58,86,17,.04,0,7),'#26222e',8);box(-20,-114,46,30,6,'#ffc83d',6)}}
  if(o.kind=='kai'){P(()=>{c.moveTo(-96,-52);c.bezierCurveTo(-100,-190,100,-190,96,-52);c.closePath()},'#2a2433',10);poly([[-12,-150],[0,-250],[12,-150]],'#ffc83d',7);box(-100,-70,200,22,8,'#ffc83d',7);el(0,-112,24,24,'#ffc83d',7)}
  if(o.kind=='adm'){P(()=>{c.moveTo(-168,-58);c.quadraticCurveTo(-90,-190,0,-196);c.quadraticCurveTo(90,-190,168,-58);c.quadraticCurveTo(0,-104,-168,-58)},'#1f2b57',10);P(()=>{c.moveTo(-146,-74);c.quadraticCurveTo(0,-118,146,-74)},null,9,'#ffc83d');el(0,-140,22,22,'#ffc83d',7)}
  if(o.kind=='farm'){P(()=>{c.moveTo(-68,-66);c.quadraticCurveTo(-62,-170,0,-152);c.quadraticCurveTo(62,-170,68,-66)},'#e2b45a',10);P(()=>c.ellipse(0,-64,152,25,0,0,7),'#f0c76c',10);line([[-60,-88],[60,-88]],15,'#b5432f')}
  if(o.kind=='gent'){P(()=>c.roundRect(-70,-228,140,166,8),'#2a2433',10);box(-68,-104,136,26,0,'#c02a3a',6);P(()=>c.ellipse(0,-64,116,19,0,0,7),'#2a2433',9)}}
 });
 if(o.front)o.front();arm(R,1)})}
function dog(x,y,s,o={}){const t=o.t||0,k=o.col||'#a8683a',b=S(t*17)*8;at(x,y,s,S(t*17)*.05,()=>{
 for(const[lx,q]of[[-95,0],[-62,.8],[62,3],[95,3.8]]){const a=S(t*17+q)*38;line([[lx,40],[lx+a*.4,80],[lx+a,122]],34);line([[lx,40],[lx+a*.4,80],[lx+a,120]],18,k)}
 line([[-120,0],[-165,-50+S(t*30)*14]],30);line([[-120,0],[-165,-50+S(t*30)*14]],14,k);
 const Bd=()=>c.ellipse(0,10+b*.4,138,58,0,0,7);P(Bd,k,10);shade(Bd,-16);line([[78,-40],[104,30]],22,'#d6283c');
 at(132,-52+b*.5,1,0,()=>{poly([[-54,-40],[-62,-112],[-8,-66]],k,9);poly([[34,-58],[56,-118],[72,-36]],k,9);const F=()=>c.ellipse(0,0,78,66,0,0,7);P(F,k,10);shade(F,-12);
  const j=10+Math.abs(S(t*13))*26;P(()=>{c.moveTo(6,14);c.lineTo(112,4);c.lineTo(100,16+j);c.quadraticCurveTo(50,36+j,6,14)},'#7a1f33',9);for(let i=0;i<4;i++)poly([[26+i*21,14],[36+i*21,30],[46+i*21,11]],'#fff',4);
  P(()=>c.roundRect(4,-22,116,36,16),k,9);el(114,-16,14,12,INK,0);el(-14,-18,14,15,'#fff',6);el(30,-20,13,14,'#fff',6);el(-9,-15,6,8,INK,0);el(34,-17,6,8,INK,0);line([[-36,-46],[0,-32]],10);line([[54,-46],[22,-34]],10)})})}
function apple(x,y,s,o={}){at(x,y,s,o.r||0,()=>{const F=()=>{c.moveTo(0,-34);c.bezierCurveTo(-30,-62,-74,-34,-62,14);c.bezierCurveTo(-54,58,-20,62,0,50);c.bezierCurveTo(20,62,54,58,62,14);c.bezierCurveTo(74,-34,30,-62,0,-34)};P(F,o.bad?'#8d7a33':'#d6283c',9);shade(F,-14);line([[0,-34],[10,-66]],10);if(o.bad){el(-24,4,15,12,'#5a4a22',0);el(18,26,12,9,'#5a4a22',0);const w=S((o.t||0)*9)*8;line([[34,-10],[56,-34],[62+w,-58]],22);line([[34,-10],[56,-34],[62+w,-58]],11,'#9be05a');el(63+w,-62,4,4,INK,0)}})}
function bottle(x,y,s,k,o={}){at(x,y,s,o.r||0,()=>{if(k=='egg'){P(()=>c.ellipse(0,10,62,78,0,0,7),'#fffaf0',11);el(-20,-20,14,22,'#fff',0);txt('EGG',0,18,38,INK);return}
 const F=()=>{c.moveTo(-26,-130);c.lineTo(26,-130);c.lineTo(26,-66);c.quadraticCurveTo(72,-50,72,0);c.lineTo(72,110);c.lineTo(-72,110);c.lineTo(-72,0);c.quadraticCurveTo(-72,-50,-26,-66);c.closePath()};P(F,k=='brandy'?'#b5632a':'#3f8f5a',11);shade(F,-16);box(-32,-156,64,34,8,'#8b5a35',9);box(-62,-16,124,100,6,'#fff3dc',8);
 if(k=='brandy')txt('BRANDY',0,34,25,INK);else{el(0,16,28,25,INK,0);box(-14,32,28,20,4,INK,0);el(-10,16,8,9,'#fff3dc',0);el(12,16,8,9,'#fff3dc',0);txt('POISON',0,68,25,'#d6283c')}})}
function rat(x,y,s,o={}){at(x,y,s,o.r||0,()=>{P(()=>{c.moveTo(-70,20);c.bezierCurveTo(-130,30,-120,-40,-170,-20)},null,18);P(()=>{c.moveTo(-70,20);c.bezierCurveTo(-130,30,-120,-40,-170,-20)},null,8,'#ff9db4');el(0,0,84,50,'#8b8799',10);el(52,-46,26,26,'#ff9db4',9);P(()=>{c.moveTo(40,-34);c.quadraticCurveTo(110,-30,128,14);c.quadraticCurveTo(80,44,40,34)},'#8b8799',9);el(128,12,9,8,'#ff9db4',5);for(const q of[-1,1])line([[80-q*9,-12],[80+q*9,6]],7),line([[80+q*9,-12],[80-q*9,6]],7);for(const q of[-40,30])line([[q,42],[q,76]],12)})}
function sack(x,y,s,r=0,l='F'){at(x,y,s,r,()=>{P(()=>{c.moveTo(-34,-70);c.bezierCurveTo(-120,-10,-120,90,0,92);c.bezierCurveTo(120,90,120,-10,34,-70);c.closePath()},'#d9b26a',11);P(()=>{c.moveTo(-44,-104);c.lineTo(-24,-70);c.lineTo(24,-70);c.lineTo(44,-104);c.quadraticCurveTo(0,-88,-44,-104)},'#d9b26a',10);line([[-34,-70],[34,-70]],15,'#8b5a35');txt(l,0,22,92,INK)})}
function news(x,y,s,r,a,b){at(x,y,s,r,()=>{box(-150,-190,300,380,6,'#f6efe0',11);txt('LE JOURNAL',0,-146,42,INK);line([[-126,-116],[126,-116]],6);txt(a,0,-70,Math.min(50,430/a.length*.92),'#c02a3a');if(b)txt(b,0,-20,Math.min(50,430/b.length*.92),'#c02a3a');for(let i=0;i<6;i++){line([[-124,26+i*26],[-10,26+i*26]],7,'#b9ae9a');line([[14,26+i*26],[124,26+i*26]],7,'#b9ae9a')}})}
function bulb(x,y,s){at(x,y,s,0,()=>{for(let i=0;i<9;i++){const q=-PI-.2+i*(PI+.4)/8;line([[Math.cos(q)*98,-10+S(q)*98],[Math.cos(q)*138,-10+S(q)*138]],12,'#ffd84a')}P(()=>{c.moveTo(-26,62);c.bezierCurveTo(-26,34,-70,16,-70,-26);c.bezierCurveTo(-70,-118,70,-118,70,-26);c.bezierCurveTo(70,16,26,34,26,62);c.closePath()},'#fff0a0',11);box(-28,60,56,36,8,'#8b8799',9)})}
function wrench(x,y,s,r){at(x,y,s,r,()=>{line([[0,0],[0,-130]],38);line([[0,0],[0,-130]],22,'#b9c2d2');P(()=>c.arc(0,-150,38,-.9,PI+.9),null,38);P(()=>c.arc(0,-150,38,-.9,PI+.9),null,20,'#b9c2d2')})}
function gun(x,y,r,s=1){at(x,y,s,r,()=>{poly([[-150,8],[-60,-10],[-50,14],[-140,52]],'#8b5a35',8);box(-70,-12,120,22,6,'#8b5a35',8);box(-20,-14,240,13,4,'#6d7486',7)})}
function puff(x,y,s,k,col='#fff'){c.save();c.globalAlpha=cl(1.5-k*1.5);for(let i=0;i<9;i++){const a=i*.7+rnd(i)*.5,d=(40+rnd(i+9)*70)*ez(k*1.6)*s;el(x+Math.cos(a)*d,y+S(a)*d*.7-k*40*s,(26+rnd(i+3)*30)*s*(.6+k),(26+rnd(i+3)*30)*s*(.6+k),col,6*s)}c.restore()}

export{sack,news,bulb,wrench,dog,apple,bottle,rat,S,PI,cl,mix,ez,pop,rnd,at,P,poly,line,el,box,txt,man,pig,gun,puff,shade};
