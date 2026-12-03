#!/usr/bin/env python3
"""Lifetime 0.9: Petes Sprite-Sheets (art-src/pete_0912/*.png, weißer Hintergrund) -> Spielsprites -> www/js/artnpc9.js
Freistellen (Weiß/Schatten/Wasserzeichen weg, Saum abgetragen), Figuren je Zeile finden, gemeinsam skalieren,
gemeinsame Palette, 1px dunkle Kontur. Vorschau: art-src/v09/out/<name>.png"""
import os, json, base64, io, sys
from PIL import Image, ImageEnhance, ImageFilter
import numpy as np
from scipy import ndimage
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(os.path.join(HERE,'..','..')); SRC=os.path.join(ROOT,'art-src','pete_0912')

def fgmask(a,shadow_rm=True):
    rgb=a[...,:3].astype(int); h,w,_=rgb.shape
    mx=rgb.max(2); mn=rgb.min(2); sat=mx-mn
    white=(mn>232)
    shadow=((mn>150)&(sat<28)) if shadow_rm else (mn>226)        # hellgraue Bodenschatten / Rasterlinien
    m=~(white|shadow)
    # Wasserzeichen unten rechts entfernen
    m[int(h*0.962):,int(w*0.78):]=False
    m=ndimage.binary_opening(m,iterations=1)
    m=ndimage.binary_fill_holes(ndimage.binary_closing(m,iterations=2))&(m|~white)
    return m

def objects(m,dil,minarea):
    lab,n=ndimage.label(ndimage.binary_dilation(m,iterations=dil)); objs=ndimage.find_objects(lab); out=[]
    for i,o in enumerate(objs):
        mm=(lab[o]==i+1)&m[o]; area=mm.sum()
        if area<minarea: continue
        out.append(dict(sl=o,mask=mm,area=area,cy=(o[0].start+o[0].stop)/2,cx=(o[1].start+o[1].stop)/2,h=o[0].stop-o[0].start,w=o[1].stop-o[1].start))
    return out

def rows_of(objs,gap):
    objs=sorted(objs,key=lambda o:o['cy']); rows=[]
    for o in objs:
        if rows and abs(o['cy']-np.mean([r['cy'] for r in rows[-1]]))<gap: rows[-1].append(o)
        else: rows.append([o])
    return [sorted(r,key=lambda o:o['cx']) for r in rows]

def crop(a,o):
    sub=a[o['sl']][...,:3].copy(); m=o['mask'].copy()
    # Saum: Pixel nahe Weiß am Rand der Maske entfernen
    edge=m&~ndimage.binary_erosion(m,iterations=2); light=sub.min(2)>222; m&=~(edge&light)
    rgba=np.dstack([sub,(m*255).astype('uint8')]); return rgba

def grid_cells(a,m,cols,rows):
    h,w=m.shape; out=[]
    for r in range(rows):
        row=[]
        for c in range(cols):
            y0,y1=int(r*h/rows),int((r+1)*h/rows); x0,x1=int(c*w/cols),int((c+1)*w/cols)
            mm=np.zeros_like(m); mm[y0+6:y1-6,x0+6:x1-6]=m[y0+6:y1-6,x0+6:x1-6]
            ys,xs=np.nonzero(mm); 
            if len(ys)==0: continue
            sl=(slice(ys.min(),ys.max()+1),slice(xs.min(),xs.max()+1)); row.append(dict(sl=sl,mask=mm[sl],cx=(xs.min()+xs.max())/2,cy=(ys.min()+ys.max())/2,h=ys.max()-ys.min(),w=xs.max()-xs.min(),area=len(ys)))
        out.append(row)
    return out

def downscale(rgba,s):
    im=Image.fromarray(rgba,'RGBA'); w=max(1,round(im.width*s)); h=max(1,round(im.height*s))
    a=rgba.astype(float); al=a[...,3:4]/255; pm=np.concatenate([a[...,:3]*al,a[...,3:4]],2)
    r=np.asarray(Image.fromarray(pm.astype('uint8'),'RGBA').resize((w,h),Image.BOX)).astype(float)
    A=r[...,3:4]; rgb=np.where(A>0,r[...,:3]/np.maximum(A,1)*255,0).clip(0,255); alpha=(A[...,0]>120)
    return rgb.astype('uint8'),alpha

def build(name,frames,H,ref,NC=40,sat=1.12,flip=False,anchor='head',outline=(24,16,14),perframe=()):
    """frames: {anim:[rgba,...]} ; ref=(anim,idx) Referenzbild für Höhe H"""
    s=H/frames[ref[0]][ref[1]].shape[0]
    small={k:[downscale(f,(H*perframe_h(k,perframe)/f.shape[0]) if k in dict(perframe) else s) for f in v] for k,v in frames.items()}
    allpx=np.concatenate([ImageEnhanceArr(rgb,sat)[al] for v in small.values() for rgb,al in v])
    pal=Image.fromarray(allpx.reshape(-1,1,3)).quantize(NC,method=Image.Quantize.MEDIANCUT)
    CW=max(al.shape[1] for v in small.values() for _,al in v)+4; CW+=CW%2; CH=max(al.shape[0] for v in small.values() for _,al in v)+2
    out={}
    for k,v in small.items():
        out[k]=[]
        for rgb,al in v:
            q=np.asarray(Image.fromarray(ImageEnhanceArr(rgb,sat)).quantize(palette=pal,dither=Image.Dither.NONE).convert('RGB'))
            h,w=al.shape; c=np.zeros((CH,CW,4),'uint8')
            if anchor=='head' and h>=H*0.75:
                top=al[:max(2,int(h*0.3))]; xs=np.nonzero(top.any(0))[0]; hx=(xs.min()+xs.max())/2 if len(xs) else w/2
            else: hx=w/2
            ox=int(round(CW/2-hx)); ox=max(0,min(CW-w,ox)); oy=CH-1-h
            c[oy:oy+h,ox:ox+w,:3]=q; c[oy:oy+h,ox:ox+w,3]=al*255
            A=c[...,3]>0; o=np.zeros_like(A); o[1:]|=A[:-1]; o[:-1]|=A[1:]; o[:,1:]|=A[:,:-1]; o[:,:-1]|=A[:,1:]; o&=~A; c[o]=list(outline)+[255]
            if flip: c=c[:,::-1].copy()
            out[k].append(Image.fromarray(c,'RGBA'))
    return out

def perframe_h(k,pf): return dict(pf).get(k,1.0)
def ImageEnhanceArr(rgb,sat):
    return np.asarray(ImageEnhance.Contrast(ImageEnhance.Color(Image.fromarray(rgb)).enhance(sat)).enhance(1.08))

def b64(im): b=io.BytesIO(); im.save(b,'PNG',optimize=True); return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()

def preview(name,fr):
    ims=[i for v in fr.values() for i in v]; sc=max(1,min(6,int(1200/ max(1,sum(i.width for i in ims)/max(1,len(fr))) ) )) if False else 4
    rows=list(fr.items()); W=max(sum(i.width for i in v) for _,v in rows)*sc+20; Hh=sum(v[0].height for _,v in rows)*sc+10*len(rows)
    c=Image.new('RGBA',(W,Hh),(70,90,70,255)); y=0
    for _,v in rows:
        x=0
        for im in v: c.alpha_composite(im.resize((im.width*sc,im.height*sc),Image.NEAREST),(x,y)); x+=im.width*sc
        y+=v[0].height*sc+10
    c.save(os.path.join(HERE,'out',name+'.png'))

def load(fn):
    p=fn if os.path.isabs(fn) else os.path.join(SRC,fn)
    a=np.asarray(Image.open(p).convert('RGBA')); return a

def sheet_rows(fn,dil=10,minarea=1500,gap=None,show=True,minh=100):
    a=load(fn); m=fgmask(a); objs=[o for o in objects(m,dil,minarea) if o['h']>=minh]; gap=gap or a.shape[0]*0.06
    rows=rows_of(objs,gap)
    if show: print(fn,[len(r) for r in rows],[[ (int(o['w']),int(o['h'])) for o in r] for r in rows])
    return a,rows

def take(a,rows,spec):
    """spec: list of (anim, rowIndex, [colIdx...])"""
    fr={}
    for anim,ri,cols in spec:
        for ci in cols: fr.setdefault(anim,[]).append(crop(a,rows[ri][ci]))
    return fr
