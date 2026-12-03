#!/usr/bin/env python3
"""Lifetime 1.0: neue Sprites für die alten NPCs (Sheets im Stil von Petes Figuren) -> www/js/artnpc10.js"""
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'v09'))
import sheets9
from sheets9 import *
HERE10 = os.path.dirname(os.path.abspath(__file__)); sheets9.HERE = HERE10
R = {}
def fgmask10(a, shadow_rm=True):
    rgb=a[...,:3].astype(int); h,w,_=rgb.shape
    mn=rgb.min(2); sat=rgb.max(2)-mn
    bgc=(mn>226)|((mn>175)&(sat<22))
    lab,n=ndimage.label(bgc); border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bg=np.isin(lab,list(border))
    m=~bg; m[int(h*0.93):,int(w*0.72):]=False
    m=ndimage.binary_opening(m,iterations=1)
    return m
sheets9.fgmask = fgmask10
import builtins
def sheet_rows10(fn,dil=6,minarea=500,gap=60,minh=30,show=True):
    a=load(fn); m=fgmask10(a); objs=[o for o in objects(m,dil,minarea) if o['h']>=minh]
    rows=rows_of(objs,gap)
    if show: print(os.path.basename(fn),[len(x) for x in rows])
    return a,rows
for name in ['kalle','gerda','brems','mecki','uschi','willi','funker','rudi','doris']:
    for dil in (6,4,3,2):
        a, r = sheet_rows10(os.path.join(HERE10, name + '.jpg'), dil=dil, show=False)
        r = [[o for o in row if o['area'] > 0.35*max(q['area'] for q in row)] for row in r]
        if [len(x) for x in r][:4] == [1,4,4,1] and len(r) >= 5 and len(r[4]) >= 2: break
    print(name, 'dil', dil, [len(x) for x in r])
    spec = [('idle',0,[0]),('walk',1,[0,1,2,3]),('attack',2,[0,1,2,3]),('hit',3,[0]),('death',4,[0,min(2,len(r[4])-1)])]
    fr = build(name, take(a, r, spec), 42, ('idle',0), NC=36)
    R[name] = fr; preview(name, fr); print(name, {k:(len(v), v[0].size) for k,v in fr.items()})
js = {k:{an:[b64(i) for i in v] for an,v in fr.items()} for k,fr in R.items()}
p = os.path.join(sheets9.ROOT, 'www', 'js', 'artnpc10.js')
open(p, 'w').write('// automatisch erzeugt von art-src/v10/make10.py (neue Looks der alten NPCs)\nconst ART10=' + json.dumps(js) + ';\n')
print('bytes', os.path.getsize(p))
