const {chromium}=require('playwright'),fs=require('fs');const [,,out,only,rs='1',from,to]=process.argv;
const T=JSON.parse(fs.readFileSync('timing.json')),N=Math.round(T.dur*30);
let fr=only&&only!='all'?only.split(',').map(x=>{const[a,b]=x.split('+');const s=T.shots.find(s=>s[0]==a);return Math.round((s?s[1]+(+b||0)*(s[2]-s[1]):+a)*30)}):[...Array(N).keys()].slice(+(from||0),+(to||N));
fs.mkdirSync(out,{recursive:true});const t0=Date.now();
(async()=>{await Promise.all([0,1,2,3].map(async w=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));p.on('console',m=>{if(w==0&&/ERR|rror/.test(m.text()))console.log(m.text().slice(0,700))});
await p.setContent('<body></body>');await p.addScriptTag({content:`window.TIMING=${JSON.stringify(T)};window.RS=${rs};`+fs.readFileSync('bundle.js','utf8')});
for(let i=w;i<fr.length;i+=4){const f=`${out}/${String(only&&only!='all'?i:fr[i]).padStart(5,'0')}.jpg`;if(only=='all'&&fs.existsSync(f))continue;const u=await p.evaluate(n=>frame(n),fr[i]);fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'))}await b.close()}));console.log(fr.length,'frames',(Date.now()-t0)/1000,'s')})().catch(e=>{console.log('FAIL',e.message.slice(0,600));process.exit(1)});
