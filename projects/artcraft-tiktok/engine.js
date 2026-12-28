// Enjin kecil: setiap frame = fungsi masa. seek(t) -> gambar tepat, jadi storyboard == video akhir.
const S=[],$=(q,e=document)=>e.querySelector(q);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),out=p=>1-Math.pow(1-cl(p),4),spring=p=>p<=0?0:p>=1?1:1-Math.exp(-7*p)*Math.cos(9.5*p);
// masa dalam rakaman asal (VO v, saat t) -> masa dalam video
function G(v,t){for(const[a,s,e,o]of TL.segs)if(a===v&&t<e)return o+Math.max(0,t-s);throw Error('G '+v+' '+t)}
const BRK=TL.segs.find(s=>s[0]===0)[3];
function shot(id,start,bg,tr,html,fn,stills){S.push({id,start,bg,tr,html,fn,stills})}
const at=(x,y,w,h)=>`left:${x}px;top:${y}px;width:${w}px;`+(h?`height:${h}px;`:'');
// kotak: x,y,w,h, animasi, isi, {r putar, f apung, c class, s style}
const B=(x,y,w,h,a,inner,o={})=>`<div class="b ${o.c||''}" style="${at(x,y,w,h)}${o.s||''}" data-a="${a}" data-r="${o.r||0}" data-f="${o.f||0}">${inner}</div>`;
const T=(x,y,size,a,txt,o={})=>B(x,y,o.w||960,0,a,txt,{...o,c:(o.c||'k'),s:`font-size:${size}px;color:${o.col||'var(--ink)'};text-align:${o.al||'left'};`+(o.s||'')});
const meme=(k,at0=0)=>`<img data-meme="${k}" data-at="${at0}">`;
const photo=(x,y,w,h,k,a,o={})=>B(x,y,w,h,a,meme(k,o.at||0)+(o.sel?sel(w,h):`<div class="tape" style="left:${w/2-95}px;top:-28px;transform:rotate(-3deg)"></div>`),{c:'photo',...o});
const sel=(w,h)=>`<div class="sel"><svg><rect x="2" y="2" width="${w+40}" height="${h+40}" fill="none" stroke="#4e7bfb" stroke-width="6" stroke-dasharray="26 16" class="ants"/></svg>${[[-10,-10],[w+30,-10],[-10,h+30],[w+30,h+30],[w/2+10,-10],[w/2+10,h+30]].map(p=>`<i style="left:${p[0]}px;top:${p[1]}px"></i>`).join('')}</div>`;
const stick=(x,y,w,k,a,o={})=>B(x,y,w,0,a,meme(k),{c:'sticker',...o});
const ic=(n,x,y,w,a,o={})=>B(x,y,w,w,a,`<img src="assets/apps/${n}__icon.webp">`,{c:'ic',...o});
const win=(f,x,y,w,a,o={})=>B(x,y,w,0,a,`<img src="assets/apps/${f}.webp">`,{c:'win',...o});
const AD={Ps:['#001e36','#31a8ff'],Ai:['#330000','#ff9a00'],Lr:['#001e36','#31a8ff'],Pr:['#00005b','#9999ff'],Ae:['#00005b','#9999ff'],Id:['#49021f','#ff3366'],F:['#1e1e1e','#ff7262'],W:['#185abd','#fff'],X:['#107c41','#fff'],P:['#c43e1c','#fff'],PDF:['#b30b00','#fff'],PT:['#5a189a','#fff'],A:['#e51050','#fff'],Pt:['#0b2a00','#a5f03c'],Ds:['#0b2a00','#a5f03c']};
const adIn=(k,w)=>`background:${AD[k][0]};color:${AD[k][1]};font-size:${w*(k.length>2?.32:.5)}px;`;
const ad=(k,x,y,w,a,o={})=>B(x,y,w,w,a,k,{c:'ad',...o,s:adIn(k,w)+(o.s||'')});
const mat=(g='#0000001a')=>`<div class="mat" style="--g:${g}"></div>`,rays=(a,b)=>`<div class="rays" style="background:repeating-conic-gradient(${a} 0 9deg,${b} 9deg 18deg)"></div>`;
const cursor=(x,y,a,o={})=>B(x,y,70,90,a,`<svg viewBox="0 0 24 30" width="78"><path d="M2 2v21l5.5-5 3.7 9 4.3-1.8-3.8-8.7H19z" fill="#15141a" stroke="#fff" stroke-width="2"/></svg>`,o);

let caps=[];
function mkcaps(){let c=[];const fl=()=>{if(c.length)caps.push(c);c=[]};
 for(const w of TL.words){const p=c[c.length-1];if(p&&(w[0]-p[1]>.33||c.length>=4||c.map(q=>q[2]).join(' ').length+w[2].length>25||/[,.?]$/.test(p[2])||p[3]!==w[3]||TL.segs.some(g=>g[3]>p[0]+.05&&g[3]<=w[0]+.02)||/^(Dan|Sebab|Apa|Which|Tapi|Dia|serta|dan|tanpa)$/.test(w[2])&&c.length>1))fl();c.push(w)}fl();
 caps=caps.map((c,i)=>({s:c[0][0]-.04,e:Math.min(c[c.length-1][1]+.25,caps[i+1]?caps[i+1][0][0]-.04:1e9,c[0][3]===5?BRK:1e9),w:c}))}
async function boot(){S.sort((a,b)=>a.start-b.start);const R=$('#shots');mkcaps();
 S.forEach((s,i)=>{s.v=[...TL.segs].reverse().find(q=>q[3]<=s.start+.02)[0];s.end=S[i+1]?S[i+1].start:TL.dur;const d=document.createElement('div');d.className='shot';d.style.background=s.bg;d.innerHTML=s.html;R.append(d);s.el=d;s.as=[...d.querySelectorAll('[data-a]')].map(e=>({e,r:+e.dataset.r,f:+e.dataset.f,k:e.dataset.a.split(';').filter(Boolean).map(q=>{const[n,t]=q.split('@');return[n,+t]})}));s.ms=[...d.querySelectorAll('[data-meme]')]});
 window.IM={};const L=[];for(const k in MEME)for(let i=1;i<=MEME[k].n;i++){const m=new Image();m.src=`assets/meme/${k}/${String(i).padStart(3,'0')}.${MEME[k].ext}`;L.push(m.decode().catch(()=>console.log('BAD '+m.src)))}
 S.forEach(s=>s.ms.forEach(m=>m.src=mf(m.dataset.meme,0)));
 [...document.images].forEach(m=>L.push(m.decode().catch(()=>console.log('BAD '+m.src))));
 await Promise.all([...L,...['900 50px Archivo','700 50px "JetBrains Mono"','50px "Permanent Marker"'].map(f=>document.fonts.load(f))]);
 // muatkan teks: kecilkan supaya tak keluar bingkai
 document.querySelectorAll('.b.k,.b.x').forEach(b=>{const f=parseFloat(getComputedStyle(b).fontSize);if(!f)return;const r=document.createRange();r.selectNodeContents(b);const w=r.getBoundingClientRect().width,cen=b.style.textAlign==='center',m=cen?Math.min(1000,b.offsetWidth):(b.querySelector('.stamp')?985:1020)-b.offsetLeft;if(w>m){b.style.fontSize=f*m/w+'px'}});
 if(!navigator.webdriver){const a=new Audio('out/vo.wav');document.onclick=()=>a.play();(function f(){seek(a.currentTime);requestAnimationFrame(f)})()}
 window.ready=1}
const mf=(k,t)=>{const m=MEME[k],i=Math.floor(t*m.fps)%m.n;return`assets/meme/${k}/${String(i+1).padStart(3,'0')}.${m.ext}`};
function anim(o,t,abs){let x=0,y=0,s=1,r=o.r,op=1,clip='';for(const[n,a]of o.k){const p=t-a;
 if(n==='pop'){s*=spring(p/.55);op*=p>0}
 else if(n==='slam'){s*=1+1.8*(1-out(p/.22));op*=cl(p/.08)}
 else if(n==='stamp'){s*=p>.16?1+.05*Math.exp(-14*(p-.16))*Math.cos(50*(p-.16)):3-2*cl(p/.16);op*=cl(p/.06);r+=(1-cl(p/.16))*14}
 else if(n==='up'){y+=(1-out(p/.45))*220;op*=cl(p/.12)}
 else if(n==='left'){x-=(1-out(p/.45))*1200;op*=p>0}
 else if(n==='right'){x+=(1-out(p/.45))*1200;op*=p>0}
 else if(n==='drop'){y-=(1-spring(p/.7))*1100;op*=p>0}
 else if(n==='rise'){y+=(1-spring(p/.8))*1500;op*=p>0}
 else if(n==='wipe')clip=`inset(-20% ${100-103*out(p/.4)}% -20% -5%)`;
 else if(n==='fade')op*=cl(p/.25);
 else if(n==='zoom')s*=1+.045*Math.max(0,p);
 else if(n==='xpop'){s*=1-cl(p/.18);}
 else if(n==='xleft')x-=1300*Math.pow(cl(p/.3),3);
 else if(n==='xfade')op*=1-cl(p/.2);
 else if(n==='xdrop'){y+=1900*Math.pow(cl(p/.6),2);r+=40*cl(p/.6)}}
 if(o.f){y+=Math.sin(abs*1.9+o.f)*9;r+=Math.sin(abs*1.4+o.f*2)*.9}
 const e=o.e.style;e.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${Math.max(0,s)})`;e.opacity=+op;e.clipPath=clip}
const TR=.3;
function seek(t){S.forEach((s,i)=>{const nx=S[i+1],on=t>=s.start&&t<s.end+(nx&&nx.tr!=='cut'?TR:0);s.el.style.display=on?'':'none';if(!on)return;const l=t-s.start,p=out(l/TR);
 s.el.style.zIndex=i;s.el.style.transform=s.tr==='up'?`translateY(${(1-p)*1920}px)`:s.tr==='left'?`translateX(${(1-p)*1080}px)`:'';s.el.style.clipPath=s.tr==='iris'?`circle(${p*1200}px at 50% 44%)`:'';
 for(const o of s.as)anim(o,l,t);
 for(const m of s.ms)m.src=mf(m.dataset.meme,Math.max(0,l-(+m.dataset.at)));
 const ry=s.el.querySelector('.rays');if(ry)ry.style.transform=`rotate(${t*9}deg)`;
 s.el.querySelectorAll('.ants').forEach(a=>a.style.strokeDashoffset=-t*70);
 s.fn&&s.fn(s.el,l,t,q=>G(s.v,q)-s.start)});
 const c=caps.find(c=>t>=c.s&&t<c.e),k=$('#cap');k.style.zIndex=999;k.innerHTML=c?`<span>${c.w.map((w,i)=>t>=w[0]-.04&&(!c.w[i+1]||t<c.w[i+1][0]-.04)?`<b>${w[2].replace(/[,.]$/,'')}</b>`:w[2].replace(/[,.]$/,'')).join(' ')}</span>`:''}
