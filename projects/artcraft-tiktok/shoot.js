// node shoot.js stills  -> out/frames/*.png | node shoot.js at 3.2 40 -> semakan
const{chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path');
const M={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2'};
(async()=>{const mm={};for(const k of fs.readdirSync('assets/meme')){const f=`assets/meme/${k}/m.json`;if(fs.existsSync(f))mm[k]=JSON.parse(fs.readFileSync(f))}fs.writeFileSync('meme.js','window.MEME='+JSON.stringify(mm));
const sv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':M[path.extname(f)]||''});r.end(d)})}).listen(0);
const url=`http://localhost:${sv.address().port}/index.html`,b=await chromium.launch(),mode=process.argv[2];
const open=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('LOG',m.text()));await p.goto(url);await p.waitForFunction('window.ready',null,{timeout:60000});return p};
const ps=await Promise.all([open(),open(),open()]);
let L=mode==='at'?process.argv.slice(3).map(t=>({n:'at_'+t,t:+t})):await ps[0].evaluate(()=>S.flatMap(s=>s.stills.map((l,i)=>({n:s.id+(s.stills.length>1?'_'+(i+1):''),id:s.id,t:s.start+l,over:s.start+l>=s.end,s:s.start,e:s.end}))));
L.filter(x=>x.over).forEach(x=>console.log('OVER',x.n,x.t,x.e));
const d=mode==='at'?'out/at':'out/frames';fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/list.json',JSON.stringify(L));let i=0;
await Promise.all(ps.map(async p=>{while(i<L.length){const x=L[i++];await p.evaluate(async t=>{seek(t);await Promise.all([...document.images].filter(m=>m.offsetParent).map(m=>m.decode().catch(()=>{})))},x.t);await p.screenshot({path:`${d}/${x.n}.png`})}}));
await b.close();sv.close();console.log(L.length,'frames')})();
