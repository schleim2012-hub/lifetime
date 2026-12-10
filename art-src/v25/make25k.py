#!/usr/bin/env python3
"""Lifetime 2.5: neuer Kriecher (8 Frames, art-src/v25/kriecher25.jpg) -> www/js/artmob25.js"""
import os,json
import numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(os.path.join(HERE,'..','..'))
exec(open(os.path.join(HERE,'..','proc.py')).read().split("ART={'icons'")[0])
im,a,fg,bg=load('v25/kriecher25.jpg'); ys=np.where(fg.sum(1)>2)[0]; band=fg[ys[0]:ys[-1]+1]
xs=np.where(band.sum(0)>0)[0]; x0,x1=xs[0],xs[-1]+1; prof=band.sum(0); n=8; cuts=[x0]
for k in range(1,n):
    c=int(x0+(x1-x0)*k/n); w=int((x1-x0)/n*0.3); cuts.append(c-w+int(np.argmin(prof[c-w:c+w])))
cuts.append(x1); runs=list(zip(cuts[:-1],cuts[1:])); print('frames',runs)
from scipy import ndimage
def big(s,e):
    m=fg[:,s:e].copy(); lab,n=ndimage.label(ndimage.binary_dilation(m,iterations=3)); sz=ndimage.sum(np.ones_like(lab),lab,range(1,n+1)); keep=1+int(np.argmax(sz))
    f2=fg.copy(); f2[:,:s]=False; f2[:,e:]=False; f2[:,s:e]&=(lab==keep); return crop(im,f2,(s,0,e,fg.shape[0]))
sps=[big(s,e) for s,e in runs]
H=max(sp.size[1] for sp in sps); TH=20; sc=TH/H
fr=[]
for sp in sps:
    w,h=sp.size; th=max(4,round(h*sc)); tw=max(4,round(w*sc))
    p=pixelize(sp,tw,th,40,True,True); c=Image.new('RGBA',(44,TH+2)); c.paste(p,((44-tw)//2,TH+2-th-1),p)
    ar=np.asarray(c).copy(); lab,n=ndimage.label(ar[...,3]>0)
    for k in range(1,n+1):
        if (lab==k).sum()<8: ar[lab==k]=0
    fr.append(Image.fromarray(ar,'RGBA'))
dbg=Image.new('RGBA',(44*len(fr),TH+2),(60,70,110,255))
for i,c in enumerate(fr): dbg.alpha_composite(c,(i*44,0))
dbg.resize((dbg.width*6,dbg.height*6),Image.NEAREST).save(HERE+'/out/kriecher25_v4.png')
u=[durl(c) for c in fr]
A={'kriecher':{'idle':[u[1]],'walk':u[0:4],'attack':u[4:6],'hit':[u[6]],'death':[u[7]]}}
p=os.path.join(ROOT,'www','js','artmob25.js'); open(p,'w').write('// automatisch erzeugt von art-src/v25/make25k.py\nconst ART25='+json.dumps(A)+';\n'); print(os.path.getsize(p))
