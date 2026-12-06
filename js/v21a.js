// Lifetime 2.1 – Teil A: Verlies, Pyramide, Dschungeltempel, Verderbnis, Hardmode (Erze, Ausrüstung, stärkere Gegner), neue Gegner im Pete-Stil
'use strict';
const V21={};
// ---------- Wände ----------
Object.assign(WALLS,{15:{n:'Verlieswand',c:'#2a3448'},16:{n:'Sandsteinwand',c:'#9a7a48'},17:{n:'Tempelwand',c:'#5a3a1c'},18:{n:'Ebensteinwand',c:'#3a2a44'}});
function wallTex21(k){ const c=mkCanvas(T,T), g=c.getContext('2d'); const r=rngSeed(k*131+7);
  const P={15:['#2a3448','#222a3c','#36425a','#1a2030'],16:['#9a7a48','#86683a','#ac8c58','#6a5028'],17:['#5a3a1c','#4a2e14','#6a4626','#3a220c'],18:['#3a2a44','#2e2038','#4a3656','#20162a']}[k];
  g.fillStyle=P[0]; g.fillRect(0,0,T,T);
  for(let y=0;y<T;y+=8){ g.fillStyle=P[3]; g.fillRect(0,y,T,1); for(let x=((y/8)&1)*8;x<T;x+=16){ g.fillRect(x,y,1,8); } }
  for(let i=0;i<14;i++){ g.fillStyle=r()<0.5?P[1]:P[2]; g.fillRect(r()*T|0,r()*T|0,2,1); }
  if(k===17){ g.fillStyle='#8a5a28'; g.fillRect(3,3,2,2); g.fillRect(11,11,2,2); }
  if(k===18&&r()<0.6){ g.fillStyle='#6a3a7a'; g.fillRect(r()*12|0,r()*12|0,3,2); }
  return c; }
// ---------- Blöcke ----------
defT(223,{n:'Verliesziegel',h:9,tool:'pick',drop:['verliesziegel21',1],c:'#3a4a6a',pmin:3});
defT(224,{n:'Sandsteinziegel',h:4,tool:'pick',drop:['sandsteinziegel21',1],c:'#c8a060'});
defT(225,{n:'Tempelziegel',h:14,tool:'pick',drop:['tempelziegel21',1],c:'#7a4a20',pmin:8});
defT(226,{n:'Verlieskiste',s:false,h:2,tool:'hand',drop:null,loot:'verlies21',c:'#4a5a7a'});
defT(227,{n:'Sarkophag',s:false,h:2,tool:'hand',drop:null,loot:'pyramide21',c:'#e8c040'});
defT(228,{n:'Tempeltruhe',s:false,h:2,tool:'hand',drop:null,loot:'tempel21',c:'#a06a20'});
defT(229,{n:'Spinnweben',s:false,h:0.4,tool:'hand',drop:['faser',1],c:'#e8e8f0',web21:true});
defT(230,{n:'Faulgras',h:1,tool:'hand',drop:['erde',1],c:'#6a4a8a',corrupt21:true});
defT(231,{n:'Ebenstein',h:4,tool:'pick',drop:['ebenstein21',1],c:'#4a3a5a',corrupt21:true});
defT(232,{n:'Ebensand',h:1,tool:'hand',drop:['sand',1],c:'#6a5a7a',corrupt21:true});
defT(233,{n:'Kobalterz',h:8,tool:'pick',drop:['kobalterz21',1],c:'#2a6ae8',pmin:8});
defT(234,{n:'Mithrilerz',h:10,tool:'pick',drop:['mithrilerz21',1],c:'#5ae0a8',pmin:10});
defT(235,{n:'Adamanterz',h:12,tool:'pick',drop:['adamanterz21',1],c:'#e8304a',pmin:12});
for(const id of [223,224,225,230,231,232,233,234,235]) NATURAL.add(id);
function texSet21(){
  GFX.tiles[223]=tex9('#3a4a6a',['#2e3c58','#48587a','#26324a'],{brick:'#1a2234',n:16});
  GFX.tiles[224]=tex9('#c8a060',['#b48c4c','#dcb474','#a07a3a'],{brick:'#8a6830',n:16});
  GFX.tiles[225]=tex9('#7a4a20',['#6a3e18','#8a5a2a','#9a6a32'],{brick:'#3a200a',n:14});
  GFX.tiles[230]=tex9('#5a3a2a',['#4a2e20','#6a4430'],{top:'#7a4a9a',top2:'#5a2a7a'});
  GFX.tiles[231]=tex9('#4a3a5a',['#3a2a4a','#5a4a6a','#6a3a7a'],{n:30});
  GFX.tiles[232]=tex9('#7a6a8a',['#6a5a7a','#8a7a9a'],{n:30,flat:1});
  GFX.tiles[233]=tex9('#7d7d85',['#6c6c74'],{ore:['#2a6ae8','#6aa0ff','#1a40a0']});
  GFX.tiles[234]=tex9('#7d7d85',['#6c6c74'],{ore:['#5ae0a8','#a8ffd8','#2a9a70']});
  GFX.tiles[235]=tex9('#7d7d85',['#6c6c74'],{ore:['#e8304a','#ff8a9a','#a01020']});
  for(const k of [15,16,17,18]) GFX.walls[k]=wallTex21(k); }
const _btt21=buildTileTex; buildTileTex=function(){ _btt21(); texSet21(); }; if(GFX.tiles&&GFX.tiles[1]) texSet21();
SINGLE9[226]=()=>{ const [c,g]=cv9(16,16); R9(g,'#3a4a6a',1,5,14,11); R9(g,'#5a6a8a',1,5,14,2); R9(g,'#26324a',1,9,14,1); R9(g,'#c8d0e0',6,8,4,3); R9(g,'#8a92a8',7,9,2,1); R9(g,'#1a2234',3,5,1,11); R9(g,'#1a2234',12,5,1,11); return outline9(c,'#0a0e18'); };
SINGLE9[227]=()=>{ const [c,g]=cv9(16,16); R9(g,'#c89a30',0,6,16,10); R9(g,'#f0c850',0,6,16,2); R9(g,'#2a6ae8',3,9,2,3); R9(g,'#2a6ae8',11,9,2,3); R9(g,'#f8e8a0',6,8,4,6); R9(g,'#a07a20',7,10,2,1); R9(g,'#7a5a10',0,14,16,2); return outline9(c,'#3a2a08'); };
SINGLE9[228]=()=>{ const [c,g]=cv9(16,16); R9(g,'#8a5a28',1,5,14,11); R9(g,'#b07a3a',1,5,14,2); R9(g,'#5a3a14',1,10,14,1); R9(g,'#4ae890',6,7,4,3); R9(g,'#c8ffd8',7,8,1,1); R9(g,'#3a220c',2,12,12,1); return outline9(c,'#1a0e04'); };
SINGLE9[229]=()=>{ const [c,g]=cv9(16,16); g.strokeStyle='rgba(235,235,245,.85)'; g.lineWidth=1; g.beginPath(); for(const [a,b] of [[0,0],[16,0],[0,16],[16,16],[8,0],[0,8]]){ g.moveTo(8,8); g.lineTo(a,b); } g.stroke(); g.beginPath(); g.arc(8,8,3,0,7); g.stroke(); g.beginPath(); g.arc(8,8,6,0,7); g.stroke(); return c; };
for(const id of [226,227,228]) NEEDS_FLOOR.add(id);
// ---------- Gegenstände ----------
I('verliesziegel21',{n:'Verliesziegel',type:'block',tile:223,st:99,ic:'brick',col:'#3a4a6a'});
I('sandsteinziegel21',{n:'Sandsteinziegel',type:'block',tile:224,st:99,ic:'brick',col:'#c8a060'});
I('tempelziegel21',{n:'Tempelziegel',type:'block',tile:225,st:99,ic:'brick',col:'#7a4a20'});
I('ebenstein21',{n:'Ebenstein',type:'block',tile:231,st:99,ic:'ore',col:'#4a3a5a'});
I('verlieswand21',{n:'Verlieswand',type:'wall',wall:15}); I('sandsteinwand21',{n:'Sandsteinwand',type:'wall',wall:16}); I('tempelwand21',{n:'Tempelwand',type:'wall',wall:17});
I('kobalterz21',{n:'Kobalterz',ic:'ore',col:'#2a6ae8',st:99}); I('mithrilerz21',{n:'Mithrilerz',ic:'ore',col:'#5ae0a8',st:99}); I('adamanterz21',{n:'Adamanterz',ic:'ore',col:'#e8304a',st:99});
I('kobaltbarren21',{n:'Kobaltbarren',ic:'bar',col:'#3a7af0',st:99}); I('mithrilbarren21',{n:'Mithrilbarren',ic:'bar',col:'#6af0b8',st:99}); I('adamantbarren21',{n:'Adamantbarren',ic:'bar',col:'#f04058',st:99});
I('kobaltbohrer21',{n:'Kobaltbohrer',type:'tool',st:1,ic:'pick',col:'#3a7af0',tool:{pick:10,hand:3},dmg:20,rate:0.24,reach:4,d:'Hardmode-Werkzeug. Baut Mithrilerz ab.'});
I('mithrilbohrer21',{n:'Mithrilbohrer',type:'tool',st:1,ic:'pick',col:'#6af0b8',tool:{pick:12,hand:3},dmg:24,rate:0.22,reach:4,d:'Baut Adamanterz ab.'});
I('adamantbohrer21',{n:'Adamantbohrer',type:'tool',st:1,ic:'pick',col:'#f04058',tool:{pick:15,hand:3},dmg:28,rate:0.2,reach:5,d:'Das beste Bohrwerkzeug der Welt.'});
I('kobaltklinge21',{n:'Kobaltklinge',type:'weapon',st:1,ic:'sword',col:'#3a7af0',dmg:36,rate:0.34,reach:2,d:'Hardmode-Schwert.'});
I('mithrilklinge21',{n:'Mithrilklinge',type:'weapon',st:1,ic:'sword',col:'#6af0b8',dmg:44,rate:0.32,reach:2});
I('adamantklinge21',{n:'Adamantklinge',type:'weapon',st:1,ic:'sword',col:'#f04058',dmg:55,rate:0.3,reach:2});
I('kobalthelm21',{n:'Kobalthelm',type:'armor',st:1,slot:'head',ic:'helmet',col:'#3a7af0',def:7}); I('kobaltpanzer21',{n:'Kobaltpanzer',type:'armor',st:1,slot:'body',ic:'jacket',col:'#3a7af0',def:10,warm:10});
I('mithrilhelm21',{n:'Mithrilhelm',type:'armor',st:1,slot:'head',ic:'helmet',col:'#6af0b8',def:9}); I('mithrilpanzer21',{n:'Mithrilpanzer',type:'armor',st:1,slot:'body',ic:'jacket',col:'#6af0b8',def:13,warm:10});
I('adamanthelm21',{n:'Adamanthelm',type:'armor',st:1,slot:'head',ic:'helmet',col:'#f04058',def:11}); I('adamantpanzer21',{n:'Adamantpanzer',type:'armor',st:1,slot:'body',ic:'jacket',col:'#f04058',def:16,warm:12});
I('laeuterpulver21',{n:'Läuterungspulver',ic:'powder',col:'#9ff0ff',st:99,d:'Benutzen: reinigt die Verderbnis in der Nähe.'});
I('fauleschuppe21',{n:'Faule Schuppe',ic:'ore',col:'#7a3a9a',st:99,d:'Von Seelenfressern. Für Verderbnis-Ausrüstung.'});
I('fauleklinge21',{n:'Faulklinge',type:'weapon',st:1,ic:'sword',col:'#8a3aaa',dmg:26,rate:0.32,reach:2,d:'Verderbte Klinge.'});
I('knochenschwert21',{n:'Knochenschwert',type:'weapon',st:1,ic:'sword',col:'#e8e0c8',dmg:28,rate:0.3,reach:2,d:'Aus dem Verlies.'});
I('wasserkerze21',{n:'Wasserkerze',ic:'bottle',col:'#4aa0ff',st:20,d:'Verlies-Fund. Wertvoll beim Händler.'});
I('skarabaeus21',{n:'Goldskarabäus',type:'armor',st:1,slot:'acc',ic:'ring',col:'#f0c040',def:3,d:'Zubehör aus der Pyramide: +3 Verteidigung.'});
I('sandsturmflasche21',{n:'Sandsturm in der Flasche',type:'armor',st:1,slot:'acc',ic:'bottle',col:'#e8cc90',d:'Zubehör: Doppelsprung.'});
I('sonnenscheibe21',{n:'Sonnenscheibe',type:'weapon',st:1,ic:'sword',col:'#ffb020',dmg:48,rate:0.36,reach:3,d:'Uralte Tempelwaffe.'});
I('echsenei21',{n:'Echsenei',ic:'egg',col:'#c8a040',st:10,d:'Aus dem Tempel. Selten.'});
I('tempelschluessel21',{n:'Tempelschlüssel',ic:'key',col:'#ffd040',st:5,d:'Öffnet die Tempeltür.'});
RECIPES.push(
 {o:'kobaltbarren21',i:{kobalterz21:3},at:'esse'},{o:'mithrilbarren21',i:{mithrilerz21:4},at:'esse'},{o:'adamantbarren21',i:{adamanterz21:5},at:'esse'},
 {o:'kobaltbohrer21',i:{kobaltbarren21:12},at:'amboss'},{o:'kobaltklinge21',i:{kobaltbarren21:10},at:'amboss'},{o:'kobalthelm21',i:{kobaltbarren21:10},at:'amboss'},{o:'kobaltpanzer21',i:{kobaltbarren21:16},at:'amboss'},
 {o:'mithrilbohrer21',i:{mithrilbarren21:14},at:'amboss'},{o:'mithrilklinge21',i:{mithrilbarren21:12},at:'amboss'},{o:'mithrilhelm21',i:{mithrilbarren21:12},at:'amboss'},{o:'mithrilpanzer21',i:{mithrilbarren21:18},at:'amboss'},
 {o:'adamantbohrer21',i:{adamantbarren21:16},at:'amboss'},{o:'adamantklinge21',i:{adamantbarren21:14},at:'amboss'},{o:'adamanthelm21',i:{adamantbarren21:14},at:'amboss'},{o:'adamantpanzer21',i:{adamantbarren21:20},at:'amboss'},
 {o:'laeuterpulver21',i:{leuchtpilz:1,kometenstaub:1},at:'chemie',n:5},{o:'fauleklinge21',i:{fauleschuppe21:12,eisen:6},at:'amboss'},
 {o:'verlieswand21',i:{verliesziegel21:1},at:'werkbank',n:4},{o:'sandsteinwand21',i:{sandsteinziegel21:1},at:'werkbank',n:4},{o:'tempelwand21',i:{tempelziegel21:1},at:'werkbank',n:4});
LOOT.verlies21=[['knochenschwert21',1,1,.22],['wasserkerze21',1,1,.35],['knochen',4,10,.8],['kronkorken',20,60,.8],['medkit',1,2,.3],['muni',10,30,.5],['verband',2,4,.5],['fledermauspfeife',1,1,.08]];
LOOT.pyramide21=[['skarabaeus21',1,1,.5],['sandsturmflasche21',1,1,.45],['kronkorken',40,90,.9],['titan',2,5,.4],['wasser',1,2,.5],['kaktusfrucht',2,4,.4]];
LOOT.tempel21=[['sonnenscheibe21',1,1,.35],['echsenei21',1,1,.2],['kronkorken',60,140,1],['titan',4,10,.6],['serum11',1,2,.5],['kometenstaub',3,8,.5]];
// ---------- Gegner ----------
Object.assign(MOBS,{
 knochenwache:{n:'Knochenwache',hp:110,spd:62,dmg:22,w:16,h:42,xp:40,zombie:true,pete:true,drop:[['knochen',2],['kronkorken',4]],bestB21:'Verlies'},
 mumie:{n:'Klopapier-Mumie',hp:130,spd:44,dmg:24,w:16,h:42,xp:45,zombie:true,pete:true,drop:[['stoff',2],['kronkorken',5]],bestB21:'Pyramide'},
 echsenkrieger:{n:'Echsen-Ede',hp:220,spd:78,dmg:34,w:16,h:44,xp:90,pete:true,drop:[['kronkorken',10]],bestB21:'Tempel'},
 seelenfresser:{n:'Seelenfresser',hp:70,spd:80,dmg:20,w:26,h:24,xp:30,fly:true,pete:true,drop:[['fauleschuppe21',1]],bestB21:'Verderbnis'},
 kuerbiskopf:{n:'Kürbiskopf',hp:160,spd:66,dmg:28,w:16,h:44,xp:60,zombie:true,pete:true,drop:[['kuerbis21',1]],bestB21:'Kürbismond'},
 frostmann:{n:'Frostmann',hp:180,spd:58,dmg:30,w:18,h:40,xp:70,pete:true,drop:[['eiskristall',1]],bestB21:'Frostmond'},
});
// Tierarten mit Abbaustufe: Erze/Ziegel brauchen eine ausreichend starke Spitzhacke
const _mineTick21=mineTick; mineTick=function(tx,ty,dt){ const t=tget(tx,ty), d=TILES[t]; if(d&&d.pmin){ const it=heldDef(); const p=(it&&it.tool&&it.tool.pick)||0; if(p<d.pmin){ if(!V21.pmsg||G.clock-V21.pmsg>2.5){ V21.pmsg=G.clock; msg(d.n+': braucht eine stärkere Spitzhacke.','#ffb080'); } G.mineT=null; return false; } } return _mineTick21.apply(this,arguments); };
// Spinnweben bremsen
const _update21a=update; update=function(dt){ _update21a(dt); try{ tick21(dt); }catch(e){ if(!V21.e1){ V21.e1=1; console.error(e); } } };
// ---------- Weltgenerierung ----------
// Boden ohne Himmelsinseln: Inseln (feste Schicht mit großer Luftlücke darunter) überspringen
function groundY21(x){ const w=G.w; x=Math.max(0,Math.min(w.W-1,x|0)); let y=0;
  for(;;){ while(y<w.H&&!(TILES[tget(x,y)].s||tget(x,y)===5)) y++; if(y>=w.H||y>=36) return y; const t=tget(x,y); if(t>=125&&t<=129){ y++; continue; }
    let gap=0, end=-1; for(let yy=y;yy<y+14&&yy<w.H;yy++){ if(!TILES[tget(x,yy)].s){ if(++gap>=6){ end=yy; break; } } else gap=0; } if(end<0) return y; y=end; } }
function S21(){ const w=G.w; return {set:(x,y,t)=>{ if(x>=0&&y>=0&&x<w.W&&y<w.H) w.tiles[y*w.W+x]=t; }, bg:(x,y,b)=>{ if(x>=0&&y>=0&&x<w.W&&y<w.H) w.bg[y*w.W+x]=b; }}; }
function box21(x0,y0,x1,y1,wallT,bgW,th){ const S=S21(); th=th||2; for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){ const edge=x<x0+th||x>x1-th||y<y0+th||y>y1-th; S.set(x,y,edge?wallT:0); S.bg(x,y,bgW); } }
function chest21(t,x,y){ S21().set(x,y,t); }
function genDungeon21(){ const w=G.w, W=w.W; const left=w.spawn.x>W/2; const okD=x=>{ const b=biomeAt(x); return b!=='wueste'&&b!=='stadt'&&free21(x-70,x+70)&&x>150&&x<W-150; }; let ex=null; for(const dir of [left?-1:1,left?1:-1]){ for(let d=520;d<W;d+=8){ const x=Math.round(w.spawn.x+dir*d); if(x<150||x>W-150) break; if(okD(x)){ ex=x; break; } } if(ex!=null) break; } if(ex==null) ex=Math.round(Math.max(150,Math.min(W-150,w.spawn.x+(left?-520:520)))); const gy=groundY21(ex); const S=S21();
  // Eingangsturm
  box21(ex-6,gy-11,ex+6,gy,223,15,2); for(let y=gy-9;y<gy;y++) for(let x=ex-4;x<=ex+4;x++) S.set(x,y,0);
  for(let x=ex-7;x<=ex+7;x++){ S.set(x,gy-12,223); } for(let x=ex-7;x<=ex+7;x+=2) S.set(x,gy-13,223);
  S.set(ex-6,gy-1,19); S.set(ex-6,gy-2,19); S.set(ex-6,gy-3,19); S.set(ex+6,gy-1,19); S.set(ex+6,gy-2,19); S.set(ex+6,gy-3,19); S.set(ex-3,gy-6,21); S.set(ex+3,gy-6,21);
  // Schacht
  const sh0=gy+1, shD=46; for(let y=gy-1;y<=sh0+shD;y++){ for(let x=ex-4;x<=ex+4;x++){ const edge=x<=ex-3||x>=ex+3; S.set(x,y,edge?223:0); S.bg(x,y,15); } }
  for(let y=gy;y<sh0+shD;y+=6) for(let x=ex-2;x<=ex+2;x++) S.set(x,y,32);
  // Hallen
  const out={k:'verlies',n:'Verlies',x0:ex-60,x1:ex+60,y0:gy-13,y1:sh0+shD+8,ex,gy}; let side=1; const chests=[];
  for(let i=0;i<4;i++){ const hy=sh0+8+i*11; const L=44+i*4; const xa=side>0?ex+2:ex-2-L, xb=side>0?ex+2+L:ex-2;
    box21(Math.min(xa,xb)-1,hy-1,Math.max(xa,xb)+1,hy+8,223,15,2); for(let y=hy+1;y<=hy+6;y++) S.set(side>0?ex+3:ex-3,y,0);
    const x0=Math.min(xa,xb)+1, x1=Math.max(xa,xb)-1;
    for(let x=x0+6;x<x1-4;x+=9){ for(let k=0;k<3;k++) S.set(x+k,hy+6,27); }      // Stacheln am Boden
    for(let x=x0+3;x<x1;x+=12){ S.set(x,hy+1,229); S.set(x+1,hy+1,229); }          // Spinnweben an der Decke
    for(let x=x0+5;x<x1;x+=10){ for(let k=0;k<4;k++) S.set(x+k,hy+3,32); }         // Plattformen
    for(let x=x0+8;x<x1;x+=16) S.set(x,hy+2,21);
    const cx=side>0?x1-1:x0+1; chest21(226,cx,hy+6); chests.push([cx,hy+6]); const cx2=Math.round((x0+x1)/2); S.set(cx2,hy+6,0); chest21(226,cx2,hy+6);
    V21.pend.push(['knochenwache',Math.round(x0+(x1-x0)*0.3),hy+5],['knochenwache',Math.round(x0+(x1-x0)*0.75),hy+5]);
    side=-side; }
  for(let x=ex-8;x<=ex+8;x++) updSky(x); return out; }
function genPyramid21(){ const w=G.w; let cx=null, HH=22; for(const hw of [30,25,21,18,15]){ cx=nearB21(['wueste'],90,hw); if(cx!=null){ HH=Math.min(22,hw-3); break; } } if(cx==null) return null; const gy=groundY21(cx); if(gy<HH+4) return null; const S=S21();
  for(let k=0;k<HH;k++){ const y=gy-1-k, hw=HH-k; for(let x=cx-hw;x<=cx+hw;x++){ S.set(x,y,224); S.bg(x,y,16); } }
  for(let y=gy;y<gy+6;y++) for(let x=cx-HH-2;x<=cx+HH+2;x++){ if(tget(x,y)===0) S.set(x,y,4); }
  // Gang: Eingang rechts oben, schräg nach unten in die Grabkammer
  let x=cx+Math.round(HH*0.55), y=gy-Math.round(HH*0.45); for(let i=0;i<Math.round(HH*1.2);i++){ for(let k=0;k<3;k++){ S.set(x,y+k,0); S.bg(x,y+k,16); } if(i%2) y++; x--; }
  const kx0=x-2, ky0=Math.max(gy+4,y+3); box21(kx0-2,ky0-2,kx0+18,ky0+7,224,16,2); for(let yy=y;yy<=ky0+1;yy++) for(let xx=x-1;xx<=x+1;xx++){ S.set(xx,yy,0); S.bg(xx,yy,16); }
  for(let i=0;i<3;i++) for(let k=0;k<2;k++) S.set(x+k,y+2+i*3,32);
  chest21(227,kx0+8,ky0+5); chest21(29,kx0+3,ky0+5); chest21(29,kx0+13,ky0+5); S.set(kx0+1,ky0+2,21); S.set(kx0+15,ky0+2,21);
  V21.pend.push(['mumie',kx0+4,ky0+4],['mumie',kx0+12,ky0+4],['mumie',cx+4,gy-6]);
  for(let xx=cx-HH-2;xx<=cx+HH+2;xx++) updSky(xx); return {k:'pyramide',n:'Pyramide',x0:cx-HH,x1:cx+HH,y0:gy-HH,y1:ky0+7,cx,gy}; }
function genTemple21(){ const w=G.w; let cx=nearB21(['wald','kiefer'],180,38); if(cx==null) cx=nearB21(['wald','kiefer','schnee','oedland','verbrannt'],180,38); if(cx==null) return null; const gy=groundY21(cx);
  const y0=Math.min(gy+52,w.H-90), x0=cx-34, x1=cx+34, y1=y0+26; const S=S21(); box21(x0,y0,x1,y1,225,17,3);
  // drei Etagen mit Böden und versetzten Durchgängen
  for(const [fy,gap] of [[y0+9,x1-10],[y0+17,x0+6]]){ for(let x=x0+3;x<=x1-3;x++) S.set(x,fy,225); for(let x=gap;x<gap+4;x++) S.set(x,fy,32); }
  for(const px of [x0+18,x0+36,x0+52]){ for(let y=y0+3;y<y0+6;y++) S.set(px,y,225); for(let y=y0+12;y<y0+15;y++) S.set(px-8,y,225); }
  // Eingangsschacht (vom Schlüssel versperrt: Tür unten)
  for(let y=gy-1;y<y0+3;y++){ for(let x=cx-1;x<=cx+1;x++){ S.set(x,y,0); S.bg(x,y,y<gy+3?0:17); } S.set(cx-2,y,y>gy+2?225:tget(cx-2,y)); S.set(cx+2,y,y>gy+2?225:tget(cx+2,y)); }
  for(let y=gy;y<y0+3;y+=5) for(let x=cx-1;x<=cx+1;x++) S.set(x,y,32);
  S.set(cx-1,y0+2,32); S.set(cx,y0+2,32); S.set(cx+1,y0+2,32);
  // Fallen: Druckplatten im Boden, Pfeilfallen in der Wand, mit roter Leitung verbunden
  const sig=sigArr20(); const f=sfeat20();
  const trap=(px,py,tx,ty,dir)=>{ S.set(px,py,105); S.set(tx,ty,199); f.sig20d[tx+','+ty]=dir; const a=Math.min(px,tx), b=Math.max(px,tx); for(let x=a;x<=b;x++) sig[py*w.W+x]|=1; const ya=Math.min(py,ty), yb=Math.max(py,ty); for(let y=ya;y<=yb;y++) sig[y*w.W+tx]|=1; };
  const fl1=y0+8, fl2=y0+16, fl3=y1-4;
  trap(x0+14,fl1,x0+3,fl1-1,1); trap(x1-20,fl1,x1-3,fl1-1,-1); trap(x0+26,fl2,x1-3,fl2-1,-1); trap(x1-26,fl3,x0+3,fl3-1,1); trap(cx,fl3,x1-3,fl3-2,-1);
  SIG20.dirty=true;
  for(const [tx,ty] of [[x0+6,fl1],[x1-6,fl2],[cx+10,fl3],[x0+8,fl3]]) chest21(tx===x0+8?29:228,tx,ty);
  for(let x=x0+8;x<x1-4;x+=14){ S.set(x,y0+4,21); S.set(x+5,y0+12,21); S.set(x+2,y0+20,21); }
  V21.pend.push(['echsenkrieger',cx-14,fl1],['echsenkrieger',cx+16,fl2],['echsenkrieger',cx-20,fl3],['echsenkrieger',cx+6,fl3]);
  return {k:'tempel',n:'Dschungeltempel',x0,x1,y0,y1,cx,gy}; }
function genCorruption21(){ const w=G.w; let cc=null, hw=50; for(const [L,h] of [[['oedland','verbrannt'],50],[['oedland','verbrannt'],36],[['oedland','verbrannt'],28],[['kiefer','wald','schnee','oedland','verbrannt'],28]]){ cc=nearB21(L,250,h); if(cc!=null){ hw=h; break; } } if(cc==null) return null; const x0=cc-hw, x1=cc+hw; const S=S21(); const sky=w.sky;
  const isOre=t=>{ const d=TILES[t]; return !d||/erz|Erz|kohle|Kohle|Kristall/.test(d.n||''); };
  for(let x=x0;x<=x1;x++){ const s=groundY21(x); const edge=Math.min(x-x0,x1-x)<6; for(let y=s;y<s+40&&y<w.H-50;y++){ const t=tget(x,y); if(!t||!NATURAL.has(t)||isOre(t)||!TILES[t].s) continue; if(edge&&Math.random()<0.5) continue;
    if(t===4) S.set(x,y,232); else if(y===s) S.set(x,y,230); else if(y-s<4) S.set(x,y,1); else S.set(x,y,231); } }
  // Schluchten (senkrechte Spalten bis tief nach unten)
  for(let c=0;c<3;c++){ const cx=Math.round(x0+(x1-x0)*(0.2+c*0.3)); const s=groundY21(cx); let xx=cx; for(let y=s-1;y<s+38;y++){ xx+=((y*7+c)%5===0)?((y%2)?1:-1):0; const wd=2+((y+c)%3===0?1:0); for(let k=-wd;k<=wd;k++){ S.set(xx+k,y,0); } S.set(xx-wd-1,y,231); S.set(xx+wd+1,y,231); S.bg(xx,y,18); } }
  for(let x=x0-4;x<=x1+4;x++) updSky(x); w.feat.corr21={x0,x1}; return {k:'verderbnis',n:'Verderbnis',x0,x1,y0:groundY21(x0)-4,y1:groundY21(x0)+40}; }
function resv21(){ const f=G.w.feat, R=[]; const add=o=>{ if(!o) return; if(o.x0!=null) R.push([o.x0-4,o.x1+4]); else if(o.x!=null&&o.y<200) R.push([o.x-30,o.x+30]); };
  for(const k of ['camps','houses','towers','lakes','suburbs','str11','oceans','shroom','veh']) (f[k]||[]).forEach?(f[k]||[]).forEach(add):add(f[k]);
  for(const k of ['cann','city','lake','wreck','stash']) add(f[k]); return R; }
function built21(a,b){ const w=G.w; if(!V21.place){ V21.place=new Set(); for(const k in ITEMS){ const t=ITEMS[k].tile; if(t&&!NATURAL.has(t)) V21.place.add(t); } }
  for(let x=Math.max(0,a);x<Math.min(w.W,b);x++){ const s=w.sky[x]||80; for(let y=Math.max(0,s-25);y<Math.min(w.H,s+70);y++) if(V21.place.has(w.tiles[y*w.W+x])) return true; } return false; }
function free21(a,b){ if((V21.res||[]).some(r=>b>r[0]&&a<r[1])) return false; if(V21.mig&&built21(a,b)) return false; return true; }
function nearB21(names,minD,hw){ const w=G.w, sx=w.spawn.x; const L=w.feat.biomes.filter(b=>names.includes(b.b)&&b.x1-b.x0>=2*hw+10).map(b=>({b,d:Math.abs((b.x0+b.x1)/2-sx)})).filter(o=>o.d>=minD).sort((p,q)=>p.d-q.d);
  for(const {b} of L){ const c=Math.round((b.x0+b.x1)/2); for(let o=0;o<(b.x1-b.x0)/2;o+=4){ for(const cx of [c+o,c-o]){ if(cx-hw<b.x0||cx+hw>b.x1) continue; if(free21(cx-hw,cx+hw)) return cx; } } } return null; }
function gen21(){ const w=G.w; if(!w||!w.feat||w.feat.str21) return; if(typeof isSky20==='function'&&isSky20()) { w.feat.str21=[]; return; } V21.pend=[]; w.feat.str21=[]; V21.res=[[w.spawn.x-90,w.spawn.x+90]].concat(resv21());
  for(const fn of [genCorruption21,genDungeon21,genPyramid21,genTemple21]){ try{ const s=fn(); if(s){ w.feat.str21.push(s); V21.res.push([s.x0-10,s.x1+10]); } }catch(e){ console.warn('gen21',fn.name,e); } }
  const clr=o=>{ const tx=o.x/T; return !w.feat.str21.some(s=>s.k!=='tempel'?(tx>=s.x0-3&&tx<=s.x1+3):(Math.abs(tx-s.cx)<5)); };
  if(Array.isArray(w.feat.deco)) w.feat.deco=w.feat.deco.filter(clr); if(Array.isArray(w.feat.poles)) w.feat.poles=w.feat.poles.filter(clr);
  for(const [t,x,y] of V21.pend){ const e=makeMob(t,x,y); e.sleep=true; e.home21=1; G.ents.push(e); } V21.pend=[];
  try{ if(typeof clearChunks20==='function') clearChunks20(); if(typeof lightReset==='function') lightReset(); }catch(e){} }
const _newGame21=newGame; newGame=function(){ const r=_newGame21.apply(this,arguments); try{ gen21(); }catch(e){ console.warn(e); } return r; };
const _loadGame21=loadGame; loadGame=function(){ const r=_loadGame21.apply(this,arguments); try{ if(r&&G.w&&!G.w.feat.str21){ V21.mig=1; gen21(); V21.mig=0; } }catch(e){ V21.mig=0; console.warn(e); } return r; };
// Karte: Bauwerke markieren
const _renderMap21=UI.renderMap; UI.renderMap=function(){ _renderMap21.call(UI); try{ const c=$('mapc'); if(!c||!G.w.feat.str21) return; const g=c.getContext('2d'); const sx=c.width/G.w.W, sy=c.height/G.w.H;
  for(const s of G.w.feat.str21){ const x=(s.x0+s.x1)/2*sx, y=s.y0*sy; g.fillStyle={verlies:'#8aa0ff',pyramide:'#ffd060',tempel:'#ff9a40',verderbnis:'#c070ff'}[s.k]||'#fff'; g.beginPath(); g.arc(x,y,4,0,7); g.fill(); g.strokeStyle='#000'; g.stroke(); g.font='bold 9px sans-serif'; g.fillStyle='#fff'; g.strokeText(s.n,x+6,y+3); g.fillText(s.n,x+6,y+3); } }catch(e){} };
// ---------- Laufzeit: Spawns in Bauwerken, Verderbnis-Ausbreitung, Spinnweben, Hardmode ----------
function zoneAt21(x,y){ const b=bget(x,y); return b===15?'verlies':b===16?'pyramide':b===17?'tempel':b===18?'verderbnis':null; }
function inCorr21(tx){ const c=G.w.feat.corr21; return c&&tx>=c.x0-6&&tx<=c.x1+6; }
function spawnNear21(t,zone,cap){ const P=G.player; if(G.ents.filter(e=>!e.dead&&e.t===t).length>=cap) return; const px=Math.floor(P.x/T), py=Math.floor(P.y/T);
  for(let i=0;i<30;i++){ const x=px+(Math.random()<0.5?-1:1)*(14+Math.random()*16|0), y=py+(Math.random()*16-8|0); if(tget(x,y)!==0||tget(x,y-1)!==0) continue; if(zone&&zoneAt21(x,y)!==zone) continue; if(!MOBS[t].fly&&!(TILES[tget(x,y+1)]||{}).s) continue; const e=makeMob(t,x,y); G.ents.push(e); return e; } }
function tick21(dt){ const P=G.player; if(!P||G.state!=='play'||!G.w||!G.w.feat.str21) return; const w=G.w; const px=Math.floor((P.x+P.w/2)/T), py=Math.floor((P.y+P.h/2)/T);
  // Spinnweben
  const tw=tget(px,py); if(TILES[tw]&&TILES[tw].web21){ P.vx*=Math.pow(0.02,dt); if(P.vy>0) P.vy*=Math.pow(0.02,dt); }
  V21.sp=(V21.sp||0)-dt; if(V21.sp<=0){ V21.sp=2.2+Math.random()*2; const z=zoneAt21(px,py);
    if(z==='verlies') spawnNear21('knochenwache','verlies',6);
    else if(z==='pyramide') spawnNear21('mumie','pyramide',4);
    else if(z==='tempel') spawnNear21('echsenkrieger','tempel',5);
    else if(inCorr21(px)&&py<w.sky[px]+50) spawnNear21('seelenfresser',null,G.flags.hard21?6:3);
    else if(G.flags.hard21&&isNight()&&py<w.sky[px]+12&&Math.random()<0.35){ const t=['knochenwache','seelenfresser','echsenkrieger','mumie'][Math.random()*4|0]; const e=spawnNear21(t,null,3); if(e) e.hardSp21=1; } }
  // Verderbnis breitet sich aus (nahe am Spieler; im Hardmode schneller)
  V21.cs=(V21.cs||0)-dt; if(V21.cs<=0){ V21.cs=G.flags.hard21?0.25:1.2; for(let i=0;i<40;i++){ const x=px+(Math.random()*240-120|0), y=py+(Math.random()*120-60|0); const t=tget(x,y); if(!TILES[t]||!TILES[t].corrupt21) continue;
      const nx=x+(Math.random()*3-1|0), ny=y+(Math.random()*3-1|0); const n=tget(nx,ny); const to=n===2?230:n===3?231:n===4?232:0; if(to&&!zoneAt21(nx,ny)) tset(nx,ny,to); } }
  // Bewacher im Verlies: wer ohne Hardmode tief hineingeht, bekommt Ärger (Hinweis)
  if(!V21.zmsg) V21.zmsg={}; const z=zoneAt21(px,py); if(z&&!V21.zmsg[z]){ V21.zmsg[z]=1; const s=w.feat.str21.find(s=>s.k===z); if(s&&typeof banner20==='function') banner20(s.n,{verlies:'Knochen klappern in der Dunkelheit …',pyramide:'Sand rieselt. Etwas regt sich in den Binden.',tempel:'Uralte Fallen. Pass auf, wohin du trittst.',verderbnis:'Die Erde fault. Seelenfresser kreisen.'}[z],'#d8c8ff'); } }
// Läuterungspulver
const _useHeld21=useHeld; useHeld=function(dt,wx,wy,fresh){ const id=heldItem(); if(id==='laeuterpulver21'){ if(!fresh) return; const P=G.player; const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h/2)/T); let n=0;
    for(let y=cy-6;y<=cy+6;y++)for(let x=cx-6;x<=cx+6;x++){ const t=tget(x,y); const to=t===230?2:t===231?3:t===232?4:0; if(to){ tset(x,y,to); n++; } }
    removeItem(id,1); partBurst(P.x+P.w/2,P.y+10,'#9ff0ff',26,160); sfx('rainbow'); msg(n?'Gereinigt ('+n+' Felder).':'Hier ist nichts verderbt.','#9ff0ff'); return; }
  return _useHeld21.apply(this,arguments); };
// Hardmode: nach dem ersten Sieg über den Fleischberg
function startHard21(){ if(G.flags.hard21) return; G.flags.hard21=1; const w=G.w; const S=S21(); let placed={233:0,234:0,235:0};
  for(const [t,n,dMin] of [[233,70,30],[234,55,55],[235,40,85]]){ for(let i=0;i<n*4&&placed[t]<n;i++){ const x=40+Math.random()*(w.W-80)|0; const s=w.sky[x]||84; const y=s+dMin+Math.random()*Math.max(10,w.H-s-dMin-60)|0; if(tget(x,y)!==3) continue; placed[t]++; let xx=x, yy=y; for(let k=0;k<6+Math.random()*6;k++){ if(tget(xx,yy)===3||tget(xx,yy)===1) S.set(xx,yy,t); xx+=Math.random()*3-1|0; yy+=Math.random()*3-1|0; } } }
  try{ clearChunks20(); }catch(e){} if(typeof banner20==='function') banner20('Die Welt verändert sich!','Neue Erze funkeln im Gestein · die Verderbnis wächst · die Nacht wird härter','#ff70d0'); G.cam.shake=Math.max(G.cam.shake||0,8); sfx('roar');
  msg('Hardmode: Kobalt-, Mithril- und Adamanterz sind entstanden. Du brauchst mindestens die Glutspitzhacke.','#ff9ad8'); }
const _killMob21=killMob; killMob=function(e,src){ const was=e.dead; const r=_killMob21.apply(this,arguments); try{ if(!was&&e.dead&&e.t==='fleischberg'&&!G.flags.hard21&&!(typeof isSky20==='function'&&isSky20())) setTimeout(startHard21,2600); }catch(err){} return r; };
const _makeMob21=makeMob; makeMob=function(t,tx,ty,o){ const e=_makeMob21.apply(this,arguments); try{ const d=MOBS[t]; if(G.flags&&G.flags.hard21&&e&&!d.boss&&!d.animal&&!d.farm10&&!d.npc&&!d.pet){ e.hp=e.maxhp=Math.round(e.maxhp*1.7); e.hard21=1; } }catch(err){} return e; };
const _hurtPlayer21=hurtPlayer; hurtPlayer=function(dmg,src){ if(src&&src.hard21) dmg=Math.round(dmg*1.35); return _hurtPlayer21.call(this,dmg,src); };
// Verderbnis-Himmel: violette Tönung nur im Hintergrund (hinter der Spielebene), weich überblendet
V21.cw=0; const _drawBg21a=drawBackground; drawBackground=function(){ _drawBg21a.apply(this,arguments); try{ const c=G.w&&G.w.feat&&G.w.feat.corr21; if(!c||G.state!=='play') return; const px=G.player.x/T; const d=px<c.x0?c.x0-px:px>c.x1?px-c.x1:0; const want=Math.max(0,1-d/40); V21.cw+=(want-V21.cw)*0.05; if(V21.cw<0.01) return;
  ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalCompositeOperation='multiply'; ctx.fillStyle=`rgba(150,100,180,${(0.55*V21.cw).toFixed(3)})`; ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height); ctx.globalCompositeOperation='source-over'; ctx.fillStyle=`rgba(90,30,120,${(0.12*V21.cw).toFixed(3)})`; ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height); ctx.restore(); }catch(e){} };
