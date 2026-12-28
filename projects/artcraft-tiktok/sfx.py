"""Cue SFX (masa tempatan shot) + VO + muzik (ducking) -> out/mix.wav"""
import json,subprocess,os,sys,glob
import numpy as np
SR=48000;SK='../../vendor/sfx-kit';A={x['n']:x for x in json.load(open('out/frames/list.json'))}
TL=json.loads(open('timeline.js').read()[10:-1]);st={x['id']:x['s'] for x in A.values()}
def G(v,t):
    for a,s,e,o in TL['segs']:
        if a==v and t<e:return o+max(0,t-s)
C=[]
def c(id,n,t,g=-13):C.append((st[id]+t if isinstance(id,str) else G(id,t),n,g))
c('01','celebration-applause-big',0,-17);c('01','impact-deep-hard',0,-12);c('01','click-mouse-medium',.7);c(1,'impact-heavy-firm',2.22);c(1,'impact-heavy-hard',3.1)
c('02','money-notes',.05,-11);c('02','data-countup-medium',.05,-16);c(1,'impact-medium-hard',4.8);c(1,'money-register',4.9,-15)
for t in(6.75,7.3,7.9):c(1,'pop-medium-in',t,-10)
c('04','whoosh-medium-medium',0);c(1,'tone-ding-high',10.85);c('05','impact-medium-firm',0);c('05','pop-large-in',.35)
c('06','riser-2s-soft',.6,-15);c(2,'boom-hit-strong',2.8,-9);c(2,'shimmer-medium-bright',3.0,-17)
c('07','whoosh-medium-soft',.35);c(2,'whoosh-medium-soft',5.2);c(2,'whoosh-medium-medium',6.4)
c('08','whoosh-slow-soft',0,-16)
for t in(10.6,12.2,12.9):c(2,'impact-medium-firm',t+.2,-11)
c('09','whoosh-fast-hard',0);c('09','digital-process-clear',.6,-18);c(2,'boom-hit-medium',16.55,-9)
for i in range(4):c('10','pop-small-in',.25+i*.22,-14);c('10','notification-message-in-soft',G(3,2.9)-st['10']+.2+i*.42,-13)
c(3,'impact-medium-hard',4.85);c('11','impact-deep-firm',0);c('11','whoosh-medium-medium',.8);c(3,'impact-heavy-hard',10.0)
c('12','whoosh-slow-medium',0);c('12','click-snap-firm',.85,-8);c('12','appear-dissolve',1.0,-12);c(3,'swish-medium',14.45)
for i in range(18):c('13','pop-small-bubble' if i%2 else 'pop-small-in',.35+i*.1,-19)
for k in('14','15','16','17'):c(k,'whoosh-fast-medium',0,-12);c(k,'swipe-medium-firm',.75,-15);c(k,'swish-medium',{'14':1.25,'15':1.4,'16':1.3,'17':1.5}[k],-15)
c('18','impact-deep-hard',0);c('18','boom-hit-strong',.45,-9);c('18','riser-1s-strong',.9,-16)
for i,k in enumerate('abcdefghijk'):c('19'+k,'whoosh-fast-soft',-.09,-12);c('19'+k,'tone-step-%d'%(i%5+1),0,-13);c('19'+k,'impact-light-firm',0,-14)
c('20','whoosh-slow-medium',0)
for i in range(15):c('20','data-tick',.25+i*.13,-13)
c('20','notification-success-chime',2.4,-13)
c('21','whoosh-medium-medium',.3);c(6,'impact-heavy-firm',3.5,-10);c(6,'impact-heavy-hard',4.5,-10)
c('22','foley-paper-touch',.1,-10);c(6,'tone-ding-mid',9.66);c(6,'impact-medium-hard',9.86)
c(6,'impact-heavy-firm',15.6);c(6,'impact-heavy-hard',15.95);c(6,'writing-marker-draw',16.15,-9)
c('24','keyboard-typing-quick-short',.5,-13);c(6,'pop-medium-in',19.4,-10);c(6,'pop-medium-in',19.98,-10)
c('25','keyboard-typing-quick-medium',.15,-13);c(6,'whoosh-medium-hard',22.75);c(6,'shimmer-short-bright',23.3)
c('26','notification-attention-soft',.3);c(7,'impact-heavy-hard',1.55)
for t in(3.4,3.6,3.8):c(7,'whoosh-fast-soft',t,-16)
c('27','impact-deep-hard',.1);c('27','impact-medium-soft',.75)
c('28','riser-2s-soft',.3,-15)
for i in range(4):c('28','tone-step-%d'%(i+1),.6+i*.45,-13)
for t in(15.2,15.7,16.2,16.7):c(7,'pop-medium-in',t,-12)
c(7,'impact-heavy-hard',18.15);c(7,'money-coin-stack',18.2)
c('30','impact-medium-firm',0);c('30','pop-large-in',.35);c('31','whoosh-medium-medium',0);c('31','impact-heavy-firm',.6);c(7,'pop-small-in',22.9);c(7,'pop-small-in',23.2);c(7,'click-mouse-firm',26.6,-10)
c('32','impact-medium-firm',.05);c(7,'boom-hit-medium',28.2,-11)
for i in range(3):c(7,'keyboard-letter-medium',28.2+i*.12,-9);c('32','notification-message-in-clear',1.35+i*.22,-18)
c('33','notification-message-in-clear',.15);c('33','data-progress-short',.6,-15);c('33','notification-success-ding-ding',1.6,-14)
c('34','whoosh-medium-medium',0);c(7,'impact-heavy-hard',33.12);c(7,'click-mouse-firm',34.35,-8);c(7,'celebration-confetti',34.4,-11);c(7,'celebration-popper',34.4,-15)
P={os.path.basename(f)[:-4]:f for f in glob.glob(SK+'/sounds/*/*.wav')}
bad=[n for _,n,_ in C if n not in P]
if bad:sys.exit('tiada: '+','.join(set(bad)))
J=json.load(open(SK+'/sounds.json'));J=J if isinstance(J,list) else J.get('sounds',J)
import re
sync={}
for l in open(SK+'/catalogue.md'):
    m=re.match(r'- `([\w-]+)` .*?sync ([\d.]+) s \((meets[^)]*)',l)
    if m:sync[m[1]]=float(m[2])
def rd(f,ch=2):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,ch)
N=int(TL['dur']*SR);fx=np.zeros((N,2),np.float32);cache={}
for t,n,g in C:
    if n not in cache:
        a=rd(P[n]);cache[n]=a/max(1e-6,abs(a).max())
    a=cache[n];off=0 if n.startswith(('riser','keyboard','data-','celeb')) else sync.get(n,0)
    i=int((t-off)*SR);
    if i<0:a=a[-i:];i=0
    a=a[:N-i];fx[i:i+len(a)]+=a*10**(g/20)*.8
vo=rd('out/vo.wav',1)[:N,0];vo=np.pad(vo,(0,N-len(vo)))
w=int(.05*SR);env=np.sqrt(np.convolve(vo**2,np.ones(w)/w,'same'));on=(env>.012).astype(np.float32)
k=int(.35*SR);duck=np.clip(np.convolve(on,np.ones(k)/k,'same')*2.2,0,1)
m=rd('assets/music.wav');
if len(m)<N:m=np.concatenate([m,m])
m=m[:N].copy();m/=np.sqrt((m**2).mean());m*=(10**(-20/20)*(1-duck)+10**(-30/20)*duck)[:,None];f=int(1.5*SR);m[-f:]*=np.linspace(1,0,f)[:,None]
NM='--tanpa-muzik' in sys.argv;OUT='out/mix-tanpa-muzik.wav' if NM else 'out/mix.wav'
if NM:m*=0
mix=vo[:,None]*1.0+fx*(1-.45*duck)[:,None]+m
mix.astype('<f4').tofile('out/mix.f32')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','out/mix.f32','-af','acompressor=threshold=-16dB:ratio=2.5:attack=8:release=120,loudnorm=I=-14:TP=-2:LRA=9,aresample=48000',OUT],check=True);os.remove('out/mix.f32')
print(len(C),'cue')
