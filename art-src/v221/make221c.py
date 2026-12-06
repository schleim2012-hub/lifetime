#!/usr/bin/env python3
"""Lifetime 2.2.1: Icons der 2.1/2.2-Gegenstände im Stil der alten Icon-Bögen -> www/js/artico221.js"""
import os,json
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(os.path.join(HERE,'..','..'))
src=open(os.path.join(HERE,'..','proc.py')).read().split("ART={'icons'")[0]
exec(src); S=HERE+'/'
SHEETS={'ico1.jpg':'verliesziegel21 sandsteinziegel21 tempelziegel21 ebenstein21 verlieswand21 sandsteinwand21 tempelwand21 kobalterz21 mithrilerz21 adamanterz21 kobaltbarren21 mithrilbarren21 adamantbarren21 kobaltbohrer21 mithrilbohrer21 adamantbohrer21',
'ico2.jpg':'kobaltklinge21 mithrilklinge21 adamantklinge21 kobalthelm21 kobaltpanzer21 mithrilhelm21 mithrilpanzer21 adamanthelm21 adamantpanzer21 laeuterpulver21 fauleschuppe21 fauleklinge21 knochenschwert21 wasserkerze21 skarabaeus21 sandsturmflasche21',
'ico3.jpg':'sonnenscheibe21 echsenei21 tempelschluessel21 kuerbis21 kuerbismedaillon21 frostgeschenk21 sense21 kuerbishelm21 eisklinge21 frostkrone21 pinsel21 walze21 schaber21 formhammer21 perlstein22 perlsand22',
'ico4.jpg':'perlsteinwand22 kristall22 feenstaub22 einhornhorn22 seelelicht22 seelenacht22 heilwasser22 einhornlanze22 kristallklinge22 feenfluegel22 lebenskristall22 lebensfrucht22 heiligbarren22 seelemacht22 seelesicht22 seeleschreck22',
'ico5.jpg':'mechwurm22 mechauge22 mechschaedel22 heiligeklinge22 heiligbohrer22 heiligerhelm22 heiligerpanzer22 heiligebeine22 lichtscheibe22 zwillingsblick22 schreckenskette22 sonnenbatterie22 golemfaust22 sonnenstein22 picksaege22 _klebeband'}
OUT={'icons':{},'icons16':{}}; dbg=Image.new('RGBA',(16*34,5*34),(40,60,140,255))
for si,(f,names) in enumerate(SHEETS.items()):
    im,a,fg,bg=load(f); names=names.split()
    for i,box in enumerate(cells(fg,4,4)):
        n=names[i]; sp=crop(im,fg,box)
        if sp is None or n.startswith('_'): print('skip',f,n); continue
        i32=pixelize(sp,30,30,48); c=Image.new('RGBA',(32,32)); c.paste(i32,(1,1)); OUT['icons'][n]=durl(c)
        i16=pixelize(sp,15,15,24); c2=Image.new('RGBA',(16,16)); c2.paste(i16,(0,1)); OUT['icons16'][n]=durl(c2)
        dbg.alpha_composite(c,(i*34,si*34))
os.makedirs(HERE+'/out',exist_ok=True); dbg.resize((dbg.width*2,dbg.height*2),Image.NEAREST).save(HERE+'/out/icons221.png')
p=os.path.join(ROOT,'www','js','artico221.js'); open(p,'w').write('// automatisch erzeugt von art-src/v221/make221c.py\nconst ARTICO221='+json.dumps(OUT)+';\n'); print(len(OUT['icons']),'bytes',os.path.getsize(p))
