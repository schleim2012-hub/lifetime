// Lifetime 1.0 – Teil A: neue Looks der alten NPCs, Tiere mit Laufanimation, Hunger/Durst langsamer, Menü-Beschriftung, Intro, Musik leiser
'use strict';
const V10={};
// ---------- Sprites (Petes Stil) in den A9-Satz laden ----------
(function(){ const add=SRC=>{ for(const k in SRC){ A9[k]={}; for(const an in SRC[k]){ A9[k][an]=SRC[k][an].map(u=>{ A9tot++; const im=new Image(); const o={cv:null}; im.onload=()=>{ const c=mkCanvas(im.width,im.height); c.getContext('2d').drawImage(im,0,0); o.cv=c; A9n++; }; im.src=u; return o; }); } } };
  add(ART10); add(ARTA10); })();
for(const n of ['kalle','gerda','brems','mecki','uschi','willi','funker','rudi','doris']) A9MAP[n]={art:n,idle:'idle',walk:'walk',atk:'attack',hit:'hit',die:'death'};
for(const a of ['hase','huhn','hirsch','kuh','schaf','schwein','eichhorn','frosch10']) A9MAP[a]={art:a,idle:'idle',walk:'walk',atk:'walk',hit:'walk',die:'idle',animal10:true};
A9MAP.vogel={art:'vogel',idle:'idle',walk:'walk',atk:'fly',hit:'fly',die:'idle',animal10:true};
A9MAP.falter={art:'falter',idle:'fly',walk:'fly',atk:'fly',hit:'fly',die:'idle',animal10:true};
// ---------- neue Tiere: Hof- und Kleintiere ----------
Object.assign(MOBS,{
 kuh:{n:'Kuh',hp:40,spd:36,dmg:0,w:30,h:24,xp:4,animal:true,farm10:'weizen10',kbRes:0,col:'#eee',drop:[['fleisch_roh',3],['leder',2]]},
 schaf:{n:'Schaf',hp:30,spd:38,dmg:0,w:24,h:18,xp:3,animal:true,farm10:'weizen10',kbRes:0,col:'#eee',drop:[['fleisch_roh',2],['wolle10',1]]},
 schwein:{n:'Schwein',hp:30,spd:38,dmg:0,w:26,h:16,xp:3,animal:true,farm10:'karotte10',kbRes:0,col:'#f9b',drop:[['fleisch_roh',3]]},
 eichhorn:{n:'Eichhörnchen',hp:5,spd:120,dmg:0,w:12,h:10,xp:1,animal:true,crit10:true,kbRes:0,col:'#c42',drop:[]},
 vogel:{n:'Spatz',hp:4,spd:70,dmg:0,w:10,h:9,xp:1,animal:true,crit10:true,bird10:true,kbRes:0,col:'#a76',drop:[['federn',1]]},
 frosch10:{n:'Laubfrosch',hp:4,spd:55,dmg:0,w:10,h:8,xp:1,animal:true,crit10:true,kbRes:0,col:'#5a3',drop:[]},
 falter:{n:'Schmetterling',hp:2,spd:35,dmg:0,w:8,h:8,xp:1,animal:true,crit10:true,fly10:true,kbRes:0,col:'#f80',drop:[]},
});
MOBS.huhn.farm10='weizensamen10'; MOBS.hase.crit10c=true;
// Bildwahl für Tiere: echte Laufzyklen, Grasen im Stand, Flügelschlag
const _frameFor10=frameFor; frameFor=function(e,isP){ const m=!isP&&A9MAP[e.t]; if(!m||!m.animal10) return _frameFor10(e,isP);
  const d=MOBS[e.t]||{}; const S=A9[m.art]||{};
  if(e.t==='vogel'&&e.flying) return 'a'+((G.clock*10|0)%2);
  if(e.t==='falter') return 'w'+(2*((G.clock*9+e.x*0.1|0)%4));
  if(e.t==='frosch10'){ return (!e.onGround)?'w'+2*((e.vy<0)?0:1):'I'+((e.croak>0)?1:0); }
  if(Math.abs(e.vx)>5||!e.onGround&&e.t==='hase'){ const L=(S.walk||[]).length||4; const rate=e.t==='hase'?0.55:e.t==='eichhorn'?0.7:0.45; return 'w'+2*(Math.floor((e.walk||0)*rate)%L); }
  const L=(S.idle||[]).length||1; if(L<2) return 'I0'; e.gz=(e.gz==null?Math.random()*6:e.gz); return 'I'+((((G.clock+e.gz*7)%9)>6)?1:0); };
// Jungtiere kleiner zeichnen
const _drawEnt10=drawEnt; drawEnt=function(e,ox,oy){ if(e.baby10){ const fx=e.x+e.w/2+ox, fy=e.y+e.h+oy; ctx.save(); ctx.translate(fx,fy); ctx.scale(0.6,0.6); ctx.translate(-fx,-fy); _drawEnt10(e,ox,oy); ctx.restore(); return; }
  if(e.t==='schaf'&&e.shorn10&&A9.schaf&&A9.schaf.shorn&&A9.schaf.shorn[0].cv){ const c=A9.schaf.shorn[0].cv; const x=e.x+e.w/2+ox, y=e.y+e.h+oy; ctx.save(); ctx.translate(Math.round(x),Math.round(y)); if((e.dir||1)<0) ctx.scale(-1,1); ctx.drawImage(c,-Math.round(c.width/2),-c.height+1); ctx.restore(); if(e.love10>0) hearts10(e,ox,oy); return; }
  _drawEnt10(e,ox,oy); if(e.love10>0) hearts10(e,ox,oy); };
function hearts10(e,ox,oy){ const x=e.x+e.w/2+ox, y=e.y+oy-6-Math.abs(Math.sin(G.clock*3))*4; ctx.fillStyle='#000'; ctx.fillRect(x-4,y-1,9,6); ctx.fillStyle='#ff4f7a'; ctx.fillRect(x-3,y,3,3); ctx.fillRect(x+1,y,3,3); ctx.fillRect(x-2,y+2,5,2); ctx.fillRect(x-1,y+4,3,1); }
// ---------- Hunger & Durst halten deutlich länger (Petes Testnotiz) ----------
const _survival10=survival; survival=function(dt){ const P=G.player; if(!P||P.dead) return _survival10(dt); const hu=P.hu, th=P.th; _survival10(dt);
  if(P.hu<hu) P.hu=hu-(hu-P.hu)*0.42; if(P.th<th) P.th=th-(th-P.th)*0.42;
  if(V10.fed>0){ V10.fed-=dt; if(P.hp<maxHp()&&P.hu>30) P.hp=Math.min(maxHp(),P.hp+dt*0.5); } };
// Satt-Buff (wie „Well Fed“): richtig essen (Mahlzeit) → schneller laufen, schneller abbauen, Heilung
const _eat10=eat; eat=function(id){ const d=ITEMS[id]; const f=d&&d.food||{}; _eat10(id); const meal=(f.hu||0)>=25||d.meal10; if(meal){ const dur=(d.meal10||((f.hu||0)>=40?300:180)); V10.fed=Math.max(V10.fed||0,dur); msg(`Satt! (${Math.round(dur/60)} Min.: schneller laufen & abbauen, heilt langsam)`,'#ffcc80'); } };
const _buffs10=buffs8; buffs8=function(){ const L=_buffs10(); if(V10.fed>0) L.push({k:'fed',ic:'🍖',n:'Satt',d:`Schneller laufen (+15 %) und abbauen (+15 %), heilt langsam. Noch ${Math.ceil(V10.fed/60)} Min.`,col:'#ffcc80'}); return L; };
(function(){ const _sp=SKILLFX.speed, _mi=SKILLFX.mine; SKILLFX.speed=function(){ return _sp.apply(this,arguments)*(V10.fed>0?1.15:1); }; SKILLFX.mine=function(){ return _mi.apply(this,arguments)*(V10.fed>0?1.15:1); }; })();
// ---------- Menü: nur Lebensmittel heißen „Essen/Trinken“, alles andere „Benutzen“ ----------
function isFood10(d){ const f=d&&d.food; return !!(d&&d.type==='food'&&f&&((f.hu||0)>0||(f.th||0)>0||(f.hp||0)>0)&&!d.use8); }
const _renderInv10=UI.renderInv; UI.renderInv=function(){ _renderInv10.apply(UI,arguments); try{ const s=UI.pick&&G.player.inv[UI.pick.i]; const d=s&&ITEMS[s.id]; const b=document.querySelectorAll('#pbody button[data-act="use"]'); b.forEach(x=>{ x.textContent=isFood10(d)?'Essen/Trinken':'Benutzen'; });
  if(d&&!b.length&&USE10[d.type]){ const any=document.querySelector('#pbody button[data-act="hot"]')||document.querySelector('#pbody button[data-act="drop"]'); if(any){ const nb=document.createElement('button'); nb.dataset.act='use10'; nb.textContent='Benutzen'; any.parentNode.insertBefore(nb,any); } } }catch(e){} };
const USE10={fish9:1,note9:1,crit10:1,coil10:1,potion10:1,home10:1,house10:1};
document.addEventListener('click',ev=>{ const t=ev.target.closest&&ev.target.closest('[data-act="use10"]'); if(!t||!UI.pick) return; const P=G.player; const s=P.inv[UI.pick.i]; if(!s) return; const tmp=P.sel; const hot=P.inv[P.sel]; P.inv[P.sel]=s; P.inv[UI.pick.i]=hot; UI.close(); UI.refreshHot&&UI.refreshHot(); try{ useHeld(0.016,null,null,true); }catch(e){ console.error(e); } },true);
const _actLabel10=actLabel; actLabel=function(){ const d=heldDef(); if(d.type==='food') return isFood10(d)?((d.food.th||0)>(d.food.hu||0)?'Trinken':'Essen'):'Benutzen'; if(d.id==='kescher10') return 'Fangen'; if(d.id==='gartenhacke10') return 'Hacken'; if(d.id==='giesskanne10') return 'Gießen'; if(d.type==='seed10') return 'Säen'; if(d.type==='crit10') return 'Freilassen'; return _actLabel10(); };
// ---------- Intro-Video bei JEDER neuen Welt (H.264 Baseline) ----------
beginNew5=function(){ $('ngmodal').classList.add('hide'); try{ localStorage.removeItem(SAVE_KEY); }catch(e){} if(V10.skipIntro){ V10.skipIntro=false; $('title').classList.add('hide'); newGame(); UI.fade(); return; } startCine5(); };
const _quick10=quickStart9; quickStart9=function(){ V10.skipIntro=true; _quick10(); };
// ---------- Musik leiser ----------
for(const k in MUS_LVL) MUS_LVL[k]=+(MUS_LVL[k]*0.5).toFixed(3);
$('tver').textContent='Version 1.0 · Hof & Seil';
