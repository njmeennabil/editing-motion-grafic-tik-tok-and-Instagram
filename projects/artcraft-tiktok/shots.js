// ===== HOOK =====
const sv=p=>`<svg width="110" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
{let s=0,L=t=>G(1,t)-s;
shot('01',s,'var(--yel)','cut',rays('#ffc92e','#ffb800')+
 photo(80,560,900,560,'squid','slam@0;zoom@0',{r:-3,sel:1,at:-.2})+cursor(948,1108,'left@.35')+
 T(60,290,250,`slam@0;xpop@${L(2.1)}`,'Lepas ni')+T(60,290,250,`slam@${L(2.22)}`,'Tak perlu')+T(60,1190,190,`slam@${L(3.1)}`,'<span class="pill" style="border-radius:0;padding:14px 30px 20px">Spend duit!</span>',{r:-3})+
 ic('photocraft',850,490,160,'pop@.5',{r:8,f:1})+ic('filmcraft',40,1040,150,'pop@.7',{r:-9,f:2}),0,[.6,3.6]);
s=G(1,3.9);
shot('02',s,'#12a866','left',mat('#ffffff22')+
 T(60,290,120,'up@0','Selama ni habis',{col:'#fff'})+T(60,400,300,'slam@.05','<span id="rm">RM100</span>',{col:'#fff',s:'font-variant-numeric:tabular-nums'})+
 stick(150,720,800,'wallet','rise@.15',{r:-3})+
 T(500,1240,130,`stamp@${L(4.75)}`,'<span class="stamp" style="display:inline-block;background:#fff">Beribu!</span>',{col:'var(--red)',r:-7,w:560}),
 (e,l,_t,L)=>{const p=cl((l-.05)/1.45);$('#rm',e).textContent='RM'+Math.round(100*Math.pow(50,p)).toLocaleString('en')},[.45,1.7]);
s=G(1,6.1);const c3=(y,a,ic1,t,col,r,sub)=>B(90,y,860,290,a,`<div style="display:flex;gap:40px;align-items:center;height:100%;padding:0 44px"><div style="width:190px;height:190px;border-radius:44px;background:${col};display:grid;place-items:center">${ic1}</div><div><div class="k" style="font-size:150px">${t}</div><div class="m" style="font-size:34px;color:#777;margin-top:14px">${sub}</div></div></div>`,{c:'card',r,f:r});
shot('03',s,'var(--paper)','up',mat()+T(60,275,130,'up@0','Semata-mata nak edit')+
 c3(430,`left@${L(6.75)}`,sv('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.7"/><path d="M21 15l-5-5L5 21"/>'),'Gambar','#2f7bf5',-2,'.psd  .jpg  .png')+
 c3(755,`right@${L(7.3)}`,sv('<rect x="2" y="5" width="14" height="14" rx="2"/><path d="M22 7l-6 5 6 5z"/>'),'Video','#8a5cf6',2,'.mp4  .mov')+
 c3(1080,`left@${L(7.9)}`,sv('<path d="M12 19l7-7 3 3-7 7zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18zM2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>'),'Design','#ea593f',-1.5,'.ai  .svg  .pdf'),0,[2.15]);
s=G(1,8.8);
shot('04',s,'var(--red)','left',rays('#ea3b2e','#d92f23')+stick(60,560,930,'leo','rise@0;zoom@.3')+
 T(60,280,150,`up@${L(9.5)}`,'Aku rasa mesti',{col:'#fff'})+T(60,410,250,`slam@${L(10.85)}`,'Korang suka',{col:'var(--yel)'}),0,[2.6]);
s=G(1,12.31);
shot('05',s,'#4e7bfb','cut',rays('#4e7bfb','#3f6cf0')+photo(150,640,780,700,'pika','slam@0;zoom@0',{r:3,sel:1})+T(60,300,290,'slam@0','Sebab apa?',{col:'#fff'})+T(850,540,300,`pop@.35`,'?',{col:'var(--yel)',r:14,w:200}),0,[.8]);}
// ===== INTRO =====
const ALL=['photocraft','vectorcraft','filmcraft','lightcraft','figcraft','effectcraft','designcraft','wordcraft','gridcraft','deckcraft','pdfcraft','soundcraft','cadcraft','texturecraft','materialcraft','anicraft','stencilcraft','craft-anything'];
{let s=G(2,0),L=t=>G(2,t)-s;
shot('06',s,'#101116','iris',mat('#ffffff10')+ALL.map((n,i)=>`<div class="b ic orb" data-i="${i}" style="left:0;top:0;width:150px;height:150px"><img src="assets/apps/${n}__icon.webp"></div>`).join('')+
 B(340,560,400,335,`pop@${L(2.75)}`,'<img src="assets/apps/artcraft-icon.svg" style="width:100%">')+T(0,960,190,`slam@${L(2.88)}`,'ArtCraft',{c:'x',col:'#fff',w:1080,al:'center'})+
 T(0,1170,42,`up@${L(3.2)}`,'18 APP · OPEN SOURCE · PERCUMA',{c:'m',col:'#9db4ff',w:1080,al:'center'}),
 (e,l,_t,L)=>e.querySelectorAll('.orb').forEach((o,i)=>{const p=out((l-.05-i*.045)/.5),q=cl((l-L(2.35))/.42),r=(520*p)*(1-q*q),a=i/18*6.283+l*.55+q*2;o.style.transform=`translate(${465+Math.cos(a)*r*.82}px,${745+Math.sin(a)*r*.98}px) scale(${p*(1-q)})`}),[1.5,3.5]);
s=G(2,4.1);
shot('07',s,'var(--paper)','up',mat()+T(60,275,96,'up@.1','Satu')+T(60,360,232,`slam@${L(5.6)}`,'Alternatif',{col:'var(--blue)'})+
 win('photocraft__hero',90,640,900,'left@.35;zoom@.4',{r:-3})+win('vectorcraft__hero',50,800,820,`right@${L(5.2)}`,{r:3})+win('filmcraft__color',170,870,820,`rise@${L(6.4)}`,{r:-1.5})+
 ic('photocraft',90,590,150,'pop@.8',{r:-6,f:1})+ic('vectorcraft',800,770,150,`pop@${L(5.6)}`,{r:7,f:2})+ic('filmcraft',110,1330,0,'pop@9'),0,[2.9]);
s=G(2,7.1);
shot('08',s,'#101116','left',mat('#ffffff10')+T(60,290,150,'up@0','Paling popular',{col:'#fff'})+T(60,425,150,`slam@${L(8.2)}`,'dekat dunia',{col:'var(--yel)'})+
 `<svg id="gl" style="position:absolute;left:240px;top:680px" width="600" height="600" viewBox="-300 -300 600 600" fill="none" stroke="#7f9dff" stroke-width="5"></svg>`+[['Ps','Photoshop',10.6,650],['Ai','Illustrator',12.2,900],['Pr','Premiere Pro',12.9,1150]].map(([k,n,t,y],i)=>ad(k,80,y,210,`drop@${L(t)}`,{r:[-5,4,-4][i]})+T(330,y+60,104,`left@${L(t)+.12}`,n,{c:'x',col:'#fff',s:'font-stretch:100%;'})).join(''),(e,l,_t,L)=>{const g=$('#gl',e),q=out(l/.6)*(1-cl((l-L(10.3))/.25));g.style.transform=`scale(${q})`;let h='<circle r="280" fill="#4e7bfb33"/>';for(let i=0;i<6;i++){const a=((i/6+l*.12)%1)*Math.PI;h+=`<ellipse rx="${Math.abs(Math.cos(a))*280}" ry="280"/>`}for(const y of[-180,-95,0,95,180])h+=`<path d="M${-Math.sqrt(78400-y*y)} ${y}H${Math.sqrt(78400-y*y)}"/>`;g.innerHTML=h;[[-120,-140],[90,-60],[-60,60],[140,130],[10,-200],[-190,20]].forEach(([x,y],i)=>{const p=spring((l-.5-i*.25)/.5);g.innerHTML+=`<circle cx="${x}" cy="${y}" r="${24*p}" fill="#ffc92e" stroke="#101116"/>`})},[1.5,5.5]);
s=G(2,14.02);
shot('09',s,'#6a2cff','iris',photo(90,320,900,500,'mind','slam@0;zoom@0',{r:-2,sel:1})+
 T(60,960,150,`up@${L(14.6)}`,'Paling gila',{col:'#fff'})+T(60,1090,280,`stamp@${L(16.45)}`,'Dibuat oleh <span style="background:var(--yel);color:var(--ink);padding:0 24px">AI</span>',{col:'#fff',s:'font-size:205px;'}),0,[1,3.2]);}
// ===== ISI =====
{let s=G(3,0),L=t=>G(3,t)-s;
const noti=(y,a,b)=>B(80,y,900,150,a,`<div style="display:flex;align-items:center;gap:30px;height:100%;padding:0 34px"><div style="width:86px;height:86px;border-radius:22px;background:var(--red);color:#fff;display:grid;place-items:center;font-weight:900;font-size:44px">RM</div><div><div style="font-weight:800;font-size:42px">Langganan diperbaharui</div><div style="font-size:34px;color:#666">${b} · caj automatik setiap bulan</div></div></div>`,{c:'card',f:y/100});
shot('10',s,'var(--paper)','up',mat()+T(60,280,130,`up@${L(1.2)}`,'Dah terbiasa bayar')+T(60,395,205,`slam@${L(2.7)}`,'Subscription',{col:'var(--red)'})+['Ps','Ai','Pr','Ae'].map((k,i)=>ad(k,80+i*235,740,195,`pop@${.25+i*.22};xdrop@${L(2.6)+i*.08}`,{r:i%2?4:-4,f:i+1})).join('')+
 ['Januari','Februari','Mac','April'].map((m,i)=>noti(680+i*165,`drop@${L(2.9)+i*.42}`,m)).join('')+
 T(400,1180,150,`stamp@${L(4.75)}`,'<span class="stamp" style="display:inline-block;background:var(--paper)">Tiap bulan</span>',{col:'var(--red)',r:-8}),0,[2.2,5.3]);
s=G(3,6.36);
const repo=['photocraft','vectorcraft','filmcraft','cadcraft'].map((n,i)=>`<div style="display:flex;align-items:center;gap:26px;padding:22px 36px;border-top:2px solid #ffffff18"><img src="assets/apps/${n}__icon.webp" style="width:84px;border-radius:20px"><div><div class="m" style="font-size:36px;color:#8fb0ff">storytold/${n}</div><div style="font-size:30px;color:#a8abb8;margin-top:6px">Public · Rust · MIT / Apache-2.0</div></div></div>`).join('');
shot('11',s,'#101116','left',mat('#ffffff10')+T(60,290,220,'slam@0','Tapi sekarang',{col:'#fff'})+
 B(80,560,900,0,`rise@.8`,`<div style="padding:34px 36px;display:flex;gap:24px;align-items:center;color:#fff"><div style="width:92px;height:92px;border-radius:50%;background:var(--blue);display:grid;place-items:center">${sv('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.500-7 8-7s8 2.500 8 7"/>').replace('110','60')}</div><div><div style="font-weight:800;font-size:46px">1 software engineer</div><div class="m" style="font-size:32px;color:#a8abb8">Brandon Thomas</div></div></div>${repo}`,{c:'win',f:1})+
 T(60,1210,210,`stamp@${L(9.9)}`,'<span style="background:var(--yel);padding:0 26px">Open-source</span>',{r:-4}),0,[.6,2.6,4.3]);
s=G(3,11.81);
shot('12',s,'#2a1240','iris',photo(70,300,940,530,'thanos','slam@0;zoom@0',{r:1.5,sel:1})+T(60,905,130,`up@${L(12.6)}`,'Tanpa bergantung pada',{col:'#fff'})+T(60,1020,200,`slam@${L(14.1)}`,'Software <span style="position:relative">berbayar<i id="st" style="position:absolute;left:-10px;top:46%;height:22px;background:var(--red)"></i></span>',{col:'var(--yel)',s:'font-size:178px;'})+
 `<canvas id="dust" width="1080" height="320" style="position:absolute;left:0;top:1180px"></canvas>`,(e,l,_t,L)=>{$('#st',e).style.width=cl((l-L(14.45))/.25)*106+'%';const c=$('#dust',e).getContext('2d');c.clearRect(0,0,1080,320);
 ['Ps','Ai','Pr'].forEach((k,i)=>{const X=290+i*180,q=cl((l-1.0-i*.35)/1.3);for(let a=0;a<14;a++)for(let b=0;b<14;b++){const h=(Math.sin(a*91.7+b*37.3+i*11)*43758.5)%1,d=cl(q*2-(1-a/14)*.8-Math.abs(h)*.2);if(d>=1)continue;c.globalAlpha=1-d;c.fillStyle=(AD[k][0]);const x=X+a*10+d*(160+120*Math.abs(h)),y=50+b*10-d*110*Math.abs(h)+d*20;c.fillRect(x,y,10.5,10.5)}if(q<.35){c.globalAlpha=1-q/.35;c.fillStyle=AD[k][1];c.font='700 72px Archivo';c.textAlign='center';c.fillText(k,X+70,145)}});c.globalAlpha=1},[1.3,2.75]);
s=G(4,1.16);L=t=>G(4,t)-s;
shot('13',s,'var(--paper)','up',mat()+T(60,275,130,'up@0','Dalam ekosistem')+T(60,392,168,`slam@${L(3.9)}`,'ArtCraft',{c:'x',col:'var(--blue)'})+
 ALL.map((n,i)=>ic(n,70+(i%5)*192+(i>14?192:0),610+Math.floor(i/5)*190,160,`pop@${.35+i*.1}`,{f:i+1})).join(''),0,[3.6]);
// 4 app utama
L=t=>G(5,t)-s;
[['14',.5,1.16,1.5,'Ps','Photoshop','photocraft','Photo','#2f7bf5',['photocraft__hero','photocraft__masks']],['15',2.66,3.4,3.8,'Ai','Illustrator','vectorcraft','Vector','#ea593f',['vectorcraft__hero','vectorcraft__perspective']],['16',5.06,5.6,6.1,'Pr','Premiere Pro','filmcraft','Film','#8a5cf6',['filmcraft__color','filmcraft__keyframes']],['17',7.55,8.2,8.8,'A','AutoCAD','cadcraft','CAD','#13a4c7',['cadcraft__hero','cadcraft__layout']]].forEach(([id,a,g,o,k,on,n,nm,col,im],i)=>{
 s=G(5,a);const f=i%2?-1:1;
 shot(id,s,col,['left','up','iris','up'][i],mat('#ffffff22')+ic(n,80,290,250,'slam@0',{r:-5*f,f:1})+T(365,300,142,'up@.05',nm+'<br>Craft',{c:'x',col:'#fff',w:700})+
 win(im[0],60,625,960,'rise@.12;zoom@.5',{r:-2*f})+win(im[1],150,730,860,`${f>0?'right':'left'}@${Math.max(L(o)-.1,.75)}`,{r:2.5*f})+
 B(80,1225,900,170,`up@${L(g)}`,`<div style="display:flex;align-items:center;height:100%;gap:30px;padding:0 30px"><div class="k" style="font-size:88px;color:var(--red)">Ganti</div><div class="ad" style="width:120px;height:120px;${adIn(k,120)}">${k}</div><div style="font-weight:800;font-size:58px;position:relative;white-space:nowrap">${on}<i class="str" style="position:absolute;left:-6px;top:52%;height:10px;background:var(--red)"></i></div></div>`,{c:'card',r:-1.5*f}),
 (e,l,_t,L)=>$('.str',e).style.width=cl((l-(G(5,o)-G(5,a))-.25)/.25)*104+'%',[[1.45],[1.65],[2.1],[1.9]][i])});
}
// ===== DAN BANYAK LAGI (jeda muzik, frame by frame) =====
const TB=[['Ps','Photoshop','photocraft','PhotoCraft','Edit gambar'],['Ai','Illustrator','vectorcraft','VectorCraft','Ilustrasi vektor'],['Lr','Lightroom','lightcraft','LightCraft','Edit foto RAW'],['F','Figma','figcraft','FigCraft','Design UI/UX'],['Pr','Premiere Pro','filmcraft','FilmCraft','Edit video'],['Ae','After Effects','effectcraft','EffectCraft','Motion graphics'],['Id','InDesign','designcraft','DesignCraft','Susun atur majalah'],['W','Word','wordcraft','WordCraft','Tulis dokumen'],['X','Excel','gridcraft','GridCraft','Spreadsheet'],['P','PowerPoint','deckcraft','DeckCraft','Slaid presentation'],['PDF','Acrobat Pro','pdfcraft','PdfCraft','Edit PDF'],['PT','Pro Tools','soundcraft','SoundCraft','Rakam & mix audio'],['A','AutoCAD','cadcraft','CADCraft','Lukisan teknikal'],['Pt','Substance Painter','texturecraft','TextureCraft','Cat tekstur 3D'],['Ds','Substance Designer','materialcraft','MaterialCraft','Bahan 3D']];
const COL={lightcraft:'#f3a617',figcraft:'#04b87f',effectcraft:'#e03690',designcraft:'#6ea517',wordcraft:'#3c5bdc',gridcraft:'#1d9d54',deckcraft:'#f26b1e',pdfcraft:'#b60127',soundcraft:'#14aac5',texturecraft:'#c3692c',materialcraft:'#178a9c'};
shot('18',G(5,9.78),'var(--yel)','cut',rays('#ffc92e','#ffb800')+T(0,470,330,'slam@0','Dan banyak',{w:1080,al:'center'})+T(0,760,520,'slam@.45','Lagi!',{w:1080,al:'center',col:'var(--red)',r:-4})+
 ['lightcraft','figcraft','effectcraft','wordcraft','pdfcraft','texturecraft'].map((n,i)=>ic(n,[70,820,60,830,360,600][i],[290,300,1200,1190,280,1230][i],170,`pop@${.7+i*.08}`,{r:i%2?9:-9,f:i+1})).join(''),0,[1.3]);
const REST=TB.filter(r=>COL[r[2]]),DUR=.72;
REST.forEach(([k,on,n,nm,d],i)=>{const f=i%2?-1:1;
 shot('19'+'abcdefghijk'[i],BRK+i*DUR,COL[n],'cut',mat('#ffffff22')+win(n+'__hero',50,620,980,'slam@-.1;zoom@0',{r:-1.6*f})+
 ad(k,90,300,190,'slam@-.12',{r:-4*f})+T(310,330,130,'fade@-.1','→',{c:'x',col:'#fff',w:150})+ic(n,490,265,260,'pop@-.06',{r:4*f})+
 T(790,320,40,'fade@0',`${String(i+5).padStart(2,'0')}/15`,{c:'m',col:'#fff',w:200})+
 T(60,1262,nm.length>11?104:122,'up@-.12',nm,{c:'x',col:'#fff'})+T(62,1392,60,'up@-.05',`${d}`,{c:'m',col:'#fff'})+T(62,1470,44,'up@-.02',`ganti ${on}`,{c:'m',col:'#ffffffcc'}),0,[.5])});
const T2=BRK+REST.length*DUR;
shot('20',T2,'var(--paper)','up',mat('#0000000d')+T(60,258,118,'up@.05','Software lama <span style="color:var(--red)">→</span> <span style="color:var(--blue)">ArtCraft</span>',{s:''})+
 B(40,385,1000,1110,'fade@.1',TB.map((r,i)=>`<div class="row" style="top:${i*73}px"></div>`).join(''))+
 TB.map(([k,on,n,nm,d],i)=>{const y=385+i*73,t=.25+i*.13;return ad(k,60,y+6,60,`pop@${t}`,{s:'box-shadow:none;'})+T(138,y+20,36,`left@${t}`,on,{s:'font-family:Archivo;font-weight:700;font-stretch:78%;text-transform:none;letter-spacing:0;'})+T(458,y+18,38,`fade@${t+.08}`,'→',{col:'var(--red)',s:'font-stretch:100%;'})+ic(n,515,y+4,64,`pop@${t+.1}`,{s:'box-shadow:none;'})+T(592,y+18,38,`fade@${t+.12}`,nm,{s:'text-transform:none;font-stretch:82%;font-weight:900;'})+T(830,y+23,29,`fade@${t+.15}`,d,{col:'#666',s:'font-family:Archivo;font-weight:600;font-stretch:88%;text-transform:none;letter-spacing:0;'})}).join(''),(e,l)=>{const p=(l-2.45)/.145;e.querySelectorAll('.row').forEach((r,i)=>{const h=cl(1-Math.abs(p-i)/1.6);r.style.background=`rgba(255,201,46,${p>-1?h:0})`})},[1.15,3.6]);
// ===== PENERANGAN =====
{let s=G(6,.63),L=t=>G(6,t)-s;
shot('21',s,'#f3a617','iris',rays('#f3a617','#e99a08')+T(60,280,130,'up@.1','Yang lagi gila')+photo(130,470,800,608,'jack','slam@.35;zoom@.4',{r:-2,sel:1})+
 T(70,1130,170,`stamp@${L(3.4)}`,'<span class="stamp" style="display:inline-block;background:#fff">Halal ✓</span>',{col:'var(--grn)',r:-5,w:520})+T(430,860,190,`stamp@${L(4.4)}`,'<span class="stamp" style="display:inline-block;background:#fff">Bukan pirate</span>',{col:'var(--red)',r:6,w:640,s:'font-size:150px;'}),0,[1.4,3.7]);
s=G(6,8.13);
shot('22',s,'var(--paper)','up',mat()+T(60,280,120,`up@${.1}`,'Teknologi AI ni')+T(60,385,250,`slam@${L(9.62)}`,'Sah',{col:'var(--grn)'})+T(490,440,110,`up@${L(10.6)}`,'di sisi<br>undang-undang')+
 B(130,690,820,640,'rise@.1',`<div style="padding:54px 60px"><div class="m" style="font-size:34px;color:#888">storytold/photocraft</div><div class="x" style="font-size:78px;margin:22px 0 34px;font-stretch:110%">MIT License</div>${[96,100,88,94,60].map(w=>`<div style="height:18px;border-radius:9px;background:#15141a1c;margin:22px 0;width:${w}%"></div>`).join('')}<div class="m" style="font-size:36px;margin-top:44px">atau Apache-2.0</div></div>`,{c:'card',r:-2})+
 T(560,1110,120,`stamp@${L(9.8)}`,'<span class="stamp" style="display:inline-block;background:#fff">Open source</span>',{col:'var(--grn)',r:-9,w:480,s:'font-size:96px;'}),0,[2.4]);
s=G(6,12.01);
shot('23',s,'#101116','left',mat('#ffffff10')+T(60,330,170,'up@.05','Maksudnya',{col:'#fff'})+T(60,560,150,`up@${L(13.55)}`,'AI yang kita guna',{col:'#9db4ff'})+T(60,780,300,`slam@${L(15.6)}`,'Bukan',{col:'var(--yel)'})+T(60,1040,330,`slam@${L(15.95)}`,'<span style="position:relative">Pirate<i class="str" style="position:absolute;left:-14px;top:46%;height:34px;background:var(--red);transform:rotate(-4deg)"></i></span>',{col:'#fff'}),
 (e,l,_t,L)=>$('.str',e).style.width=cl((l-L(16.15))/.25)*106+'%',[4.0]);
s=G(6,17.16);
shot('24',s,'var(--paper)','up',mat()+T(60,280,170,'up@.05','AI bukan sekadar')+
 B(80,470,900,150,'pop@.35','<div style="display:flex;align-items:center;height:100%;padding:0 40px;font-size:46px;font-weight:600"><span id="pr"></span><span style="margin-left:auto;width:90px;height:90px;border-radius:50%;background:var(--blue);display:grid;place-items:center;color:#fff;font-size:52px;font-weight:900">↑</span></div>',{c:'card'})+
 B(80,670,900,560,`pop@${L(19.4)}`,'<img src="assets/apps/vectorcraft__ribbons.webp" style="width:100%;height:100%;object-fit:cover;border-radius:22px;display:block">',{c:'photo',r:-2.5})+
 B(420,840,560,350,`pop@${L(19.98)}`,'<img src="assets/apps/filmcraft__export.webp" style="width:100%;height:100%;object-fit:cover;display:block"><div style="position:absolute;inset:0;display:grid;place-items:center"><div style="width:120px;height:120px;border-radius:50%;background:#fffe;display:grid;place-items:center;font-size:56px;padding-left:10px">▶</div></div>',{c:'photo',r:4})+T(70,1215,110,`slam@${L(19.5)}`,'<span class="pill" style="background:var(--blue)">Gambar</span>',{r:-4,w:400})+T(600,1215,110,`slam@${L(20.05)}`,'<span class="pill" style="background:var(--red)">Video</span>',{r:3,w:400}),
 (e,l,_t,L)=>$('#pr',e).textContent='Jana gambar sunset neon…'.slice(0,Math.floor(cl((l-.5)/1.2)*24)),[2.95]);
s=G(6,20.96);
const code=['fn main() {','  let app = App::new("PhotoCraft");','  app.add(Layers);','  app.add(Brushes);','  app.add(Curves);','  app.open("gelombang.psd");','  app.run();','}'];
shot('25',s,'#101116','left',mat('#ffffff10')+T(60,280,130,`up@.05`,'AI tolong kita bina',{col:'#fff'})+T(60,395,205,`slam@${L(23.3)}`,'Software sendiri',{col:'var(--yel)',s:'font-size:176px;'})+
 B(60,620,960,440,'rise@.05',`<div style="height:60px;background:#23252d;display:flex;gap:14px;align-items:center;padding:0 24px">${['#ff5f57','#febc2e','#28c840'].map(c=>`<i style="width:20px;height:20px;border-radius:50%;background:${c}"></i>`).join('')}<span class="m" style="color:#888;font-size:26px;margin-left:16px">main.rs</span></div><pre id="cd" class="m" style="padding:26px 34px;font-size:32px;line-height:1.36;color:#cfe0ff;font-weight:500;white-space:pre"></pre>`,{c:'win'})+
 win('photocraft__hero',150,850,860,`rise@${L(22.75)};zoom@${L(22.9)}`,{r:-2})+ic('photocraft',80,1270,170,`pop@${L(23.3)}`,{r:-6,f:1}),
 (e,l,_t,L)=>$('#cd',e).textContent=code.join('\n').slice(0,Math.floor(cl((l-.15)/1.7)*code.join('\n').length)),[1.4,3.1]);}
// ===== PENUTUP =====
{let s=G(7,.66),L=t=>G(7,t)-s;
const st=(n,l,p,y,d,c)=>B(80,y,900,190,`left@${d}`,`<div style="display:flex;align-items:center;gap:32px;height:100%;padding:0 34px"><img src="assets/apps/${n}__icon.webp" style="width:122px;border-radius:28px"><div style="flex:1"><div style="display:flex;justify-content:space-between;align-items:center"><b class="x" style="font-size:46px;font-stretch:112%">${l}</b><span class="m" style="font-size:28px;color:${c};border:3px solid ${c};padding:4px 12px">${p}</span></div><div style="height:26px;border-radius:13px;background:#15141a18;margin-top:22px;overflow:hidden"><div class="bar" data-d="${d}" style="height:100%;border-radius:13px;background:repeating-linear-gradient(120deg,${c} 0 22px,${c}bb 22px 44px)"></div></div></div></div>`,{c:'card'});
shot('26',s,'var(--paper)','up',mat()+T(60,280,250,`slam@${L(1.5)}`,'Tapi ingat!',{col:'var(--red)'})+T(60,520,120,`up@${L(3.3)}`,'Masih dalam pembangunan')+
 st('photocraft','PhotoCraft','EARLY ALPHA',690,L(3.3)+.1,'#e08a00')+st('vectorcraft','VectorCraft','IN DEV',900,L(3.3)+.3,'#2f7bf5')+st('filmcraft','FilmCraft','IN DEV',1110,L(3.3)+.5,'#2f7bf5'),
 (e,l,_t,L)=>e.querySelectorAll('.bar').forEach(b=>b.style.width=out((l-b.dataset.d-.2)/1)*(46+4*Math.sin(l*3))+'%'),[3.4]);
s=G(7,5.42);
shot('27',s,'var(--red)','left',mat('#ffffff1a')+T(60,290,300,'slam@.1','Belum',{col:'#fff'})+T(60,560,150,`up@${L(7.4)}`,'pengganti penuh Adobe',{col:'var(--yel)',s:'font-size:140px;'})+
 B(130,1010,820,26,`fade@.2`,'<div id="beam" style="height:26px;background:#fff;border-radius:13px;position:relative"><div class="ad" style="position:absolute;right:20px;bottom:30px;width:230px;height:230px;background:#fff;color:#eb1000;font-size:62px;font-weight:900">Adobe</div><div class="ic" style="position:absolute;left:40px;bottom:30px;width:150px;height:150px;background:#101116;display:grid;place-items:center"><img src="assets/apps/artcraft-icon.svg" style="width:70%;height:auto"></div></div>')+
 `<svg style="position:absolute;left:440px;top:1030px" width="200" height="200"><path d="M100 0L190 190H10z" fill="#fff"/></svg>`,(e,l,_t,L)=>$('#beam',e).style.transform=`rotate(${13*spring((l-.4)/1)}deg)`,[2.9]);
s=G(7,9.41);
shot('28',s,'#4e7bfb','iris',mat('#ffffff22')+T(60,290,130,`up@${L(10.3)}`,'Kalau projek ni',{col:'#fff'})+T(60,405,250,`slam@${L(11.72)}`,'Berkembang',{col:'var(--yel)'})+
 `<svg style="position:absolute;left:80px;top:700px" width="920" height="640"><path d="M10 600H900M10 600V20" stroke="#fff8" stroke-width="6"/><path id="gr" d="M20 580C260 570 420 500 560 360S760 110 860 60" pathLength="1" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-dasharray="1"/></svg>`+
 ['photocraft','vectorcraft','filmcraft','cadcraft'].map((n,i)=>ic(n,[150,390,610,800][i],[1170,1050,840,650][i],150,`pop@${.6+i*.45}`,{f:i+1,r:i%2?6:-6})).join(''),(e,l,_t,L)=>$('#gr',e).style.strokeDashoffset=1-out((l-.3)/2.4),[2.55]);
s=G(7,12.62);
const app=(n,nm,x,y,a)=>B(x,y,430,380,a,`<div style="padding:34px;text-align:center"><img src="assets/apps/${n}__icon.webp" style="width:170px;border-radius:40px"><div class="x" style="font-size:40px;font-stretch:108%;margin:18px 0">${nm}</div><span style="display:inline-block;background:var(--blue);color:#fff;font-weight:800;font-size:38px;border-radius:40px;padding:10px 44px 12px">RM0</span></div>`,{c:'card',f:x+y});
shot('29',s,'var(--paper)','up',mat()+T(60,280,120,`up@${L(13.2)}`,'Satu hari nanti…')+T(60,385,205,`slam@${L(14.8)}`,'Lebih pilihan')+
 app('photocraft','PhotoCraft',80,610,`pop@${L(15.2)}`)+app('lightcraft','LightCraft',550,610,`pop@${L(15.7)}`)+app('figcraft','FigCraft',80,1020,`pop@${L(16.2)}`)+app('effectcraft','EffectCraft',550,1020,`pop@${L(16.7)}`)+
 T(170,900,200,`stamp@${L(18.05)}`,'<span class="stamp" style="display:inline-block;background:#fff">Jimat duit!</span>',{col:'var(--grn)',r:-7,w:760}),0,[4.2,6.1]);
s=G(7,19.82);
shot('30',s,'var(--yel)','cut',rays('#ffc92e','#ffb800')+photo(140,640,800,700,'point','slam@0;zoom@0',{r:2,sel:1})+T(60,290,300,'slam@0','Apa pendapat')+T(60,560,0,'fade@9','')+T(420,1190,230,'slam@.35','<span class="pill" style="border-radius:0;padding:6px 30px 16px;color:var(--yel)">Korang?</span>',{r:-4,w:600}),0,[.85]);
s=G(7,21.56);
const poll=(t,y,c,a,id)=>B(80,y,900,140,a,`<div id="${id}" style="position:absolute;left:0;top:0;bottom:0;background:${c}44;border-radius:30px"></div><div style="position:relative;display:flex;align-items:center;height:100%;padding:0 44px;font-weight:800;font-size:54px">${t}</div>`,{c:'card',s:'overflow:hidden;'});
shot('31',s,'#101116','left',mat('#ffffff10')+B(80,300,360,360,'left@.05','<img src="assets/apps/artcraft-icon.svg" style="width:62%;height:auto;transform:none">',{c:'ic',s:'background:#fff;display:grid;place-items:center;',r:-5})+B(620,300,360,360,`right@.2`,'Adobe',{c:'ad',s:'background:#eb1000;color:#fff;font-size:104px;font-weight:900;',r:5})+
 T(432,420,125,`stamp@.5`,'VS',{col:'var(--yel)',w:200,al:'center'})+T(60,740,190,`up@.45;xpop@${L(24.9)}`,'Satu hari nanti…',{col:'#fff'})+T(60,740,170,`slam@${L(25.05)}`,'Mampu cabar Adobe?',{col:'#fff',s:'font-size:158px;'})+
 poll('Ya, mampu!',930,'#12a866',`up@${L(22.9)}`,'p1')+poll('Tak semudah tu',1095,'#ea3b2e',`up@${L(23.2)}`,'p2')+cursor(700,1000,`left@${L(26.2)}`),
 (e,l,_t,L)=>{$('#p1',e).style.width='0';$('#p2',e).style.width='0'},[2.4,5.2]);
s=G(7,27.72);
shot('32',s,'var(--paper)','up',mat()+T(60,290,250,'slam@.05','Comment')+T(60,520,430,`slam@${L(28.2)}`,'“Nak”',{col:'var(--red)'})+
 B(80,980,900,150,'up@.1','<div style="display:flex;align-items:center;gap:26px;height:100%;padding:0 30px"><div style="width:88px;height:88px;border-radius:50%;background:#ddd"></div><div id="ty" style="font-size:56px;font-weight:700"></div><div style="margin-left:auto;background:#fe2c55;color:#fff;border-radius:50px;width:96px;height:96px;display:grid;place-items:center;font-size:54px;font-weight:900">↑</div></div>',{c:'card'})+
 ['Nak!','nak bang','NAK 🙋'].map((t,i)=>B([90,470,200][i],[1165,1185,1290][i],320,96,`pop@${1.35+i*.22}`,`<div style="font-size:46px;font-weight:700;padding:18px 34px;white-space:nowrap">${t}</div>`,{c:'card',f:i+1,s:'border-radius:50px;'})).join(''),(e,l,_t,L)=>{const v='Nak'.slice(0,Math.max(0,Math.floor((l-L(28.2))/.12)+1));$('#ty',e).innerHTML=v?v+'<span style="color:#fe2c55">|</span>':'<span style="color:#aaa;font-weight:500">Tambah komen…</span>'},[2.4]);
s=G(7,30.85);
shot('33',s,'#4e7bfb','left',mat('#ffffff22')+T(60,290,130,'up@.05','Aku kasi link, terus',{col:'#fff'})+T(60,400,260,`slam@${L(32.05)}`,'Download',{col:'var(--yel)'})+
 B(80,720,760,190,'left@.1','<div style="padding:36px 44px;font-size:48px;font-weight:700">Ni link ArtCraft korang 👇<div class="m" style="font-size:40px;color:var(--blue);margin-top:14px">getartcraft.com/apps</div></div>',{c:'card',f:1})+
 B(80,960,900,220,`rise@.35`,'<div style="display:flex;align-items:center;gap:34px;height:100%;padding:0 40px"><div style="width:140px;height:140px;border-radius:34px;background:#101116;display:grid;place-items:center"><img src="assets/apps/artcraft-icon.svg" style="width:96px"></div><div style="flex:1"><div style="font-weight:800;font-size:46px">ArtCraft Launcher</div><div style="height:30px;border-radius:15px;background:#15141a1a;margin-top:20px;overflow:hidden"><div id="dl" style="height:100%;background:var(--grn);border-radius:15px"></div></div></div></div>',{c:'card'}),(e,l,_t,L)=>$('#dl',e).style.width=cl((l-.6)/1)*100+'%',[1.65]);
s=G(7,32.66);
shot('34',s,'var(--yel)','iris',rays('#ffc92e','#ffb800')+T(0,330,420,`slam@${L(33.12)}`,'Follow',{w:1080,al:'center'})+
 B(290,760,500,150,`pop@${L(33.3)}`,'<div id="fb" style="height:100%;border-radius:80px;color:#fff;font-weight:800;font-size:64px;display:grid;place-items:center"></div>')+cursor(700,860,`right@${L(33.7)}`)+
 T(0,985,130,`up@${L(34.2)}`,'Lebih banyak cerita',{w:1080,al:'center'})+T(0,1105,220,`slam@${L(34.9)}`,'Teknologi &amp; AI',{w:1080,al:'center',col:'var(--red)',s:'font-size:200px;'}),(e,l,_t,L)=>{const f=l>L(34.35),b=$('#fb',e);b.textContent=f?'Following ✓':'+ Follow';b.style.background=f?'#15141a':'#fe2c55'},[.95,4.8]);}
