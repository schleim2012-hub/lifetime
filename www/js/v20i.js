// Lifetime 2.0 – Teil I: Bosse im Terraria-Stil (größer, 3 Phasen, neue Angriffsmuster, Boss-Leiste oben, Intro-Karte, Arena-Gefühl)
const BOSS20={cfg:{
  fleischberg:{s:1.75,hp:1.9,title:'DER FLEISCHBERG',sub:'Ein gärender Berg aus allem, was je gestorben ist'},
  geierkoenigin:{s:1.6,hp:1.8,title:'DIE GEIERKÖNIGIN',sub:'Herrscherin über Aas und Himmel'},
  toxic:{s:1.45,hp:1.8,title:'THE TOXIC AVENDTURE',sub:'„Ich wisch euch alle weg!“'},
  rex:{s:1.45,hp:1.8,title:'OBERST KNOCHENHAND & REX',sub:'Kavallerie aus der Hölle'},
  oberst:{s:1.35,hp:1.7,title:'OBERST KNOCHENHAND',sub:'Er gibt niemals auf'},
  tvzombie:{s:1.45,hp:1.8,title:'MAINSTREAM-TV-ZOMBIE',sub:'Sendeschluss ist nie'}},
  intro:0,introE:null,chip:1,chipT:0,flash:0,slow:0,deathT:0};
function initBoss20(e){ const c=BOSS20.cfg[e.t]||{s:1.4,hp:1.6,title:(MOBS[e.t].n||'').toUpperCase(),sub:''}; const ow=e.w, oh=e.h;
  e.w=Math.round(e.w*c.s); e.h=Math.round(e.h*c.s); e.x-=(e.w-ow)/2; e.y-=(e.h-oh); e.bs20=c.s; e.maxhp=Math.round(e.maxhp*c.hp); e.hp=e.maxhp; e.ph20=1; e.b20=1; e.a20=2.5; e.b20t=0;
  BOSS20.intro=3.0; BOSS20.introE=e; BOSS20.chip=1; G.cam.shake=Math.max(G.cam.shake||0,10); }
function phase20(e){ const f=e.hp/e.maxhp; const ph=f>0.66?1:f>0.33?2:3; if(ph<=e.ph20) return; e.ph20=ph; e.inv20=0.9; G.cam.shake=14; BOSS20.flash=0.35; sfx('roar');
  const n=MOBS[e.t].n; if(typeof banner20==='function') banner20(ph===2?'Phase 2':'Letzte Phase',ph===2?`${n} wird wütend!`:`${n} rast vor Zorn!`,'#ff6a5a'); else msg(`${n}: Phase ${ph}!`,'#ff5252');
  for(let i=0;i<50;i++){ const a=Math.random()*Math.PI*2, v=120+Math.random()*260; G.parts.push({x:e.x+e.w/2,y:e.y+e.h/2,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0.7+Math.random()*0.4,col:i%3?'#7a0000':'#ff5252',sz:2+(i%2)}); }
  const minion={fleischberg:'schlurfer',geierkoenigin:'geier',toxic:'kotzer',rex:'hund',oberst:'soldat',tvzombie:'schlurfer'}[e.t]; if(minion&&MOBS[minion]){ for(let i=0;i<(ph===3?3:2);i++){ try{ const m=makeMob(minion,Math.floor((e.x+e.w/2)/T)+(i-1)*3,Math.floor((e.y+e.h)/T)-1,{spawned:true}); m.y=Math.min(m.y,e.y+e.h-m.h); G.ents.push(m); }catch(err){} } } }
function eproj20(o){ G.proj.push(Object.assign({grav:0,own:'e',life:3},o)); }
function groundY20(e){ const x=Math.floor((e.x+e.w/2)/T); let y=Math.floor((e.y+e.h-2)/T); for(let k=0;k<40;k++){ if(TILES[tget(x,y)].s) return y*T; y++; } return e.y+e.h; }
function wave20(e,dmg){ const gy=groundY20(e); for(const d of [-1,1]) eproj20({x:e.x+e.w/2+d*e.w*0.45,y:gy-7,vx:d*340,vy:0,dmg,type:'wave20',life:1.5,light:0.3}); partBurst(e.x+e.w/2,gy-2,'#8a6a4a',26,260); G.cam.shake=Math.max(G.cam.shake,9); sfx('boom'); }
function attacks20(e,dt){ const P=G.player; const ph=e.ph20; if(ph<2&&e.t!=='geierkoenigin') { e.a20-=dt; return; } e.a20-=dt*(ph===3?1.45:1);
  const cx=e.x+e.w/2, cy=e.y+e.h/2; const dx=P.x+P.w/2-cx, dy=P.y+P.h/2-cy; const ang=Math.atan2(dy,dx);
  if(e.t==='fleischberg'){ if(e.wasAir20&&!e.air&&ph>=3) wave20(e,18); e.wasAir20=!!e.air;
    if(e.a20<=0){ e.a20=3.6; for(let i=0;i<(ph===3?7:5);i++){ const a=-Math.PI/2+(i-(ph===3?3:2))*0.32+(dx>0?0.35:-0.35); G.proj.push({x:cx,y:e.y+e.h*0.3,vx:Math.cos(a)*300,vy:Math.sin(a)*300-60,grav:520,dmg:11,own:'e',type:'kotze',life:3,light:0.5}); } sfx('vomit'); } }
  else if(e.t==='geierkoenigin'){ if(ph<2){ e.a20=Math.max(e.a20,0.5); return; } if(e.a20<=0){ e.a20=ph===3?2.0:2.8; const n=ph===3?9:7; for(let i=0;i<n;i++){ const a=ang+(i-(n-1)/2)*0.13; eproj20({x:cx,y:cy,vx:Math.cos(a)*310,vy:Math.sin(a)*310,dmg:9,type:'feder20',life:2.2}); } sfx('swish'); }
    if(ph===3&&(e.sum20=(e.sum20||6)-dt)<=0){ e.sum20=10; for(let i=0;i<2;i++){ try{ G.ents.push(makeMob('geier',Math.floor(cx/T)+(i?4:-4),Math.floor(cy/T)-2,{spawned:true})); }catch(err){} } } }
  else if(e.t==='rex'){ if(e.wasCh20&&e.st!=='charge') wave20(e,16); e.wasCh20=e.st==='charge'; if(ph===3&&e.a20<=0){ e.a20=2.2; for(let i=0;i<3;i++){ const a=ang+(Math.random()-0.5)*0.2; eproj20({x:cx,y:e.y+10,vx:Math.cos(a)*470,vy:Math.sin(a)*470,dmg:12,type:'bullet',life:1.4}); } sfx('shoot'); } }
  else if(e.t==='toxic'){ if(e.a20<=0){ e.a20=ph===3?3.2:4.8; for(let i=0;i<(ph===3?10:7);i++) G.proj.push({x:P.x+P.w/2+(i-4)*34+(Math.random()-0.5)*14,y:P.y-200-Math.random()*60,vx:0,vy:90,grav:380,dmg:10,own:'e',type:'kotze',life:3,light:0.5}); msg('Säureregen!','#c6ff00'); } }
  else { if(e.a20<=0){ e.a20=ph===3?2.4:3.8; const n=ph===3?14:10; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2+G.clock; eproj20({x:cx,y:cy,vx:Math.cos(a)*230,vy:Math.sin(a)*230,dmg:10,type:'orb20',life:2.4,light:0.6}); } sfx('zap'); } } }
const _updateBoss20=updateBoss; updateBoss=function(e,dt){ if(!e.b20) initBoss20(e); if(e.inv20>0){ e.inv20-=dt; }
  if(BOSS20.intro>0&&BOSS20.introE===e&&BOSS20.intro>2.2){ e.walk=(e.walk||0)+dt*4; return; }
  const r=_updateBoss20(e,dt); if(!e.dead){ phase20(e); try{ attacks20(e,dt); }catch(err){ console.error(err); } } return r; };
// Unverwundbar während des Phasenwechsels
const _hurtMob20i=hurtMob; hurtMob=function(e,dmg,src,kb){ if(e&&e.inv20>0) { if(Math.random()<0.3) num(e.x+e.w/2,e.y,'✦','#ffd'); return; } return _hurtMob20i.apply(this,arguments); };
// Zeichnen: groß skaliert, Wut-Glühen
const _drawEnt20i=drawEnt; drawEnt=function(e,ox,oy){ if(!e.bs20) return _drawEnt20i(e,ox,oy); const fx=e.x+e.w/2+ox, fy=e.y+e.h+oy; const s=e.bs20;
  if(e.ph20>=3){ ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.22+0.1*Math.sin(G.clock*8); const g=ctx.createRadialGradient(fx,fy-e.h/2,4,fx,fy-e.h/2,e.w*0.9); g.addColorStop(0,'rgba(255,40,30,0.9)'); g.addColorStop(1,'rgba(255,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(fx-e.w,fy-e.h*1.4,e.w*2,e.h*1.8); ctx.restore(); }
  ctx.save(); ctx.translate(fx,fy); ctx.scale(s,s); ctx.translate(-fx,-fy); const ow=e.w, oh=e.h, ox0=e.x, oy0=e.y; e.w=ow/s; e.h=oh/s; e.x=ox0+(ow-e.w)/2; e.y=oy0+(oh-e.h);
  try{ _drawEnt20i(e,ox,oy); } finally{ e.w=ow; e.h=oh; e.x=ox0; e.y=oy0; ctx.restore(); }
  if(e.inv20>0){ ctx.save(); ctx.globalAlpha=0.5*Math.abs(Math.sin(G.clock*20)); ctx.strokeStyle='#fff'; ctx.lineWidth=2; ctx.beginPath(); ctx.ellipse(fx,fy-e.h/2,e.w*0.7,e.h*0.65,0,0,7); ctx.stroke(); ctx.restore(); } };
// Projektile
const _drawProj20i=drawProj; drawProj=function(ox,oy){ _drawProj20i(ox,oy); for(const p of G.proj){ const x=p.x+ox, y=p.y+oy;
  if(p.type==='wave20'){ ctx.save(); ctx.globalAlpha=Math.min(1,p.life*1.5); ctx.fillStyle='#b08860'; const d=Math.sign(p.vx); ctx.beginPath(); ctx.moveTo(x-d*14,y+7); ctx.quadraticCurveTo(x,y-16,x+d*8,y+7); ctx.fill(); ctx.fillStyle='#e8d0a0'; ctx.fillRect(x+d*2-2,y-4,3,9); ctx.restore(); if(Math.random()<0.5) G.parts.push({x:p.x,y:p.y+6,vx:-d*40,vy:-60*Math.random(),life:0.3,col:'#8a6a4a',sz:2}); }
  else if(p.type==='feder20'){ ctx.save(); ctx.translate(x,y); ctx.rotate(Math.atan2(p.vy,p.vx)); ctx.fillStyle='#2a2028'; ctx.fillRect(-7,-1,12,3); ctx.fillStyle='#6a5a6a'; ctx.fillRect(-7,-2,8,1); ctx.fillStyle='#ddd'; ctx.fillRect(4,0,3,1); ctx.restore(); }
  else if(p.type==='orb20'){ ctx.save(); ctx.globalCompositeOperation='lighter'; const g=ctx.createRadialGradient(x,y,1,x,y,9); g.addColorStop(0,'rgba(255,220,255,1)'); g.addColorStop(0.4,'rgba(200,80,255,0.8)'); g.addColorStop(1,'rgba(120,0,200,0)'); ctx.fillStyle=g; ctx.fillRect(x-9,y-9,18,18); ctx.restore(); } } };
// ---------- Boss-Leiste oben, Intro-Karte, Arena-Vignette ----------
(function(){ const st=document.createElement('style'); st.textContent=`
#bossbar{top:5px!important;bottom:auto!important;left:61%!important;width:min(40%,430px)!important;padding:3px 8px 4px 4px!important;background:linear-gradient(rgba(30,14,12,.92),rgba(12,6,5,.92))!important;border:1px solid #7a4a2a!important;border-radius:4px!important}
#bossic{width:24px!important;height:24px!important}
#bossname{font-size:10px!important;letter-spacing:1px;text-transform:uppercase;display:flex;justify-content:space-between}
#bossname .ph20{color:#ff8a7a;letter-spacing:2px}
#bosshp{height:9px!important;overflow:hidden}
#bosshp i{position:relative;z-index:2;transition:none!important}
#bosshp b.chip20{position:absolute;left:0;top:0;bottom:0;background:#fff3d0;opacity:.75;z-index:1}
#bosstxt{font-size:8px!important;line-height:9px!important;z-index:3}
#bossintro20{position:absolute;left:0;right:0;top:30%;text-align:center;pointer-events:none;z-index:30;opacity:0;transition:opacity .4s}
#bossintro20 .t{font:900 26px/1 Georgia,serif;letter-spacing:6px;color:#ffe0c0;text-shadow:0 0 12px rgba(255,40,20,.8),2px 2px 0 #000}
#bossintro20 .s{font:italic 11px/1.6 sans-serif;color:#e8c8b0;text-shadow:1px 1px 0 #000;margin-top:6px}
#bossintro20 .l{height:1px;width:46%;margin:6px auto;background:linear-gradient(90deg,transparent,#ff6a4a,transparent)}
.lb20{position:absolute;left:0;right:0;height:0;background:#000;z-index:29;pointer-events:none;transition:height .5s}
.lb20.top{top:0}.lb20.bot{bottom:0}`; document.head.appendChild(st);
  const g=document.getElementById('game')||document.body; const d=document.createElement('div'); d.id='bossintro20'; d.innerHTML='<div class="l"></div><div class="t"></div><div class="s"></div><div class="l"></div>'; g.appendChild(d);
  for(const k of ['top','bot']){ const b=document.createElement('div'); b.className='lb20 '+k; b.id='lb20'+k; g.appendChild(b); } })();
function bossUI20(dt){ const b=G.boss&&!G.boss.dead?G.boss:null; const intro=document.getElementById('bossintro20'); const lt=document.getElementById('lb20top'), lb=document.getElementById('lb20bot');
  if(BOSS20.intro>0){ BOSS20.intro-=dt; const e=BOSS20.introE; const c=e&&(BOSS20.cfg[e.t]||{title:MOBS[e.t].n.toUpperCase(),sub:''}); if(c&&intro.dataset.t!==c.title){ intro.dataset.t=c.title; intro.querySelector('.t').textContent=c.title; intro.querySelector('.s').textContent=c.sub||''; }
    intro.style.opacity=BOSS20.intro>0.5?1:0; lt.style.height=lb.style.height=BOSS20.intro>0.4?'7%':'0'; } else { intro.style.opacity=0; lt.style.height=lb.style.height='0'; }
  if(!b) return; const hpEl=document.getElementById('bosshp'); if(!hpEl) return; let chip=hpEl.querySelector('b.chip20'); if(!chip){ chip=document.createElement('b'); chip.className='chip20'; hpEl.insertBefore(chip,hpEl.firstChild); }
  const f=Math.max(0,b.hp/b.maxhp); if(f<BOSS20.chip){ BOSS20.chipT+=dt; if(BOSS20.chipT>0.45) BOSS20.chip=Math.max(f,BOSS20.chip-dt*0.6); } else { BOSS20.chip=f; BOSS20.chipT=0; } if(f>=BOSS20.chip-0.001) BOSS20.chipT=0;
  chip.style.width=(BOSS20.chip*100)+'%'; const fill=hpEl.querySelector('i'); if(fill) fill.style.width=(f*100)+'%';
  const nm=document.getElementById('bossname'); const ph=b.ph20||1; const want=MOBS[b.t].n+'|'+ph; if(nm&&(nm.dataset.k!==want||!nm.querySelector('.ph20'))){ nm.dataset.k=want; nm.innerHTML=`<span>${MOBS[b.t].n}</span><span class="ph20">${'◆'.repeat(ph)}${'◇'.repeat(3-ph)}</span>`; } }
const _update20i=update; update=function(dt){ _update20i(dt); try{ bossUI20(dt); if(BOSS20.flash>0) BOSS20.flash-=dt; }catch(e){} };
const _drawLight20i=drawLight; drawLight=function(){ const r=_drawLight20i.apply(this,arguments); const b=G.boss&&!G.boss.dead?G.boss:null; if(b||BOSS20.flash>0){ const VW=G.VW, VH=G.VH; ctx.save();
    if(b){ const a=(b.ph20>=3?0.32:b.ph20===2?0.2:0.12)+0.05*Math.sin(G.clock*(b.ph20>=3?6:2)); const g=ctx.createRadialGradient(VW/2,VH/2,VH*0.35,VW/2,VH/2,VW*0.7); g.addColorStop(0,'rgba(80,0,0,0)'); g.addColorStop(1,`rgba(90,0,0,${a})`); ctx.fillStyle=g; ctx.fillRect(0,0,VW,VH); }
    if(BOSS20.flash>0){ ctx.globalAlpha=BOSS20.flash/0.35*0.5; ctx.fillStyle='#fff'; ctx.fillRect(0,0,VW,VH); } ctx.restore(); } return r; };
// Tod eines Bosses: Zeitlupe, Explosion aus Fleisch und Funken
const _killMob20i=killMob; killMob=function(e,src){ const was=e.dead; const r=_killMob20i.apply(this,arguments); try{ if(!was&&e.b20){ BOSS20.slow=0.9; G.cam.shake=16; BOSS20.flash=0.35; sfx('boom');
    for(let i=0;i<90;i++){ const a=Math.random()*Math.PI*2, v=80+Math.random()*380; G.parts.push({x:e.x+e.w/2,y:e.y+e.h/2,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,life:0.8+Math.random()*0.8,col:['#7a0000','#b01010','#ffd54f','#fff'][i%4],sz:2+(i%3)}); } } }catch(err){} return r; };
const _loop20i=loop; loop=function(ts){ if(BOSS20.slow>0&&G.state==='play'){ BOSS20.slow-=1/60; G.timeScale20=0.35; } else G.timeScale20=1; return _loop20i.apply(this,arguments); };
const _update20i2=update; update=function(dt){ return _update20i2(G.timeScale20&&G.timeScale20<1?dt*G.timeScale20:dt); };
