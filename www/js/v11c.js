// Lifetime 1.1 – Teil C: Zufalls-Strukturen (wie Minecraft): Biotech-Anlage HELIX-7 (unterirdisch), Pub „Zur Letzten Runde“ mit Krawatten-Kurt,
// Grundschule Nebelbach (Nebel, Asche, Sirene), Tankstelle Kowalski – je mit Beute, Gegnern, eigener Optik und Mini-Ereignis
'use strict';
const ST11={};
// ---------- Hintergrundwände ----------
Object.assign(WALLS,{11:{n:'Pub-Tapete',c:'#5a1e22'},12:{n:'Laborfliesen',c:'#c8d4d8'},13:{n:'Schulflur',c:'#7a9a88'},14:{n:'Werkstattblech',c:'#6a6a62'}});
function wallTex11(k){ const c=mkCanvas(T,T), g=c.getContext('2d'); const r=rngSeed(k*77+3);
  if(k==11){ g.fillStyle='#5a1e22'; g.fillRect(0,0,T,T); for(let y=1;y<10;y+=4) for(let x=(y%8?2:0);x<T;x+=5){ g.fillStyle='#7a3238'; g.fillRect(x,y,2,2); g.fillStyle='#4a161a'; g.fillRect(x+1,y+2,1,1); } g.fillStyle='#3a2210'; g.fillRect(0,10,T,6); g.fillStyle='#5a3a1e'; g.fillRect(0,10,T,1); g.fillRect(7,11,1,5); g.fillStyle='#2a1808'; g.fillRect(0,15,T,1); }
  if(k==12){ g.fillStyle='#c8d4d8'; g.fillRect(0,0,T,T); g.fillStyle='#a8b4b8'; g.fillRect(0,0,T,1); g.fillRect(0,8,T,1); g.fillRect(0,0,1,T); g.fillRect(8,0,1,T); for(let i=0;i<6;i++){ g.fillStyle=r()<0.5?'#b8c4c8':'#d8e4e8'; g.fillRect(r()*T|0,r()*T|0,2,1); } if(r()<0.3){ g.fillStyle='rgba(90,60,40,.35)'; g.fillRect(r()*12|0,r()*12|0,3,2); } }
  if(k==13){ g.fillStyle='#7a9a88'; g.fillRect(0,0,T,T); g.fillStyle='#4a6a5a'; g.fillRect(0,11,T,5); g.fillStyle='#3a5a4a'; g.fillRect(0,11,T,1); for(let i=0;i<8;i++){ g.fillStyle=r()<0.5?'#6a8a78':'#8aaa98'; g.fillRect(r()*T|0,r()*10|0,1+(r()*2|0),1); } if(r()<0.5){ g.fillStyle='rgba(40,30,20,.3)'; g.fillRect(r()*T|0,0,1,6+(r()*6|0)); } }
  if(k==14){ g.fillStyle='#6a6a62'; g.fillRect(0,0,T,T); for(let x=0;x<T;x+=4){ g.fillStyle='#5a5a52'; g.fillRect(x,0,1,T); g.fillStyle='#7a7a72'; g.fillRect(x+1,0,1,T); } if(r()<0.4){ g.fillStyle='rgba(120,60,20,.4)'; g.fillRect(r()*12|0,r()*12|0,3,3); } }
  return c; }
const _buildTileTex11=buildTileTex; buildTileTex=function(){ _buildTileTex11(); for(const k of [11,12,13,14]) GFX.walls[k]=wallTex11(k); };
// ---------- Kacheln & Möbel ----------
defT(175,{n:'Tresen',s:false,h:2,tool:'axe',drop:['bretter',4],c:'#5a3418',plat:false});
defT(176,{n:'Barhocker',s:false,h:1,tool:'axe',drop:['bretter',1],c:'#6e4220'});
defT(177,{n:'Musikbox',s:false,h:2,tool:'pick',drop:['radio10',1],c:'#a03a3a',light:0.5,lcol:'warm'});
defT(178,{n:'Dartscheibe',s:false,h:0.5,tool:'hand',drop:null,c:'#2a2a2a'});
defT(179,{n:'Pub-Kasse',s:false,h:2,tool:'hand',drop:null,loot:'pub',c:'#8a6a3a'});
defT(180,{n:'Pub-Schild',s:false,h:1,tool:'axe',drop:['bretter',2],c:'#2a4a2a'});
defT(181,{n:'Kryo-Tank',s:false,h:6,tool:'pick',drop:['glas',3],c:'#4ac8a0',light:0.7,lcol:'blue'});
defT(182,{n:'Laborschrank',s:false,h:2,tool:'hand',drop:null,loot:'labor',c:'#b8c4c8'});
defT(183,{n:'Terminal',s:false,h:3,tool:'pick',drop:['elektronik',2],c:'#2a3a3a',light:0.35,lcol:'blue'});
defT(184,{n:'Neonröhre',s:false,h:0.5,tool:'hand',drop:['glas',1],c:'#e8f8ff',light:1.0,lcol:'blue'});
defT(185,{n:'Rundtor 7',s:false,h:30,tool:'pick',drop:['stahl',3],c:'#7a7a6a'});
defT(186,{n:'Schultafel',s:false,h:1,tool:'axe',drop:['bretter',2],c:'#2a4a3a'});
defT(187,{n:'Schulbank',s:false,h:1,tool:'axe',drop:['bretter',2],c:'#8a6a3a'});
defT(188,{n:'Spind',s:false,h:2,tool:'hand',drop:null,loot:'schule',c:'#5a7a8a'});
defT(189,{n:'Zapfsäule',s:false,h:3,tool:'pick',drop:['schrott',3],c:'#c83a2a'});
defT(190,{n:'Tankstellenkasse',s:false,h:2,tool:'hand',drop:null,loot:'tanke',c:'#5a5a62'});
const FA11={
 tresen(){ const [c,g]=cv9(64,32); R9(g,W9.d,0,8,64,24); R9(g,W9.m,1,10,62,21); for(let x=4;x<62;x+=10){ R9(g,W9.l,x,13,7,14); R9(g,W9.d,x+7,13,1,14); } R9(g,W9.h,0,6,64,4); R9(g,W9.x,0,6,64,1); R9(g,W9.d,0,30,64,2);
  for(const x of [12,20]){ R9(g,'#c8c8d0',x,0,2,7); R9(g,'#e8e8f0',x,0,1,7); R9(g,'#c8a040',x-1,0,4,2); } R9(g,'#d8a020',40,1,4,5); R9(g,'#fff4d0',40,1,4,1); R9(g,'#3a6a2a',50,0,3,6); R9(g,'#5a9a4a',50,0,1,6); return outline9(c,'#140a04'); },
 hocker(){ const [c,g]=cv9(16,16); R9(g,'#8a2a2a',3,2,10,3); R9(g,'#b04040',3,2,10,1); R9(g,S9.m,7,5,2,10); R9(g,S9.m,4,14,8,2); R9(g,S9.h,4,14,8,1); R9(g,S9.l,5,10,6,1); return outline9(c,'#140a04'); },
 musikbox(){ const [c,g]=cv9(16,32); R9(g,'#7a1a1a',1,4,14,28); R9(g,'#c83a3a',1,4,14,2); g.fillStyle='#e05050'; g.beginPath(); g.arc(8,7,7,Math.PI,0); g.fill(); R9(g,'#ffd060',3,7,10,7); for(let x=4;x<12;x+=2) R9(g,'#ff8a20',x,8,1,5); R9(g,'#2a1a1a',3,16,10,8); for(let y=17;y<24;y+=2) R9(g,'#5a3a3a',3,y,10,1); R9(g,'#c8c8d0',2,26,12,2); R9(g,'#7ac0ff',4,15,8,1); return outline9(c,'#140608'); },
 dart(){ const [c,g]=cv9(16,16); g.fillStyle='#1a1a1a'; g.beginPath(); g.arc(8,8,7,0,7); g.fill(); g.fillStyle='#e8d8b0'; g.beginPath(); g.arc(8,8,5.5,0,7); g.fill(); g.fillStyle='#c82a2a'; g.beginPath(); g.arc(8,8,3.5,0,7); g.fill(); g.fillStyle='#2a8a3a'; g.beginPath(); g.arc(8,8,2,0,7); g.fill(); R9(g,'#c82a2a',8,8,1,1); R9(g,'#ffd040',10,5,3,1); return c; },
 kasse(){ const [c,g]=cv9(16,16); R9(g,'#5a3a1a',0,9,16,7); R9(g,'#7a5a2a',0,9,16,1); R9(g,'#3a3a42',3,2,10,8); R9(g,'#5a5a62',3,2,10,1); R9(g,'#7af07a',5,3,6,2); for(let x=4;x<12;x+=2) R9(g,'#c8c8d0',x,6,1,1); R9(g,'#c8a040',6,11,4,2); return outline9(c,'#101014'); },
 pubschild(){ const [c,g]=cv9(32,16); R9(g,'#2a1a0a',2,0,1,3); R9(g,'#2a1a0a',29,0,1,3); R9(g,'#1e3e22',0,3,32,13); R9(g,'#c8a040',0,3,32,1); R9(g,'#c8a040',0,15,32,1); R9(g,'#c8a040',0,3,1,13); R9(g,'#c8a040',31,3,1,13);
  R9(g,'#e8a020',12,6,7,8); R9(g,'#fff4d0',12,6,7,2); R9(g,'#e8a020',19,8,3,1); R9(g,'#e8a020',21,8,1,4); R9(g,'#e8a020',19,11,3,1); for(const x of [4,6,8]) R9(g,'#e8d8a0',x,8,1,5); for(const x of [24,26,28]) R9(g,'#e8d8a0',x,8,1,5); return c; },
 tank(lit){ const [c,g]=cv9(32,48); R9(g,S9.d,2,0,28,6); R9(g,S9.m,2,0,28,2); R9(g,S9.d,2,42,28,6); R9(g,S9.m,2,42,28,2); R9(g,'#1a4a40',4,6,24,36); R9(g,'#3ac8a0',5,8,22,34); for(let y=10;y<40;y+=6) R9(g,'#7af0d0',8+(y%12),y,2,2);
  R9(g,'#2a6a5a',12,14,8,8); R9(g,'#2a6a5a',13,22,6,12); R9(g,'#2a6a5a',10,22,2,9); R9(g,'#2a6a5a',20,22,2,9); R9(g,'#2a6a5a',13,34,2,7); R9(g,'#2a6a5a',17,34,2,7); R9(g,'#bff',6,8,2,32); R9(g,'#dff',24,8,1,30); R9(g,'#ff3030',26,44,2,2); return outline9(c,'#0a1010'); },
 laborschrank(){ const [c,g]=cv9(16,32); R9(g,'#a8b4b8',1,1,14,31); R9(g,'#d8e4e8',1,1,14,2); R9(g,'#88949a',8,3,1,28); R9(g,'#bfe8ff',2,4,5,12); R9(g,'#bfe8ff',9,4,5,12); R9(g,'#5ab0ff',3,10,1,5); R9(g,'#ff5a5a',5,12,1,3); R9(g,'#7af07a',10,11,1,4); R9(g,'#ffd040',12,9,1,6); R9(g,'#88949a',2,18,12,1); R9(g,'#555',6,22,1,3); R9(g,'#555',9,22,1,3); R9(g,'#ffd040',3,26,4,3); R9(g,'#1a1a1a',4,27,2,1); return outline9(c,'#101418'); },
 terminal(){ const [c,g]=cv9(32,32); R9(g,S9.d,2,18,28,14); R9(g,S9.m,2,18,28,2); R9(g,'#2a2a32',4,0,24,18); R9(g,'#3a3a42',4,0,24,2); R9(g,'#0a1a10',6,3,20,12); for(let y=4;y<14;y+=2) R9(g,'#3ae07a',7,y,4+((y*7)%13),1); R9(g,'#c8ffd8',7,12,2,1);
  for(let x=5;x<27;x+=3) R9(g,'#5a5a62',x,22,2,2); R9(g,'#ff3030',26,20,2,1); R9(g,'#ffd040',23,20,2,1); return outline9(c,'#0a0a10'); },
 neon(){ const [c,g]=cv9(16,16); R9(g,'#5a5a62',1,0,14,3); R9(g,'#8a8a94',1,0,14,1); R9(g,'#e8f8ff',2,3,12,2); R9(g,'#ffffff',3,3,10,1); R9(g,'#3a3a42',2,0,1,1); R9(g,'#3a3a42',13,0,1,1); return c; },
 rundtor(){ const [c,g]=cv9(48,48); g.fillStyle='#3a3a32'; g.beginPath(); g.arc(24,24,23,0,7); g.fill(); g.fillStyle='#8a8a72'; g.beginPath(); g.arc(24,24,20,0,7); g.fill(); g.fillStyle='#a8a890'; g.beginPath(); g.arc(24,24,17,0,7); g.fill();
  for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; g.fillStyle='#5a5a4a'; g.fillRect(Math.round(24+Math.cos(a)*20)-2,Math.round(24+Math.sin(a)*20)-2,4,4); } g.fillStyle='#ffd040'; g.font='bold 15px monospace'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('7',24,25); g.strokeStyle='#ffd040'; g.lineWidth=2; g.beginPath(); g.arc(24,24,11,0,7); g.stroke(); return c; },
 tafel(){ const [c,g]=cv9(48,32); R9(g,W9.m,0,0,48,30); R9(g,'#2a4a3a',2,2,44,24); R9(g,'#3a5a4a',2,2,44,1); g.fillStyle='#e8e8d8'; for(const [x,y,w] of [[5,5,14],[5,8,20],[5,11,9],[24,5,16],[26,9,12],[6,16,8],[16,16,4]]) g.fillRect(x,y,w,1);
  g.strokeStyle='#e8e8d8'; g.lineWidth=1; g.beginPath(); g.arc(36,17,4,0,7); g.stroke(); R9(g,'#c83a3a',30,20,10,1); R9(g,W9.l,4,26,40,3); R9(g,'#fff',10,26,3,1); R9(g,'#ffd040',16,26,2,1); return outline9(c,'#140a04'); },
 schulbank(){ const [c,g]=cv9(32,16); R9(g,W9.l,0,3,32,3); R9(g,W9.h,0,3,32,1); R9(g,S9.m,2,6,2,10); R9(g,S9.m,28,6,2,10); R9(g,S9.d,2,10,28,1); R9(g,'#e8e8d8',6,1,6,2); R9(g,'#3a7ac8',20,2,5,1); return outline9(c,'#140a04'); },
 spind(){ const [c,g]=cv9(16,32); R9(g,'#4a6a7a',1,0,14,32); R9(g,'#6a8a9a',1,0,14,2); R9(g,'#3a5a6a',8,2,1,30); for(const x of [3,10]) for(let y=4;y<10;y+=2) R9(g,'#2a3a4a',x,y,4,1); R9(g,'#c8c8d0',6,16,1,3); R9(g,'#c8c8d0',10,16,1,3); R9(g,'#8a3a2a',2,24,5,4); R9(g,'#c8a040',11,26,2,2); return outline9(c,'#0a1018'); },
 zapf(){ const [c,g]=cv9(16,32); R9(g,'#c83a2a',2,4,12,26); R9(g,'#e85a4a',2,4,12,2); R9(g,'#e8e8e8',3,0,10,5); R9(g,'#c83a2a',3,1,10,1); R9(g,'#1a2a1a',4,8,8,5); R9(g,'#7af07a',5,9,6,1); R9(g,'#7af07a',5,11,4,1); R9(g,'#2a2a2a',13,12,2,12); R9(g,'#3a3a3a',14,22,2,3); R9(g,'#5a5a62',1,30,14,2); return outline9(c,'#140606'); },
};
furn9(175,4,2,()=>FA11.tresen()); furn9(176,1,1,()=>FA11.hocker(),{seat:true}); furn9(177,1,2,()=>FA11.musikbox()); furn9(180,2,1,()=>FA11.pubschild(),{hang:true});
furn9(181,2,3,()=>FA11.tank()); furn9(182,1,2,()=>FA11.laborschrank()); furn9(183,2,2,()=>FA11.terminal()); furn9(185,3,3,()=>FA11.rundtor(),{hang:true});
furn9(186,3,2,()=>FA11.tafel(),{hang:true}); furn9(187,2,1,()=>FA11.schulbank()); furn9(188,1,2,()=>FA11.spind()); furn9(189,1,2,()=>FA11.zapf());
SINGLE9[178]=()=>FA11.dart(); SINGLE9[179]=()=>FA11.kasse(); SINGLE9[184]=()=>FA11.neon(); SINGLE9[190]=()=>FA11.kasse();
for(const id of [175,176,177,181,182,183,187,188,189,179,190]) NEEDS_FLOOR.add(id);
// ---------- Beute ----------
LOOT.pub=[['kronkorken',8,25,.9],['cola',1,3,.6],['chips',1,2,.5],['kekse',1,2,.4],['flasche',1,3,.5],['kricketschlaeger11',1,1,.2],['heft_feilsch111',1,1,.25],['heft_koch111',1,1,.25],['beutel11',1,1,.15]];
LOOT.labor=[['medkit',1,2,.6],['verband',2,4,.7],['chemie',1,1,.1],['elektronik',1,3,.6],['kabel',1,3,.5],['glas',2,4,.4],['heft_pflaster11'+1,1,1,.3],['heft_volt111',1,1,.3],['heft_volt112',1,1,.2],['militaerrucksack11',1,1,.06],['laborkittel11',1,1,.25],['serum11',1,2,.35]];
LOOT.schule=[['kekse',1,3,.5],['cola',1,2,.4],['verband',1,2,.3],['kronkorken',3,10,.6],['beutel11',1,1,.12]];
for(const k in MAGS) for(let i=1;i<=5;i++) LOOT.schule.push(['heft_'+k+i,1,1,0.5/ (Object.keys(MAGS).length*5) *6]);
LOOT.tanke=[['benzin',1,3,.8],['kronkorken',10,30,.9],['chips',1,3,.6],['cola',1,3,.6],['konserve',1,3,.5],['autobatterie',1,1,.3],['zuendkerze',1,2,.3],['heft_bau111',1,1,.2],['heft_hupf111',1,1,.2]];
for(const t of ['pub','labor','schule','tanke']) LOOT[t]=LOOT[t].filter(r=>ITEMS[r[0]]||/11$|111$|112$/.test(r[0]));
// neue Gegenstände
I('kricketschlaeger11',{n:'Kricketschläger',type:'weapon',st:1,ic:'club',col:'#c8a060',dmg:30,rate:0.48,reach:2.6,d:'Kurts Liebling. Schwing ihn zu „Don’t Stop Me Now“ … oder so ähnlich.'});
I('rohrzange11',{n:'Rostige Rohrzange',type:'weapon',st:1,ic:'club',col:'#8a4a2a',dmg:38,rate:0.62,reach:2.8,d:'Vom Hausmeister. Schwer, langsam, endgültig.'});
I('laborkittel11',{n:'Laborkittel',type:'armor',slot:'body',def:4,warm:2,st:1,ic:'shirt',col:'#e8eef0',d:'Weiß, steril, leicht angekokelt.'});
I('serum11',{n:'Grünes Serum',type:'food',ic:'potion',col:'#5af0a0',food:{hp:45,hu:-5},st:10,d:'Experimentell. Heilt stark – schmeckt nach Batterie.'});
if(typeof SELL!=='undefined') SELL.push(['kricketschlaeger11',30],['rohrzange11',40],['laborkittel11',15],['serum11',12]);
ICO10.kricketschlaeger11=g=>{ for(let i=0;i<9;i++) R9(g,'#c8a060',5+i,10-i,3,3); R9(g,'#e8c888',6,9,2,1); for(let i=0;i<4;i++) R9(g,'#3a2a1a',2+i,14-i,2,2); };
ICO10.rohrzange11=g=>{ for(let i=0;i<10;i++) R9(g,'#8a4a2a',3+i,14-i,2,2); R9(g,'#6a3a1a',10,1,5,3); R9(g,'#6a3a1a',13,4,2,3); R9(g,'#b06a3a',10,1,5,1); };
ICO10.laborkittel11=g=>{ R9(g,'#e8eef0',3,2,10,13); R9(g,'#c8d0d4',7,2,2,13); R9(g,'#e8eef0',1,3,2,8); R9(g,'#e8eef0',13,3,2,8); R9(g,'#5ab0ff',10,5,2,1); R9(g,'#ff5a5a',10,7,2,1); };
ICO10.serum11=g=>{ R9(g,'#c8d4d8',6,1,4,3); R9(g,'#e8f0f0',5,4,6,11); R9(g,'#5af0a0',6,7,4,7); R9(g,'#c8fff0',6,7,1,6); };
// ---------- Bau-Helfer ----------
function W11(){ const w=G.w; return { w, set:(x,y,t)=>{ if(x>=0&&y>=0&&x<w.W&&y<w.H) w.tiles[y*w.W+x]=t; }, bg:(x,y,b)=>{ if(x>=0&&y>=0&&x<w.W&&y<w.H) w.bg[y*w.W+x]=b; }, get:(x,y)=>tget(x,y) }; }
function putF11(id,x,y){ const S=W11(); const f=FURN9[id]; if(!f){ S.set(x,y,id); return; } const r=frect9(id,x,y); for(let yy=r.y0;yy<=r.y1;yy++) for(let xx=r.x0;xx<=r.x1;xx++) S.set(xx,yy,(xx===x&&yy===y)?id:88); }
function clearCol11(x,y0,y1){ const S=W11(); const f=G.w.feat; for(let y=y0;y<=y1;y++){ S.set(x,y,0); S.bg(x,y,0); } if(f.tree10) delete f.tree10[x]; if(f.tree10v) delete f.tree10v[x]; if(f.deco) f.deco=f.deco.filter(d=>Math.abs(d.x/T-x)>1.2||d.k==='plane'); }
function surf11(x){ return surfaceY(x); }
function taken11(x0,x1){ const f=G.w.feat; const ov=(a,b)=>a<=x1+4&&b>=x0-4; if(f.houses.some(h=>ov(h.x0,h.x1))) return true; if((f.camps||[]).some(c=>ov(c.x0,c.x1))) return true; if((f.towers||[]).some(c=>ov(c.x0,c.x1))) return true; if((f.str11||[]).some(s=>ov(s.x0,s.x1))) return true; if(f.wreck&&ov(f.wreck.x-30,f.wreck.x+30)) return true; return false; }
function site11(a,b,wd,maxd){ const W=G.w.W; let best=null; for(let x=Math.max(40,a);x<Math.min(W-wd-40,b);x+=3){ if(taken11(x,x+wd)) continue; let lo=1e9,hi=-1; let bad=false; for(let i=-2;i<=wd+2;i++){ const s=surf11(x+i); lo=Math.min(lo,s); hi=Math.max(hi,s); const t=tget(x+i,s); if(t===5||tget(x+i,s-1)===5){ bad=true; break; } } if(bad) continue; const d=hi-lo; if(d<=maxd&&(!best||d<best.d)){ best={x,d,gy:Math.round((lo+hi)/2)}; if(d<=1) break; } } return best; }
function ground11(x0,x1,gy,top){ const S=W11(); const F=G.w.feat; if(F.veh) for(const v of F.veh){ if(v.gone) continue; if(v.x1>=x0-1&&v.x0<=x1+1){ for(let x=v.x0;x<=v.x1;x++) for(let y=v.y-4;y<=v.y;y++) if(tget(x,y)===78) S.set(x,y,0); v.gone=true; } } for(let x=x0;x<=x1;x++){ clearCol11(x,top,gy-1); const s=surf11(x); for(let y=Math.min(s,gy);y<=gy+3;y++) if(!TILES[tget(x,y)].s) S.set(x,y,y===gy?2:1); S.set(x,gy,tget(x,gy)===4?4:2); updSky(x); } }
function siteIn11(bs,wd){ const R=G.w.feat.biomes.filter(r=>bs.includes(r.b)).sort((a,b)=>bs.indexOf(a.b)-bs.indexOf(b.b)||a.x0-b.x0); for(const md of [3,6,10]) for(const r of R){ const s=site11(r.x0+4,r.x1-4,wd,md); if(s) return s; } return null; }
function biomeRange11(b,i){ const L=G.w.feat.biomes.filter(s=>s.b===b); return L[i||0]||L[0]; }
function mob11(t,x,y,o){ if(!MOBS[t]) return; const e=makeMob(t,x,y); e.sleep=true; Object.assign(e,o||{}); G.ents.push(e); return e; }
// ---------- Pub „Zur Letzten Runde“ ----------
function buildPub11(){ const wd=22; const s=siteIn11(['kiefer','wald'],wd); if(!s) return null;
  const S=W11(); const x0=s.x, x1=s.x+wd-1, gy=s.gy, fh=7, top=gy-fh-4; ground11(x0-3,x1+3,gy,top-6);
  for(let x=x0;x<=x1;x++){ for(let y=gy-fh;y<gy;y++){ S.set(x,y,0); S.bg(x,y,11); } S.set(x,gy-fh,8); S.set(x,gy,8); }
  for(let y=gy-fh;y<gy;y++){ S.set(x0,y,10); S.set(x1,y,10); }
  S.set(x0,gy-1,19); S.set(x0,gy-2,19); S.set(x0,gy-3,19); S.set(x1,gy-1,19); S.set(x1,gy-2,19); S.set(x1,gy-3,19);
  // Fassade: Fenster
  for(const wx of [x0+3,x0+4,x1-4,x1-3]) {}
  // Dachgeschoss (Giebel, Ziegel) mit Schild
  for(let k=0;k<=5;k++) for(let x=x0-1+k*2;x<=x1+1-k*2;x++) S.set(x,gy-fh-1-k,10);
  for(let k=1;k<=4;k++) for(let x=x0+1+k*2;x<=x1-1-k*2;x++){ S.set(x,gy-fh-1-k,0); S.bg(x,gy-fh-1-k,2); }
  putF11(180,x0+(wd>>1)-1,gy-fh-3);
  // Einrichtung
  putF11(175,x0+3,gy-1); for(const hx of [x0+4,x0+6]) {} putF11(176,x0+7,gy-1); putF11(176,x0+8,gy-1);
  putF11(177,x1-2,gy-1); putF11(65,x0+12,gy-1); putF11(66,x0+11,gy-1); putF11(66,x0+14,gy-1); putF11(65,x0+15,gy-1); putF11(66,x0+17,gy-1);
  putF11(69,x0+1,gy-1); putF11(179,x0+6,gy-3); S.set(x0+10,gy-4,178);
  const lamp=FURN_ID&&FURN_ID.laterne; if(lamp){ putF11(lamp,x0+6,gy-fh+1); putF11(lamp,x0+14,gy-fh+1); }
  S.set(x0+1,gy-4,0); putF11(43,x1-1,gy-1);
  // Fenster in Seitenwände
  S.set(x0,gy-5,12); S.set(x1,gy-5,12);
  // Gegner: ein paar Stammgäste, die nie gegangen sind
  mob11('schlurfer',x0+7,gy-1); mob11('fettsack',x0+16,gy-1); mob11('bulle',x1+6,gy-1);
  // Krawatten-Kurt
  if(!G.ents.some(e=>e.kind==='npc'&&e.t==='krawatte')){ const n=makeNPC('krawatte',x0+5,gy-1); n.home={x:x0+5,y:gy-1}; n.pub11=1; G.ents.push(n); G.flags.kurtIn9=1; }
  for(let x=x0-3;x<=x1+3;x++) updSky(x);
  return {k:'pub',n:'Pub „Zur Letzten Runde“',x0,x1,y0:gy-fh-6,y1:gy,gy}; }
// ---------- Biotech-Anlage HELIX-7 (unterirdisch, Labor + Bunker-Tor) ----------
function buildLab11(){ const r=biomeRange11('wald',1)||biomeRange11('kiefer',1)||biomeRange11('wald',0); if(!r) return null; const s=site11(r.x0+10,r.x1-50,8,3); if(!s) return null;
  const S=W11(); const ex=s.x, gy=s.gy; ground11(ex-2,ex+9,gy,gy-10);
  // Eingangsbunker (Beton, Tür, Schacht)
  for(let x=ex;x<=ex+7;x++){ for(let y=gy-5;y<gy;y++){ S.set(x,y,0); S.bg(x,y,4); } S.set(x,gy-5,11); S.set(x,gy-6,x%2?11:13); }
  for(let y=gy-5;y<gy;y++){ S.set(ex,y,11); S.set(ex+7,y,11); } S.set(ex,gy-1,19); S.set(ex,gy-2,19); S.set(ex,gy-3,19); S.set(ex+5,gy-4,184);
  const top=gy+20, H=8, L=44; const lx=ex-6; // Labor-Halle
  for(let y=gy;y<top;y++){ for(let x=ex+3;x<=ex+4;x++){ S.set(x,y,x===ex+3?18:0); S.bg(x,y,4); } S.set(ex+2,y,11); S.set(ex+5,y,11); }
  S.set(ex+3,gy,18); S.set(ex+4,gy,32);
  for(let x=lx-1;x<=lx+L;x++){ for(let y=top-1;y<=top+H;y++){ const edge=x===lx-1||x===lx+L||y===top-1||y===top+H; S.set(x,y,edge?(y===top+H||y===top-1?13:11):0); if(!edge) S.bg(x,y,12); } }
  for(let y=top-1;y<top+H-1;y++){ S.set(ex+3,y,18); } S.set(ex+3,top-1,18);
  // Zwischendecke mit Plattform, untere Ebene = Zellen
  const H2=6, t2=top+H+1; for(let x=lx-1;x<=lx+L;x++){ for(let y=t2-1;y<=t2+H2;y++){ const edge=x===lx-1||x===lx+L||y===t2+H2; if(y===t2-1) continue; S.set(x,y,edge?13:0); if(!edge) S.bg(x,y,12); } }
  for(let x=lx;x<lx+L;x++) S.set(x,top+H,13); S.set(lx+L-3,top+H,32); S.set(lx+L-2,top+H,32); for(let y=top+H;y<t2+H2;y++) S.set(lx+L-2,y,18);
  // Zellenwände unten
  for(const cx of [lx+8,lx+16,lx+24,lx+32]){ for(let y=t2;y<t2+H2-3;y++) S.set(cx,y,13); for(let y=t2+H2-3;y<t2+H2;y++) S.set(cx,y,19); }
  // Rundtor + Einrichtung oben
  for(const lxx of [lx+4,lx+12,lx+20,lx+28,lx+36]) S.set(lxx,top,184); putF11(185,ex+8,top);
  putF11(181,lx+9,top+H-1); putF11(181,lx+13,top+H-1); putF11(181,lx+17,top+H-1); putF11(183,lx+22,top+H-1); putF11(182,lx+26,top+H-1); putF11(182,lx+27,top+H-1); putF11(42,lx+30,top+H-1); putF11(43,lx+32,top+H-1); putF11(65,lx+35,top+H-1);
  putF11(38,lx+L-5,t2+H2-1); putF11(182,lx+3,t2+H2-1); putF11(182,lx+12,t2+H2-1); for(const lxx of [lx+4,lx+12,lx+20,lx+28,lx+38]) S.set(lxx,t2,184);
  // Gegner
  mob11('proband',lx+20,top+H-1); mob11('proband',lx+4,t2+H2-1); mob11('proband',lx+20,t2+H2-1); mob11('schwester',lx+30,top+H-1); mob11('soldat',lx+36,t2+H2-1);
  for(let x=lx-1;x<=lx+L;x++) updSky(x);
  return {k:'labor',n:'Biotech-Anlage HELIX-7',x0:lx-1,x1:lx+L,y0:gy-7,top,y1:t2+H2,gy,ex,tank:[[lx+10,top+H-1],[lx+14,top+H-1],[lx+18,top+H-1]],term:[lx+22,top+H-1]}; }
// ---------- Grundschule Nebelbach ----------
function buildSchool11(){ const wd=30; const s=siteIn11(['verbrannt','stadt','oedland'],wd); if(!s) return null;
  const S=W11(); const x0=s.x, x1=s.x+wd-1, gy=s.gy, fh=6, fl=2, top=gy-fh*fl; ground11(x0-3,x1+3,gy,top-8);
  for(let f=0;f<fl;f++){ const fy=gy-f*fh; for(let x=x0;x<=x1;x++){ for(let y=fy-fh+1;y<fy;y++){ S.set(x,y,0); S.bg(x,y,13); } S.set(x,fy-fh,10); if(f===0) S.set(x,fy,11); } for(let y=fy-fh;y<fy;y++){ S.set(x0,y,10); S.set(x1,y,10); }
    for(const wx of [x0+5,x0+11,x0+18,x0+24]) {} S.set(x0,fy-3,12); S.set(x1,fy-3,12); S.set(x0,fy-4,12); S.set(x1,fy-4,12); }
  // Treppen
  S.set(x0+15,gy-fh,0); S.set(x0+16,gy-fh,32); for(let y=gy-fh;y<gy;y++) S.set(x0+15,y,18);
  // Flachdach mit Glockentürmchen
  for(let x=x0-1;x<=x1+1;x++) S.set(x,top,11); for(let y=top-4;y<top;y++){ S.set(x0+13,y,10); S.set(x0+17,y,10); } for(let x=x0+13;x<=x0+17;x++) S.set(x,top-5,10); for(let y=top-4;y<top;y++) for(let x=x0+14;x<=x0+16;x++){ S.set(x,y,0); S.bg(x,y,13); }
  S.set(x0,gy-1,19); S.set(x0,gy-2,19); S.set(x0,gy-3,19); S.set(x1,gy-1,19); S.set(x1,gy-2,19); S.set(x1,gy-3,19);
  // Klassenzimmer
  for(let f=0;f<fl;f++){ const fy=gy-f*fh; putF11(186,x0+3,fy-5); putF11(186,x0+20,fy-5); putF11(187,x0+4,fy-1); putF11(187,x0+8,fy-1); putF11(187,x0+21,fy-1); putF11(187,x0+25,fy-1); putF11(188,x0+12,fy-1); putF11(188,x0+13,fy-1); putF11(188,x1-2,fy-1); S.set(x0+10,fy-fh+1,184); S.set(x0+26,fy-fh+1,184); }
  // Heizungskeller mit dem Hausmeister
  const ky=gy+1; for(let x=x0+2;x<=x0+13;x++){ for(let y=ky;y<ky+5;y++){ S.set(x,y,0); S.bg(x,y,14); } S.set(x,ky+5,11); } for(let y=ky;y<ky+5;y++){ S.set(x0+1,y,11); S.set(x0+14,y,11); } S.set(x0+2,gy,0); for(let y=gy;y<ky+5;y++) S.set(x0+2,y,18);
  putF11(188,x0+12,ky+4); putF11(69,x0+9,ky+4); S.set(x0+7,ky,184);
  mob11('hausmeister',x0+8,ky+4); mob11('kreischerin',x0+22,gy-1); mob11('kreischerin',x0+9,gy-fh-1); mob11('schlurfer',x0+26,gy-fh-1);
  for(let x=x0-3;x<=x1+3;x++) updSky(x);
  return {k:'schule',n:'Grundschule Nebelbach',x0,x1,y0:top-6,y1:ky+5,gy}; }
// ---------- Tankstelle Kowalski ----------
function buildTanke11(){ const wd=24; const s=siteIn11(['wueste','oedland'],wd); if(!s) return null;
  const S=W11(); const x0=s.x, x1=x0+wd-1, gy=s.gy; ground11(x0-3,x1+3,gy,gy-12); for(let x=x0-3;x<=x1+3;x++) S.set(x,gy,33);
  // Shop (rechts)
  const sx=x0+13; for(let x=sx;x<=x1;x++){ for(let y=gy-5;y<gy;y++){ S.set(x,y,0); S.bg(x,y,14); } S.set(x,gy-6,11); } for(let y=gy-6;y<gy;y++){ S.set(sx,y,11); S.set(x1,y,11); } S.set(sx,gy-1,19); S.set(sx,gy-2,19); S.set(sx,gy-3,19); S.set(x1,gy-3,12); S.set(x1,gy-4,12);
  putF11(67,sx+2,gy-1); putF11(43,sx+5,gy-1); putF11(190,sx+7,gy-1); putF11(67,sx+8,gy-1); S.set(sx+4,gy-5,184); S.set(sx+1,gy-5,173);
  // Tankdach auf Pfeilern + Zapfsäulen
  for(let x=x0;x<sx;x++) S.set(x,gy-6,13); for(const px of [x0+1,x0+10]) for(let y=gy-5;y<gy;y++) S.bg(px,y,4);
  putF11(189,x0+4,gy-1); putF11(189,x0+7,gy-1); S.set(x0+3,gy-5,184); S.set(x0+8,gy-5,184);
  mob11('hinterwaeldler',x0+2,gy-1); mob11('schlaeger',sx+3,gy-1);
  for(let x=x0-3;x<=x1+3;x++) updSky(x);
  return {k:'tanke',n:'Tankstelle Kowalski',x0,x1,y0:gy-8,y1:gy,gy,kasse:[sx+7,gy-1]}; }
function genStructures11(){ const f=G.w.feat; if(f.str11) return; try{ if(typeof decorateWorld==='function'&&!f.decorated) decorateWorld(); }catch(e){} f.str11=[]; const out=[];
  for(const fn of [buildPub11,buildLab11,buildSchool11,buildTanke11]){ try{ const s=fn(); if(s){ f.str11.push(s); out.push(s.k); } }catch(e){ console.warn('str11',fn.name,e); } }
  try{ if(typeof lightReset==='function') lightReset(); }catch(e){} return out; }
const _newGame11c=newGame; newGame=function(){ const r=_newGame11c.apply(this,arguments); try{ genStructures11(); }catch(e){ console.warn(e); } return r; };
const _loadGame11c=loadGame; loadGame=function(){ const r=_loadGame11c.apply(this,arguments); if(r&&G.w) try{ const n=!G.w.feat.str11; genStructures11(); if(n&&G.w.feat.str11.length) setTimeout(()=>msg('Neu in deiner Welt: '+G.w.feat.str11.map(s=>s.n).join(', ')+' – halt die Augen offen!','#ffd54f'),3500); }catch(e){ console.warn(e); } return r; };
// ---------- Entdecken, Atmosphäre & Mini-Ereignisse ----------
function strAt11(k){ return (G.w&&G.w.feat.str11||[]).find(s=>s.k===k); }
function inStr11(s,P,pad){ pad=pad||0; const x=(P.x+P.w/2)/T, y=(P.y+P.h/2)/T; return s&&x>=s.x0-pad&&x<=s.x1+pad&&y>=s.y0-pad&&y<=s.y1+pad; }
SFX.alarm11=()=>{ tone(880,0.22,'square',0.07,660); setTimeout(()=>tone(880,0.22,'square',0.07,660),320); };
SFX.siren11=()=>{ tone(260,2.4,'sawtooth',0.05,520); setTimeout(()=>tone(520,2.4,'sawtooth',0.05,240),2400); };
SFX.bell11=()=>{ tone(1320,0.6,'sine',0.12); setTimeout(()=>tone(990,0.8,'sine',0.12),260); };
function waveSpawn11(list,cx,cy,tag){ const out=[]; list.forEach((t,i)=>{ const side=i%2?1:-1; const x=cx+side*(10+((i*3)%7)); let y=cy; const s=surf11(x); if(Math.abs(s-1-cy)<6) y=s-1; const e=makeMob(t,x,y); e.sleep=false; e.aggro=true; e[tag]=1; G.ents.push(e); out.push(e); }); return out; }
ST11.ev={};
function tick11(dt){ const P=G.player; if(!P||G.state!=='play'||!G.w||!G.w.feat.str11) return; const F=G.w.feat;
  for(const s of F.str11){ if(!s.seen&&inStr11(s,P,10)){ s.seen=1; msg('Entdeckt: '+s.n,'#ffd54f'); sfx('level'); gainXP(40); } }
  // Labor: Sicherheitsalarm (beim ersten Betreten der Halle)
  const lab=strAt11('labor'); if(lab){ if(!lab.alarmDone&&inStr11(lab,P,-1)&&(P.y+P.h/2)/T>lab.top+1){ lab.alarmDone=1; ST11.alarm=45; msg('ALARM! Sicherheitsstufe Rot – Proben aus den Kryo-Tanks entwichen!','#ff5252'); sfx('alarm11'); for(const [tx,ty] of lab.tank){ const e=makeMob('proband',tx,ty); e.sleep=false; e.aggro=true; e.lab11=1; G.ents.push(e); } G.fightT=5; }
    if(ST11.alarm>0){ ST11.alarm-=dt; ST11.alT=(ST11.alT||0)-dt; if(ST11.alT<=0&&inStr11(lab,P,4)){ ST11.alT=1.3; sfx('alarm11'); } if(ST11.alarm<=0) msg('Alarm verstummt. Notbeleuchtung aktiv.','#b0bec5'); } }
  // Pub: Sperrstunde (nachts im Pub → Horde, Kurt hilft mit)
  const pub=strAt11('pub'); if(pub){ const night=isNight(); if(night&&inStr11(pub,P,0)&&!ST11.pubWave&&(pub.evDay==null||G.day-pub.evDay>=3)){ pub.evDay=G.day; msg('Krawatten-Kurt: „Sperrstunde! Die wollen alle noch rein – Tür zu, Kricketschläger raus!“','#ffcc80'); sfx('bell11');
      ST11.pubWave=waveSpawn11(['schlurfer','schlurfer','fettsack','bulle','schlurfer','kreischerin','schlurfer','bauarbeiter'],Math.round((pub.x0+pub.x1)/2),pub.gy-1,'pub11'); G.fightT=5; }
    if(ST11.pubWave&&ST11.pubWave.every(e=>e.dead||!G.ents.includes(e))){ ST11.pubWave=null; msg('Die Horde ist erledigt. Kurt zapft dir ein Bier: „Auf uns!“','#ffd54f'); sfx('level'); gainXP(200); addItem('kronkorken',40); if(!pub.bat){ pub.bat=1; addItem('kricketschlaeger11',1); msg('Kurt schenkt dir seinen Ersatz-Kricketschläger!','#ffd54f'); } } }
  // Schule: Sirene nachts → Dunkelheit + Kreischerinnen
  const sch=strAt11('schule'); if(sch){ if(isNight()&&inStr11(sch,P,6)&&(sch.evDay==null||G.day-sch.evDay>=2)){ sch.evDay=G.day; ST11.siren=30; sfx('siren11'); msg('Eine Sirene heult über Nebelbach … die Welt wird dunkel.','#cfd8dc'); waveSpawn11(['kreischerin','kreischerin','schlurfer','kreischerin'],Math.round((sch.x0+sch.x1)/2),sch.gy-1,'sch11'); G.fightT=5; }
    if(ST11.siren>0){ ST11.siren-=dt; } }
  // Tankstelle: Überfall beim ersten Öffnen der Kasse
  const tk=strAt11('tanke'); if(tk&&!tk.raid&&UI.cont===tk.kasse[0]+','+tk.kasse[1]){ tk.raid=1; msg('„Finger weg von Kowalskis Kasse!“ – Sumpfbrüder greifen an!','#ff5252'); setTimeout(()=>{ waveSpawn11(['hinterwaeldler','schlaeger','hinterwaeldler'],tk.kasse[0],tk.gy-1,'tk11'); G.fightT=5; },600); }
  // Nebel-Stärke für die Schule
  const tgt=sch&&(inStr11(sch,P,32))?1:0; ST11.fog=(ST11.fog||0)+(tgt-(ST11.fog||0))*Math.min(1,dt*0.8); }
const _update11c=update; update=function(dt){ _update11c(dt); try{ tick11(dt); }catch(e){ console.warn(e); } };
// Overlays: Nebel & Asche (Schule), roter Alarm (Labor), Sirenen-Dunkel
ST11.ash=[];
const _render11=render; render=function(){ _render11(); try{ if(G.state!=='play'||!G.w||!G.w.feat.str11) return; const W=ctx.canvas.width, H=ctx.canvas.height; const fog=ST11.fog||0;
  if(fog>0.02){ ctx.save(); ctx.setTransform(1,0,0,1,0,0); const t=performance.now()/1000; const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,`rgba(190,190,180,${0.55*fog})`); g.addColorStop(0.6,`rgba(170,170,160,${0.42*fog})`); g.addColorStop(1,`rgba(150,150,140,${0.5*fog})`); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    for(let i=0;i<5;i++){ const x=((t*18*(i%2?1:-1)+i*W/4)%(W*1.4)+W*1.4)%(W*1.4)-W*0.2; ctx.fillStyle=`rgba(210,210,200,${0.12*fog})`; ctx.beginPath(); ctx.ellipse(x,H*(0.3+0.12*i),W*0.35,H*0.1,0,0,7); ctx.fill(); }
    while(ST11.ash.length<80) ST11.ash.push({x:Math.random()*W,y:Math.random()*H,v:12+Math.random()*25,s:1+Math.random()*2.2,p:Math.random()*6});
    ctx.fillStyle=`rgba(235,230,220,${0.85*fog})`; for(const a of ST11.ash){ a.y+=a.v/60; a.x+=Math.sin(t+a.p)*0.4; if(a.y>H){ a.y=-4; a.x=Math.random()*W; } ctx.fillRect(a.x,a.y,a.s*(W/800),a.s*(W/800)); } ctx.restore(); }
  if(ST11.alarm>0){ const lab=strAt11('labor'); if(lab&&inStr11(lab,G.player,6)){ ctx.save(); ctx.setTransform(1,0,0,1,0,0); const a=0.16+0.14*Math.sin(performance.now()/180); ctx.fillStyle=`rgba(255,20,20,${Math.max(0,a)})`; ctx.fillRect(0,0,W,H); ctx.restore(); } }
  if(ST11.siren>0){ ctx.save(); ctx.setTransform(1,0,0,1,0,0); const k=Math.min(1,ST11.siren/3,(30-ST11.siren)/3); ctx.fillStyle=`rgba(20,8,8,${0.45*k})`; ctx.fillRect(0,0,W,H); ctx.restore(); } }catch(e){} };
// Interaktion: Musikbox (Radio), Terminal (Akte + Alarm)
const LOG11=['HELIX-7 · Protokoll 113: Proband Nr. 7 reagiert auf das Serum. Puls 220. Er lächelt.','HELIX-7 · Protokoll 118: Die Tanks halten. Die Tanks halten. Die Tanks halten.','HELIX-7 · Notiz: Wer das liest – das Rundtor oben NIE offen lassen. Und bitte den Kaffee nachfüllen.','HELIX-7 · Letzter Eintrag: Stromausfall. Kühlung aus. Ich höre Klopfen im Tank 3.'];
const _interactAt11=interactAt; interactAt=function(tx,ty,wx,wy){ let t=tget(tx,ty); let mx=tx,my=ty; if(t===88){ const m=findMain9(tx,ty); if(m){ mx=m.x; my=m.y; t=m.t; } }
  if(t===177&&reachOK(mx,my,5.5)){ radioToggle10(mx,my); return true; }
  if(t===183&&reachOK(mx,my,5.5)){ const lab=strAt11('labor'); const i=lab?(lab.log=(lab.log||0)+1):1; msg(LOG11[(i-1)%LOG11.length],'#7af0b0'); sfx('click'); if(i===LOG11.length){ addItem('heft_volt113',1); msg('Im Terminal-Schacht klemmt ein Heft: Volt-Rundschau Nr. 3!','#ffd54f'); } return true; }
  return _interactAt11(tx,ty,wx,wy); };
const _findInteract11=findInteract; findInteract=function(){ const r=_findInteract11(); if(r&&(r.e||r.farm)) return r; const P=G.player; if(!P||P.dead) return r; const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h/2)/T); let tb=null, td=r?((r.x-cx)**2+(r.y-cy)**2):9;
  for(let y=cy-2;y<=cy+2;y++) for(let x=cx-2;x<=cx+2;x++){ let t=tget(x,y); if(t===88){ const m=findMain9(x,y); if(m) t=m.t; } const lb=t===177?'Musikbox':t===183?'Terminal':null; if(!lb) continue; const dd=(x-cx)**2+(y-cy)**2; if(dd<td){ td=dd; tb={lbl:lb,x,y}; } }
  return tb||r; };
// Karte: Strukturen markieren
const _renderMap11=UI.renderMap; UI.renderMap=function(){ _renderMap11.call(UI); try{ const c=$('mapc'); if(!c||!G.w.feat.str11) return; const g=c.getContext('2d'); for(const s of G.w.feat.str11){ if(!s.seen) continue; const x=(s.x0+s.x1)/2, y=s.gy||s.y0; g.fillStyle='#ffd54f'; g.fillRect(x-3,y-3,7,7); g.fillStyle='#000'; g.fillRect(x-1,y-1,3,3); } }catch(e){} };
$('tver').textContent='Version 1.1 · Lager & Labor';
