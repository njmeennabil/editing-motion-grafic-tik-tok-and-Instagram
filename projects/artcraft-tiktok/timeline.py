"""Potong & susun VO -> out/vo.wav + timeline.js (masa setiap potongan & perkataan)."""
import json,os,subprocess,wave
import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs('out',exist_ok=True)
SR=48000; BREAK=12.6; TAIL=1.3
EDL={1:[(0,8.25),(8.7,11.85),(12.3,13.45)],
2:[(0,3.75),(4.1,9.85),(10.15,11.35),(11.85,13.55),(14.02,17.55)],
3:[(0,5.78),(6.35,7.36),(7.82,11.55),(11.8,14.85)],
4:[(1.15,5.5)],
5:[(.5,2.15),(2.65,4.45),(5.05,9.45),(9.75,11.7)],
# VO6: buang "dan bila korang guna takkan crash" dan "dan illegal"
6:[(.62,2.4),(2.65,3.75),(4.1,5.1),(8.12,9.86),(10.53,11.45),(12.0,12.9),(13.15,15.25),(15.5,16.65),(17.15,20.45),(20.95,24.25)],
7:[(.65,2.05),(2.5,5.05),(5.4,8.75),(9.4,9.95),(10.2,12.25),(12.55,19.1),(19.8,20.85),(21.55,27.0),(27.7,28.65),(28.95,37.15)]}
DROP=[(6,5.0,8.12),(6,9.86,10.53)]
GAIN={1:17.3,2:18.0,3:20.1,4:22.2,5:17.4,6:23.4,7:21.6}
FIX={'mengucutkan':'wujudkan','diunakan':'digunakan','ujudkan':'wujudkan','kasih':'kasi','bayangkan':'Bayangkan','tapi':'Tapi','student':'student'}
t=0.0;segs=[];words=[];buf=[];
for v,cuts in EDL.items():
    raw=subprocess.run(['ffmpeg','-v','error','-i',f'assets/vo/vo{v}.m4a','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    a=np.frombuffer(raw,np.float32)*10**((GAIN[v]-17)/20)
    ws=[w for s in json.load(open(f'assets/vo/vo{v}.json')) for w in s['w']]
    for (s,e) in cuts:
        c=a[int(s*SR):int(e*SR)].copy();n=int(.008*SR);c[:n]*=np.linspace(0,1,n);c[-n:]*=np.linspace(1,0,n)
        segs.append([v,s,e,round(t,3)]);buf.append(c)
        for w in ws:
            # perkataan milik potongan yang paling bertindih; DROP = sengaja dibuang
            m=(w[0]+w[1])/2;ov=lambda c:min(w[1],c[1])-max(w[0],c[0])
            if any(v==d[0] and d[1]<=m<d[2] for d in DROP): continue
            if max(cuts,key=ov)==(s,e):
                x=FIX.get(w[2],w[2])
                if x: words.append([round(t+max(w[0],s)-s,3),round(t+min(w[1],e)-s,3),x,v])
        t+=len(c)/SR
    if v==5: segs.append([0,0,BREAK,round(t,3)]);buf.append(np.zeros(int(BREAK*SR),np.float32));t+=BREAK
buf.append(np.zeros(int(TAIL*SR),np.float32));t+=TAIL
x=np.concatenate(buf);x=np.clip(x,-.98,.98)
w=wave.open('out/vo.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes())
# gabung "beratus" "-ratus"
o=[]
for q in words:
    if q[2].startswith('-') and o:o[-1][1]=q[1];o[-1][2]+=q[2]
    else:o.append(q)
open('timeline.js','w').write('window.TL='+json.dumps(dict(dur=round(t,3),segs=segs,words=o),ensure_ascii=False)+';')
print('dur',t);[print(s) for s in segs]
