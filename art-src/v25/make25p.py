#!/usr/bin/env python3
"""Lifetime 2.5: detaillierte Portraits (Spieler-Varianten + Lasse/Kurt/Quak) -> www/js/port25.js"""
import os,json,base64,io
import numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(os.path.join(HERE,'..','..'))
def mag(a): r,g,b=a[...,0].astype(int),a[...,1].astype(int),a[...,2].astype(int); return (r>150)&(b>70)&(g<90)&(r-g>110)
def segs(v,minlen=40):
    out=[];x=0
    while x<len(v):
        if v[x]:
            s=x
            while x<len(v) and v[x]: x+=1
            if x-s>=minlen: out.append((s,x))
        x+=1
    return out
def url(im):
    b=io.BytesIO(); im.save(b,'PNG',optimize=True); return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
S=48; out={}; dbg=[]
# Spieler: Magenta freistellen
im=Image.open(HERE+'/player_ports25.jpg').convert('RGBA'); a=np.asarray(im).copy(); fg=~mag(a)
rows=segs(fg.sum(1)>3)
names=['player_h0','player_h1','player_h2','player_h3','player_h4','player_mask','player_helm','player_hat']; i=0
for (y0,y1) in rows:
    for (x0,x1) in segs(fg[y0:y1].sum(0)>3):
        m=fg[y0:y1,x0:x1]; ys,xs=np.where(m); bx0,bx1,by0,by1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
        sub=a[y0:y1,x0:x1].copy(); sub[...,3]=np.where(m,255,0)
        w=bx1-bx0; h=by1-by0; side=max(w,h); cx=(bx0+bx1)//2
        sq=Image.new('RGBA',(side,side)); piece=Image.fromarray(sub[by0:by1,bx0:bx1],'RGBA'); sq.paste(piece,(side//2-(cx-bx0),side-h),piece)
        p=sq.resize((S,S),Image.LANCZOS); ar=np.asarray(p).copy(); ar[...,3]=np.where(ar[...,3]>110,255,0); p=Image.fromarray(ar,'RGBA')
        out[names[i]]=url(p); dbg.append(p); i+=1
print('player',i)
# NPCs: dunkle Quadrate
im=Image.open(HERE+'/npc_ports25.jpg').convert('RGB'); a=np.asarray(im); fg=~mag(np.dstack([a,np.full(a.shape[:2],255,np.uint8)]))
y0,y1=segs(fg.sum(1)>200)[0]
for k,(x0,x1) in zip(['kater','krawatte','frosch'],segs(fg[y0:y1].sum(0)>(y1-y0)*0.8)):
    side=min(x1-x0,y1-y0); c=im.crop((x0+3,y0+3,x0+side-3,y0+side-3)).resize((S,S),Image.LANCZOS).convert('RGBA'); out[k]=url(c); dbg.append(c)
print('keys',list(out))
d=Image.new('RGBA',(len(dbg)*S*3,S*3),(30,30,40,255))
for j,p in enumerate(dbg): d.alpha_composite(p.resize((S*3,S*3),Image.NEAREST),(j*S*3,0))
d.save(HERE+'/out/ports25.png')
js='// automatisch erzeugt von art-src/v25/make25p.py\nconst PORT25='+json.dumps(out)+';\nif(typeof ART!=="undefined"){ ART.port=ART.port||{}; for(const k in PORT25) ART.port[k]=PORT25[k]; ART.port.player=PORT25.player_h0; }\n'
p=os.path.join(ROOT,'www','js','port25.js'); open(p,'w').write(js); print(os.path.getsize(p))
