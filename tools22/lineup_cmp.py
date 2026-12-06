# Lineup-Montage: Gruppen von Figuren nebeneinander, auf Bounding-Box beschnitten, Faktor 3
import sys,glob,os
from PIL import Image,ImageDraw
d=sys.argv[1]; out=sys.argv[2]; groups=[g.split(',') for g in sys.argv[3:]]
files={os.path.basename(f).split('__',1)[1][:-4]:f for f in glob.glob(d+'/*.png')}
S=3; rows=[]
for g in groups:
    ims=[]
    for n in g:
        im=Image.open(files[n]).convert('RGBA'); bb=im.getbbox()
        if bb: im=im.crop(bb)
        im=im.resize((im.width*S,im.height*S),Image.NEAREST); ims.append((n,im))
    rows.append(ims)
W=max(sum(i.width+24 for _,i in r) for r in rows)+20; H=sum(max(i.height for _,i in r)+30 for r in rows)+10
O=Image.new('RGB',(W,H),(58,74,62)); dr=ImageDraw.Draw(O); y=10
for r in rows:
    h=max(i.height for _,i in r); x=10
    for n,i in r: O.paste(i,(x,y+h-i.height),i); dr.text((x,y+h+4),n[:14],fill=(230,230,230)); x+=i.width+24
    y+=h+30
O.save(out)
