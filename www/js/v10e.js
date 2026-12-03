// Lifetime 1.0 – Teil E: Logik für Hof, Tiere, Seil, Kescher, Radio
'use strict';
function aimTile10(wx,wy,below){ const P=G.player; if(wx!=null) return {x:Math.floor(wx/T),y:Math.floor(wy/T)}; const fx=Math.floor((P.x+P.w/2)/T)+P.dir, fy=Math.floor((P.y+P.h-1)/T); return below?{x:fx,y:fy+1}:{x:fx,y:fy}; }
function soilAt10(x,y){ const t=tget(x,y); if(t===135||t===136) return {x,y}; const d=TILES[t]; if(d&&d.crop10){ const b=tget(x,y+1); if(b===135||b===136) return {x,y:y+1}; } if(t===0||t===35){ const b=tget(x,y+1); if(b===135||b===136) return {x,y:y+1}; } return null; }
V10.swingT=0;
const _useHeld10=useHeld; useHeld=function(dt,wx,wy,fresh){ const P=G.player; if(P.dead) return _useHeld10(dt,wx,wy,fresh); const id=heldItem(); const d=ITEMS[id]||{};
  if(d.type==='hoe10'){ if(!fresh&&P.cd>0) return; const a=aimTile10(wx,wy,true); let {x,y}=a; let t=tget(x,y); if((t===0||t===35)&&[1,2,82].includes(tget(x,y+1))){ y++; t=tget(x,y); }
    if(!reachOK(x,y,5)) return; if([1,2,82].includes(t)&&[0,35].includes(tget(x,y-1))){ if(tget(x,y-1)===35) tset(x,y-1,0); tset(x,y,135); sfx('dig'); sfx('place'); partBurst(x*T+8,y*T+2,'#6a4a2a',8,90); P.cd=0.25; V10.swingT=0.3; P.attackT=0.25; if(!G.flags.hoe10){ G.flags.hoe10=1; msg('Ackerboden! Jetzt Samen säen (Weizensamen findest du im hohen Gras).','#c5e1a5'); } } return; }
  if(d.type==='can10'){ if(P.cd>0) return; const a=aimTile10(wx,wy,true); const s=soilAt10(a.x,a.y)||soilAt10(a.x,a.y-1); if(!s||!reachOK(s.x,s.y,5)) return; const f=G.w.feat; (f.wet10=f.wet10||{})[s.x+','+s.y]=720; if(tget(s.x,s.y)===135) tset(s.x,s.y,136); for(let i=0;i<10;i++) G.parts.push({x:s.x*T+4+Math.random()*8,y:s.y*T-10,vx:(Math.random()-0.5)*20,vy:40+Math.random()*30,life:0.5,col:'#7ac8ff',sz:1}); sfx('splash'); P.cd=0.3; return; }
  if(d.type==='seed10'||(d.crop&&fresh&&soilAt10(...Object.values(aimTile10(wx,wy,true)))&&wx!=null)){ if(P.cd>0&&!fresh) return; const a=aimTile10(wx,wy,true); let s=soilAt10(a.x,a.y)||soilAt10(a.x,a.y-1); if(!s){ if(fresh) msg('Samen brauchen Ackerboden – erst mit der Gartenhacke umgraben.','#ffcc80'); return; } const ty=s.y-1; if(tget(s.x,ty)!==0&&tget(s.x,ty)!==35) return; if(!reachOK(s.x,ty,5.5)) return;
    const c=CROPS10[d.crop]; tset(s.x,ty,c.b); removeItem(id,1); sfx('place'); P.cd=0.15; return; }
  if(d.type==='coil10'){ if(!fresh) return; const a=aimTile10(wx,wy,false); let x=a.x, y=a.y; if(wx==null){ y=Math.floor((P.y+P.h-1)/T); }
    // vom getroffenen Punkt aus nach unten abrollen
    let n=0; while(y<G.w.H-1&&TILES[tget(x,y)].s&&n<3){ y++; } let placed=0; while(placed<10&&y<G.w.H-1){ const t=tget(x,y); if(t===134){ y++; continue; } if(t!==0&&t!==5&&t!==35) break; tset(x,y,134); placed++; y++; }
    if(placed){ removeItem(id,1); sfx('place'); msg(`Seilrolle: ${placed} Seile abgerollt.`,'#e6ce9a'); } else msg('Hier kann sich das Seil nicht abrollen.','#ffab91'); return; }
  if(d.type==='net10'||d.type==='shear10'){ if(P.cd>0) return; P.cd=0.45; V10.swingT=0.3; P.attackT=0.3; sfx('jump');
    const cx=P.x+P.w/2+P.dir*14, cy=P.y+P.h/2; let best=null, bd=2.2*T; for(const e of G.ents){ if(e.dead||e.kind!=='mob') continue; const m=MOBS[e.t]; if(d.type==='net10'&&!(m.crit10||m.crit10c)) continue; if(d.type==='shear10'&&e.t!=='schaf') continue; const dd=Math.hypot(e.x+e.w/2-cx,e.y+e.h/2-cy); if(dd<bd){ bd=dd; best=e; } }
    if(!best) return; if(d.type==='net10'){ best.dead=true; best.noDrop=true; addItem(CRIT10[best.t],1); partBurst(best.x+best.w/2,best.y+best.h/2,'#ffffff',10,80); sfx('click'); msg(`${MOBS[best.t].n} gefangen!`,'#c5e1a5'); }
    else shear10(best); return; }
  if(d.type==='crit10'){ if(!fresh) return; const e=makeMob(d.mob,Math.floor((P.x+P.w/2)/T)+P.dir,Math.floor((P.y+P.h-1)/T),{spawned:true}); G.ents.push(e); removeItem(id,1); msg(`${MOBS[d.mob].n} freigelassen.`,'#c5e1a5'); return; }
  return _useHeld10(dt,wx,wy,fresh); };
// Gefangene Kleintiere: kein Fleisch/Leder fallen lassen
const _hurtMob10=hurtMob; hurtMob=function(e,dmg,src,kb){ if(e&&e.kind==='mob'&&MOBS[e.t]&&MOBS[e.t].farm10) e.flee10=4; return _hurtMob10(e,dmg,src,kb); };
// Schwung auch für Hacke/Kescher
const _upd10e0=update; update=function(dt){ if(V10.swingT>0){ V10.swingT-=dt; if(!V10.swOn){ V10.swOn=true; V10.sw=0; } V10.sw+=0; } _upd10e0(dt); };
const _drawPlayer10e=drawPlayer; drawPlayer=function(ox,oy){ if(V10.swingT>0){ V10.swOn=true; V10.sw=(0.3-V10.swingT)%0.3; } _drawPlayer10e(ox,oy); };
// ---------- Seil: auf Seil setzen = unten verlängern; schneller klettern ----------
const _placeAt10=placeAt; placeAt=function(tx,ty){ const id=heldItem(); if(id==='seil10'&&tget(tx,ty)===134){ let y=ty; while(tget(tx,y)===134&&y<G.w.H-1) y++; const t=tget(tx,y); if((t===0||t===5||t===35)&&reachOK(tx,ty,7)){ tset(tx,y,134); removeItem(id,1); sfx('place'); return true; } return false; }
  if(id==='seil10'){ const t=tget(tx,ty); if((t===0||t===35)&&(tget(tx,ty-1)===134||TILES[tget(tx,ty-1)].s||TILES[tget(tx,ty+1)].s||bget(tx,ty)>0)&&reachOK(tx,ty,6.5)){ tset(tx,ty,134); removeItem(id,1); sfx('place'); return true; } }
  return _placeAt10(tx,ty); };
const _updatePlayer10=updatePlayer; updatePlayer=function(dt){ _updatePlayer10(dt); const P=G.player; if(P&&P.climb){ const t=tget(Math.floor((P.x+P.w/2)/T),Math.floor((P.y+P.h/2)/T)); if(t===134&&Math.abs(INPUT.jy)>0.3){ P.y+=INPUT.jy*70*dt; } } };
// ---------- Felder wachsen ----------
function growCrops10(dt){ const w=G.w, f=w.feat; if(!f.crop10) f.crop10={}; const C=f.crop10; const P=G.player; const px=Math.floor(P.x/T);
  for(const k in f.wet10||{}){ f.wet10[k]-=dt; if(f.wet10[k]<=0){ const [x,y]=k.split(',').map(Number); if(tget(x,y)===136) tset(x,y,135); delete f.wet10[k]; } }
  // nur ein Fenster um den Spieler (wie geladene Chunks)
  const x0=Math.max(1,px-90), x1=Math.min(w.W-2,px+90); const y0=Math.max(1,Math.floor(P.y/T)-60), y1=Math.min(w.H-2,Math.floor(P.y/T)+60);
  for(let x=x0;x<=x1;x++) for(let y=y0;y<=y1;y++){ const t=w.tiles[y*w.W+x]; const d=TILES[t]; if(!d||!d.crop10||d.stage>=3) continue; const k=x+','+y; const soil=tget(x,y+1); if(soil!==135&&soil!==136){ continue; }
    C[k]=(C[k]==null?70+Math.random()*50:C[k])-dt*(soil===136?2:1); if(C[k]<=0){ w.tiles[y*w.W+x]=t+1; C[k]=null; delete C[k]; if(t+1===CROPS10[d.crop10].b+3) partBurst(x*T+8,y*T+4,'#ffe082',4,40); } } }
const _breakTile10=breakTile; breakTile=function(tx,ty,byP){ const t=tget(tx,ty); const d=TILES[t]; if(d&&d.crop10){ const c=CROPS10[d.crop10]; tset(tx,ty,0); if(d.stage===3){ spawnDrop(c.out,c.out===c.seed?2+(Math.random()*3|0):1+(Math.random()*2|0),tx*T+8,ty*T+8); if(c.out!==c.seed) spawnDrop(c.seed,1+(Math.random()*2|0),tx*T+8,ty*T+8); sfx('pick'); } else spawnDrop(c.seed,1,tx*T+8,ty*T+8); delete (G.w.feat.crop10||{})[tx+','+ty]; partBurst(tx*T+8,ty*T+10,'#7c4',6,60); return; }
  if(t===35&&byP&&Math.random()<0.15) spawnDrop('weizensamen10',1,tx*T+8,ty*T+8);
  if((t===135||t===136)){ const a=tget(tx,ty-1); if(TILES[a]&&TILES[a].crop10) breakTile(tx,ty-1,byP); }
  return _breakTile10(tx,ty,byP); };
// ---------- Antippen: Tor, Radio, reife Pflanzen, Tiere ----------
const _interactAt10=interactAt; interactAt=function(tx,ty,wx,wy){ const P=G.player; const e=wx!=null?entAt(wx,wy,6):null;
  if(e&&e.kind==='mob'&&MOBS[e.t]&&MOBS[e.t].farm10&&dist(e,P)<4*T){ farmInteract10(e); return true; }
  const t=tget(tx,ty); const d=TILES[t];
  if((t===150||t===151)&&reachOK(tx,ty,5.5)){ if(t===151){ for(const o of [P,...G.ents]) if(!o.dead&&o.x<tx*T+T&&o.x+o.w>tx*T&&o.y<ty*T+T&&o.y+o.h>ty*T) return true; } tset(tx,ty,t===150?151:150); sfx('door'); return true; }
  if(t===152&&reachOK(tx,ty,5.5)){ radioToggle10(tx,ty); return true; }
  if(d&&d.crop10&&d.stage===3&&reachOK(tx,ty,5.5)){ breakTile(tx,ty,true); return true; }
  return _interactAt10(tx,ty,wx,wy); };
const _findInteract10=findInteract; findInteract=function(){ const r=_findInteract10(); if(r&&r.e) return r; const P=G.player; if(!P||P.dead) return r; V10.fi=null;
  let best=null, bd=2.4*T; for(const e of G.ents){ if(e.dead||e.kind!=='mob'||!MOBS[e.t].farm10) continue; const dd=dist(e,P); if(dd<bd){ bd=dd; best=e; } }
  if(best){ const lb=farmLabel10(best); if(lb){ V10.fi=best; return {lbl:lb,x:Math.floor((best.x+best.w/2)/T),y:Math.floor((best.y+best.h-1)/T),farm:1}; } }
  const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h/2)/T); let tb=null, td=r?((r.x-cx)**2+(r.y-cy)**2):9;
  for(let y=cy-2;y<=cy+2;y++) for(let x=cx-2;x<=cx+2;x++){ const t=tget(x,y); const d=TILES[t]; let lb=null; if(t===150) lb='Tor öffnen'; else if(t===151) lb='Tor schließen'; else if(t===152) lb='Radio'; else if(d&&d.crop10&&d.stage===3) lb='Ernten'; if(!lb) continue; const dd=(x-cx)**2+(y-cy)**2; if(dd<td){ td=dd; tb={lbl:lb,x,y}; } }
  return tb||r; };
const _interactAt10b=interactAt; interactAt=function(tx,ty,wx,wy){ if(wx==null&&V10.fi&&!V10.fi.dead&&Math.floor((V10.fi.x+V10.fi.w/2)/T)===tx){ farmInteract10(V10.fi); return true; } return _interactAt10b(tx,ty,wx,wy); };
function farmLabel10(e){ const id=heldItem(); if(id===FARM10.feed[e.t]) return e.baby10?'Füttern (wächst schneller)':'Füttern'; if(e.t==='kuh'&&id==='flasche') return 'Melken'; if(e.t==='schaf'&&id==='schere10'&&!e.shorn10) return 'Scheren'; return 'Streicheln'; }
function farmInteract10(e){ const P=G.player; const id=heldItem(); const m=MOBS[e.t];
  if(id===FARM10.feed[e.t]){ if(e.baby10){ removeItem(id,1); e.grow10=Math.max(0,(e.grow10||1200)-180); hearts10p(e); sfx('pick'); return; } if((e.breed10||0)>0){ msg(`${m.n} ist noch nicht wieder bereit (${Math.ceil(e.breed10/60)} Min.).`,'#ffcc80'); return; } removeItem(id,1); e.love10=30; sfx('pick'); hearts10p(e); if(!G.flags.breed10){ G.flags.breed10=1; msg('Verliebt! Füttere ein zweites Tier derselben Art – dann gibt es Nachwuchs.','#f8bbd0'); } return; }
  if(e.t==='kuh'&&id==='flasche'){ if((e.milk10||0)>0){ msg('Die Kuh hat gerade keine Milch.','#ffcc80'); return; } removeItem('flasche',1); addItem('milchflasche10',1); e.milk10=90; sfx('splash'); msg('Frische Milch!','#fff'); return; }
  if(e.t==='schaf'&&id==='schere10'){ shear10(e); return; }
  e.vx=0; e.pet10=1.5; hearts10p(e); sfx('click'); }
function hearts10p(e){ for(let i=0;i<4;i++) G.parts.push({x:e.x+e.w/2+(Math.random()-0.5)*14,y:e.y-4,vx:(Math.random()-0.5)*20,vy:-30-Math.random()*20,life:1,col:'#ff4f7a',sz:2,grav:-10}); }
function shear10(e){ if(e.shorn10||e.baby10){ msg('Dieses Schaf hat (noch) keine Wolle.','#ffcc80'); return; } e.shorn10=true; e.wool10=300; spawnDrop('wolle10',1+(Math.random()*3|0),e.x+e.w/2,e.y); sfx('cloth'); partBurst(e.x+e.w/2,e.y+6,'#f4f0e8',12,90); }
// ---------- Tier-KI: Hoftiere & Kleintiere ----------
const _updateMob10=updateMob; updateMob=function(e,dt){ const d=MOBS[e.t]; if(!d||!(d.farm10||d.bird10||d.fly10||e.t==='frosch10')) return _updateMob10(e,dt);
  e.cd-=dt; e.hurtT-=dt; e.ai-=dt; const P=G.player;
  if(d.bird10) return bird10(e,dt,d); if(d.fly10) return falter10(e,dt,d); if(e.t==='frosch10') return frog10(e,dt,d);
  let mv=0, spd=d.spd;
  // Timer
  if(e.love10>0) e.love10-=dt; if(e.breed10>0) e.breed10-=dt; if(e.milk10>0) e.milk10-=dt; if(e.pet10>0) e.pet10-=dt; if(e.flee10>0) e.flee10-=dt;
  if(e.shorn10){ e.wool10=(e.wool10||300)-dt; if(e.wool10<=0) e.shorn10=false; }
  if(e.baby10){ e.grow10=(e.grow10==null?1200:e.grow10)-dt; if(e.grow10<=0){ e.baby10=false; } }
  if(e.t==='huhn'&&!e.baby10){ e.egg10=(e.egg10==null?150+Math.random()*200:e.egg10)-dt; if(e.egg10<=0){ e.egg10=240+Math.random()*180; spawnDrop('ei10',1,e.x+e.w/2,e.y+e.h-4); } }
  const feed=FARM10.feed[e.t]; const dP=dist(e,P);
  if(e.flee10>0){ mv=P.x<e.x?1:-1; spd*=1.6; }
  else if(e.pet10>0){ mv=0; e.dir=P.x>e.x?1:-1; }
  else if(feed&&heldItem()===feed&&dP<9*T&&dP>1.6*T){ mv=P.x>e.x?1:-1; spd*=0.8; }
  else if(e.love10>0){ let mate=null, md=12*T; for(const o of G.ents){ if(o===e||o.dead||o.t!==e.t||!(o.love10>0)||o.baby10) continue; const dd=dist(e,o); if(dd<md){ md=dd; mate=o; } }
    if(mate){ if(md<1.4*T){ e.love10=0; mate.love10=0; e.breed10=300; mate.breed10=300; const b=makeMob(e.t,Math.floor((e.x+mate.x)/2/T),Math.floor((e.y+e.h-1)/T)); b.baby10=true; b.grow10=1200; b.hp=Math.max(4,b.hp*0.5); G.ents.push(b); hearts10p(b); sfx('pick'); if(!G.flags.baby10){ G.flags.baby10=1; msg(`Nachwuchs! Ein kleines ${MOBS[e.t].n==='Kuh'?'Kälbchen':MOBS[e.t].n==='Schaf'?'Lamm':MOBS[e.t].n==='Schwein'?'Ferkel':'Küken'}.`,'#f8bbd0'); } } else { mv=mate.x>e.x?1:-1; spd*=0.7; } } }
  else { // Mutter folgen (Jungtiere) oder umherwandern
    if(e.baby10){ let mo=null, md=14*T; for(const o of G.ents){ if(o===e||o.dead||o.t!==e.t||o.baby10) continue; const dd=dist(e,o); if(dd<md){ md=dd; mo=o; } } if(mo&&md>2.5*T){ mv=mo.x>e.x?1:-1; spd*=0.9; } }
    if(!mv){ if(e.ai<=0){ e.ai=2+Math.random()*5; e.wdir=Math.random()<0.55?0:(Math.random()<0.5?-1:1); } mv=e.wdir||0; spd*=0.35; } }
  if(e.baby10) spd*=1.05;
  // Zaun / Tor / Wasser: nicht drübersteigen
  e.canStep=true; if(mv){ const fx=Math.floor((e.x+e.w/2+mv*(e.w/2+3))/T), fy=Math.floor((e.y+e.h-1)/T); for(const yy of [fy,fy-1]){ const t=tget(fx,yy); if(TILES[t]&&TILES[t].fence10){ e.canStep=false; if(!(e.flee10>0)) { e.wdir=-mv; mv=0; } } } if(!e.canStep){} const ahead=tget(fx,fy+1); if(ahead===5&&!(e.flee10>0)){ mv=0; e.wdir=0; } }
  if(mv) e.dir=mv; const acc=e.onGround?10:3; e.vx+=(mv*spd-e.vx)*Math.min(1,dt*acc);
  if(mv&&e.onGround&&e.hitWall&&!e.stepped&&e.canStep&&Math.random()<0.08) e.vy=-240;
  if(inWater(e)) e.vy=Math.max(e.vy-600*dt,-80); e.vy=Math.min(e.vy+GRAV*dt,520); moveBody(e,dt);
  if(Math.abs(e.vx)>5) e.walk=(e.walk||0)+dt*Math.abs(e.vx)*0.15; };
function bird10(e,dt,d){ const P=G.player; const dP=dist(e,P); if(!e.flying&&(dP<5*T||e.hurtT>0||(P.attackT>0&&dP<9*T))){ e.flying=true; e.dir=P.x<e.x?1:-1; e.vy=-120; sfx('flap'); }
  if(e.flying){ e.vx=e.dir*110; e.vy=Math.max(-90,e.vy-60*dt); e.x+=e.vx*dt; e.y+=e.vy*dt; e.walk=(e.walk||0)+dt*12; if(dP>45*T) e.dead=true, e.noDrop=true; return; }
  if(e.ai<=0){ e.ai=0.6+Math.random()*1.8; if(Math.random()<0.5&&e.onGround){ e.vy=-110; e.vx=(Math.random()<0.5?-1:1)*45; e.dir=Math.sign(e.vx); } else e.vx=0; }
  e.vy=Math.min(e.vy+GRAV*dt,400); e.vx*=e.onGround?0.85:1; moveBody(e,dt); }
function falter10(e,dt,d){ const P=G.player; if(e.hx==null){ e.hx=e.x; e.hy=e.y-20; e.ph=Math.random()*6; } e.ph+=dt; const dP=dist(e,P); if(dP<3*T){ e.hx+=(e.x-P.x>0?1:-1)*30*dt; e.hy-=10*dt; }
  if(e.ai<=0){ e.ai=3+Math.random()*4; e.hx+=(Math.random()-0.5)*60; e.hy=Math.min(e.hy+(Math.random()-0.5)*20,(surfaceY(Math.floor(e.hx/T))-2)*T); }
  const tx=e.hx+Math.sin(e.ph*1.3)*22, ty=e.hy+Math.sin(e.ph*2.7)*10; e.vx=(tx-e.x)*1.5; e.vy=(ty-e.y)*1.5; e.dir=e.vx>=0?1:-1; e.x+=e.vx*dt; e.y+=e.vy*dt; if(solidAt(Math.floor((e.x+4)/T),Math.floor((e.y+4)/T))) e.hy-=20; if(isNight()&&Math.random()<dt*0.02&&dP>20*T) e.dead=true, e.noDrop=true; }
function frog10(e,dt,d){ e.croak=(e.croak||0)-dt; if(e.onGround){ e.vx*=0.7; if(e.ai<=0){ e.ai=1.2+Math.random()*2.5; const P=G.player; const away=dist(e,P)<4*T; if(away||Math.random()<0.6){ e.dir=away?(P.x<e.x?1:-1):(Math.random()<0.5?-1:1); e.vy=-210; e.vx=e.dir*70; } else { e.croak=0.6; if(Math.random()<0.5) sfx('click'); } } }
  if(inWater(e)) e.vy=Math.max(e.vy-700*dt,-60); e.vy=Math.min(e.vy+GRAV*dt,420); moveBody(e,dt); }
// ---------- Spawner: Kleintiere am Tag, Hoftiere in Wäldern ----------
const _spawnLogic10=spawnLogic; spawnLogic=function(dt){ _spawnLogic10(dt); V10.spT=(V10.spT||0)-dt; if(V10.spT>0) return; V10.spT=5; const P=G.player; if(!P||P.dead) return; const ptx=Math.floor((P.x+P.w/2)/T); if(P.y/T>G.w.sky[ptx]+10) return;
  let crit=0, farm=0; for(const e of G.ents){ if(e.dead||e.kind!=='mob') continue; const m=MOBS[e.t]; const dx=Math.abs(e.x-P.x); if(m.crit10&&dx<50*T) crit++; if(m.farm10&&dx<90*T) farm++; }
  const side=Math.random()<0.5?-1:1; const sx=ptx+side*(24+(Math.random()*16|0)); const sy=surfaceY(sx)-1; if(sy<3||tget(sx,sy+1)===5) return; const b=biomeAt(sx); if(b==='stadt') return;
  if(crit<5&&!isNight()){ let pool=[]; if(b==='wald') pool=['eichhorn','vogel','vogel','falter','falter','hase']; else if(b==='kiefer') pool=['eichhorn','vogel','falter']; else if(b==='schnee') pool=['vogel']; else if(b==='wueste') pool=['vogel']; else pool=['vogel'];
    let water=false; for(let x=sx-6;x<=sx+6;x++) for(let y=sy-2;y<=sy+3;y++) if(tget(x,y)===5) water=true; if(water) pool.push('frosch10','frosch10','falter');
    const t=pool[Math.random()*pool.length|0]; const n=t==='vogel'?1+(Math.random()*3|0):1; for(let i=0;i<n;i++){ const e=makeMob(t,sx+i,surfaceY(sx+i)-1-(t==='falter'?2:0),{spawned:true}); G.ents.push(e); } }
  if(farm<3&&(b==='wald'||b==='kiefer')&&Math.random()<0.2){ const t=['kuh','schaf','schwein','huhn'][Math.random()*4|0]; for(let i=0;i<2;i++){ G.ents.push(makeMob(t,sx+i*2,surfaceY(sx+i*2)-1)); } } };
function herd10(){ const f=G.w.feat; if(f.farmGen10) return; f.farmGen10=1; const s=G.w.spawn||{x:G.w.W>>1}; const want=[['kuh',2],['schaf',3],['schwein',2],['huhn',3]]; let tries=0;
  for(const [t,n] of want){ let placed=0; while(placed<n&&tries<4000){ tries++; const x=s.x+(Math.random()<0.5?-1:1)*(25+Math.random()*120|0); const b=biomeAt(x); if(b!=='wald'&&b!=='kiefer') continue; const y=surfaceY(x)-1; const gt=tget(x,y+1); if(gt!==2) continue; if(TILES[tget(x,y)].s||TILES[tget(x,y-1)].s) continue; for(let i=0;i<n;i++){ const xx=x+i*2; if(TILES[tget(xx,surfaceY(xx)-1)].s) continue; G.ents.push(makeMob(t,xx,surfaceY(xx)-1)); placed++; } } } }
// Speichern der Hofdaten (Babys, geschoren, Timer)
const _saveGame10=saveGame; saveGame=function(q){ if(G.w&&G.w.feat){ G.w.feat.farm10=G.ents.filter(e=>!e.dead&&e.kind==='mob'&&MOBS[e.t]&&MOBS[e.t].farm10&&!e.spawned).map(e=>({t:e.t,x:Math.round(e.x),y:Math.round(e.y),b:e.baby10?1:0,g:Math.round(e.grow10||0),s:e.shorn10?1:0,w:Math.round(e.wool10||0),br:Math.round(e.breed10||0)})); } return _saveGame10(q); };
function farmLoad10(){ const L=G.w.feat.farm10; if(!L) return; for(const o of L){ const e=G.ents.find(q=>q.kind==='mob'&&q.t===o.t&&Math.abs(q.x-o.x)<2&&Math.abs(q.y-o.y)<2&&!q._f10); if(!e) continue; e._f10=1; if(o.b){ e.baby10=true; e.grow10=o.g||600; } if(o.s){ e.shorn10=true; e.wool10=o.w||200; } e.breed10=o.br||0; } }
// Kleintiere, die gefangen/verschwunden sind, lassen nichts fallen
const _killMob10=typeof killMob==='function'?killMob:null; if(_killMob10){ killMob=function(e,src){ if(e.noDrop){ e.dead=true; return; } return _killMob10(e,src); }; }
// ---------- Radio ----------
const RADIO10=[null,{n:'Lagerfeuer-Folk',f:'music/radio1.mp3'},{n:'Rost-Rock',f:'music/radio2.mp3'},{n:'Neon-Welle',f:'music/radio3.mp3'},{n:'Nachtjazz',f:'music/radio4.mp3'}];
function radioToggle10(x,y){ const f=G.w.feat; f.radio10=f.radio10||{}; const k=x+','+y; const n=((f.radio10[k]||0)+1)%RADIO10.length; f.radio10[k]=n; sfx('click'); msg(n?`Radio: Sender ${n} – „${RADIO10[n].n}“`:'Radio aus.','#e6ce9a'); V10.radioChk=0; }
V10.radioA=null; V10.radioOn=0;
function radioTick10(dt){ V10.radioChk=(V10.radioChk||0)-dt; if(V10.radioChk>0) return; V10.radioChk=0.4; const f=G.w&&G.w.feat; const P=G.player; let best=null, bd=1e9;
  if(f&&f.radio10&&P&&G.state==='play'){ for(const k in f.radio10){ const n=f.radio10[k]; if(!n) continue; const [x,y]=k.split(',').map(Number); if(tget(x,y)!==152&&tget(x,y)!==177){ delete f.radio10[k]; continue; } const d=Math.hypot(x*T-P.x,y*T-P.y)/T; if(d<bd){ bd=d; best={n,d}; } } }
  const on=best&&best.d<32; const A=V10.radioA||(V10.radioA=Object.assign(new Audio(),{loop:true,preload:'auto'}));
  if(on){ const src=RADIO10[best.n].f; if(!A.src.endsWith(src)){ A.src=src; A.currentTime=0; } const vol=Math.max(0,Math.min(1,(SND.vol&&SND.vol.mus!=null?SND.vol.mus:0.5)*0.9*(1-Math.max(0,best.d-6)/26))); A.volume=vol; if(A.paused) A.play().catch(()=>{}); if(!V10.radioOn){ V10.radioOn=1; musicDuck10(true); } }
  else if(V10.radioOn){ V10.radioOn=0; A.pause(); musicDuck10(false); } }
function musicDuck10(on){ try{ if(!SND.ctx||!MUSX) return; const b=musBus(); const t=SND.ctx.currentTime; b.gain.cancelScheduledValues(t); b.gain.setValueAtTime(b.gain.value,t); b.gain.linearRampToValueAtTime(on?0.0001:SND.vol.mus,t+1.2); }catch(e){} }
const _musicStep10=typeof musicStep==='function'?musicStep:null; if(_musicStep10){ musicStep=function(){ if(V10.radioOn) return; return _musicStep10.apply(this,arguments); }; }
document.addEventListener('visibilitychange',()=>{ if(document.hidden&&V10.radioA) V10.radioA.pause(); else V10.radioChk=0, V10.radioOn=0; });
// ---------- Takt ----------
const _upd10e=update; update=function(dt){ _upd10e(dt); if(G.state!=='play'||!G.w) return; V10.cropT=(V10.cropT||0)+dt; if(V10.cropT>=1){ growCrops10(V10.cropT); V10.cropT=0; } radioTick10(dt); };
const _newGame10e=newGame; newGame=function(){ _newGame10e(); try{ herd10(); }catch(e){ console.error(e); } };
const _loadGame10e=loadGame; loadGame=function(){ const r=_loadGame10e.apply(this,arguments); if(r&&G.w){ try{ farmLoad10(); herd10(); }catch(e){ console.error(e); } } return r; };
// Wenn das Spiel verlassen wird: Radio aus
const _toTitle10=typeof toTitle==='function'?toTitle:null; if(_toTitle10){ toTitle=function(){ if(V10.radioA) V10.radioA.pause(); V10.radioOn=0; return _toTitle10.apply(this,arguments); }; }
