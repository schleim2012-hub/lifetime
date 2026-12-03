#!/usr/bin/env python3
"""Lifetime 1.1: Sounddesign für das Intro-Video (9,2 s) – Kabine, Alarm, Sturzflug, Aufprall, Feuer & Wind. Rein synthetisch."""
import numpy as np, wave
from scipy import signal
SR=44100; D=9.22; N=int(SR*D); t=np.arange(N)/SR
rng=np.random.default_rng(11)
def env(a,b,fi=0.05,fo=0.05):
    e=np.zeros(N); i0,i1=int(a*SR),min(N,int(b*SR)); n=i1-i0
    if n<=0: return e
    x=np.ones(n); k=max(1,int(fi*SR)); x[:k]*=np.linspace(0,1,k); k=max(1,int(fo*SR)); x[-k:]*=np.linspace(1,0,k); e[i0:i1]=x; return e
def lp(x,f,o=2): b,a=signal.butter(o,f/(SR/2)); return signal.lfilter(b,a,x)
def hp(x,f,o=2): b,a=signal.butter(o,f/(SR/2),'high'); return signal.lfilter(b,a,x)
def bp(x,f1,f2,o=2): b,a=signal.butter(o,[f1/(SR/2),f2/(SR/2)],'band'); return signal.lfilter(b,a,x)
def noise(): return rng.standard_normal(N)
def pink():
    w=np.fft.rfft(noise()); f=np.fft.rfftfreq(N,1/SR); f[0]=1; return np.fft.irfft(w/np.sqrt(f),N)/ 20
L=np.zeros(N); R=np.zeros(N)
def add(x,g=1,pan=0.0): global L,R; L+=x*g*(1-max(0,pan)); R+=x*g*(1+min(0,pan))
# 1) Triebwerk/Kabine: tiefes Brummen 0–7 s, im Sturz steigend
pitch=np.where(t<5,1.0,1.0+np.clip((t-5)/2,0,1)**1.5*1.6)
ph=2*np.pi*np.cumsum(92*pitch)/SR
drone=0.5*np.sin(ph)+0.3*np.sin(2*ph+0.3)+0.15*np.sin(3.02*ph)
drone*=1+0.08*np.sin(2*np.pi*0.7*t)
cabin=lp(pink(),420)*3
whine_ph=2*np.pi*np.cumsum(1450*pitch**1.25)/SR; whine=0.06*np.sin(whine_ph)*(1+0.3*np.sin(2*np.pi*5*t))
eng=(drone*0.35+cabin*0.5+whine)*(env(0,7.02,0.6,0.02))*np.where(t<5,0.55,0.55+np.clip((t-5)/2,0,1)*0.9)
add(eng,1)
# 2) brennende Stadt draußen (gedämpftes Knistern + ferne Sirene) 0–2.2 s
crk=np.zeros(N); idx=rng.choice(int(2.2*SR),260)
for i in idx: crk[i]=rng.uniform(-1,1)
crk=lp(signal.lfilter([1],[1,-0.6],crk),1800)*1.6
sir=0.04*np.sin(2*np.pi*np.cumsum(700+180*np.sin(2*np.pi*0.45*t))/SR)
add((crk+lp(sir,1200))*env(0,2.3,0.3,0.4),1,0.3)
# 3) Anschnall-Gong bei 2.15 s (zwei Töne)
def bell(at,f,g):
    e=np.zeros(N); i=int(at*SR); n=int(1.6*SR); n=min(n,N-i); tt=np.arange(n)/SR
    e[i:i+n]=(np.sin(2*np.pi*f*tt)+0.35*np.sin(2*np.pi*f*2.76*tt)+0.2*np.sin(2*np.pi*f*5.4*tt))*np.exp(-tt*3.2)*g; return e
add(bell(2.12,1047,0.22)+bell(2.55,831,0.22),1,-0.1)
# 4) Alarm 3.0–5.1 s: Master-Warnung (Wechselton) + rote Hupe
alarm=np.zeros(N)
for k in range(9):
    a=3.0+k*0.24; f=1320 if k%2==0 else 990
    i=int(a*SR); n=int(0.17*SR); tt=np.arange(n)/SR
    s=np.sign(np.sin(2*np.pi*f*tt))*0.5+np.sin(2*np.pi*f*tt)*0.5
    s*=np.minimum(1,np.minimum(tt/0.008,(0.17-tt)/0.02)); alarm[i:i+n]+=s
alarm=lp(alarm,3500)*0.16
add(alarm,1,0.15)
# 5) Turbulenzen: dumpfe Stöße + Metallknarzen 3.3–5.6 s
turb=np.zeros(N)
for a in [3.35,3.8,4.15,4.6,4.85,5.2,5.45]:
    i=int(a*SR); n=int(0.45*SR); tt=np.arange(n)/SR
    turb[i:i+n]+=(rng.standard_normal(n)*np.exp(-tt*9))*rng.uniform(0.6,1)
turb=lp(turb,260,3)*5
creak=np.zeros(N)
for a in [3.6,4.4,5.0]:
    i=int(a*SR); n=int(0.5*SR); tt=np.arange(n)/SR; f=180+60*np.sin(2*np.pi*3*tt)
    creak[i:i+n]+=signal.sawtooth(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*tt/0.5)*0.12
creak=bp(creak,300,2200)
add(turb,1); add(creak,1,-0.3)
# Schreie/Panik (gefiltertes Rauschen, Formant-artig) 4.4–5.2
pan=bp(noise(),700,1600)*0.05*env(4.4,5.3,0.1,0.3)*(1+0.6*np.sin(2*np.pi*6*t))
add(pan,1,0.4)
# 6) Sturzflug: Wind-Fauchen mit Sweep 5.0–7.0
sw=np.zeros(N); x=noise()
for seg in range(20):
    a=5.0+seg*0.1; f=400+seg*90; i0=int(a*SR); i1=int((a+0.12)*SR)
    sw[i0:i1]+=bp(x[i0-2000:i1],f*0.6,f*1.6)[2000:]
wind_dive=sw*np.clip((t-5)/2,0,1)**1.2*0.6*env(5.0,7.01,0.2,0.01)
add(wind_dive,1)
# 7) Aufprall 7.0 s: Subwumms + Krachen + Metall
imp=np.zeros(N); i=int(7.0*SR); n=N-i; tt=np.arange(n)/SR
sub=np.sin(2*np.pi*(55*np.exp(-tt*2)+28)*tt)*np.exp(-tt*2.2)*1.3
crash=lp(rng.standard_normal(n),2500)*np.exp(-tt*5)*1.1+hp(rng.standard_normal(n),3000)*np.exp(-tt*14)*0.5
metal=sum(np.sin(2*np.pi*f*tt+rng.uniform(0,6))*np.exp(-tt*rng.uniform(4,8)) for f in [412,587,933,1311,1877])*0.09
imp[i:]=sub+crash+metal
# zweite Explosion 7.55 s
i2=int(7.55*SR); n2=N-i2; t2=np.arange(n2)/SR
imp[i2:]+=np.sin(2*np.pi*(45*np.exp(-t2*2.5)+25)*t2)*np.exp(-t2*1.8)*0.9+lp(rng.standard_normal(n2),1200)*np.exp(-t2*3)*0.8
add(imp,2.6)
# 8) danach: Feuer-Knistern, leiser Wind, Pfeifton im Ohr, Stille
crk2=np.zeros(N); idx=rng.choice(np.arange(int(7.5*SR),N),500)
for j in idx: crk2[j]=rng.uniform(-1,1)
crk2=lp(signal.lfilter([1],[1,-0.5],crk2),3000)*1.2*env(7.5,9.22,0.3,0.9)
wind=lp(bp(noise(),150,900),600)*0.25*(1+0.4*np.sin(2*np.pi*0.3*t))*env(7.6,9.22,0.8,0.6)
ring=0.025*np.sin(2*np.pi*3600*t)*env(7.05,9.0,0.05,1.6)
add(crk2,1,-0.2); add(wind,1,0.2); add(ring,1)
# Hall: kurze Faltung
ir=rng.standard_normal(int(0.35*SR))*np.exp(-np.arange(int(0.35*SR))/SR*14)*0.12
L=L+signal.fftconvolve(L,ir)[:N]*0.5; R=R+signal.fftconvolve(R,ir[::-1].copy())[:N]*0.5
st=np.stack([L,R],1); st=hp(st.T,30).T
# sanfter Limiter
pk=np.max(np.abs(st)); st=st/pk*0.98; st=np.tanh(st*1.6)/np.tanh(1.6)*0.93
fade=np.ones(N); fade[-int(0.35*SR):]=np.linspace(1,0,int(0.35*SR)); fade[:int(0.02*SR)]=np.linspace(0,1,int(0.02*SR)); st*=fade[:,None]
w=wave.open('intro11.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes()); w.close(); print('ok')
