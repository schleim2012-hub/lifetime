# Vorher/Nachher-Montage: python3 vn23.py <name> [<name>...]  → shots/v23/vn_<name>.png
import sys
from PIL import Image, ImageDraw
D='/workspace/lifetime/shots/v23/'
for n in sys.argv[1:]:
    a=Image.open(D+'vorher_'+n+'.png').convert('RGB'); b=Image.open(D+'nachher_'+n+'.png').convert('RGB')
    W,H=a.size; o=Image.new('RGB',(W,H*2+8),(0,0,0)); o.paste(a,(0,0)); o.paste(b,(0,H+8)); d=ImageDraw.Draw(o)
    for y,t in ((0,'VORHER 2.2.1'),(H+8,'NACHHER 2.3')): d.rectangle((0,y,260,y+40),fill=(0,0,0)); d.text((12,y+12),t,fill=(255,220,120))
    o.save(D+'vn_'+n+'.png'); o.resize((W//2,(H*2+8)//2)).save('/tmp/sty/vn_'+n+'.png')
