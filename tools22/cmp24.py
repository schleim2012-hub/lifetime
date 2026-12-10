# Vergleich: python3 cmp24.py <name> <tag> <label:prefix> ... → /tmp/sty/c24_<name>_<tag>.png (untereinander, halbe Größe)
import sys
from PIL import Image, ImageDraw
D='/workspace/lifetime/shots/v24/'
n=sys.argv[1]; tag=sys.argv[2]; ims=[]
for a in sys.argv[3:]:
    lab,pre=a.split(':'); im=Image.open(pre if pre.startswith('/') else D+pre+'_'+n+'.png').convert('RGB'); im=im.resize((1170,int(im.height*1170/im.width))); d=ImageDraw.Draw(im); d.rectangle((0,0,220,22),fill=(0,0,0)); d.text((6,5),lab,fill=(255,220,120)); ims.append(im)
W=ims[0].width; H=sum(i.height for i in ims)+4*len(ims); o=Image.new('RGB',(W,H)); y=0
for i in ims: o.paste(i,(0,y)); y+=i.height+4
o.save('/tmp/sty/c24_%s_%s.png'%(n,tag))
