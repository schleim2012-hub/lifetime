#!/usr/bin/env python3
"""Lifetime 2.0: restliche Kreaturen/Bosse im Pete-Stil -> www/js/artmob20.js
Quellen: art-src/v20/<name>.jpg (3 Reihen: Idle / 4x Laufen / 4x Angriff); Treffer- und Tod-Frames werden aus Idle abgeleitet."""
import sys, os, json
import numpy as np
from PIL import Image
HERE20=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE20,'..','v09')); sys.argv=[sys.argv[0]]
import sheets9
from sheets9 import *
sheets9.HERE=HERE20
src=open(os.path.join(HERE20,'..','v10','make10.py')).read().split("for name in ['kalle'")[0].split('R = {}')[1]
exec(src)
# Zielhöhe (wie bisher im Spiel), Reihenbelegung
CFG={ 'kriecher':dict(H=22,rows=(0,0,2)), 'spinne':dict(H=26), 'hund':dict(H=26,zombie=True), 'geier':dict(H=26),
  'brocken':dict(H=56), 'doppelkopf':dict(H=48), 'armige':dict(H=54), 'spinnenfrau':dict(H=34),
  'fleischberg':dict(H=74), 'geierkoenigin':dict(H=62), 'kuhfrau':dict(H=42), 'knochenwache':dict(H=44), 'mumie':dict(H=44), 'echsenkrieger':dict(H=46), 'kuerbiskopf':dict(H=46), 'frostmann':dict(H=42), 'seelenfresser':dict(H=30) }
def rot(a,deg):
    im=Image.fromarray(a,'RGBA').rotate(deg,expand=True,resample=Image.NEAREST); b=np.asarray(im); ys,xs=np.nonzero(b[...,3]>0)
    return b[ys.min():ys.max()+1, xs.min():xs.max()+1].copy()
def zombify(a):
    a=a.copy(); rgb=a[...,:3].astype(float); g=rgb.mean(2,keepdims=True)
    rgb=rgb*0.55+g*0.45; rgb[...,0]*=0.92; rgb[...,1]*=1.02; rgb[...,2]*=0.9; rgb*=0.9
    a[...,:3]=rgb.clip(0,255).astype('uint8'); return a
R={}
for name,c in CFG.items():
    fn=os.path.join(HERE20,name+'.jpg'); best=None
    for dil in (6,4,3,8,2):
        a,r=sheet_rows10(fn,dil=dil,show=False)
        r=[[o for o in row if o['area']>0.3*max(q['area'] for q in row)] for row in r]
        L=[len(x) for x in r]
        ri,rw,ra=c.get('rows',(0,1,2))
        if len(r)>max(ri,rw,ra) and len(r[rw])==4 and len(r[ra])==4 and len(r[ri])>=1: best=(dil,a,r); break
    if not best: print('FAIL',name,L); continue
    dil,a,r=best
    ri,rw,ra=c.get('rows',(0,1,2))
    fr=take(a,r,[('idle',ri,[0]),('walk',rw,[0,1,2,3]),('attack',ra,[0,1,2,3])])
    if c.get('zombie'): fr={k:[zombify(x) for x in v] for k,v in fr.items()}
    idle=fr['idle'][0]; fr['hit']=[idle.copy()]; fr['death']=[rot(idle,-35), rot(idle,-90)]
    ref=('walk',0)
    pf=(('idle',1.0),('hit',1.0)) if name=='fleischberg' else ()
    # Tod-Frames liegen: Höhe = Breite des Idle-Bilds -> separat skalieren (perframe relativ zu H)
    fr2=build(name,fr,c['H'],ref,NC=40,perframe=pf)
    R[name]=fr2; preview(name,fr2); print(name,'dil',dil,{k:(len(v),v[0].size) for k,v in fr2.items()})
js={k:{an:[b64(i) for i in v] for an,v in fr.items()} for k,fr in R.items()}
p=os.path.join(sheets9.ROOT,'www','js','artmob20.js')
open(p,'w').write('// automatisch erzeugt von art-src/v20/make20.py (Kreaturen & Bosse im Pete-Stil)\nconst ART20='+json.dumps(js)+';\n')
print('bytes',os.path.getsize(p))
