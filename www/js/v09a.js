// Lifetime 0.9 – Teil A: HUD-Fix, Charakter-Slots, Komet-Schutz
'use strict';
const V09={};
// ======================= 1) HUD: Blutmond-Anzeige raus, Uhr in die Minikarte =======================
(function(){ const st=document.createElement('style'); st.textContent=`
#bmc{display:none!important}
#mmwrap{position:relative}
#clockbox{position:absolute!important;left:6px;bottom:6px;margin:0!important;z-index:3;pointer-events:none}
#clock{font-size:11px!important;padding:2px 5px!important;background:rgba(10,7,6,.78)!important}
#clock.bm9{color:#ff5a4a!important;border-color:#8a1a14!important;text-shadow:0 0 4px rgba(255,40,30,.6)}
@media (max-height:400px){ #mm{width:128px!important;height:77px!important} #bars{width:130px!important} }
`; document.head.appendChild(st);
  const cb=$('clockbox'), mw=$('mmwrap'); if(cb&&mw) mw.appendChild(cb); })();
const _renderAfter9a=renderAfter5; renderAfter5=function(){ _renderAfter9a(); if(G.state!=='play') return; const c=$('clock'); if(!c) return; const bm=G.bloodmoon||G.day%7===0; if(c._bm!==bm){ c._bm=bm; c.classList.toggle('bm9',bm); c.title=bm?'Blutmond-Tag':''; } };

// ======================= 2) Charaktere getrennt von der Welt (mehrere Slots) =======================
const CHAR_KEY='lifetime_chars_v1';
const CHAR_SKIP=new Set(['x','y','vx','vy','w','h','onGround','canStep','spawn','fallY','dead','swing','attackT','cd','inv_t','hurtT','walk','climb','wet','glide','jumps','sit9','feDelay','feAcc']);
function charStore9(){ try{ const s=JSON.parse(localStorage.getItem(CHAR_KEY)||'null'); if(s&&Array.isArray(s.slots)) return s; }catch(e){} return {slots:[],world:null,sel:null}; }
function charSave9(s){ try{ localStorage.setItem(CHAR_KEY,JSON.stringify(s)); return true; }catch(e){ console.error(e); return false; } }
function charPack9(P){ const o={}; for(const k in P){ if(CHAR_SKIP.has(k)) continue; const v=P[k]; if(typeof v==='function') continue; o[k]=v; } return JSON.parse(JSON.stringify(o)); }
function charApply9(P,data){ for(const k in data){ if(CHAR_SKIP.has(k)) continue; P[k]=JSON.parse(JSON.stringify(data[k])); } if(!(P.hp>0)) P.hp=Math.round(maxHp()*0.6); P.dead=false; ensureSkills(P); if(typeof ensureEquip==='function') ensureEquip(P); }
// Umzug alter Spielstände: der aktuelle Held wird Slot 1
(function migrate9(){ const s=charStore9(); if(s.slots.length) return; let d=null; try{ d=JSON.parse(localStorage.getItem(SAVE_KEY)||'null'); }catch(e){} if(!d||!d.player) return;
  const id='c'+Date.now().toString(36); s.slots.push({id,name:'Überlebender',hair:0,created:Date.now(),played:Date.now(),data:charPack9(d.player),lvl:d.player.lvl||1,day:d.day||1}); s.world=id; s.sel=id; charSave9(s); })();
V09.charId=charStore9().world;
const _saveGame9=saveGame; saveGame=function(quiet){ const r=_saveGame9(quiet); if(r&&G.player&&V09.charId){ const s=charStore9(); const c=s.slots.find(o=>o.id===V09.charId); if(c){ c.data=charPack9(G.player); c.lvl=G.player.lvl; c.day=G.day; c.played=Date.now(); s.world=c.id; charSave9(s); } } return r; };
const _loadGame9=loadGame; loadGame=function(){ const s=charStore9(); V09.charId=s.world; const r=_loadGame9.apply(this,arguments); if(r&&G.player){ const c=s.slots.find(o=>o.id===s.world); if(c&&c.data){ charApply9(G.player,c.data); G.player.name9=c.name; G.player.hair9=c.hair||0; setTimeout(()=>msg(`Willkommen zurück, ${c.name}!`,'#ffcc80'),900); } } return r; };
const _newGame9=newGame; newGame=function(){ _newGame9(); const s=charStore9(); const c=s.slots.find(o=>o.id===V09.charId); const P=G.player; if(!c) return;
  if(c.data&&c.data.inv){ charApply9(P,c.data); P.spawn={x:G.w.spawn.x,y:G.w.spawn.y}; msg(`${c.name} erwacht in einer neuen Welt – mit allem, was er/sie bei sich trug.`,'#ffcc80'); }
  P.name9=c.name; P.hair9=c.hair||0; s.world=c.id; charSave9(s); setTimeout(()=>saveGame(true),1500); };
// Auswahl-Dialog
(function(){ const st=document.createElement('style'); st.textContent=`
#charmodal{position:fixed;inset:0;z-index:61;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center}
#charmodal.hide{display:none}
#charmodal .box{background:linear-gradient(180deg,#2a1a14,#140c0a);border:1px solid rgba(255,140,60,.45);padding:12px 16px;min-width:300px;max-width:92vw;max-height:88vh;overflow:auto;color:#e8d8c0;font-family:inherit}
#charmodal h2{margin:0 0 8px;font-family:Impact,"Arial Black",sans-serif;letter-spacing:3px;color:#ffd8a8;text-align:center;font-size:20px}
#charmodal .slots{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
#charmodal .slot{display:block!important;height:auto!important;flex:none!important;width:120px;padding:6px;border:1px solid #5a4030;background:rgba(0,0,0,.35);text-align:center;cursor:pointer;position:relative}
#charmodal .slot.on{border-color:#ffb060;box-shadow:0 0 8px rgba(255,150,60,.5)}
#charmodal .slot img{width:40px;height:52px;image-rendering:pixelated;display:block;margin:0 auto}
#charmodal .slot b{display:block;width:auto!important;max-width:none!important;font-size:13px;color:#ffd8a8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#charmodal .slot small{font-size:10px;opacity:.8}
#charmodal .slot .del{position:absolute;top:2px;right:4px;font-size:11px;color:#ff8a80}
#charmodal .row{display:flex;gap:10px;justify-content:center;margin-top:10px;flex-wrap:wrap}
#charmodal button{padding:8px 14px;min-width:100px}
#charmodal input{font-size:15px;padding:6px;width:180px;background:#1a100c;color:#ffe;border:1px solid #6a4a30}
#charmodal .hair{display:flex;gap:6px;justify-content:center;margin:8px 0}
#charmodal .hair i{width:22px;height:22px;border:2px solid #333;display:inline-block;cursor:pointer}
#charmodal .hair i.on{border-color:#ffb060}
`; document.head.appendChild(st);
  const m=document.createElement('div'); m.id='charmodal'; m.className='hide'; m.innerHTML='<div class="box"></div>'; document.body.appendChild(m); })();
const HAIR9=[['Braun',null],['Schwarz','#2a2220'],['Blond','#d8b060'],['Rot','#b04a20'],['Grau','#9a9a9a']];
function charPreview9(c){ return (typeof heroPreview9==='function')?heroPreview9(c?c.hair:0):''; }
function openChars9(){ const s=charStore9(); const box=$('charmodal').firstElementChild; let pick=s.sel&&s.slots.some(o=>o.id===s.sel)?s.sel:(s.slots[0]&&s.slots[0].id);
  const render=()=>{ box.innerHTML=`<h2>CHARAKTER WÄHLEN</h2><div class="slots">${s.slots.map(c=>`<div class="slot ${c.id===pick?'on':''}" data-c="${c.id}"><span class="del" data-del="${c.id}">✕</span><img src="${charPreview9(c)}"><b>${c.name.replace(/</g,'')}</b><small>Stufe ${c.lvl||1} · ${(c.data&&c.data.maxhp)||100} LP</small></div>`).join('')}${s.slots.length<6?'<div class="slot" data-new="1"><b style="font-size:30px;line-height:52px">＋</b><b>Neuer Charakter</b><small>frisch abgestürzt</small></div>':''}</div>
    <p style="font-size:12px;text-align:center;margin:8px 0 0;opacity:.85">Dein Charakter (Inventar, Ausrüstung, Leben, Funkenenergie, Skills) wird getrennt von der Welt gespeichert und kommt in jede neue Welt mit.</p>
    <div class="row"><button id="ch-back">Zurück</button><button id="ch-go" ${pick?'':'disabled'}>Neue Welt starten</button></div>`; };
  render(); $('charmodal').classList.remove('hide');
  box.onclick=ev=>{ const d=ev.target.closest('[data-del]'); if(d){ ev.stopPropagation(); const c=s.slots.find(o=>o.id===d.dataset.del); if(c&&confirm(`Charakter „${c.name}“ wirklich löschen? Das kann nicht rückgängig gemacht werden.`)){ s.slots=s.slots.filter(o=>o!==c); if(s.world===c.id) s.world=null; if(pick===c.id) pick=s.slots[0]&&s.slots[0].id; charSave9(s); render(); } return; }
    const n=ev.target.closest('[data-new]'); if(n){ newChar9(s,id=>{ pick=id; render(); }); return; }
    const c=ev.target.closest('[data-c]'); if(c){ pick=c.dataset.c; sfx('click'); render(); return; }
    if(ev.target.id==='ch-back'){ $('charmodal').classList.add('hide'); sfx('click'); }
    if(ev.target.id==='ch-go'&&pick){ s.sel=pick; charSave9(s); V09.charId=pick; $('charmodal').classList.add('hide'); sfx('click'); if(hasSave()){ $('ngmodal').classList.remove('hide'); } else beginNew5(); } }; }
function newChar9(s,done){ const box=$('charmodal').firstElementChild; let hair=0;
  const render=()=>{ box.innerHTML=`<h2>NEUER CHARAKTER</h2><div style="text-align:center"><img id="nc-prev" src="${charPreview9({hair})}" style="width:56px;height:72px;image-rendering:pixelated"><br><input id="nc-name" maxlength="16" placeholder="Name" value="${(box._nm||'')}"><div class="hair">${HAIR9.map((h,i)=>`<i data-h="${i}" class="${i===hair?'on':''}" title="${h[0]}" style="background:${h[1]||'#6a4424'}"></i>`).join('')}</div></div><div class="row"><button id="nc-back">Abbrechen</button><button id="nc-ok">Erstellen</button></div>`; };
  render(); box.onclick=ev=>{ const h=ev.target.closest('[data-h]'); if(h){ box._nm=$('nc-name').value; hair=+h.dataset.h; render(); return; }
    if(ev.target.id==='nc-back'){ box._nm=''; openChars9(); return; }
    if(ev.target.id==='nc-ok'){ const nm=($('nc-name').value||'').trim()||'Überlebender'; box._nm=''; const id='c'+Date.now().toString(36); s.slots.push({id,name:nm.slice(0,16),hair,created:Date.now(),played:Date.now(),data:null,lvl:1}); s.sel=id; charSave9(s); sfx('craft'); openChars9(); } }; }
$('t-new').onclick=()=>{ audioInit(); sfx('click'); openChars9(); };
$('ng-yes').onclick=()=>{ sfx('click'); beginNew5(); };
// Tests/Entwicklung: sofort mit neuem Charakter in neue Welt
function quickStart9(){ const s=charStore9(); if(!s.slots.length){ s.slots.push({id:'ctest',name:'Testheld',hair:0,data:null,lvl:1}); charSave9(s); } V09.charId=s.slots[0].id; try{ localStorage.setItem(INTRO_KEY,'1'); }catch(e){} beginNew5(); }

// ======================= 3) Komet: zerstört nur Erde, Holz, Laub/Pflanzen + Schutzschirm =======================
const SOFT9=new Set([1,2,4,6,7,8,18,27,31,32,35,46,47,49,50,51,53,54,55,56]);
function cometSoft9(t){ if(!t||t===88||(t>=89&&!SOFT9.has(t))) return false; const d=TILES[t]; if(!d||d.station||d.chest||d.loot||d.door||d.bed||d.furn) return SOFT9.has(t)&&!(d&&(d.station||d.chest)); return SOFT9.has(t)||(t>=57&&d.tool==='hand'&&!d.s&&(d.h||1)<=0.6&&!d.light); }
function shieldAt9(x,y){ return typeof shieldCover9==='function'?shieldCover9(x,y):null; }
cometImpact=function(c){ const tx=Math.floor(c.ex/T), ty=Math.floor(c.ey/T); const P=G.player; const R=3.2;
  const sh=shieldAt9(tx,ty);
  if(sh){ // Schirm fängt den Kometen in der Luft ab
    const hx=c.ex, hy=Math.min(c.ey,(sh.y-sh.r)*T);
    for(let i=0;i<70;i++){ const a=Math.random()*Math.PI*2, s=80+Math.random()*260; G.parts.push({x:hx,y:hy,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,life:0.5+Math.random()*0.8,col:['#9fe6ff','#ffffff','#7af','#ffd080'][i%4],sz:1+(i%3===0),light:0.7,grav:200}); }
    sh.flash=1.2; G.cam.shake=Math.max(G.cam.shake,5); sfx('boom'); let fy=ty; while(fy<G.w.H-2&&!TILES[tget(tx,fy+1)].s) fy++; spawnDrop('kometensplitter',1+(Math.random()*2|0),tx*T+4,(fy-1)*T); if(Math.random()<0.4) spawnDrop('sternenherz',1,tx*T+10,(fy-1)*T);
    G.flags=G.flags||{}; G.flags.comet={x:tx,y:fy}; G.cometGlow={x:c.ex,y:fy*T,t:20}; msg('Der Schutzschirm hat den Kometen abgefangen! Splitter regnen herab.','#7ae8ff'); return; }
  for(let a=-4;a<=4;a++)for(let b=-4;b<=3;b++){ const d=Math.hypot(a,b*1.2); const t=tget(tx+a,ty+b); if(!t||t===17||!cometSoft9(t)) continue; if(d<R) tset(tx+a,ty+b,0); else if(d<R+1.2&&TILES[t].s&&Math.random()<0.75) tset(tx+a,ty+b,KOMET_T); }
  for(let a=-1;a<=1;a++){ let y=ty+3; while(y<G.w.H-2&&tget(tx+a,y)===0) y++; if(cometSoft9(tget(tx+a,y))&&TILES[tget(tx+a,y)].s) tset(tx+a,y,KOMET_T); }
  let fy=ty; while(fy<G.w.H-2&&tget(tx,fy+1)===0) fy++;
  spawnDrop('kometensplitter',1+(Math.random()*2|0),tx*T+4,fy*T); if(Math.random()<0.55) spawnDrop('sternenherz',1,tx*T+10,fy*T);
  for(let i=0;i<60;i++){ const a=Math.random()*Math.PI*2, s=60+Math.random()*260; G.parts.push({x:c.ex,y:c.ey,vx:Math.cos(a)*s,vy:Math.sin(a)*s-120,life:0.6+Math.random()*0.9,col:['#ffd080','#ff7a30','#9fe6ff','#ffffff'][i%4],sz:1+(i%3===0),light:0.5,grav:300}); }
  const dd=Math.hypot(P.x-c.ex,P.y-c.ey); G.cam.shake=Math.max(G.cam.shake,dd<40*T?9:4); sfx('boom'); if(dd<5*T) hurtPlayer(25,{x:c.ex});
  for(const e of G.ents) if(!e.dead&&e.kind==='mob'&&Math.hypot(e.x-c.ex,e.y-c.ey)<5*T) hurtMob(e,60,null,250);
  G.flags=G.flags||{}; G.flags.comet={x:tx,y:fy}; G.cometGlow={x:c.ex,y:c.ey,t:30};
  msg(`Komet eingeschlagen – ${dd<60*T?(c.ex<P.x?'links':'rechts')+' von dir':'in der Ferne'}! Stein, Ziegel und Metall halten, Erde und Holz nicht.`,'#7ae8ff'); };
// Bett: kein Schlafen während eines Bosskampfs
const _useBed9=useBed; useBed=function(tx,ty){ if(G.boss&&!G.boss.dead&&isNight()){ G.player.spawn={x:tx,y:ty}; msg('Hier wachst du ab jetzt auf. Schlafen? Nicht während ein Boss tobt!','#ff8a65'); return; } return _useBed9(tx,ty); };
