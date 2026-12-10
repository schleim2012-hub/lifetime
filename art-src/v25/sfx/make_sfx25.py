#!/usr/bin/env python3
"""Lifetime 2.5: wuchtigere, realistischere Klänge (prozedural, numpy) -> www/js/sfxdata25.js
Kettensäge: Zweitakt-Modell (Auspuff-Pulse je Zündung, Schalldämpfer-Resonanzen, Übersteuerung, Ketten-Rasseln)."""
import numpy as np, subprocess, base64, os, wave
SR=44100; rng=np.random.default_rng(25); HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(os.path.join(HERE,'..','..','..'))
def bp(x,f,q):  # 2-Pol-Bandpass (RBJ)
    w=2*np.pi*f/SR; al=np.sin(w)/(2*q); b0,b1,b2=al,0,-al; a0,a1,a2=1+al,-2*np.cos(w),1-al
    return lf(x,[b0/a0,b1/a0,b2/a0],[1,a1/a0,a2/a0])
def lp(x,f,q=0.707):
    w=2*np.pi*f/SR; al=np.sin(w)/(2*q); c=np.cos(w); b=[(1-c)/2,1-c,(1-c)/2]; a=[1+al,-2*c,1-al]; return lf(x,[v/a[0] for v in b],[1,a[1]/a[0],a[2]/a[0]])
def hp(x,f,q=0.707):
    w=2*np.pi*f/SR; al=np.sin(w)/(2*q); c=np.cos(w); b=[(1+c)/2,-(1+c),(1+c)/2]; a=[1+al,-2*c,1-al]; return lf(x,[v/a[0] for v in b],[1,a[1]/a[0],a[2]/a[0]])
def lf(x,b,a):
    from scipy.signal import lfilter; return lfilter(b,a,x)
def env(n,a,d): t=np.arange(n)/SR; e=np.exp(-t/d); k=int(a*SR); 
def ad(n,att,dec):
    t=np.arange(n)/SR; e=np.exp(-t/dec); k=max(1,int(att*SR)); e[:k]*=np.linspace(0,1,k); return e
def norm(x,p=0.9): return x/max(1e-9,np.max(np.abs(x)))*p
def saw_loop(dur=2.6,rpm=6600,load=0.0):
    n=int(dur*SR); out=np.zeros(n); f0=rpm/60
    t=0.0; ph=0
    while t<dur:
        wob=1+0.025*np.sin(2*np.pi*3.1*t)+0.012*np.sin(2*np.pi*7.3*t)+rng.normal(0,0.012)
        per=1/(f0*wob); i=int(t*SR); L=int(0.012*SR)
        if i+L<n:
            k=np.arange(L)/SR; amp=0.75+rng.normal(0,0.12)
            if rng.random()<0.025: amp*=0.35   # Fehlzündung
            pulse=amp*np.exp(-k/0.0016)*(1+0.18*rng.normal(0,1,L))
            out[i:i+L]+=pulse
        t+=per
    body=bp(out,190,1.3)*1.4+bp(out,430,2.2)*1.1+bp(out,1150,3)*0.6+bp(out,2400,4)*0.25+lp(out,140)*0.8
    body=np.tanh(body*2.2)
    rasp=bp(rng.normal(0,1,n),3600,1.2)+bp(rng.normal(0,1,n),6200,1.5)*0.5
    tt=np.arange(n)/SR; am=0.55+0.45*np.abs(np.sin(np.pi*f0*tt))
    x=body*0.9+rasp*am*(0.04+0.12*load)
    if load>0: x+=np.tanh(bp(rng.normal(0,1,n),1700,0.9)*2)*0.2*load   # Holz-Schnarren
    x=hp(x,45); 
    # nahtlos: Ende in Anfang überblenden
    c=int(0.25*SR); x[:c]=x[:c]*np.linspace(0,1,c)+x[-c:]*np.linspace(1,0,c); x=x[:-c]
    return norm(x,0.85)
def hit():
    n=int(0.32*SR); t=np.arange(n)/SR
    thump=np.sin(2*np.pi*(95*t-55*t*t*3))*ad(n,0.002,0.07)
    crack=bp(rng.normal(0,1,n),1800,1.0)*ad(n,0.0005,0.018)*0.9
    flesh=lp(rng.normal(0,1,n),700)*ad(n,0.003,0.06)*1.3
    return norm(np.tanh((thump*1.2+crack+flesh)*2.2),0.92)
def swish():
    n=int(0.3*SR); t=np.arange(n)/SR; x=rng.normal(0,1,n); e=np.sin(np.pi*np.clip(t/0.26,0,1))**2
    seg=[bp(x[i:i+512],600+3000*(i/n),2.5) for i in range(0,n,512)]; y=np.concatenate(seg)[:n]
    return norm(y*e+lp(x,300)*e*0.35,0.8)
def mine():
    n=int(0.4*SR); t=np.arange(n)/SR; y=np.zeros(n)
    for f,a,d in [(2350,0.5,0.09),(3720,0.35,0.06),(5150,0.2,0.04),(1180,0.3,0.12)]: y+=a*np.sin(2*np.pi*f*t)*ad(n,0.0003,d)
    y+=bp(rng.normal(0,1,n),2600,0.8)*ad(n,0.0004,0.02)*0.8+lp(rng.normal(0,1,n),900)*ad(n,0.002,0.05)*0.9
    grit=np.zeros(n)
    for _ in range(9): i=int(rng.uniform(0.02,0.2)*SR); L=300; grit[i:i+L]+=bp(rng.normal(0,1,L),3000,2)*0.25*np.exp(-np.arange(L)/60)
    return norm(np.tanh((y+grit)*1.6),0.85)
def gift():  # Gift-Zischen + Blubbern
    n=int(0.7*SR); t=np.arange(n)/SR; y=hp(rng.normal(0,1,n),3000)*ad(n,0.02,0.25)*0.35
    for _ in range(7):
        i=int(rng.uniform(0,0.45)*SR); L=int(0.05*SR); k=np.arange(L)/SR; f=rng.uniform(300,700)
        y[i:i+L]+=np.sin(2*np.pi*(f*k+f*1.8*k*k*20))*np.exp(-k/0.015)*0.6
    return norm(lp(y,6000),0.75)
def schleim():  # Schmatzen/Platschen
    n=int(0.45*SR); t=np.arange(n)/SR; f=np.clip(420-700*t,90,None); ph=np.cumsum(2*np.pi*f/SR)
    y=np.sin(ph)*ad(n,0.004,0.09)*0.8+lp(rng.normal(0,1,n),1200)*ad(n,0.002,0.05)*0.9
    y+=bp(rng.normal(0,1,n),900,3)*ad(n,0.08,0.12)*0.5
    return norm(np.tanh(y*1.8),0.8)
def kotze():
    n=int(0.8*SR); t=np.arange(n)/SR; f=170+60*np.sin(2*np.pi*5*t); ph=np.cumsum(2*np.pi*f/SR)
    g=np.sign(np.sin(ph))*0.3+lp(rng.normal(0,1,n),800)*0.9
    y=g*ad(n,0.03,0.35); y=bp(y,600,0.8)*1.5+lp(y,400)
    return norm(np.tanh(y*2),0.8)
S={'saw':saw_loop(),'sawcut':saw_loop(rpm=5600,load=1.0),'hit':hit(),'swish':swish(),'mine':mine(),'gift':gift(),'schleim':schleim(),'kotze':kotze()}
os.makedirs(HERE+'/out',exist_ok=True); D={}
for k,x in S.items():
    w=HERE+'/out/'+k+'.wav'; m=HERE+'/out/'+k+'.mp3'
    with wave.open(w,'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(x,-1,1)*32000).astype('<i2').tobytes())
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-b:a','96k',m],check=True)
    D[k]='data:audio/mpeg;base64,'+base64.b64encode(open(m,'rb').read()).decode()
p=os.path.join(ROOT,'www','js','sfxdata25.js')
open(p,'w').write('// Lifetime 2.5 – prozedurale Klänge (art-src/v25/sfx/make_sfx25.py)\nconst SFX_DATA25={\n'+''.join(f"{k}:'{v}',\n" for k,v in D.items())+'};\nif(typeof SFX_DATA!=="undefined"){ for(const k in SFX_DATA25) SFX_DATA["x25_"+k]=SFX_DATA25[k]; }\n')
print({k:round(len(v)/1024) for k,v in D.items()}, os.path.getsize(p))
