#!/usr/bin/env python3
"""Lifetime 0.9: Held-Spritesheet (Bildgenerator, Stil nach Petes Gegnern) -> 42px-Sprites -> www/js/arthero9.js"""
import os, sys, json, base64, io
from PIL import Image, ImageFilter, ImageEnhance
import numpy as np
from scipy import ndimage
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(os.path.join(HERE,'..','..'))
sys.path.insert(0,os.path.join(ROOT,'art-src','pete'))
src=open(os.path.join(ROOT,'art-src','pete','petesprite.py')).read().split('def process')[0]
exec(src)  # cutout()
def figures(path,names,cuts,tol=40):
    im=Image.open(path).filter(ImageFilter.MedianFilter(3)); rgba=cutout(im,tol,True); a=np.asarray(rgba)
    al=a[:,:,3]>0; lab,n=ndimage.label(al,structure=np.ones((3,3))); objs=ndimage.find_objects(lab)
    out={}
    masks={nm:np.zeros_like(al) for nm in names}
    for i,o in enumerate(objs):
        if o is None: continue
        if (lab[o]==i+1).sum()<60: continue
        if o[0].start==0 or o[1].start==0 or o[0].stop>=al.shape[0] or o[1].stop>=al.shape[1]: continue
        cx=(o[1].start+o[1].stop)/2; k=sum(1 for c in cuts if cx>=c); masks[names[k]]|=(lab==i+1)
    for nm in names:
        m=masks[nm]; b=a.copy(); b[~m,3]=0; im2=Image.fromarray(b,'RGBA'); out[nm]=im2.crop(im2.getbbox())
    return out
def build(figs,H,ref='stand',NC=40,sat=1.1):
    ref_h=figs[ref].getbbox(); ref_h=ref_h[3]-ref_h[1]; s=H/ref_h
    small={}
    for f,im in figs.items():
        im=im.crop(im.getbbox()); w=max(1,round(im.width*s)); h=max(1,round(im.height*s))
        a=np.asarray(im).astype(float); al=a[:,:,3:4]/255; pm=np.concatenate([a[:,:,:3]*al,a[:,:,3:4]],2)
        r=np.asarray(Image.fromarray(pm.astype('uint8'),'RGBA').resize((w,h),Image.BOX)).astype(float)
        A=r[:,:,3:4]; rgb=np.where(A>0,r[:,:,:3]/np.maximum(A,1)*255,0).clip(0,255); alpha=(A[:,:,0]>110).astype('uint8')*255
        top=alpha[:max(2,int(h*0.3))]; xs=np.nonzero(top.any(0))[0]; hx=(xs.min()+xs.max())/2 if len(xs) else w/2
        if f=='dead': hx=w/2
        small[f]=(np.dstack([rgb,alpha]).astype('uint8'),hx)
    allpx=np.concatenate([np.asarray(ImageEnhance.Contrast(ImageEnhance.Color(Image.fromarray(v[0][:,:,:3])).enhance(sat)).enhance(1.1))[v[0][:,:,3]>0] for v in small.values()])
    pal=Image.fromarray(allpx.reshape(-1,1,3)).quantize(NC,method=Image.Quantize.MEDIANCUT)
    CW=int(max(v[0].shape[1] for v in small.values() if True)+4); CW+=CW%2; CH=H+2
    out={}
    for f,(px,hx) in small.items():
        rgb=np.asarray(ImageEnhance.Contrast(ImageEnhance.Color(Image.fromarray(px[:,:,:3])).enhance(sat)).enhance(1.1).quantize(palette=pal,dither=Image.Dither.NONE).convert('RGB'))
        al=px[:,:,3]>0; h,w=al.shape; c=np.zeros((CH,CW,4),'uint8'); ox=int(round(CW/2-hx)); oy=CH-1-h
        for y in range(h):
            for x in range(w):
                if al[y,x] and 0<=x+ox<CW and 0<=y+oy<CH: c[y+oy,x+ox,:3]=rgb[y,x]; c[y+oy,x+ox,3]=255
        A=c[:,:,3]>0; o=np.zeros_like(A); o[1:]|=A[:-1]; o[:-1]|=A[1:]; o[:,1:]|=A[:,:-1]; o[:,:-1]|=A[:,1:]; o&=~A; c[o]=[24,16,14,255]
        out[f]=Image.fromarray(c,'RGBA')
    return out
def b64(im): b=io.BytesIO(); im.save(b,'PNG',optimize=True); return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
if __name__=='__main__':
    figs=figures(os.path.join(HERE,'hero_sheet1.jpg'),['stand','walk1','walk2','jump','attack','hurt','dead'],[175,350,531,702,875,1000])
    for k,v in figs.items(): print(k,v.size)
    fr=build(figs,42)
    # Laufzyklus: stand als Zwischenbild
    js={k:b64(v) for k,v in fr.items()}
    dbg=Image.new('RGBA',(sum(i.width for i in fr.values())*6,max(i.height for i in fr.values())*6),(70,90,70,255)); x=0
    for im in fr.values(): dbg.alpha_composite(im.resize((im.width*6,im.height*6),Image.NEAREST),(x,0)); x+=im.width*6
    dbg.save(os.path.join(HERE,'hero_dbg.png'))
    open(os.path.join(ROOT,'www','js','arthero9.js'),'w').write('// automatisch erzeugt von art-src/v09/herosprite.py\nconst HERO9='+json.dumps(js)+';\n')
    print({k:v.size for k,v in fr.items()})
