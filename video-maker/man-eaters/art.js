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
function pall(){P(()=>c.arc(0,-34,56,.15,PI-.15),null,34);line([[0,22],[0,176]],34);P(()=>c.arc(0,-34,56,.15,PI-.15),null,20,'#fffaf0');line([[0,22],[0,176]],20,'#fffaf0');for(const[x,y]of[[-42,6],[42,6],[0,60],[0,112],[0,160]]){line([[x,y-8],[x,y+8]],5,'#26222e');line([[x-7,y-1],[x+7,y-1]],5,'#26222e')}}
function cone(){P(()=>{c.moveTo(-98,-56);c.bezierCurveTo(-90,-150,-30,-216,0,-236);c.bezierCurveTo(30,-216,90,-150,98,-56);c.quadraticCurveTo(0,-88,-98,-56)},'#fffaf0',10);P(()=>{c.moveTo(-100,-42);c.lineTo(-96,-76);c.quadraticCurveTo(0,-108,96,-76);c.lineTo(100,-42);c.quadraticCurveTo(0,-74,-100,-42)},'#ffc83d',8);el(0,-74,11,11,'#c8283a',5);el(-50,-68,7,7,'#3f8fc8',4);el(50,-68,7,7,'#3f8fc8',4);el(0,-238,11,11,'#ffc83d',6)}
// the body in the chair: a clean cartoon skeleton in robes, never gory
function skel(o={}){const t=o.t||0,B='#e6dfc4',rb=o.robe??1,jaw=o.jaw||0;
 const bone=(a,b)=>{line([a,b],24);line([a,b],12,B)};
 if(rb<1){for(const q of[-1,1])bone([q*26,110],[q*32,232]),el(q*36,240,24,12,B,7);bone([0,-40],[0,110]);for(let i=0;i<4;i++)P(()=>c.ellipse(0,-10+i*26,54-i*6,15,0,PI*1.02,PI*1.98+PI,false),null,17),P(()=>c.ellipse(0,-10+i*26,54-i*6,15,0,0,7),null,8,B);el(0,112,46,22,B,8)}
 const hands=o.H||[[-104,58],[104,58]];
 if(rb<1)for(const q of[0,1])bone([(q?1:-1)*54,-16],hands[q]);
 if(rb>0)at(0,0,[1,rb],0,()=>{const f=()=>{c.moveTo(-74,-20);c.quadraticCurveTo(-104,60,-112,236);c.quadraticCurveTo(0,256,112,236);c.quadraticCurveTo(104,60,74,-20);c.quadraticCurveTo(0,-62,-74,-20)};P(f,'#fff6e4',10);shade(f,-20);const g=()=>{c.moveTo(-104,70);c.quadraticCurveTo(-84,-44,0,-46);c.quadraticCurveTo(84,-44,104,70);c.quadraticCurveTo(66,150,0,156);c.quadraticCurveTo(-66,150,-104,70)};P(g,o.coat||'#7a3f9c',10);shade(g,-20);pall();for(const q of[0,1]){const h=hands[q],s=q?1:-1,f=()=>{c.moveTo(s*62,2);c.quadraticCurveTo(s*96,10,h[0]-s*8,h[1]-6)};P(f,null,44);P(f,null,28,o.coat||'#7a3f9c')}});
 for(const q of[0,1]){const h=hands[q],s=q?1:-1;el(h[0],h[1],15,13,B,6);for(let i=0;i<4;i++){const e=[h[0]+s*(4+i*3)-s*6,h[1]+30-Math.abs(i-1.5)*3],a=[h[0]+(i-1.5)*8,h[1]+6];line([a,[a[0]+(i-1.5)*2,e[1]]],12);line([a,[a[0]+(i-1.5)*2,e[1]]],5,B)}}
 at(0,-60,1,(o.tilt||0),()=>at(0,-75,1,0,()=>{
  at(0,jaw*30,1,0,()=>{P(()=>{c.moveTo(-58,34);c.lineTo(-50,84);c.quadraticCurveTo(4,104,58,84);c.lineTo(66,34);c.closePath()},B,9);for(let i=0;i<5;i++)box(-32+i*15,46,13,17,3,'#fffaf0',4)});
  if(jaw>.08)box(-44,40,96,14+jaw*22,6,'#2a1420',0);
  const F=()=>{c.moveTo(-70,42);c.bezierCurveTo(-150,-10,-112,-114,0,-114);c.bezierCurveTo(112,-114,158,-10,78,42);c.quadraticCurveTo(4,60,-70,42)};P(F,B,11);shade(F,-18,.16);
  for(let i=0;i<5;i++)box(-32+i*15,38,13,15,3,'#fffaf0',4);
  for(const e of[-38,46]){el(e,-10,27,30,'#2a1a2c',7);if(o.eye){el(e+(o.look||0)*9,-8,7,8,'#fff3b0',0)}}
  if(o.wink)box(18,-14,56,9,4,INK,0);
  P(()=>{c.moveTo(4,10);c.lineTo(-7,28);c.lineTo(15,28);c.closePath()},'#2a1a2c',4);line([[-86,-62],[-60,-50],[-66,-34]],5,'rgba(60,40,40,.6)');
  if(o.cap!==0)at(0,-10-(o.capY||0),1,0,cone);
  if(o.hide){const g=()=>{F();c.rect(-60,30,122,66)};c.save();c.globalAlpha=o.hide;P(g,'#120c18',0);c.restore()}
 }));
 if(o.fly){const a=t*5;const x=S(a)*150,y=-150+S(a*1.7)*70;el(x-7,y-9,9,6,'rgba(230,240,255,.8)',3,.5);el(x+7,y-9,9,6,'rgba(230,240,255,.8)',3,-.5);el(x,y,9,7,INK,0)}}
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
 if(o.kind=='aus'){line([[-74,106],[74,106]],16,'#5a3825');box(-13,95,26,24,4,'#ffc83d',5);line([[-46,-22],[50,102]],13,'#5a3825');for(const q of[-1,1])box(q*40-20,20,40,34,6,'#a98a4e',6);if(o.maj){for(let i=0;i<3;i++)box(26+i*0,-2+i*11,34,9,2,['#d6283c','#ffc83d','#2c55b0'][i],4)}}
 if(o.kind=='keep'){poly([[-24,-38],[26,-38],[0,8]],'#e9e3d6',7);line([[0,8],[0,144]],7);for(let i=0;i<4;i++){el(-24,24+i*32,8,8,'#ffc83d',5);el(24,24+i*32,8,8,'#ffc83d',5)}}
 if(o.kind=='oil'){line([[0,-36],[0,146]],8);for(let i=0;i<4;i++){box(-22,2+i*36,44,9,4,'#8a6a1e',4)}poly([[-46,-36],[0,-6],[46,-36],[30,-50],[-30,-50]],o.coat,8)}
 if(o.kind=='lady'){const f=()=>{c.moveTo(-58,52);c.quadraticCurveTo(-92,150,-122,232+S(t*3)*3);c.quadraticCurveTo(0,254,122,232-S(t*3)*3);c.quadraticCurveTo(92,150,58,52);c.closePath()};P(f,o.skirt||'#6b3f5a',10);shade(f,-22);for(const q of[-1,0,1])line([[q*26,70],[q*62,226]],6,'rgba(30,10,40,.35)');P(()=>{c.moveTo(-86,34);c.quadraticCurveTo(-70,-46,0,-46);c.quadraticCurveTo(70,-46,86,34);c.quadraticCurveTo(30,20,0,72);c.quadraticCurveTo(-30,20,-86,34)},o.shawl||'#b8a27a',9)}
 if(o.kind=='boy'){line([[-34,-34],[-30,60]],12,'#4a3a2e');line([[34,-34],[30,60]],12,'#4a3a2e');box(-70,62,140,84,8,'#5a4a3e',8)}
 if(o.kind=='vicar'){box(-24,-42,48,26,4,'#fffaf0',7);line([[0,-16],[0,144]],6,'#000')}
 const robe=(col,w=112)=>{const f=()=>{c.moveTo(-70,20);c.quadraticCurveTo(-92,150,-w,234+S(t*3)*3);c.quadraticCurveTo(0,252,w,234-S(t*3)*3);c.quadraticCurveTo(92,150,70,20);c.quadraticCurveTo(0,-60,-70,20)};P(f,col,10);shade(f,-22);for(const q of[-1,1])line([[q*30,80],[q*52,228]],6,'rgba(20,5,30,.35)')};
 if(o.kind=='tun'){const f=()=>{c.moveTo(-70,96);c.lineTo(-88,176);c.quadraticCurveTo(0,190,88,176);c.lineTo(70,96);c.closePath()};P(f,co,10);line([[-74,100],[74,100]],16,'#5a3825');box(-13,89,26,24,4,'#ffc83d',5);poly([[-26,-40],[26,-40],[0,6]],'#fff3dc',7);for(const q of[-1,0,1])line([[q*30,118],[q*36,174]],5,'rgba(30,10,30,.35)')}
 if(o.kind=='doc'){robe(co);poly([[-40,-40],[40,-40],[16,30],[-16,30]],'#fffaf0',8);line([[0,34],[0,220]],6,'rgba(255,255,255,.25)')}
 if(o.kind=='turk'){for(const q of[-1,1])line([[q*30,-38],[q*20,150]],24,'#fff3dc');line([[-74,96],[74,96]],24,'#e0b23a');for(let i=0;i<3;i++)el(0,-2+i*32,8,8,'#ffc83d',5)}
 if(o.kind=='wig'){const f=()=>{c.moveTo(-70,90);c.lineTo(-96,188);c.lineTo(-30,176);c.lineTo(-14,96);c.closePath()},g=()=>{c.moveTo(70,90);c.lineTo(96,188);c.lineTo(30,176);c.lineTo(14,96);c.closePath()};P(f,co,9);P(g,co,9);poly([[-26,-40],[26,-40],[24,112],[-24,112]],o.vest||'#f3ead2',8);for(let i=0;i<4;i++)el(0,18+i*26,6,6,'#ffc83d',4);P(()=>{c.moveTo(-22,-38);c.quadraticCurveTo(-34,6,0,20);c.quadraticCurveTo(34,6,22,-38);c.closePath()},'#fffaf0',6);for(const q of[-1,1])line([[q*36,-30],[q*30,94]],8,'#e0b23a')}
 if(o.kind=='nap'){poly([[-30,-40],[30,-40],[34,116],[-34,116]],'#fffaf0',8);for(let i=0;i<5;i++)el(0,-14+i*26,5,5,'#ffc83d',3);for(const q of[-1,1]){box(q*66-32,-34,64,20,9,'#ffc83d',7);line([[q*34,-36],[q*40,118]],10,'#c8283a')}el(-50,36,15,15,'#ffc83d',6)}
 if(o.kind=='emp'){robe(co,150);poly([[-30,60],[30,60],[70,236],[-70,236]],'#fff3dc',8);line([[-60,-14],[56,78]],20,'#c8283a');el(36,62,13,13,'#ffc83d',5);for(let i=0;i<5;i++)el(-28+i*14,-34+Math.abs(i-2)*-4,7,7,'#fffaf0',4)}
 if(o.kind=='pope'){robe('#fff6e4',116);P(()=>{c.moveTo(-104,96);c.quadraticCurveTo(-84,-44,0,-46);c.quadraticCurveTo(84,-44,104,96);c.quadraticCurveTo(60,190,0,196);c.quadraticCurveTo(-60,190,-104,96)},co,10);pall()}
 if(o.kind=='pri'){robe(co,108);line([[0,-20],[0,36]],5,'#e0b23a');line([[0,36],[0,74]],11,'#ffc83d');line([[-14,50],[14,50]],11,'#ffc83d')}
 if(o.kind=='grd'){const f=()=>{c.moveTo(-70,96);c.lineTo(-86,176);c.quadraticCurveTo(0,190,86,176);c.lineTo(70,96);c.closePath()};P(f,co,10);P(()=>c.roundRect(-62,-34,124,122,20),'#9aa4b8',8);for(let i=0;i<3;i++)for(let j=0;j<5;j++)P(()=>c.arc(-44+j*22,-10+i*30,10,0,PI),null,4,'rgba(30,30,60,.5)');line([[-74,96],[74,96]],16,'#5a3825');box(-13,85,26,24,4,'#ffc83d',5)}
 if(o.kind=='mayor'){robe(co,120);for(const q of[-1,1])line([[q*36,-34],[q*20,40],[q*24,226]],26,'#f3ead2');P(()=>c.arc(0,-6,62,.25,PI-.25),null,14,'#ffc83d');el(0,62,22,22,'#ffc83d',7)}
 if(o.kind=='dame'){robe(o.skirt||'#2f7f5a',118);P(()=>{c.moveTo(-66,72);c.quadraticCurveTo(-70,-40,0,-42);c.quadraticCurveTo(70,-40,66,72);c.quadraticCurveTo(0,92,-66,72)},co,9);poly([[-30,-36],[30,-36],[0,6]],'#fffaf0',7);for(let i=0;i<3;i++)line([[-14,18+i*18],[14,30+i*18]],5,'#fff3dc');poly([[-44,84],[44,84],[56,214],[-56,214]],o.apron||'#e9e3d6',7)}
 if(o.stripes){for(let i=0;i<4;i++)line([[-74,2+i*40],[74,2+i*40]],17,'#26222e')}
 if(o.wreath)P(()=>c.arc(0,0,78,.25,PI-.25),null,20,'#2f9869'),[...Array(9)].forEach((_,i)=>{const z=.25+i*(PI-.5)/8;el(Math.cos(z)*78,S(z)*78,16,8,'#49b87f',4,z+(i%2?.6:-.6))});if(o.medal){line([[-34,-30],[0,58],[34,-30]],12,'#d6283c');el(0,74,30,30,'#ffc83d',8);txt('1',0,76,36,'#a86d12')}
 const arm=(h,q)=>{if(!h)return;const ax=q*66,ay=8,mx=(ax+h[0])/2+q*24,my=(ay+h[1])/2+18;const f=()=>{c.moveTo(ax,ay);c.quadraticCurveTo(mx,my,h[0],h[1])};P(f,null,36);P(f,null,20,o.sleeve||co);el(h[0],h[1],19,19,sk,8)};
 const L=o.L===undefined?[-92,110+b]:o.L,R=o.R===undefined?[92,110-b]:o.R;
 if(o.behind)o.behind();arm(L,-1);
 const hv={shock:[S(t*40)*3,-10,.95,1.08],worry:[S(t*38)*2.5,3,1.02,.97],happy:[0,-Math.abs(S(t*8))*9,1+.03*S(t*16),1-.03*S(t*16)],greed:[0,-Math.abs(S(t*9))*10,1+.04*S(t*18),1-.04*S(t*18)],evil:[S(t*21)*2,Math.abs(S(t*10))*7,1.03,.98],angry:[S(t*34)*3.5,2,1.04,.97],sad:[0,12,1,.98],cry:[S(t*12)*3,10+S(t*24)*2,1,1],smug:[S(t*2.4)*4,0,1,1]}[m]||[0,0,1,1];
 at(hv[0],-135+b+hv[1],[hv[2],hv[3]],(o.tilt||0)+(m=='sad'||m=='cry'?.07:m=='smug'?-.05+.03*S(t*2.4):0),()=>{
  const F=()=>c.ellipse(0,0,112,104,0,0,7);P(F,sk,11);shade(F,-18,.13);
  if(o.beard){const k=o.beard;P(()=>{c.moveTo(-100,20);c.quadraticCurveTo(-96,90+90*k,0,104+150*k);c.quadraticCurveTo(96,90+90*k,100,20);c.quadraticCurveTo(50,40,0,34);c.quadraticCurveTo(-50,40,-100,20)},o.bc||'#a8683a',9)}
  if(o.sick)el(0,0,106,98,'rgba(90,190,60,.42)',0);
  // ---- expressive face: mood shapes eyes, lids, brows, mouth, moustache
  const lk=(o.look||0)*9,bl=((t+x*.013)%2.9)<.11&&m!='shock',tk=o.talk?Math.abs(S(t*17))*.75+.25:0,tr=m=='shock'||m=='worry'?S(t*46)*2.2:0,big=m=='greed'||m=='happy'||m=='evil';
  if(big||o.blush||m=='cry')for(const e of[-72,80])el(e,30,21,14,'rgba(255,90,90,.36)',0);
  const eye={shock:[25,31,5,6],worry:[21,26,6,8],happy:[20,25,11,14],greed:[24,28,0,0],evil:[21,23,8,10],smug:[19,22,8,10],angry:[19,21,7,9],sad:[20,24,10,13],cry:[20,22,10,12],flat:[17,21,8,10]}[m]||[17,21,8,10];
  for(const e of[-38,42]){const X=e+4+tr,Y=-9,sd=e<0?-1:1;
   if(m=='dizzy'){P(()=>{for(let i=0;i<=26;i++){const z=i*.55+t*7,q=i*.95;i?c.lineTo(X+Math.cos(z)*q,-8+S(z)*q):c.moveTo(X,-8)}},null,6);continue}
   if(m=='sleep'||bl){line([[X-17,-6],[X,-1],[X+17,-6]],9);continue}
   if(m=='happy'&&!o.talk&&(t%1.7)>.95){P(()=>c.arc(X,0,19,PI+.15,2*PI-.15),null,10);continue}
   el(X,Y,eye[0],eye[1],'#fff',7);
   if(m=='greed'){at(X,Y+1,1+.13*S(t*13),0,()=>txt('$',0,0,46,'#1f9a50'))}
   else{const px=X+lk*(m=='shock'?.5:1),py=Y+(m=='sad'||m=='cry'?5:m=='evil'?3:2);el(px,py,eye[2],eye[3],INK,0);if(eye[2]>6)el(px+3.5,py-5,eye[2]*.36,eye[2]*.4,'#fff',0);if(m=='happy'||m=='sad'||m=='cry')el(px-4,py+5,2.6,2.8,'#fff',0)}
   const lid={smug:[.44,0],evil:[.3,.34],angry:[.24,.42],sad:[.22,-.36],cry:[.3,-.36],flat:[.1,0]}[m];
   if(lid){c.save();c.beginPath();c.ellipse(X,Y,eye[0]+3,eye[1]+3,0,0,7);c.clip();at(X,Y-eye[1]+2*eye[1]*lid[0],1,-sd*lid[1],()=>{c.fillStyle=sk;c.fillRect(-60,-80,120,80);line([[-60,0],[60,0]],8)});c.restore();el(X,Y,eye[0],eye[1],null,7)}
   if(m=='cry'){const w=7+S(t*15+e)*2;P(()=>{c.moveTo(X-w,14);c.lineTo(X-w-3,84);c.quadraticCurveTo(X,96,X+w+3,84);c.lineTo(X+w,14);c.closePath()},'#7fd6ff',5);const q=(t*1.9+(e<0?0:.5))%1;el(X+sd*(14+q*58),78+q*q*70-q*34,7,9,'#7fd6ff',5)}
  }
  const bw={angry:[-22,14],evil:[-20,8],shock:[-20,-20],worry:[4,-20],flat:[-3,-3],smug:[-4,-4],sad:[8,-16],cry:[10,-18],happy:[-14,-15],greed:[-16,-18],dizzy:[-14,2],sleep:[0,0]}[m]||[-3,-3],bY=m=='shock'?-46:-38,bj=(big||m=='worry')?S(t*11)*3:0,lift=m=='smug'?-16:0;
  line([[-64,bY+bw[0]+bj+(m=='smug'?6:0)],[-16,bY+bw[1]+bj+(m=='smug'?6:0)]],13);line([[70,bY+bw[0]+bj+lift],[24,bY+bw[1]+bj+lift*.5]],13);
  const my=o.stache?57:47,W2='#7a1f33',mouth=(w,h,cv,teeth)=>{const f=()=>{if(cv>0){c.moveTo(4-w,my-h*.35);c.quadraticCurveTo(4,my-h*.35+5,4+w,my-h*.35);c.bezierCurveTo(4+w,my+h*.95,4-w,my+h*.95,4-w,my-h*.35)}else{c.moveTo(4-w,my+h*.45);c.bezierCurveTo(4-w,my-h*.8,4+w,my-h*.8,4+w,my+h*.45);c.quadraticCurveTo(4,my+h*.45-7,4-w,my+h*.45)}c.closePath()};P(f,W2,8);c.save();c.beginPath();f();c.clip();if(h>14)el(4,my+h*.62,w*.62,h*.36,'#ff7f93',0);if(teeth){c.fillStyle='#fff';if(cv>0)c.fillRect(4-w,my-h*.35-3,w*2,Math.min(13,h*.36)+5);else c.fillRect(4-w,my-h*.62,w*2,h*.3)}c.restore();P(f,null,8)};
  if(o.tongue){P(()=>c.ellipse(4,46,28,14,0,0,7),W2,8);P(()=>c.roundRect(-8,44,28,44+S(t*17)*5,14),'#ff8fa3',7)}
  else if(m=='dizzy')P(()=>{c.moveTo(-34,52);for(let i=1;i<=6;i++)c.lineTo(-34+i*12,52+(i%2?-9:7))},null,9);
  else if(m=='sleep')el(4,48,11+S(t*3)*4,9+S(t*3)*4,W2,7);
  else if(m=='shock')mouth(17+tk*7,34+tk*14,-1,0);
  else if(m=='happy'||m=='greed')mouth(38+tk*4,o.talk?18+tk*28:34,1,1);
  else if(m=='evil'){const w=48,h=26+tk*12;mouth(w,h,1,1);for(let i=-2;i<=2;i++)line([[4+i*16,my-h*.35],[4+i*16,my-h*.35+10]],4)}
  else if(m=='angry'){if(o.talk)mouth(36,20+tk*28,-1,1);else{P(()=>c.roundRect(-30,my-10,68,22,9),'#fff',8);for(let i=-1;i<=2;i++)line([[-4+i*14,my-9],[-4+i*14,my+11]],4)}}
  else if(m=='cry')mouth(34,28+S(t*13)*7,-1,0);
  else if(m=='sad'){if(o.talk)mouth(26,14+tk*18,-1,0);else P(()=>{c.moveTo(-26,my+12);c.quadraticCurveTo(4,my-20,34,my+12)},null,10)}
  else if(m=='worry'){if(o.talk)mouth(26,14+tk*18,-1,0);else P(()=>{c.moveTo(-28,my+4);for(let i=1;i<=5;i++)c.quadraticCurveTo(-28+i*12.8-6.4,my+4+(i%2?-13:13)+S(t*20+i)*2,-28+i*12.8,my+4)},null,8)}
  else if(m=='smug'){if(o.talk)at(4,my,1,-.14,()=>at(-4,-my,1,0,()=>mouth(27,12+tk*24,1,1)));else P(()=>{c.moveTo(-22,my+2);c.quadraticCurveTo(14,my+20,42,my-13)},null,10)}
  else if(o.talk)mouth(25,10+tk*26,1,1);
  else line([[-20,my],[28,my]],9);
  if(o.stache){const up={happy:-9,greed:-9,evil:-12,smug:-4,shock:-9,angry:4,sad:9,cry:9,worry:4}[m]||0,wg=(o.talk?S(t*17)*3:0);at(0,-7+(up<0?-3:0)-wg*.6,1,0,()=>P(()=>{c.moveTo(4,24);c.bezierCurveTo(-30,10,-50,34,-74,20+up+wg);c.bezierCurveTo(-60,50+up*.4,-20,47,4,34);c.bezierCurveTo(28,47,68,50+up*.4,82,20+up+wg);c.bezierCurveTo(58,34,38,10,4,24)},o.stache,7))}
  if(m=='angry')at(82,-34,1+.18*S(t*14),0,()=>{for(let k=0;k<4;k++)at(0,0,1,k*PI/2,()=>P(()=>{c.moveTo(5,17);c.quadraticCurveTo(5,5,17,5)},null,6,'#d6283c'))});
  if(m=='worry'){for(const k of[0,.5]){const q=(t*1.1+k)%1;el(k?102:-98,-46+q*66,8*(1-q*.3),12*(1-q*.3),'#7fd6ff',5)}}
  if(m=='sweat'||o.sweat){const q=(t*.8)%1;P(()=>{const X=-92,V=-40+q*70;c.moveTo(X,V-22);c.quadraticCurveTo(X+20,V+12,X,V+14);c.quadraticCurveTo(X-20,V+12,X,V-22)},'#7fd6ff',6)}
  if(m=='angry'&&o.red)el(0,0,106,98,'rgba(255,40,40,.2)',0);
  if(o.hair){P(()=>{c.moveTo(-108,-26);c.bezierCurveTo(-122,-140,122,-140,108,-26);c.quadraticCurveTo(70,-76,0,-70);c.quadraticCurveTo(-70,-76,-108,-26)},o.hair,9)}
  if(!o.nohat){
  if(o.kind=='felix'){P(()=>{c.moveTo(-104,-58);c.bezierCurveTo(-150,-150,60,-176,128,-104);c.quadraticCurveTo(140,-70,96,-56);c.quadraticCurveTo(0,-88,-104,-58)},'#3b4a86',10);line([[14,-146],[20,-168]],11)}
  if(o.kind=='vic'&&!o.stripes){P(()=>{c.moveTo(-70,-64);c.lineTo(-78,-236);c.quadraticCurveTo(0,-256,78,-236);c.lineTo(70,-64);c.closePath()},'#2a2438',10);line([[-70,-92],[70,-92]],22,'#c02a3a');P(()=>c.ellipse(0,-64,122,18,0,0,7),'#2a2438',9);line([[-52,-120],[-56,-216]],9,'rgba(255,255,255,.25)')}
  if(o.kind=='vic'&&!o.stripes){if(m=='shock'){el(112+S(t*9)*5,62,29,31,'rgba(190,230,255,.35)',6);line([[104,34],[84,96]],4)}else{el(46,-9,32,34,null,6);line([[74,8],[92,90]],4)}}
  if(o.kind=='scr'){P(()=>{c.moveTo(-100,-60);c.bezierCurveTo(-110,-150,90,-160,96,-66);c.closePath()},o.hat||'#6b7285',10);P(()=>c.ellipse(34,-60,96,15,.04,0,7),o.hat||'#6b7285',9)}
  if(o.kind=='keep'){P(()=>{c.moveTo(-98,-62);c.bezierCurveTo(-120,-140,120,-140,98,-62);c.closePath()},'#1f2b57',10);line([[-90,-74],[92,-74]],20,'#ffc83d');P(()=>{c.moveTo(-10,-62);c.quadraticCurveTo(70,-58,124,-40);c.quadraticCurveTo(60,-34,-10,-48);c.closePath()},'#1a1420',8);el(6,-100,15,15,'#ffc83d',6)}
  if(o.kind=='oil'){P(()=>{c.moveTo(-84,-58);c.bezierCurveTo(-90,-170,90,-170,84,-58);c.closePath()},o.coat,10);P(()=>{c.moveTo(-150,-18);c.quadraticCurveTo(-110,-74,0,-74);c.quadraticCurveTo(100,-74,128,-46);c.quadraticCurveTo(0,-62,-150,-18)},o.coat,10)}
  if(o.kind=='lady'){P(()=>{c.moveTo(-112,30);c.bezierCurveTo(-150,-150,130,-170,112,-34);c.quadraticCurveTo(60,-84,0,-80);c.quadraticCurveTo(-84,-70,-88,34);c.closePath()},o.bonnet||'#e9e3d6',10);P(()=>{c.moveTo(-88,-10);c.quadraticCurveTo(-70,-70,10,-66);c.quadraticCurveTo(-60,-44,-88,-10)},o.lh||'#7a4a2e',7);for(const X of[-34,46])for(const d of[-1,1])line([[X+d*14,-34],[X+d*22,-44]],6);line([[-96,34],[-40,98]],9,'#c02a3a')}
  if(o.kind=='boy'){P(()=>{c.moveTo(-104,-54);c.bezierCurveTo(-120,-140,90,-150,102,-62);c.closePath()},o.hat||'#6b5a44',10);P(()=>{c.moveTo(20,-64);c.quadraticCurveTo(90,-66,132,-44);c.quadraticCurveTo(80,-40,20,-50);c.closePath()},o.hat||'#6b5a44',8)}
  if(o.kind=='prof'){P(()=>c.roundRect(-70,-236,140,174,8),'#2a2433',10);box(-68,-104,136,24,0,'#4a5270',6);P(()=>c.ellipse(0,-64,116,19,0,0,7),'#2a2433',9)}
  if(o.kind=='vicar'){P(()=>{c.moveTo(-76,-64);c.bezierCurveTo(-80,-130,80,-130,76,-64);c.closePath()},'#26222e',10);P(()=>c.ellipse(0,-64,142,18,0,0,7),'#26222e',9)}
  if(o.kind=='tun'){P(()=>{c.moveTo(-112,-52);c.bezierCurveTo(-140,-150,60,-168,116,-92);c.quadraticCurveTo(124,-60,96,-56);c.quadraticCurveTo(0,-84,-112,-52)},o.hat||'#8c2f38',10);if(o.fe)P(()=>{c.moveTo(-60,-108);c.quadraticCurveTo(-130,-180,-176,-150);c.quadraticCurveTo(-120,-140,-60,-92);c.closePath()},o.fe,7)}
  if(o.kind=='turk'){for(const q of[-1,1])line([[q*34+4,42],[q*30+4,98]],6,'rgba(70,35,15,.75)');for(const y of[-30,4])line([[-96,y],[-74,y+6]],4,'rgba(90,50,20,.6)');P(()=>{c.moveTo(-112,-44);c.bezierCurveTo(-150,-150,-60,-190,0,-184);c.bezierCurveTo(60,-190,150,-150,112,-44);c.quadraticCurveTo(0,-92,-112,-44)},'#fffaf0',10);for(const k of[0,1,2])line([[-112+k*26,-62-k*34],[0,-98-k*26],[112-k*26,-62-k*34]],6,'#c9bfae');P(()=>{c.moveTo(0,-140);c.quadraticCurveTo(-22,-220,18,-262);c.quadraticCurveTo(42,-210,10,-138);c.closePath()},'#c8283a',7);el(2,-128,19,19,'#4fc3c9',7)}
  if(o.kind=='wig'&&!o.ben){const h=o.wig||'#f3f0ea';P(()=>{c.moveTo(-108,-24);c.bezierCurveTo(-130,-156,130,-156,108,-24);c.quadraticCurveTo(70,-80,0,-74);c.quadraticCurveTo(-70,-80,-108,-24)},h,9);for(const q of[-1,1])for(let i=0;i<2;i++)P(()=>c.ellipse(q*112,-16+i*36,25,18,0,0,7),h,7)}
  if(o.ben){for(const q of[-1,1])P(()=>{c.moveTo(q*84,-66);c.quadraticCurveTo(q*150,-30,q*134,86);c.quadraticCurveTo(q*110,104,q*92,64);c.closePath()},'#b9b2a8',8);el(60,-6,32,34,null,6);el(-24,-6,32,34,null,6);line([[8,-8],[28,-8]],6)}
  if(o.kind=='nap'){P(()=>{c.moveTo(-100,-30);c.bezierCurveTo(-116,-110,116,-110,100,-34);c.quadraticCurveTo(40,-66,14,-40);c.quadraticCurveTo(-50,-78,-100,-30)},'#3a2a20',8);P(()=>{c.moveTo(-172,-62);c.quadraticCurveTo(-120,-190,0,-196);c.quadraticCurveTo(120,-190,172,-62);c.quadraticCurveTo(0,-112,-172,-62)},'#1d1a26',10);el(44,-128,17,17,'#d6283c',6);el(44,-128,8,8,'#fffaf0',3)}
  if(o.kind=='emp'){const h='#f3f0ea';P(()=>{c.moveTo(-108,0);c.bezierCurveTo(-150,-210,150,-210,108,0);c.quadraticCurveTo(76,-78,0,-74);c.quadraticCurveTo(-76,-78,-108,0)},h,9);for(const q of[-1,1])for(let i=0;i<3;i++)el(q*(112-i*3),4+i*32,19,19,h,7);poly([[-58,-146],[-66,-212],[-32,-176],[0,-226],[32,-176],[66,-212],[58,-146]],'#ffc83d',9);el(0,-164,10,10,'#c8283a',5)}
  if(o.kind=='pope')cone();
  if(o.kind=='pri'){const h=o.th||'#6b4a34';P(()=>{c.moveTo(-108,-18);c.bezierCurveTo(-126,-96,-84,-104,-60,-84);c.quadraticCurveTo(0,-60,60,-84);c.bezierCurveTo(84,-104,126,-96,108,-18);c.quadraticCurveTo(84,-50,0,-52);c.quadraticCurveTo(-84,-50,-108,-18)},h,9)}
  if(o.kind=='grd'){P(()=>{c.moveTo(-106,-40);c.bezierCurveTo(-112,-110,-50,-164,0,-178);c.bezierCurveTo(50,-164,112,-110,106,-40);c.quadraticCurveTo(0,-74,-106,-40)},'#9aa4b8',10);P(()=>c.roundRect(-9,-66,22,56,6),'#9aa4b8',7);line([[-98,-54],[0,-78],[98,-54]],7,'#e0b23a')}
  if(o.kind=='doc'){P(()=>c.roundRect(-88,-140,176,84,14),'#26222e',10);P(()=>{c.moveTo(-126,-140);c.lineTo(0,-172);c.lineTo(126,-140);c.lineTo(0,-116);c.closePath()},'#26222e',9);el(62,-6,30,32,null,6);el(-24,-6,30,32,null,6);line([[6,-8],[32,-8]],6)}
  if(o.kind=='mayor'){P(()=>{c.moveTo(-96,-58);c.bezierCurveTo(-110,-120,110,-120,96,-58);c.closePath()},'#4a1f3a',10);P(()=>c.ellipse(0,-112,146,40,-.06,0,7),'#7a2f55',10);el(70,-104,15,15,'#ffc83d',6);P(()=>{c.moveTo(72,-112);c.quadraticCurveTo(150,-210,196,-160);c.quadraticCurveTo(130,-160,84,-98);c.closePath()},'#f3ead2',7)}
  if(o.kind=='dame'){const h=o.lh||'#8a4a2a',sw=S(t*7)*12;for(const q of[-1,1])P(()=>{c.moveTo(q*84,-54);c.quadraticCurveTo(q*150+sw,10,q*118+sw*1.4,96);c.quadraticCurveTo(q*96+sw,60,q*98,10);c.closePath()},h,8);P(()=>{c.moveTo(-108,-20);c.bezierCurveTo(-130,-150,130,-150,108,-20);c.quadraticCurveTo(70,-78,6,-74);c.quadraticCurveTo(-70,-70,-108,-20)},h,9);if(o.coif)P(()=>{c.moveTo(-100,-66);c.bezierCurveTo(-110,-156,110,-156,100,-66);c.quadraticCurveTo(0,-104,-100,-66)},o.coif,9)}
  if(o.kind=='aus'){P(()=>{c.moveTo(-72,-62);c.bezierCurveTo(-84,-168,-20,-164,0,-146);c.bezierCurveTo(20,-164,84,-168,72,-62);c.closePath()},'#b5945a',10);line([[-73,-80],[73,-80]],18,'#6b4a2e');P(()=>{c.moveTo(-140,-56);c.quadraticCurveTo(-20,-84,74,-62);c.quadraticCurveTo(112,-96,104,-150);c.quadraticCurveTo(136,-84,96,-46);c.quadraticCurveTo(0,-44,-140,-56)},'#b5945a',9);el(92,-92,13,13,'#ffc83d',5)}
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
// ---- emu: shaggy body, long neck, big judging eyes; faces right
function emu(o={}){const t=o.t||0,m=o.mood||'flat',ph=o.run?t*19:t*11,mv=o.run||o.walk,bob=mv?Math.abs(S(ph))*(o.run?16:8):S(t*4)*4;at(0,0,[o.flip?-1:1,1],0,()=>{
 const leg=(hx,q,c2)=>{const a=mv?S(ph+q):0,u=mv?Math.max(0,S(ph+q+1.2)):0,k=o.run?74:34,fx=hx+a*k,fy=250-u*(o.run?74:34),kx=hx+a*k*.35-26-u*16,ky=172-u*26;line([[hx,96-bob],[kx,ky],[fx,fy]],27);line([[hx,96-bob],[kx,ky],[fx,fy]],12,c2);line([[fx+34,fy+4],[fx,fy],[fx+30,fy-10]],20);line([[fx-14,fy+4],[fx,fy]],18);line([[fx+34,fy+4],[fx,fy],[fx+30,fy-10]],8,c2)};
 leg(-6,PI,'#8f7a68');
 at(0,-bob,1,o.lean||0,()=>{
  const bd=()=>{c.moveTo(74,-22);const n=27;for(let i=0;i<=n;i++){const z=-.35+i*(PI*2-.9)/n,rx=i%2?143:128,ry=i%2?103:90,dr=i>14&&i<21?16:0;c.quadraticCurveTo(-34+Math.cos(z-.08)*142,38+S(z-.08)*100+dr,-34+Math.cos(z)*rx,38+S(z)*ry+dr)}c.closePath()};
  P(bd,o.col||'#7a5a40',10);shade(bd,-22,.2);
  for(let i=0;i<13;i++){const x=-128+rnd(i)*170,y=-14+rnd(i+20)*100;line([[x,y],[x-17,y+20]],7,i%2?'#5a4030':'#96745a')}
  if(o.wing!==undefined){P(()=>{c.moveTo(-10,10);c.quadraticCurveTo(-60,-20+o.wing,-92,-40+o.wing*1.6);c.quadraticCurveTo(-60,50+o.wing*.4,-10,54);c.closePath()},'#8d6b4e',9)}
  const nk=o.duck?60:0,hx=112+(o.fwd||0),hy=-206+nk+S(t*(o.run?19:5)+1)*(o.run?9:5);
  P(()=>{c.moveTo(48,14);c.bezierCurveTo(92,-40,58,-120,hx-14,hy+20)},null,62);P(()=>{c.moveTo(48,14);c.bezierCurveTo(92,-40,58,-120,hx-14,hy+20)},null,43,'#8fa3b5');
  for(let i=0;i<6;i++){const k=i/5,x=mix(54,hx-20,k)+(1-k)*k*50,y=mix(0,hy+34,k);line([[x-13,y],[x-22,y+15]],6,'#5a6b7c');line([[x+9,y],[x+3,y+15]],6,'#5a6b7c')}
  if(o.medal){line([[34,-30],[66,46],[100,-34]],11,'#d6283c');el(66,64,30,30,'#ffc83d',8);txt('1',66,66,36,'#a86d12')}
  at(hx,hy,1+(m=='shock'?.06:0),(o.nod||0)+(m=='angry'?S(t*30)*.03:0),()=>{
   for(let i=0;i<7;i++){const z=-2.6+i*.32;line([[Math.cos(z)*46,S(z)*40],[Math.cos(z)*78-6,S(z)*76+S(t*9+i)*4]],9)}
   const open=o.talk?Math.abs(S(t*15))*20+5:m=='shock'?20:m=='happy'?13:0;
   P(()=>{c.moveTo(34,8);c.quadraticCurveTo(92,14+open*.4,104,24+open);c.quadraticCurveTo(66,38+open*.7,28,30);c.closePath()},'#c9813a',8);
   el(0,0,58,50,'#a9bac8',10);el(-4,20,40,20,'rgba(40,70,100,.16)',0);
   P(()=>{c.moveTo(30,-12);c.quadraticCurveTo(96,-10,114,20);c.quadraticCurveTo(70,24,30,18);c.closePath()},'#e59a48',8);el(76,2,4,3,INK,0);
   const e=m=='shock'?1.35:1.08,lk=(o.look??.6)*8,bl=(t*1.0+(o.id||0)*.7)%3.1<.12;
   for(const X of[-16,24]){if(o.shades)continue;if(bl||(m=='happy'&&!o.talk&&t%1.4>.7)){P(()=>c.arc(X,-14,15,PI,2*PI),null,8);continue}el(X,-18,19*e,23*e,'#fff',7);el(X+lk,-16,m=='shock'?6:10,m=='shock'?7:12,'#e8791f',0);el(X+lk,-16,m=='shock'?4:6,m=='shock'?5:8,INK,0);
    const ld={smug:[.46,0],flat:[.2,0],angry:[.28,X<4?.42:-.42]}[m];if(ld){c.save();c.beginPath();c.ellipse(X,-18,19*e+3,23*e+3,0,0,7);c.clip();at(X,-18-23*e+46*e*ld[0],1,ld[1],()=>{c.fillStyle='#a9bac8';c.fillRect(-50,-70,100,70);line([[-50,0],[50,0]],8)});c.restore()}}
   if(m=='angry'){line([[-42,-54],[-4,-36]],12);line([[50,-54],[14,-36]],12)}if(m=='smug')line([[4,-52],[46,-60]],11);
   if(o.shades){const dy=-(1-pop(o.shades))*150;at(4,-18+dy,1,0,()=>{line([[-54,-8],[54,-8]],14);box(-42,-14,42,32,10,'#1b1420',7);box(6,-14,42,32,10,'#1b1420',7);line([[-32,-6],[-20,10]],6,'rgba(255,255,255,.6)');line([[16,-6],[28,10]],6,'rgba(255,255,255,.6)')})}
   if(o.helmet){P(()=>{c.moveTo(-64,-34);c.bezierCurveTo(-60,-112,66,-112,68,-34);c.closePath()},'#6f7f4a',9);line([[-76,-34],[80,-34]],15)}
   if(o.hat){P(()=>{c.moveTo(-52,-44);c.bezierCurveTo(-60,-126,-14,-122,0,-108);c.bezierCurveTo(14,-122,60,-126,52,-44);c.closePath()},'#b5945a',9);line([[-53,-58],[53,-58]],14,'#6b4a2e');P(()=>c.ellipse(0,-44,104,15,0,0,7),'#b5945a',9)}
  })});
 leg(-62,0,'#b39a84')})}
function lantern(x,y,s,t=0){at(x,y,s,S(t*4)*.12,()=>{P(()=>c.arc(0,-6,34,PI,2*PI),null,8);el(0,40,86+S(t*21)*5,86+S(t*21)*5,'rgba(255,200,90,.22)',0);box(-30,0,60,78,10,'#ffd86a',10);el(0,46,12,20+S(t*23)*3,'#fff6c8',0);el(0,50,7,11,'#ff9a3a',0);box(-38,-10,76,18,6,'#4a5270',8);box(-38,72,76,18,6,'#4a5270',8)})}
function coat(x,y,s,r,col='#e0b23a'){at(x,y,s,r,()=>{P(()=>c.arc(0,-150,20,PI*.9,PI*2.3),null,12,'#b9c2d2');const f=()=>{c.moveTo(-30,-122);c.quadraticCurveTo(0,-140,30,-122);c.quadraticCurveTo(84,-110,96,-40);c.lineTo(112,110);c.lineTo(76,116);c.lineTo(66,-10);c.lineTo(84,200);c.quadraticCurveTo(0,222,-84,200);c.lineTo(-66,-10);c.lineTo(-76,116);c.lineTo(-112,110);c.lineTo(-96,-40);c.quadraticCurveTo(-84,-110,-30,-122)};P(f,col,11);shade(f,-22,.22);line([[0,-118],[0,206]],8);for(let i=0;i<5;i++)box(-20,-90+i*56,40,10,4,'#8a6a1e',5)})}
function clock(x,y,s,h,m){at(x,y,s,0,()=>{el(0,0,150,150,'#6b4a2e',13);el(0,0,122,122,'#f3ead2',9);for(let i=0;i<12;i++){const a=i*PI/6;line([[S(a)*100,-Math.cos(a)*100],[S(a)*(i%3?90:80),-Math.cos(a)*(i%3?90:80)]],i%3?7:11)}line([[0,0],[S(h)*58,-Math.cos(h)*58]],15);line([[0,0],[S(m)*88,-Math.cos(m)*88]],10);el(0,0,12,12,'#c02a3a',6)})}
function devil(o={}){const t=o.t||0;const K='#0b0812';at(0,0,1,S(t*1.3)*.02,()=>{P(()=>{c.moveTo(-120,260);c.bezierCurveTo(-190,60,-120,-60,-60,-90);c.bezierCurveTo(-96,-120,-96,-176,-74,-202);c.bezierCurveTo(-150,-220,-168,-290,-112,-345);c.bezierCurveTo(-128,-290,-104,-250,-46,-226);c.quadraticCurveTo(0,-240,46,-226);c.bezierCurveTo(104,-250,128,-290,112,-345);c.bezierCurveTo(168,-290,150,-220,74,-202);c.bezierCurveTo(96,-176,96,-120,60,-90);c.bezierCurveTo(120,-60,190,60,120,260);c.closePath()},K,8,'#1c1630');const g=o.eyes??1;if(g>0)for(const q of[-1,1]){el(q*34,-158,34,22*g,'rgba(255,60,40,.35)',0,-q*.4);el(q*34,-158,21,12*g,'#ff4a2a',0,-q*.4);el(q*34,-158,6,10*g,'#ffe9a0',0)}})}
function lute(t){at(0,64,1,-.5,()=>{line([[30,0],[150,0]],24,'#6b4a2e');box(142,-22,34,44,6,'#4a3020',7);P(()=>c.ellipse(-14,0,66,48,0,0,7),'#d79a4e',9);el(0,0,16,16,'#3a2415',5);for(const q of[-8,0,8])line([[-50,q],[150,q*.8]],3,'#fff3dc')})}
function tabor(t){box(-56,34,112,86,10,'#c8453a',9);P(()=>c.ellipse(0,36,56,20,0,0,7),'#f3ead2',8);line([[-56,96],[-28,60],[0,98],[28,60],[56,96]],6,'#fff3dc')}
function hat(x,y,s,r){at(x,y,s,r,()=>{P(()=>{c.moveTo(-72,0);c.bezierCurveTo(-84,-106,-20,-102,0,-84);c.bezierCurveTo(20,-102,84,-106,72,0);c.closePath()},'#b5945a',10);line([[-73,-18],[73,-18]],18,'#6b4a2e');P(()=>c.ellipse(0,0,132,17,0,0,7),'#b5945a',9)})}
function sack(x,y,s,r=0,l='$'){at(x,y,s,r,()=>{P(()=>{c.moveTo(-34,-70);c.bezierCurveTo(-120,-10,-120,90,0,92);c.bezierCurveTo(120,90,120,-10,34,-70);c.closePath()},'#d9b26a',11);P(()=>{c.moveTo(-44,-104);c.lineTo(-24,-70);c.lineTo(24,-70);c.lineTo(44,-104);c.quadraticCurveTo(0,-88,-44,-104)},'#d9b26a',10);line([[-34,-70],[34,-70]],15,'#8b5a35');txt(l,0,22,92,INK)})}
function news(x,y,s,r,a,b){at(x,y,s,r,()=>{box(-150,-190,300,380,6,'#f6efe0',11);txt('LE JOURNAL',0,-146,42,INK);line([[-126,-116],[126,-116]],6);txt(a,0,-70,Math.min(50,430/a.length*.92),'#c02a3a');if(b)txt(b,0,-20,Math.min(50,430/b.length*.92),'#c02a3a');for(let i=0;i<6;i++){line([[-124,26+i*26],[-10,26+i*26]],7,'#b9ae9a');line([[14,26+i*26],[124,26+i*26]],7,'#b9ae9a')}})}
function bulb(x,y,s){at(x,y,s,0,()=>{for(let i=0;i<9;i++){const q=-PI-.2+i*(PI+.4)/8;line([[Math.cos(q)*98,-10+S(q)*98],[Math.cos(q)*138,-10+S(q)*138]],12,'#ffd84a')}P(()=>{c.moveTo(-26,62);c.bezierCurveTo(-26,34,-70,16,-70,-26);c.bezierCurveTo(-70,-118,70,-118,70,-26);c.bezierCurveTo(70,16,26,34,26,62);c.closePath()},'#fff0a0',11);box(-28,60,56,36,8,'#8b8799',9)})}
function wrench(x,y,s,r){at(x,y,s,r,()=>{line([[0,0],[0,-130]],38);line([[0,0],[0,-130]],22,'#b9c2d2');P(()=>c.arc(0,-150,38,-.9,PI+.9),null,38);P(()=>c.arc(0,-150,38,-.9,PI+.9),null,20,'#b9c2d2')})}
function gun(x,y,r,s=1){at(x,y,s,r,()=>{poly([[-150,8],[-60,-10],[-50,14],[-140,52]],'#8b5a35',8);box(-70,-12,120,22,6,'#8b5a35',8);box(-20,-14,240,13,4,'#6d7486',7)})}
function puff(x,y,s,k,col='#fff'){c.save();c.globalAlpha=cl(1.5-k*1.5);for(let i=0;i<9;i++){const a=i*.7+rnd(i)*.5,d=(40+rnd(i+9)*70)*ez(k*1.6)*s;el(x+Math.cos(a)*d,y+S(a)*d*.7-k*40*s,(26+rnd(i+3)*30)*s*(.6+k),(26+rnd(i+3)*30)*s*(.6+k),col,6*s)}c.restore()}

function candle(x,y,s,t=0){at(x,y,s,0,()=>{el(0,-40,74+S(t*21)*5,74+S(t*21)*5,'rgba(255,205,100,.22)',0);box(-13,-6,26,74,6,'#fff6dc',8);box(-34,64,68,14,6,'#e0b23a',8);P(()=>{c.moveTo(0,-64-S(t*23)*5);c.quadraticCurveTo(24,-24,0,-8);c.quadraticCurveTo(-24,-24,0,-64-S(t*23)*5)},'#ffb03a',7)})}
function flame(t,k=0){const w=S(t*7)*16,v=S(t*9+1)*12;const f=(q,col,lw)=>at(0,8,[q,q],0,()=>P(()=>{c.moveTo(-86,0);c.bezierCurveTo(-120,-90,-60,-120,-58+w*.5,-190);c.bezierCurveTo(-40,-160,-30,-150,-22,-140);c.bezierCurveTo(-34,-220,-4+v,-270,14+w,-318);c.bezierCurveTo(20+v,-240,66,-210,62,-140);c.bezierCurveTo(74,-156,84,-176,82+w*.4,-206);c.bezierCurveTo(116,-120,116,-60,86,0);c.closePath()},col,lw));f(1,'#ff6a2a',9);f(.7,'#ffae34',0);f(.42,'#ffec94',0)}
function steak(x,y,s,r=0,k=0){at(x,y,s,r,()=>{const f=q=>()=>{c.moveTo(-78*q,8*q);c.bezierCurveTo(-84*q,-52*q,-30*q,-66*q,6*q,-46*q);c.bezierCurveTo(40*q,-62*q,92*q,-34*q,80*q,14*q);c.bezierCurveTo(74*q,60*q,22*q,42*q,-8*q,54*q);c.bezierCurveTo(-44*q,68*q,-76*q,46*q,-78*q,8*q)};P(f(1),'#f7c9bd',9);P(f(.8),'#cf3f4c',0);P(()=>{c.moveTo(-46,4);c.quadraticCurveTo(-20,-22,4,-4);c.quadraticCurveTo(26,10,50,-6)},null,8,'#f7c9bd');line([[-20,28],[8,20]],6,'#f7c9bd');el(-34,-24,13,7,'rgba(255,255,255,.45)',0,-.5)})}
// a turkey vulture, flying toward us or sitting
function vul(o={}){const t=o.t||0,W1=o.perch?0:S(t*(o.sc?17:6.5)+(o.k||0)),dk='#3a2a2c',md='#57403c';
 for(const q of[-1,1]){if(o.perch){P(()=>{c.moveTo(q*30,-40);c.bezierCurveTo(q*130,-30,q*118,110,q*60,150);c.bezierCurveTo(q*30,110,q*20,40,q*30,-40)},dk,10);continue}
  const w=W1*78;P(()=>{c.moveTo(q*34,-26);c.quadraticCurveTo(q*140,-96-w*.8,q*282,-52-w*1.5);for(let i=0;i<6;i++){const u=i/5;c.lineTo(q*(300-u*60),-28-w*1.4+u*44+(i%2?0:20));c.lineTo(q*(268-u*70),-14-w*1.2+u*40)}c.quadraticCurveTo(q*120,50-w*.4,q*36,64);c.closePath()},dk,10);P(()=>{c.moveTo(q*50,-14);c.quadraticCurveTo(q*140,-62-w*.8,q*230,-40-w*1.3);c.quadraticCurveTo(q*130,-14-w*.6,q*52,24);c.closePath()},md,0)}
 P(()=>{c.moveTo(-30,110);c.lineTo(-46,190);c.lineTo(0,172);c.lineTo(46,190);c.lineTo(30,110);c.closePath()},dk,9);
 const B=()=>c.ellipse(0,40,66,96,0,0,7);P(B,md,10);shade(B,-16);for(let i=0;i<3;i++)P(()=>c.arc(0,40+i*30,30,.4,PI-.4),null,5,'rgba(20,10,20,.4)');
 for(const q of[-1,1])line([[q*24,128],[q*26,166]],9,'#e0a08a');
 const dy=o.sc?S(t*38)*3:0;at((o.look||0)*8,-62+dy,1,(o.tilt||0),()=>{for(let i=-3;i<=3;i++)el(i*17,26+Math.abs(i)*-3,17,20,'#e8dcd0',6);P(()=>c.ellipse(0,-40,58,62,0,0,7),'#d9525c',10);shade(()=>c.ellipse(0,-40,58,62,0,0,7),-12);
  const m=o.mouth||0;if(m>.05)P(()=>{c.moveTo(-26,-14);c.lineTo(0,20+m*52);c.lineTo(26,-14);c.closePath()},'#7a1f33',8);if(m>.05)P(()=>{c.moveTo(-20,6+m*20);c.lineTo(0,30+m*56);c.lineTo(20,6+m*20);c.lineTo(0,14+m*44);c.closePath()},'#f0e2c0',7);
  P(()=>{c.moveTo(-30,-30);c.quadraticCurveTo(0,-52,30,-30);c.quadraticCurveTo(28,-6,8,6);c.quadraticCurveTo(4,26,-4,28);c.quadraticCurveTo(-4,8,-12,2);c.quadraticCurveTo(-30,-10,-30,-30)},'#f0e2c0',8);for(const q of[-1,1])el(q*9,-26,3,5,INK,0);
  const bl=!o.sc&&(t%2.4)<.12;for(const q of[-1,1]){if(bl||o.shut){line([[q*30-14,-60],[q*30,-55],[q*30+14,-60]],8);continue}el(q*30,-60,o.sc?21:17,o.sc?25:18,'#fff',7);el(q*30+(o.look||0)*6,-58,o.sc?5:8,o.sc?6:9,INK,0);if(!o.sc)c.save(),c.beginPath(),c.ellipse(q*30,-60,17,18,0,0,7),c.clip(),c.fillStyle='#b83f4a',c.fillRect(q*30-20,-82,40,15),c.restore(),line([[q*30-17,-67],[q*30+17,-67]],7)}
  if(o.sc)for(const q of[-1,1])line([[q*16,-98],[q*46,-90]],9);for(let i=-1;i<=1;i++)line([[i*10,-100],[i*20,-118]],6,'#57403c')})}
function scope(){box(-70,150,150,26,8,'#26222e',9);line([[52,152],[62,20],[30,-30]],36);line([[52,152],[62,20],[30,-30]],20,'#b8862f');box(-62,92,110,16,4,'#26222e',7);at(0,20,1,-.28,()=>{box(-22,-110,44,150,8,'#d9a93a',9);box(-28,-136,56,34,8,'#26222e',8);box(-14,40,28,30,4,'#26222e',7)});el(70,60,17,17,'#d9a93a',7)}
// Mike: side view, facing right, feet at y=0. o.head, o.walk, o.flap, o.sleep, o.lean, o.tie, o.halo, o.drop
function chick(o={}){const t=o.t||0,w=o.walk?S(t*11):0,bob=o.walk?Math.abs(w)*-9:S(t*2.6)*-3,wh='#fbf6ea',sh='#e3d6c4',lg='#f2a52e';
 const leg=(x,k)=>{const q=o.walk?S(t*11+k)*26:0,l=o.walk?Math.max(0,Math.cos(t*11+k))*18:0;if(o.sleep)return;line([[x,-70],[x+q*.4,-38-l*.5],[x+q,-6-l]],13);line([[x,-70],[x+q*.4,-38-l*.5],[x+q,-6-l]],6,lg);for(const[a,b]of[[26,0],[14,7],[-14,2]]){line([[x+q,-7-l],[x+q+a,-7-l+b]],12)}for(const[a,b]of[[26,0],[14,7],[-14,2]])line([[x+q,-7-l],[x+q+a,-7-l+b]],5,lg)};
 leg(-16,0);leg(22,Math.PI);
 at(0,bob+(o.sleep?62:0),1,(o.lean||0),()=>{
  for(let i=0;i<5;i++)at(-62,-150,1,-1.0+i*.3+S(t*5+i)*.03,()=>P(()=>{c.moveTo(0,-16);c.quadraticCurveTo(-62,-44,-118,-14);c.quadraticCurveTo(-70,20,0,18);c.closePath()},i%2?'#4a4250':'#6a5f70',9));
  const nk=o.nk||0,nx=84+nk*40,ny=-262+nk*60+(o.sleep?78:0),hd=o.sleep?-30:0;
  const B=()=>{c.moveTo(-92,-160);c.bezierCurveTo(-60,-200,0,-176,34,-196);c.quadraticCurveTo(54,-222,nx-27+hd,ny);c.lineTo(nx+25+hd,ny+4);c.bezierCurveTo(nx+30+hd,ny+60,112,-170,98,-122);c.bezierCurveTo(86,-62,20,-48,-20,-56);c.bezierCurveTo(-78,-66,-108,-110,-92,-160)};
  P(B,wh,11);shade(B,-16);for(const[x,y]of[[36,-96],[66,-118],[40,-132],[72,-156],[58,-184],[8,-78]])P(()=>c.arc(x,y,13,.3,Math.PI-.3),null,5,sh);
  if(o.head){at(nx-2,ny-14,1,(o.tilt||0),()=>{P(()=>{c.moveTo(-28,-24);for(let i=0;i<4;i++){c.quadraticCurveTo(-34+i*18,-70-(i==1||i==2?14:0),-14+i*17,-32)}c.closePath()},'#e23a46',8);P(()=>c.ellipse(20,34,11,20,0,0,7),'#e23a46',7);P(()=>c.ellipse(0,0,38,37,0,0,7),wh,10);P(()=>{c.moveTo(28,-12);c.lineTo(66,4);c.lineTo(28,16);c.closePath()},'#f7b733',8);if((t%2.7)<.12)line([[2,-8],[22,-8]],7);else{el(12,-9,13,o.shock?17:14,'#fff',6);el(14+(o.look||0)*4,-8,o.shock?5:7,o.shock?6:8,INK,0)}})}
  else{at(nx-1+hd,ny+2,1,.06,()=>{P(()=>{c.moveTo(-29,26);c.lineTo(-28,0);c.quadraticCurveTo(0,-20,28,0);c.lineTo(32,26);c.quadraticCurveTo(0,38,-29,26)},'#fffdf6',9);line([[-26,6],[28,18]],5,'#d8d0c4');line([[-26,20],[28,4]],5,'#d8d0c4');at(2,2,1,.2,()=>{box(-17,-7,34,14,6,'#f0b890',5)})})}
  if(o.tie)at(nx-2,ny+48,1,.1,()=>{P(()=>{c.moveTo(0,0);c.lineTo(-30,-19);c.lineTo(-30,19);c.closePath()},'#d8324a',7);P(()=>{c.moveTo(0,0);c.lineTo(30,-19);c.lineTo(30,19);c.closePath()},'#d8324a',7);el(0,0,9,9,'#f7c548',6)});
  const fl=o.flap?S(t*30)*.75-.5:(o.walk?S(t*11)*.06:0);at(18,-146,1,fl,()=>{const Wg=()=>{c.moveTo(14,-18);c.bezierCurveTo(-30,-42,-86,-16,-108,26);c.lineTo(-82,26);c.lineTo(-88,48);c.lineTo(-56,42);c.lineTo(-56,62);c.bezierCurveTo(-20,58,26,34,14,-18)};P(Wg,sh,10);line([[-64,18],[-22,10]],5,'#b8a890');line([[-46,34],[-12,26]],5,'#b8a890')});
  if(o.halo)P(()=>c.ellipse(nx,ny-58+S(t*3)*5,44,13,0,0,7),null,11,'#ffd84a')});
 if(o.sleep)for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;c.globalAlpha=S(q*Math.PI);txt('Z',120+q*50+i*6,-150-q*130,30+q*26,'#fff',{st:INK,lw:10});c.globalAlpha=1}}
function axe(x,y,s,r=0){at(x,y,s,r,()=>{line([[0,60],[0,-130]],24);line([[0,60],[0,-130]],12,'#a8703f');P(()=>{c.moveTo(-10,-142);c.lineTo(24,-142);c.quadraticCurveTo(64,-160,76,-150);c.quadraticCurveTo(90,-112,76,-74);c.quadraticCurveTo(58,-90,24,-88);c.lineTo(-10,-88);c.closePath()},'#b8c4d0',10);line([[68,-142],[72,-112],[68,-84]],6,'#f4f8ff')})}
function dropper(x,y,s,r=0,k=0){at(x,y,s,r,()=>{P(()=>{c.moveTo(-9,0);c.lineTo(9,0);c.lineTo(8,54);c.lineTo(3,78);c.lineTo(-3,78);c.lineTo(-8,54);c.closePath()},'#dff4ff',8);box(-5,18,10,34,3,'#fff6c8',0);P(()=>c.ellipse(0,-20,15,26,0,0,7),'#d8485a',8);if(k>0&&k<1)P(()=>{const q=90+k*70;c.moveTo(0,q-16);c.quadraticCurveTo(13,q+4,0,q+10);c.quadraticCurveTo(-13,q+4,0,q-16)},'#fff6c8',6)})}
// the classroom chart: where the axe went
function chart(o={}){const k=o.k||0,t=o.t||0;box(-250,-270,500,540,20,'#fffaf0',14);at(-20,40,2.5,0,()=>{P(()=>{c.moveTo(-28,-24);for(let i=0;i<4;i++)c.quadraticCurveTo(-34+i*18,-70-(i==1||i==2?12:0),-14+i*17,-32);c.closePath()},'#e23a46',4);P(()=>{c.moveTo(-36,-4);c.quadraticCurveTo(-44,50,-56,88);c.lineTo(48,88);c.quadraticCurveTo(28,50,34,10);c.closePath()},'#fbf6ea',4.5);P(()=>c.ellipse(20,34,10,17,0,0,7),'#e23a46',3.5);P(()=>c.ellipse(0,0,39,38,0,0,7),'#fbf6ea',4.5);P(()=>{c.moveTo(30,-12);c.lineTo(68,4);c.lineTo(30,16);c.closePath()},'#f7b733',4);el(17,-6,9,10,'#fff',3);el(19,-5,4,5,INK,0);
  P(()=>c.ellipse(-13,-12,15,11,-.3,0,7),'#ffb3c4',3);const g=1+(k>1?S(t*9)*.09:0);at(-17,13,g,.25,()=>P(()=>{c.moveTo(-8,-13);c.quadraticCurveTo(10,-12,8,2);c.quadraticCurveTo(4,16,5,34);c.lineTo(-6,34);c.quadraticCurveTo(-12,8,-8,-13)},'#ff5a7a',3.2));
  if(k>0){const u=Math.min(1,k);c.setLineDash([9,8]);line([[-60,4],[-60+130*u,-6]],6,'#1b1420');c.setLineDash([]);}});
 if(k>0)at(-215+Math.min(1,k)*400,40,.9,1.35,()=>axe(0,0,.8));if(k>1){txt('STILL HERE!',-20,232,54,'#e0325a',{st:'#fff',lw:12})}}
function feather(){at(0,0,1,.5,()=>{P(()=>{c.moveTo(0,42);c.quadraticCurveTo(-26,0,0,-44);c.quadraticCurveTo(26,0,0,42)},'#fbf6ea',7);line([[0,50],[0,-22]],5,'#b8a890')})}
// a maneless lion. lhead: the face, origin at its middle. o.mouth 0..1, o.glow, o.look, o.sad, o.band, o.horn, o.ache, o.lick
const LF='#d9a45a',LD='#b8803e',LL2='#f2d9a8';
function lhead(o={}){const t=o.t||0;
 if(o.horn)for(const q of[-1,1])P(()=>{c.moveTo(q*30,-84);c.quadraticCurveTo(q*50,-150,q*(96+S(t*9)*4),-168);c.quadraticCurveTo(q*92,-112,q*74,-66);c.closePath()},'#c8283a',9);
 for(const q of[-1,1]){P(()=>c.ellipse(q*78,-66,34,36,q*.4,0,7),LF,10);P(()=>c.ellipse(q*76,-62,17,20,q*.4,0,7),'#7a4a34',0)}
 const F=()=>{c.moveTo(-100,-10);c.bezierCurveTo(-104,-96,-50,-104,0,-104);c.bezierCurveTo(50,-104,104,-96,100,-10);c.bezierCurveTo(98,56,58,98,0,100);c.bezierCurveTo(-58,98,-98,56,-100,-10)};P(F,LF,11);shade(F,-16);
 for(let i=-1;i<=1;i++)line([[i*18,-90],[i*11,-64]],7,LD);
 P(()=>{c.moveTo(-24,-44);c.quadraticCurveTo(0,-54,24,-44);c.lineTo(32,18);c.lineTo(-32,18);c.closePath()},'#e6b870',0);
 const m=o.mouth||0;if(m>.04){P(()=>{c.moveTo(-50,42);c.quadraticCurveTo(0,54,50,42);c.bezierCurveTo(50,60+m*82,-50,60+m*82,-50,42)},'#7a1f33',9);el(0,62+m*40,26,10+m*12,'#ff7f93',0);for(const q of[-1,1]){poly([[q*40,44],[q*20,47],[q*29,47+26*m+6]],o.ache&&q>0?'#ff5040':'#fffaf0',5);poly([[q*30,64+m*48],[q*16,68+m*50],[q*23,48+m*40]],'#fffaf0',5)}}
 P(()=>{c.moveTo(0,20);c.bezierCurveTo(-16,0,-66,14,-58,42);c.bezierCurveTo(-50,64,-10,60,0,42);c.bezierCurveTo(10,60,50,64,58,42);c.bezierCurveTo(66,14,16,0,0,20)},LL2,8);
 for(const q of[-1,1]){for(let i=0;i<3;i++)el(q*(28+i*9),36+(i%2)*8,2.6,2.6,INK,0);for(let i=0;i<2;i++)line([[q*50,34+i*10],[q*104,26+i*18]],4,'rgba(255,250,235,.9)')}
 P(()=>{c.moveTo(-26,2);c.quadraticCurveTo(0,-8,26,2);c.quadraticCurveTo(20,22,0,28);c.quadraticCurveTo(-20,22,-26,2)},'#5a2f34',7);
 if(o.lick){const u=S(t*6);P(()=>c.ellipse(u*36,62-Math.abs(u)*18,20,15,u*.7,0,7),'#ff7f93',7)}
 const bl=(t%3.1)<.12&&!o.glow;for(const q of[-1,1]){const X=q*44,Y=-26;if(bl||o.shut){line([[X-16,Y],[X,Y+6],[X+16,Y]],9);continue}
  if(o.glow){el(X,Y,30,26,'rgba(255,210,60,.35)',0)}P(()=>{c.moveTo(X-q*22,Y+12);c.quadraticCurveTo(X-q*6,Y-26,X+q*24,Y-12);c.quadraticCurveTo(X+q*12,Y+20,X-q*22,Y+12)},o.glow?'#ffe23a':'#fff3b0',8);el(X+(o.look||0)*9,Y-2,o.glow?4.5:7,12,INK,0);
  if(o.sad)line([[X-q*26,Y-38],[X+q*26,Y-18]],12);else line([[X-q*28,Y-10],[X+q*28,Y-34]],12)}
 if(o.sad)for(const q of[-1,1]){const k=(t*1.3+(q>0?.5:0))%1;el(q*64,-8+k*70,7,10,'#7fd6ff',5)}
 if(o.band){P(()=>{c.moveTo(-96,14);c.quadraticCurveTo(-116,-60,-30,-112);c.lineTo(-4,-108);c.quadraticCurveTo(-86,-50,-72,58);c.closePath()},'#fffaf0',8);P(()=>{c.moveTo(96,14);c.quadraticCurveTo(116,-60,30,-112);c.lineTo(4,-108);c.quadraticCurveTo(86,-50,72,58);c.closePath()},'#fffaf0',8);for(const q of[-1,1])P(()=>c.ellipse(q*26,-124,26,13,q*-.5,0,7),'#fffaf0',8);el(0,-116,11,11,'#fffaf0',7);el(74,26,24+S(t*9)*3,24+S(t*9)*3,'rgba(255,60,60,.5)',0)}}
// front view, feet at y=0. o.sit
function lionF(o={}){const t=o.t||0,w=o.walk?S(t*7):0,b=S(t*3)*3;
 P(()=>{c.moveTo(70,-90);c.bezierCurveTo(170,-60,190+S(t*3)*14,-150,150+S(t*3)*24,-210)},null,30);P(()=>{c.moveTo(70,-90);c.bezierCurveTo(170,-60,190+S(t*3)*14,-150,150+S(t*3)*24,-210)},null,13,LF);el(150+S(t*3)*24,-216,17,22,'#6b3f26',8);
 const B=()=>c.ellipse(0,-120,o.sit?104:92,o.sit?110:84,0,0,7);P(B,LF,11);shade(B,-18);P(()=>c.ellipse(0,-104,50,74,0,0,7),LL2,0);
 if(o.sit)for(const q of[-1,1])P(()=>c.ellipse(q*78,-44,42,40,0,0,7),LF,9);
 for(const q of[-1,1]){const l=Math.max(0,w*q)*26;line([[q*44,-96],[q*48,-24-l]],46);line([[q*44,-96],[q*48,-24-l]],28,LF);P(()=>c.ellipse(q*50,-16-l,32,18,0,0,7),LL2,9);for(const i of[-1,1])line([[q*50+i*9,-18-l],[q*50+i*9,-8-l]],5)}
 at(w*5,(o.sit?-268:-212)+b+(o.low||0),1,(o.tilt||0),()=>lhead(o))}
// side view, facing right
function lionS(o={}){const t=o.t||0,f=o.run?13:5.5,A1=o.run?46:24,go=o.walk||o.run,b=go?S(t*f*2)*4:S(t*2.4)*2;
 P(()=>{c.moveTo(-176,-170);c.bezierCurveTo(-250,-170,-250,-60,-300-S(t*3)*12,-96+S(t*3)*22)},null,28);P(()=>{c.moveTo(-176,-170);c.bezierCurveTo(-250,-170,-250,-60,-300-S(t*3)*12,-96+S(t*3)*22)},null,12,LF);el(-306-S(t*3)*12,-98+S(t*3)*22,23,16,'#6b3f26',8);
 const leg=(x,k,cl)=>{const a=go?S(t*f+k)*A1:0,l=go?Math.max(0,Math.cos(t*f+k))*26:0;const g=()=>{c.moveTo(x,-130);c.quadraticCurveTo(x+(x<0?-16:10)+a*.3,-70,x+a,-18-l)};P(g,null,50);P(g,null,31,cl);P(()=>c.ellipse(x+a+10,-14-l,31,16,0,0,7),cl==LF?LL2:'#cfae78',9)};
 leg(-108,2.2,LD);leg(104,3.9,LD);
 at(0,b,1,0,()=>{const B=()=>{c.moveTo(-180,-150);c.bezierCurveTo(-180,-228,-90,-214,-20,-212);c.bezierCurveTo(60,-212,150,-240,172,-176);c.bezierCurveTo(182,-96,100,-88,20,-92);c.bezierCurveTo(-60,-84,-176,-70,-180,-150)};P(B,LF,11);shade(B,-14);P(()=>{c.moveTo(-70,-98);c.quadraticCurveTo(20,-118,110,-98);c.quadraticCurveTo(20,-84,-70,-98)},LL2,0)});
 leg(-146,0,LF);leg(136,PI,LF);at(196,-196+b+(o.low||0),.86,(o.tilt||0),()=>lhead(o))}
function owl(o={}){const t=o.t||0,w=S(t*22)*.8;for(const q of[-1,1])at(q*34,-60,1,q*(w-.2),()=>P(()=>{c.moveTo(0,-16);c.quadraticCurveTo(q*70,-46,q*116,-6);c.lineTo(q*92,2);c.lineTo(q*96,18);c.lineTo(q*66,16);c.quadraticCurveTo(q*30,34,0,22);c.closePath()},'#8a6a4c',9));
 const B=()=>c.ellipse(0,-56,50,62,0,0,7);P(B,'#a88460',10);shade(B,-12);P(()=>c.ellipse(0,-36,28,34,0,0,7),'#ecd9b4',0);for(const q of[-1,1]){poly([[q*16,-106],[q*46,-134],[q*46,-92]],'#a88460',8);el(q*21,-80,22,22,'#fff6d8',7);el(q*21+S(t*9)*3,-80,10,12,INK,0);line([[q*12,2],[q*12,18]],8,'#f2a52e')}poly([[-9,-70],[9,-70],[0,-50]],'#f2a52e',6)}
export{lionF,lionS,lhead,owl,feather,chick,axe,dropper,chart,steak,vul,scope,skel,flame,candle,lute,tabor,emu,hat,lantern,coat,clock,devil,sack,news,bulb,wrench,dog,apple,bottle,rat,S,PI,cl,mix,ez,pop,rnd,at,P,poly,line,el,box,txt,man,pig,gun,puff,shade};
