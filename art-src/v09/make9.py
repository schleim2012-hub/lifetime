#!/usr/bin/env python3
from sheets9 import *
R={}
def add(name,fr): R[name]=fr; preview(name,fr); print(name,{k:(len(v),v[0].size) for k,v in fr.items()})
a,r=sheet_rows('boss_wischmopp_toxic.png',show=False)
add('toxic',build('toxic',take(a,r,[('idle',0,[0,1,2,3]),('walk',1,[0,1,2,3]),('attack',2,[0,1,2]),('hit',3,[0,1]),('death',4,[0,1])]),84,('idle',0),NC=40))
a,r=sheet_rows('gegner_madmax_maske.png',show=False)
add('madmax',build('madmax',take(a,r,[('idle',0,[0,1]),('walk',1,[0,1,2,3]),('attack',2,[0,1,2]),('hit',3,[0,1]),('death',4,[0,1])]),46,('idle',0),NC=32))
a,r=sheet_rows('gegner_kettensaege.png',show=False)
add('kettensaege',build('kettensaege',take(a,r,[('idle',0,[0,1,2,3]),('walk',1,[0,1,2,3]),('attack',2,[0,1,2]),('hit',3,[0,1,2,3]),('death',4,[0,2,3])]),44,('idle',0),NC=56,sat=1.2))
a,r=sheet_rows('npc_kater.png',show=False)
add('kater',build('kater',take(a,r,[('sit',0,[0,1,2]),('walk',1,[0,1,2,3]),('wave',2,[0,1,2]),('hit',3,[0,1,2]),('ko',4,[0])]),40,('walk',0),NC=36))
a,r=sheet_rows('npc_krawatte_b.png',show=False); a2,r2=sheet_rows('npc_krawatte_a_kopfab.png',show=False)
fk=take(a,r,[('idle',0,[0]),('walk',1,[0,1,2,3]),('attack',2,[0,1,2,3]),('hit',3,[0]),('death',4,[0,1,2])])
fk.update(take(a2,r2,[('headoff',2,[0,1]),('head',2,[2]),('dead',3,[0])]))
add('krawatte',build('krawatte',fk,42,('idle',0),NC=36))
a,r=sheet_rows('npc_frosch_b.png',show=False); a2,r2=sheet_rows('npc_frosch_a.png',show=False)
ff=take(a,r,[('idle',0,[0]),('shoot',1,[0,1]),('low',2,[0,1])]); ff.update(take(a2,r2,[('aim',1,[0]),('back',0,[1])]))
add('frosch',build('frosch',ff,36,('idle',0),NC=32,perframe=(('shoot',0.97),('low',0.97),('back',1.0),('aim',0.9))))
a,r=sheet_rows('boss_dino_reiter.png',dil=3,minh=150,show=False)
add('dino',build('dino',take(a,r,[('walk',0,[0]),('walk',1,[0]),('walk',2,[0]),('walk',3,[0]),('walk',4,[0]),('roar',5,[0]),('turn',6,[0]),('death',7,[0])]),116,('walk',0),NC=40,flip=True,anchor='center'))
a=load('gegner_slimer_b_quer.png'); m=fgmask(a); g=grid_cells(a,m,7,3)
fs={'float':[crop(a,o) for o in g[0]],'attack':[crop(a,o) for o in g[1]],'melt':[crop(a,o) for o in g[2]]}
add('slimer',build('slimer',fs,30,('float',0),NC=24,anchor='center'))
a=load(os.path.join(HERE,'offizier_sheet.jpg')); mk=fgmask(a,False); lab,n=ndimage.label(mk,structure=np.ones((3,3))); objs=ndimage.find_objects(lab)
cuts=[200,400,600,850,1060]; parts=[np.zeros_like(mk) for _ in range(6)]
for i,o in enumerate(objs):
    if o is None: continue
    mm=lab==i+1
    if mm[o].sum()<80: continue
    cx=(o[1].start+o[1].stop)/2; parts[sum(1 for c in cuts if cx>=c)]|=mm
def cobj(mm):
    ys,xs=np.nonzero(mm); sl=(slice(ys.min(),ys.max()+1),slice(xs.min(),xs.max()+1)); return dict(sl=sl,mask=mm[sl])
F=[crop(a,cobj(p)) for p in parts]
add('offizier',build('offizier',{'idle':[F[0]],'walk':[F[1],F[2]],'attack':[F[3]],'hit':[F[4]],'death':[F[5]]},44,('idle',0),NC=32))
js={k:{an:[b64(i) for i in v] for an,v in fr.items()} for k,fr in R.items()}
open(os.path.join(ROOT,'www','js','artnpc9.js'),'w').write('// automatisch erzeugt von art-src/v09/make9.py aus Petes Sheets (art-src/pete_0912)\nconst ART9='+json.dumps(js)+';\n')
print('bytes',os.path.getsize(os.path.join(ROOT,'www','js','artnpc9.js')))
