// Lifetime 2.0 – Teil F: Signal-Verkabelung im Terraria-Stil
// 4 Kabelfarben, Auslöser (Schalter, Hebel, Knopf, Druckplatte, Taktgeber 1/3/5 s, Logikgatter),
// Ausgänge (Türen, Falltüren, Lampen, Aktuatoren, Fallen, Sprengstoff, Statuen, Teleporter, Pumpen, Förderbänder, Glocke)
const SIG20={cols:['#ff4a3a','#3a8cff','#3adf5a','#ffd23a'],dim:['#6a2420','#1f3a66','#1f5a2a','#6a5a1a'],names:['Rot','Blau','Grün','Gelb'],
  q:[],flash:new Map(),spears:[],jets:[],fx:[],ign:[],cells:null,dirty:true,rt:0,tt:{},plate:{},budget:0};
const SIGT20={TAKT:{191:[192,1],192:[191,1],193:[194,3],194:[193,3],195:[196,5],196:[195,5]},TAKTON:{192:1,194:3,196:5},
  FALL_ZU:197,FALL_AUF:198,PFEIL:199,SPEER:200,FLAMME:201,TNT:202,STATUE:203,TELE:204,PIN:205,POUT:206,BAND_R:207,BAND_L:208,LAMPE_AUS:209,LAMPE_AN:210,
  GATE:{211:'und',212:'oder',213:'xor',214:'nand'},GLOCKE:215,KNOPF:216};
// ---------- Kacheln ----------
defT(191,{n:'Taktgeber 1 s',s:false,h:0.5,drop:['takt1_20',1],c:'#556'}); defT(192,{n:'Taktgeber 1 s (läuft)',s:false,h:0.5,drop:['takt1_20',1],c:'#556',light:0.25,lcol:'blue'});
defT(193,{n:'Taktgeber 3 s',s:false,h:0.5,drop:['takt3_20',1],c:'#556'}); defT(194,{n:'Taktgeber 3 s (läuft)',s:false,h:0.5,drop:['takt3_20',1],c:'#556',light:0.25,lcol:'blue'});
defT(195,{n:'Taktgeber 5 s',s:false,h:0.5,drop:['takt5_20',1],c:'#556'}); defT(196,{n:'Taktgeber 5 s (läuft)',s:false,h:0.5,drop:['takt5_20',1],c:'#556',light:0.25,lcol:'blue'});
defT(197,{n:'Falltür',s:true,h:1,tool:'axe',drop:['falltuer20',1],c:'#7a5a30'}); defT(198,{n:'Falltür (offen)',s:false,h:1,tool:'axe',drop:['falltuer20',1],c:'#7a5a30'});
defT(199,{n:'Pfeilfalle',s:true,h:3,tool:'pick',drop:['pfeilfalle20',1],c:'#5d5d64'}); defT(200,{n:'Speerfalle',s:true,h:3,tool:'pick',drop:['speerfalle20',1],c:'#5d5d64'});
defT(201,{n:'Flammenfalle',s:true,h:3,tool:'pick',drop:['flammenfalle20',1],c:'#5d5d64'}); defT(202,{n:'Sprengstoff',s:true,h:0.4,tool:'hand',drop:['sprengstoff20',1],c:'#b02a20'});
defT(203,{n:'Zombie-Statue',s:false,h:3,tool:'pick',drop:['statue20',1],c:'#777'}); defT(204,{n:'Teleporter',s:false,h:2,tool:'pick',drop:['teleporter20',1],c:'#3a6a8a',light:0.45,lcol:'blue'});
defT(205,{n:'Pumpe (Einlass)',s:false,h:2,tool:'pick',drop:['pumpe_ein20',1],c:'#4a5a6a'}); defT(206,{n:'Pumpe (Auslass)',s:false,h:2,tool:'pick',drop:['pumpe_aus20',1],c:'#4a5a6a'});
defT(207,{n:'Förderband →',s:true,h:1,tool:'pick',drop:['foerderband20',1],c:'#333'}); defT(208,{n:'Förderband ←',s:true,h:1,tool:'pick',drop:['foerderband20',1],c:'#333'});
defT(209,{n:'Logiklampe (aus)',s:false,h:0.4,drop:['logiklampe20',1],c:'#522'}); defT(210,{n:'Logiklampe (an)',s:false,h:0.4,drop:['logiklampe20',1],c:'#f44',light:0.35,lcol:'red'});
defT(211,{n:'UND-Logikgatter',s:false,h:0.5,drop:['lg_und20',1],c:'#556'}); defT(212,{n:'ODER-Logikgatter',s:false,h:0.5,drop:['lg_oder20',1],c:'#556'});
defT(213,{n:'XOR-Logikgatter',s:false,h:0.5,drop:['lg_xor20',1],c:'#556'}); defT(214,{n:'NAND-Logikgatter',s:false,h:0.5,drop:['lg_nand20',1],c:'#556'});
defT(215,{n:'Signalglocke',s:false,h:1,drop:['glocke20',1],c:'#c9a040'}); defT(216,{n:'Knopf',s:false,h:0.5,drop:['knopf20',1],c:'#a33'});
for(const k of [203,204,205,206]) NEEDS_FLOOR.add(k);
for(const k of [191,193,195,209,211,212,213,214,215,216]) WALLDEV9.add(k);
// ---------- Pixel-Kunst (16×16, Terraria-artig mit Kontur und Lichtkante) ----------
const SPR20={};
function spr20(id){ if(SPR20[id]) return SPR20[id]; const [c,g]=cv9(16,16); const R=(col,x,y,w,h)=>R9(g,col,x,y,w,h); let ol='#15151a';
  const stone=()=>{ R('#5d5d66',0,0,16,16); R('#6e6e78',0,0,16,1); R('#6e6e78',0,0,1,16); R('#43434b',0,15,16,1); R('#43434b',15,0,1,16); R('#4d4d55',0,7,16,1); R('#4d4d55',7,0,1,7); R('#4d4d55',11,8,1,7); R('#74747e',2,2,3,1); R('#74747e',9,10,2,1); };
  const plate=(a,b)=>{ R('#2e3138',3,3,10,11); R(a,4,4,8,9); R(b,4,4,8,1); R('#1e2026',4,12,8,1); R('#9aa',3,3,1,1); R('#9aa',12,3,1,1); R('#9aa',3,13,1,1); R('#9aa',12,13,1,1); };
  if(SIGT20.TAKT[id]){ const n=SIGT20.TAKT[id][1], on=!!SIGT20.TAKTON[id]; plate('#4a505c','#6a7280'); R('#1a1c22',5,5,6,4); R(on?'#7fffb0':'#2a5a3a',6,6,4,2);
    for(let i=0;i<5;i++) R(i<n?(on?'#5cf':'#234'):'#2a2e36',5+i,10,1,2); if(on){ R('#dff',6,6,1,1); } }
  else if(id===197){ R('#5a3a1a',0,0,16,6); R('#9a6a34',0,0,16,1); R('#7a5226',1,1,14,4); R('#5a3a1a',5,1,1,4); R('#5a3a1a',10,1,1,4); R('#c8c8d0',1,2,2,2); R('#c8c8d0',13,2,2,2); R('#3a2410',0,5,16,1); }
  else if(id===198){ R('#5a3a1a',0,0,6,16); R('#9a6a34',0,0,1,16); R('#7a5226',1,1,4,14); R('#5a3a1a',1,5,4,1); R('#5a3a1a',1,10,4,1); R('#c8c8d0',2,1,2,2); R('#3a2410',5,0,1,16); }
  else if(id===199||id===200||id===201){ stone(); if(id===199){ R('#1a1a1e',11,6,5,4); R('#2a2a30',11,6,5,1); R('#8b5a2b',12,8,3,1); R('#ddd',15,8,1,1); }
    else if(id===200){ R('#1a1a1e',10,5,6,6); R('#bfc4cc',12,7,4,2); R('#e8edf5',15,7,1,1); R('#7a7f88',12,9,4,1); }
    else { R('#1a1a1e',10,4,6,8); for(let i=0;i<3;i++) R('#6a2a10',11,5+i*2,5,1); R('#ff8a2a',12,6,3,1); R('#ffc04a',13,8,2,1); } ol='#25252b'; }
  else if(id===202){ for(let i=0;i<4;i++){ R('#9a1a14',1+i*3.5|0,4,3,11); R('#e0443a',(1+i*3.5|0),4,1,11); R('#6a0e0a',(3+i*3.5|0),4,1,11); } R('#d8c8a0',1,8,14,3); R('#2a1a10',2,9,12,1); R('#3a2a18',7,1,2,3); R('#ffd060',8,0,1,1); }
  else if(id===203){ R('#4a4a52',2,13,12,3); R('#6a6a74',2,13,12,1); R('#7d7d88',6,2,5,5); R('#9a9aa6',6,2,5,1); R('#2a2a30',7,4,1,1); R('#2a2a30',9,4,1,1); R('#74747e',5,7,6,6); R('#8a8a96',5,7,6,1); R('#74747e',3,8,2,4); R('#74747e',11,7,3,2); R('#6a6a74',12,9,2,1); R('#5a5a64',6,12,2,1); R('#5a5a64',9,12,2,1); }
  else if(id===204){ R('#2a3640',1,11,14,5); R('#4a6070',1,11,14,1); R('#1a2228',2,13,12,2); R('#5cf',3,12,10,1); R('#bff',6,12,4,1); R('#8aa',0,12,1,4); R('#8aa',15,12,1,4); }
  else if(id===205||id===206){ R('#3a4652',2,4,12,12); R('#5a6a7a',2,4,12,1); R('#26303a',2,15,12,1); R('#7a8a9a',0,7,2,4); R('#7a8a9a',14,7,2,4); R('#1a2028',5,7,6,6); const up=id===206; for(let i=0;i<3;i++) R('#4af',8-i,up?8+i:11-i,1+i*2,1); R('#9aa',3,5,1,1); R('#9aa',12,5,1,1); }
  else if(id===207||id===208){ R('#1e1e22',0,0,16,16); R('#3a3a42',0,0,16,3); R('#55555e',0,0,16,1); R('#6a6a72',1,4,4,4); R('#6a6a72',11,4,4,4); R('#2a2a30',2,5,2,2); R('#2a2a30',12,5,2,2); R('#4a4a50',0,10,16,6); R('#ffd23a',6,5,4,2); }
  else if(id===209||id===210){ const on=id===210; R('#2a2a30',4,4,8,8); R(on?'#ff5a4a':'#5a1a16',5,5,6,6); R(on?'#ffd0c8':'#7a2a24',6,6,2,2); }
  else if(SIGT20.GATE[id]){ const k=SIGT20.GATE[id]; plate('#3a4050','#566078'); g.strokeStyle='#e8eef8'; g.lineWidth=1; g.beginPath();
    if(k==='und'||k==='nand'){ g.moveTo(5.5,5.5); g.lineTo(8,5.5); g.arc(8,8.5,3,-Math.PI/2,Math.PI/2); g.lineTo(5.5,11.5); g.closePath(); }
    else { g.moveTo(5,5.5); g.quadraticCurveTo(10,5.5,11.5,8.5); g.quadraticCurveTo(10,11.5,5,11.5); g.quadraticCurveTo(7,8.5,5,5.5); if(k==='xor'){ g.moveTo(4,5.5); g.quadraticCurveTo(6,8.5,4,11.5); } }
    g.stroke(); if(k==='nand'){ R('#e8eef8',11,8,2,1); } R('#ff5a4a',7,2,2,1); }
  else if(id===215){ R('#6a4a20',7,0,2,2); R('#b88a30',5,2,6,2); R('#d8a840',4,4,8,6); R('#f0d070',5,4,2,5); R('#b88a30',3,10,10,2); R('#7a5a20',3,11,10,1); R('#4a3a20',7,12,2,2); }
  else if(id===216){ R('#2e3138',4,4,8,8); R('#555b66',4,4,8,1); R('#c8282a',6,6,4,4); R('#ff6a5a',6,6,2,1); R('#7a1010',6,9,4,1); }
  SPR20[id]=outline9(c,ol); return SPR20[id]; }
(function(){ const empty=[0,1,2,3].map(()=>mkCanvas(T,T)); const ids=[]; for(let i=191;i<=216;i++) ids.push(i); const set=()=>{ for(const id of ids) GFX.tiles[id]=empty; }; const _b=buildTileTex; buildTileTex=function(){ _b(); set(); }; if(GFX.tiles&&GFX.tiles[1]) set(); })();
// ---------- Gegenstände & Rezepte ----------
const SIGI20=[['takt1_20',191,'Taktgeber 1 s','Antippen startet/stoppt: sendet jede Sekunde ein Signal.'],['takt3_20',193,'Taktgeber 3 s','Sendet alle 3 Sekunden ein Signal, solange er läuft.'],['takt5_20',195,'Taktgeber 5 s','Sendet alle 5 Sekunden ein Signal, solange er läuft.'],
 ['knopf20',216,'Knopf','Drücken sendet einmal ein Signal.'],['falltuer20',197,'Falltür','Waagerechte Klappe. Antippen oder per Signal öffnen/schließen.'],
 ['pfeilfalle20',199,'Pfeilfalle','Schießt per Signal einen Pfeil in Blickrichtung beim Setzen.'],['speerfalle20',200,'Speerfalle','Stößt per Signal einen Speer heraus.'],['flammenfalle20',201,'Flammenfalle','Speit per Signal einen Feuerstrahl.'],
 ['sprengstoff20',202,'Sprengstoff','Explodiert per Signal. Kettenreaktion mit Nachbar-Sprengstoff!'],['statue20',203,'Zombie-Statue','Erweckt per Signal einen Schlurfer (Abklingzeit 3 s).'],
 ['teleporter20',204,'Teleporter','Zwei Teleporter am selben Kabel: Signal tauscht, wer darauf steht.'],['pumpe_ein20',205,'Pumpe (Einlass)','Saugt per Signal Wasser an und gibt es am Auslass desselben Kabels aus.'],['pumpe_aus20',206,'Pumpe (Auslass)','Gibt das angesaugte Wasser wieder aus.'],
 ['foerderband20',207,'Förderband','Trägt Spieler, Tiere und Feinde. Signal kehrt die Richtung um.'],['logiklampe20',209,'Logiklampe','Wechselt per Signal an/aus. Auf ein Logikgatter stapeln.'],
 ['lg_und20',211,'UND-Logikgatter','Sendet ein Signal, wenn ALLE Lampen darüber an sind (bei jedem Wechsel).'],['lg_oder20',212,'ODER-Logikgatter','Sendet bei Wechsel, ob mind. eine Lampe darüber an ist.'],
 ['lg_xor20',213,'XOR-Logikgatter','Aktiv, wenn genau EINE Lampe darüber an ist.'],['lg_nand20',214,'NAND-Logikgatter','Aktiv, wenn NICHT alle Lampen darüber an sind.'],['glocke20',215,'Signalglocke','Läutet per Signal – ideal als Alarm.']];
for(const [k,t,n,d] of SIGI20) I(k,{n,type:'block',tile:t,st:t===207?99:t===202?30:10,ic:'radio',col:'#5a6a7a',d});
for(let c=0;c<4;c++) I('zange'+c+'_20',{n:'Signalzange '+SIG20.names[c],ic:'pick',col:SIG20.cols[c],sig20:c,d:'Verlegt '+SIG20.names[c].toLowerCase()+'es Signalkabel (1 Draht = 3 Felder). Halten zeigt alle Kabel. Kabel verbinden Schalter, Knöpfe, Druckplatten und Taktgeber mit Türen, Lampen, Fallen & Co.'});
if(ITEMS.aktuator) ITEMS.aktuator.d='Auf einen verkabelten Block setzen: per Strom oder Signal wird der Block durchlässig (Geheimtüren!).';
if(ITEMS.drahtschneider) ITEMS.drahtschneider.d='Halten: Kabelansicht. Entfernt Signal- und Stromkabel sowie Aktuatoren.';
RECIPES.push({o:'zange0_20',i:{eisen:2,kabel:1},at:'werkbank'},{o:'zange1_20',i:{eisen:2,kabel:1},at:'werkbank'},{o:'zange2_20',i:{eisen:2,kabel:1},at:'werkbank'},{o:'zange3_20',i:{eisen:2,kabel:1},at:'werkbank'},
 {o:'knopf20',n:2,i:{stein:2,kabel:1},at:'werkbank'},{o:'takt1_20',i:{elektronik:1,kabel:1},at:'werkbank'},{o:'takt3_20',i:{elektronik:1,kabel:1},at:'werkbank'},{o:'takt5_20',i:{elektronik:1,kabel:1},at:'werkbank'},
 {o:'falltuer20',i:{bretter:4,eisen:1},at:'werkbank'},{o:'logiklampe20',n:2,i:{glas:1,kabel:1},at:'werkbank'},
 {o:'lg_und20',i:{elektronik:1,kabel:2},at:'werkbank'},{o:'lg_oder20',i:{elektronik:1,kabel:2},at:'werkbank'},{o:'lg_xor20',i:{elektronik:1,kabel:2},at:'werkbank'},{o:'lg_nand20',i:{elektronik:1,kabel:2},at:'werkbank'},
 {o:'glocke20',i:{eisen:4},at:'werkbank'},{o:'foerderband20',n:10,i:{eisen:2,schrott:2},at:'werkbank'},
 {o:'pfeilfalle20',i:{stein:10,eisen:2},at:'amboss'},{o:'speerfalle20',i:{stein:10,eisen:4},at:'amboss'},{o:'flammenfalle20',i:{stein:10,eisen:3,kohle:4},at:'amboss'},
 {o:'sprengstoff20',n:3,i:{salpeter:3,kohle:2},at:'amboss'},{o:'statue20',i:{stein:40},at:'amboss'},{o:'teleporter20',i:{eisen:8,elektronik:4,glas:2},at:'amboss'},
 {o:'pumpe_ein20',i:{eisen:6,kabel:2,motorteil:1},at:'amboss'},{o:'pumpe_aus20',i:{eisen:6,kabel:2,motorteil:1},at:'amboss'});
(function wait(){ if(!GFX.icons||!GFX.icons.hand){ setTimeout(wait,300); return; }
  for(const [k,t] of SIGI20){ const c=mkCanvas(16,16); c.getContext('2d').drawImage(spr20(t),0,0); GFX.icons[k]=c; GFX.iconURL[k]=c.toDataURL(); }
  for(let i=0;i<4;i++){ const [c,g]=cv9(16,16); const col=SIG20.cols[i]; for(let j=0;j<9;j++) R9(g,'#b8bcc6',3+j,12-j,2,2); R9(g,'#e8ecf4',3,12,1,1); R9(g,'#b8bcc6',10,2,4,2); R9(g,'#b8bcc6',12,1,2,5); R9(g,col,2,11,4,4); R9(g,'#fff',2,11,1,1); R9(g,col,9,6,2,2);
    const o=outline9(c,'#15151a'); GFX.icons['zange'+i+'_20']=o; GFX.iconURL['zange'+i+'_20']=o.toDataURL(); } })();
// ---------- Kabeldaten ----------
function sigArr20(){ const w=G.w; if(!w) return null; if(!w.sig20||w.sig20.length!==w.W*w.H){ w.sig20=new Uint8Array(w.W*w.H); if(w.feat&&w.feat.sig20s){ try{ w.sig20=rleDec(w.feat.sig20s,w.W*w.H); }catch(e){} } SIG20.dirty=true; } return w.sig20; }
function sget20(x,y){ const a=sigArr20(), w=G.w; if(!a||x<0||y<0||x>=w.W||y>=w.H) return 0; return a[y*w.W+x]; }
function sset20(x,y,v){ const a=sigArr20(), w=G.w; if(!a||x<0||y<0||x>=w.W||y>=w.H) return; a[y*w.W+x]=v; SIG20.dirty=true; }
function sfeat20(){ const f=G.w.feat; f.sig20d=f.sig20d||{}; f.sig20g=f.sig20g||{}; f.act9=f.act9||{}; return f; }
const _saveGame20f=saveGame; saveGame=function(q){ try{ if(G.w&&G.w.sig20){ let any=false; const a=G.w.sig20; for(let i=0;i<a.length;i++) if(a[i]){ any=true; break; } G.w.feat.sig20s=any?rleEnc(a):null; } }catch(e){} return _saveGame20f.apply(this,arguments); };
const _loadGame20f=loadGame; loadGame=function(){ const r=_loadGame20f.apply(this,arguments); if(G.w){ G.w.sig20=null; sigArr20(); } SIG20.tt={}; SIG20.plate={}; return r; };
const _newGame20f=newGame; newGame=function(){ const r=_newGame20f.apply(this,arguments); if(G.w){ G.w.sig20=null; G.w.feat.sig20s=null; sigArr20(); } SIG20.tt={}; SIG20.plate={}; return r; };
function sigView20(){ const id=G.player&&heldItem(); if(!id) return false; const d=ITEMS[id]; return !!(d&&(d.sig20!=null||d.wire9||(d.tile&&((d.tile>=191&&d.tile<=216)||PW9[d.tile]))||(d.tile===19))); }
// ---------- Verlegen / Schneiden ----------
const _useHeld20f=useHeld; useHeld=function(dt,wx,wy,fresh){ const P=G.player; const id=heldItem(); const d=ITEMS[id];
  if(!d||(d.sig20==null&&id!=='drahtschneider')) return _useHeld20f(dt,wx,wy,fresh);
  let tx,ty; if(wx!=null){ tx=Math.floor(wx/T); ty=Math.floor(wy/T); } else { const t=frontTile(true); if(!t) return; tx=t.x; ty=t.y; }
  if(!reachOK(tx,ty,8)) return; const v=sget20(tx,ty);
  if(id==='drahtschneider'){ if(!v) return _useHeld20f(dt,wx,wy,fresh); let n=0; for(let c=0;c<4;c++) if(v&(1<<c)) n++; P.wireBank9=(P.wireBank9||0)+n; while(P.wireBank9>=3){ P.wireBank9-=3; addItem('draht',1); } sset20(tx,ty,0); P.attackT=0.12; sfx('click'); cutFx20(tx,ty,v); return; }
  const bit=1<<d.sig20; P.attackT=0.12; if(v&bit) return;
  if(!(P.wireBank9>0)){ if(countItem('draht')<=0){ if(fresh) msg('Kein Draht mehr. (Werkbank: 1 Eisen = 3 Draht)','#ffab91'); return; } removeItem('draht',1); P.wireBank9=3; }
  P.wireBank9--; sset20(tx,ty,v|bit); if(Math.random()<0.6) sfx('click'); for(let i=0;i<3;i++) G.parts.push({x:tx*T+8,y:ty*T+8,vx:(Math.random()-0.5)*60,vy:(Math.random()-0.5)*60,life:0.25,col:SIG20.cols[d.sig20],sz:1});
  if(!G.flags.sigTip20){ G.flags.sigTip20=1; msg('Signalkabel: verbinde einen Schalter/Knopf/Druckplatte mit Türen, Lampen, Fallen … Farben trennen Stromkreise.','#b3e5fc'); } };
function cutFx20(x,y,v){ for(let c=0;c<4;c++) if(v&(1<<c)) for(let i=0;i<3;i++) G.parts.push({x:x*T+8,y:y*T+8,vx:(Math.random()-0.5)*90,vy:-Math.random()*90,life:0.35,col:SIG20.cols[c],sz:1}); }
// ---------- Richtung von Fallen beim Setzen ----------
const _placeAt20f=placeAt; placeAt=function(tx,ty){ const r=_placeAt20f.apply(this,arguments); try{ if(r&&G.w){ const t=tget(tx,ty); if(t===199||t===200||t===201){ sfeat20().sig20d[tx+','+ty]=G.player.dir>=0?1:-1; } if(t===207&&G.player.dir<0) V09.raw9(tx,ty,208); SIG20.dirty=true; } }catch(e){} return r; };
// ---------- Signal ----------
function mainAt20(x,y){ let t=tget(x,y), mx=x, my=y; if(t===88&&typeof findMain9==='function'){ const m=findMain9(x,y); if(!m) return null; t=m.t; mx=m.x; my=m.y; } if(TILES[t]&&TILES[t].door){ while(TILES[tget(mx,my-1)].door) my--; } return {t,x:mx,y:my}; }
function pulse20(x,y,colMask){ const a=sigArr20(); if(!a) return; const W=G.w.W, H=G.w.H; let v=a[y*W+x]; if(colMask!=null) v&=colMask; if(!v) return; if(SIG20.budget<=0) return; SIG20.budget--;
  const src=x+','+y;
  for(let c=0;c<4;c++){ const bit=1<<c; if(!(v&bit)) continue; const seen=new Set([y*W+x]), st=[y*W+x], hit=new Set([src]); const outs=[];
    while(st.length){ const i=st.pop(); const cx=i%W, cy=(i/W)|0; SIG20.flash.set(i,(SIG20.flash.get(i)||0)|bit);
      if(i!==y*W+x){ const m=mainAt20(cx,cy); if(m){ const k=m.x+','+m.y; if(!hit.has(k)){ hit.add(k); outs.push(m); } } if(wget(cx,cy)&2) outs.push({t:-1,x:cx,y:cy}); }
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=cx+dx, ny=cy+dy; if(nx<0||ny<0||nx>=W||ny>=H) continue; const n=ny*W+nx; if(seen.has(n)||!(a[n]&bit)) continue; seen.add(n); st.push(n); } }
    SIG20.ft=0.35; act20(outs); } }
function act20(outs){ const f=sfeat20(); const teles=[], pin=[], pout=[];
  for(const o of outs){ const t=o.t, x=o.x, y=o.y, k=x+','+y;
    if(t===-1){ const cur=tget(x,y); if(cur===118&&f.act9[k]!=null){ V09.raw9(x,y,f.act9[k]); delete f.act9[k]; } else if(TILES[cur]&&TILES[cur].s&&cur!==17&&cur!==118){ f.act9[k]=cur; V09.raw9(x,y,118); } continue; }
    if(t===19||t===20){ try{ toggleDoor(x,y); }catch(e){} continue; }
    if(t===197||t===198){ V09.raw9(x,y,t===197?198:197); sfx('door'); continue; }
    if(LAMP9[t]){ V09.raw9(x,y,LAMP9[t]); continue; } if(LAMPOFF9[t]){ V09.raw9(x,y,LAMPOFF9[t]); continue; }
    if(t===115||t===121){ continue; }
    if(t===209||t===210){ V09.raw9(x,y,t===209?210:209); let gy=y+1; while(tget(x,gy)===209||tget(x,gy)===210) gy++; if(SIGT20.GATE[tget(x,gy)]) SIG20.q.push({gate:1,x,y:gy}); continue; }
    if(t===199){ const dv=f.sig20d[k]||1; const cd=SIG20.tt['a'+k]||0; if(G.clock-cd<0.18) continue; SIG20.tt['a'+k]=G.clock; G.proj.push({x:x*T+8+dv*10,y:y*T+8,vx:dv*460,vy:0,grav:60,dmg:14,own:'p',type:'arrow',life:1.4,trap20:1}); near20(x,y)&&sfx('bow'); continue; }
    if(t===200){ const dv=f.sig20d[k]||1; if(!SIG20.spears.some(s=>s.k===k)) SIG20.spears.push({k,x,y,dir:dv,t:0,hit:new Set()}); near20(x,y)&&sfx('swish'); continue; }
    if(t===201){ const dv=f.sig20d[k]||1; const j=SIG20.jets.find(s=>s.k===k); if(j) j.t=0; else SIG20.jets.push({k,x,y,dir:dv,t:0,tick:0}); near20(x,y)&&sfx('fire'); continue; }
    if(t===202){ ign20(x,y,0); continue; }
    if(t===203){ const cd=SIG20.tt['s'+k]||-99; if(G.clock-cd<3) continue; const alive=G.ents.filter(e=>!e.dead&&e.statue20&&Math.abs(e.x-x*T)<40*T).length; if(alive>=3) continue; SIG20.tt['s'+k]=G.clock;
      try{ const e=makeMob('schlurfer',x,y,{spawned:true}); e.statue20=1; e.noLoot=1; G.ents.push(e); for(let i=0;i<14;i++) G.parts.push({x:x*T+8,y:y*T+4,vx:(Math.random()-0.5)*120,vy:-Math.random()*120,life:0.6,col:Math.random()<0.5?'#999':'#cfc',sz:2}); }catch(e){} continue; }
    if(t===204){ teles.push(o); continue; } if(t===205){ pin.push(o); continue; } if(t===206){ pout.push(o); continue; }
    if(t===207||t===208){ V09.raw9(x,y,t===207?208:207); continue; }
    if(t===215){ sfx('clang'); SIG20.fx.push({k:'bell',x,y,t:0}); continue; } }
  if(teles.length>=2){ const A=teles[0], B=teles[1]; const onA=entsOn20(A.x,A.y), onB=entsOn20(B.x,B.y); for(const e of onA) tp20(e,B); for(const e of onB) tp20(e,A); if(onA.length||onB.length) sfx('zap'); }
  if(pin.length&&pout.length){ let moved=0; for(const p of pin){ for(const [dx,dy] of [[0,0],[0,1],[-1,0],[1,0],[0,-1],[-1,1],[1,1]]){ if(moved>=4) break; const sx=p.x+dx, sy=p.y+dy; if(tget(sx,sy)!==5) continue;
        const o=pout[moved%pout.length]; let placed=false; for(const [ex,ey] of [[0,-1],[-1,0],[1,0],[0,1],[-1,-1],[1,-1]]){ const qx=o.x+ex, qy=o.y+ey; const qt=tget(qx,qy); if(qt===0){ V09.raw9(sx,sy,0); V09.raw9(qx,qy,5); placed=true; break; } } if(placed) moved++; } }
    if(moved&&near20(pin[0].x,pin[0].y)) sfx('splash'); } }
function near20(x,y){ const P=G.player; return Math.abs(x*T-P.x)<34*T&&Math.abs(y*T-P.y)<20*T; }
function entsOn20(x,y){ const L=[]; const bx=x*T, by=y*T; const P=G.player; const ins=e=>e.x<bx+T&&e.x+e.w>bx&&e.y+e.h>by&&e.y+e.h<=by+T+3; if(P&&!P.dead&&ins(P)) L.push(P); for(const e of G.ents){ if(!e.dead&&(e.kind==='mob'||e.kind==='npc')&&ins(e)) L.push(e); } return L; }
function tp20(e,B){ const fx=(x,y)=>{ for(let i=0;i<16;i++) G.parts.push({x:x+Math.random()*16-8,y:y-Math.random()*36,vx:(Math.random()-0.5)*40,vy:-30-Math.random()*60,life:0.5,col:Math.random()<0.5?'#5cf':'#dff',sz:2}); };
  fx(e.x+e.w/2,e.y+e.h); e.x=B.x*T+8-e.w/2; e.y=(B.y+1)*T-e.h; e.vx=0; e.vy=0; fx(e.x+e.w/2,e.y+e.h); SIG20.fx.push({k:'tele',x:B.x,y:B.y,t:0}); if(e===G.player&&G.cam){ G.cam.shake=Math.max(G.cam.shake||0,2); } }
function ign20(x,y,delay){ if(SIG20.ign.some(i=>i.x===x&&i.y===y)) return; SIG20.ign.push({x,y,t:delay}); }
// ---------- Auslöser ----------
const _interactAt20f=interactAt; interactAt=function(tx,ty,wx,wy){ const t0=tget(tx,ty); const m=mainAt20(tx,ty); const t=m?m.t:t0;
  if(m&&!(wx!=null&&entAt(wx,wy,6))&&reachOK(m.x,m.y,5.5)){
    if(SIGT20.TAKT[t]){ V09.raw9(m.x,m.y,SIGT20.TAKT[t][0]); SIG20.tt['t'+m.x+','+m.y]=0; sfx('click'); SIG20.dirty=true; msg(SIGT20.TAKTON[SIGT20.TAKT[t][0]]?`Taktgeber läuft (${SIGT20.TAKT[t][1]} s).`:'Taktgeber gestoppt.','#c5e1a5'); return true; }
    if(t===216){ SIG20.budget=Math.max(SIG20.budget,40); pulse20(m.x,m.y); SIG20.fx.push({k:'press',x:m.x,y:m.y,t:0}); sfx('click'); if(!sget20(m.x,m.y)) msg('Der Knopf ist nicht verkabelt (Signalzange + Draht).','#ffab91'); return true; }
    if(t===197||t===198){ V09.raw9(m.x,m.y,t===197?198:197); sfx('door'); return true; }
    if(SIGT20.GATE[t]){ msg(ITEMS[{211:'lg_und20',212:'lg_oder20',213:'lg_xor20',214:'lg_nand20'}[t]].d,'#b3e5fc'); return true; }
    if(t===103||t===122||t===104||t===123){ const r=_interactAt20f(tx,ty,wx,wy); SIG20.budget=Math.max(SIG20.budget,40); pulse20(m.x,m.y); return r; } }
  return _interactAt20f(tx,ty,wx,wy); };
const _findInteract20f=findInteract; findInteract=function(){ const r=_findInteract20f(); if(r&&r.e) return r; const P=G.player; if(!P||P.dead) return r; const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h/2)/T); let best=null, bd=r?((r.x-cx)**2+(r.y-cy)**2):9;
  for(let y=cy-2;y<=cy+2;y++)for(let x=cx-2;x<=cx+2;x++){ const t=tget(x,y); const l=SIGT20.TAKT[t]?'Schalten':t===216?'Drücken':(t===197||t===198)?'Klappe':SIGT20.GATE[t]?'Info':null; if(!l) continue; const dd=(x-cx)**2+(y-cy)**2; if(dd<bd){ bd=dd; best={lbl:l,x,y}; } } return best||r; };
// ---------- Takt ----------
function rescan20(){ const a=sigArr20(); if(!a) return; const W=G.w.W; const L=[]; for(let i=0;i<a.length;i++){ if(!a[i]) continue; const t=G.w.tiles?G.w.tiles[i]:tget(i%W,(i/W)|0); L.push(i); } SIG20.cells=L; SIG20.dirty=false; }
function gateEval20(x,y){ const k=SIGT20.GATE[tget(x,y)]; if(!k) return; let on=0,n=0,yy=y-1; while(tget(x,yy)===209||tget(x,yy)===210){ n++; if(tget(x,yy)===210) on++; yy--; }
  const out=k==='und'?(n>0&&on===n):k==='oder'?on>0:k==='xor'?on===1:!(n>0&&on===n); const f=sfeat20(); const key=x+','+y; const was=!!f.sig20g[key]; if(was!==out){ f.sig20g[key]=out; SIG20.fx.push({k:'gate',x,y,t:0,on:out}); pulse20(x,y); } }
const _update20f=update; update=function(dt){ _update20f(dt); if(G.state!=='play'||!G.w) return; try{ tick20(dt); }catch(err){ console.error(err); } };
function tick20(dt){ const W=G.w.W; SIG20.budget=60; SIG20.rt-=dt; if(SIG20.dirty&&SIG20.rt<=0){ rescan20(); SIG20.rt=0.25; } if(!SIG20.cells) rescan20();
  const tiles=G.w.tiles; const P=G.player;
  for(const i of SIG20.cells){ const x=i%W, y=(i/W)|0; const t=tiles?tiles[i]:tget(x,y);
    if(SIGT20.TAKTON[t]){ const k='t'+x+','+y; const v=(SIG20.tt[k]||0)+dt; if(v>=SIGT20.TAKTON[t]){ SIG20.tt[k]=0; SIG20.fx.push({k:'press',x,y,t:0}); pulse20(x,y); } else SIG20.tt[k]=v; }
    else if(t===105){ const k=x+','+y; const on=entOn9(x,y,false); if(on&&!SIG20.plate[k]){ pulse20(x,y); if(near20(x,y)) sfx('click'); } SIG20.plate[k]=on; } }
  // Gatter-Warteschlange
  const q=SIG20.q; SIG20.q=[]; for(const g of q) gateEval20(g.x,g.y);
  // Sprengstoff
  for(let i=SIG20.ign.length-1;i>=0;i--){ const s=SIG20.ign[i]; s.t-=dt; if(s.t>0) continue; SIG20.ign.splice(i,1); if(tget(s.x,s.y)!==202) continue; V09.raw9(s.x,s.y,0);
    for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++) if(tget(s.x+a,s.y+b)===202) ign20(s.x+a,s.y+b,0.12+Math.random()*0.08);
    explode(s.x*T+8,s.y*T+8,3,90,'p'); const d=Math.hypot(P.x+P.w/2-s.x*T-8,P.y+P.h/2-s.y*T-8); if(d<3.5*T) hurtPlayer(Math.round(60*(1-d/(3.5*T))+10),{x:s.x*T+8}); }
  // Speere
  for(let i=SIG20.spears.length-1;i>=0;i--){ const s=SIG20.spears[i]; s.t+=dt; if(s.t>0.55){ SIG20.spears.splice(i,1); continue; } const ext=spearExt20(s); const x0=s.dir>0?s.x*T+T:s.x*T-ext, x1=x0+ext, y0=s.y*T+5, y1=s.y*T+11;
    const hitE=e=>e.x<x1&&e.x+e.w>x0&&e.y<y1&&e.y+e.h>y0; for(const e of G.ents){ if(e.dead||e.kind!=='mob'||s.hit.has(e)) continue; if(hitE(e)){ s.hit.add(e); hurtMob(e,22,P,160); partBurst(e.x+e.w/2,e.y+e.h/2,'#8a0000',5); } }
    if(!s.hit.has(P)&&hitE(P)){ s.hit.add(P); hurtPlayer(18,{x:s.x*T+8}); } }
  // Flammen
  for(let i=SIG20.jets.length-1;i>=0;i--){ const j=SIG20.jets[i]; j.t+=dt; if(j.t>0.9){ SIG20.jets.splice(i,1); continue; } let len=0; for(let s=1;s<=5;s++){ if(TILES[tget(j.x+j.dir*s,j.y)].s) break; len=s; }
    const sx=j.dir>0?j.x*T+T:j.x*T; for(let n=0;n<3;n++){ const r=Math.random(); G.parts.push({x:sx+j.dir*2,y:j.y*T+8+(Math.random()-0.5)*4,vx:j.dir*(160+Math.random()*120)*(len/5+0.15),vy:(Math.random()-0.5)*40-20,life:0.3+Math.random()*0.15,col:r<0.3?'#fff3b0':r<0.7?'#ffa030':'#e0401a',sz:2+(Math.random()*2|0)}); }
    j.tick-=dt; if(j.tick<=0&&len>0){ j.tick=0.2; const x0=j.dir>0?sx:sx-len*T, x1=x0+len*T, y0=j.y*T, y1=j.y*T+T; const hitE=e=>e.x<x1&&e.x+e.w>x0&&e.y<y1&&e.y+e.h>y0;
      for(const e of G.ents){ if(!e.dead&&e.kind==='mob'&&hitE(e)){ hurtMob(e,7,P,40); e.burn=Math.max(e.burn||0,2); } } if(hitE(P)) hurtPlayer(7,{x:sx}); } }
  // Trap-Pfeile treffen auch den Spieler
  for(const p of G.proj){ if(!p.trap20||p.life<=0) continue; if(p.x>P.x&&p.x<P.x+P.w&&p.y>P.y&&p.y<P.y+P.h&&!P.dead){ hurtPlayer(p.dmg,{x:p.x-p.vx}); p.life=-1; } }
  // Förderbänder
  const belt=e=>{ const fx=Math.floor((e.x+e.w/2)/T), fy=Math.floor((e.y+e.h+1)/T); const t=tget(fx,fy); if(t!==207&&t!==208) return; const dir=t===207?1:-1; const nx=e.x+dir*68*dt; const ex=dir>0?Math.floor((nx+e.w)/T):Math.floor(nx/T);
    for(let yy=Math.floor(e.y/T);yy<=Math.floor((e.y+e.h-1)/T);yy++) if(TILES[tget(ex,yy)].s) return; e.x=nx; };
  if(P&&!P.dead) belt(P); for(const e of G.ents){ if(!e.dead&&(e.kind==='mob'||e.kind==='npc'||e.kind==='drop'||e.kind==='item')) belt(e); } for(const dr of (G.drops||[])) belt(dr);
  for(const [k,v] of SIG20.flash){ } SIG20.ft=Math.max(0,(SIG20.ft||0)-dt); if(SIG20.ft<=0) SIG20.flash.clear();
  for(let i=SIG20.fx.length-1;i>=0;i--){ SIG20.fx[i].t+=dt; if(SIG20.fx[i].t>0.6) SIG20.fx.splice(i,1); }
  if(sigView20()){ const el=document.getElementById('pow9'); const d=ITEMS[heldItem()]; if(el&&d&&d.sig20!=null){ const txt=`Signalkabel ${SIG20.names[d.sig20]} · Draht: ${countItem('draht')}${P.wireBank9>0?' (+'+P.wireBank9+'/3)':''}`; if(el.textContent!==txt) el.textContent=txt; el.style.display='block'; el.style.color=SIG20.cols[d.sig20]; el.style.borderColor=SIG20.dim[d.sig20]; } } }
function spearExt20(s){ const t=s.t; return t<0.08?(t/0.08)*30:t<0.35?30:Math.max(0,30*(1-(t-0.35)/0.2)); }
// ---------- Zeichnen ----------
const _furnDraw20f=furnDraw; furnDraw=function(ox,oy){ _furnDraw20f(ox,oy); if(!G.w) return; const cam=G.cam; const x0=Math.max(0,Math.floor(cam.x/T)-2), y0=Math.max(0,Math.floor(cam.y/T)-2), x1=Math.min(G.w.W-1,x0+Math.ceil(G.VW/T)+4), y1=Math.min(G.w.H-1,y0+Math.ceil(G.VH/T)+4);
  const f=G.w.feat; const d=f.sig20d||{}; const W=G.w.W, tiles=G.w.tiles; const clk=G.clock;
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){ const t=tiles?tiles[y*W+x]:tget(x,y); if(t<191||t>216) continue; const px=x*T+ox, py=y*T+oy; const img=spr20(t);
    if(t===199||t===200||t===201){ if((d[x+','+y]||1)<0){ ctx.save(); ctx.translate(px+T,py); ctx.scale(-1,1); ctx.drawImage(img,0,0); ctx.restore(); } else ctx.drawImage(img,px,py); continue; }
    if(t===207||t===208){ ctx.drawImage(img,px,py); const dir=t===207?1:-1; const ph=((clk*68*dir)%8+8)%8; ctx.fillStyle='#55555e'; for(let s=-8;s<24;s+=8){ const sx=px+s+ph; if(sx+3<px||sx>px+15) continue; ctx.fillRect(Math.max(px,sx),py+1,Math.min(3,px+16-Math.max(px,sx)),2); } ctx.fillStyle='#ffd23a'; ctx.fillRect(px+(dir>0?9:5),py+5,2,2); continue; }
    ctx.drawImage(img,px,py);
    if(t===204){ ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.25+0.15*Math.sin(clk*4+x); const g=ctx.createLinearGradient(0,py+12,0,py-18); g.addColorStop(0,'rgba(90,200,255,0.9)'); g.addColorStop(1,'rgba(90,200,255,0)'); ctx.fillStyle=g; ctx.fillRect(px+2,py-18,12,30); ctx.restore(); }
    if(t===210){ ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.35; ctx.fillStyle='#ff5a4a'; ctx.fillRect(px+3,py+3,10,10); ctx.restore(); }
    if(SIGT20.TAKTON[t]){ const k='t'+x+','+y; const ph=(SIG20.tt[k]||0)/SIGT20.TAKTON[t]; ctx.fillStyle='#5cf'; ctx.fillRect(px+4,py+13,Math.round(8*ph),1); }
    if(SIGT20.GATE[t]&&f.sig20g&&f.sig20g[x+','+y]){ ctx.fillStyle='#7fffb0'; ctx.fillRect(px+7,py+2,2,1); } }
  // Speere & Effekte
  for(const s of SIG20.spears){ const ext=spearExt20(s); if(ext<=0) continue; const bx=s.dir>0?s.x*T+T+ox:s.x*T+ox-ext, by=s.y*T+oy+7; ctx.fillStyle='#6a4a2a'; ctx.fillRect(bx,by,ext,2); ctx.fillStyle='#d8dde6'; const tip=s.dir>0?bx+ext:bx; ctx.beginPath(); ctx.moveTo(tip+s.dir*6,by+1); ctx.lineTo(tip,by-2); ctx.lineTo(tip,by+4); ctx.fill(); }
  for(const e of SIG20.fx){ const px=e.x*T+ox, py=e.y*T+oy; const a=1-e.t/0.6; if(e.k==='bell'){ ctx.save(); ctx.globalAlpha=a; ctx.strokeStyle='#ffe08a'; ctx.lineWidth=1; for(let r=0;r<2;r++){ ctx.beginPath(); ctx.arc(px+8,py+8,6+e.t*30+r*6,-2.4,-0.7); ctx.stroke(); } ctx.restore(); }
    else if(e.k==='tele'){ ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=a; ctx.fillStyle='#8df'; ctx.fillRect(px+4,py-30*a,8,30*a+12); ctx.restore(); }
    else if(e.k==='press'||e.k==='gate'){ ctx.save(); ctx.globalAlpha=a*0.8; ctx.strokeStyle=e.k==='gate'?(e.on?'#7fffb0':'#ff8a7a'):'#fff'; ctx.strokeRect(px+0.5-e.t*6,py+0.5-e.t*6,T-1+e.t*12,T-1+e.t*12); ctx.restore(); } }
  if(!sigView20()) return; const a=sigArr20(); if(!a) return; const fl=SIG20.flash, flA=Math.min(1,(SIG20.ft||0)/0.35);
  ctx.save(); for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){ const i=y*W+x, v=a[i]; if(!v) continue; const px=x*T+ox, py=y*T+oy; const lit=fl.get(i)||0;
    for(let c=0;c<4;c++){ const bit=1<<c; if(!(v&bit)) continue; const o=3+c*3; ctx.fillStyle=(lit&bit)&&flA>0?'#ffffff':SIG20.cols[c]; ctx.globalAlpha=0.92;
      ctx.fillRect(px+o,py+o,3,3); if(x+1<G.w.W&&(a[i+1]&bit)) ctx.fillRect(px+o+2,py+o,16,2); if(y+1<G.w.H&&(a[i+W]&bit)) ctx.fillRect(px+o,py+o+2,2,16);
      if(x>0&&!(a[i-1]&bit)&&!(a[i+W]&bit)&&!(a[i-W]&bit)&&!(a[i+1]&bit)){ ctx.fillStyle=SIG20.dim[c]; ctx.fillRect(px+o-1,py+o-1,5,5); ctx.fillStyle=SIG20.cols[c]; ctx.fillRect(px+o,py+o,3,3); } } }
  ctx.restore(); };
