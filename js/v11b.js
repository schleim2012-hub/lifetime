// Lifetime 1.1 – Teil B: 12 neue Heft-Reihen (wie 7 Days to Die): Sprung, Fallen, Ausdauer, Vorrat, Fallen, Feilschen, Heilung,
// Koch-Rezepte, Strom-Rezepte, Bau-Reichweite, Tüftler, Landwirtschaft – mit Lesefortschritt und Belohnungen
'use strict';
const MAGS11={
 hupf11:{n:'Hüpf-Kurier',col:'#3a9ad8',d:'+5% Sprunghöhe je Ausgabe',full:'Komplett: weitere +10% Sprunghöhe'},
 fall11:{n:'Fallobst-Revue',col:'#d8703a',d:'Je Ausgabe 1 Block tiefer fallen ohne Schaden',full:'Komplett: noch 4 Blöcke mehr'},
 puste11:{n:'Puste-Post',col:'#e8c83a',d:'+6% maximale Ausdauer je Ausgabe',full:'Komplett: Sprinten kostet 15% weniger'},
 vorrat11:{n:'Durststrecken-Digest',col:'#5ab0c8',d:'Hunger & Durst −4% je Ausgabe',full:'Komplett: weitere −10%'},
 fallen11:{n:'Fallensteller-Fibel',col:'#7a5a3a',d:'Fallen & Stacheln +10% Schaden je Ausgabe',full:'Komplett: weitere +25% Fallenschaden'},
 feilsch11:{n:'Feilsch-Fuchs',col:'#c8a040',d:'Händlerpreise −3% je Ausgabe',full:'Komplett: weitere −10%'},
 pflaster11:{n:'Pflaster-Post',col:'#e05a6a',d:'Verbände & Medizin heilen +10% je Ausgabe',full:'Komplett: langsame Selbstheilung'},
 koch11:{n:'Lagerfeuer-Gourmet',col:'#c8602a',d:'Jede Ausgabe schaltet ein Kochrezept frei',full:'Komplett: Festtagsbraten (riesiger Satt-Bonus)',iss:['Rezept: Pilzpfanne','Rezept: Grillspieß','Rezept: Kartoffelsuppe','Rezept: Apfelkuchen','Rezept: Festtagsbraten']},
 volt11:{n:'Volt-Rundschau',col:'#5a8ae8',d:'Jede Ausgabe schaltet ein Strom-/Lichtgerät frei',full:'Komplett: Heizstrahler',iss:['Bauplan: Solarlampe','Bauplan: Lichterkette','Bauplan: Flutlicht','Bauplan: Neonschild','Bauplan: Heizstrahler']},
 bau11:{n:'Baumarkt-Blatt',col:'#8a8a94',d:'+0,4 Blöcke Bau-/Abbau-Reichweite je Ausgabe',full:'Komplett: noch +1 Block Reichweite'},
 tueftler11:{n:'Tüftler-Taschenbuch',col:'#6a9a5a',d:'+4% Chance, beim Herstellen Material zu sparen',full:'Komplett: weitere +10%'},
 land11:{n:'Landlust & Mistgabel',col:'#5aa83a',d:'Pflanzen & Setzlinge wachsen 8% schneller je Ausgabe',full:'Komplett: weitere +20%'},
};
Object.assign(MAGS,MAGS11);
for(const k in MAGS11) for(let i=1;i<=5;i++){ const M=MAGS11[k]; I('heft_'+k+i,{n:`${M.n} Nr. ${i}`,type:'book',ic:'book',col:M.col,st:5,mag:k,issue:i,d:`Heft zum Lesen. ${M.iss?M.iss[i-1]+'. ':''}${M.d}. ${M.full}.`}); }
for(const t of ['haus','tresor','dach','wrack','buero']) if(LOOT[t]) for(const k in MAGS11) for(let i=1;i<=5;i++) LOOT[t].push(['heft_'+k+i,1,1,(t==='tresor'?0.25:0.04)/5]);
if(typeof SELL!=='undefined') for(const k in MAGS11) for(let i=1;i<=5;i++) SELL.push(['heft_'+k+i,4]);
function mN11(k){ return magCount(k); } function mF11(k){ return magCount(k)>=5; }
// ---- Wirkungen ----
const _upd11b=updatePlayer; updatePlayer=function(dt){ const P=G.player; if(!P) return _upd11b(dt);
  const wasG=P.onGround, jp=INPUT.jumpPressed; const fb=mN11('fall11')+(mF11('fall11')?4:0); let f0=null; if(fb&&!P.onGround){ f0=P.fallY+fb*T; P.fallY=f0; }
  _upd11b(dt);
  if(f0!=null&&P.fallY===f0) P.fallY-=fb*T;
  const jb=mN11('hupf11')*0.05+(mF11('hupf11')?0.1:0); if(jb&&jp&&wasG&&P.vy<-200) P.vy*=Math.sqrt(1+jb*2); };
const _maxStam11=maxStam; maxStam=function(){ return Math.round(_maxStam11()*(1+mN11('puste11')*0.06)); };
const _stamUse11=SKILLFX.stamUse; SKILLFX.stamUse=function(){ return _stamUse11()*(mF11('puste11')?0.85:1); };
const _hunger11=SKILLFX.hunger; SKILLFX.hunger=function(){ return _hunger11()*(1-mN11('vorrat11')*0.04)*(mF11('vorrat11')?0.9:1); };
const _price11=SKILLFX.price; SKILLFX.price=function(p){ return Math.max(1,Math.round(_price11(p)*(1-mN11('feilsch11')*0.03-(mF11('feilsch11')?0.1:0)))); };
const _save11=SKILLFX.save; SKILLFX.save=function(){ return _save11()+mN11('tueftler11')*0.04+(mF11('tueftler11')?0.1:0); };
const _reach11=reachOK; reachOK=function(tx,ty,r){ if(typeof r!=="number") return _reach11(tx,ty,r); return _reach11(tx,ty,r+mN11('bau11')*0.4+(mF11('bau11')?1:0)); };
const _hurtMob11b=hurtMob; hurtMob=function(e,dmg,src,kb){ if(src==null&&e&&e.trapT===0.6&&typeof dmg==='number') dmg*=1+mN11('fallen11')*0.1+(mF11('fallen11')?0.25:0); return _hurtMob11b(e,dmg,src,kb); };
const _eat11=eat; eat=function(id){ const P=G.player; const d=ITEMS[id]; const f=d&&d.food; const hp0=P.hp; _eat11(id); const n=mN11('pflaster11'); if(n&&f&&f.hp>0&&!f.hu&&P.hp>hp0){ P.hp=Math.min(maxHp(),P.hp+f.hp*0.1*n); } };
if(typeof growCrops10==='function'){ const _gc=growCrops10; growCrops10=function(dt){ return _gc(dt*(1+mN11('land11')*0.08+(mF11('land11')?0.2:0))); }; }
if(typeof growSap10==='function'){ const _gs=growSap10; growSap10=function(dt){ return _gs(dt*(1+mN11('land11')*0.08+(mF11('land11')?0.2:0))); }; }
const _update11b=update; update=function(dt){ _update11b(dt); const P=G.player; if(G.state==='play'&&P&&!P.dead&&mF11('pflaster11')&&P.hp<maxHp()&&P.hu>20&&P.th>20) P.hp=Math.min(maxHp(),P.hp+dt*0.25); };
// ---- Koch-Rezepte (Lagerfeuer-Gourmet) ----
const KOCH11=[['pilzpfanne11','Pilzpfanne',{leuchtpilz:2,fleisch:1},{hu:35,hp:12},'#8a6a4a',0],['grillspiess11','Grillspieß',{fleisch_roh:2,karotte10:1},{hu:40,hp:8},'#a0502a',0],['kartoffelsuppe11','Kartoffelsuppe',{kartoffel10:3,wasser:1},{hu:38,th:22,hp:5},'#d8b060',0],['apfelkuchen11','Apfelkuchen',{apfel10:3,weizen10:2,ei10:1},{hu:45,hp:15},'#c8803a',480],['festbraten11','Festtagsbraten',{fleisch_roh:4,kartoffel10:2,karotte10:2},{hu:80,th:10,hp:40},'#8a3a1a',900]];
KOCH11.forEach(([id,n,ing,food,col,meal],i)=>{ I(id,{n,type:'food',ic:'meat',col,food,st:10,meal10:meal||undefined,d:`Aus „Lagerfeuer-Gourmet“ Nr. ${i+1}. Macht lange satt.`}); RECIPES.push({o:id,i:ing,at:'feuer',mag11:'heft_koch11'+(i+1)}); if(typeof SELL!=='undefined') SELL.push([id,6+i*3]); });
// ---- Strom-/Lichtgeräte (Volt-Rundschau) ----
const VOLT11=[[170,'solarlampe11','Solarlampe',{eisen:1,glas:1,elektronik:1},{light:0.95,lcol:'warm'},true],[171,'lichterkette11','Lichterkette',{kabel:2,glas:1},{light:0.6,lcol:'warm'},false],[172,'flutlicht11','Flutlicht',{eisen:2,glas:2,elektronik:2,kabel:2},{light:1.4,lcol:'warm'},true],[173,'neonschild11','Neonschild „OFFEN“',{glas:2,kabel:2,elektronik:1},{light:0.7,lcol:'blue'},false],[174,'heizstrahler11','Heizstrahler',{eisen:3,kabel:2,elektronik:2},{light:0.6,lcol:'warm',warm:1},true]];
VOLT11.forEach(([tid,id,n,ing,o,floor],i)=>{ defT(tid,Object.assign({n,s:false,h:0.8,tool:'hand',drop:[id,1],c:'#ccc'},o)); if(floor) NEEDS_FLOOR.add(tid); I(id,{n,type:'block',tile:tid,st:10,d:`Bauplan aus „Volt-Rundschau“ Nr. ${i+1}. Leuchtet ohne Kabel (Akku/Solar).`+(o.warm?' Wärmt wie ein Ofen.':'')}); RECIPES.push({o:id,i:ing,at:'werkbank',mag11:'heft_volt11'+(i+1)}); });
SINGLE9[170]=()=>{ const [c,g]=cv9(16,16); R9(g,'#4a4a52',7,6,2,10); R9(g,'#6a6a72',5,14,6,2); R9(g,'#2a3a5a',3,1,10,3); R9(g,'#5a7ab0',4,1,8,1); R9(g,'#fff4c0',5,4,6,2); R9(g,'#ffd870',6,5,4,1); return outline9(c,'#101014'); };
SINGLE9[171]=()=>{ const [c,g]=cv9(16,16); g.strokeStyle='#2a3a2a'; g.lineWidth=1; g.beginPath(); g.moveTo(0,3); g.quadraticCurveTo(8,9,16,3); g.stroke(); const cols=['#ff4a4a','#ffd84a','#4ad8ff','#7aff6a','#ff7ae0']; [[2,4],[5,6],[8,7],[11,6],[14,4]].forEach(([x,y],i)=>{ R9(g,cols[i],x,y,2,2); R9(g,'#fff',x,y,1,1); }); return c; };
SINGLE9[172]=()=>{ const [c,g]=cv9(16,16); R9(g,'#3a3a42',7,9,2,7); R9(g,'#5a5a62',4,14,8,2); R9(g,'#2a2a32',1,1,14,8); R9(g,'#4a4a52',1,1,14,1); R9(g,'#fffbe0',2,2,12,6); R9(g,'#fff0a0',3,3,10,4); for(let x=3;x<14;x+=3) R9(g,'#e8d890',x,2,1,6); return outline9(c,'#101014'); };
SINGLE9[173]=()=>{ const [c,g]=cv9(16,16); R9(g,'#1a1a22',0,3,16,10); R9(g,'#ff4ad8',1,4,14,1); R9(g,'#ff4ad8',1,11,14,1); const P=(x,y,w,h)=>R9(g,'#7af0ff',x,y,w,h); P(2,6,1,4); P(4,6,1,4); P(2,6,3,1); P(2,9,3,1); P(6,6,1,4); P(6,6,2,1); P(6,8,2,1); P(9,6,1,4); P(9,6,2,1); P(9,8,2,1); P(12,6,1,4); P(14,6,1,4); P(12,6,3,1); return c; };
SINGLE9[174]=()=>{ const [c,g]=cv9(16,16); R9(g,'#5a5a62',3,3,10,12); R9(g,'#8a8a94',3,3,10,1); for(let y=5;y<13;y+=2) R9(g,'#ff6a20',4,y,8,1); R9(g,'#ffd040',5,7,6,1); R9(g,'#3a3a42',4,15,2,1); R9(g,'#3a3a42',10,15,2,1); return outline9(c,'#101014'); };
const ICOV11={solarlampe11:170,lichterkette11:171,flutlicht11:172,neonschild11:173,heizstrahler11:174};
for(const id in ICOV11) ICO10[id]=g=>{ g.drawImage(furnImg9(ICOV11[id]),0,0); };
const foodIco11=(a,b,c)=>g=>{ g.fillStyle=a; g.beginPath(); g.ellipse(8,10,6.5,4.5,0,0,7); g.fill(); R9(g,b,3,7,10,3); R9(g,c,5,6,3,2); R9(g,c,9,7,2,2); };
ICO10.pilzpfanne11=g=>{ R9(g,'#3a3a42',1,9,12,4); R9(g,'#5a5a62',1,9,12,1); R9(g,'#2a2a2a',12,10,4,1); R9(g,'#5ab0ff',3,7,3,2); R9(g,'#c87a4a',7,7,3,2); R9(g,'#5ab0ff',9,6,2,2); };
ICO10.grillspiess11=g=>{ for(let i=0;i<14;i++) R9(g,'#c8b080',1+i,14-i,1,1); [[3,10],[6,7],[9,4]].forEach(([x,y],i)=>{ R9(g,i===1?'#ff8a20':'#8a3a1a',x,y,4,4); R9(g,'#c86a3a',x,y,2,1); }); };
ICO10.kartoffelsuppe11=g=>{ R9(g,'#e8e0d0',2,7,12,6); R9(g,'#c8c0b0',3,12,10,2); R9(g,'#d8b060',3,7,10,2); R9(g,'#f0d890',5,7,3,1); R9(g,'#5aa83a',9,7,2,1); R9(g,'#fff',6,3,1,3); R9(g,'#fff',9,2,1,3); };
ICO10.apfelkuchen11=foodIco11('#c8803a','#e8b060','#a0402a');
ICO10.festbraten11=g=>{ R9(g,'#e8e8e8',0,12,16,3); g.fillStyle='#8a3a1a'; g.beginPath(); g.ellipse(8,9,6.5,4.5,0,0,7); g.fill(); R9(g,'#c8602a',4,6,6,2); R9(g,'#f0e8d0',13,4,2,5); R9(g,'#ff8a20',2,12,2,2); R9(g,'#5aa83a',11,12,3,1); };
// ---- Skills-Seite: Zähler & Belohnungen pro Ausgabe ----
const _renderSkills11=UI.renderSkills; UI.renderSkills=function(){ _renderSkills11.call(UI); const tot=Object.keys(MAGS).length*5; const pb=$('pbody'); if(!pb) return;
  pb.querySelectorAll('.sksm,.skcat small').forEach(el=>{ el.innerHTML=el.innerHTML.replace(/\/25\b/,'/'+tot); });
  const k=MAGS[UI.skP]?UI.skP:null; if(k&&MAGS[k].iss){ pb.querySelectorAll('.ranks .rk').forEach((el,i)=>{ el.innerHTML+=` <small style="opacity:.8">· ${MAGS[k].iss[i]}</small>`; }); } };
// Lesen: bei Rezept-Heften Belohnung nennen
const _readBook11b=readBook; readBook=function(id){ const d=ITEMS[id]; const had=G.player.books&&G.player.books[id]; _readBook11b(id); if(d&&d.mag&&!had&&G.player.books[id]&&MAGS[d.mag]&&MAGS[d.mag].iss) msg('Neu freigeschaltet: '+MAGS[d.mag].iss[d.issue-1],'#b9f6ca'); };
// Heft-Icons der neuen Reihen (Buch-Grafik, eingefärbt)
for(const k in MAGS11) for(let i=1;i<=5;i++){ const id='heft_'+k+i; ICO10[id]=g=>{ const img=(typeof ARTI!=='undefined'&&ARTI.icons&&ARTI.icons._book)||null; g.imageSmoothingEnabled=false; if(img&&img.complete&&img.naturalWidth) g.drawImage(img,0,0); else if(GFX.icons.heft_schrauber1) g.drawImage(GFX.icons.heft_schrauber1,0,0); g.globalCompositeOperation='source-atop'; g.fillStyle=MAGS11[k].col; g.globalAlpha=0.45; g.fillRect(0,0,16,16); g.globalAlpha=1; g.globalCompositeOperation='source-over'; g.fillStyle='#fff'; g.font='bold 6px monospace'; g.fillText(String(i),11,15); }; }
function paintHefte11(){ if(!GFX.icons||!GFX.icons.hand) return false; for(const k in MAGS11) for(let i=1;i<=5;i++){ const id='heft_'+k+i; let c=GFX.icons[id]; if(!c||c===GFX.icons.heft_schrauber1){ c=mkCanvas(16,16); GFX.icons[id]=c; } const g=c.getContext('2d'); g.clearRect(0,0,16,16); ICO10[id](g); GFX.iconURL[id]=c.toDataURL(); } return true; }
(function w11(){ if(!paintHefte11()) setTimeout(w11,300); else setTimeout(paintHefte11,1500); })();
const _buildIcons11=buildIcons; buildIcons=function(){ const r=_buildIcons11.apply(this,arguments); setTimeout(paintHefte11,0); return r; };
