"""out/frames -> out/storyboard/*.png"""
import json,os,re,subprocess
L=json.load(open('out/frames/list.json'));N=json.load(open('notes.json'));TL=json.loads(open('timeline.js').read()[10:-1])
os.makedirs('out/storyboard',exist_ok=True)
SEC=[('hook','Hook','01','05'),('intro','Intro','06','09'),('isi','Isi','10','17'),('banyak-lagi','Dan banyak lagi','18','20'),('penerangan','Penerangan','21','25'),('penutup','Penutup','26','34')]
tc=lambda t:f"{int(t//60)}:{t%60:04.1f}"
from html import escape
seen=set();out=[]
for i,(f,t,a,b) in enumerate(SEC,1):
    c=''
    for x in L:
        k=x['id'][:2]
        if not a<=k<=b: continue
        first=x['id'] not in seen;seen.add(x['id'])
        vo=' '.join(w[2] for w in TL['words'] if x['s']-.05<=(w[0]+w[1])/2<x['e']) if first else ''
        n=N.get(k,('Skrin sebenar app, tukar setiap 0.7 saat.','Tone naik'))
        c+=f'''<div class="c"><img src="../frames/{x['n']}.png"><h3><b>{x['id'].upper()}</b> {tc(x['s'])} – {tc(x['e'])}</h3>'''+(f'''<p>{escape(n[0])}</p><p class="s">SFX: {escape(n[1])}</p>'''+(f'<p class="v">“{escape(vo)}”</p>' if vo else '<p class="v">(muzik, tiada VO)</p>') if first else f'<p class="s">sambungan, saat {tc(x["t"])}</p>')+'</div>'
    h=f'''<meta charset=utf-8><link rel=stylesheet href="../../assets/fonts/fonts.css"><style>*{{margin:0;box-sizing:border-box}}body{{width:1600px;padding:56px;background:#f4f0e6;font-family:Archivo;color:#15141a}}h1{{font:900 92px Archivo;font-stretch:62%;text-transform:uppercase;margin-bottom:34px}}.g{{display:grid;grid-template-columns:repeat(4,1fr);gap:40px 28px}}img{{width:100%;border-radius:14px;display:block}}h3{{font-size:25px;font-weight:600;margin:14px 0 6px}}p{{font-size:23px;line-height:1.3}}.s{{color:#666}}.v{{margin-top:6px;font-weight:700}}</style><h1>{i}. {t}</h1><div class=g>{c}</div>'''
    p=f'out/storyboard/{i}-{f}';open(p+'.html','w').write(h);out.append(p)
js="const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all(process.argv.slice(1).map(async f=>{const p=await b.newPage({viewport:{width:1600,height:900}});await p.goto('file://'+process.cwd()+'/'+f+'.html');await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]));await p.screenshot({path:f+'.png',fullPage:true})}));await b.close()})()"
subprocess.run(['node','-e',js,*out],check=True)
