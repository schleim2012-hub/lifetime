// Lifetime 1.0 – Teil D: Ackerbau, Tierhaltung & Zucht (wie Minecraft), Zaun/Tor, Seil & Seilrolle (wie Terraria), Kescher & Kleintiere, Radio
'use strict';
const FARM10={feed:{kuh:'weizen10',schaf:'weizen10',schwein:'karotte10',huhn:'weizensamen10'}};
// ---------- Kacheln ----------
defT(134,{n:'Seil',s:false,h:0.2,tool:'hand',drop:['seil10',1],c:'#c8a060',climb:true});
defT(135,Object.assign({},TILES[1],{id:135,n:'Ackerboden',drop:['erde',1]})); defT(136,Object.assign({},TILES[1],{id:136,n:'Ackerboden (gegossen)',drop:['erde',1]}));
const CROPS10={weizen:{b:137,seed:'weizensamen10',out:'weizen10',n:'Weizen'},karotte:{b:141,seed:'karotte10',out:'karotte10',n:'Karotten'},kartoffel:{b:145,seed:'kartoffel10',out:'kartoffel10',n:'Kartoffeln'}};
for(const k in CROPS10){ const c=CROPS10[k]; for(let s=0;s<4;s++){ defT(c.b+s,{n:c.n+(s===3?' (reif)':' (wächst)'),s:false,h:0.2,tool:'hand',drop:[c.seed,1],c:'#7c4',crop10:k,stage:s}); NEEDS_FLOOR.add(c.b+s); } }
defT(149,{n:'Holzzaun',s:true,h:1.2,tool:'axe',drop:['holzzaun10',1],c:'#9a6a3a',fence10:true});
defT(150,{n:'Zauntor',s:true,h:1.2,tool:'axe',drop:['zauntor10',1],c:'#9a6a3a',fence10:true,gate10:0});
defT(151,{n:'Zauntor (offen)',s:false,h:1.2,tool:'axe',drop:['zauntor10',1],c:'#9a6a3a',fence10:true,gate10:1});
defT(152,{n:'Radio',s:false,h:0.8,tool:'hand',drop:['radio10',1],c:'#7a5a3a'}); NEEDS_FLOOR.add(152);
// ---------- Pixel-Art der Kacheln ----------
SINGLE9[134]=()=>{ const [c,g]=cv9(16,16); for(let y=0;y<16;y++){ R9(g,(y%4<2)?'#d8b070':'#b08850',7,y,2,1); R9(g,'#7a5a30',9,y,1,1); R9(g,(y%4===1)?'#f0d090':'#c8a060',6,y,1,1); } return c; };
function cropArt10(k,s){ const [c,g]=cv9(16,16); const st='#5a9a2a', st2='#3e7a1e';
  if(k==='weizen'){ const h=[3,7,11,13][s]; for(const x of [3,7,11]){ R9(g,st2,x,16-h,1,h); R9(g,st,x+1,16-h+1,1,h-1); if(s>=2){ const col=s===3?'#f0c850':'#a8c850'; R9(g,col,x-1,16-h-2,3,4); R9(g,s===3?'#c89a28':'#88a838',x,16-h-3,1,2); } } }
  else { const h=[3,5,7,8][s]; for(const x of [4,10]){ R9(g,st,x,16-h,2,h); R9(g,st2,x-2,16-h+1,2,2); R9(g,st2,x+2,16-h,2,2); if(s===3) R9(g,k==='karotte'?'#ff8a20':'#c8a060',x,14,2,2); } if(s===3&&k==='kartoffel'){ R9(g,'#f0f0c0',5,9,1,1); R9(g,'#f0f0c0',11,8,1,1); } }
  return outline9(c,'#1e3a10'); }
for(const k in CROPS10) for(let s=0;s<4;s++) SINGLE9[CROPS10[k].b+s]=()=>cropArt10(k,s);
SINGLE9[149]=()=>{ const [c,g]=cv9(16,16); R9(g,'#8a5a30',2,1,4,15); R9(g,'#8a5a30',10,1,4,15); R9(g,'#b07a44',2,1,1,15); R9(g,'#b07a44',10,1,1,15); R9(g,'#a06a38',0,4,16,3); R9(g,'#a06a38',0,10,16,3); R9(g,'#c8925a',0,4,16,1); R9(g,'#c8925a',0,10,16,1); return outline9(c,'#3a2410'); };
SINGLE9[150]=()=>{ const [c,g]=cv9(16,16); R9(g,'#8a5a30',1,1,3,15); R9(g,'#8a5a30',12,1,3,15); R9(g,'#a06a38',1,3,14,3); R9(g,'#a06a38',1,11,14,3); for(let i=0;i<8;i++) R9(g,'#a06a38',3+i,12-i,2,2); R9(g,'#d0d0d0',11,7,2,2); return outline9(c,'#3a2410'); };
SINGLE9[151]=()=>{ const [c,g]=cv9(16,16); R9(g,'#8a5a30',1,1,3,15); R9(g,'#a06a38',4,3,3,11); R9(g,'#c8925a',4,3,1,11); return outline9(c,'#3a2410'); };
SINGLE9[152]=()=>{ const [c,g]=cv9(16,16); R9(g,'#7a4a2a',1,6,14,10); R9(g,'#9a6a3a',1,6,14,2); R9(g,'#2a2a2a',3,9,6,5); for(let y=9;y<14;y+=2) R9(g,'#555',3,y,6,1); R9(g,'#e0c060',10,9,4,2); R9(g,'#444',11,12,2,2); R9(g,'#888',12,1,1,5); R9(g,'#bbb',12,1,1,1); const on=G.w&&G.w.feat&&G.w.feat.radio10; return outline9(c,'#1a1008'); };
// ---------- Gegenstände ----------
const II10=(id,o)=>I(id,o);
II10('seil10',{n:'Seil',type:'block',tile:134,st:250,ic:'fiber',col:'#c8a060',d:'Zum Hochklettern und Abseilen. Auf ein Seil gesetzt, verlängert es das Seil nach unten.'});
II10('seilrolle10',{n:'Seilrolle',type:'coil10',st:30,ic:'fiber',col:'#d8b070',d:'Werfen: rollt 10 Seile nach unten ab – perfekt zum Abseilen in Schächte.'});
II10('gartenhacke10',{n:'Gartenhacke',type:'hoe10',st:1,ic:'pick',col:'#8a6a3a',d:'Gras oder Erde zu Ackerboden umgraben (antippen).'});
II10('giesskanne10',{n:'Gießkanne',type:'can10',st:1,ic:'bottle',col:'#6aa0c8',d:'Ackerboden gießen: Pflanzen wachsen doppelt so schnell.'});
II10('weizensamen10',{n:'Weizensamen',type:'seed10',crop:'weizen',st:99,ic:'ore',col:'#c8b060',d:'Auf Ackerboden säen. Hühner lieben Samen. Findest du im hohen Gras.'});
II10('weizen10',{n:'Weizen',st:99,ic:'fiber',col:'#f0c850',d:'Zu Brot backen – oder Kühe und Schafe damit füttern.'});
II10('karotte10',{n:'Karotte',type:'food',crop:'karotte',st:99,ic:'food',col:'#ff8a20',food:{hu:9,th:2},d:'Essen oder auf Ackerboden pflanzen. Schweine lieben Karotten.'});
II10('kartoffel10',{n:'Kartoffel',type:'food',crop:'kartoffel',st:99,ic:'food',col:'#c8a060',food:{hu:6},d:'Roh mäßig – im Feuer gebacken lecker. Auf Ackerboden pflanzen.'});
II10('brot10',{n:'Brot',type:'food',st:20,ic:'food',col:'#c8883a',food:{hu:30},meal10:240,d:'Macht satt (Satt-Bonus).'});
II10('ofenkartoffel10',{n:'Ofenkartoffel',type:'food',st:20,ic:'food',col:'#a8783a',food:{hu:26,hp:4},meal10:200});
II10('ei10',{n:'Ei',st:16,ic:'food',col:'#f4ecd8',d:'Von deinen Hühnern. Braten oder backen.'});
II10('spiegelei10',{n:'Spiegelei',type:'food',st:20,ic:'food',col:'#ffe082',food:{hu:18,hp:3}});
II10('milchflasche10',{n:'Flasche Milch',type:'food',st:10,ic:'bottle',col:'#f8f8f0',food:{th:22,hu:6,hp:2},d:'Frisch gemolken.'});
II10('kuchen10',{n:'Bauernkuchen',type:'food',st:10,ic:'food',col:'#f0c0a0',food:{hu:45,th:5,hp:10},meal10:480,d:'Großer Satt-Bonus (8 Min.).'});
II10('wolle10',{n:'Wolle',st:99,ic:'cloth',col:'#f4f0e8',d:'Vom Schaf. Wird zu Stoff verarbeitet.'});
II10('schere10',{n:'Schafschere',type:'shear10',st:1,ic:'pick',col:'#c0c0c0',d:'Schafe scheren (an ein Schaf gehen und benutzen).'});
II10('holzzaun10',{n:'Holzzaun',type:'block',tile:149,st:99,ic:'ore',col:'#a06a38',d:'Tiere kommen nicht darüber. Du schon.'});
II10('zauntor10',{n:'Zauntor',type:'block',tile:150,st:20,ic:'ore',col:'#a06a38',d:'Antippen zum Öffnen und Schließen.'});
II10('radio10',{n:'Radio',type:'block',tile:152,st:5,ic:'radio',col:'#7a4a2a',d:'Aufstellen und antippen: 4 Sender. Läuft im Hintergrund, solange du in der Nähe bist.'});
II10('kescher10',{n:'Kescher',type:'net10',st:1,ic:'pick',col:'#c8c8a0',d:'Kleintiere fangen (Eichhörnchen, Vögel, Frösche, Schmetterlinge, Hasen).'});
const CRIT10={hase:'k_hase',eichhorn:'k_eichhorn',vogel:'k_vogel',frosch10:'k_frosch10',falter:'k_falter'};
II10('k_hase',{n:'Hase (gefangen)',type:'crit10',mob:'hase',st:10,ic:'food',col:'#c8b090',d:'Benutzen: freilassen. Oder in ein Tierglas setzen.'});
II10('k_eichhorn',{n:'Eichhörnchen (gefangen)',type:'crit10',mob:'eichhorn',st:10,ic:'food',col:'#c45a22',d:'Benutzen: freilassen.'});
II10('k_vogel',{n:'Spatz (gefangen)',type:'crit10',mob:'vogel',st:10,ic:'feather',col:'#a87a5a',d:'Benutzen: freilassen.'});
II10('k_frosch10',{n:'Laubfrosch (gefangen)',type:'crit10',mob:'frosch10',st:10,ic:'food',col:'#5aa83a',d:'Benutzen: freilassen.'});
II10('k_falter',{n:'Schmetterling (gefangen)',type:'crit10',mob:'falter',st:10,ic:'feather',col:'#ff9a20',d:'Benutzen: freilassen.'});
RECIPES.push({o:'seil10',n:5,i:{faser:3},at:'hand'},{o:'seilrolle10',i:{seil10:10},at:'hand'},{o:'gartenhacke10',i:{holz:3,steinchen:2},at:'werkbank'},{o:'giesskanne10',i:{eisen:2,schrott:1},at:'werkbank'},
 {o:'schere10',i:{eisen:2},at:'werkbank'},{o:'kescher10',i:{holz:2,faser:6},at:'werkbank'},{o:'holzzaun10',n:4,i:{holz:2},at:'werkbank'},{o:'zauntor10',i:{holz:3},at:'werkbank'},
 {o:'radio10',i:{schrott:4,kabel:1,elektronik:1},at:'werkbank'},{o:'brot10',i:{weizen10:3},at:'feuer'},{o:'ofenkartoffel10',i:{kartoffel10:1},at:'feuer'},{o:'spiegelei10',i:{ei10:1},at:'feuer'},
 {o:'kuchen10',i:{weizen10:3,ei10:1,milchflasche10:1},at:'feuer'},{o:'stoff',i:{wolle10:2},at:'werkbank'},{o:'weizensamen10',n:2,i:{weizen10:1},at:'hand'});
for(const r of RECIPES) if(r.i&&r.i.steinchen&&!ITEMS.steinchen){ delete r.i.steinchen; r.i.stein=2; }
// Händler
try{ NPCS.willi.trade.push(['weizensamen10',5,6],['kartoffel10',3,6],['karotte10',3,6],['gartenhacke10',1,15],['giesskanne10',1,18],['kescher10',1,12],['schere10',1,14]);
  NPCS.uschi.trade.push(['radio10',1,40],['seil10',20,10],['seilrolle10',1,12],['brot10',2,10]); NPCS.funker.trade.push(['radio10',1,35]); NPCS.gerda.trade=NPCS.gerda.trade||[]; NPCS.gerda.trade.push(['seil10',10,6]); }catch(e){}
// Icons (eigene Pixel-Art)
const ICO10={
 seil10:g=>{ for(let i=0;i<12;i++){ R9(g,i%3?'#c8a060':'#e8c888',3+i,13-i,2,2); } R9(g,'#7a5a30',13,2,2,2); },
 seilrolle10:g=>{ g.fillStyle='#7a5a30'; g.beginPath(); g.arc(8,8,6.5,0,7); g.fill(); g.fillStyle='#d8b070'; g.beginPath(); g.arc(8,8,5.5,0,7); g.fill(); g.fillStyle='#b08850'; g.beginPath(); g.arc(8,8,3.4,0,7); g.fill(); g.fillStyle='#5a3a1a'; g.beginPath(); g.arc(8,8,1.6,0,7); g.fill(); R9(g,'#e8c888',12,11,3,2); },
 gartenhacke10:g=>{ for(let i=0;i<11;i++) R9(g,'#8a5a30',3+i,13-i,2,2); R9(g,'#9aa4ac',10,1,5,3); R9(g,'#d0d8e0',10,1,5,1); R9(g,'#6a747c',13,4,2,2); },
 giesskanne10:g=>{ R9(g,'#5a8ab0',3,6,8,8); R9(g,'#8ab8d8',3,6,8,2); R9(g,'#3a6a90',10,8,5,2); R9(g,'#3a6a90',14,6,2,2); R9(g,'#5a8ab0',1,7,2,5); R9(g,'#9ad0ff',15,5,1,1); },
 weizensamen10:g=>{ for(const [x,y] of [[4,6],[8,4],[11,8],[6,10],[10,12],[3,12]]){ R9(g,'#c8a050',x,y,3,2); R9(g,'#f0d080',x,y,1,1); } },
 weizen10:g=>{ for(const x of [5,8,11]){ R9(g,'#a88a30',x,6,1,9); R9(g,'#f0c850',x-1,1,3,6); R9(g,'#c89a28',x,2,1,4); } R9(g,'#8a6a20',4,11,9,2); },
 karotte10:g=>{ for(let i=0;i<8;i++) R9(g,i<2?'#ffa040':'#ff8a20',5+i,4+i,4-Math.floor(i/3),2); R9(g,'#5aa83a',3,1,3,4); R9(g,'#3e8a2a',5,0,2,3); R9(g,'#c86010',8,9,1,1); },
 kartoffel10:g=>{ g.fillStyle='#b8905a'; g.beginPath(); g.ellipse(8,9,6,4.5,0.3,0,7); g.fill(); R9(g,'#d8b07a',5,6,4,2); R9(g,'#7a5a30',7,9,1,1); R9(g,'#7a5a30',11,10,1,1); },
 brot10:g=>{ g.fillStyle='#a8682a'; g.beginPath(); g.ellipse(8,9,7,4.5,0,0,7); g.fill(); R9(g,'#d8984a',3,6,10,2); for(const x of [5,8,11]) R9(g,'#f0c888',x,6,1,3); },
 ofenkartoffel10:g=>{ g.fillStyle='#8a5a2a'; g.beginPath(); g.ellipse(8,10,6,4,0,0,7); g.fill(); R9(g,'#ffe8a0',5,7,6,3); R9(g,'#fff8d8',7,7,2,1); R9(g,'#5aa83a',8,6,2,1); },
 ei10:g=>{ g.fillStyle='#f4ecd8'; g.beginPath(); g.ellipse(8,9,4.5,5.5,0,0,7); g.fill(); R9(g,'#ffffff',6,5,2,2); R9(g,'#d8ccb0',10,11,1,2); },
 spiegelei10:g=>{ g.fillStyle='#ffffff'; g.beginPath(); g.ellipse(8,9,6.5,5,0,0,7); g.fill(); g.fillStyle='#ffc020'; g.beginPath(); g.arc(8,8,2.6,0,7); g.fill(); R9(g,'#fff0a0',7,7,1,1); },
 milchflasche10:g=>{ R9(g,'#e8f0f8',5,4,6,11); R9(g,'#ffffff',5,7,6,8); R9(g,'#c8d8e8',6,1,4,3); R9(g,'#4a8ad8',5,9,6,2); R9(g,'#ffffff',6,8,1,5); },
 kuchen10:g=>{ R9(g,'#c88a4a',2,8,12,6); R9(g,'#fff0f4',2,6,12,3); R9(g,'#e03050',4,4,2,2); R9(g,'#e03050',10,4,2,2); R9(g,'#a86a3a',2,12,12,2); },
 wolle10:g=>{ g.fillStyle='#f4f0e8'; for(const [x,y,r] of [[6,8,4],[10,7,4],[8,11,4],[11,11,3]]){ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); } R9(g,'#d8d0c0',9,12,3,1); },
 schere10:g=>{ R9(g,'#c0c8d0',7,2,2,8); R9(g,'#e0e8f0',7,2,1,8); R9(g,'#a0a8b0',9,3,2,7); g.strokeStyle='#c03030'; g.lineWidth=1.5; g.beginPath(); g.arc(6,12,2.2,0,7); g.stroke(); g.beginPath(); g.arc(11,12,2.2,0,7); g.stroke(); },
 holzzaun10:g=>{ R9(g,'#8a5a30',3,2,3,13); R9(g,'#8a5a30',10,2,3,13); R9(g,'#b07a44',1,5,14,2); R9(g,'#b07a44',1,10,14,2); },
 zauntor10:g=>{ R9(g,'#8a5a30',2,2,3,13); R9(g,'#8a5a30',11,2,3,13); R9(g,'#b07a44',2,4,12,2); R9(g,'#b07a44',2,11,12,2); for(let i=0;i<6;i++) R9(g,'#b07a44',4+i,10-i,2,2); },
 radio10:g=>{ R9(g,'#7a4a2a',1,5,14,10); R9(g,'#9a6a3a',1,5,14,2); R9(g,'#2a2a2a',3,8,6,5); R9(g,'#e0c060',10,8,4,2); R9(g,'#999',12,0,1,5); },
 kescher10:g=>{ for(let i=0;i<9;i++) R9(g,'#8a5a30',2+i,14-i,2,2); g.strokeStyle='#e8e8d0'; g.lineWidth=1; g.beginPath(); g.arc(11,5,4,0,7); g.stroke(); R9(g,'rgba(232,232,208,0.45)',8,3,6,5); },
 baumsamen10:g=>{ g.fillStyle='#8a5a2a'; g.beginPath(); g.ellipse(8,10,4,4.5,0,0,7); g.fill(); R9(g,'#5a3a1a',5,5,6,3); R9(g,'#a87a4a',6,8,2,2); R9(g,'#5aa83a',8,2,2,3); },
 apfel10:g=>{ g.fillStyle='#d82a20'; g.beginPath(); g.arc(8,9,5.5,0,7); g.fill(); R9(g,'#ff6a5a',5,6,2,2); R9(g,'#5a3a1a',8,2,1,3); R9(g,'#5aa83a',9,2,3,2); }};
function critIcon10(t){ return g=>{ const S=A9[t]; const c=S&&(S.idle&&S.idle[0]||S.walk&&S.walk[0]); if(c&&c.cv){ const w=c.cv.width,h=c.cv.height; const s=Math.min(14/w,14/h); g.drawImage(c.cv,0,0,w,h,Math.round(8-w*s/2),Math.round(15-h*s),Math.round(w*s),Math.round(h*s)); return true; } return false; }; }
(function paint10(){ if(!GFX.icons||!GFX.icons.hand||A9n<A9tot){ setTimeout(paint10,300); return; } const P=(id,fn)=>{ let c=GFX.icons[id]; if(!c){ c=mkCanvas(16,16); GFX.icons[id]=c; } const g=c.getContext('2d'); g.clearRect(0,0,16,16); g.imageSmoothingEnabled=false; fn(g); GFX.iconURL[id]=c.toDataURL(); };
  for(const id in ICO10) if(ITEMS[id]) P(id,ICO10[id]); for(const t in CRIT10) P(CRIT10[t],critIcon10(t)); try{ UI.refreshHot&&UI.refreshHot(); }catch(e){} })();
// Ackerboden-Texturen (Furchen), trocken/gegossen
function soilTex10(wet){ return [0,1,2,3].map(v=>{ const c=mkCanvas(T,T), g=c.getContext('2d'); const r=rngSeed(4100+v*17+(wet?7:0)); const b=wet?'#4a301c':'#6e4a2c', hi=wet?'#5e4028':'#8a5e3a', dk=wet?'#2e1c0e':'#4a2e18';
  g.fillStyle=b; g.fillRect(0,0,T,T); for(const y of [1,6,11]){ g.fillStyle=hi; g.fillRect(0,y,T,2); g.fillStyle=dk; g.fillRect(0,y+2,T,1); }
  for(let i=0;i<14;i++){ g.fillStyle=r()<0.5?dk:hi; g.fillRect(r()*T|0,r()*T|0,1,1); } if(wet){ g.fillStyle='rgba(120,180,255,0.18)'; g.fillRect(0,0,T,T); g.fillStyle='rgba(180,220,255,0.35)'; g.fillRect(r()*12|0,1,2,1); } g.fillStyle=dk; g.fillRect(0,0,T,1); return c; }); }
function texSet10(){ GFX.tiles[135]=soilTex10(false); GFX.tiles[136]=soilTex10(true); }
{ const _b10=buildTileTex; buildTileTex=function(){ _b10(); texSet10(); }; if(GFX.tiles&&GFX.tiles[1]) texSet10(); }
