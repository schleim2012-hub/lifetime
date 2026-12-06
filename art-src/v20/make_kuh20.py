#!/usr/bin/env python3
"""Berta (Kuhfrau) aus Petes Vorlage: art-src/pete_feedback/kuhfrau/sheet_laufen.png / sheet_kampf.png (je 8 Frames 128x256)
-> ersetzt ART20.kuhfrau in www/js/artmob20.js"""
import sys,os,json,re
import numpy as np
from PIL import Image
H20=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(H20,'..','v09')); sys.argv=[sys.argv[0]]
import sheets9; from sheets9 import build,b64,preview; sheets9.HERE=H20
SRC=os.path.join(H20,'..','pete_feedback','kuhfrau')
def cells(fn):
    im=np.asarray(Image.open(os.path.join(SRC,fn)).convert('RGBA')); out=[]
    for i in range(8):
        c=im[:,i*128:(i+1)*128].copy(); c[...,3]=np.where(c[...,3]>100,255,0); ys,xs=np.nonzero(c[...,3])
        out.append(c[ys.min():ys.max()+1,xs.min():xs.max()+1].copy())
    return out
def rot(a,deg):
    im=Image.fromarray(a,'RGBA').rotate(deg,expand=True,resample=Image.NEAREST); b=np.asarray(im); ys,xs=np.nonzero(b[...,3]>0); return b[ys.min():ys.max()+1,xs.min():xs.max()+1].copy()
def breathe(a,k):  # Atmen: Oberkörper um k Pixel (Quelle) stauchen
    h=a.shape[0]; cut=int(h*0.55); top=Image.fromarray(a[:cut],'RGBA').resize((a.shape[1],cut-k),Image.NEAREST)
    o=np.zeros_like(a); o[k:cut]=np.asarray(top); o[cut:]=a[cut:]; return o
W=cells('sheet_laufen.png'); K=cells('sheet_kampf.png')
idle=W[0]
fr={'idle':[idle,breathe(idle,2),breathe(idle,4),breathe(idle,2)],'walk':W,'attack':K[1:7],'hit':[K[7]],'death':[rot(idle,-35),rot(idle,-90)]}
H=int(os.environ.get('KH','48'))
out=build('kuhfrau',fr,H,('idle',0),NC=56,sat=1.06,perframe=())
preview('kuhfrau',out)
js={an:[b64(i) for i in v] for an,v in out.items()}
p=os.path.join(H20,'..','..','www','js','artmob20.js'); s=open(p).read()
pre='const ART20='; j=json.loads(s[s.index(pre)+len(pre):s.rindex(';')]); j['kuhfrau']=js
open(p,'w').write(s[:s.index(pre)]+pre+json.dumps(j)+';\n'); print({k:(len(v),v[0].size) for k,v in out.items()},os.path.getsize(p))
