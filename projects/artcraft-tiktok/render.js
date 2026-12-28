// node render.js <bahagian> <jumlah> -> out/seg/N.mp4 (30fps, tanpa audio)
const{chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path'),{spawn}=require('child_process');
const M={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2'};
(async()=>{const k=+process.argv[2],n=+process.argv[3],FPS=30;fs.mkdirSync('out/seg',{recursive:true});
const sv=http.createServer((q,r)=>fs.readFile(path.join(__dirname,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':M[path.extname(q.url)]||'','cache-control':'max-age=9999'});r.end(d)})).listen(0);
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.log('ERR',e.message);process.exit(1)});
await p.goto(`http://localhost:${sv.address().port}/index.html`);await p.waitForFunction('window.ready',null,{timeout:60000});
const N=Math.round(await p.evaluate('TL.dur')*FPS),a=Math.floor(N*k/n),z=Math.floor(N*(k+1)/n);
const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',FPS,'-i','-','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709','-c:v','libx264','-preset','veryfast','-crf','17','-threads','1','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',`out/seg/${k}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let i=a;i<z;i++){await p.evaluate(async t=>{seek(t);await Promise.all([...document.images].filter(m=>m.offsetParent).map(m=>m.decode().catch(()=>{})))},i/FPS);
 const j=await p.screenshot({type:'jpeg',quality:94});if(!f.stdin.write(j))await new Promise(r=>f.stdin.once('drain',r));if((i-a)%100===0)console.log(k,i-a,z-a)}
f.stdin.end();await new Promise(r=>f.on('close',r));await b.close();sv.close();console.log('SIAP',k)})();
