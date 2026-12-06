// Lifetime 0.9 – Teil C: Strom & Verkabelung (Kabel, Schalter, Logik, Geräte, Schutzschirm)
'use strict';
// ---------- Grafiken ----------
Object.assign(FART9,{
 solar(){ const [c,g]=cv9(32,16); R9(g,S9.d,4,11,2,5); R9(g,S9.d,26,11,2,5); R9(g,S9.m,2,9,28,2); R9(g,'#1a2a5a',0,1,32,8); for(let x=0;x<32;x+=4) R9(g,'#3a5aa8',x+1,2,2,6); R9(g,'#7aa0e8',1,2,30,1); R9(g,'#c8c8d0',0,0,32,1); return outline9(c,'#0a0a14'); },
 batterie(){ const [c,g]=cv9(32,32); R9(g,S9.d,1,6,30,26); R9(g,S9.m,2,7,28,24); R9(g,S9.h,2,7,28,1); for(const x of [4,13,22]){ R9(g,'#2a2a2a',x,11,7,16); R9(g,'#e0b020',x+1,12,5,5); R9(g,'#3a8a3a',x+1,18,5,8); R9(g,'#888',x+2,9,3,2); } R9(g,'#c02020',26,28,3,2); return outline9(c,'#08080c'); },
 schalter(on){ const [c,g]=cv9(16,16); R9(g,'#c8c0b0',4,3,8,10); R9(g,'#e8e0d0',4,3,8,1); R9(g,'#888',6,5,4,6); R9(g,on?'#3ac03a':'#c03a3a',7,on?5:8,2,3); return outline9(c,'#181410'); },
 hebel(on){ const [c,g]=cv9(16,16); R9(g,S9.m,3,12,10,4); R9(g,S9.h,3,12,10,1); const dx=on?1:-1; for(let i=0;i<8;i++) R9(g,W9.l,7+Math.round(dx*i*0.6),11-i,2,1); R9(g,on?'#3ac03a':'#c03a3a',6+Math.round(dx*5),2,4,3); return outline9(c,'#181410'); },
 platte(){ const [c,g]=cv9(16,16); R9(g,S9.m,1,13,14,3); R9(g,S9.h,2,13,12,1); R9(g,'#c8a040',6,14,4,1); return outline9(c,'#101014'); },
 timer(on){ const [c,g]=cv9(16,16); R9(g,'#3a3a44',2,2,12,12); R9(g,'#f0ead8',4,4,8,8); R9(g,'#1a1010',7,5,1,4); R9(g,'#1a1010',7,8,3,1); R9(g,on?'#3ac03a':'#c03a3a',12,3,2,2); return outline9(c,'#08080c'); },
 melder(){ const [c,g]=cv9(16,16); R9(g,'#d8d8d8',3,6,10,8); R9(g,'#a8a8a8',3,12,10,2); R9(g,'#3a1010',5,3,6,4); R9(g,'#ff3030',7,4,2,2); return outline9(c,'#101010'); },
 gatter(k){ const [c,g]=cv9(16,16); R9(g,'#1a3a1a',2,3,12,10); R9(g,'#2a5a2a',2,3,12,1); for(const x of [4,7,10]){ R9(g,'#c8c8c8',x,1,1,2); R9(g,'#c8c8c8',x,13,1,2); } R9(g,'#c8c8c8',0,7,2,1); R9(g,'#c8c8c8',14,7,2,1);
   const y='#ffe070'; if(k==='und'){ R9(g,y,5,6,2,3); R9(g,y,9,6,2,3); R9(g,y,7,7,2,1); } else if(k==='oder'){ R9(g,y,5,7,6,1); R9(g,y,7,5,2,5); } else { R9(g,y,6,7,4,1); R9(g,y,9,8,1,2); } return outline9(c,'#060c06'); },
 geschuetz(sg){ const [c,g]=cv9(16,32); R9(g,S9.d,2,24,2,8); R9(g,S9.d,12,24,2,8); R9(g,S9.d,7,22,2,10); R9(g,S9.m,4,20,8,4); R9(g,sg?'#5a4a3a':'#4a5a3a',2,12,12,9); R9(g,sg?'#7a6a4a':'#6a7a4a',2,12,12,2); R9(g,'#202020',12,14,4,2); if(sg) R9(g,'#202020',12,17,4,2); R9(g,'#ff3030',4,15,2,2); R9(g,'#c8a040',8,18,3,2); return outline9(c,'#08080a'); },
 klinge(t){ const [c,g]=cv9(16,16); R9(g,S9.d,1,13,14,3); R9(g,S9.m,1,13,14,1); const a=(t||0); for(let i=0;i<8;i++){ const an=a+i*Math.PI/4; const x=8+Math.cos(an)*5, y=8+Math.sin(an)*5; R9(g,'#c8c8d0',Math.round(x),Math.round(y),2,2); } R9(g,'#888890',5,5,6,6); R9(g,'#c8c8d0',6,6,4,4); R9(g,'#3a3a3a',7,7,2,2); return outline9(c,'#08080a'); },
 zaun(){ const [c,g]=cv9(16,32); R9(g,W9.m,6,2,4,30); R9(g,W9.h,6,2,1,30); for(const y of [6,14,22]){ R9(g,'#e8e8f0',4,y,8,2); R9(g,'#888',0,y,16,1); } R9(g,'#4af',0,7,1,1); return outline9(c,'#0a0a10'); },
 strahler(on){ const [c,g]=cv9(16,16); R9(g,S9.d,7,10,2,6); R9(g,S9.m,4,14,8,2); R9(g,'#3a3a3a',3,3,10,8); R9(g,on?'#fff6b0':'#6a6a5a',10,4,3,6); if(on) R9(g,'#ffffff',11,5,1,4); R9(g,'#5a5a5a',3,3,10,1); return outline9(c,'#08080a'); },
 mine(){ const [c,g]=cv9(16,16); R9(g,'#3a4a2a',2,11,12,5); R9(g,'#4a5a3a',3,10,10,2); R9(g,'#c02020',7,8,2,2); R9(g,'#2a2a2a',2,14,12,1); return outline9(c,'#080a06'); },
 relais(){ const [c,g]=cv9(16,16); R9(g,'#3a3a44',3,8,10,8); R9(g,'#5a5a64',3,8,10,1); R9(g,'#888',7,1,2,7); R9(g,'#ffd54f',6,0,4,2); R9(g,'#4cf',5,11,2,2); R9(g,'#4cf',9,11,2,2); return outline9(c,'#08080c'); },
 schild(){ const [c,g]=cv9(32,32); R9(g,S9.d,2,22,28,10); R9(g,S9.m,3,23,26,8); R9(g,S9.h,3,23,26,1); R9(g,'#2a3a5a',10,10,12,13); for(let y=11;y<22;y+=3) R9(g,'#c8a040',9,y,14,1); R9(g,'#6af',12,2,8,8); R9(g,'#bef',14,3,4,4); R9(g,'#ffd54f',5,27,4,2); return outline9(c,'#060a14'); },
});
// ---------- Kacheln & Gegenstände ----------
const PW9={};
function devT(id,o){ defT(id,Object.assign({s:false,h:2,tool:'pick',c:'#666'},o)); PW9[id]=o.pw||{}; }
devT(101,{n:'Solarpanel',drop:['solar',1],pw:{src:'solar'}}); devT(102,{n:'Batteriebank',drop:['batteriebank',1],pw:{bat:1}});
devT(103,{n:'Schalter',h:0.5,drop:['schalter',1],pw:{sw:1}}); devT(122,{n:'Schalter (an)',h:0.5,drop:['schalter',1],pw:{sw:1,on:1}});
devT(104,{n:'Hebel',h:0.5,drop:['hebel',1],pw:{sw:1}}); devT(123,{n:'Hebel (an)',h:0.5,drop:['hebel',1],pw:{sw:1,on:1}});
devT(105,{n:'Druckplatte',h:0.5,drop:['druckplatte',1],pw:{plate:1}}); devT(106,{n:'Zeitschalter',h:0.5,drop:['zeitschalter',1],pw:{timer:1}}); devT(124,{n:'Zeitschalter (läuft)',h:0.5,drop:['zeitschalter',1],pw:{timer:1,on:1}});
devT(107,{n:'Bewegungsmelder',h:0.5,drop:['bewegungsmelder',1],pw:{motion:1,use:2}});
devT(108,{n:'UND-Gatter',h:0.5,drop:['und_gatter',1],pw:{gate:'und'}}); devT(109,{n:'ODER-Gatter',h:0.5,drop:['oder_gatter',1],pw:{gate:'oder'}}); devT(110,{n:'NICHT-Gatter',h:0.5,drop:['nicht_gatter',1],pw:{gate:'nicht'}});
devT(111,{n:'Selbstschussanlage',h:3,drop:['geschuetz',1],pw:{use:20,turret:1}}); devT(112,{n:'Schrot-Geschütz',h:3,drop:['schrotgeschuetz',1],pw:{use:25,turret:2}});
devT(113,{n:'Klingenfalle',h:2,drop:['klingenfalle',1],pw:{use:15,blade:1}}); devT(114,{n:'Elektrozaun',h:1.5,drop:['elektrozaun',1],pw:{use:10,fence:1}});
devT(115,{n:'Scheinwerfer',h:1,drop:['scheinwerfer',1],pw:{use:5,spot:1}}); devT(121,{n:'Scheinwerfer',h:1,drop:['scheinwerfer',1],light:1.3,lcol:'warm',pw:{use:5,spot:1,on:1}});
devT(116,{n:'Sprengfalle',h:0.5,drop:['sprengfalle',1],pw:{mine:1}}); devT(117,{n:'Stromrelais',h:1,drop:['relais',1],pw:{relay:1}});
devT(120,{n:'Schutzschirm-Generator',h:4,drop:['schildgen',1],pw:{use:40,shield:1}});
defT(118,{n:'Aktivierter Block',s:false,h:0.3,tool:'hand',drop:null,c:'#444'});
PW9[84]={src:'gen'}; PW9[86]={src:'gen'};
furn9(101,2,1,()=>FART9.solar()); furn9(102,2,2,()=>FART9.batterie()); furn9(111,1,2,()=>FART9.geschuetz(false)); furn9(112,1,2,()=>FART9.geschuetz(true)); furn9(114,1,2,()=>FART9.zaun()); furn9(120,2,2,()=>FART9.schild());
Object.assign(SINGLE9,{103:()=>FART9.schalter(false),122:()=>FART9.schalter(true),104:()=>FART9.hebel(false),123:()=>FART9.hebel(true),105:()=>FART9.platte(),106:()=>FART9.timer(false),124:()=>FART9.timer(true),107:()=>FART9.melder(),108:()=>FART9.gatter('und'),109:()=>FART9.gatter('oder'),110:()=>FART9.gatter('nicht'),113:()=>FART9.klinge(0),115:()=>FART9.strahler(false),121:()=>FART9.strahler(true),116:()=>FART9.mine(),117:()=>FART9.relais()});
for(const k of [105,113,116]) NEEDS_FLOOR.add(k);
(function(){ const empty=[0,1,2,3].map(()=>mkCanvas(T,T)); const ids=[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,120,121,122,123,124]; const set=()=>{ for(const id of ids) GFX.tiles[id]=empty; }; const _b=buildTileTex; buildTileTex=function(){ _b(); set(); }; if(GFX.tiles&&GFX.tiles[1]) set(); })();
const DEVI9=[['solar',101,'Solarpanel','Strom aus Sonne: bis 30 W am Tag, nachts nichts. Mit Kabel verbinden.'],['batteriebank',102,'Batteriebank','Speichert überschüssigen Strom und liefert ihn nachts (bis 40 W).'],
 ['schalter',103,'Schalter','An der Wand. Antippen: Stromkreis an/aus.'],['hebel',104,'Hebel','Wie ein Schalter – nur befriedigender.'],['druckplatte',105,'Druckplatte','Leitet Strom, solange jemand drauf steht.'],
 ['zeitschalter',106,'Zeitschalter','Antippen startet/stoppt: schaltet alle 2 Sek. um.'],['bewegungsmelder',107,'Bewegungsmelder','Leitet Strom, wenn ein Feind näher als 8 Felder ist (2 W).'],
 ['und_gatter',108,'UND-Gatter','Logik: verbindet links↔rechts, wenn die Kabel oben UND unten Strom haben.'],['oder_gatter',109,'ODER-Gatter','Logik: verbindet links↔rechts, wenn oben ODER unten Strom ist.'],['nicht_gatter',110,'NICHT-Gatter','Logik: verbindet links↔rechts, wenn oben KEIN Strom ist.'],
 ['geschuetz',111,'Selbstschussanlage','Schießt auf Feinde (12 Felder). 20 W. Mit Munition oder Schrott laden (antippen).'],['schrotgeschuetz',112,'Schrot-Geschütz','Streut Schrot auf kurze Distanz (7 Felder). 25 W. Laden wie die Anlage.'],
 ['klingenfalle',113,'Klingenfalle','Rotierende Klingen am Boden. 15 W.'],['elektrozaun',114,'Elektrozaun','Betäubt Feinde, die ihn berühren. 10 W.'],['scheinwerfer',115,'Scheinwerfer','Helles Licht mit Strom. 5 W.'],
 ['sprengfalle',116,'Sprengfalle','Explodiert, wenn ein Feind drauf tritt. Mit Kabel nur scharf, wenn Strom anliegt.'],['relais',117,'Stromrelais','Funkt den Strom zu anderen Relais im Umkreis von 24 Feldern – ohne Kabel.'],
 ['schildgen',120,'Schutzschirm-Generator','Fängt Kometen im Umkreis von 14 Feldern ab, solange er 40 W Strom bekommt.']];
for(const [k,t,n,d] of DEVI9) I(k,{n,type:'block',tile:t,st:10,ic:'radio',col:'#5a6a7a',d});
I('schraubenschluessel',{n:'Schraubenschlüssel',ic:'pick',col:'#9aa',wire9:'place',d:'Halten: Kabelansicht. Tippen/Halten: Kabel verlegen (1 Draht = 3 Felder).'});
I('drahtschneider',{n:'Drahtschneider',ic:'pick',col:'#c44',wire9:'cut',d:'Halten: Kabelansicht. Entfernt Kabel und Aktuatoren.'});
I('aktuator',{n:'Aktuator',ic:'ore',col:'#8a6',wire9:'act',st:99,d:'Auf einen verkabelten Block setzen: mit Strom wird der Block durchlässig (z. B. Geheimtüren).'});
RECIPES.push({o:'schraubenschluessel',i:{eisen:3},at:'werkbank'},{o:'drahtschneider',i:{eisen:2,schrott:1},at:'werkbank'},{o:'draht',n:3,i:{eisen:1},at:'werkbank'},
 {o:'schalter',i:{eisen:1,kabel:1},at:'werkbank'},{o:'hebel',i:{eisen:1,bretter:1},at:'werkbank'},{o:'druckplatte',i:{eisen:2},at:'werkbank'},{o:'zeitschalter',i:{elektronik:1,kabel:1},at:'werkbank'},
 {o:'und_gatter',i:{elektronik:1,kabel:1},at:'werkbank'},{o:'oder_gatter',i:{elektronik:1,kabel:1},at:'werkbank'},{o:'nicht_gatter',i:{elektronik:1,kabel:1},at:'werkbank'},{o:'aktuator',n:5,i:{eisen:1,kabel:1},at:'werkbank'},
 {o:'scheinwerfer',i:{glas:2,elektronik:1,eisen:2},at:'werkbank'},{o:'bewegungsmelder',i:{elektronik:2,kabel:1},at:'werkbank'},
 {o:'solar',i:{glas:4,elektronik:3,eisen:3},at:'amboss'},{o:'batteriebank',i:{akku:6,kabel:4,eisen:4},at:'amboss'},{o:'relais',i:{elektronik:2,kabel:2,eisen:2},at:'amboss'},
 {o:'elektrozaun',n:2,i:{eisen:3,kabel:3},at:'amboss'},{o:'klingenfalle',i:{eisen:8,motorteil:1},at:'amboss'},{o:'sprengfalle',n:2,i:{eisen:2,salpeter:3,kohle:2},at:'amboss'},
 {o:'geschuetz',i:{eisen:10,elektronik:4,motorteil:1,muni:20},at:'amboss'},{o:'schrotgeschuetz',i:{eisen:12,elektronik:4,motorteil:2,muni:30},at:'amboss'},
 {o:'schildgen',i:{schrott:20,elektronik:6,kabel:6,kometensplitter:3},at:'amboss'});
// ---------- Kabel-Daten ----------
const PWR={nets:[],cellNet:new Map(),short:null,t:0,live:new Map(),shields:[],timerPh:0,doorLive:{},devs:[]};
function wireArr9(){ const w=G.w; if(!w) return null; if(!w.wire9||w.wire9.length!==w.W*w.H){ w.wire9=new Uint8Array(w.W*w.H); if(w.feat&&w.feat.wire9s){ try{ w.wire9=rleDec(w.feat.wire9s,w.W*w.H); }catch(e){} } } return w.wire9; }
function wget(x,y){ const a=wireArr9(), w=G.w; if(!a||x<0||y<0||x>=w.W||y>=w.H) return 0; return a[y*w.W+x]; }
function wset(x,y,v){ const a=wireArr9(), w=G.w; if(!a||x<0||y<0||x>=w.W||y>=w.H) return; a[y*w.W+x]=v; PWR.dirty=true; }
function feat9(){ const f=G.w.feat; if(!f.dev9) f.dev9={}; if(!f.act9) f.act9={}; if(!f.bat9) f.bat9={}; return f; }
const _saveGame9c=saveGame; saveGame=function(q){ try{ if(G.w&&G.w.wire9){ let any=false; for(let i=0;i<G.w.wire9.length;i++) if(G.w.wire9[i]){ any=true; break; } G.w.feat.wire9s=any?rleEnc(G.w.wire9):null; } }catch(e){} return _saveGame9c(q); };
const _loadGame9c=loadGame; loadGame=function(){ const r=_loadGame9c.apply(this,arguments); if(G.w){ G.w.wire9=null; wireArr9(); PWR.dirty=true; } return r; };
const _newGame9c=newGame; newGame=function(){ _newGame9c(); if(G.w){ G.w.wire9=null; G.w.feat.wire9s=null; wireArr9(); PWR.dirty=true; } };
// ---------- Kabel verlegen ----------
function wireView9(){ const id=G.player&&heldItem(); if(!id) return false; const d=ITEMS[id]; return !!(d&&(d.wire9||(d.tile&&PW9[d.tile])||id==='generator'||id==='generator2')); }
const _useHeld9=useHeld; useHeld=function(dt,wx,wy,fresh){ const P=G.player; const id=heldItem(); const d=ITEMS[id]; if(!d||!d.wire9) return _useHeld9(dt,wx,wy,fresh);
  let tx,ty; if(wx!=null){ tx=Math.floor(wx/T); ty=Math.floor(wy/T); } else { const t=frontTile(true); if(!t) return; tx=t.x; ty=t.y; }
  if(!reachOK(tx,ty,8)) return; P.attackT=0.12; const w=wget(tx,ty);
  if(d.wire9==='place'){ if(w&1) return; if(!(P.wireBank9>0)){ if(countItem('draht')<=0){ if(fresh) msg('Kein Draht mehr. (Werkbank: 1 Eisen = 3 Draht)','#ffab91'); return; } removeItem('draht',1); P.wireBank9=3; } P.wireBank9--; wset(tx,ty,w|1); sfx('tick'); }
  else if(d.wire9==='cut'){ if(!w) return; if(w&1){ P.wireBank9=(P.wireBank9||0)+1; if(P.wireBank9>=3){ P.wireBank9-=3; addItem('draht',1); } } if(w&2){ addItem('aktuator',1); const k=tx+','+ty, f=feat9(); if(tget(tx,ty)===118&&f.act9[k]!=null){ V09.raw9(tx,ty,f.act9[k]); } delete f.act9[k]; } wset(tx,ty,0); sfx('click'); }
  else if(d.wire9==='act'){ if(!fresh||(w&2)) return; const t=tget(tx,ty); if(!TILES[t].s||t===17){ msg('Aktuatoren gehören auf feste Blöcke.','#ffab91'); return; } removeItem('aktuator',1); wset(tx,ty,w|2); msg('Aktuator gesetzt. Mit Strom wird der Block durchlässig.','#c5e1a5'); sfx('click'); } };
// ---------- Netz lösen ----------
function isSrc9(t){ return PW9[t]&&PW9[t].src; }
function devAt9(x,y){ let t=tget(x,y), mx=x, my=y; if(t===88){ const m=findMain9(x,y); if(!m) return null; t=m.t; mx=m.x; my=m.y; } if(t===19||t===20){ while(TILES[tget(mx,my-1)].door) my--; return {t,x:mx,y:my}; } if(!PW9[t]) return null; return {t,x:mx,y:my}; }
function entOn9(x,y,hostOnly){ const box={x:x*T,y:y*T-4,w:T,h:T+4}; const L=hostOnly?[]:[G.player]; for(const e of G.ents){ if(e.dead) continue; if(hostOnly&&!(e.kind==='mob'&&hostile(e))) continue; L.push(e); } return L.some(e=>e.x<box.x+box.w&&e.x+e.w>box.x&&e.y<box.y+box.h&&e.y+e.h>box.y); }
function enemyNear9(x,y,r){ const cx=x*T+8, cy=y*T+8; return G.ents.some(e=>!e.dead&&e.kind==='mob'&&hostile(e)&&Math.hypot(e.x+e.w/2-cx,e.y+e.h/2-cy)<r*T); }
function conducts9(x,y,dir,prevLive){ // dir: 'h' oder 'v'
  const t=tget(x,y), p=PW9[t]; if(!p) return true;
  if(p.sw) return !!p.on; if(p.timer) return !!p.on&&PWR.timerPh; if(p.plate) return entOn9(x,y,false); if(p.motion) return enemyNear9(x,y,8);
  if(p.gate){ if(dir==='v') return false; const a=!!prevLive.get(x+','+(y-1)), b=!!prevLive.get(x+','+(y+1)); return p.gate==='und'?(a&&b):p.gate==='oder'?(a||b):!a; }
  return true; }
function solve9(dt){ const w=G.w, a=wireArr9(); if(!a) return; const W=w.W; const cells=[]; for(let i=0;i<a.length;i++) if(a[i]&1) cells.push(i);
  // Relais sammeln
  let prev=PWR.live; let nets=[], cellNet=new Map();
  for(let pass=0;pass<3;pass++){ cellNet=new Map(); nets=[]; const relays=[];
    for(const i of cells){ if(cellNet.has(i)) continue; const id=nets.length; const net={id,cells:[]}; nets.push(net); const st=[i]; cellNet.set(i,id);
      while(st.length){ const c=st.pop(); net.cells.push(c); const x=c%W, y=(c/W)|0; if(tget(x,y)===117) relays.push([x,y,id]);
        for(const [dx,dy,dir] of [[1,0,'h'],[-1,0,'h'],[0,1,'v'],[0,-1,'v']]){ const nx=x+dx, ny=y+dy; const n=ny*W+nx; if(nx<0||nx>=W||ny<0||ny>=w.H) continue; if(!(a[n]&1)||cellNet.has(n)) continue;
          if(!conducts9(x,y,dir,prev)||!conducts9(nx,ny,dir,prev)) continue; cellNet.set(n,id); st.push(n); } } }
    // Relais verbinden (Union)
    const par=nets.map((_,i)=>i); const fd=i=>par[i]===i?i:(par[i]=fd(par[i]));
    for(let i=0;i<relays.length;i++)for(let j=i+1;j<relays.length;j++){ const A=relays[i],B=relays[j]; if(Math.hypot(A[0]-B[0],A[1]-B[1])<=24) par[fd(A[2])]=fd(B[2]); }
    for(const [k,v] of cellNet) cellNet.set(k,fd(v));
    // Geräte je Netz
    const seen=new Set(); const per={}; const devs=[];
    for(const i of cells){ const x=i%W, y=(i/W)|0; const d=devAt9(x,y); if(!d) continue; const key=d.x+','+d.y; if(seen.has(key)) continue; seen.add(key); d.net=cellNet.get(i); devs.push(d); (per[d.net]=per[d.net]||[]).push(d); }
    // Leistung
    const live=new Map(); const netInfo={}; const day=!isNight(); const h=hour(); const sun=day?Math.max(0.15,Math.sin(Math.PI*(h-5)/15)):0;
    for(const n in per){ let sup=0,use=0,bats=[]; for(const d of per[n]){ const p=PW9[d.t]||{};
        if(p.src==='gen'){ const g=(gens7()||[]).find(g=>g.x===d.x&&g.y===d.y); if(g&&g.fuel>0) sup+=d.t===86?120:60; }
        else if(p.src==='solar') sup+=Math.round(30*sun); else if(p.bat) bats.push(d); if(p.use) use+=p.use; }
      const f=feat9(); let batOut=0; for(const b of bats){ const k=b.x+','+b.y; const ch=f.bat9[k]||0; batOut+=ch>0?40:0; }
      const ok=(sup+batOut)>0&&(sup+batOut)>=use; netInfo[n]={sup,use,bats,ok,batOut,src:sup+batOut>0};
      if(pass===2&&dt>0){ const surplus=sup-use; for(const b of bats){ const k=b.x+','+b.y; const ch=f.bat9[k]||0; if(surplus>0) f.bat9[k]=Math.min(100,ch+surplus*dt/60/bats.length); else if(ok&&surplus<0) f.bat9[k]=Math.max(0,ch+surplus*dt/60/bats.length); } } }
    for(const [k,v] of cellNet){ const x=k%W, y=(k/W)|0; const inf=netInfo[v]; if(inf&&inf.src) live.set(x+','+y,true); }
    prev=live; PWR.live=live; PWR.nets=netInfo; PWR.cellNet=cellNet; PWR.devs=devs; }
  // Kurzschluss-Hinweis (nur Netze in der Nähe)
  const P=G.player; let short=null; for(const d of PWR.devs){ const inf=PWR.nets[d.net]; if(inf&&inf.use>0&&!inf.ok&&inf.src&&Math.abs(d.x*T-P.x)<40*T&&Math.abs(d.y*T-P.y)<25*T){ short=inf; break; } } PWR.short=short; }
function powered9(d){ const inf=PWR.nets[d.net]; return !!(inf&&inf.ok); }
function netLive9(d){ const inf=PWR.nets[d.net]; return !!(inf&&inf.src); }
// ---------- Geräte-Wirkung ----------
function devTick9(dt){ const f=feat9(); const P=G.player; PWR.shields=[];
  for(const d of PWR.devs){ const p=PW9[d.t]||{}; const key=d.x+','+d.y; const on=powered9(d);
    if(p.shield&&on) PWR.shields.push({x:d.x+1,y:d.y,r:14,key});
    if(p.spot){ if(on&&d.t===115) V09.raw9(d.x,d.y,121); else if(!on&&d.t===121) V09.raw9(d.x,d.y,115); }
    if(d.t===19||d.t===20){ const lv=netLive9(d); const was=PWR.doorLive[key]; if(was!==undefined&&was!==lv){ const open=tget(d.x,d.y)===20; if(lv!==open){ try{ toggleDoor(d.x,d.y); }catch(e){} } } PWR.doorLive[key]=lv; }
    if(!on) continue; const dv=f.dev9[key]||(f.dev9[key]={});
    if(p.turret){ dv.cd=(dv.cd||0)-dt; if(dv.cd>0||!(dv.ammo>0)) continue; const rng=p.turret===2?7:12; const cx=d.x*T+8, cy=(d.y-1)*T+14; let best=null,bd=rng*T;
      for(const e of G.ents){ if(e.dead||e.kind!=='mob'||!hostile(e)) continue; const dd=Math.hypot(e.x+e.w/2-cx,e.y+e.h/2-cy); if(dd<bd){ bd=dd; best=e; } }
      if(best){ const an=Math.atan2(best.y+best.h/2-cy,best.x+best.w/2-cx); const n=p.turret===2?5:1; for(let i=0;i<n;i++){ const a2=an+(n>1?(Math.random()-0.5)*0.5:0); G.proj.push({x:cx,y:cy,vx:Math.cos(a2)*520,vy:Math.sin(a2)*520,grav:0,dmg:p.turret===2?9:14,own:'p',type:'bullet',life:p.turret===2?0.45:1.2}); }
        dv.ammo--; dv.cd=p.turret===2?1.1:0.5; dv.dir=Math.cos(an)>0?1:-1; if(Math.abs(cx-P.x)<30*T) sfx(p.turret===2?'shotgun':'shoot'); } }
    if(p.blade){ dv.cd=(dv.cd||0)-dt; dv.rot=(dv.rot||0)+dt*14; if(dv.cd<=0){ dv.cd=0.4; for(const e of G.ents){ if(e.dead||e.kind!=='mob'||!hostile(e)) continue; if(e.x<d.x*T+T+4&&e.x+e.w>d.x*T-4&&e.y+e.h>d.y*T&&e.y<d.y*T+T){ hurtMob(e,9,P,60); partBurst(e.x+e.w/2,e.y+e.h-4,'#7a0000',3,90); } } } }
    if(p.fence){ for(const e of G.ents){ if(e.dead||e.kind!=='mob'||!hostile(e)) continue; if(e.x<d.x*T+T+2&&e.x+e.w>d.x*T-2&&e.y+e.h>(d.y-1)*T&&e.y<d.y*T+T){ if(!(e.zap9>0)){ e.zap9=2; e.stun9=1.5; hurtMob(e,5,P,120); for(let i=0;i<8;i++) G.parts.push({x:d.x*T+8,y:(d.y-1)*T+10+Math.random()*16,vx:(Math.random()-0.5)*160,vy:(Math.random()-0.5)*160,life:0.25,col:Math.random()<0.5?'#9ff':'#fff',sz:1}); if(Math.abs(e.x-P.x)<30*T) sfx('click'); } } } } }
  // Sprengfallen: verkabelt nur mit Strom scharf, sonst immer
  for(const k of Object.keys(f.dev9)){ /* Platz für künftige Zustände */ }
  const W=G.w.W; const cx=Math.floor(P.x/T), cy=Math.floor(P.y/T);
  for(const e of G.ents){ if(e.dead||e.kind!=='mob'||!hostile(e)) continue; const ex=Math.floor((e.x+e.w/2)/T), ey=Math.floor((e.y+e.h-2)/T); if(tget(ex,ey)!==116) continue; const wired=wget(ex,ey)&1; const d={x:ex,y:ey,net:PWR.cellNet.get(ey*W+ex)}; if(wired&&!netLive9(d)) continue; V09.raw9(ex,ey,0); explode(ex*T+8,ey*T+8,3,80,'p'); }
  for(const e of G.ents){ if(e.zap9>0) e.zap9-=dt; }
  // Aktuatoren
  const a=wireArr9(); for(const k in f.act9){ const [x,y]=k.split(',').map(Number); if(!(wget(x,y)&2)){ delete f.act9[k]; continue; } }
  for(const i of (PWR.actCells||[])){ if(!(a[i]&1)) continue; const x=i%W, y=(i/W)|0; const lv=!!PWR.live.get(x+','+y); const t=tget(x,y); const k=x+','+y;
    if(lv&&t!==118&&TILES[t].s&&t!==17){ f.act9[k]=t; V09.raw9(x,y,118); } else if(!lv&&t===118&&f.act9[k]!=null){ V09.raw9(x,y,f.act9[k]); } } }
// Betäubung (Elektrozaun)
const _updateMob9=updateMob; updateMob=function(e,dt){ if(e.stun9>0){ e.stun9-=dt; const x=e.x; _updateMob9(e,dt); e.x=x; e.vx=0; if(Math.random()<dt*8) G.parts.push({x:e.x+Math.random()*e.w,y:e.y+Math.random()*e.h,vx:0,vy:-20,life:0.2,col:'#9ff',sz:1}); return; } return _updateMob9(e,dt); };
// ---------- Schutzschirm (Komet) ----------
function shieldCover9(x,y){ for(const s of PWR.shields){ if(Math.abs(x-s.x)<=s.r) return s; } return null; }
const _cometLaunch9=typeof cometLaunch==='function'?cometLaunch:null; if(_cometLaunch9) cometLaunch=function(){ const r=_cometLaunch9.apply(this,arguments); if(!PWR.shields.length&&!G.flags.shieldTip9){ G.flags.shieldTip9=1; msg('Tipp: Ein Schutzschirm-Generator (Amboss, braucht 40 W Strom per Kabel) fängt Kometen im Umkreis von 14 Feldern ab.','#80d8ff'); } return r; };
// ---------- Bedienung ----------
const _interactAt9c=interactAt; interactAt=function(tx,ty,wx,wy){ let t=tget(tx,ty), mx=tx, my=ty; if(t===88){ const m=findMain9(tx,ty); if(m){ t=m.t; mx=m.x; my=m.y; } } const p=PW9[t];
  if(!p||(wx!=null&&entAt(wx,wy,6))||!(reachOK(tx,ty,5.5)||reachOK(mx,my,5.5))) return _interactAt9c(tx,ty,wx,wy);
  const f=feat9(); const key=mx+','+my; const d={t,x:mx,y:my,net:PWR.cellNet.get(my*G.w.W+mx)}; const near=PWR.devs.find(q=>q.x===mx&&q.y===my); if(near) d.net=near.net; const inf=PWR.nets[d.net];
  const sw={103:122,122:103,104:123,123:104,106:124,124:106}; if(sw[t]){ V09.raw9(mx,my,sw[t]); PWR.dirty=true; sfx('click'); if(t===106) msg('Zeitschalter läuft: schaltet alle 2 Sekunden um.','#c5e1a5'); return true; }
  if(p.turret){ const dv=f.dev9[key]||(f.dev9[key]={}); let add=0; const m=countItem('muni'); if(m>0){ const k=Math.min(m,200-(dv.ammo||0)); removeItem('muni',k); add+=k; } else { const s=countItem('schrott'); if(s>0){ const k=Math.min(s,Math.ceil((200-(dv.ammo||0))/3)); removeItem('schrott',k); add+=k*3; } }
    dv.ammo=Math.min(200,(dv.ammo||0)+add); msg(`${TILES[t].n}: ${dv.ammo} Schuss geladen${add?' (+'+add+')':''}. ${inf&&inf.ok?'Strom OK.':'KEIN STROM – Kabel zu Generator/Solar/Batterie legen.'}`,inf&&inf.ok?'#c5e1a5':'#ffab91'); sfx('click'); return true; }
  if(p.src||p.bat||p.use||p.gate||p.relay){ if(p.src==='gen'&&t===84) return _interactAt9c(tx,ty,wx,wy); if(p.src==='gen'&&t===86) return _interactAt9c(mx,my,wx,wy);
    let s=TILES[t].n+': '; if(p.gate) s+=ITEMS[{108:'und_gatter',109:'oder_gatter',110:'nicht_gatter'}[t]].d; else if(p.relay) s+='verbindet Netze mit anderen Relais (24 Felder).'; else if(p.bat) s+=`Ladung ${Math.round(f.bat9[key]||0)} %.`; else if(p.src==='solar') s+=isNight()?'Nachts kein Strom.':'liefert Sonnenstrom.';
    else if(p.shield) s+=inf&&inf.ok?'AKTIV – Kometen im Umkreis von 14 Feldern werden abgefangen.':'Ohne Strom. Braucht 40 W (Kabel zu Generator/Solar).'; else s+=inf&&inf.ok?'läuft.':'kein Strom.';
    if(inf) s+=` Netz: ${inf.sup+inf.batOut} W verfügbar / ${inf.use} W Bedarf.`; else s+=' Nicht verkabelt (Schraubenschlüssel + Draht).'; msg(s,'#b3e5fc'); return true; }
  return _interactAt9c(tx,ty,wx,wy); };
const _findInteract9c=findInteract; findInteract=function(){ const r=_findInteract9c(); if(r&&r.e) return r; const P=G.player; if(!P||P.dead) return r; const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h/2)/T); let best=null, bd=r?((r.x-cx)**2+(r.y-cy)**2):9;
  for(let y=cy-2;y<=cy+2;y++)for(let x=cx-2;x<=cx+2;x++){ const dv=devAt9(x,y); if(!dv||!PW9[dv.t]) continue; const p=PW9[dv.t]; const l=p.sw||p.timer?'Schalten':p.turret?'Laden':p.src==='gen'?null:'Info'; if(!l) continue; const dd=(x-cx)**2+(y-cy)**2; if(dd<bd){ bd=dd; best={lbl:l,x:dv.x,y:dv.y}; } } return best||r; };
// ---------- Takt ----------
const _update9c=update; update=function(dt){ _update9c(dt); if(G.state!=='play'||!G.w) return; try{ PWR.t-=dt; PWR.tph=(PWR.tph||0)+dt; if(PWR.tph>=2){ PWR.tph=0; PWR.timerPh=!PWR.timerPh; PWR.dirty=true; }
  if(PWR.t<=0||PWR.dirty){ const el=0.25-Math.min(0,PWR.t); PWR.t=0.25; PWR.dirty=false; solve9(el); const a=wireArr9(); PWR.actCells=[]; for(let i=0;i<a.length;i++) if(a[i]&2) PWR.actCells.push(i); }
  devTick9(dt); hud9(); }catch(err){ console.error(err); } };
function hud9(){ let el=document.getElementById('pow9'); if(!el){ el=document.createElement('div'); el.id='pow9'; el.style.cssText='position:absolute;left:6px;top:100px;z-index:4;font:bold 11px sans-serif;color:#ffab91;background:rgba(20,8,6,.8);border:1px solid #8a3a2a;border-radius:4px;padding:2px 6px;pointer-events:none;display:none'; (document.getElementById('game')||document.body).appendChild(el); }
  const s=PWR.short; let txt=''; if(s) txt=`⚡ Zu wenig Strom: ${s.sup+s.batOut} W / ${s.use} W`; else if(wireView9()){ let sup=0,use=0; for(const k in PWR.nets){ sup+=PWR.nets[k].sup+PWR.nets[k].batOut; use+=PWR.nets[k].use; } txt=`⚡ Kabelansicht · Strom ${sup} W / Bedarf ${use} W · Draht: ${countItem('draht')}`; el.style.color='#b3e5fc'; el.style.borderColor='#2a5a8a'; }
  if(s){ el.style.color='#ffab91'; el.style.borderColor='#8a3a2a'; } el.style.display=txt?'block':'none'; if(el.textContent!==txt) el.textContent=txt; }
// ---------- Zeichnen ----------
const _furnDraw9c=furnDraw; furnDraw=function(ox,oy){ _furnDraw9c(ox,oy); const f=G.w&&G.w.feat&&G.w.feat.act9;
  const cam=G.cam; const x0=Math.floor(cam.x/T)-2, y0=Math.floor(cam.y/T)-2, x1=x0+Math.ceil(G.VW/T)+4, y1=y0+Math.ceil(G.VH/T)+4;
  // aktivierte Blöcke halbtransparent, Klingen drehen
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){ const t=tget(x,y); if(t===118&&f){ const o=f[x+','+y]; if(o!=null&&GFX.tiles[o]){ ctx.globalAlpha=0.3; ctx.drawImage(GFX.tiles[o][0],x*T+ox,y*T+oy); ctx.globalAlpha=1; } }
    else if(t===113){ const dv=G.w.feat.dev9&&G.w.feat.dev9[x+','+y]; if(dv&&dv.rot){ const k='kl'+((dv.rot*2|0)%4); if(!FURNIMG9[k]) FURNIMG9[k]=FART9.klinge(((dv.rot*2|0)%4)*Math.PI/16); ctx.drawImage(FURNIMG9[k],x*T+ox,y*T+oy); } } }
  // Schutzschirm-Kuppel
  for(const s of PWR.shields){ const cx=(s.x)*T+ox, cy=(s.y-1)*T+oy; ctx.save(); ctx.globalAlpha=0.10+Math.sin(G.clock*3)*0.03; ctx.strokeStyle='#8ff'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(cx,cy,s.r*T,Math.PI,2*Math.PI); ctx.stroke(); ctx.globalAlpha=0.05; ctx.fillStyle='#8ff'; ctx.fill(); ctx.restore(); }
  if(!wireView9()) return; const a=wireArr9(); if(!a) return; const W=G.w.W;
  ctx.save(); for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){ const v=a[y*W+x]; if(!v) continue; const px=x*T+ox, py=y*T+oy;
    if(v&1){ const lv=PWR.live.get(x+','+y); ctx.fillStyle=lv?'#ff4a3a':'#7a2a24'; ctx.fillRect(px+6,py+6,4,4); if(a[y*W+x+1]&1) ctx.fillRect(px+8,py+6,10,4); if(a[(y+1)*W+x]&1) ctx.fillRect(px+6,py+8,4,10); if(lv&&((G.clock*4+x+y)|0)%5===0){ ctx.fillStyle='#ffd0c0'; ctx.fillRect(px+7,py+7,2,2); } }
    if(v&2){ ctx.strokeStyle='#9c6'; ctx.lineWidth=1; ctx.strokeRect(px+1.5,py+1.5,T-3,T-3); } }
  ctx.restore(); };
// Icons
(function wait(){ if(!GFX.icons||!GFX.icons.hand){ setTimeout(wait,300); return; } for(const [k,t] of DEVI9){ const img=furnImg9(t); if(!img) continue; const c=mkCanvas(16,16), g=c.getContext('2d'); g.imageSmoothingEnabled=false; const s=Math.min(16/img.width,16/img.height); const w=Math.round(img.width*s), h=Math.round(img.height*s); g.drawImage(img,(16-w)>>1,16-h,w,h); GFX.icons[k]=c; GFX.iconURL[k]=c.toDataURL(); } })();

// Wand-/Freie Geräte: an Hintergrundwand, neben festem Block oder auf Boden
const WALLDEV9=new Set([103,104,106,107,108,109,110,115,117]);
const _placeAt9c=placeAt; placeAt=function(tx,ty){ const id=heldItem(); const d=ITEMS[id]; if(!d||d.type!=='block'||!WALLDEV9.has(d.tile)) return _placeAt9c(tx,ty); if(!reachOK(tx,ty,6.5)) return false;
  const t=tget(tx,ty); if(!(t===0||t===35)) return false; const sup=bget(tx,ty)||[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>TILES[tget(tx+a,ty+b)].s);
  if(!sup){ msg(d.n+' braucht eine Wand dahinter oder einen Block daneben.','#ffab91'); return false; } tset(tx,ty,d.tile); removeItem(id,1); sfx('place'); if(!G.flags.wireTip9){ G.flags.wireTip9=1; msg('Tipp: Mit Schraubenschlüssel + Draht verkabeln. Halte ihn, um alle Kabel zu sehen.','#b3e5fc'); } return true; };
