// Lifetime 0.8 – Terraria-Angleichung Teil 1: Kampfgefühl, Magie (Funkenenergie), Zubehör & Set-Boni,
// TV-Zombie-Beute (Radiowellen, Hochspannungsspule, TV-Köder), Bossnacht, Kampfmusik-Fix, grünliche Wolken, Biom-Musik
'use strict';
const V08={mp:[],stars:[],starT:4,perlCD:0,buffSig:'',tvT:0,bossNight:false};
const r8=(g,c,x,y,w,h)=>{ g.fillStyle=c; g.fillRect(x,y,w,h); };

// ======================= 0) Kampfmusik nur bei feindlichen Gegnern =======================
const _hurtMob8a=hurtMob; hurtMob=function(e,dmg,src,kb){ const ft=G.fightT; _hurtMob8a(e,dmg,src,kb); if(e&&e.kind==='mob'&&MOBS[e.t]&&!hostile(e)&&!MOBS[e.t].mutant&&!MOBS[e.t].boss) G.fightT=ft; };

// ======================= 1) Kampfgefühl wie im Original =======================
// Rückstoß-Resistenz je Gegner (0 = fliegt weit, 1 = steht wie ein Fels)
(function(){ for(const k in MOBS){ const d=MOBS[k]; if(d.kbRes!=null) continue; d.kbRes=d.boss||d.mutant?1:d.animal?0:d.fat?0.6:d.dog?0:d.crawl?0.4:d.spider?0.2:d.charge?0.5:d.armor?0.45:d.mini?0.1:0.25; } })();
const _hurtMob8b=hurtMob; hurtMob=function(e,dmg,src,kb){ if(!e||e.dead||e.kind!=='mob') return _hurtMob8b(e,dmg,src,kb); const d=MOBS[e.t]||{};
  if(src===G.player&&dmg>0){ // Streuung ±15 % (Nahkampf hat schon ±10 % → +±5 %)
    dmg*= G.player.swing?(0.955+Math.random()*0.09):(0.85+Math.random()*0.3); }
  if(kb){ const strong=dmg>=(e.maxhp||d.hp||1)*0.1; kb*= (strong?1:0.55)*(G._crit?1.4:1)*(1-(d.kbRes||0)); if(kb<8) kb=0; }
  return _hurtMob8b(e,dmg,src,kb); };
// Spieler: 1 Schaden = halbe Schutzzeit; Heilung als grüne Zahl
const _hurtPlayer8=hurtPlayer; hurtPlayer=function(dmg,src){ const P=G.player; const b=P.hp; let m=1; const ms=magStats8();
  if(src&&src.kind==='mob'&&ms.radRes&&(src.rad||(MOBS[src.t]&&MOBS[src.t].glow))) m*=0.7;
  if(src&&src.tvbeam&&ms.tvRes) m*=0.5;
  _hurtPlayer8(dmg*m,src); if(P.hp<b){ if(Math.round(b-P.hp)<=1) P.inv_t=0.33; if(ms.perlen&&V08.perlCD<=0){ V08.perlCD=1.2; for(let i=0;i<2;i++) spawnDrop('funkenperle',1,P.x+P.w/2+(Math.random()-0.5)*30,P.y-10); } } };
const _eat8=eat; eat=function(id){ const P=G.player; const d=ITEMS[id]; if(d&&d.use8){ return use8(id); } const b=P.hp; _eat8(id); if(P.hp>b+0.5) G.nums.push({x:P.x+P.w/2,y:P.y-6,t:'+'+Math.round(P.hp-b),col:'#69f06a',life:1,vy:-30}); };

// ======================= 2) Bossnacht, Blutmond, Tageslänge =======================
// Tag 05–20 Uhr (15 h ≈ 5 min), Nacht 20–05 Uhr (9 h ≈ 3 min). Während eines Bosskampfs bleibt es Nacht.
const _updateTime8=updateTime; updateTime=function(dt){ const b=G.boss; const fight=b&&!b.dead&&G.state==='play'; const wasNight=isNight(); const t0=G.time;
  _updateTime8(dt); if(fight&&wasNight){ const h=hour(); if(h>=3.9&&h<12){ G.time=Math.min(t0,0.9125); if(!V08.bossNight){ V08.bossNight=true; msg('Der Morgen muss warten – solange der Boss lebt, bleibt es Nacht.','#b39ddb'); } } } else V08.bossNight=false; };
// TV-Zombie erscheint nur nachts (dann bleibt es auch Nacht, bis er abgeschaltet ist)
const _bossTrigger8=bossTrigger7; bossTrigger7=function(dt){ const f=G.flags; if(f&&f.tvGenAt!=null&&!f.boss_tvzombie&&!isNight()){ const nowD=G.day+G.time; const due=f.tvRetry!=null?f.tvRetry:f.tvGenAt+2; if(nowD>=due) return; } return _bossTrigger8(dt); };

// ======================= 3) Strom: Hilfsfunktionen, Starkstrom-Generator =======================
function powered8(x,y,extra){ const L=G.w&&G.w.feat&&G.w.feat.gens; if(!L) return false; for(const g of L){ if(!(g.fuel>0)) continue; const r=(g.big?16:10)+(extra||0); if(Math.abs(g.x-x)<=r&&Math.abs(g.y-y)<=r) return true; } return false; }
defT(86,{n:'Starkstrom-Generator',s:false,h:4,tool:'pick',drop:['generator2',1],c:'#4a7ab0',gen:true,light:0});
I('hochspannungsspule',{n:'Hochspannungsspule',ic:'radio',col:'#4af',st:10,d:'Elektrisches Bauteil aus dem Bauch des TV-Zombies. Braucht man für den Starkstrom-Generator.'});
I('generator2',{n:'Starkstrom-Generator',type:'block',tile:86,st:5,ic:'radio',col:'#4a7ab0',d:'Doppelt so sparsam (1 Benzin = 1 Tag, Tank 6 Tage) und versorgt alles im Umkreis von 16 Feldern mit Strom.'});
RECIPES.push({o:'generator2',i:{hochspannungsspule:1,motorteil:2,kabel:6,eisen:12},at:'werkbank'});
NEEDS_FLOOR.add(86);
const _tset8=tset; tset=function(x,y,t){ const old=G.w?tget(x,y):0; _tset8(x,y,t); if(!G.w) return; const f=G.w.feat;
  if(t===86&&old!==86){ gens7().push({x,y,fuel:0,big:true}); } else if(old===86&&t!==86){ const L=gens7(); const i=L.findIndex(g=>g.x===x&&g.y===y); if(i>=0) L.splice(i,1); }
  if(t===87&&old!==87){ (f.tvs=f.tvs||[]).push({x,y,on:true}); } else if(old===87&&t!==87&&f.tvs){ const i=f.tvs.findIndex(v=>v.x===x&&v.y===y); if(i>=0) f.tvs.splice(i,1); } };
function fuelGen8(x,y){ const g=genAt7(x,y); g.big=true; if(countItem('benzin')>0){ removeItem('benzin',1); UI.refreshHot&&UI.refreshHot(); g.fuel=Math.min(6,g.fuel+1); sfx('click'); msg(`Starkstrom läuft! (Tank: ${Math.round(g.fuel*24)} Std.)`,'#81d4fa'); }
  else msg(g.fuel>0?`Starkstrom läuft noch ${Math.round(g.fuel*24)} Std. Für mehr: Benzin.`:'Der Starkstrom-Generator braucht Benzin.','#ffcc80'); }

// ======================= 4) TV-Zombie-Beute: Radiowellen, TV-Kopf als Köder =======================
MOBS.tvzombie.drop=[['fernbedienung',1],['hochspannungsspule',1],['bildroehre',1],['akku',60],['kronkorken',300],['elektronik',8],['kabel',6]];
Object.assign(ITEMS.fernbedienung,{d:'Fernkampfwaffe des TV-Zombies: verschießt Radiowellen-Strahlen. Munition: Akku-Zellen.'});
defT(87,{n:'TV-Kopf',s:false,h:2,tool:'pick',drop:['bildroehre',1],c:'#333',light:0});
Object.assign(ITEMS.bildroehre,{n:'TV-Kopf',type:'block',tile:87,st:5,d:'Der Kopf des TV-Zombies. Aufstellen und mit Strom (Generator in der Nähe) einschalten: Das Flimmern lockt Zombies aus der Umgebung an – perfekter Köder. Antippen = an/aus.'});
NEEDS_FLOOR.add(87);
function tvs8(){ return (G.w&&G.w.feat&&G.w.feat.tvs)||[]; }
function tvOn8(v){ return v.on&&powered8(v.x,v.y,2); }
function toggleTV8(x,y){ const v=tvs8().find(o=>o.x===x&&o.y===y)||(()=>{ const o={x,y,on:false}; (G.w.feat.tvs=G.w.feat.tvs||[]).push(o); return o; })();
  if(!powered8(x,y,2)){ v.on=true; msg('Kein Strom! Stell einen laufenden Generator in die Nähe (max. 10 Felder, Starkstrom 16).','#ffcc80'); sfx('click'); return; }
  v.on=!v.on; sfx('tvstatic'); msg(v.on?'Der TV-Kopf flimmert … „Bleiben Sie dran!“ Zombies in der Nähe werden neugierig.':'TV-Kopf aus.',v.on?'#80deea':'#b0bec5'); }
const _interactAt8=interactAt; interactAt=function(tx,ty,wx,wy){ const t=tget(tx,ty); if(t===86&&reachOK(tx,ty,5.5)){ fuelGen8(tx,ty); return true; } if(t===87&&reachOK(tx,ty,5.5)){ toggleTV8(tx,ty); return true; } return _interactAt8(tx,ty,wx,wy); };
const _findInteract8=findInteract; findInteract=function(){ const r=_findInteract8(); if(r&&r.e) return r; const P=G.player; if(!P||P.dead) return r; const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h/2)/T); let best=null,bd=r?((r.x-cx)**2+(r.y-cy)**2):9;
  for(let y=cy-2;y<=cy+2;y++)for(let x=cx-2;x<=cx+2;x++){ const t=tget(x,y); if(t===86||t===87){ const d=(x-cx)**2+(y-cy)**2; if(d<bd){ bd=d; best={lbl:t===86?'Starkstrom':'Fernseher',x,y}; } } } return best||r; };
// Köder: Zombies in Witterungsweite laufen zum eingeschalteten TV, solange der Spieler nicht direkt daneben steht
const _targetsFor8=targetsFor; targetsFor=function(e){ const arr=_targetsFor8(e); const d=MOBS[e.t]; if(!d||!d.zombie||d.boss||d.mutant) return arr; const L=tvs8(); if(!L.length) return arr; const P=G.player;
  let best=null,bd=40*T; for(const v of L){ if(!tvOn8(v)) continue; const dd=Math.hypot(v.x*T+8-(e.x+e.w/2),v.y*T+8-(e.y+e.h/2)); if(dd<bd){ bd=dd; best=v; } }
  if(!best||dist(e,P)<5*T) return arr; if(!e._tv8) Object.defineProperty(e,'_tv8',{value:{kind:'tv',x:0,y:0,w:16,h:16,dead:false},enumerable:false,writable:true}); const o=e._tv8; let tx=best.x*T, ty=best.y*T; if(bd>14*T){ const k=14*T/bd; tx=e.x+(tx-e.x)*k; ty=e.y+(ty-e.y)*k; } o.x=tx; o.y=ty; o.tv=best; return [o]; };
const _npcHurt8=npcHurt; npcHurt=function(n,dmg){ if(n&&n.kind==='tv'){ if(Math.random()<0.3) partBurst(n.x+8,n.y+6,'#9ef',4,60); return; } return _npcHurt8(n,dmg); };
function tvTick8(dt){ const L=tvs8(); if(!L.length) return; V08.tvT-=dt; const P=G.player;
  for(const v of L){ if(!tvOn8(v)) continue; if(Math.random()<dt*2) G.parts.push({x:v.x*T+4+Math.random()*8,y:v.y*T+5,vx:(Math.random()-0.5)*10,vy:-12,life:0.5,col:Math.random()<0.5?'#cfe8ff':'#8ff',sz:1,light:0.5});
    if(V08.tvT<=0){ for(const e of G.ents){ if(!e.dead&&e.sleep&&e.kind==='mob'&&MOBS[e.t].zombie&&Math.hypot(e.x-v.x*T,e.y-v.y*T)<24*T) e.sleep=false; }
      if(Math.hypot(v.x*T-P.x,v.y*T-P.y)<18*T&&SND.ctx) sfx('tvstatic'); } }
  if(V08.tvT<=0) V08.tvT=2.2; }
// Grafik: Kacheln 85–87
(function(){ const mk=fn=>[0,1,2,3].map(v=>{ const c=mkCanvas(T,T), g=c.getContext('2d'); fn(g,v); return c; });
  GFX.tiles[86]=mk((g,v)=>{ r8(g,'#14202c',0,4,16,12); r8(g,'#3f6e9e',1,4,14,10); r8(g,'#6aa0d0',1,4,14,2); r8(g,'#1d2a36',3,7,7,5); r8(g,'#ffd54f',11,7,3,2); r8(g,v&1?'#4cf':'#28a',11,10,2,2); r8(g,'#555',12,1,2,3); r8(g,'#ddd',4,8,1,3); r8(g,'#ddd',6,8,1,3); r8(g,'#ddd',8,8,1,3); r8(g,'#14202c',1,14,3,2); r8(g,'#14202c',12,14,3,2); });
  GFX.tiles[87]=mk((g,v)=>{ r8(g,'#151515',1,3,14,13); r8(g,'#2a2a2a',2,4,12,11); r8(g,'#3c4a52',3,5,8,8); r8(g,'#56666e',3,5,8,2); r8(g,'#e07b20',12,6,1,2); r8(g,'#888',12,9,1,1); r8(g,'#555',5,0,1,3); r8(g,'#555',10,0,1,3); r8(g,'#151515',2,15,3,1); r8(g,'#151515',11,15,3,1); });
  GFX.tiles[85]=mk((g,v)=>{ r8(g,'#1b2a1b',0,5,16,11); r8(g,'#4a5a48',1,5,14,3); r8(g,'#2e3d2c',1,8,14,7); r8(g,'#9be37a',3,2,3,4); r8(g,'#4c8',3,1,3,1); r8(g,'#cfe',10,2,2,4); r8(g,v&1?'#7f5':'#3a2',2,10,3,2); r8(g,'#ffd54f',7,10,2,2); r8(g,'#222',11,9,3,5); r8(g,'#1b2a1b',1,15,3,1); r8(g,'#1b2a1b',12,15,3,1); });
})();
const _drawDebris8=drawDebris; drawDebris=function(ox,oy){ _drawDebris8(ox,oy); if(!G.w||!G.w.feat) return; const L=tvs8(); if(L.length){ ctx.save();
  for(const v of L){ if(!tvOn8(v)) continue; const x=v.x*T+ox, y=v.y*T+oy; if(x<-40||x>G.VW+40) continue; for(let i=0;i<22;i++){ ctx.fillStyle=Math.random()<0.5?'#e8f4ff':'#5a6a78'; ctx.fillRect(x+3+(Math.random()*8|0),y+5+(Math.random()*8|0),1+(Math.random()*2|0),1); }
    ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.35+0.1*Math.sin(G.clock*17); ctx.drawImage(V07.glowT,x-18,y-16,52,44); ctx.globalCompositeOperation='source-over'; ctx.globalAlpha=1; }
  ctx.restore(); }
  const gl=G.w.feat.gens; if(gl){ ctx.save(); ctx.globalCompositeOperation='lighter'; for(const g of gl){ if(!g.big||!(g.fuel>0)) continue; const x=g.x*T+8+ox, y=g.y*T+8+oy; if(x<-60||x>G.VW+60) continue; ctx.globalAlpha=0.22+0.08*Math.sin(G.clock*24); ctx.drawImage(V07.glowT,x-22,y-22,44,44); } ctx.restore(); } };
// Radiowellen-Optik für TV-Strahlen (Boss und Fernbedienung)
const _drawProj8=drawProj; drawProj=function(ox,oy){ const all=G.proj; const waves=all.filter(p=>p.type==='tvbeam'||p.tv); if(waves.length) G.proj=all.filter(p=>!(p.type==='tvbeam'||p.tv)); try{ _drawProj8(ox,oy); } finally { G.proj=all; }
  if(!waves.length) return; ctx.save(); ctx.globalCompositeOperation='lighter';
  for(const p of waves){ const x=p.x+ox, y=p.y+oy; const a=Math.atan2(p.vy,p.vx); const ph=(G.clock*14+(p.seed||(p.seed=Math.random()*9)))%1;
    // Sinus-Spur
    ctx.strokeStyle='rgba(140,230,255,0.45)'; ctx.lineWidth=1; ctx.beginPath(); for(let k=0;k<26;k++){ const s=-k*2.2; const w=Math.sin(k*0.9-G.clock*30)*2.5*(1-k/26); const px=x+Math.cos(a)*s-Math.sin(a)*w, py=y+Math.sin(a)*s+Math.cos(a)*w; if(k===0) ctx.moveTo(px,py); else ctx.lineTo(px,py); } ctx.stroke();
    // Wellenbögen )))
    for(let i=0;i<3;i++){ const rr=3+((i+ph)*4); ctx.globalAlpha=0.85*(1-(i+ph)/3); ctx.strokeStyle=i===0?'#ffffff':'#7fe3ff'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.arc(x-Math.cos(a)*6,y-Math.sin(a)*6,rr+4,a-0.75,a+0.75); ctx.stroke(); }
    ctx.globalAlpha=0.8; ctx.drawImage(V07.glowT,x-7,y-7,14,14); ctx.globalAlpha=1; ctx.fillStyle='#fff'; ctx.fillRect(Math.round(x)-1,Math.round(y)-1,2,2); }
  ctx.restore(); };
// Bossstrahl kennt sich selbst (für den Aluhut)
const _updateProj8=updateProj; updateProj=function(dt){ const P=G.player; const ms=magStats8(); if(ms.tvRes){ for(const p of G.proj) if(p.type==='tvbeam'&&!p.halved){ p.halved=true; p.dmg*=0.5; } } _updateProj8(dt); };

// ======================= 5) Magie: Funkenenergie (FE) =======================
I('kometenstaub',{n:'Kometenstaub',ic:'powder',col:'#7ff',st:99,d:'Fällt nachts bei Kometenschauern vom Himmel und glüht. Verschwindet im Morgengrauen, wenn man ihn liegen lässt.'});
I('funkenperle',{n:'Funkenperle',ic:'powder',col:'#4ef',st:99,d:'Füllt sofort 20 Funkenenergie auf.'});
I('kometenkern',{n:'Kometenkern',type:'food',ic:'heart',col:'#3cf',st:10,food:{},use8:'core',d:'Benutzen: +20 maximale Funkenenergie (bis 200).'});
I('leuchtbrause',{n:'Leuchtbrause',type:'food',ic:'bottle',col:'#6f9',st:20,food:{},use8:'brause',back:'flasche',d:'Trinken: +80 Funkenenergie. Danach „Strahlenkater“: Zauber kurz schwächer.'});
const MAGIC8={
 funkenstab:{n:'Funkenstab',school:'Elektro',dmg:12,cost:4,rate:0.38,col:'#ffe066',d:'Schießt knisternde Funken auf kurze Distanz. Kann Gegner in Brand setzen.'},
 sporenzepter:{n:'Sporenzepter',school:'Sporen',dmg:10,cost:5,rate:0.55,col:'#5ab0ff',d:'Leuchtende Pilzsporen, die Gegner suchen und vergiften.'},
 frostspule:{n:'Frostspule',school:'Frost',dmg:15,cost:5,rate:0.45,col:'#bfefff',d:'Eissplitter, die Gegner verlangsamen.'},
 strahlrohr:{n:'Strahlrohr',school:'Strahlung',dmg:17,cost:7,rate:0.4,col:'#9bff5a',d:'Grüner Strahl, durchschlägt zwei Gegner und verstrahlt sie.'},
 kometenrute:{n:'Kometenrute',school:'Kometenstaub',dmg:24,cost:10,rate:0.6,col:'#7ff',d:'Lässt Kometensplitter vom Himmel auf das Ziel regnen.'},
};
for(const k in MAGIC8){ const m=MAGIC8[k]; I(k,{n:m.n,type:'weapon',st:1,ic:'spear',col:m.col,dmg:m.dmg,rate:m.rate,magic:m,d:`${m.d} (Magie · ${m.school} · ${m.cost} FE)`}); }
I('labor',{n:'Strahlenlabor',type:'block',tile:85,st:5,ic:'radio',col:'#7c5',d:'Magie-Werkbank. Funktioniert nur mit Strom: laufender Generator in max. 10 Feldern (Starkstrom 16).'});
defT(85,{n:'Strahlenlabor',s:false,h:3,tool:'pick',drop:['labor',1],station:'labor',c:'#4a6',light:0.35,lcol:'green'});
NEEDS_FLOOR.add(85); STATIONS.labor='Strahlenlabor (mit Strom)';
const _nearStation8=nearStation; nearStation=function(st){ if(st!=='labor') return _nearStation8(st); const P=G.player; const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h/2)/T);
  for(let y=cy-4;y<=cy+4;y++)for(let x=cx-5;x<=cx+5;x++){ if(tget(x,y)===85&&powered8(x,y)) return true; } return false; };
RECIPES.push(
 {o:'kometenkern',i:{kometenstaub:5},at:'werkbank'},
 {o:'funkenstab',i:{holz:10,kabel:2,autobatterie:1},at:'werkbank'},
 {o:'sporenzepter',i:{leuchtpilz:15,holz:5},at:'werkbank'},
 {o:'frostspule',i:{eiskristall:8,kabel:2,eisen:2},at:'werkbank'},
 {o:'labor',i:{eisen:10,elektronik:4,kabel:6,glas:4},at:'werkbank'},
 {o:'strahlrohr',i:{eisen:8,elektronik:3,leuchtpilz:6,kometenstaub:4},at:'labor'},
 {o:'kometenrute',i:{kometenstaub:20,titan:4,holz:4},at:'labor'},
 {o:'leuchtbrause',n:2,i:{wasser:1,leuchtpilz:2,kometenstaub:1},at:'chemie'});
// Perks (Intellekt)
Object.assign(PERKS,{
 funkenkunde:{a:'intellekt',n:'Funkenkunde',max:5,d:'+10% Magieschaden je Rang. Funken fliegen dir zu.'},
 kaltesblut:{a:'intellekt',n:'Kaltes Blut',max:5,d:'−5% Funkenenergie-Kosten je Rang.'},
 antennenkopf:{a:'intellekt',n:'Antennenkopf',max:5,d:'+20 maximale Funkenenergie je Rang. Empfang überall.'}});
function feMax8(){ const P=G.player; if(!P) return 20; return Math.min(400,20+(P.feCores||0)*20+magStats8().fe+perk('antennenkopf')*20); }
function feInit8(P){ if(P.fe==null){ P.fe=20; P.feCores=P.feCores||0; P.feDelay=0; P.feAcc=0; P.sick=0; } }
function use8(id){ const P=G.player; const d=ITEMS[id]; feInit8(P);
  if(d.use8==='core'){ if((P.feCores||0)>=9){ msg('Mehr Kometenkerne verträgt dein Kopf nicht (max. 200 FE).','#ffcc80'); return; } removeItem(id,1); P.feCores=(P.feCores||0)+1; P.fe=feMax8(); sfx('level'); msg(`Kosmisches Kribbeln! Maximale Funkenenergie jetzt ${feMax8()}.`,'#80deea'); partBurst(P.x+P.w/2,P.y+10,'#7ff',16,140); }
  else if(d.use8==='brause'){ if(P.sick>0){ msg('Noch Strahlenkater … erst abwarten.','#ffcc80'); return; } removeItem(id,1); if(d.back) addItem(d.back,1,true); P.fe=Math.min(feMax8(),P.fe+80); P.sick=5; sfx('drink'); G.nums.push({x:P.x+P.w/2,y:P.y-6,t:'+80 FE',col:'#7ff',life:1,vy:-30}); }
  UI.refreshHot&&UI.refreshHot(); }
function magMult8(m){ const P=G.player; const ms=magStats8(); let k=(1+perk('funkenkunde')*0.1)*(1+ms.mdmg); if(P.sick>0) k*=1-0.25*Math.min(1,P.sick/5); if(m&&m.school==='Strahlung'&&ms.radBoost) k*=1.25; return k; }
function feCost8(m){ const ms=magStats8(); return Math.max(1,Math.round(m.cost*(1-ms.cost-perk('kaltesblut')*0.05))); }
function feTick8(dt){ const P=G.player; if(!P) return; feInit8(P); const mx=feMax8(); if(P.fe>mx) P.fe=mx; if(P.sick>0) P.sick-=dt; V08.perlCD-=dt;
  if(P.feDelay>0){ P.feDelay-=dt*(P.vx===0&&P.onGround?2:1); return; }
  if(P.fe<mx){ const still=Math.abs(P.vx)<3&&Math.abs(P.vy)<3; const rate=(mx/3+1+magStats8().regen*mx/3)*(still?2:1)*(0.5+0.5*P.fe/mx); P.feAcc+=rate/2*dt; if(P.feAcc>=1){ const n=Math.floor(P.feAcc); P.feAcc-=n; P.fe=Math.min(mx,P.fe+n); if(P.fe>=mx){ sfx('pick'); partBurst(P.x+P.w/2,P.y+6,'#7ff',6,40); } } } }
// Zaubern
const _useHeld8=useHeld; useHeld=function(dt,wx,wy,fresh){ const P=G.player; if(P.dead) return; const d=ITEMS[heldItem()]; if(!d||!d.magic) return _useHeld8(dt,wx,wy,fresh); if(P.cd>0) return;
  const cx=P.x+P.w/2, cy=P.y+14; let tx=wx,ty=wy; if(tx==null){ const e=nearestHostile(16*T); if(e){ tx=e.x+e.w/2; ty=e.y+e.h/2; } else { tx=cx+P.dir*120; ty=cy; } }
  P.dir=tx>cx?1:-1; cast8(d.id,d.magic,cx,cy,tx,ty); };
function cast8(id,m,cx,cy,tx,ty){ const P=G.player; feInit8(P); const cost=feCost8(m); let slow=1;
  if(P.fe<cost){ if(P.fe<1){ P.cd=0.4; if(!V08.noFe||G.clock-V08.noFe>1.5){ V08.noFe=G.clock; msg('Keine Funkenenergie!','#80deea'); } return; } slow=2.5; P.fe=0; } else P.fe-=cost;
  P.feDelay=0.6+(1-P.fe/feMax8())*1.2; P.cd=m.rate*SKILLFX.rate()*slow; P.attackT=0.18;
  const dmg=m.dmg*magMult8(m); const a=Math.atan2(ty-cy,tx-cx); const hx=cx+Math.cos(a)*10, hy=cy+Math.sin(a)*10;
  if(id==='funkenstab'){ for(let i=0;i<2;i++){ const aa=a+(Math.random()-0.5)*0.18; V08.mp.push({k:'funke',x:hx,y:hy,vx:Math.cos(aa)*430,vy:Math.sin(aa)*430,life:0.42,dmg:dmg*(i?0.5:1),hit:new Set(),pierce:0,col:'#ffe066'}); } sfx8('zap'); }
  else if(id==='sporenzepter'){ V08.mp.push({k:'spore',x:hx,y:hy,vx:Math.cos(a)*190,vy:Math.sin(a)*190,life:2.6,dmg,hit:new Set(),pierce:0,col:'#5ab0ff'}); sfx8('spore'); }
  else if(id==='frostspule'){ for(let i=-1;i<=1;i++){ const aa=a+i*0.09; V08.mp.push({k:'frost',x:hx,y:hy,vx:Math.cos(aa)*380,vy:Math.sin(aa)*380,grav:70,life:1.1,dmg:dmg*(i?0.5:1),hit:new Set(),pierce:0,col:'#bfefff'}); } sfx8('frost'); }
  else if(id==='strahlrohr'){ V08.mp.push({k:'strahl',x:hx,y:hy,vx:Math.cos(a)*560,vy:Math.sin(a)*560,life:0.9,dmg,hit:new Set(),pierce:2,col:'#9bff5a',trail:[]}); sfx8('ray'); }
  else if(id==='kometenrute'){ for(let i=0;i<3;i++){ const sx=tx+(Math.random()<0.5?-1:1)*(90+Math.random()*70), sy=G.cam.y-30-i*30; const tt=Math.hypot(tx-sx,ty-sy)/620; V08.mp.push({k:'komet',x:sx,y:sy,vx:(tx+(Math.random()-0.5)*30-sx)/tt,vy:(ty-sy)/tt,life:tt+0.6,dmg:dmg*(i?0.6:1),hit:new Set(),pierce:0,col:'#7ff',trail:[],delay:i*0.12}); } sfx8('komet'); }
  partBurst(hx,hy,m.col,4,60); }
function mpHit8(p,e){ const P=G.player; hurtMob(e,p.dmg,P,p.k==='komet'?160:90); if(e.dead) return;
  if(p.k==='funke'&&Math.random()<0.3) e.burn8=3; if(p.k==='spore') e.dot8={t:4,dps:3,col:'#5ab0ff'}; if(p.k==='strahl') e.dot8={t:5,dps:4,col:'#9bff5a'}; if(p.k==='frost') e.slow8=2.5; }
function mpTick8(dt){ const L=V08.mp; if(!L.length) return; const out=[];
  for(const p of L){ if(p.delay>0){ p.delay-=dt; out.push(p); continue; } p.life-=dt; if(p.k==='spore'){ const tg=nearestFoe8(p.x,p.y,9*T); if(tg){ const a=Math.atan2(tg.y+tg.h/2-p.y,tg.x+tg.w/2-p.x); const cur=Math.atan2(p.vy,p.vx); let da=a-cur; while(da>Math.PI) da-=2*Math.PI; while(da<-Math.PI) da+=2*Math.PI; const na=cur+Math.max(-4*dt,Math.min(4*dt,da)); const sp=Math.hypot(p.vx,p.vy); p.vx=Math.cos(na)*sp; p.vy=Math.sin(na)*sp; } }
    if(p.grav) p.vy+=p.grav*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.trail){ p.trail.push([p.x,p.y]); if(p.trail.length>(p.k==='komet'?10:7)) p.trail.shift(); }
    if(Math.random()<0.6) G.parts.push({x:p.x,y:p.y,vx:(Math.random()-0.5)*20,vy:(Math.random()-0.5)*20,life:0.25,col:p.col,sz:1,light:p.k==='komet'?0.8:0.55});
    let dead=p.life<=0; const tx=Math.floor(p.x/T), ty=Math.floor(p.y/T); const t=tget(tx,ty);
    if(!dead&&TILES[t]&&TILES[t].s&&!(p.k==='komet'&&p.y<G.cam.y)){ dead=true; }
    if(!dead){ for(const e of G.ents){ if(e.dead||e.kind!=='mob'||p.hit.has(e)) continue; const md=MOBS[e.t]; if(!(hostile(e)||md.animal||md.cann)) continue; if(p.x>e.x-3&&p.x<e.x+e.w+3&&p.y>e.y-3&&p.y<e.y+e.h+3){ p.hit.add(e); if(p.k==='komet'){ dead=true; break; } mpHit8(p,e); if(p.pierce>0) p.pierce--; else { dead=true; break; } } } }
    if(dead){ if(p.k==='komet'){ for(const e of G.ents){ if(e.dead||e.kind!=='mob') continue; const md=MOBS[e.t]; if(!(hostile(e)||md.animal||md.cann)) continue; if(Math.hypot(e.x+e.w/2-p.x,e.y+e.h/2-p.y)<1.6*T+e.w/2) mpHit8(p,e); } partBurst(p.x,p.y,'#7ff',14,160); partBurst(p.x,p.y,'#fff',6,90); G.cam.shake=Math.max(G.cam.shake,2); sfx8('boom'); }
      else partBurst(p.x,p.y,p.col,5,70); continue; }
    out.push(p); }
  V08.mp=out; }
function nearestFoe8(x,y,r){ let best=null,bd=r; for(const e of G.ents){ if(e.dead||e.kind!=='mob'||!hostile(e)) continue; const d=Math.hypot(e.x+e.w/2-x,e.y+e.h/2-y); if(d<bd){ bd=d; best=e; } } return best; }
function drawMagic8(ox,oy){ const L=V08.mp; if(!L.length) return; ctx.save(); ctx.globalCompositeOperation='lighter';
  for(const p of L){ if(p.delay>0) continue; const x=p.x+ox, y=p.y+oy;
    if(p.trail){ for(let i=0;i<p.trail.length;i++){ const q=p.trail[i]; ctx.globalAlpha=(i+1)/p.trail.length*0.7; ctx.fillStyle=p.col; const s=p.k==='komet'?3:2; ctx.fillRect(Math.round(q[0]+ox)-1,Math.round(q[1]+oy)-1,s,s); } }
    ctx.globalAlpha=0.75; const gs=p.k==='komet'?22:p.k==='strahl'?16:12; ctx.drawImage(glow8(p.col),x-gs/2,y-gs/2,gs,gs); ctx.globalAlpha=1; ctx.fillStyle='#fff'; ctx.fillRect(Math.round(x)-1,Math.round(y)-1,p.k==='komet'?3:2,p.k==='komet'?3:2);
    if(p.k==='funke'){ ctx.fillStyle=p.col; for(let i=0;i<2;i++) ctx.fillRect(Math.round(x+(Math.random()-0.5)*6),Math.round(y+(Math.random()-0.5)*6),1,1); } }
  ctx.restore(); }
const GLOW8={}; function glow8(col){ if(GLOW8[col]) return GLOW8[col]; const c=mkCanvas(32,32), g=c.getContext('2d'); const gr=g.createRadialGradient(16,16,0,16,16,16); gr.addColorStop(0,col); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.fillRect(0,0,32,32); GLOW8[col]=c; return c; }
// Status-Effekte an Gegnern
function foeFx8(dt){ for(const e of G.ents){ if(e.dead||e.kind!=='mob') continue;
  if(e.burn8>0){ e.burn8-=dt; e.bt8=(e.bt8||0)-dt; if(Math.random()<dt*14) G.parts.push({x:e.x+Math.random()*e.w,y:e.y+e.h*0.6*Math.random(),vx:0,vy:-30,life:0.4,col:Math.random()<0.5?'#ff8a00':'#ffd54f',sz:1,light:0.5}); if(e.bt8<=0){ e.bt8=0.5; hurtMob(e,2,G.player,0); } }
  if(e.dot8&&e.dot8.t>0){ e.dot8.t-=dt; e.dt8=(e.dt8||0)-dt; if(Math.random()<dt*8) G.parts.push({x:e.x+Math.random()*e.w,y:e.y+Math.random()*e.h*0.7,vx:0,vy:-14,life:0.5,col:e.dot8.col,sz:1,light:0.4}); if(e.dt8<=0){ e.dt8=0.5; hurtMob(e,e.dot8.dps/2,G.player,0); } }
  if(e.slow8>0){ e.slow8-=dt; if(Math.random()<dt*6) G.parts.push({x:e.x+Math.random()*e.w,y:e.y+Math.random()*e.h,vx:0,vy:10,life:0.5,col:'#dff6ff',sz:1}); } } }
const _updateMob8=updateMob; updateMob=function(e,dt){ if(e.slow8>0&&!e.thrownT){ const x0=e.x; _updateMob8(e,dt); e.x=x0+(e.x-x0)*0.45; return; } return _updateMob8(e,dt); };
// Funkenperlen und Kometenstaub aufsammeln
const _addItem8=addItem; addItem=function(id,n,silent,noDrop){ if(id==='funkenperle'&&G.player){ const P=G.player; feInit8(P); P.fe=Math.min(feMax8(),P.fe+20*n); sfx('pick'); return 0; } return _addItem8(id,n,silent,noDrop); };
const _killMob8=killMob; killMob=function(e,src){ const was=e.dead; _killMob8(e,src); if(was||e.kind!=='mob') return; const P=G.player; if(!P||(src!==P&&src!=='player')) return; feInit8(P);
  if(hostile(e)&&P.fe<feMax8()&&Math.random()<0.35) spawnDrop('funkenperle',1,e.x+e.w/2,e.y); };
// Kometenschauer: nachts fallen glühende Brocken – liegen gelassen verglühen sie im Morgengrauen
function starTick8(dt){ const P=G.player; if(!P||P.dead) return; const h=hour(); const night=h>=20.5||h<4.5; const f=G.flags;
  if(night){ const key='kst'+G.day; if(f[key]==null){ f[key]=(G.day%2===1||Math.random()<0.5)?1:0; if(f[key]) msg('Kometenschauer! Glühender Staub fällt vom Himmel …','#80deea'); }
    if(f[key]){ V08.starT-=dt; if(V08.starT<=0){ V08.starT=5+Math.random()*7; const x=P.x+(Math.random()-0.5)*50*T; V08.stars.push({x,y:G.cam.y-40,vx:(Math.random()-0.5)*160,vy:260+Math.random()*80,trail:[]}); } } }
  else if(h>=5&&h<6&&!f['kgone'+G.day]){ f['kgone'+G.day]=1; const n=G.drops.length; G.drops=G.drops.filter(d=>d.id!=='kometenstaub'||d.t<0); }
  const out=[]; for(const s of V08.stars){ s.x+=s.vx*dt; s.y+=s.vy*dt; s.trail.push([s.x,s.y]); if(s.trail.length>14) s.trail.shift(); G.parts.push({x:s.x,y:s.y,vx:0,vy:0,life:0.12,col:'#7ff',sz:1,light:0.9});
    const tx=Math.floor(s.x/T), ty=Math.floor(s.y/T); const t=tget(tx,ty); if(s.y>G.cam.y+G.VH+400){ continue; } if(t&&TILES[t]&&TILES[t].s&&s.y>(G.w.sky[tx]||0)*T-8){ spawnDrop('kometenstaub',1+(Math.random()<0.3?1:0),s.x,s.y-10); partBurst(s.x,s.y-4,'#7ff',10,120); sfx8('land'); continue; } out.push(s); }
  V08.stars=out; }
function drawStars8(ox,oy){ if(!V08.stars.length) return; ctx.save(); ctx.globalCompositeOperation='lighter'; for(const s of V08.stars){ for(let i=0;i<s.trail.length;i++){ const q=s.trail[i]; ctx.globalAlpha=i/s.trail.length*0.8; ctx.fillStyle=i>10?'#fff':'#7ff'; ctx.fillRect(Math.round(q[0]+ox),Math.round(q[1]+oy),2,2); } ctx.globalAlpha=0.9; ctx.drawImage(glow8('#7ff'),s.x+ox-10,s.y+oy-10,20,20); } ctx.restore(); }
// Liegender Kometenstaub glüht
const _drawProj8b=drawProj; drawProj=function(ox,oy){ _drawProj8b(ox,oy); drawMagic8(ox,oy); drawStars8(ox,oy); if(G.drops.length){ ctx.save(); ctx.globalCompositeOperation='lighter'; for(const d of G.drops){ if(d.id!=='kometenstaub'&&d.id!=='funkenperle') continue; ctx.globalAlpha=0.55+0.25*Math.sin(G.clock*6+d.x); ctx.drawImage(glow8(d.id==='funkenperle'?'#4ef':'#7ff'),d.x+ox-6,d.y+oy-6,20,20); } ctx.restore(); } };
// Klang
function sfx8(k){ if(!SND.ctx) return; try{ const t=now();
  if(k==='zap'){ nz(t,0.08,0.22,{type:'highpass',f:3000}); osc('square',1800,t,0.07,0.04,{to:600}); }
  else if(k==='spore'){ osc('sine',420,t,0.25,0.08,{to:780,rev:0.8}); nz(t,0.15,0.06,{f:1500,q:3}); }
  else if(k==='frost'){ osc('triangle',2400,t,0.18,0.05,{to:1600,rev:0.9}); osc('sine',3200,t+0.03,0.12,0.03,{rev:0.9}); }
  else if(k==='ray'){ osc('sawtooth',220,t,0.3,0.06,{to:880,lp:2400}); osc('sine',110,t,0.3,0.08,{}); }
  else if(k==='komet'){ nz(t,0.6,0.12,{f:400,fTo:2400,q:0.7,rev:1}); osc('sine',900,t,0.5,0.04,{to:200,rev:1}); }
  else if(k==='boom'){ nz(t,0.3,0.4,{f:500,fTo:120,type:'lowpass',rev:0.6}); osc('sine',80,t,0.25,0.4,{to:40}); }
  else if(k==='land'){ osc('sine',1200,t,0.3,0.06,{to:300,rev:1.2}); nz(t,0.12,0.15,{f:900,q:1}); } }catch(e){} }
// Anzeige: Kometensterne unter den Herzen
(function(){ const h=$('hearts'); if(!h) return; const c=document.createElement('canvas'); c.id='festars'; c.width=110; c.height=10; c.style.cssText='display:block;margin-top:2px;image-rendering:pixelated'; h.parentNode.insertBefore(c,h.nextSibling); })();
function drawFE8(){ const c=$('festars'); const P=G.player; if(!c||!P) return; feInit8(P); const mx=feMax8(); const n=Math.ceil(mx/20); const sig=n+'|'+Math.round(P.fe)+'|'+(P.sick>0?1:0); if(c._sig===sig) return; c._sig=sig;
  const W=n*11; if(c.width!==W){ c.width=W; c.style.width=(W*2.2)+'px'; } const g=c.getContext('2d'); g.clearRect(0,0,c.width,c.height);
  const S=['....X....','...XcX...','XXXcccXXX','.XcwcccX.','..XcccX..','.XccXccX.','.XX...XX.','.........'];
  for(let i=0;i<n;i++){ const f=Math.max(0,Math.min(1,(P.fe-i*20)/20)); const fx=Math.round(f*9); for(let y=0;y<8;y++)for(let x=0;x<9;x++){ const ch=S[y][x]; if(ch==='.') continue; g.fillStyle=ch==='X'?'#062a36':(x<fx?(ch==='w'?'#e0ffff':P.sick>0?'#8fdc9a':'#38d8f0'):'#1c3a44'); g.fillRect(i*11+x+1,y+1,1,1); } }
  c.title=`Funkenenergie ${Math.round(P.fe)}/${mx}`; }

// ======================= 6) Zubehör: 3 Slots, Set-Boni, Buff-Leiste =======================
EQ_SLOTS.push(['acc2','Zubehör 2'],['acc3','Zubehör 3']);
const ACC8=['acc','acc2','acc3'];
const _ensureEquip8=ensureEquip; ensureEquip=function(P){ _ensureEquip8(P); if(P.equip&&P.equip.acc2===undefined){ P.equip.acc2=null; P.equip.acc3=null; } };
// neue Teile
I('bastelhaube',{n:'Bastelhaube',type:'armor',st:1,slot:'head',ic:'helmet',col:'#c9a227',def:1,warm:6,fe:20,d:'Mütze mit Kupferdraht-Antenne. +20 Funkenenergie. Teil des Funken-Sets.'});
I('funkenkittel',{n:'Funkenkittel',type:'armor',st:1,slot:'body',ic:'jacket',col:'#6a4fb0',def:2,warm:10,fe:20,d:'Laborkittel mit Brandflecken. +20 Funkenenergie. Teil des Funken-Sets.'});
I('kabelhose',{n:'Kabelhose',type:'armor',st:1,slot:'legs',ic:'pants',col:'#3a3a60',def:1,warm:6,mdmg:0.04,d:'Hosenträger aus Kabelbund. +4% Magieschaden. Teil des Funken-Sets.'});
I('schutzoverall',{n:'Strahlenschutz-Overall',type:'armor',st:1,slot:'body',ic:'jacket',col:'#e8d23a',def:4,warm:12,d:'Gelb, raschelt, schützt. Teil des Strahlenschutz-Sets (mit Gasmaske + Gummistiefeln).'});
I('gummistiefel',{n:'Gummistiefel',type:'armor',st:1,slot:'feet',ic:'boots',col:'#2f6a35',def:2,warm:4,d:'Aus Altreifen geklebt. Teil des Strahlenschutz-Sets.'});
I('kupferspule',{n:'Kupferspulen-Armband',type:'armor',st:1,slot:'acc',ic:'paw',col:'#d98a3a',def:0,warm:0,fe:20,d:'Zubehör: +20 maximale Funkenenergie.'});
I('funkenring',{n:'Funkenring',type:'armor',st:1,slot:'acc',ic:'paw',col:'#4ef',def:0,warm:0,regen:0.25,d:'Zubehör: Funkenenergie lädt 25% schneller.'});
I('aluhut',{n:'Aluhut',type:'armor',st:1,slot:'acc',ic:'helmet',col:'#cfd8dc',def:1,warm:0,cost:0.08,tvRes:true,d:'Zubehör: −8% Funkenenergie-Kosten. Halbiert den Schaden von TV-Strahlen. Die wissen nicht, was du denkst.'});
I('sternenumhang',{n:'Sternenumhang',type:'armor',st:1,slot:'acc',ic:'jacket',col:'#2a3a8a',def:1,warm:4,perlen:true,d:'Zubehör: Wenn du getroffen wirst, fallen Funkenperlen herab.'});
RECIPES.push(
 {o:'bastelhaube',i:{stoff:4,kabel:2},at:'werkbank'},
 {o:'funkenkittel',i:{stoff:8,kabel:3,elektronik:1},at:'werkbank'},
 {o:'kabelhose',i:{stoff:5,kabel:4},at:'werkbank'},
 {o:'schutzoverall',i:{stoff:8,kleber:2,kabel:1},at:'chemie'},
 {o:'gummistiefel',i:{reifen:1,kleber:1},at:'chemie'},
 {o:'kupferspule',i:{kabel:6,elektronik:2},at:'werkbank'},
 {o:'aluhut',i:{schrott:4,kleber:1},at:'werkbank'},
 {o:'funkenring',i:{kometenstaub:6,eisen:2},at:'labor'},
 {o:'sternenumhang',i:{stoff:6,kometenstaub:10},at:'labor'});
const SETS8=[
 {id:'funken',n:'Funken-Set',parts:{head:'bastelhaube',body:'funkenkittel',legs:'kabelhose'},d:'−10% Funkenenergie-Kosten, +10% Magieschaden.',col:'#b388ff',ic:'✦'},
 {id:'strahlen',n:'Strahlenschutz-Set',parts:{head:'gasmaske',body:'schutzoverall',feet:'gummistiefel'},d:'−30% Schaden von leuchtenden/verstrahlten Gegnern, Strahlungs-Zauber +25%.',col:'#e8d23a',ic:'☢'}];
function setsOn8(){ const P=G.player; if(!P) return []; ensureEquip(P); return SETS8.filter(s=>Object.keys(s.parts).every(k=>P.equip[k]===s.parts[k])); }
function magStats8(){ const P=G.player; const o={fe:0,cost:0,regen:0,mdmg:0,tvRes:false,perlen:false,radRes:false,radBoost:false}; if(!P||!P.equip) return o;
  for(const [k] of EQ_SLOTS){ const d=ITEMS[P.equip[k]]; if(!d) continue; o.fe+=d.fe||0; o.cost+=d.cost||0; o.regen+=d.regen||0; o.mdmg+=d.mdmg||0; if(d.tvRes) o.tvRes=true; if(d.perlen) o.perlen=true; }
  for(const s of setsOn8()){ if(s.id==='funken'){ o.cost+=0.1; o.mdmg+=0.1; } if(s.id==='strahlen'){ o.radRes=true; o.radBoost=true; } } return o; }
// Zubehör in freien Slot legen, doppelte verhindern
const _equipItem8=equipItem; equipItem=function(i,want){ const P=G.player; const s=P.inv[i]; if(!s) return; const d=ITEMS[s.id]; if(!d||d.type!=='armor'||(d.slot!=='acc'&&d.slot!=='back')) return _equipItem8(i);
  ensureEquip(P); if(ACC8.some(k=>P.equip[k]===s.id)&&!(want&&P.equip[want]===s.id)){ msg('Das trägst du schon.','#ff8a65'); return; }
  const k=want||ACC8.find(k=>!P.equip[k])||'acc'; const old=P.equip[k]; P.equip[k]=s.id; s.n--; if(s.n<=0) P.inv[i]=null; if(old){ if(!P.inv[i]) P.inv[i]={id:old,n:1}; else { const left=addItem(old,1,true,true); if(left>0) spawnDrop(old,1,P.x+P.w/2,P.y); } } sfx('craft'); };
document.addEventListener('click',ev=>{ const t=ev.target.closest&&ev.target.closest('[data-eq]'); if(!t||!UI.pick) return; const k=t.dataset.eq; if(!ACC8.includes(k)) return; const P=G.player; const s=P.inv[UI.pick.i]; const d=s&&ITEMS[s.id]; if(!d||d.type!=='armor'||(d.slot!=='acc'&&d.slot!=='back')) return;
  ev.stopPropagation(); ev.preventDefault(); equipItem(UI.pick.i,k); UI.pick=null; UI.renderInv(); UI.refreshHot(); },true);
// Beschreibung um Magie-Werte ergänzen
const _itemDesc8=itemDesc; itemDesc=function(d){ let s=_itemDesc8(d); if(!d) return s; const add=[]; if(d.magic) add.push(`🔮 Magieschaden ${d.dmg} · Kosten ${feCost8(d.magic)} FE`); if(d.fe) add.push(`+${d.fe} max. Funkenenergie`); const st=SETS8.find(x=>Object.values(x.parts).includes(d.id)); if(st) add.push(`Set „${st.n}“: ${st.d}`); return add.length?s+'<br>'+add.join('<br>'):s; };
// Buff-Leiste (antippen = Erklärung)
(function(){ const hw=$('hotwrap'); if(!hw) return; const b=document.createElement('div'); b.id='buffs8'; b.style.cssText='position:absolute;left:4px;top:100%;margin-top:42px;display:flex;gap:3px;pointer-events:auto;z-index:5'; hw.appendChild(b);
  b.addEventListener('click',ev=>{ const t=ev.target.closest('[data-buff]'); if(!t) return; const x=buffs8().find(o=>o.k===t.dataset.buff); if(x) msg(`${x.n}: ${x.d}`,x.col); ev.stopPropagation(); }); })();
function buffs8(){ const P=G.player; const L=[]; if(!P) return L;
  for(const s of setsOn8()) L.push({k:'set_'+s.id,ic:s.ic,n:s.n,d:s.d,col:s.col});
  if(P.sick>0) L.push({k:'sick',ic:'☢',n:'Strahlenkater',d:`Magieschaden −${Math.round(25*Math.min(1,P.sick/5))}% (${Math.ceil(P.sick)} s).`,col:'#8fdc9a'});
  if(G.bloodmoon) L.push({k:'bm',ic:'🩸',n:'Blutmond',d:'Die Horde ist unterwegs. Mehr und stärkere Zombies.',col:'#ff5252'});
  if(G.flags&&G.flags['kst'+G.day]&&(hour()>=20.5||hour()<4.5)) L.push({k:'kst',ic:'☄',n:'Kometenschauer',d:'Kometenstaub fällt vom Himmel. Einsammeln, bevor er im Morgengrauen verglüht!',col:'#80deea'});
  if(V08.bossNight) L.push({k:'bn',ic:'🌑',n:'Endlose Nacht',d:'Solange der Boss lebt, wird es nicht hell.',col:'#b39ddb'});
  const ms=magStats8(); if(ms.tvRes) L.push({k:'alu',ic:'🛸',n:'Aluhut',d:'TV-Strahlen richten nur halben Schaden an.',col:'#cfd8dc'});
  return L; }
function drawBuffs8(){ const b=$('buffs8'); if(!b) return; const L=buffs8(); const sig=L.map(o=>o.k+(o.k==='sick'?Math.ceil(G.player.sick):'')).join(','); if(sig===V08.buffSig) return; V08.buffSig=sig;
  b.innerHTML=L.map(o=>`<div data-buff="${o.k}" title="${o.n}" style="width:22px;height:22px;border:1px solid ${o.col};background:rgba(10,12,16,.7);color:${o.col};font:13px/22px sans-serif;text-align:center;border-radius:3px">${o.ic}</div>`).join(''); }

// ======================= 7) Himmel: grünliche Atomwolken =======================
const _buildClouds8=buildClouds; buildClouds=function(){ LOOK.clouds.length=0; for(let v=0;v<5;v++){ const r=rngSeed(900+v); const w=50+v*12, h=22+v*3; const R=new Ras(w,h);
    for(let k=0;k<5+v;k++){ const cx=8+r()*(w-16), cy=h*0.55+(r()-0.5)*h*0.3; R.ell(cx,cy,6+r()*8,4+r()*5,'#ffffff'); }
    for(let i=0;i<w*h;i++){ if(R.c[i]){ const y=Math.floor(i/w); R.c[i]=y>h*0.62?'#b9d6a4':y>h*0.5?'#d4ebc0':'#eef8e2'; } }
    LOOK.clouds.push(R.toCanvas(true,'#8fb486')); } };
if(LOOK.clouds&&LOOK.clouds.length) buildClouds();
// ferne Atompilze (Silhouette) + grüner Dunst am Horizont
const ATOM8=(function(){ const L=[]; for(let v=0;v<2;v++){ const w=v?70:90, h=v?92:120; const c=mkCanvas(w,h), g=c.getContext('2d'); const r=rngSeed(77+v);
  // Stiel
  for(let y=Math.round(h*0.42);y<h;y++){ const k=(y-h*0.42)/(h*0.58); const hw=Math.round(5+k*k*14+Math.sin(y*0.5)*1.2); g.fillStyle=k>0.85?'#6f8f62':'#9cbb86'; g.fillRect(w/2-hw,y,hw*2,1); g.fillStyle='#c3dcae'; g.fillRect(w/2-hw+1,y,2,1); }
  // Kappe
  for(let i=0;i<70;i++){ const a=r()*Math.PI*2, rr=r(); const x=w/2+Math.cos(a)*rr*w*0.42, y=h*0.24+Math.sin(a)*rr*h*0.16; const s=4+r()*9; g.fillStyle=y<h*0.2?'#e6f3d6':y<h*0.3?'#c8e0b2':'#a9c793'; g.beginPath(); g.arc(x,y,s,0,7); g.fill(); }
  // Ring
  for(let i=0;i<26;i++){ const a=i/26*Math.PI*2; g.fillStyle='rgba(200,224,178,0.85)'; g.beginPath(); g.arc(w/2+Math.cos(a)*w*0.33,h*0.5+Math.sin(a)*3,3.5,0,7); g.fill(); }
  L.push(c); } return L; })();
const _drawBackground8=drawBackground; drawBackground=function(){ _drawBackground8(); if(!G.w) return; try{ const VW=G.VW, VH=G.VH, cam=G.cam; const dl=dayLight();
  // grünlicher Schleier unter den Wolken
  const gr=ctx.createLinearGradient(0,VH*0.25,0,VH*0.75); gr.addColorStop(0,'rgba(120,200,90,0)'); gr.addColorStop(1,`rgba(130,210,100,${0.05+0.08*dl})`); ctx.fillStyle=gr; ctx.fillRect(0,0,VW,VH); } catch(e){} };
// Atompilze direkt hinter den Bergen einzeichnen (vor dem Parallax): eigener Hook auf skyExtras
const _skyExtras8=typeof skyExtras==='function'?skyExtras:null;
if(_skyExtras8){ skyExtras=function(){ _skyExtras8(); try{ const VW=G.VW, VH=G.VH, cam=G.cam, dl=dayLight(); const surf=((typeof surfSm23==='function'?surfSm23():84)*T-cam.y); const by=Math.round(VH*0.6+(surf-VH*0.55)*0.05*1.6);
  for(let i=0;i<2;i++){ const img=ATOM8[i]; const span=2600; const x=((i*1300+300-cam.x*0.03)%span+span)%span-200; if(x>VW+50) continue; ctx.globalAlpha=(0.22+0.3*dl)*(i?0.8:1); ctx.drawImage(img,Math.round(x),by-img.height+20); }
  ctx.globalAlpha=1; } catch(e){ ctx.globalAlpha=1; } }; }

// ======================= 8) Biom-Musik =======================
Object.assign(MUSIC_FILES,{wueste:'music/wueste.mp3',schnee:'music/schnee.mp3',ruinen:'music/ruinen.mp3'});
Object.assign(MUS,{wueste:Object.assign({},MUS.tag),schnee:Object.assign({},MUS.tag),ruinen:Object.assign({},MUS.nacht)});
if(typeof MUS_LVL!=='undefined') Object.assign(MUS_LVL,{wueste:0.55,schnee:0.55,ruinen:0.85});
const _musicMode8=musicMode; musicMode=function(m){ if(m==='tag'&&G.state==='play'&&G.player&&G.w){ const b=biomeAt(Math.floor(G.player.x/T)); if(b==='wueste') m='wueste'; else if(b==='schnee') m='schnee'; else if(b==='stadt'||b==='verbrannt'||b==='oedland') m='ruinen'; } return _musicMode8(m); };

// ======================= 9) Icons =======================
function paintIcons8(){ const P=(id,fn)=>{ let c=GFX.icons[id]; if(!c){ if(!GFX.icons.hand) return false; c=mkCanvas(16,16); GFX.icons[id]=c; } const g=c.getContext('2d'); g.clearRect(0,0,16,16); fn(g); GFX.iconURL[id]=c.toDataURL(); return true; };
  const stab=(g,head,glow)=>{ r8(g,'#5a3a1c',3,9,2,2); r8(g,'#6b4423',4,8,2,2); r8(g,'#6b4423',5,7,2,2); r8(g,'#7a5030',6,6,2,2); r8(g,'#3a2410',2,11,2,2); r8(g,'#3a2410',1,12,2,2); r8(g,glow,8,2,6,6); r8(g,head,9,3,4,4); r8(g,'#fff',10,3,1,1); };
  const ok=P('funkenstab',g=>{ stab(g,'#ffe066','#7a5a00'); r8(g,'#fff',13,1,1,1); r8(g,'#fff',14,5,1,1); });
  P('sporenzepter',g=>{ stab(g,'#5ab0ff','#1a3a80'); r8(g,'#bde',8,1,1,1); r8(g,'#bde',14,8,1,1); });
  P('frostspule',g=>{ r8(g,'#555',3,10,2,2); r8(g,'#777',5,8,2,2); r8(g,'#b87333',6,5,5,5); r8(g,'#d98a3a',6,5,5,1); r8(g,'#d98a3a',6,7,5,1); r8(g,'#bfefff',10,1,4,4); r8(g,'#fff',11,2,1,1); r8(g,'#3a2410',1,12,3,3); });
  P('strahlrohr',g=>{ r8(g,'#4a5258',2,7,10,4); r8(g,'#6c767c',2,7,10,1); r8(g,'#9bff5a',12,7,3,4); r8(g,'#eaffd0',13,8,1,2); r8(g,'#2a3035',4,11,3,3); r8(g,'#ffd54f',7,8,2,2); });
  P('kometenrute',g=>{ stab(g,'#7ff','#0a5a6a'); r8(g,'#7ff',13,1,2,1); r8(g,'#7ff',14,0,1,1); r8(g,'#bff',7,1,1,1); });
  P('kometenstaub',g=>{ r8(g,'#0a4a5a',4,6,8,7); r8(g,'#3cf',5,6,6,5); r8(g,'#bff',6,7,2,2); r8(g,'#7ff',11,3,1,1); r8(g,'#7ff',3,4,1,1); });
  P('funkenperle',g=>{ r8(g,'#063a46',5,5,6,6); r8(g,'#4ef',6,5,4,5); r8(g,'#eff',7,6,1,1); });
  P('kometenkern',g=>{ r8(g,'#0a3a4a',4,3,8,10); r8(g,'#1fa0c0',5,4,6,8); r8(g,'#7ff',6,5,4,4); r8(g,'#fff',7,6,1,1); });
  P('leuchtbrause',g=>{ r8(g,'#225',6,1,4,2); r8(g,'#1a3a2a',5,3,6,11); r8(g,'#6f9',6,6,4,7); r8(g,'#dfd',7,7,1,3); r8(g,'#ff5',6,4,4,1); });
  P('labor',g=>{ r8(g,'#1b2a1b',1,6,14,9); r8(g,'#4a5a48',2,6,12,3); r8(g,'#9be37a',3,2,3,4); r8(g,'#cfe',10,2,2,4); r8(g,'#ffd54f',7,10,2,2); });
  P('generator2',g=>{ r8(g,'#14202c',1,5,14,10); r8(g,'#3f6e9e',2,5,12,8); r8(g,'#6aa0d0',2,5,12,2); r8(g,'#ffd54f',11,8,2,2); r8(g,'#4cf',11,11,2,1); r8(g,'#555',12,2,2,3); });
  P('hochspannungsspule',g=>{ r8(g,'#333',3,12,10,2); r8(g,'#b87333',5,3,6,9); for(let y=3;y<12;y+=2) r8(g,'#e09040',5,y,6,1); r8(g,'#4af',7,1,2,2); r8(g,'#fff',6,0,1,1); r8(g,'#fff',10,1,1,1); });
  P('bildroehre',g=>{ r8(g,'#111',1,3,14,12); r8(g,'#3c4a52',2,4,9,9); r8(g,'#56666e',2,4,9,2); r8(g,'#e07b20',12,5,2,2); r8(g,'#888',12,9,2,1); r8(g,'#555',4,0,1,3); r8(g,'#555',10,0,1,3); });
  P('bastelhaube',g=>{ r8(g,'#7a5a10',3,7,10,6); r8(g,'#c9a227',4,6,8,5); r8(g,'#e8c860',4,6,8,1); r8(g,'#d98a3a',8,1,1,5); r8(g,'#4ef',7,0,3,2); });
  P('funkenkittel',g=>{ r8(g,'#2a1e50',3,3,10,11); r8(g,'#6a4fb0',4,3,8,10); r8(g,'#ddd',7,3,2,6); r8(g,'#ffe066',5,8,1,1); r8(g,'#ffe066',10,6,1,1); });
  P('kabelhose',g=>{ r8(g,'#1a1a30',4,2,8,12); r8(g,'#3a3a60',5,2,6,11); r8(g,'#1a1a30',7,7,2,7); r8(g,'#d98a3a',5,1,1,5); r8(g,'#4a4',10,1,1,5); });
  P('schutzoverall',g=>{ r8(g,'#6a5a10',3,2,10,12); r8(g,'#e8d23a',4,2,8,11); r8(g,'#fff59d',4,2,8,1); r8(g,'#222',7,6,2,2); r8(g,'#e8d23a',7,6,1,1); });
  P('gummistiefel',g=>{ r8(g,'#14361a',2,4,5,10); r8(g,'#2f6a35',3,4,3,8); r8(g,'#14361a',9,4,5,10); r8(g,'#2f6a35',10,4,3,8); r8(g,'#111',1,13,7,2); r8(g,'#111',8,13,7,2); });
  P('kupferspule',g=>{ r8(g,'#5a3010',3,5,10,6); r8(g,'#d98a3a',4,5,8,5); for(let x=4;x<12;x+=2) r8(g,'#f0b060',x,5,1,5); r8(g,'#4ef',7,7,2,1); });
  P('funkenring',g=>{ r8(g,'#0a3a4a',4,5,8,8); r8(g,'#000',6,7,4,4); r8(g,'#4ef',4,5,8,1); r8(g,'#4ef',4,12,8,1); r8(g,'#4ef',4,5,1,8); r8(g,'#4ef',11,5,1,8); r8(g,'#fff',7,3,2,2); });
  P('aluhut',g=>{ r8(g,'#7a8a90',2,11,12,2); r8(g,'#cfd8dc',4,6,8,5); r8(g,'#eceff1',6,3,4,3); r8(g,'#fff',7,1,2,2); r8(g,'#9aa',5,8,1,1); r8(g,'#9aa',10,7,1,1); });
  P('sternenumhang',g=>{ r8(g,'#101a40',3,2,10,13); r8(g,'#2a3a8a',4,2,8,12); r8(g,'#ffe066',6,5,1,1); r8(g,'#ffe066',9,8,1,1); r8(g,'#7ff',7,11,1,1); r8(g,'#7ff',10,4,1,1); });
  return ok; }
(function wait(){ if(!paintIcons8()) setTimeout(wait,300); else setTimeout(paintIcons8,2500); })();

// ======================= 10) Hauptschleife & Zeichnen =======================
const _update8=update; update=function(dt){ _update8(dt); if(G.state!=='play'||!G.w||!G.player) return; try{ feTick8(dt); mpTick8(dt); foeFx8(dt); starTick8(dt); tvTick8(dt); }catch(err){ console.error(err); } };
const _renderAfter8=renderAfter5; renderAfter5=function(){ _renderAfter8(); if(G.state!=='play'||!G.player) return; try{ drawFE8(); drawBuffs8(); }catch(e){} };
// Version
$('tver').textContent='Version 0.8 · Funkenzeit';
// Biom-Songs laufen ohne prozedurale Zusatzspur
const _musicStep8=musicStep; musicStep=function(M,s,t,d){ const m=SND.mode; if(m==='wueste'||m==='schnee'||m==='ruinen') return; return _musicStep8(M,s,t,d); };
// Blutmond-Wellenbalken überdeckte die Blutmond-Anzeige rechts → mittig über die Bossleiste
(function(){ const st=document.createElement('style'); st.textContent='#wavebar{right:auto!important;left:50%;transform:translateX(-50%);bottom:64px!important;text-align:center!important;width:220px!important}'; document.head.appendChild(st); })();
Object.assign(PERK_IC,{funkenkunde:'funkenstab',kaltesblut:'frostspule',antennenkopf:'aluhut'});
