#!/usr/bin/env python3
"""Lifetime 2.5: schwache/billige Icons neu (Giftmopp + ~110 weitere) -> www/js/artico25.js
Bögen ico25_a..h.jpg (4x4, Magenta) erzeugt mit GenerateImage, Stil-Referenz art-src/v221/ico5.jpg."""
import os,json,colorsys
import numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(os.path.join(HERE,'..','..'))
src=open(os.path.join(HERE,'..','proc.py')).read().split("ART={'icons'")[0]
exec(src)
SHEETS={
'ico25_a.jpg':'_mopp_alt wolkenerz glutsteinerz zahnrad20 energiekern20 platine20 notiz20 ei10 baumsamen10 weizensamen10 sonnenkraut_samen10 frostminze_samen10 wuestendorn_samen10 aktuator funkenperle kometenkern',
'ico25_b.jpg':'giftmopp wolkenbogen funkenstab revolver9 glutspitzhacke kraehenstab sporenzepter frostspule kometenrute saebel kricketschlaeger11 fernbedienung knochenpfeife schallplatte offiziersmuetze wolkensilber',
'ico25_c.jpg':'schutzoverall funkenring sternenumhang funkenkittel gummistiefel kupferspule laborkittel11 apfel10 kartoffel10 kartoffelsuppe11 brot10 ofenkartoffel10 festbraten11 heilbrot20 leuchtfisch serum11',
'ico25_d.jpg':'eisenhaut10 leucht10 eimer20 eimer_wasser20 eimer_lava20 wolle10 seil10 sonnenkraut10 frostminze10 wuestendorn10 kuhglocke20 kraehe20 gluehwurm20 kueken20 ferkel20 einkaufswagen20',
'ico25_e.jpg':'werkzeugkiste23 munikiste23 boxsack23 hundenapf23 funkstation23 sheriffstern23 auflaufform23 zapfhahn23 seerosentopf23 arztkoffer23 kioskkasse23 geweih23 melkschemel23 wohnungscheck10 akku zange0_20',
'ico25_f.jpg':'generator generator2 bildroehre solar batteriebank relais zeitschalter logiklampe20 knopf20 schalter hebel druckplatte bewegungsmelder klingenfalle scheinwerfer sprengfalle',
'ico25_g.jpg':'schildgen walkie teleporter20 glocke20 falltuer20 takt1_20 nicht_gatter geschuetz schrotgeschuetz sprengstoff20 statue20 pumpe_ein20 solarlampe11 lichterkette11 heizstrahler11 flutlicht11',
'ico25_h.jpg':'akte1 _farbe kommode amboss spuele blumentopf holzzaun10 zauntor10 neonschild11 draht plattform _x1 _x2 _x3 _x4 _x5'}
OUT={'icons':{},'icons16':{}}; SP={}
for f,names in SHEETS.items():
    im,a,fg,bg=load('v25/'+f); names=names.split()
    for i,box in enumerate(cells(fg,4,4)):
        n=names[i]; sp=crop(im,fg,box)
        if sp is None or n.startswith('_x'): continue
        SP[n]=sp
def put(n,sp):
    i32=pixelize(sp,30,30,48); c=Image.new('RGBA',(32,32)); c.paste(i32,(1,1))
    i16=pixelize(sp,15,15,24); c2=Image.new('RGBA',(16,16)); c2.paste(i16,(0,1))
    OUT['icons'][n]=c; OUT['icons16'][n]=c2
for n,sp in SP.items():
    if not n.startswith('_'): put(n,sp)
# Varianten
for k in range(2,9): put('akte%d'%k,SP['akte1'])
put('takt3_20',SP['takt1_20']); put('takt5_20',SP['takt1_20'])
put('pumpe_aus20',SP['pumpe_ein20'].transpose(Image.FLIP_LEFT_RIGHT))
def recol(sp,rgb,test):
    a=np.asarray(sp).astype(float).copy(); r,g,b=a[...,0],a[...,1],a[...,2]
    m=test(r,g,b)&(a[...,3]>0); L=(r+g+b)/3/255
    for c in range(3): a[...,c]=np.where(m,np.clip(rgb[c]*(0.35+0.85*L),0,255),a[...,c])
    return Image.fromarray(a.astype(np.uint8),'RGBA')
FARBE={'rot':(220,40,40),'orange':(240,130,30),'gelb':(240,210,40),'gruen':(60,190,60),'blau':(50,100,230),'lila':(150,60,200),'weiss':(235,235,235),'schwarz':(50,50,55),'pink':(240,90,180),'tuerkis':(40,200,200)}
white=lambda r,g,b:(np.minimum(np.minimum(r,g),b)>150)&((np.maximum(np.maximum(r,g),b)-np.minimum(np.minimum(r,g),b))<45)
for k,c in FARBE.items(): put('farbe21_'+k,recol(SP['_farbe'],c,white))
redh=lambda r,g,b:(r>110)&(r>g*1.5)&(r>b*1.5)
for k,c in {'1':(50,100,230),'2':(60,180,60),'3':(235,200,40)}.items(): put('zange%s_20'%k,recol(SP['zange0_20'],c,redh))
# Giftmopp: Mopp-Kopf noch giftiger/neoniger
g=np.asarray(OUT['icons']['giftmopp']).astype(int).copy(); gm=(g[...,1]>g[...,0]+30)&(g[...,1]>g[...,2]+30)&(g[...,3]>0)
g[...,0]=np.where(gm,np.clip(g[...,0]*0.7,0,255),g[...,0]); g[...,1]=np.where(gm,np.clip(g[...,1]*1.15+20,0,255),g[...,1]); OUT['icons']['giftmopp']=Image.fromarray(g.astype(np.uint8),'RGBA')
names=sorted(OUT['icons']); W=16; dbg=Image.new('RGBA',(W*34,((len(names)+W-1)//W)*34),(40,60,140,255))
for i,n in enumerate(names): dbg.alpha_composite(OUT['icons'][n],((i%W)*34,(i//W)*34))
dbg.resize((dbg.width*2,dbg.height*2),Image.NEAREST).save(HERE+'/out/icons25.png')
J={'icons':{n:durl(v) for n,v in OUT['icons'].items()},'icons16':{n:durl(v) for n,v in OUT['icons16'].items()}}
p=os.path.join(ROOT,'www','js','artico25.js'); open(p,'w').write('// automatisch erzeugt von art-src/v25/make25.py\nconst ARTICO25='+json.dumps(J)+';\n'); print(len(J['icons']),'Icons, bytes',os.path.getsize(p))
