// Lifetime 2.0 – Teil J: Berta Muhlinger, die Kuhfrau-Hybride (Hof-NPC mit eigenem Tauschhandel und Verhalten)
NPCS.kuhfrau={n:'Berta Muhlinger',role:'Kuhfrau-Hybride · Bäuerin',skill:'handel',skilltxt:'Tauscht Hofwaren gegen Hofwaren – Kronkorken nimmt sie nicht.',col:'#efe6dc',shirt:'#c04848',pants:'#4a6a9a',hp:260,dmg:16,trader:true,buy:false,
  hi:['Muuh– äh, Moin! Pass auf, wo du hintrittst, Liese hat heute schon zweimal.','Ich bin halb Kuh, halb Frau und ganz schlecht gelaunt, wenn einer meine Mädels anfasst.','Kronkorken? Kann man nicht wiederkäuen. Ich tausche nur ehrliche Ware.','Gras schmeckt morgens am besten. Mit Tau drauf. Musst du mal probieren.','Zombies auf meinem Hof? Die kriegen Faust und Stiefel. Meine Oma hat schon Bullen umgeschubst.','Wenn die Glocke läutet, kommen alle heim. Auch du, wenn du schlau bist.'],
  theory:'Weißt du, was ich glaube? Das war Futtermittel. Irgendein Labor hat Zeug ins Kraftfutter gekippt – die einen wurden Zombies, ich wurde … das hier. Hörner inklusive. Ich beschwer mich nicht, die Hörner sind praktisch gegen Schlurfer.',
  trade:[]};
NPCS.kuhfrau.barter=[[['milchflasche10',2],[['weizen10',3]]],[['kuchen10',1],[['weizen10',2],['ei10',2]]],[['weizensamen10',6],[['karotte10',2]]],[['kartoffel10',3],[['apfel10',2]]],
  [['sonnenkraut_samen10',2],[['beeren',5]]],[['lederjacke',1],[['wolle10',6]]],[['kuhglocke20',1],[['weizen10',10],['eisen',1]]],[['heilbrot20',2],[['weizen10',2],['beeren',3]]]].filter(([o,c])=>ITEMS[o[0]]||o[0].endsWith('20'));
I('kuhglocke20',{n:'Kuhglocke',ic:'bell',col:'#d8a840',st:1,bell20:1,d:'Läuten ruft alle Hoftiere im Umkreis von 30 Feldern zu dir. Von Berta.'});
I('heilbrot20',{n:'Bertas Kräuterbrot',type:'food',ic:'bread',col:'#c9a060',st:20,food:{hu:40,hp:25},d:'Nach altem Hof-Rezept. Heilt und macht satt.'});
if(typeof A9MAP!=='undefined'&&A9MAP.kuhfrau){ A9MAP.kuhfrau.atk='attack'; }
if(typeof LOOKS!=='undefined') LOOKS.kuhfrau=LOOKS.kuhfrau||Object.assign({},LOOKS.player||{});
const KUH20={lines:['Muh.','Mmmuuh…','Hat jemand mein Halsband gesehen?','Schönes Gras hier.','Liese! Nicht da rein!','*bimmel*'],angry:['MUUUH! Finger weg von meinen Mädels!','Noch einmal, und ich zeig dir die Hörner!','Das merk ich mir. Ich hab vier Mägen und ein Elefantengedächtnis.']};
function kuhNear20(x,y,r){ return G.ents.find(e=>e.kind==='npc'&&e.t==='kuhfrau'&&!e.dead&&Math.abs(e.x-x)<r*T&&Math.abs(e.y-y)<r*T); }
function spawnKuh20(){ if(!G.w||G.ents.some(e=>e.kind==='npc'&&e.t==='kuhfrau')) return false; let tx=null;
  const cow=G.ents.find(e=>e.kind==='mob'&&e.t==='kuh'&&!e.dead); if(cow) tx=Math.floor(cow.x/T)+3; else if(!(G.w.feat&&G.w.feat.sky20)){ const s=G.w.spawn||{x:G.w.W>>1}; for(let k=0;k<200;k++){ const x=s.x+(k%2?1:-1)*(30+k); const b=biomeAt(x); if((b==='wald'||b==='kiefer')&&tget(x,surfaceY(x))===2){ tx=x; break; } } }
  if(tx==null) return false; const ty=surfaceY(tx)-1; const n=makeNPC('kuhfrau',tx,ty); n.home={x:tx,y:ty}; G.ents.push(n); G.flags.kuh20=1; return true; }
const _newGame20j=newGame; newGame=function(){ const r=_newGame20j.apply(this,arguments); try{ if(!(G.w.feat&&G.w.feat.sky20)) spawnKuh20(); }catch(e){ console.error(e); } return r; };
const _loadGame20j=loadGame; loadGame=function(){ const r=_loadGame20j.apply(this,arguments); try{ if(r&&G.w&&!G.flags.kuh20&&!(G.w.feat&&G.w.feat.sky20)) spawnKuh20(); }catch(e){} return r; };
// Verhalten
const _updateNPC20j=updateNPC; updateNPC=function(n,dt){ if(n.t!=='kuhfrau') return _updateNPC20j(n,dt); const P=G.player;
  if(n.graze20>0){ n.graze20-=dt; n.vx=0; if(Math.random()<dt*6) G.parts.push({x:n.x+n.w/2+n.dir*8,y:n.y+n.h-4,vx:(Math.random()-0.5)*30,vy:-40,life:0.4,col:Math.random()<0.5?'#6a9a3a':'#9ac45a',sz:1}); n.atkT=0; return; }
  _updateNPC20j(n,dt);
  n.k20=(n.k20||4)-dt; if(n.k20<=0){ n.k20=5+Math.random()*7; const d=Math.hypot(P.x-n.x,P.y-n.y)/T; if(n.mode==='home'&&Math.random()<0.35&&!isNight()) n.graze20=2+Math.random()*2; else if(d<12) bubble(n,(n.angry20>0?KUH20.angry:KUH20.lines)[Math.random()*(n.angry20>0?3:6)|0]); }
  if(n.angry20>0) n.angry20-=dt;
  // Hoftiere sammeln sich um sie (abends stärker), Glocke in der Dämmerung
  const h=hour(); const dusk=h>=19&&h<20.5; if(dusk&&n.bellDay20!==G.day){ n.bellDay20=G.day; bubble(n,'*BIMMEL BIMMEL* Alle Mann heim!'); if(Math.abs(P.x-n.x)<30*T) sfx('clang'); }
  for(const e of G.ents){ if(e.dead||e.kind!=='mob'||!MOBS[e.t]||!MOBS[e.t].farm10) continue; const dx=n.x-e.x; if(Math.abs(dx)>30*T||Math.abs(n.y-e.y)>12*T) continue; if(Math.abs(dx)>(dusk?3:9)*T&&Math.random()<dt*0.8){ e.dir=dx>0?1:-1; e.vx=e.dir*(MOBS[e.t].spd||30)*0.8; } } };
// Tiere verletzen macht sie wütend
const _hurtMob20j=hurtMob; hurtMob=function(e,dmg,src,kb){ const r=_hurtMob20j.apply(this,arguments); try{ if(src===G.player&&e&&e.kind==='mob'&&MOBS[e.t]&&MOBS[e.t].farm10){ const k=kuhNear20(e.x,e.y,28); if(k){ k.angry20=180; bubble(k,KUH20.angry[Math.random()*3|0],'#ff8a80'); } } }catch(err){} return r; };
// Kuhglocke
const _useHeld20j=useHeld; useHeld=function(dt,wx,wy,fresh){ const id=heldItem(); const d=ITEMS[id]; if(!d||!d.bell20) return _useHeld20j(dt,wx,wy,fresh); if(!fresh) return; const P=G.player; sfx('clang'); let n=0;
  for(const e of G.ents){ if(e.dead||e.kind!=='mob'||!MOBS[e.t]||!MOBS[e.t].farm10) continue; if(Math.abs(e.x-P.x)<30*T&&Math.abs(e.y-P.y)<14*T){ e.call20=8; e.callX20=P.x; n++; } } msg(n?`*Bimmel* – ${n} Tiere trotten zu dir.`:'*Bimmel* – keine Hoftiere in Hörweite.','#ffe082'); P.attackT=0.3; };
const _updateMob20j=updateMob; updateMob=function(e,dt){ const r=_updateMob20j(e,dt); if(e.call20>0){ e.call20-=dt; const dx=e.callX20-e.x; if(Math.abs(dx)>2*T){ e.dir=dx>0?1:-1; e.vx=e.dir*(MOBS[e.t].spd||30); } } return r; };
// Tauschhandel und Eigenheiten im Gespräch
const _npcAct20j=UI.npcAct; UI.npcAct=function(a){ const n=UI.npc; if(n&&n.t==='kuhfrau'&&a==='trade'){ const meat=['fleisch_roh','fleisch'].some(k=>countItem(k)>0);
    if(n.angry20>0){ UI.npcTrade=false; UI.say='Nach dem, was du mit meinen Mädels gemacht hast? Komm morgen wieder. Vielleicht.'; dlgSet(UI.say); UI.renderNPC(); return; }
    if(meat){ UI.npcTrade=false; UI.say='Du riechst nach … Rind. Wir reden, wenn du DAS losgeworden bist. Ich hab dich im Blick.'; dlgSet(UI.say); UI.renderNPC(); return; } }
  const r=_npcAct20j.apply(this,arguments); if(n&&n.t==='kuhfrau'&&a==='trade'&&UI.npcTrade){ UI.say='Ware gegen Ware, so war das schon immer auf dem Hof. Was hast du dabei?'; dlgSet(UI.say); UI.renderNPC(); } return r; };
const _talk20j=UI.talk; UI.talk=function(n){ const r=_talk20j.apply(this,arguments); try{ if(n&&n.t==='kuhfrau'&&n.gift20!==G.day&&!(n.angry20>0)){ n.gift20=G.day; addItem('milchflasche10',1); msg('Berta schenkt dir eine Flasche frische Milch. „Von Liese. Frag nicht weiter.“','#fff3e0'); } }catch(e){} return r; };
const _renderNPC20j=UI.renderNPC; UI.renderNPC=function(){ _renderNPC20j.apply(this,arguments); const n=UI.npc; if(!n||n.t!=='kuhfrau'||!UI.npcTrade) return; const box=$('pbody'); if(!box) return;
  for(const el of [...box.querySelectorAll('h3, .rec')]) el.remove(); const d=NPCS.kuhfrau; let h=`<h3>Tauschen <small>(Ware gegen Ware)</small></h3>`;
  d.barter.forEach(([[id,n2],cost],i)=>{ if(!ITEMS[id]) return; const ok=cost.every(([k,v])=>countItem(k)>=v); h+=`<div class="rec">${icon(id)}<div class="nm">${n2}× ${ITEMS[id].n}<small>für ${cost.map(([k,v])=>`${v}× ${ITEMS[k]?ITEMS[k].n:k} (${countItem(k)})`).join(' + ')}</small></div><button data-k20="${i}" ${ok?'':'disabled'}>Tauschen</button></div>`; });
  const w=document.createElement('div'); w.innerHTML=h; box.appendChild(w); };
document.addEventListener('click',ev=>{ const t=ev.target.closest('[data-k20]'); if(!t) return; ev.stopPropagation(); const o=NPCS.kuhfrau.barter[+t.dataset.k20]; if(!o) return; const [[id,n],cost]=o;
  if(!cost.every(([k,v])=>countItem(k)>=v)){ sfx('click'); return; } for(const [k,v] of cost) removeItem(k,v); addItem(id,n); sfx('pick'); if(Math.random()<0.4) msg('„Muuh. Guter Tausch.“','#fff3e0'); UI.renderNPC(); },true);
// Skyblock: Berta zieht ein, sobald du ein Dach über dem Kopf hast (ab Tag 2)
const _update20j=update; update=function(dt){ _update20j(dt); try{ if(G.state==='play'&&G.w&&G.w.feat&&G.w.feat.sky20&&!G.flags.kuh20&&G.day>=2){ const P=G.player; const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h/2)/T); if(bget(cx,cy)&&typeof houseAt9==='function'){ const hs=houseAt9(cx,cy); if(hs&&hs.ok){ const n=makeNPC('kuhfrau',hs.x,hs.y); n.home={x:hs.x,y:hs.y}; G.ents.push(n); G.flags.kuh20=1; msg('Berta Muhlinger ist über die Wolken getrampelt und zieht bei dir ein!','#ffd54f'); sfx('level'); } } } }catch(e){} };
(function wait(){ if(!GFX.icons||!GFX.icons.hand){ setTimeout(wait,300); return; } const mk=(k,f)=>{ const [c,g]=cv9(16,16); f((col,x,y,w,h)=>R9(g,col,x,y,w,h)); const o=outline9(c,'#1a1208'); GFX.icons[k]=o; GFX.iconURL[k]=o.toDataURL(); };
  mk('kuhglocke20',R=>{ R('#5a3a1a',6,1,4,2); R('#b88a30',5,3,6,2); R('#d8a840',4,5,8,6); R('#f0d070',5,5,2,5); R('#a07a20',3,11,10,2); R('#4a3a20',7,13,2,2); });
  mk('heilbrot20',R=>{ R('#a8742c',2,6,12,7); R('#d8a050',3,5,10,3); R('#f0c070',4,5,6,1); R('#7a4a1a',2,12,12,1); R('#4a8a3a',6,7,1,2); R('#5aa04a',9,8,1,2); R('#4a8a3a',11,7,1,1); }); })();
// Petes Vorlage: 8 Lauf-Frames, 6 Kampf-Frames (Schläge + Tritt), Atmen im Stand
const _frameFor20j=frameFor; frameFor=function(e,isP){ if(isP||e.t!=='kuhfrau') return _frameFor20j(e,isP);
  if(e.punch20>0) return 'a'+Math.min(5,Math.floor((1-e.punch20/0.6)*6));
  if(e.graze20>0) return 'I0';
  if(Math.abs(e.vx)>6&&!e.sleep) return 'w'+(2*(Math.floor(e.walk)%8));
  return _frameFor20j(e,isP); };
// Berta wehrt sich: Gegner neben ihr bekommen Faust und Stiefel
const _updateNPC20j2=updateNPC; updateNPC=function(n,dt){ _updateNPC20j2(n,dt); if(n.t!=='kuhfrau'||n.dead) return;
  if(n.punch20>0){ n.punch20-=dt; n.vx=0; if(!n.hitDone20&&n.punch20<0.3){ n.hitDone20=1; const t=n.tgt20; if(t&&!t.dead){ hurtMob(t,t.boss?6:16,n,n.dir*140); sfx(n.kick20?'woodthud':'hit'); partBurst&&partBurst(t.x+t.w/2,t.y+t.h/2,'#fff6c0',5); } } return; }
  n.pcd20=(n.pcd20||0)-dt; if(n.pcd20>0) return;
  let best=null,bd=1e9; for(const e of G.ents){ if(e.dead||e.kind!=='mob'||!MOBS[e.t]||MOBS[e.t].farm10||MOBS[e.t].pet||e.pet20) continue; const dx=(e.x+e.w/2)-(n.x+n.w/2), dy=Math.abs((e.y+e.h)-(n.y+n.h)); const d=Math.abs(dx); if(d<bd&&d<(e.w/2+n.w/2+14)&&dy<T*1.6){ bd=d; best=e; } }
  if(best){ n.dir=(best.x+best.w/2)>(n.x+n.w/2)?1:-1; n.punch20=0.6; n.hitDone20=0; n.tgt20=best; n.kick20=Math.random()<0.35; n.pcd20=0.75; if(Math.random()<0.3) bubble(n,['Finger weg von meinem Hof!','Muuuh – HA!','Nimm das!','Raus hier!'][Math.random()*4|0],'#ffd27a'); } };
