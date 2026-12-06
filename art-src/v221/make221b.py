#!/usr/bin/env python3
"""Lifetime 2.2.1: Bosse im Pete-Stil (Geisterbahn, Glotzzwillinge, Schrott-Schorsch, Beton-Bodo) -> www/js/artboss221.js"""
import os, io, json, base64
import numpy as np
from PIL import Image
from scipy import ndimage
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(os.path.join(HERE,'..','..'))
def cut(fn,dil=6):
    a=np.asarray(Image.open(os.path.join(HERE,fn)).convert('RGB')).astype(int)
    mn=a.min(2); mx=a.max(2); bgc=(mn>232)&((mx-mn)<18)
    lab,n=ndimage.label(bgc); border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bg=np.isin(lab,list(border)); fg=~bg
    fg=ndimage.binary_opening(fg,iterations=1)
    L,n=ndimage.label(ndimage.binary_dilation(fg,iterations=dil)); out=[]
    for i,o in enumerate(ndimage.find_objects(L)):
        m=(L[o]==i+1)&fg[o]
        if m.sum()<1500: continue
        rgba=np.zeros(m.shape+(4,),np.uint8); rgba[...,:3]=a[o].clip(0,255); rgba[...,3]=m*255
        out.append(dict(img=rgba,y=(o[0].start+o[0].stop)/2,x=(o[1].start+o[1].stop)/2,h=m.shape[0],w=m.shape[1]))
    # Zeilen bilden
    out.sort(key=lambda d:d['y']); rows=[]
    for d in out:
        if rows and abs(rows[-1][-1]['y']-d['y'])<max(60,d['h']*0.35): rows[-1].append(d)
        else: rows.append([d])
    res=[]
    for r in rows: res+=sorted(r,key=lambda d:d['x'])
    return res
def scale(rgba,w):
    im=Image.fromarray(rgba,'RGBA'); h=max(1,round(im.height*w/im.width))
    im=im.resize((w,h),Image.LANCZOS); a=np.asarray(im).copy(); al=a[...,3]; a[...,3]=np.where(al>110,255,0)
    # 1px dunkle Kontur
    m=a[...,3]>0; ring=ndimage.binary_dilation(m)&~m; b=np.zeros((a.shape[0]+2,a.shape[1]+2,4),np.uint8); b[1:-1,1:-1]=a
    ring2=np.zeros(b.shape[:2],bool); ring2[1:-1,1:-1]=ring
    m2=np.zeros(b.shape[:2],bool); m2[1:-1,1:-1]=m; ring2|=ndimage.binary_dilation(m2)&~m2
    b[ring2]=[18,14,16,255]; return b
def b64(a):
    bio=io.BytesIO(); Image.fromarray(a,'RGBA').save(bio,'PNG',optimize=True); return 'data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode()
J={}; prev=[]
spec={'zerstoerer.jpg':[('zer_kopf',92),('zer_glied',48),('zer_schwanz',50)],
      'zwillinge.jpg':[('zw_ret',74),('zw_spa',74),('zw_ret2',84),('zw_spa2',90)],
      'stahlschaedel.jpg':[('st_kopf',84),('st_saege',54),('st_zange',46),('st_kanone',44),('st_laser',44),('st_arm',64)],
      'golem.jpg':[('go_kopf',62),('go_koerper',96),('go_faustl',40),('go_faustr',40)],
      'drohne.jpg':[('sonde',32)]}
for fn,names in spec.items():
    parts=cut(fn); print(fn,len(parts),[(round(p['x']),round(p['y']),p['w'],p['h']) for p in parts])
    for (nm,w),p in zip(names,parts):
        s=scale(p['img'],w); J[nm]=b64(s); prev.append((nm,s))
p=os.path.join(ROOT,'www','js','artboss221.js')
open(p,'w').write('// automatisch erzeugt von art-src/v221/make221b.py (Bosse im Pete-Stil)\nObject.assign(BART22,'+json.dumps(J)+');\n'); print('bytes',os.path.getsize(p))
W=sum(s.shape[1]+8 for _,s in prev); H=max(s.shape[0] for _,s in prev); c=Image.new('RGBA',(W,H),(60,80,60,255)); x=0
for _,s in prev: c.alpha_composite(Image.fromarray(s,'RGBA'),(x,0)); x+=s.shape[1]+8
os.makedirs(os.path.join(HERE,'out'),exist_ok=True); c.resize((W*2,H*2),Image.NEAREST).save(os.path.join(HERE,'out','bosse.png'))
