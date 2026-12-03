// Lifetime 1.0 – Teil F: weitere Terraria-Kernmechaniken – Enterhaken, Heimkompass, Kräuter & Tränke, Gemütliches Lagerfeuer, Wohnungs-Check
'use strict';
// ================= Kräuter (wachsen wild, blühen, Samen) =================
const HERB10={sonnenkraut:{b:156,n:'Sonnenkraut',bio:['wald','kiefer'],col:['#5aa83a','#ffd23a']},frostminze:{b:158,n:'Frostminze',bio:['schnee'],col:['#4aa8a0','#c8f0ff']},wuestendorn:{b:160,n:'Wüstendorn',bio:['wueste','oedland','verbrannt'],col:['#8a9a3a','#ff6a8a']}};
for(const k in HERB10){ const h=HERB10[k]; defT(h.b,{n:h.n,s:false,h:0.2,tool:'hand',drop:[k+'_samen10',1],c:h.col[0],herb10:k,stage:0}); defT(h.b+1,{n:h.n+' (blüht)',s:false,h:0.2,tool:'hand',drop:[k+'10',1],c:h.col[1],herb10:k,stage:1,light:k==='frostminze'?0.25:0}); NEEDS_FLOOR.add(h.b); NEEDS_FLOOR.add(h.b+1);
  I(k+'10',{n:h.n,st:99,ic:'fiber',col:h.col[1],d:'Kraut für Tränke (Chemiestation).'}); I(k+'_samen10',{n:h.n+'-Samen',type:'seed10',herb:k,st:99,ic:'ore',col:h.col[0],d:'Auf Gras, Sand, Schnee oder Ackerboden pflanzen.'});
  const art=(bloom)=>()=>{ const [c,g]=cv9(16,16); const [a,b]=h.col; R9(g,a,7,8,2,8); R9(g,a,4,10,3,2); R9(g,a,9,9,3,2); R9(g,shade(a,0.7),5,12,2,2); R9(g,shade(a,0.7),10,11,2,2); if(bloom){ R9(g,b,5,3,6,5); R9(g,shade(b,1.2),6,4,2,2); R9(g,shade(b,0.7),8,6,3,2); if(k==='wuestendorn'){ R9(g,'#c8e04a',3,6,2,1); R9(g,'#c8e04a',11,6,2,1); } } else { R9(g,a,6,5,4,4); R9(g,shade(a,1.25),6,5,2,2); } return outline9(c,shade(a,0.35)); };
  SINGLE9[h.b]=art(false); SINGLE9[h.b+1]=art(true); }
function herbTick10(dt){ const w=G.w, P=G.player; const f=w.feat; f.herbT10=f.herbT10||{}; const H=f.herbT10; const px=Math.floor(P.x/T), py=Math.floor(P.y/T);
  for(let x=Math.max(1,px-90);x<=Math.min(w.W-2,px+90);x++) for(let y=Math.max(1,py-60);y<=Math.min(w.H-2,py+60);y++){ const t=w.tiles[y*w.W+x]; const d=TILES[t]; if(!d||!d.herb10||d.stage) continue; const k=x+','+y; const soil=tget(x,y+1); const fast=soil===135||soil===136?2:1;
    if(d.herb10==='sonnenkraut'&&isNight()) continue; H[k]=(H[k]==null?150+Math.random()*120:H[k])-dt*fast; if(H[k]<=0){ w.tiles[y*w.W+x]=t+1; delete H[k]; } } }
function herbGen10(){ const w=G.w, f=w.feat; if(f.herbGen10) return; f.herbGen10=1; const R=rngSeed((w.seed||3)*13+5); for(let x=8;x<w.W-8;x+=10+(R()*22|0)){ const b=biomeAt(x); let k=null; for(const h in HERB10) if(HERB10[h].bio.includes(b)) k=h; if(!k) continue; const s=w.sky[x]; const gt=w.tiles[s*w.W+x]; if(!TILES[gt]||!TILES[gt].s) continue; const a=w.tiles[(s-1)*w.W+x]; if(a!==0&&a!==35) continue; w.tiles[(s-1)*w.W+x]=HERB10[k].b+(R()<0.5?1:0); } }
const _breakTile10f=breakTile; breakTile=function(tx,ty,byP){ const d=TILES[tget(tx,ty)]; if(d&&d.herb10){ const k=d.herb10; tset(tx,ty,0); if(d.stage){ spawnDrop(k+'10',1+(Math.random()<0.4?1:0),tx*T+8,ty*T+8); spawnDrop(k+'_samen10',1+(Math.random()*3|0),tx*T+8,ty*T+8); } else if(Math.random()<0.5) spawnDrop(k+'_samen10',1,tx*T+8,ty*T+8); partBurst(tx*T+8,ty*T+10,d.c,6,60); return; } return _breakTile10f(tx,ty,byP); };
// Kräutersamen pflanzen (auf natürlichem Boden)
const _useHeld10f=useHeld; useHeld=function(dt,wx,wy,fresh){ const P=G.player; const id=heldItem(); const d=ITEMS[id]||{};
  if(d.herb){ if(P.cd>0) return; const a=aimTile10(wx,wy,true); let x=a.x, y=a.y; if(tget(x,y)===0||tget(x,y)===35){ y++; } const g=tget(x,y); if(!TILES[g]||!TILES[g].s||![1,2,4,82,135,136,125].includes(g)&&!(TILES[g].n||'').match(/Schnee|Sand/)) { if(fresh) msg('Kräuter brauchen Erde, Gras, Sand oder Schnee.','#ffcc80'); return; } if(![0,35].includes(tget(x,y-1))||!reachOK(x,y-1,5.5)) return; tset(x,y-1,HERB10[d.herb].b); removeItem(id,1); sfx('place'); P.cd=0.15; return; }
  if(d.type==='potion10'){ if(!fresh) return; drink10(id); return; }
  if(d.type==='hook10'){ if(fresh) hookFire10(wx,wy); return; }
  if(d.type==='home10'){ if(fresh) homeStart10(); return; }
  if(d.type==='house10'){ if(fresh){ const a=wx!=null?{x:Math.floor(wx/T),y:Math.floor(wy/T)}:{x:Math.floor((P.x+P.w/2)/T),y:Math.floor((P.y+P.h/2)/T)}; houseCheck10(a.x,a.y); } return; }
  return _useHeld10f(dt,wx,wy,fresh); };
// ================= Tränke & Buffs =================
V10.buff={}; V10.potSick=0;
const POT10={heiltrank10:{n:'Heiltrank',col:'#ff4a5a',heal:70,d:'Heilt sofort 70 Leben. Danach 45 s Trankübelkeit.'},tempo10:{n:'Wendigkeitstrank',col:'#5ad8ff',buff:'tempo',t:240,d:'+25 % Laufgeschwindigkeit (4 Min.).'},
  leucht10:{n:'Leuchttrank',col:'#fff07a',buff:'leucht',t:300,d:'Du leuchtest in der Dunkelheit (5 Min.).'},bergbau10:{n:'Bergbautrank',col:'#c8a060',buff:'bergbau',t:300,d:'+25 % Abbaugeschwindigkeit (5 Min.).'},eisenhaut10:{n:'Eisenhaut-Trank',col:'#b0b8c8',buff:'eisenhaut',t:300,d:'+8 Verteidigung (5 Min.).'}};
const BUFFN10={tempo:['💨','Wendigkeit','+25 % Tempo'],leucht:['✨','Leuchten','Du leuchtest'],bergbau:['⛏','Bergbau','+25 % Abbau'],eisenhaut:['🛡','Eisenhaut','+8 Verteidigung'],cozy:['🔥','Gemütlich','Am Lagerfeuer: Leben regeneriert schneller']};
for(const k in POT10){ const p=POT10[k]; I(k,{n:p.n,type:'potion10',st:20,ic:'bottle',col:p.col,d:p.d}); }
RECIPES.push({o:'heiltrank10',n:2,i:{wasser:2,sonnenkraut10:1,beeren:2},at:'chemie'},{o:'tempo10',i:{wasser:1,wuestendorn10:1,federn:2},at:'chemie'},{o:'leucht10',i:{wasser:1,frostminze10:1,kohle:1},at:'chemie'},
 {o:'bergbau10',i:{wasser:1,sonnenkraut10:1,stein:3},at:'chemie'},{o:'eisenhaut10',i:{wasser:1,frostminze10:1,eisen:1},at:'chemie'},{o:'enterhaken10',i:{eisen:4,seil10:10},at:'amboss'},{o:'heimkompass10',i:{eisen:3,glas:2,elektronik:1},at:'amboss'},{o:'wohnungscheck10',i:{bretter:2},at:'hand'});
function drink10(id){ const p=POT10[id]; const P=G.player; if(p.heal){ if(V10.potSick>0){ msg(`Noch Trankübelkeit (${Math.ceil(V10.potSick)} s).`,'#ffab91'); return; } P.hp=Math.min(maxHp(),P.hp+p.heal); num(P.x+P.w/2,P.y-6,'+'+p.heal,'#69f0ae'); V10.potSick=45; }
  else V10.buff[p.buff]=p.t; removeItem(id,1); sfx('drink'); partBurst(P.x+P.w/2,P.y+10,p.col,10,70); msg(p.n+': '+p.d,'#e1bee7'); }
const _buffs10f=buffs8; buffs8=function(){ const L=_buffs10f(); for(const k in V10.buff){ if(V10.buff[k]>0){ const b=BUFFN10[k]; L.push({k:'b10'+k,ic:b[0],n:b[1],d:b[2]+(k==='cozy'?'':` · noch ${Math.ceil(V10.buff[k])} s`),col:'#e1bee7'}); } } if(V10.potSick>0) L.push({k:'potsick',ic:'🤢',n:'Trankübelkeit',d:`Kein Heiltrank für ${Math.ceil(V10.potSick)} s.`,col:'#ffab91'}); return L; };
(function(){ const _sp=SKILLFX.speed, _mi=SKILLFX.mine; SKILLFX.speed=function(){ return _sp.apply(this,arguments)*((V10.buff.tempo>0)?1.25:1); }; SKILLFX.mine=function(){ return _mi.apply(this,arguments)*((V10.buff.bergbau>0)?1.25:1); }; })();
const _armor10=armorStats; armorStats=function(){ const a=_armor10(); if(V10.buff.eisenhaut>0) a.def+=8; if(V10.buff.leucht>0) a.lamp=true; return a; };
// Gemütliches Lagerfeuer (Terraria: Campfire-Buff)
function cozy10(dt){ const P=G.player; const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h/2)/T); let near=false; for(let y=cy-5;y<=cy+5&&!near;y++) for(let x=cx-8;x<=cx+8;x++){ if(tget(x,y)===22){ near=true; break; } } V10.buff.cozy=near?1:0; if(near&&P.hp<maxHp()&&!P.dead) P.hp=Math.min(maxHp(),P.hp+dt*0.8); }
// ================= Enterhaken =================
I('enterhaken10',{n:'Enterhaken',type:'hook10',st:1,ic:'pick',col:'#9aa4ac',d:'Auf einen Block zielen: Haken schießt hin und zieht dich heran. Springen löst ihn.'});
V10.hook=null;
function hookFire10(wx,wy){ const P=G.player; const sx=P.x+P.w/2, sy=P.y+12; if(V10.hook){ V10.hook=null; return; } let dx,dy; if(wx!=null){ dx=wx-sx; dy=wy-sy; } else { dx=P.dir*0.7; dy=-1; } const L=Math.hypot(dx,dy)||1; V10.hook={x:sx,y:sy,ux:dx/L,uy:dy/L,st:'fly',d:0}; sfx('shoot'); }
function hookTick10(dt){ const h=V10.hook; if(!h) return; const P=G.player; if(P.dead){ V10.hook=null; return; }
  if(h.st==='fly'){ for(let i=0;i<10;i++){ h.x+=h.ux*90*dt; h.y+=h.uy*90*dt; h.d+=90*dt; const t=tget(Math.floor(h.x/T),Math.floor(h.y/T)); if(TILES[t]&&(TILES[t].s||TILES[t].plat)&&t!==0){ h.st='pull'; sfx('hit'); break; } if(h.d>12*T){ h.st='back'; break; } } }
  else if(h.st==='back'){ const sx=P.x+P.w/2, sy=P.y+12; const dx=sx-h.x, dy=sy-h.y, L=Math.hypot(dx,dy); if(L<20){ V10.hook=null; return; } h.x+=dx/L*1200*dt; h.y+=dy/L*1200*dt; } }
const _updatePlayer10f=updatePlayer; updatePlayer=function(dt){ const P=G.player; const h=V10.hook; const ox=P.x, oy=P.y; _updatePlayer10f(dt);
  if(h&&h.st==='pull'&&!P.dead){ if(INPUT.jumpPressed||INPUT.jump&&h.hang){ V10.hook=null; P.vy=-260; return; } P.x=ox; P.y=oy; const cx=P.x+P.w/2, cy=P.y+10; const dx=h.x-cx, dy=h.y-cy, L=Math.hypot(dx,dy); P.fallY=P.y; P.climb=false;
    if(L<14){ h.hang=true; P.vx=0; P.vy=0; } else { const sp=Math.min(420,L/dt); P.vx=dx/L*sp; P.vy=dy/L*sp; moveBody(P,dt); if(P.hitWall&&L<40) h.hang=true; } } };
const _drawPlayer10f=drawPlayer; drawPlayer=function(ox,oy){ const h=V10.hook; if(h){ const P=G.player; const sx=P.x+P.w/2+ox, sy=P.y+12+oy, ex=h.x+ox, ey=h.y+oy; const L=Math.hypot(ex-sx,ey-sy); const n=Math.max(1,L/4|0);
    for(let i=0;i<n;i++){ const x=sx+(ex-sx)*i/n, y=sy+(ey-sy)*i/n; ctx.fillStyle=i%2?'#5a6068':'#a8b0b8'; ctx.fillRect(Math.round(x)-1,Math.round(y)-1,2,2); }
    ctx.save(); ctx.translate(Math.round(ex),Math.round(ey)); ctx.rotate(Math.atan2(ey-sy,ex-sx)); ctx.fillStyle='#2a2e34'; ctx.fillRect(-4,-4,8,8); ctx.fillStyle='#c8d0d8'; ctx.fillRect(-3,-1,6,2); ctx.fillRect(1,-4,2,3); ctx.fillRect(1,1,2,3); ctx.restore(); }
  _drawPlayer10f(ox,oy); };
// ================= Heimkompass (wie der Zauberspiegel) =================
I('heimkompass10',{n:'Heimkompass',type:'home10',st:1,ic:'radio',col:'#c8a040',d:'Benutzen: bringt dich nach kurzer Zeit zurück zu deinem Bett (oder zum Start).'});
function homeStart10(){ if(V10.homeT>0) return; V10.homeT=1.2; sfx('magic'); msg('Der Heimkompass surrt …','#ffe082'); }
function homeTick10(dt){ if(!(V10.homeT>0)) return; const P=G.player; V10.homeT-=dt; for(let i=0;i<3;i++) G.parts.push({x:P.x+Math.random()*P.w,y:P.y+Math.random()*P.h,vx:0,vy:-40-Math.random()*40,life:0.6,col:Math.random()<0.5?'#ffe082':'#80d8ff',sz:2,grav:-30});
  if(V10.homeT<=0){ const s=P.spawn||G.w.spawn; P.x=s.x*T+2; P.y=(s.y-1)*T; P.vx=P.vy=0; P.fallY=P.y; V10.hook=null; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; sfx('magic'); partBurst(P.x+P.w/2,P.y+20,'#ffe082',20,160); } }
// ================= Wohnungs-Check (Terraria: Wohnungsabfrage) =================
I('wohnungscheck10',{n:'Wohnungs-Check',type:'house10',st:1,ic:'scrap',col:'#e6ce9a',d:'In einem Raum benutzen: prüft, ob jemand dort einziehen kann (Wände, Tür, Licht, Tisch, Stuhl, 60–750 Felder). Ein Bewohner in der Nähe zieht dann ein.'});
function furnName10(x,y){ let t=tget(x,y); if(t===88&&typeof findMain9==='function'){ const m=findMain9(x,y); if(m) t=m.t; } const d=TILES[t]; return {t,n:(d&&d.n)||'',d,f:FURN9&&FURN9[t]}; }
function houseCheck10(sx,sy){ const W=G.w.W; if(TILES[tget(sx,sy)].s){ msg('Zeig auf eine freie Stelle im Raum.','#ffab91'); return; }
  const seen=new Set(), st=[[sx,sy]]; let n=0, open=false, door=false, light=false, table=false, chair=false, walls=0;
  while(st.length){ const [x,y]=st.pop(); const k=y*W+x; if(seen.has(k)) continue; seen.add(k); const t=tget(x,y); const d=TILES[t];
    if(t===19||t===20||t===150||t===151){ door=true; continue; } if(d&&d.s&&!d.plat){ continue; } if(d&&d.plat){ door=true; continue; }
    n++; if(n>750){ open=true; break; } if(bget(x,y)>0) walls++;
    const fi=furnName10(x,y); if(fi.d&&fi.d.light>0) light=true; if(/Tisch|Werkbank|Schreibtisch|Theke|Amboss|Schmiede|Chemiestation/.test(fi.n)) table=true; if(/Stuhl|Sofa|Bank|Hocker|Thron|Sessel|Bett/.test(fi.n)||(fi.f&&fi.f.seat)) chair=true;
    st.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]); }
  const miss=[]; if(open) miss.push('der Raum ist nicht geschlossen'); else { if(n<60) miss.push(`zu klein (${n} von mind. 60 Feldern)`); if(walls<n*0.85) miss.push('Hintergrundwände fehlen'); }
  if(!door) miss.push('eine Tür'); if(!light) miss.push('eine Lichtquelle'); if(!table) miss.push('ein Tisch (oder Werkbank)'); if(!chair) miss.push('ein Stuhl');
  if(miss.length){ msg('Keine gültige Wohnung – es fehlt: '+miss.join(', ')+'.','#ffab91'); sfx('error'); return; }
  const P=G.player; let best=null, bd=80*T; for(const e of G.ents){ if(e.dead||e.kind!=='npc') continue; const dd=dist(e,P); if(dd<bd){ bd=dd; best=e; } }
  const f=G.w.feat; (f.homes10=f.homes10||[]).push({x:sx,y:sy}); sfx('craft');
  if(best){ best.home={x:sx,y:sy}; if(best.mode!=='follow') best.mode='home'; msg(`Gültige Wohnung! ${NPCS[best.t].n} zieht hier ein.`,'#a5d6a7'); } else msg('Gültige Wohnung! Sobald jemand in der Nähe ist, kann er einziehen.','#a5d6a7'); }
// ================= Takt & Welt =================
const _upd10f=update; update=function(dt){ _upd10f(dt); if(G.state!=='play'||!G.w||!G.player) return; for(const k in V10.buff){ if(k!=='cozy'&&V10.buff[k]>0) V10.buff[k]-=dt; } if(V10.potSick>0) V10.potSick-=dt; hookTick10(dt); homeTick10(dt); cozy10(dt);
  V10.herbT=(V10.herbT||0)+dt; if(V10.herbT>=1){ herbTick10(V10.herbT); V10.herbT=0; } };
const _newGame10f=newGame; newGame=function(){ _newGame10f(); try{ herbGen10(); }catch(e){ console.error(e); } V10.buff={}; V10.hook=null; };
const _loadGame10f=loadGame; loadGame=function(){ const r=_loadGame10f.apply(this,arguments); if(r&&G.w){ try{ herbGen10(); }catch(e){ console.error(e); } } V10.buff={}; V10.hook=null; return r; };
// Händler: Doris (Jägerin) verkauft Kräutersamen, Brems Heiltränke
try{ NPCS.doris.trade.push(['sonnenkraut_samen10',3,8],['frostminze_samen10',3,10],['wuestendorn_samen10',3,10]); NPCS.brems.trade.push(['heiltrank10',1,25]); NPCS.kalle.trade.push(['enterhaken10',1,60],['heimkompass10',1,80]); NPCS.uschi.trade.push(['wohnungscheck10',1,5]); }catch(e){}
// Icons
ICO10.enterhaken10=g=>{ for(let i=0;i<8;i++) R9(g,i%2?'#5a6068':'#a8b0b8',2+i,14-i,2,2); R9(g,'#2a2e34',9,3,5,5); R9(g,'#c8d0d8',10,1,2,4); R9(g,'#c8d0d8',13,4,2,2); R9(g,'#c8d0d8',8,6,2,2); };
ICO10.heimkompass10=g=>{ g.fillStyle='#8a6a20'; g.beginPath(); g.arc(8,8,6.5,0,7); g.fill(); g.fillStyle='#e8f4ff'; g.beginPath(); g.arc(8,8,5,0,7); g.fill(); R9(g,'#e03030',7,3,2,5); R9(g,'#3050a0',7,8,2,5); R9(g,'#ffd040',7,1,2,1); };
ICO10.wohnungscheck10=g=>{ R9(g,'#a06a38',3,8,10,7); g.fillStyle='#c84a30'; g.beginPath(); g.moveTo(1,9); g.lineTo(8,2); g.lineTo(15,9); g.fill(); R9(g,'#5a3a1a',7,11,3,4); R9(g,'#ffe082',4,10,2,2); R9(g,'#4caf50',11,3,4,4); R9(g,'#fff',12,5,2,1); };
for(const k in POT10){ const col=POT10[k].col; ICO10[k]=g=>{ R9(g,'#c8d8e8',6,1,4,3); R9(g,'#8a5a30',6,0,4,2); g.fillStyle='#d8e8f4'; g.beginPath(); g.arc(8,10,5,0,7); g.fill(); g.fillStyle=col; g.beginPath(); g.arc(8,10.5,4,0,7); g.fill(); R9(g,'#ffffff',5,8,2,2); }; }
for(const k in HERB10){ const h=HERB10[k]; ICO10[k+'10']=g=>{ R9(g,h.col[0],7,7,2,8); R9(g,h.col[0],4,9,3,2); R9(g,h.col[0],9,8,3,2); R9(g,h.col[1],5,2,6,5); R9(g,shade(h.col[1],1.2),6,3,2,2); }; ICO10[k+'_samen10']=g=>{ for(const [x,y] of [[5,7],[9,5],[10,10],[6,11]]){ R9(g,shade(h.col[0],0.7),x,y,3,2); R9(g,h.col[1],x,y,1,1); } }; }
(function paint10f(){ if(!GFX.icons||!GFX.icons.hand){ setTimeout(paint10f,300); return; } for(const id of ['enterhaken10','heimkompass10','wohnungscheck10',...Object.keys(POT10),...Object.keys(HERB10).flatMap(k=>[k+'10',k+'_samen10'])]){ let c=GFX.icons[id]; if(!c){ c=mkCanvas(16,16); GFX.icons[id]=c; } const g=c.getContext('2d'); g.clearRect(0,0,16,16); ICO10[id](g); GFX.iconURL[id]=c.toDataURL(); } })();
