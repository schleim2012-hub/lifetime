// Lifetime 2.2 – Teil B: Die drei mechanischen Bosse (Der Zerstörer, Die Zwillinge, Der Stahlschädel) mit Beschwörung, Phasen, Leiste, Beute
'use strict';
const M22={img:{},fx:[]};
for(const k in BART22){ const im=new Image(); im.src=BART22[k]; M22.img[k]=im; }
// ---------- Gegenstände ----------
I('heiligbarren22',{n:'Heiligbarren',ic:'bar',col:'#ffe070',st:99,d:'Von den Schrott-Bossen. Das edelste Altmetall.'});
I('seelemacht22',{n:'Seele der Macht',ic:'gem',col:'#6aa8ff',st:99,d:'Von der Geisterbahn.'});
I('seelesicht22',{n:'Seele der Sicht',ic:'gem',col:'#6aff8a',st:99,d:'Von den Glotzzwillingen.'});
I('seeleschreck22',{n:'Seele des Schreckens',ic:'gem',col:'#ff6a4a',st:99,d:'Von Schrott-Schorsch.'});
I('mechwurm22',{n:'Entwertete Fahrkarte',type:'summon',st:5,ic:'offering',col:'#c03030',mech22:'zer',d:'Nachts im Hardmode benutzen: ruft die Geisterbahn.'});
I('mechauge22',{n:'Alte Fernbedienung',type:'summon',st:5,ic:'offering',col:'#e04040',mech22:'zw',d:'Nachts im Hardmode benutzen: ruft die Glotzzwillinge.'});
I('mechschaedel22',{n:'Rostiger Ölkanister',type:'summon',st:5,ic:'offering',col:'#a8a8b0',mech22:'st',d:'Nachts im Hardmode benutzen: ruft Schrott-Schorsch.'});
I('heiligeklinge22',{n:'Heilige Klinge',type:'weapon',st:1,ic:'sword',col:'#ffe070',dmg:68,rate:0.26,reach:3,d:'Golden und gnadenlos schnell.'});
I('heiligbohrer22',{n:'Heiliger Bohrer',type:'tool',st:1,ic:'pick',col:'#ffe070',tool:{pick:18,axe:6,hand:3},dmg:34,rate:0.16,reach:5,d:'Baut alles ab – auch Bäume.'});
I('heiligerhelm22',{n:'Heiliger Helm',type:'armor',st:1,slot:'head',ic:'helmet',col:'#ffe070',def:14});
I('heiligerpanzer22',{n:'Heiliger Panzer',type:'armor',st:1,slot:'body',ic:'jacket',col:'#ffe070',def:20,warm:12});
I('heiligebeine22',{n:'Heilige Beinschienen',type:'armor',st:1,slot:'legs',ic:'pants',col:'#ffe070',def:12});
I('lichtscheibe22',{n:'Lichtscheibe',type:'weapon',st:1,ic:'sword',col:'#6aa8ff',dmg:58,rate:0.2,reach:3,d:'Aus Seelen der Macht. Schneidet in Lichtgeschwindigkeit.'});
I('zwillingsblick22',{n:'Glotzblick',type:'armor',st:1,slot:'acc',ic:'ring',col:'#6aff8a',def:4,d:'Zubehör: +4 Verteidigung. Du siehst Gegner früher.'});
I('schreckenskette22',{n:'Schreckenskette',type:'weapon',st:1,ic:'sword',col:'#ff6a4a',dmg:74,rate:0.38,reach:4,d:'Aus Seelen des Schreckens. Schwer und weitreichend.'});
RECIPES.push(
 {o:'mechwurm22',i:{fauleschuppe21:6,eisen:5,seelenacht22:6},at:'amboss'},
 {o:'mechauge22',i:{glas:3,eisen:5,seelelicht22:6},at:'amboss'},
 {o:'mechschaedel22',i:{knochen:30,eisen:5,seelelicht22:3,seelenacht22:3},at:'amboss'},
 {o:'heiligeklinge22',i:{heiligbarren22:12},at:'amboss'},
 {o:'heiligbohrer22',i:{heiligbarren22:18,seelemacht22:1,seelesicht22:1,seeleschreck22:1},at:'amboss'},
 {o:'heiligerhelm22',i:{heiligbarren22:12},at:'amboss'},{o:'heiligerpanzer22',i:{heiligbarren22:24},at:'amboss'},{o:'heiligebeine22',i:{heiligbarren22:18},at:'amboss'},
 {o:'lichtscheibe22',i:{heiligbarren22:6,seelemacht22:15},at:'amboss'},
 {o:'zwillingsblick22',i:{heiligbarren22:4,seelesicht22:15},at:'amboss'},
 {o:'schreckenskette22',i:{heiligbarren22:8,seeleschreck22:15},at:'amboss'});
// ---------- Gegner ----------
Object.assign(MOBS,{
 zerstoerer22:{n:'Die Geisterbahn',hp:15000,spd:320,dmg:48,w:40,h:40,xp:3000,boss:true,mech22:'zer',col:'#c03030',bestB21:'Boss · Schrott-Boss'},
 zerglied22:{n:'Waggon',hp:1,spd:0,dmg:30,w:28,h:28,xp:0,boss:true,part22:true},
 sonde22:{n:'Drohne',hp:160,spd:200,dmg:20,w:18,h:18,xp:25,boss:true,part22:true,fly:true},
 retinazer22:{n:'Glotze Rot',hp:6000,spd:380,dmg:42,w:46,h:46,xp:1600,boss:true,mech22:'zw',col:'#e04040',bestB21:'Boss · Schrott-Boss'},
 spazmatism22:{n:'Glotze Grün',hp:6600,spd:380,dmg:46,w:46,h:46,xp:1600,boss:true,mech22:'zw',col:'#40c040',bestB21:'Boss · Schrott-Boss'},
 stahlschaedel22:{n:'Schrott-Schorsch',hp:8500,spd:300,dmg:46,w:56,h:62,xp:3000,boss:true,mech22:'st',col:'#a8a8b0',bestB21:'Boss · Schrott-Boss'},
 stahlhand22:{n:'Stahlarm',hp:2000,spd:0,dmg:38,w:34,h:30,xp:200,boss:true,part22:true}});
Object.assign(BOSS20.cfg,{
 zerstoerer22:{s:1,hp:1,title:'DIE GEISTERBAHN',sub:'Nächster Halt: Endstation'},
 retinazer22:{s:1,hp:1,title:'DIE GLOTZZWILLINGE',sub:'Glotze Rot & Glotze Grün – Sendeschluss gibt es nicht'},
 spazmatism22:{s:1,hp:1,title:'DIE GLOTZZWILLINGE',sub:'Glotze Rot & Glotze Grün – Sendeschluss gibt es nicht'},
 stahlschaedel22:{s:1,hp:1,title:'SCHROTT-SCHORSCH',sub:'Vier Arme vom Schrottplatz, kein Gewissen'}});
try{ if(ART.crea){ ART.crea.zerstoerer22=[BART22.zer_kopf]; ART.crea.retinazer22=[BART22.zw_ret]; ART.crea.spazmatism22=[BART22.zw_spa]; ART.crea.stahlschaedel22=[BART22.st_kopf]; } }catch(e){}
try{ Object.assign(BIMG21,{zerstoerer22:BART22.zer_kopf,retinazer22:BART22.zw_ret,spazmatism22:BART22.zw_spa,stahlschaedel22:BART22.st_kopf}); }catch(e){}
const _bestList22=bestList21; bestList21=function(){ return _bestList22().filter(k=>!MOBS[k].part22); };
// ---------- Beschwören ----------
const _summon22=summon; summon=function(id){ const d=ITEMS[id]; if(!d||!d.mech22) return _summon22.apply(this,arguments);
  if(G.boss&&!G.boss.dead){ msg('Ein Boss ist schon da!'); return; }
  if(!G.flags.hard21){ msg('Das Gerät surrt kurz … und bleibt still. Erst nach dem Fleischberg (Hardmode).','#ff8a80'); return; }
  if(!isNight()){ msg('Mechanische Bosse erwachen nur nachts.','#ff8a80'); return; }
  removeItem(id,1); spawnMech22(d.mech22); };
function bossStart22(e){ e.b20=1; e.ph20=1; e.maxhp=e.hp; G.boss=e; BOSS20.intro=3.0; BOSS20.introE=e; BOSS20.chip=1; G.cam.shake=Math.max(G.cam.shake||0,10); sfx('roar'); }
function spawnMech22(k){ const P=G.player; const px=Math.floor((P.x+P.w/2)/T), py=Math.floor((P.y+P.h/2)/T);
  if(k==='zer'){ const s=Math.random()<0.5?-1:1; const e=makeMob('zerstoerer22',px+s*34,py+26,{boss:true}); e.vx=-s*60; e.vy=-260; e.ang=-Math.PI/2; e.segs=[]; const n=28; const segs=[];
    for(let i=0;i<n;i++){ const g=makeMob('zerglied22',0,0,{boss:true,b20:1}); g.head22=e; g.idx=i; g.tail=i===n-1; g.cx=e.x+e.w/2; g.cy=e.y+e.h/2+(i+1)*28; g.x=g.cx-g.w/2; g.y=g.cy-g.h/2; g.ang=-Math.PI/2; segs.push(g); }
    e.segs=segs; for(let i=n-1;i>=0;i--) G.ents.push(segs[i]); G.ents.push(e); bossStart22(e); msg('Der Boden bebt … Die Geisterbahn rattert heran!','#ff1744'); }
  else if(k==='zw'){ const a=makeMob('retinazer22',px-24,py-14,{boss:true}), b=makeMob('spazmatism22',px+24,py-14,{boss:true}); a.tw22=b; b.tw22=a; a.side=-1; b.side=1; a.face=b.face=Math.PI/2; G.ents.push(a,b); bossStart22(a); b.b20=1; b.ph20=1; msg('Zwei alte Fernseher flimmern am Himmel …','#ff1744'); }
  else { const e=makeMob('stahlschaedel22',px,py-16,{boss:true}); e.hands=[]; for(const [hk,ox,oy] of [['saege',-118,40],['zange',-66,92],['kanone',66,92],['laser',118,40]]){ const h=makeMob('stahlhand22',0,0,{boss:true,b20:1}); h.skull=e; h.hk=hk; h.ox=ox; h.oy=oy; h.cx=e.x+e.w/2+ox; h.cy=e.y+e.h/2+oy; h.x=h.cx-h.w/2; h.y=h.cy-h.h/2; h.t22=1.5+Math.random()*2; h.st22='idle'; e.hands.push(h); G.ents.push(h); }
    G.ents.push(e); bossStart22(e); msg('Metall kreischt. Schrott-Schorsch erhebt sich!','#ff1744'); } }
// ---------- Projektile (eigene Liste: Laser gehen durch Wände wie bei Terraria) ----------
function mp22(o){ (G.mp22=G.mp22||[]).push(Object.assign({life:3,r:3,grav:0},o)); }
function hitP22(x,y,r){ const P=G.player; return x+r>P.x&&x-r<P.x+P.w&&y+r>P.y&&y-r<P.y+P.h; }
function boom22(x,y,R,dmg){ sfx('boom'); G.cam.shake=Math.max(G.cam.shake||0,7); for(let i=0;i<34;i++){ const a=Math.random()*Math.PI*2, v=60+Math.random()*240; G.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,life:0.4+Math.random()*0.5,col:['#ffd54f','#ff7a20','#fff3c0','#555'][i%4],sz:2+(i%2),light:0.8}); }
  const P=G.player; if(!P.dead&&Math.hypot(P.x+P.w/2-x,P.y+P.h/2-y)<R) hurtPlayer(dmg,{x,y}); }
function mpUpdate22(dt){ const L=G.mp22; if(!L||!L.length) return; const P=G.player;
  for(const p of L){ p.life-=dt; p.age=(p.age||0)+dt; p.vy+=p.grav*dt; p.x+=p.vx*dt; p.y+=p.vy*dt;
    if(p.k==='bombe'){ const t=tget(Math.floor(p.x/T),Math.floor(p.y/T)); if((TILES[t]&&TILES[t].s&&p.age>0.15)||p.life<=0||(!P.dead&&hitP22(p.x,p.y,7))){ boom22(p.x,p.y,52,p.dmg); p.life=-1; } continue; }
    if(p.k==='flamme'){ p.vx*=Math.pow(0.3,dt); p.vy=p.vy*Math.pow(0.3,dt)-20*dt; }
    if(!P.dead&&hitP22(p.x,p.y,p.r)){ hurtPlayer(p.dmg,{x:p.x-p.vx*0.05,y:p.y}); if(p.k!=='flamme') partBurst(p.x,p.y,p.k==='laser'?'#ff5050':'#7aff5a',6,120); p.life=-1; } }
  G.mp22=L.filter(p=>p.life>0); }
function drawMp22(ox,oy){ const L=G.mp22; if(!L||!L.length) return; ctx.save();
  for(const p of L){ const x=p.x+ox, y=p.y+oy; if(x<-40||y<-40||x>G.VW+40||y>G.VH+40) continue;
    if(p.k==='laser'){ const a=Math.atan2(p.vy,p.vx); ctx.save(); ctx.translate(x,y); ctx.rotate(a); ctx.globalCompositeOperation='lighter'; ctx.fillStyle='rgba(255,40,40,0.45)'; ctx.fillRect(-16,-3,20,6); ctx.fillStyle='#ff3a3a'; ctx.fillRect(-14,-1.5,18,3); ctx.fillStyle='#fff0f0'; ctx.fillRect(-10,-0.5,14,1); ctx.restore(); }
    else if(p.k==='feuer'){ const o=p.col22==='o'; ctx.save(); ctx.globalCompositeOperation='lighter'; const g=ctx.createRadialGradient(x,y,1,x,y,11); g.addColorStop(0,o?'rgba(255,250,200,1)':'rgba(230,255,200,1)'); g.addColorStop(0.35,o?'rgba(255,140,30,0.9)':'rgba(90,255,60,0.9)'); g.addColorStop(1,o?'rgba(150,40,0,0)':'rgba(0,120,0,0)'); ctx.fillStyle=g; ctx.fillRect(x-11,y-11,22,22); ctx.restore(); if(Math.random()<0.4) G.parts.push({x:p.x,y:p.y,vx:0,vy:-20,life:0.3,col:p.col22==='o'?'#ffa030':'#7aff5a',sz:2,light:0.6}); }
    else if(p.k==='flamme'){ const f=Math.min(1,p.age/0.6); const r=4+f*10; ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=Math.max(0,1-f)*0.8; const g=ctx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,'rgba(220,255,180,1)'); g.addColorStop(0.5,'rgba(80,230,40,0.8)'); g.addColorStop(1,'rgba(0,90,0,0)'); ctx.fillStyle=g; ctx.fillRect(x-r,y-r,r*2,r*2); ctx.restore(); }
    else if(p.k==='bombe'){ ctx.fillStyle='#2a2a30'; ctx.beginPath(); ctx.arc(x,y,5,0,7); ctx.fill(); ctx.fillStyle='#6a6a74'; ctx.fillRect(x-2,y-4,2,2); ctx.fillStyle=(G.clock*8|0)%2?'#ff3030':'#5a0000'; ctx.fillRect(x-1,y-1,2,2); }
    else if(p.k==='orb'){ ctx.save(); ctx.globalCompositeOperation='lighter'; const g=ctx.createRadialGradient(x,y,1,x,y,9); g.addColorStop(0,'rgba(255,230,220,1)'); g.addColorStop(0.4,'rgba(255,60,40,0.85)'); g.addColorStop(1,'rgba(160,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(x-9,y-9,18,18); ctx.restore(); } }
  ctx.restore(); }
function laser22(x,y,tx,ty,spd,dmg,spread){ const a=Math.atan2(ty-y,tx-x)+(Math.random()-0.5)*(spread||0); mp22({k:'laser',x,y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,dmg,life:2.6,r:3}); }
// ---------- Gemeinsames ----------
function pc22(){ const P=G.player; return [P.x+P.w/2,P.y+P.h/2]; }
function touch22(e,dmg,dt){ const P=G.player; e.atk=(e.atk||0)-dt; if(P.dead||e.atk>0) return; if(e.x<P.x+P.w&&e.x+e.w>P.x&&e.y<P.y+P.h&&e.y+e.h>P.y){ e.atk=0.55; hurtPlayer(dmg,e); } }
function phase22(e){ const f=e.hp/e.maxhp; const ph=f>0.66?1:f>0.33?2:3; if(ph<=(e.ph20||1)) return false; e.ph20=ph; e.inv20=0.8; G.cam.shake=12; BOSS20.flash=0.3; sfx('roar');
  const n=MOBS[e.t].n; if(typeof banner20==='function') banner20(ph===2?'Phase 2':'Letzte Phase',ph===2?`${n} läuft heiß!`:`${n} überlastet – alles oder nichts!`,'#ff6a5a'); return true; }
function shouldFlee22(e){ const P=G.player; if(e.flee22>0) return true; const [px,py]=pc22(); const far=Math.hypot(px-e.x,py-e.y)>120*T; if(P.dead||far||!isNight()){ e.flee22=2.6; msg(P.dead?`${MOBS[e.t].n} hat gewonnen …`:`${MOBS[e.t].n} zieht sich zurück – der Morgen naht.`,'#ff8a80'); return true; } return false; }
function vanish22(e){ e.dead=true; for(const k of ['segs','hands']) if(e[k]) for(const s of e[k]) s.dead=true; for(const o of G.ents) if(o.head22===e||o.skull===e) o.dead=true; if(e.tw22&&!e.tw22.dead) e.tw22.dead=true; if(G.boss===e||(G.boss&&G.boss.tw22===e)) G.boss=null; }
function sparks22(x,y){ for(let i=0;i<6;i++) G.parts.push({x,y,vx:(Math.random()-0.5)*220,vy:(Math.random()-0.8)*200,life:0.25+Math.random()*0.2,col:['#fff3c0','#ffd54f','#ff9a40'][i%3],sz:1,light:0.7}); }
// ---------- Der Zerstörer ----------
function zerUpdate(e,dt){ const [tx,ty]=pc22(); const cx=e.x+e.w/2, cy=e.y+e.h/2;
  if(shouldFlee22(e)){ e.flee22-=dt; e.vy+=900*dt; e.y+=e.vy*dt; e.x+=e.vx*dt; segFollow22(e); if(e.flee22<=0) vanish22(e); return; }
  if(phase22(e)&&e.ph20===2) e.prb22=0.5;
  const ph=e.ph20||1; let solid=0; const gx=Math.floor(cx/T), gy=Math.floor(cy/T); for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++) if((TILES[tget(gx+dx,gy+dy)]||{}).s) solid++;
  const inG=solid>=2||gy>(G.w.sky[gx]||0)+3; e.dash22=(e.dash22||0)-dt; if(ph>=3){ e.dsT=(e.dsT||6)-dt; if(e.dsT<=0){ e.dsT=7; e.dash22=1.6; sfx('roar'); } }
  const sp=[0,330,370,440][ph], ac=[0,560,660,820][ph]; const dx=tx-cx, dy=ty-cy, L=Math.hypot(dx,dy)||1;
  if(inG||e.dash22>0){ e.vx+=dx/L*ac*dt; e.vy+=dy/L*ac*dt; } else { e.vy+=560*dt; e.vx+=dx/L*ac*0.22*dt; }
  const v=Math.hypot(e.vx,e.vy), mx=(inG?sp:sp*1.35)*(e.dash22>0?1.4:1); if(v>mx){ e.vx*=mx/v; e.vy*=mx/v; }
  e.x+=e.vx*dt; e.y+=e.vy*dt; e.ang=Math.atan2(e.vy,e.vx); e.dir=e.vx>=0?1:-1;
  if(e.wasIn22!==undefined&&e.wasIn22!==inG&&Math.abs(cx-tx)<G.VW){ partBurst(cx,cy,'#8a6a4a',18,220); G.cam.shake=Math.max(G.cam.shake||0,5); sfx('thud'); } e.wasIn22=inG;
  if(inG&&Math.random()<dt*14&&Math.abs(cx-tx)<G.VW) G.parts.push({x:cx,y:cy,vx:(Math.random()-0.5)*80,vy:-Math.random()*80,life:0.5,col:'#6a5a48',sz:2});
  segFollow22(e); touch22(e,MOBS[e.t].dmg,dt);
  // Laser aus dem Körper
  e.las22=(e.las22==null?2:e.las22)-dt; if(e.las22<=0){ e.las22=[0,2.6,1.9,1.3][ph]; const near=e.segs.filter(s=>!s.dead&&Math.abs(s.cx-tx)<G.VW*0.6&&Math.abs(s.cy-ty)<G.VH*0.7); for(let i=0;i<Math.min(near.length,ph+2);i++){ const s=near[Math.random()*near.length|0]; s.flash22=0.45; s.fire22=0.3; } }
  for(const s of e.segs){ if(s.fire22>0){ s.fire22-=dt; if(s.fire22<=0){ laser22(s.cx,s.cy,tx,ty,400,22,0.12); sfx('zap'); } } if(s.flash22>0) s.flash22-=dt; }
  // Sonden ab Phase 2
  if(ph>=2){ e.prb22=(e.prb22==null?3:e.prb22)-dt; if(e.prb22<=0){ e.prb22=ph>=3?5:7; const live=G.ents.filter(o=>!o.dead&&o.t==='sonde22').length; if(live<(ph>=3?6:4)){ const segs=e.segs.filter(s=>!s.dead); const s=segs[Math.random()*segs.length|0]; if(s){ const p=makeMob('sonde22',0,0,{boss:true,b20:1}); p.x=s.cx-p.w/2; p.y=s.cy-p.h/2; p.head22=null; p.boss22=e; p.oa=Math.random()*7; G.ents.push(p); partBurst(s.cx,s.cy,'#ff5050',8,140); sfx('click'); } } } } }
function segFollow22(e){ let px=e.x+e.w/2, py=e.y+e.h/2; for(const s of e.segs){ if(s.dead) continue; const ddx=s.cx-px, ddy=s.cy-py; const l=Math.hypot(ddx,ddy)||1; const sp=s.idx===0?32:26; s.cx=px+ddx/l*sp; s.cy=py+ddy/l*sp; s.ang=Math.atan2(py-s.cy,px-s.cx); s.x=s.cx-s.w/2; s.y=s.cy-s.h/2; px=s.cx; py=s.cy; } }
function probeUpdate(e,dt){ const b=e.boss22; if(!b||b.dead||b.flee22>0){ partDie22(e,null,true); return; } const [tx,ty]=pc22(); e.oa+=dt*0.9; const gx=tx+Math.cos(e.oa)*150, gy=ty-50+Math.sin(e.oa*1.3)*70;
  const cx=e.x+e.w/2, cy=e.y+e.h/2; e.vx+=((gx-cx)*2.4-e.vx)*Math.min(1,dt*2.5); e.vy+=((gy-cy)*2.4-e.vy)*Math.min(1,dt*2.5); const v=Math.hypot(e.vx,e.vy); if(v>260){ e.vx*=260/v; e.vy*=260/v; } e.x+=e.vx*dt; e.y+=e.vy*dt; e.dir=tx>cx?1:-1;
  e.sh22=(e.sh22==null?1.5+Math.random()*1.5:e.sh22)-dt; if(e.sh22<=0){ e.sh22=2.8; laser22(cx,cy,tx,ty,360,16,0.08); sfx('zap'); } touch22(e,MOBS[e.t].dmg,dt); }
// ---------- Die Zwillinge ----------
function zwUpdate(e,dt){ const [tx,ty]=pc22(); const o=e.tw22, both=o&&!o.dead; const cx=e.x+e.w/2, cy=e.y+e.h/2; const ret=e.t==='retinazer22'; const enr=!both;
  if(shouldFlee22(e)){ e.flee22-=dt; e.vy-=500*dt; e.y+=e.vy*dt; e.face=-Math.PI/2; if(o&&!o.dead&&!(o.flee22>0)) o.flee22=e.flee22; if(e.flee22<=0) vanish22(e); return; }
  // Phase der Leiste: 1 + verwandelt/zerstört je Auge
  const ph=Math.min(3,1+((e.p2||e.dead)?1:0)+(o?((o.p2||o.dead)?1:0):1)); e.ph20=ph; if(o) o.ph20=ph;
  if(!e.p2&&!e.tr22&&e.hp<e.maxhp*0.5){ e.tr22=1.7; e.inv20=1.7; sfx('roar'); G.cam.shake=8; if(typeof banner20==='function') banner20(MOBS[e.t].n+' verwandelt sich!',ret?'Die Linse bricht – darunter: eine Laserkanone.':'Das Auge reißt auf – grünes Feuer!','#ff6a5a'); }
  if(e.tr22>0){ e.tr22-=dt; e.spin22=(e.spin22||0)+dt*(5+(1.7-e.tr22)*14); e.face=e.spin22; e.vx*=Math.pow(0.1,dt); e.vy*=Math.pow(0.1,dt); e.x+=e.vx*dt; e.y+=e.vy*dt;
    if(e.tr22<0.85&&!e.p2){ e.p2=1; BOSS20.flash=0.3; G.cam.shake=12; sfx('boom'); for(let i=0;i<60;i++){ const a=Math.random()*Math.PI*2, v=80+Math.random()*300; G.parts.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,life:0.6+Math.random()*0.6,col:['#7a0000','#c02020','#d8d8e0','#8a8a94',ret?'#ff4040':'#40ff40'][i%5],sz:2+(i%2)}); } }
    if(e.tr22<=0){ e.tr22=0; e.st22='hover'; e.t22=1; } touch22(e,MOBS[e.t].dmg,dt); return; }
  const want=Math.atan2(ty-cy,tx-cx); e.st22=e.st22||'hover'; e.t22=(e.t22==null?2:e.t22)-dt; e.sw22=(e.sw22==null?7:e.sw22)-dt; if(e.sw22<=0){ e.sw22=7+Math.random()*2; e.side=-(e.side||1); }
  const spd=(enr?1.3:1)*(e.p2?1.15:1);
  if(e.st22==='dash'){ e.dt22-=dt; e.x+=e.vx*dt; e.y+=e.vy*dt; e.face=Math.atan2(e.vy,e.vx); if(Math.random()<0.5) G.parts.push({x:cx,y:cy,vx:-e.vx*0.1,vy:-e.vy*0.1,life:0.3,col:ret?'#ff5050':'#60ff60',sz:2,light:0.5});
    if(e.dt22<=0){ e.dn22--; e.vx*=0.3; e.vy*=0.3; if(e.dn22>0){ e.dw22=0.35; e.st22='aim'; } else { e.st22='hover'; e.t22=ret?1.2:2.5; } } touch22(e,MOBS[e.t].dmg*1.15,dt); return; }
  if(e.st22==='aim'){ e.dw22-=dt; e.vx*=Math.pow(0.05,dt); e.vy*=Math.pow(0.05,dt); e.x+=e.vx*dt; e.y+=e.vy*dt; e.face+=(((want-e.face)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*12);
    if(e.dw22<=0){ const v=(e.p2?720:600)*(enr?1.15:1); e.vx=Math.cos(want)*v; e.vy=Math.sin(want)*v; e.st22='dash'; e.dt22=e.p2?0.5:0.6; sfx('swish'); } touch22(e,MOBS[e.t].dmg,dt); return; }
  // Schweben
  const VW=G.VW||600, VH=G.VH||340; let gx, gy; if(ret){ gx=tx+(e.side||1)*Math.min(250,VW*0.33); gy=ty-Math.min(140,VH*0.3); } else if(e.p2&&e.fl22>0){ gx=tx-(e.side||1)*120; gy=ty-30; } else { gx=tx-(e.side||1)*Math.min(210,VW*0.28); gy=ty-Math.min(115,VH*0.24); }
  const k=2.4, mx=360*spd; let dvx=(gx-cx)*k, dvy=(gy-cy)*k; const dl=Math.hypot(dvx,dvy); if(dl>mx){ dvx*=mx/dl; dvy*=mx/dl; } e.vx+=(dvx-e.vx)*Math.min(1,dt*3); e.vy+=(dvy-e.vy)*Math.min(1,dt*3); e.x+=e.vx*dt; e.y+=e.vy*dt;
  e.face=e.face==null?want:e.face+((((want-e.face)%(Math.PI*2))+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*8); e.dir=tx>cx?1:-1;
  const mx0=cx+Math.cos(e.face)*24, my0=cy+Math.sin(e.face)*24;
  if(ret){ if(!e.p2){ if(e.t22<=0){ e.t22=enr?0.9:1.4; laser22(mx0,my0,tx,ty,430,22,0.05); sfx('zap'); } }
    else { e.bc22=(e.bc22||0); if(e.t22<=0){ if(e.bc22>0){ e.bc22--; e.t22=0.16; laser22(mx0,my0,tx,ty,500,20,0.1); sfx('zap'); } else { e.bc22=enr?8:6; e.t22=1.8; } } e.ds22=(e.ds22==null?6:e.ds22)-dt; if(e.ds22<=0){ e.ds22=9; e.st22='aim'; e.dn22=2; e.dw22=0.4; } } }
  else { if(!e.p2){ if(e.t22<=0){ e.t22=enr?1.4:2.2; const a=want; mp22({k:'feuer',x:mx0,y:my0,vx:Math.cos(a)*300,vy:Math.sin(a)*300,dmg:26,life:3,r:6}); sfx('fire'); } e.ds22=(e.ds22==null?5:e.ds22)-dt; if(e.ds22<=0){ e.ds22=8; e.st22='aim'; e.dn22=3; e.dw22=0.4; } }
    else { e.fl22=(e.fl22==null?4:e.fl22)-dt; if(e.fl22>0){ e.fq22=(e.fq22||0)-dt; if(e.fq22<=0){ e.fq22=0.045; const a=e.face+(Math.random()-0.5)*0.35, v=260+Math.random()*80; mp22({k:'flamme',x:mx0+Math.cos(e.face)*18,y:my0+Math.sin(e.face)*18,vx:Math.cos(a)*v+e.vx,vy:Math.sin(a)*v+e.vy,dmg:15,life:0.7,r:7}); if(Math.random()<0.15) sfx('fire'); } }
      else if(e.fl22<-2.2){ e.fl22=4; e.st22='aim'; e.dn22=enr?5:4; e.dw22=0.3; } } }
  touch22(e,MOBS[e.t].dmg,dt); }
// ---------- Der Stahlschädel ----------
function stUpdate(e,dt){ const [tx,ty]=pc22(); const cx=e.x+e.w/2, cy=e.y+e.h/2;
  if(shouldFlee22(e)){ e.flee22-=dt; e.vy-=500*dt; e.y+=e.vy*dt; e.spinA=(e.spinA||0)+dt*14; if(e.flee22<=0) vanish22(e); return; }
  phase22(e); const ph=e.ph20||1; const hands=(e.hands||[]).filter(h=>!h.dead).length;
  e.sc22=(e.sc22==null?(ph>=2?3:12):e.sc22)-dt; if(e.spin22>0) e.spin22-=dt;
  if(e.sc22<=0&&!(e.spin22>0)&&(ph>=2||hands===0)){ e.spin22=ph>=3?5:4; e.sc22=(ph>=3?7:11)+e.spin22; sfx('saw'); if(typeof banner20==='function'&&!e.sm22){ e.sm22=1; msg('Schrott-Schorsch dreht durch!','#ff6a5a'); } }
  if(hands===0&&!(e.spin22>0)) e.sc22=Math.min(e.sc22,1.2);
  const spinning=e.spin22>0; let gx=tx, gy=ty-Math.min(150,(G.VH||340)*0.3), mx=300; if(spinning){ gy=ty; mx=ph>=3?330:260; }
  const k=spinning?3:2; let dvx=(gx-cx)*k, dvy=(gy-cy)*k; const dl=Math.hypot(dvx,dvy); if(dl>mx){ dvx*=mx/dl; dvy*=mx/dl; } e.vx+=(dvx-e.vx)*Math.min(1,dt*(spinning?4:2.5)); e.vy+=(dvy-e.vy)*Math.min(1,dt*(spinning?4:2.5)); e.x+=e.vx*dt; e.y+=e.vy*dt;
  e.spinA=spinning?(e.spinA||0)+dt*16:((e.spinA||0)%(Math.PI*2))*Math.pow(0.02,dt); e.dir=tx>cx?1:-1;
  if(spinning&&Math.random()<dt*20) sparks22(cx+(Math.random()-0.5)*e.w,cy+(Math.random()-0.5)*e.h);
  if(ph>=3&&!spinning){ e.rg22=(e.rg22==null?2:e.rg22)-dt; if(e.rg22<=0){ e.rg22=3.6; const n=10; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2+G.clock; mp22({k:'orb',x:cx,y:cy,vx:Math.cos(a)*220,vy:Math.sin(a)*220,dmg:20,life:2.4,r:5}); } sfx('zap'); } }
  touch22(e,MOBS[e.t].dmg*(spinning?1.35:1),dt); }
function handUpdate(h,dt){ const e=h.skull; if(!e||e.dead||e.flee22>0){ if(e&&e.flee22>0){ h.cy-=400*dt; h.x=h.cx-h.w/2; h.y=h.cy-h.h/2; return; } partDie22(h,null,true); return; } const [tx,ty]=pc22(); const ph=e.ph20||1; const sc=e.x+e.w/2, scy=e.y+e.h/2;
  const bx=sc+h.ox+Math.sin(G.clock*1.7+h.ox)*8, by=scy+h.oy+Math.cos(G.clock*1.3+h.oy)*8; h.t22-=dt*(ph>=3?1.35:1); h.st22=h.st22||'idle';
  if(h.st22==='idle'){ h.cx+=(bx-h.cx)*Math.min(1,dt*6); h.cy+=(by-h.cy)*Math.min(1,dt*6); h.aim=Math.atan2(ty-h.cy,tx-h.cx);
    if(h.t22<=0){ if(h.hk==='saege'||h.hk==='zange'){ h.st22='lunge'; h.lt=h.hk==='saege'?0.9:0.7; const a=Math.atan2(ty-h.cy,tx-h.cx), v=h.hk==='saege'?520:640; h.vx=Math.cos(a)*v; h.vy=Math.sin(a)*v; h.t22=h.hk==='saege'?3.4:4.2; sfx(h.hk==='saege'?'saw':'swish'); }
      else if(h.hk==='kanone'){ h.t22=2.6; const dx=tx-h.cx, dy=ty-h.cy, tt=1.1; mp22({k:'bombe',x:h.cx,y:h.cy,vx:dx/tt,vy:dy/tt-0.5*420*tt,grav:420,dmg:34,life:3.5,r:5}); h.rec=0.25; sfx('shotgun'); }
      else { h.t22=1.7; h.bc=ph>=3?3:1; } } }
  else { h.lt-=dt; h.cx+=h.vx*dt; h.cy+=h.vy*dt; h.aim=Math.atan2(h.vy,h.vx); if(h.lt<=0) h.st22='idle'; if(h.hk==='saege'&&Math.random()<dt*30) sparks22(h.cx,h.cy); }
  if(h.hk==='laser'&&h.bc>0){ h.bf=(h.bf||0)-dt; if(h.bf<=0){ h.bf=0.18; h.bc--; laser22(h.cx+Math.cos(h.aim)*16,h.cy+Math.sin(h.aim)*16,tx,ty,460,22,0.06); sfx('zap'); } }
  if(h.rec>0) h.rec-=dt; h.x=h.cx-h.w/2; h.y=h.cy-h.h/2; touch22(h,MOBS[h.t].dmg*(h.st22==='lunge'?1.2:0.8),dt); }
// ---------- Weiterleitung von KI, Treffern und Tod ----------
const _updateBoss22=updateBoss; updateBoss=function(e,dt){ const d=MOBS[e.t]; if(d&&(d.mech22||d.part22)){ if(e.inv20>0) e.inv20-=dt; if(e.hurtT>0) e.hurtT-=dt;
    try{ if(e.t==='zerstoerer22') zerUpdate(e,dt); else if(e.t==='zerglied22'){ const h=e.head22; if(!h||h.dead) partDie22(e,null,true); else touch22(e,MOBS[e.t].dmg,dt); } else if(e.t==='sonde22') probeUpdate(e,dt); else if(d.mech22==='zw') zwUpdate(e,dt); else if(e.t==='stahlschaedel22') stUpdate(e,dt); else if(e.t==='stahlhand22') handUpdate(e,dt); }catch(err){ if(!M22.err){ M22.err=1; console.error('mech22',err); } } return; }
  return _updateBoss22.apply(this,arguments); };
const _hurtMob22=hurtMob; hurtMob=function(e,dmg,src,kb){ const d=e&&MOBS[e.t]; if(!d||e.dead||!(d.part22||d.mech22)) return _hurtMob22.apply(this,arguments);
  if(d.part22){ const h=e.head22; if(h){ if(h.dead||h.inv20>0) return; const now=G.clock; const m=(h.segHit22!=null&&now-h.segHit22<0.12)?0.3:(e.tail?1:0.8); h.segHit22=now; const v=dmg*m; h.hp-=v; num(e.x+e.w/2,e.y,Math.round(v),'#ffeb3b'); e.hurtT=0.15; sparks22(e.x+e.w/2,e.y+e.h/2); sfx('clang'); if(h.hp<=0) killMob(h,src); return; }
    if(e.inv20>0) return; e.hp-=dmg; e.hurtT=0.2; num(e.x+e.w/2,e.y,Math.round(dmg),'#ffeb3b'); sparks22(e.x+e.w/2,e.y+e.h/2); sfx('clang'); if(e.hp<=0) partDie22(e,src); return; }
  if(e.t==='stahlschaedel22'&&e.spin22>0) dmg*=0.5; const r=_hurtMob22.call(this,e,dmg,src,0); if(!e.dead) sparks22(e.x+e.w/2,e.y+e.h/3); return r; };
function partDie22(e,src,quiet){ if(e.dead) return; e.dead=true; const x=e.x+e.w/2, y=e.y+e.h/2; if(quiet&&e.t==='zerglied22'){ return; }
  sfx('boom'); for(let i=0;i<(e.t==='stahlhand22'?40:16);i++){ const a=Math.random()*Math.PI*2, v=60+Math.random()*260; G.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,life:0.5+Math.random()*0.5,col:['#ffd54f','#ff7a20','#8a8a94','#3a3a40'][i%4],sz:2,light:0.6}); }
  if(e.t==='stahlhand22'&&!quiet){ G.cam.shake=Math.max(G.cam.shake||0,9); msg({saege:'Die Säge',zange:'Die Zange',kanone:'Die Kanone',laser:'Der Laser'}[e.hk]+' von Schrott-Schorsch ist zerstört!','#ffd54f'); try{ gainXP(MOBS[e.t].xp); }catch(err){} }
  if(e.t==='sonde22'&&!quiet){ try{ gainXP(MOBS[e.t].xp); }catch(err){} if(Math.random()<0.25) spawnDrop('herz'in ITEMS?'herz':'kronkorken',1,x,y); } }
const _killMob22b=killMob; killMob=function(e,src){ const d=e&&MOBS[e.t]; if(d&&d.part22){ if(!e.dead) partDie22(e,src); return; } const was=e.dead; const r=_killMob22b.apply(this,arguments); try{ if(!was&&d&&d.mech22) mechDead22(e); }catch(err){ console.error(err); } return r; };
function loot22(x,y,soul){ const R=(a,b)=>a+Math.random()*(b-a+1)|0; spawnDrop('heiligbarren22',R(20,30),x,y); spawnDrop(soul,R(25,40),x+8,y); spawnDrop('kronkorken',R(150,220),x-8,y); if(Math.random()<0.5) spawnDrop('seelelicht22',R(3,6),x,y); }
function mechDead22(e){ const x=e.x+e.w/2, y=e.y+e.h/2; G.flags.mech22=G.flags.mech22||{};
  if(e.t==='zerstoerer22'){ let i=0; for(const s of e.segs){ if(s.dead) continue; const sx=s.cx, sy=s.cy; M22.fx.push({t:0.05*(i++),x:sx,y:sy}); s.dead=true; } for(const o of G.ents) if(o.t==='sonde22'&&!o.dead) partDie22(o,null,false); loot22(x,y-10,'seelemacht22'); G.flags.mech22.zer=1; }
  else if(e.t==='stahlschaedel22'){ for(const h of e.hands||[]) if(!h.dead) partDie22(h,null,true); loot22(x,y,'seeleschreck22'); G.flags.mech22.st=1; }
  else { const o=e.tw22; if(o&&!o.dead){ G.boss=o; o.ph20=Math.max(o.ph20||1,2); msg(`${MOBS[e.t].n} ist zerstört! ${MOBS[o.t].n} rast vor Wut!`,'#ff8a80'); if(typeof banner20==='function') banner20('Noch einer!',MOBS[o.t].n+' kämpft allein weiter – schneller und wütender.','#ff6a5a'); return; } loot22(x,y,'seelesicht22'); G.flags.mech22.zw=1; G.flags.boss_zwillinge22=true; }
  const f=G.flags.mech22; if(f.zer&&f.zw&&f.st&&!f.all){ f.all=1; setTimeout(()=>{ if(typeof banner20==='function') banner20('Alle Schrott-Bosse besiegt!','Am Amboss wartet heilige Ausrüstung – aus Heiligbarren und Seelen.','#ffd54f'); sfx('level'); },3500); } }
// ---------- Zeichnen ----------
function dimg22(k,x,y,ang,flip,sc,alpha){ const im=M22.img[k]; if(!im||!im.complete||!im.width) return; const w=im.width*(sc||1), h=im.height*(sc||1); ctx.save(); ctx.translate(x,y); if(ang) ctx.rotate(ang); if(flip) ctx.scale(1,-1); if(alpha!=null) ctx.globalAlpha=alpha; ctx.drawImage(im,-w/2,-h/2,w,h); ctx.restore(); }
function flash22(k,x,y,ang,flip,sc,a){ ctx.save(); ctx.globalCompositeOperation='lighter'; dimg22(k,x,y,ang,flip,sc,a); ctx.restore(); }
function drawMech22(e,ox,oy){ const cx=e.x+e.w/2+ox, cy=e.y+e.h/2+oy; const hit=e.hurtT>0;
  if(e.t==='zerglied22'){ const k=e.tail?'zer_schwanz':'zer_glied'; const flip=Math.cos(e.ang||0)<0; dimg22(k,cx,cy,e.ang||0,flip,1); if(hit) flash22(k,cx,cy,e.ang||0,flip,1,0.45); return; }
  if(e.t==='zerstoerer22'){ const flip=Math.cos(e.ang||0)<0; dimg22('zer_kopf',cx,cy,e.ang||0,flip,1); if(hit||e.inv20>0) flash22('zer_kopf',cx,cy,e.ang||0,flip,1,0.5); return; }
  if(e.t==='sonde22'&&M22.img.sonde&&M22.img.sonde.complete&&M22.img.sonde.width){ const P=G.player; const fl=P?(P.x<e.x):false; dimg22('sonde',cx,cy+Math.sin(G.clock*6+e.x*0.1)*1.5,Math.sin(G.clock*4+e.x)*0.08,fl,1); if(hit) flash22('sonde',cx,cy,0,fl,1,0.5); return; }
  if(e.t==='sonde22'){ const a=G.clock*3+e.x*0.01; ctx.save(); ctx.translate(cx,cy); ctx.fillStyle='#1a1a20'; ctx.beginPath(); ctx.arc(0,0,9.5,0,7); ctx.fill(); ctx.fillStyle='#5a5e68'; ctx.beginPath(); ctx.arc(0,0,8,0,7); ctx.fill(); ctx.fillStyle='#8a8f9a'; ctx.beginPath(); ctx.arc(-2,-2,4.5,0,7); ctx.fill();
    for(let i=0;i<4;i++){ const b=a+i*Math.PI/2; ctx.fillStyle='#3a3e46'; ctx.fillRect(Math.cos(b)*9-1.5,Math.sin(b)*9-1.5,3,3); } const ea=Math.atan2(G.player.y-e.y,G.player.x-e.x); ctx.fillStyle='#ff2a2a'; ctx.beginPath(); ctx.arc(Math.cos(ea)*3,Math.sin(ea)*3,2.6,0,7); ctx.fill(); ctx.fillStyle='#fff'; ctx.fillRect(Math.cos(ea)*3-1,Math.sin(ea)*3-1,1,1); if(hit){ ctx.globalCompositeOperation='lighter'; ctx.fillStyle='rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(0,0,9,0,7); ctx.fill(); } ctx.restore(); return; }
  if(MOBS[e.t].mech22==='zw'){ const ret=e.t==='retinazer22'; const k=ret?(e.p2?'zw_ret2':'zw_ret'):(e.p2?'zw_spa2':'zw_spa'); const f=e.face||0; const flip=Math.cos(f)<0; const sc=e.p2&&!ret?0.95:1;
    dimg22(k,cx,cy,f,flip,sc); if(hit||e.inv20>0) flash22(k,cx,cy,f,flip,sc,e.inv20>0?0.35+0.3*Math.abs(Math.sin(G.clock*20)):0.5); return; }
  if(e.t==='stahlhand22'){ const s=e.skull; if(s&&!s.dead){ const sx=s.x+s.w/2+ox+Math.sign(e.ox)*20, sy=s.y+s.h/2+oy+16; const hx=cx, hy=cy; const mx=(sx+hx)/2+Math.sign(e.ox)*22, my=(sy+hy)/2+30; bone22(sx,sy,mx,my); bone22(mx,my,hx,hy); ctx.fillStyle='#3a3a42'; ctx.beginPath(); ctx.arc(mx,my,5,0,7); ctx.fill(); ctx.fillStyle='#8a8f9a'; ctx.beginPath(); ctx.arc(mx-1,my-1,2.5,0,7); ctx.fill(); }
    const k={saege:'st_saege',zange:'st_zange',kanone:'st_kanone',laser:'st_laser'}[e.hk]; let a=e.aim||0; if(e.hk==='saege'||e.hk==='zange'){ if(e.st22!=='lunge') a=Math.atan2(cy-(s?s.y+s.h/2+oy:cy),cx-(s?s.x+s.w/2+ox:cx)); } const flip=Math.cos(a)<0; const rx=e.rec>0?-Math.cos(a)*e.rec*20:0, ry=e.rec>0?-Math.sin(a)*e.rec*20:0;
    dimg22(k,cx+rx,cy+ry,a,flip,1); if(hit) flash22(k,cx+rx,cy+ry,a,flip,1,0.5);
    if(e.hk==='saege'){ ctx.save(); ctx.translate(cx+Math.cos(a)*10,cy+Math.sin(a)*10); ctx.rotate(G.clock*30); ctx.strokeStyle='rgba(255,255,255,0.35)'; ctx.lineWidth=1; for(let i=0;i<3;i++){ ctx.beginPath(); ctx.arc(0,0,9+i*2,i,i+1.6); ctx.stroke(); } ctx.restore(); } return; }
  if(e.t==='stahlschaedel22'){ const a=e.spin22>0?e.spinA:(e.spinA||0); const bob=Math.sin(G.clock*2.2)*2; dimg22('st_kopf',cx,cy+bob,a,false,0.82); if(hit||e.inv20>0) flash22('st_kopf',cx,cy+bob,a,false,0.82,0.45); return; } }
function hpbar22(e,ox,oy){ if(!(e.hp<e.maxhp)) return; const x=Math.round(e.x+e.w/2+ox), y=Math.round(e.y+e.h+oy+4); const bw=e.t==='sonde22'?18:28, f=Math.max(0,e.hp/e.maxhp); ctx.fillStyle='#120a06'; ctx.fillRect(x-bw/2-1,y,bw+2,4); ctx.fillStyle='#3a1410'; ctx.fillRect(x-bw/2,y+1,bw,2); ctx.fillStyle=f>0.5?'#e8c040':'#e85030'; ctx.fillRect(x-bw/2,y+1,Math.round(bw*f),2); }
function bone22(x0,y0,x1,y1){ const im=M22.img.st_arm; if(!im||!im.complete||!im.width) return; const L=Math.hypot(x1-x0,y1-y0); ctx.save(); ctx.translate((x0+x1)/2,(y0+y1)/2); ctx.rotate(Math.atan2(y1-y0,x1-x0)); ctx.drawImage(im,-L/2-4,-im.height/2*0.8,L+8,im.height*0.8); ctx.restore(); }
const _drawEnt22=drawEnt; drawEnt=function(e,ox,oy){ const d=e&&e.kind==='mob'&&MOBS[e.t]; if(d&&(d.mech22||d.part22)){ try{ drawMech22(e,ox,oy); if(e.t==='stahlhand22'||e.t==='sonde22') hpbar22(e,ox,oy); }catch(err){} return; } return _drawEnt22.apply(this,arguments); };
// Glühen nach dem Licht (Augen, Laser, Feuer bleiben in der Nacht sichtbar)
function glow22(x,y,r,c,a){ const g=ctx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,c); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.globalAlpha=a; ctx.fillStyle=g; ctx.fillRect(x-r,y-r,r*2,r*2); }
const _drawLight22=drawLight; drawLight=function(v){ const r=_drawLight22.apply(this,arguments); try{ const ox=v&&v.ox!=null?v.ox:0, oy=v&&v.oy!=null?v.oy:0; let any=G.mp22&&G.mp22.length; if(!any) for(const e of G.ents) if(!e.dead&&e.kind==='mob'&&MOBS[e.t]&&(MOBS[e.t].mech22||MOBS[e.t].part22)){ any=true; break; } if(!any&&!M22.fx.length) return r;
    ctx.save(); ctx.globalCompositeOperation='lighter';
    for(const e of G.ents){ if(e.dead||e.kind!=='mob') continue; const d=MOBS[e.t]; if(!d||!(d.mech22||d.part22)) continue; const x=e.x+e.w/2+ox, y=e.y+e.h/2+oy; if(x<-120||x>G.VW+120||y<-120||y>G.VH+120) continue;
      if(e.t==='zerglied22'){ glow22(x,y,10,'rgba(255,60,40,1)',e.flash22>0?0.9:0.25); }
      else if(e.t==='zerstoerer22'){ const a=e.ang||0; glow22(x+Math.cos(a)*34,y+Math.sin(a)*34,20,'rgba(255,210,90,1)',0.5); }
      else if(e.t==='sonde22') glow22(x+((G.player&&G.player.x<e.x)?-8:8),y+2,7,'rgba(255,60,40,1)',0.5);
      else if(d.mech22==='zw'){ const f=e.face||0; glow22(x+Math.cos(f)*9,y+Math.sin(f)*9,22,e.t==='retinazer22'?'rgba(255,60,40,1)':'rgba(80,255,60,1)',0.5); }
      else if(e.t==='stahlschaedel22'){ const a=e.spinA||0; for(const s of [-1,1]){ const ex=x+Math.cos(a)*s*13-Math.sin(a)*(-6), ey=y+Math.sin(a)*s*13+Math.cos(a)*(-6); glow22(ex,ey,16,'rgba(255,40,30,1)',0.75); } }
      else if(e.t==='golem22'){ glow22(x,y-31,22,'rgba(255,150,30,1)',0.5+0.25*Math.max(0,Math.sin(G.clock*6))); if(e.fh){ const hx=e.fh.x+ox, hy=e.fh.y+oy; for(const q of [-1,1]) glow22(hx+q*8,hy-5,10,'rgba(255,190,40,1)',0.8); } }
      else if(e.t==='golemkopf22'){ for(const q of [-1,1]) glow22(x+q*9,y-6,10,'rgba(255,190,40,1)',0.8); }
      else if(e.t==='stahlhand22'&&e.hk==='laser') glow22(x+Math.cos(e.aim||0)*16,y+Math.sin(e.aim||0)*16,12,'rgba(255,60,40,1)',0.5); }
    ctx.restore(); drawMp22(ox,oy); }catch(err){ if(!M22.gerr){ M22.gerr=1; console.warn(err); } } return r; };
// Licht in der Lichtkarte (damit Gegner auch in Höhlen/Nacht sichtbar sind)
const _computeLight22=computeLight; computeLight=function(x0,y0,w,h){ _computeLight22(x0,y0,w,h); try{ const add=(px,py,R,mx)=>{ const a=Math.floor(px/T)-x0, b=Math.floor(py/T)-y0; for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){ if(a+i<0||b+j<0||a+i>=w||b+j>=h) continue; const q=(b+j)*w+(a+i); const v=mx-Math.hypot(i,j)*(mx/(R+1)); if(LG[q]<v) LG[q]=v; } };
  for(const e of G.ents){ if(e.dead||e.kind!=='mob') continue; const d=MOBS[e.t]; if(!d) continue; if(d.mech22) add(e.x+e.w/2,e.y+e.h/2,5,0.85); else if(e.t==='stahlhand22'||e.t==='sonde22') add(e.x+e.w/2,e.y+e.h/2,2,0.6); else if(e.t==='zerglied22'&&e.idx%3===0) add(e.cx,e.cy,2,0.5); else if(e.t==='fee'||e.t==='einhorn') add(e.x+e.w/2,e.y+e.h/2,3,0.7); }
  for(const p of (G.mp22||[])) add(p.x,p.y,1,0.6); }catch(e){} };
// Leiste: Zwillinge gemeinsam anzeigen
const _update22c=update; update=function(dt){ _update22c(dt); try{ const s=G.timeScale20&&G.timeScale20<1?dt*G.timeScale20:dt; if(G.state==='play'&&!G.paused){ mpUpdate22(s);
      for(const f of M22.fx){ f.t-=s; if(f.t<=0){ f.done=1; for(let i=0;i<14;i++){ const a=Math.random()*Math.PI*2, v=50+Math.random()*200; G.parts.push({x:f.x,y:f.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-50,life:0.5+Math.random()*0.4,col:['#ffd54f','#ff7a20','#8a8f9a','#2a2a30'][i%4],sz:2,light:0.7}); } if(Math.random()<0.3) sfx('boom'); G.cam.shake=Math.max(G.cam.shake||0,4); } } M22.fx=M22.fx.filter(f=>!f.done); }
    twinBar22(); }catch(e){} };
function twinBar22(){ const b=G.boss; if(b&&!b.dead&&MOBS[b.t]&&MOBS[b.t].mech22==='zw'){ const o=b.tw22; const hp=Math.max(0,b.hp)+(o&&!o.dead?Math.max(0,o.hp):0), mx=b.maxhp+(o?o.maxhp:0); const f=hp/mx; const el=document.getElementById('bosshp'); if(el){ const i=el.querySelector('i'); if(i) i.style.width=(f*100)+'%'; const c=el.querySelector('b.chip20'); if(c&&parseFloat(c.style.width)<f*100) c.style.width=(f*100)+'%'; }
      const nm=document.getElementById('bossname'); const ph=b.ph20||1; const k='zw|'+ph; if(nm&&(nm.dataset.k22!==k||!nm.querySelector('.zw22'))){ nm.dataset.k22=k; nm.dataset.k=MOBS[b.t].n+'|'+ph; nm.innerHTML=`<span class="zw22">Die Glotzzwillinge</span><span class="ph20">${'◆'.repeat(ph)}${'◇'.repeat(3-ph)}</span>`; } const t=document.getElementById('bosstxt'); if(t) t.textContent=Math.ceil(hp)+' / '+mx; } }
const _hud22=UI.hud; UI.hud=function(dt){ const r=_hud22.apply(UI,arguments); try{ if(G.boss&&!G.boss.dead&&G.boss.b20){ bossUI20(0); twinBar22(); } }catch(e){} return r; };
// Laden: laufende Bosskämpfe werden nicht gespeichert
const _loadGame22b=loadGame; loadGame=function(){ const r=_loadGame22b.apply(this,arguments); try{ G.mp22=[]; M22.fx=[]; }catch(e){} return r; };
const _newGame22b=newGame; newGame=function(){ const r=_newGame22b.apply(this,arguments); try{ G.mp22=[]; M22.fx=[]; }catch(e){} return r; };
// ---------- Der Golem im Dschungeltempel (Sonnenbatterie am Tempel benutzen) ----------
I('sonnenbatterie22',{n:'Baustellenleuchte',type:'summon',st:5,ic:'offering',col:'#ffb020',mech22:'go',d:'Im Dschungeltempel benutzen (Hardmode): weckt Beton-Bodo.'});
I('golemfaust22',{n:'Bodos Faust',type:'weapon',st:1,ic:'sword',col:'#c08040',dmg:92,rate:0.42,reach:4,kb:1,d:'Schlägt mit der Wucht eines Betonmischers.'});
I('sonnenstein22',{n:'Warnblinker',type:'armor',st:1,slot:'acc',ic:'ring',col:'#ffb020',def:6,d:'Zubehör: +6 Verteidigung. Blinkt beruhigend orange.'});
I('picksaege22',{n:'Spitzsäge',type:'tool',st:1,ic:'pick',col:'#c08040',tool:{pick:20,axe:7,hand:3},dmg:38,rate:0.15,reach:5,d:'Das beste Werkzeug: Spitzhacke und Axt in einem.'});
RECIPES.push({o:'sonnenbatterie22',i:{echsenei21:1,heiligbarren22:4,tempelziegel21:10},at:'amboss'});
try{ (LOOT.tempel21=LOOT.tempel21||[]).push(['sonnenbatterie22',1,1,0.4]); }catch(e){}
Object.assign(MOBS,{
 golem22:{n:'Beton-Bodo',hp:14000,spd:200,dmg:52,w:72,h:74,xp:4000,boss:true,mech22:'go',col:'#c08040',bestB21:'Boss · Dschungeltempel'},
 golemkopf22:{n:'Bodos Kopf',hp:4000,spd:0,dmg:40,w:50,h:42,xp:500,boss:true,part22:true},
 golemfaust_e22:{n:'Bodos Faust',hp:2200,spd:0,dmg:46,w:30,h:30,xp:200,boss:true,part22:true}});
BOSS20.cfg.golem22={s:1,hp:1,title:'BETON-BODO',sub:'Der Polier des Tempels – und er hat schlechte Laune'};
try{ if(ART.crea) ART.crea.golem22=[BART22.go_kopf]; BIMG21.golem22=BART22.go_kopf; }catch(e){}
const _summon22go=summon; summon=function(id){ const d=ITEMS[id]; if(!d||d.mech22!=='go') return _summon22go.apply(this,arguments); const P=G.player; const px=Math.floor((P.x+P.w/2)/T), py=Math.floor((P.y+P.h/2)/T);
  if(G.boss&&!G.boss.dead){ msg('Ein Boss ist schon da!'); return; } if(!G.flags.hard21){ msg('Die Leuchte bleibt dunkel. Erst im Hardmode.','#ff8a80'); return; } if(zoneAt21(px,py)!=='tempel'){ msg('Die Baustellenleuchte wirkt nur im Dschungeltempel.','#ff8a80'); return; }
  removeItem(id,1); const e=makeMob('golem22',px+(P.dir>0?8:-8),py,{boss:true}); e.x=Math.max(e.x,0); const hd=makeMob('golemkopf22',0,0,{boss:true,b20:1}); hd.golem=e; e.head=hd; hd.cx=e.x+e.w/2; hd.cy=e.y-14; hd.x=hd.cx-hd.w/2; hd.y=hd.cy-hd.h/2; e.fists=[]; for(const s of [-1,1]){ const f=makeMob('golemfaust_e22',0,0,{boss:true,b20:1}); f.golem=e; f.side=s; f.cx=e.x+e.w/2+s*50; f.cy=e.y+e.h*0.45; f.st22='idle'; f.t22=1.5+(s>0?1:0); f.x=f.cx-f.w/2; f.y=f.cy-f.h/2; f.sx=f.cx; f.sy=f.cy; e.fists.push(f); }
  G.ents.push(e.fists[0],e,hd,e.fists[1]); bossStart22(e); sfx('thud'); msg('Beton knirscht. Beton-Bodo erwacht!','#ff1744'); };
function goUpdate(e,dt){ const [tx,ty]=pc22(); const P=G.player; const cx=e.x+e.w/2;
  if(P.dead||Math.hypot(tx-cx,ty-e.y)>90*T){ if(!e.flee22){ e.flee22=1; msg('Beton-Bodo macht Feierabend …','#ff8a80'); } vanish22(e); for(const f of e.fists||[]) f.dead=true; if(e.head) e.head.dead=true; return; }
  phase22(e); const ph=e.ph20||1; e.vy=Math.min((e.vy||0)+GRAV*dt,600); const wasAir=!!e.air22; e.jt=(e.jt==null?2:e.jt)-dt*(ph>=3?1.4:1);
  if(!e.air22&&e.jt<=0){ e.jt=2.2; const dx=tx-cx; e.vx=Math.max(-260,Math.min(260,dx*1.1)); e.vy=dx===0?-420:-(ph>=2?520:440); e.air22=true; sfx('woodthud'); }
  const ox=e.x, oy=e.y; moveBody(e,dt); const onG=e.onGround||(e.y===oy&&e.vy>=0&&TILES[tget(Math.floor(cx/T),Math.floor((e.y+e.h+2)/T))].s); if(onG&&e.vy>=0){ if(e.air22){ e.air22=false; e.vx=0; G.cam.shake=Math.max(G.cam.shake||0,10); sfx('thud'); partBurst(cx,e.y+e.h,'#8a6a40',26,240); if(ph>=3) for(const d of [-1,1]) eproj20({x:cx+d*e.w*0.45,y:e.y+e.h-7,vx:d*340,vy:0,dmg:20,type:'wave20',life:1.5,light:0.3}); } e.vx*=0.8; }
  e.dir=tx>cx?1:-1; touch22(e,MOBS[e.t].dmg*(e.air22?1.2:1),dt);
  // freier Kopf nach Zerstörung des Kopfes
  if(e.head&&e.head.dead&&!e.free22){ e.free22=1; if(typeof banner20==='function') banner20('Der Kopf löst sich!','Bodos Kopf fliegt frei und feuert aus allen Rohren.','#ff6a5a'); sfx('roar'); e.fh={x:cx,y:e.y-30,vx:0,vy:-120,t:1}; } }
function goHead(h,dt){ const e=h.golem; if(!e||e.dead){ partDie22(h,null,true); return; } const [tx,ty]=pc22(); h.cx=e.x+e.w/2; h.cy=e.y-14+Math.sin(G.clock*2)*1.5; h.x=h.cx-h.w/2; h.y=h.cy-h.h/2;
  h.ft=(h.ft==null?2:h.ft)-dt*((e.ph20||1)>=2?1.3:1); if(h.ft<=0){ h.ft=2.4; const a=Math.atan2(ty-h.cy,tx-h.cx); mp22({k:'feuer',x:h.cx,y:h.cy+6,vx:Math.cos(a)*280,vy:Math.sin(a)*280,dmg:28,life:3,r:6,col22:'o'}); sfx('fire'); }
  if((e.ph20||1)>=2){ h.lt=(h.lt==null?1:h.lt)-dt; if(h.lt<=0){ h.lt=3; for(const s of [-1,1]) laser22(h.cx+s*10,h.cy-4,tx,ty,480,22,0.03); sfx('zap'); } } }
function goFist(f,dt){ const e=f.golem; if(!e||e.dead){ partDie22(f,null,true); return; } const [tx,ty]=pc22(); const ph=e.ph20||1; const sx=e.x+e.w/2+f.side*e.w*0.42, sy=e.y+e.h*0.38; f.sx=sx; f.sy=sy; f.t22-=dt*(ph>=3?1.5:1);
  if(f.st22==='idle'){ f.cx+=(sx+f.side*14-f.cx)*Math.min(1,dt*8); f.cy+=(sy+10-f.cy)*Math.min(1,dt*8); if(f.t22<=0&&Math.hypot(tx-sx,ty-sy)<22*T){ f.st22='out'; f.lt=0.38; const a=Math.atan2(ty-f.cy,tx-f.cx); f.vx=Math.cos(a)*720; f.vy=Math.sin(a)*720; f.t22=2.6; sfx('swish'); } }
  else if(f.st22==='out'){ f.lt-=dt; f.cx+=f.vx*dt; f.cy+=f.vy*dt; if(f.lt<=0){ f.st22='back'; } }
  else { const dx=sx+f.side*14-f.cx, dy=sy+10-f.cy, L=Math.hypot(dx,dy); if(L<10) f.st22='idle'; else { f.cx+=dx/L*Math.min(L,520*dt); f.cy+=dy/L*Math.min(L,520*dt); } }
  f.x=f.cx-f.w/2; f.y=f.cy-f.h/2; touch22(f,MOBS[f.t].dmg*(f.st22==='out'?1.2:0.7),dt); }
function goFree(e,dt){ const h=e.fh; if(!h) return; const [tx,ty]=pc22(); h.t-=dt; const gx=tx, gy=ty-Math.min(140,(G.VH||340)*0.3); h.vx+=((gx-h.x)*2-h.vx)*Math.min(1,dt*2); h.vy+=((gy-h.y)*2-h.vy)*Math.min(1,dt*2); h.x+=h.vx*dt; h.y+=h.vy*dt;
  h.ft=(h.ft==null?1:h.ft)-dt; if(h.ft<=0){ h.ft=(e.ph20||1)>=3?0.9:1.3; for(const s of [-1,1]) laser22(h.x+s*10,h.y-4,tx,ty,500,22,0.05); sfx('zap'); } }
// in die Verteilung einhängen
const _updateBoss22go=updateBoss; updateBoss=function(e,dt){ if(e.t==='golem22'){ if(e.inv20>0) e.inv20-=dt; if(e.hurtT>0) e.hurtT-=dt; try{ goUpdate(e,dt); if(e.free22) goFree(e,dt); }catch(err){ if(!M22.gerr2){ M22.gerr2=1; console.error(err); } } return; }
  if(e.t==='golemkopf22'||e.t==='golemfaust_e22'){ if(e.hurtT>0) e.hurtT-=dt; try{ if(e.t==='golemkopf22') goHead(e,dt); else goFist(e,dt); }catch(err){} return; } return _updateBoss22go.apply(this,arguments); };
const _mechDead22go=mechDead22; mechDead22=function(e){ if(e.t!=='golem22') return _mechDead22go.apply(this,arguments); const x=e.x+e.w/2, y=e.y+e.h/2; for(const p of [e.head].concat(e.fists||[])) if(p&&!p.dead) partDie22(p,null,false); e.fh=null;
  const R=(a,b)=>a+Math.random()*(b-a+1)|0; spawnDrop(['golemfaust22','picksaege22'][Math.random()*2|0],1,x,y-10); if(Math.random()<0.5) spawnDrop('sonnenstein22',1,x+10,y-10); spawnDrop('kronkorken',R(250,350),x-10,y); spawnDrop('tempelziegel21',R(20,40),x,y); G.flags.golem22=1; };
// Zeichnen
const _drawMech22go=drawMech22; drawMech22=function(e,ox,oy){ const cx=e.x+e.w/2+ox, cy=e.y+e.h/2+oy; const hit=e.hurtT>0;
  if(e.t==='golem22'){ dimg22('go_koerper',cx,cy+4,0,false,1); if(hit) flash22('go_koerper',cx,cy+4,0,false,1,0.4); if(e.fh){ const hx=e.fh.x+ox, hy=e.fh.y+oy; dimg22('go_kopf',hx,hy,Math.sin(G.clock*3)*0.08,false,0.9); } return; }
  if(e.t==='golemkopf22'){ dimg22('go_kopf',cx,cy,0,false,1); if(hit) flash22('go_kopf',cx,cy,0,false,1,0.45); return; }
  if(e.t==='golemfaust_e22'){ const sx=(e.sx||e.cx)+ox, sy=(e.sy||e.cy)+oy; const L=Math.hypot(cx-sx,cy-sy), n=Math.max(1,Math.floor(L/7)); for(let i=0;i<=n;i++){ const x=sx+(cx-sx)*i/n, y=sy+(cy-sy)*i/n; ctx.fillStyle='#3a2a1a'; ctx.fillRect(x-3,y-3,6,6); ctx.fillStyle=i%2?'#8a6a4a':'#6a4a30'; ctx.fillRect(x-2,y-2,4,4); }
    const k=e.side<0?'go_faustl':'go_faustr'; const a=Math.atan2(cy-sy,cx-sx)-Math.PI/2; dimg22(k,cx,cy,a,false,1); if(hit) flash22(k,cx,cy,a,false,1,0.45); return; }
  return _drawMech22go.apply(this,arguments); };
