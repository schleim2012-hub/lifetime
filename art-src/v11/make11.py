#!/usr/bin/env python3
"""Lifetime 1.1: alte Gegner im Stil von Petes Sprites + neue Struktur-Gegner -> www/js/artmob11.js"""
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'v10'))
sys.argv=[sys.argv[0]]
import importlib.util
HERE11 = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE11, '..', 'v09'))
import sheets9
from sheets9 import *
sheets9.HERE = HERE11
src=open(os.path.join(HERE11,'..','v10','make10.py')).read().split("for name in ['kalle'")[0].split('R = {}')[1]
exec(src)
H={'mantelmann':58,'rammbock':46,'fettsack':42,'kotzer':42}
R={}
names=sys.argv[1:] or ['schlurfer','schwester','brandmeister','kotzer','fettsack','bulle','kreischerin','bauarbeiter','soldat','clown','springer','rammbock','mantelmann','saegesepp','hinterwaeldler','schlaeger','kannibale','proband','hausmeister']
for name in names:
    best=None
    for dil in (6,4,3,2,8):
        a, r = sheet_rows10(os.path.join(HERE11, name + '.jpg'), dil=dil, show=False)
        r = [[o for o in row if o['area'] > 0.35*max(q['area'] for q in row)] for row in r]
        if [len(x) for x in r][:4] == [1,4,4,1] and len(r) >= 5 and len(r[4]) >= 2: best=(dil,a,r); break
    if not best: print('FAIL', name, [len(x) for x in r]); continue
    dil,a,r=best
    spec = [('idle',0,[0]),('walk',1,[0,1,2,3]),('attack',2,[0,1,2,3]),('hit',3,[0]),('death',4,[0,min(2,len(r[4])-1)])]
    fr = build(name, take(a, r, spec), H.get(name,42), ('idle',0), NC=36)
    R[name] = fr; preview(name, fr); print(name, 'dil', dil, {k:(len(v), v[0].size) for k,v in fr.items()})
js = {k:{an:[b64(i) for i in v] for an,v in fr.items()} for k,fr in R.items()}
p = os.path.join(sheets9.ROOT, 'www', 'js', 'artmob11.js')
open(p, 'w').write('// automatisch erzeugt von art-src/v11/make11.py (alte Gegner im Pete-Stil + Struktur-Gegner)\nconst ART11=' + json.dumps(js) + ';\n')
print('bytes', os.path.getsize(p))
