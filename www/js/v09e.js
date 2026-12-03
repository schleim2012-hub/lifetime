// Lifetime 0.9 – Teil E: Petes neue Figuren (Händler, Frosch-Söldner, Gegner, Bosse)
'use strict';
// ---------- Sprites laden ----------
const A9={}; let A9n=0, A9tot=0;
(function(){ for(const k in ART9){ A9[k]={}; for(const an in ART9[k]){ A9[k][an]=ART9[k][an].map(u=>{ A9tot++; const im=new Image(); const o={cv:null}; im.onload=()=>{ const c=mkCanvas(im.width,im.height); c.getContext('2d').drawImage(im,0,0); o.cv=c; A9n++; }; im.src=u; return o; }); } } })();
// Frosch: Laufbilder ableiten (Beine versetzt), Schuss = shoot
function deriveFrog9(){ const F=A9.frosch; if(F.walk||!F.idle[0].cv) return; const src=F.idle[0].cv; const w=src.width,h=src.height; const mk=(sh)=>{ const c=mkCanvas(w,h), g=c.getContext('2d'); const cut=Math.round(h*0.72); g.drawImage(src,0,0,w,cut,0,sh===0?0:-1,w,cut); g.drawImage(src,0,cut,w/2,h-cut,sh,cut,w/2,h-cut); g.drawImage(src,w/2,cut,w/2,h-cut,w/2-sh,cut,w/2,h-cut); return {cv:c}; };
  F.walk=[mk(-2),mk(0),mk(2),mk(0)]; }
// id -> Sprite-Satz, Animationen
const A9MAP={
 maskenmann:{art:'madmax',idle:'idle',walk:'walk',atk:'attack',hit:'hit',die:'death'},
 kettenkalle:{art:'kettensaege',idle:'idle',walk:'walk',atk:'attack',hit:'hit',die:'death'},
 glibber:{art:'slimer',idle:'float',walk:'float',atk:'attack',hit:'float',die:'melt'},
 toxic:{art:'toxic',idle:'idle',walk:'walk',atk:'attack',hit:'hit',die:'death'},
 rex:{art:'dino',idle:'walk',walk:'walk',atk:'roar',hit:'turn',die:'death',idleStill:true},
 oberst:{art:'offizier',idle:'idle',walk:'walk',atk:'attack',hit:'hit',die:'death'},
 kater:{art:'kater',idle:'sit',walk:'walk',atk:'wave',hit:'hit',die:'ko'},
 krawatte:{art:'krawatte',idle:'idle',walk:'walk',atk:'attack',hit:'hit',die:'headoff'},
 frosch:{art:'frosch',idle:'idle',walk:'walk',atk:'shoot',hit:'low',die:'back'},
};
function a9frames(id,an){ const m=A9MAP[id]; const S=A9[m.art]; if(m.art==='frosch') deriveFrog9(); return (S[an]||S[m.idle]).filter(f=>f.cv); }
const _getSprite9=getSprite; getSprite=function(id,fr,rad){ const m=A9MAP[id]; if(!m) return _getSprite9(id,fr,rad); const key='a9|'+id+'|'+fr; let s=SPR.cache.get(key); if(s) return s;
  let an=m.idle, i=0; const c0=fr[0], n=parseInt(fr.slice(1))||0;
  if(c0==='I'){ an=m.idle; i=n; } else if(c0==='w'||c0==='c'){ an=m.walk; i=n>>1; } else if(c0==='a'){ an=m.atk; i=n; } else if(c0==='h'){ an=m.hit; i=n; } else if(c0==='j'){ an=m.walk; i=1; } else if(c0==='D'){ an=m.die; i=n; }
  let L=a9frames(id,an); if(!L.length) L=a9frames(id,m.idle); if(!L.length) return _getSprite9('schlurfer',fr,rad); const f=L[(c0==='a'||c0==='D')?Math.min(L.length-1,i):i%L.length];
  s={cv:f.cv,w:f.cv.width,h:f.cv.height,hand:null}; if(A9n>=A9tot) SPR.cache.set(key,s); return s; };
const _spriteAnchor9=spriteAnchor; spriteAnchor=function(id,rad){ const m=A9MAP[id]; if(!m) return _spriteAnchor9(id,rad); const s=getSprite(id,'i',rad); return {ax:Math.round(s.w/2),ay:s.h-1,top:0}; };
const _frameFor9=frameFor; frameFor=function(e,isP){ const m=!isP&&A9MAP[e.t]; if(!m) return _frameFor9(e,isP); const f=_frameFor9(e,isP);
  if(e.hurtT>0&&e.kind==='mob') return 'h'+((G.clock*8|0)%2); if(e.shoot9>0) return 'a'+Math.min(3,((0.4-e.shoot9)*10)|0);
  if(f==='i'){ if(e.kind==='npc'&&e.t==='kater'&&!e.recruited) return 'I'+((G.clock*2|0)%3); if(m.idleStill) return 'w0'; const L=a9frames(e.t,m.idle).length||1; return 'I'+((G.clock*4+e.x*0.01|0)%L); }
  if(f[0]==='w'&&e.t==='rex') return 'w'+((Math.floor(e.walk*0.6)%5)*2); return f; };
// ---------- Gegner ----------
Object.assign(MOBS,{
 maskenmann:{n:'Mad Maske',hp:110,spd:56,dmg:15,w:16,h:44,xp:45,zombie:true,pete:true,raider:true},
 kettenkalle:{n:'Ketten-Kalle',hp:150,spd:44,dmg:22,w:18,h:44,xp:60,zombie:true,pete:true,saw:true},
 glibber:{n:'Glibber, der Schleimgeist',hp:60,spd:70,dmg:10,w:24,h:26,xp:35,zombie:true,pete:true,fly:true,glow:true},
 toxic:{n:'The Toxic Avendture',hp:2600,spd:40,dmg:30,w:44,h:80,xp:900,boss:true,pete:true,drop:[['giftmopp',1],['mutantenherz',2],['eisen',12]]},
 rex:{n:'Oberst Knochenhand auf Rex',hp:4200,spd:70,dmg:38,w:110,h:108,xp:1600,boss:true,pete:true,drop:[['knochen',20],['titan',6]]},
 oberst:{n:'Oberst Knochenhand',hp:1500,spd:84,dmg:24,w:16,h:44,xp:900,boss:true,pete:true,drop:[['saebel',1],['offiziersmuetze',1],['mutantenherz',2]]},
});
for(const [k,ts] of [['maskenmann',[2,3,4]],['kettenkalle',[3,4]],['glibber',[2,3,4]]]) for(const t of ts){ const pool=TIER_POOLS.surf[Math.min(TIER_POOLS.surf.length-1,t)]; if(pool) pool.push(k); }
// Schleimgeist nur nachts; Kettensäge laut
const _updateMob9e=updateMob; updateMob=function(e,dt){ const d=MOBS[e.t]; if(e.shoot9>0) e.shoot9-=dt;
  if(e.t==='glibber'&&!isNight()&&!G.bloodmoon&&!e.dead){ e.fade9=(e.fade9||0)+dt; if(e.fade9>3){ e.dead=true; partBurst(e.x+e.w/2,e.y+e.h/2,'#7cff5a',12,120); return; } }
  if(d&&d.saw&&!e.dead){ e.sawT=(e.sawT||0)-dt; const P=G.player; if(e.sawT<=0&&Math.abs(e.x-P.x)<18*T){ e.sawT=0.9; try{ if(SND.ctx){ const t=now(); osc('sawtooth',90+Math.random()*30,t,0.35,0.03,{}); osc('square',180,t,0.3,0.01,{}); } }catch(err){} } }
  return _updateMob9e(e,dt); };
// ---------- Tod-Animationen ----------
V09.deaths=[]; V09.heads=[];
const _killMob9e=killMob; killMob=function(e,src){ const was=e.dead; _killMob9e(e,src); if(was||e.kind!=='mob'||!A9MAP[e.t]) return; const c=G.corpses&&G.corpses[G.corpses.length-1]; if(c&&(c.id===e.t||c.t===e.t)) G.corpses.pop();
  V09.deaths.push({t:e.t,x:e.x+e.w/2,y:e.y+e.h,dir:e.dir||1,age:0});
  if(e.t==='glibber') for(let i=0;i<16;i++) G.parts.push({x:e.x+e.w/2,y:e.y+e.h/2,vx:(Math.random()-0.5)*160,vy:-Math.random()*120,life:1,col:i%2?'#7cff5a':'#c8ff9a',sz:2,grav:300});
  if(e.t==='rex'){ const o=makeMob('oberst',Math.floor((e.x+e.w/2)/T),Math.floor((e.y+e.h)/T)-1,{boss:true,phase:0,pt:2}); o.st='intro'; o.stT=1.2; G.ents.push(o); G.boss=o; msg('Rex fällt – aber Oberst Knochenhand springt ab und kämpft weiter!','#ff5252'); sfx('roar'); G.cam.shake=10; }
  if(e.t==='toxic'){ G.flags.toxicDown=1; msg('The Toxic Avendture zerfließt … Die Luft wird wieder atembar.','#b9f6ca'); }
  if(e.t==='oberst'){ G.flags.rexDown=1; msg('Oberst Knochenhand salutiert ein letztes Mal. Sieg!','#ffd54f'); } };
function drawDeaths9(ox,oy){ for(let i=V09.deaths.length-1;i>=0;i--){ const D=V09.deaths[i]; D.age+=1/60; const m=A9MAP[D.t]; const L=a9frames(D.t,m.die); if(!L.length){ V09.deaths.splice(i,1); continue; }
    if(D.t==='krawatte'&&D.age>0.35&&!D.head){ D.head=1; const H=a9frames('krawatte','head')[0]; if(H) V09.heads.push({cv:H.cv,x:D.x,y:D.y-38,vx:D.dir*-90+(Math.random()-0.5)*40,vy:-260,rot:0,age:0}); }
    let k=Math.min(L.length-1,Math.floor(D.age*6)); let f=L[k]; if(D.t==='krawatte'&&D.age>0.6){ const dd=a9frames('krawatte','dead'); if(dd.length) f=dd[0]; }
    const life=D.t==='glibber'?1.4:8; if(D.age>life){ V09.deaths.splice(i,1); continue; }
    ctx.save(); ctx.globalAlpha=Math.min(1,(life-D.age)/1.5); ctx.translate(Math.round(D.x+ox),Math.round(D.y+oy)); if(D.dir<0) ctx.scale(-1,1); ctx.drawImage(f.cv,-Math.round(f.cv.width/2),-f.cv.height+1); ctx.restore(); }
  for(let i=V09.heads.length-1;i>=0;i--){ const h=V09.heads[i]; h.age+=1/60; h.vy+=900/60; h.x+=h.vx/60; h.y+=h.vy/60; h.rot+=h.vx/600; if(solidAt(Math.floor(h.x/T),Math.floor((h.y+6)/T))){ h.vy*=-0.35; h.vx*=0.6; h.y-=2; } if(h.age>6){ V09.heads.splice(i,1); continue; }
    ctx.save(); ctx.translate(h.x+ox,h.y+oy); ctx.rotate(h.rot); ctx.drawImage(h.cv,-h.cv.width/2,-h.cv.height/2); ctx.restore(); } }
const _drawDebris9=drawDebris; drawDebris=function(ox,oy){ _drawDebris9(ox,oy); try{ drawDeaths9(ox,oy); }catch(err){} };
// ---------- Bosse ----------
I('giftkoeder',{n:'Giftiger Mopp-Eimer',type:'summon',st:5,ic:'can',col:'#7cff5a',boss:'toxic',d:'Nachts benutzen: lockt The Toxic Avendture an.'});
I('knochenpfeife',{n:'Knochen-Trillerpfeife',type:'summon',st:5,ic:'whistle',col:'#e8e0c8',boss:'rex',d:'Nachts benutzen: ruft Oberst Knochenhand und seinen Zombie-Rex. Erst nach The Toxic Avendture.'});
I('giftmopp',{n:'Giftmopp',type:'weapon',st:1,ic:'axe',col:'#7cff5a',dmg:34,rate:0.5,reach:3,kb:true,d:'Die Waffe der Toxic Avendture. Trifft hart und hinterlässt Gift.'});
I('saebel',{n:'Offizierssäbel',type:'weapon',st:1,ic:'sword',col:'#d8d8e0',dmg:42,rate:0.32,reach:3,d:'Rasiermesserscharf. Gehörte einem untoten Oberst.'});
I('offiziersmuetze',{n:'Offiziersmütze',type:'armor',slot:'head',st:1,ic:'hardhat',col:'#2a2a2a',def:6,warm:2,d:'Strammstehen ist optional.'});
RECIPES.push({o:'giftkoeder',i:{konserve:3,salpeter:5,knochen:5},at:'chemie'},{o:'knochenpfeife',i:{knochen:15,eisen:5,mutantenherz:1},at:'amboss'});
const _summon9=summon; summon=function(id){ const d=ITEMS[id]; if(d&&(d.boss==='toxic'||d.boss==='rex')){ if(!isNight()){ msg('Das wirkt nur nachts.','#ff8a80'); return; } if(d.boss==='rex'&&!G.flags.toxicDown){ msg('Erst muss The Toxic Avendture fallen.','#ff8a80'); return; } }
  _summon9(id); if(G.boss&&A9MAP[G.boss.t]){ G.boss.st='intro'; G.boss.stT=1.5; G.boss.y-=0; V09.bossNight=true; bossIntro9(G.boss); } };
function bossIntro9(b){ const t={toxic:'THE TOXIC AVENDTURE – „Ich wisch euch alle weg!“',rex:'OBERST KNOCHENHAND reitet auf REX heran!'}[b.t]; if(t) msg(t,'#ff1744'); }
function spawnBoss9(t){ const P=G.player; if(G.boss&&!G.boss.dead) return; const x=Math.floor(P.x/T)+(Math.random()<0.5?-28:28); const b=makeMob(t,x,surfaceY(x)-2,{boss:true,phase:0,pt:2}); b.y=(surfaceY(x))*T-b.h; b.canStep=false; b.st='intro'; b.stT=1.5; G.ents.push(b); G.boss=b; V09.bossNight=true; bossIntro9(b); sfx('roar'); G.cam.shake=8; }
const _updateBoss9=updateBoss; updateBoss=function(e,dt){ if(!A9MAP[e.t]) return _updateBoss9(e,dt); const d=MOBS[e.t]; const P=G.player; const enr=e.hp<e.maxhp*0.5;
  if(P.dead){ e.dead=true; G.boss=null; V09.bossNight=false; msg(`${d.n} verschwindet in der Nacht.`,'#b0bec5'); return; }
  const dx=(P.x+P.w/2)-(e.x+e.w/2), dy=(P.y+P.h/2)-(e.y+e.h/2); e.stT=(e.stT||0)-dt; e.cd2=(e.cd2||0)-dt;
  const gy=groundTV7(e); if(e.y+e.h<gy-1){ e.vy=Math.min((e.vy||0)+GRAV*dt,700); e.y+=e.vy*dt; if(e.y+e.h>gy){ e.y=gy-e.h; if(e.vy>300){ G.cam.shake=6; sfx('boom'); } e.vy=0; } } else { e.y=gy-e.h; e.vy=0; }
  if(e.st==='intro'){ e.vx=0; e.atk=1; if(e.stT<=0){ e.st='walk'; e.atk=0; } return; }
  e.dir=dx>0?1:-1; const sp=d.spd*(enr?1.4:1);
  if(e.st==='charge'){ e.x+=e.vx*dt; e.walk+=dt*14; if(e.stT<=0) e.st='walk'; }
  else { const want=Math.abs(dx)>(e.w/2+T)?Math.sign(dx):0; e.vx=want*sp; const nx=e.x+e.vx*dt; const fx=Math.floor((want>0?nx+e.w:nx)/T); let blocked=false; for(let y=Math.floor(e.y/T);y<Math.floor((e.y+e.h-T*2)/T);y++) if(solidAt(fx,y)){ blocked=true; if(TILES[tget(fx,y)].h<4&&Math.random()<dt*3) breakTile(fx,y,false); } if(!blocked) e.x=nx; if(want) e.walk+=dt*10; }
  // Angriffe
  if(e.t==='toxic'){ if(e.cd2<=0){ e.cd2=enr?2.2:3.4; e.atk=1; e.shoot9=0.45; const n=enr?4:2; for(let i=0;i<n;i++) G.proj.push({x:e.x+e.w/2+e.dir*18,y:e.y+20,vx:dx/1.2+(Math.random()-0.5)*90,vy:-260-Math.random()*120,grav:600,dmg:12,own:'e',type:'kotze',life:3,light:0.7}); sfx('vomit'); } }
  if(e.t==='rex'){ if(e.cd2<=0&&e.st!=='charge'){ e.cd2=enr?3:4.5; e.st='charge'; e.stT=1.1; e.vx=Math.sign(dx)*sp*3.2; e.shoot9=0.4; sfx('roar'); G.cam.shake=5; } }
  if(e.t==='oberst'){ if(e.cd2<=0){ e.cd2=enr?1.4:2.2; if(Math.abs(dx)>4*T){ const a=Math.atan2(dy,dx); G.proj.push({x:e.x+e.w/2,y:e.y+16,vx:Math.cos(a)*460,vy:Math.sin(a)*460,grav:0,dmg:16,own:'e',type:'bullet',life:1.4}); sfx('shoot'); } else { e.shoot9=0.4; } } if(Math.abs(dx)>6*T&&e.vy===0&&Math.random()<dt*0.6){ e.vy=-420; e.y-=2; } }
  if(e.shoot9>0) e.atk=1; else e.atk=0;
  const reach=e.t==='toxic'?e.w/2+30:e.w/2+10; if(Math.abs(dx)<reach&&Math.abs(dy)<(e.h/2+14)&&(e.hitCd=(e.hitCd||0)-dt)<=0){ e.hitCd=0.9; e.shoot9=0.35; hurtPlayer(d.dmg,e); }
  if(Math.hypot(dx,dy)>90*T){ e.dead=true; G.boss=null; V09.bossNight=false; msg(`${d.n} hat sich zurückgezogen.`); } };
// Boss-Nächte von selbst: Toxic ab Tag 5, Rex ab Tag 12 (nach Toxic)
function bossNights9(){ const f=G.flags; if(G.boss&&!G.boss.dead){ V09.bossNight=true; return; } V09.bossNight=false; if(!isNight()||G.bloodmoon) return; const h=hour(); if(h<21||h>23) return; const P=G.player; if(P.dead) return; const tx=Math.floor(P.x/T); if(P.y/T>G.w.sky[tx]+14) return;
  if(f.bossNightDay9===G.day) return; f.bossNightDay9=G.day;
  if(!f.toxicDown&&G.day>=5&&Math.random()<0.5){ spawnBoss9('toxic'); return; } if(f.toxicDown&&!f.rexDown&&G.day>=12&&Math.random()<0.35){ spawnBoss9('rex'); } }
// ---------- Händler: Kater & Krawatte, Frosch-Söldner ----------
Object.assign(NPCS,{
 kater:{n:'Lasse Lasagne',role:'Fauler Kater (Händler)',skill:'handel',skilltxt:'Verkauft Essen und Gemütlichkeit.',col:'#e88a2a',shirt:'#e88a2a',pants:'#e88a2a',hp:160,dmg:6,trader:true,
  hi:['Montage. Hasse ich. Und Zombies. Hauptsache, es gibt Lasagne.','Ich hab nicht geschlafen. Ich hab die Augen von innen kontrolliert.','Du willst handeln? Na gut. Aber leise.'],
  theory:'Ich hab da so eine Theorie: Die Zombies sind gar nicht hungrig auf Hirn. Die suchen LASAGNE. Seit die Fabriken zu sind, drehen sie durch. Glaub mir, ich kenn mich aus mit Hunger.',
  trade:[['konserve',2,10],['kekse',2,8],['cola',2,8],['sofa',1,35],['blumentopf',2,10],['bett',1,25],['tee',2,8]], buy:true},
 krawatte:{n:'Krawatten-Kurt',role:'Verkäufer mit Kricketschläger',skill:'handel',skilltxt:'Verkauft Waffen und Pub-Bedarf.',col:'#e0b088',shirt:'#eee',pants:'#333',hp:180,dmg:14,trader:true,
  hi:['Plan: Mum holen, Liz holen, ins Pub, abwarten bis alles vorbei ist. Klappt bestimmt.','Schöne Krawatte, oder? Rot. Sieht man das Blut nicht so.','Kricket? Nee, Kricket hab ich nie gespielt. Den Schläger hab ich für… Notfälle.'],
  theory:'Die Regierung sagt, es war ein Satellit. Mein Kumpel sagt, es war ein Fernsehsender. Ich sag: Wir gehen ins Pub und trinken ein kühles Bier, bis das alles vorbei ist.',
  trade:[['kricketschlaeger',1,45],['knueppel',1,8],['muni',10,16],['schrot',6,20],['verband',2,10],['schallplatte',1,25]], buy:true},
 frosch:{n:'Django Quak',role:'Wandernder Revolverheld',skill:'schiessen',skilltxt:'Für 1 Tag anheuern: folgt dir und schießt mit zwei Revolvern.',col:'#5ab83a',shirt:'#a02020',pants:'#3a2a1a',hp:220,dmg:16,ranged:true,trader:true,
  hi:['Quak. Zwei Revolver, null Geduld.','Ich hab rote Augen, weil ich nie schlafe. Die Toten schlafen auch nicht.','Für ein paar Kronkorken mehr… beschütz ich dich einen Tag lang.'],
  theory:'Es war der Mond. Der Blutmond. Alle sieben Tage kommt er zurück, und jedes Mal bleibt ein bisschen weniger von der Welt übrig. Ich zähl die Kugeln, nicht die Tage.',
  trade:[['muni',15,18],['pistole',1,60],['revolver9',1,120],['walkie',1,50],['verband',2,10]], buy:true},
});
I('kricketschlaeger',{n:'Kricketschläger',type:'weapon',st:1,ic:'club',col:'#c8a060',dmg:22,rate:0.45,reach:2.5,kb:true,d:'Für Notfälle. Und Pubs.'});
I('schallplatte',{n:'Schallplatte',type:'throw',st:10,ic:'can',col:'#111',dmg:20,rate:0.5,spin:true,d:'Werfen! Nicht die guten Platten.'});
I('revolver9',{n:'Doppelrevolver',type:'weapon',st:1,ic:'gun',col:'#888',dmg:18,rate:0.25,ranged:{ammo:'muni',spd:620,grav:0},d:'Djangos Ersatz-Revolver. Schnell.'});
for(const id of ['kater','krawatte','frosch']) LOOKS[id]=LOOKS[id]||Object.assign({},LOOKS.player||{});
// Anheuern (Frosch) – Knopf im Dialog
const _renderNPC9=UI.renderNPC; UI.renderNPC=function(){ _renderNPC9(); const n=UI.npc; if(!n||n.t!=='frosch') return; const ch=document.querySelector('#pbody .choices'); if(!ch||ch.querySelector('[data-n="hire9"]')) return; const b=document.createElement('button'); b.dataset.n='hire9'; const on=G.flags.frogHire9>G.day+G.time; b.textContent=on?'Leibwächter aktiv':'Anheuern: 1 Tag (40 Kronkorken)'; if(on) b.disabled=true; ch.appendChild(b); };
const _npcAct9=UI.npcAct; UI.npcAct=function(a){ if(a!=='hire9') return _npcAct9(a); const n=UI.npc; if(countItem('kronkorken')<40){ UI.say='Ohne Kronkorken kein Quak. 40 will ich sehen.'; } else { removeItem('kronkorken',40); n.recruited=true; n.mode='follow'; G.flags.frogHire9=G.day+G.time+1; UI.say='Abgemacht. Bis morgen um diese Zeit schieß ich für dich. Quak.'; sfx('craft'); } dlgSet(UI.say); UI.renderNPC(); };
function frog9(){ return G.ents.find(e=>e.kind==='npc'&&e.t==='frosch'&&!e.dead); }
function callFrog9(){ const f=G.flags; if(f.walkieDay9===G.day){ msg('Rauschen… „Quak. Heute nicht mehr. Morgen wieder.“','#ccc'); return; } f.walkieDay9=G.day; if(frog9()){ msg('„Quak. Ich bin doch schon da.“','#a5d6a7'); return; } msg('Walkie-Talkie: „Hier Django. Halt durch, ich komme.“','#a5d6a7'); sfx('tick'); setTimeout(()=>{ if(G.state==='play') spawnFrog9(true); },6000); }
function spawnFrog9(near){ const P=G.player; const x=Math.floor(P.x/T)+(near?(Math.random()<0.5?-12:12):(Math.random()<0.5?-40:40)); const y=surfaceY(x)-1; const n=makeNPC('frosch',x,y); n.home={x,y}; n.visit9=G.day+G.time+1; G.ents.push(n); G.flags.frogUntil9=n.visit9; msg(near?'Django Quak ist angekommen.':'Ein wandernder Revolverheld – Django Quak – ist in der Nähe aufgetaucht!','#a5d6a7'); }
function frogTick9(){ const f=G.flags, now=G.day+G.time, n=frog9();
  if(n){ if(n.recruited&&f.frogHire9&&now>f.frogHire9){ n.recruited=false; n.mode='home'; f.frogHire9=0; msg('Django Quak: „Vertrag erfüllt. Quak.“','#a5d6a7'); f.frogUntil9=now+0.1; }
    if(!n.recruited&&f.frogUntil9&&now>f.frogUntil9&&Math.abs(n.x-G.player.x)>25*T){ n.dead=true; G.ents=G.ents.filter(e=>e!==n); } return; }
  if(f.frogRoll9!==G.day&&!isNight()&&G.day>=2){ f.frogRoll9=G.day; if(Math.random()<0.3){ const P=G.player; const tx=Math.floor(P.x/T); if(P.y/T<G.w.sky[tx]+10) spawnFrog9(false); } } }
// Frosch schießt mit zwei Revolvern (zwei Kugeln)
const _updateNPC9=updateNPC; updateNPC=function(n,dt){ const np=G.proj.length; _updateNPC9(n,dt); if(n.t==='frosch'&&G.proj.length>np){ const p=G.proj[G.proj.length-1]; G.proj.push(Object.assign({},p,{y:p.y+5,vx:p.vx*0.98,vy:p.vy+20})); n.shoot9=0.4; } if(n.shoot9>0) n.shoot9-=dt; };
// ---------- Häuser: Händler ziehen ein ----------
function houseAt9(sx,sy){ // Flutfüllung im Innenraum; gültig: geschlossen, Hintergrundwand, Tür, Licht, Tisch, Sitz
  const seen=new Set(), st=[[sx,sy]]; let n=0, door=false, light=false, table=false, seat=false, floorY=-1, minx=1e9,maxx=-1e9;
  while(st.length){ const [x,y]=st.pop(); const k=x+','+y; if(seen.has(k)) continue; seen.add(k); const t=tget(x,y); const d=TILES[t];
    if(d.door){ door=true; continue; } if(d.s||d.plat) continue; if(!bget(x,y)) return null; if(++n>500) return null;
    if(d.light||LAMPOFF9[t]) light=true; let tt=t; if(t===88){ const m=findMain9(x,y); if(m) tt=m.t; } if(tt===65) table=true; if(tt===66||tt===91) seat=true; if(d.light) light=true;
    if(TILES[tget(x,y+1)].s) floorY=Math.max(floorY,y); minx=Math.min(minx,x); maxx=Math.max(maxx,x);
    st.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]); }
  if(n<30||!door||!light||!table||!seat) return {ok:false,door,light,table,seat,n}; return {ok:true,x:(minx+maxx)>>1,y:floorY,n}; }
function houseTick9(){ const P=G.player; const f=G.flags; const need=[]; if(G.day>=3&&!f.katerIn9) need.push('kater'); if((G.day>=6||f.toxicDown)&&!f.kurtIn9) need.push('krawatte'); if(!need.length) return;
  const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h/2)/T); if(!bget(cx,cy)) return; const h=houseAt9(cx,cy); if(!h) return;
  if(!h.ok){ if(!f.houseHint9||G.clock-f.houseHint9>240){ f.houseHint9=G.clock; const miss=[!h.door&&'Tür',!h.light&&'Licht',!h.table&&'Tisch',!h.seat&&'Stuhl/Sofa'].filter(Boolean); if(miss.length&&miss.length<4) msg('Für einen Mitbewohner fehlt noch: '+miss.join(', ')+'.','#ffe082'); } return; }
  for(const e of G.ents) if(e.kind==='npc'&&!e.dead&&e.home&&Math.abs(e.home.x-h.x)<6&&Math.abs(e.home.y-h.y)<4) return; // Haus belegt
  const id=need[0]; const n=makeNPC(id,h.x,h.y); n.home={x:h.x,y:h.y}; G.ents.push(n); if(id==='kater') f.katerIn9=1; else f.kurtIn9=1; msg(`${NPCS[id].n} ist in dein Haus eingezogen!`,'#ffd54f'); sfx('level'); }
const _update9e=update; update=function(dt){ _update9e(dt); if(G.state!=='play'||!G.w) return; try{ V09.t9e=(V09.t9e||0)-dt; bossNights9(); if(V09.t9e<=0){ V09.t9e=3; frogTick9(); houseTick9(); } }catch(err){ console.error(err); } };
