#!/usr/bin/env python3
"""Lifetime 1.0: Tier-Sprites (Laufanimationen) -> www/js/artanim10.js"""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'make10.py')).read().split("for name in")[0])
def rows(fn, dil=4, minarea=150, minh=12, gap=90):
    a=load(os.path.join(HERE10,fn)); m=fgmask10(a)
    objs=[o for o in objects(m,dil,minarea) if o['h']>=minh]; r=rows_of(objs,gap)
    r=[[o for o in row if o['area']>0.3*max(q['area'] for q in row)] for row in r]
    print(fn,[len(x) for x in r]); return a,r
OUT={}
def add(name,a,r,spec,H,ref=('walk',0),NC=28):
    fr=build(name,take(a,r,spec),H,ref,NC=NC,anchor='center'); OUT[name]=fr; preview('t_'+name,fr)
    print(name,{k:(len(v),v[0].size) for k,v in fr.items()})
a,r=rows('a_hase.jpg'); add('hase',a,r,[('walk',0,[0,1,2,3,4,5]),('idle',1,[0,1])],12)
a,r=rows('a_huhn.jpg'); add('huhn',a,r,[('walk',0,[0,1,2,3]),('idle',1,[1,0])],15)
a,r=rows('a_hirsch.jpg'); add('hirsch',a,r,[('walk',0,[0,1,2,3]),('idle',1,[1,0])],36)
a,r=rows('a_kuh.jpg'); add('kuh',a,r,[('walk',0,[0,1,2,3]),('idle',1,[0,1])],24)
a,r=rows('a_schaf.jpg'); add('schaf',a,r,[('walk',0,[0,1,2,3]),('idle',1,[0,1]),('shorn',2,[0])],18)
a,r=rows('a_schwein.jpg'); add('schwein',a,r,[('walk',0,[0,1,2,3]),('idle',1,[1,0])],16)
a,r=rows('a_klein.jpg',dil=3,minarea=80,minh=8,gap=55)
add('eichhorn',a,r,[('walk',0,[0,1,2,3]),('idle',0,[0])],11)
add('vogel',a,r,[('idle',1,[0,1]),('walk',1,[0,1]),('fly',1,[2,3])],8,ref=('idle',0))
add('frosch10',a,r,[('idle',2,[0,1]),('walk',2,[2,3])],7,ref=('idle',0))
add('falter',a,r,[('fly',3,[0,1,2,3]),('idle',3,[0])],8,ref=('fly',0))
js={k:{an:[b64(i) for i in v] for an,v in fr.items()} for k,fr in OUT.items()}
p=os.path.join(sheets9.ROOT,'www','js','artanim10.js')
open(p,'w').write('// automatisch erzeugt von art-src/v10/make10b.py (Tiere mit Laufanimation)\nconst ARTA10='+json.dumps(js)+';\n'); print('bytes',os.path.getsize(p))
