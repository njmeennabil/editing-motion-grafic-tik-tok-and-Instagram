"""Beat asli disintesis (112 BPM, A minor) -> assets/music.wav"""
import json,wave
import numpy as np
SR=48000;B=60/112;D=json.loads(open('timeline.js').read()[10:-1]);T=D['dur'];brk=[s for s in D['segs'] if s[0]==0][0];b0,b1=brk[3],brk[3]+brk[2]
N=int((T+3)*SR);L=np.zeros(N);R=np.zeros(N);bus=np.zeros(N);rng=np.random.default_rng(3)
def put(x,s,g,pan=0,tr=None):
    i=int(s*SR);e=min(N,i+len(x))
    if i>=N:return
    if tr is not None:tr[i:e]+=x[:e-i]*g;return
    L[i:e]+=x[:e-i]*g*(1-pan);R[i:e]+=x[:e-i]*g*(1+pan)
t=lambda d:np.arange(int(d*SR))/SR
def lp(x,a):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(f/a)**4)**.5,len(x))
q=t(.32);kick=np.sin(2*np.pi*(46*q+(150-46)*.028*(1-np.exp(-q/.028))))*np.exp(-q/.11);kick[:90]+=rng.normal(0,.25,90)
q=t(.22);nz=rng.normal(0,1,len(q));clap=(nz-lp(nz,1100));clap*=np.exp(-q/.06)+.7*((q%.011)<.004)*(q<.033);clap=lp(clap,8000)*.5
q=t(.05);h=rng.normal(0,1,len(q));hat=(h-lp(h,7500))*np.exp(-q/.014)
q=t(.22);h=rng.normal(0,1,len(q));oh=(h-lp(h,7000))*np.exp(-q/.07)
f=lambda n:440*2**((n-69)/12)
def pluck(n,d=.42):
    q=t(d);w=sum(np.sin(2*np.pi*f(n)*k*q)/k*np.exp(-q*(5+3.5*k)) for k in range(1,8));return w*np.minimum(1,q/.003)*.5
def bass(n,d):
    q=t(d);w=np.tanh(1.7*(np.sin(2*np.pi*f(n)*q)+.25*np.sin(4*np.pi*f(n)*q)));return w*np.minimum(1,q/.006)*np.minimum(1,(d-q)/.03)
def pad(ns,d):
    q=t(d);w=sum(np.sin(2*np.pi*f(n)*(1+c)*q+n) for n in ns for c in(-.0025,.0025));return w*np.minimum(1,q/.25)*np.minimum(1,(d-q)/.25)/len(ns)
CH=[(33,[57,60,64]),(29,[53,57,60]),(36,[55,60,64]),(31,[55,59,62])]
HK=[(0,69),(.75,72),(1.5,76),(2.25,74),(3,72),(3.5,69)];HK2=[(0,69),(.75,72),(1.5,76),(2,79),(2.75,76),(3.25,74),(3.75,72)]
bar=0
while bar*4*B<T+1:
    s=bar*4*B;full=b0-2<s<b1-.5;intro=s<4*B;r,c=CH[bar%4]
    fillbar=abs(s+4*B-b0)<4*B
    for k in ([0,1.5,2.5] if not full else [0,.75,1.5,2,2.75]):put(kick,s+k*B,.95)
    for k in(1,3):put(clap,s+k*B,.55)
    for k in range(16 if full else 8):
        st=k*(.25 if full else .5);sw=.02 if k%2 else 0;put(hat,s+st*B+sw,(.22 if k%2 else .14)*(1.2 if full else 1),.25)
    put(oh,s+3.5*B,.16,-.25)
    for k,d,o in((0,1.3,0),(1.5,.8,0),(2.5,.6,12),(3.25,.6,0)):put(bass(r+o,d*B),s+k*B,.42,tr=bus)
    if not intro or full:
        for k,n in(HK2 if bar%4==3 else HK):
            put(pluck(n),s+k*B,.22,.3);put(pluck(n),s+(k+.75)*B,.08,-.5)
            if full:put(pluck(n+12),s+k*B,.12,-.3)
    put(pad(c,4*B),s,.085 if not full else .12)
    bar+=1
# bass & pad turun setiap kick (sidechain)
bi=(np.arange(N)/SR/B)%1;duck=.45+.55*np.clip(bi/.4,0,1);L+=bus*duck;R+=bus*duck
x=np.tanh(np.stack([L,R],1)[:int(T*SR)+SR]*.8);x/=abs(x).max()/.9
w=wave.open('assets/music.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
