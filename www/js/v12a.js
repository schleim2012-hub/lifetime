// Lifetime 1.2 – Teil A: Ghule im Pete-Stil, Fackeln/Lampen wieder abbaubar (Tippen = An/Aus, Halten = Abbauen),
// Licht-Scheu der Untoten nur nahe an Flammen, RPG-Textbox für Story/Tutorial, Musik-Liste (music/playlist.js)
'use strict';
const V12={};
// ---------- 1) Ghule: Petes Stil statt Großkopf-Figuren ----------
(function(){ for(const k in ART12){ A9[k]={}; for(const an in ART12[k]){ A9[k][an]=ART12[k][an].map(u=>{ A9tot++; const im=new Image(); const o={cv:null}; im.onload=()=>{ const c=mkCanvas(im.width,im.height); c.getContext('2d').drawImage(im,0,0); o.cv=c; A9n++; }; im.src=u; return o; }); } } })();
for(const n in ART12) A9MAP[n]={art:n,idle:'idle',walk:'walk',atk:'attack',hit:'hit',die:'death'};

// ---------- 2) Tippen = Umschalten/Öffnen, Halten (≥0,35 s) = Abbauen ----------
const TAPHOLD12=350;
function tapTarget12(tx,ty){ let t=tget(tx,ty), x=tx, y=ty; if(t===88){ const m=findMain9(tx,ty); if(m){ t=m.t; x=m.x; y=m.y; } else return null; } if(!t) return null; const d=TILES[t]; if(!d) return null;
  const inter=LAMP9[t]||LAMPOFF9[t]||d.door||d.chest||d.loot||d.station||d.bed||(FURN9[t]&&(FURN9[t].seat||FURN9[t].clock||FURN9[t].luck))||[77,90,152,177,183].includes(t)||d.light;
  return inter?{t,x,y}:null; }
const _interactAt12=interactAt; interactAt=function(tx,ty,wx,wy){
  if(wx!=null&&!V12.rel){ const e=entAt(wx,wy,6); const tg=e?null:tapTarget12(tx,ty); if(tg&&reachOK(tx,ty,5.5)){ V12.tap={tx,ty,wx,wy,mx:tg.x,my:tg.y,t0:performance.now()}; return false; } }
  return _interactAt12(tx,ty,wx,wy); };
function tapRelease12(){ const tp=V12.tap; if(!tp) return; V12.tap=null; if(performance.now()-tp.t0<TAPHOLD12){ G.mineT=null; V12.rel=true; try{ const r=_interactAt12(tp.tx,tp.ty,tp.wx,tp.wy); if(r&&(LAMP9[tget(tp.mx,tp.my)]||LAMPOFF9[tget(tp.mx,tp.my)])&&!G.flags.hold12){ G.flags.hold12=1; setTimeout(()=>tutBox12('Tipp: Kurz tippen schaltet Lampen an und aus. Zum Abbauen lange drücken – oder mit ⚒ davor stehen.'),400); } }finally{ V12.rel=false; } } }
['pointerup','pointercancel','touchend','touchcancel','mouseup'].forEach(ev=>addEventListener(ev,()=>{ if(V12.tap) setTimeout(tapRelease12,0); },true));
const _mineTick12=mineTick; mineTick=function(tx,ty,dt){ const tp=V12.tap; if(tp&&performance.now()-tp.t0<TAPHOLD12){ let x=tx,y=ty; if(tget(tx,ty)===88){ const m=findMain9(tx,ty); if(m){ x=m.x; y=m.y; } } if((x===tp.mx&&y===tp.my)||(tx===tp.tx&&ty===tp.ty)) return true; } return _mineTick12(tx,ty,dt); };

// ---------- 3) Licht-Scheu: Untote laufen nicht in den kleinen Lichtkreis (nur nahe Stufe 0–2, nicht im Blutmond) ----------
const LSCARE12=4; V12.lc=new Map();
function litTile12(x,y){ const k=x+','+y; const c=V12.lc.get(k); const now=G.clock; if(c&&now-c.t<1) return c.v; const v=lightNear(x,y,LSCARE12); if(V12.lc.size>3000) V12.lc.clear(); V12.lc.set(k,{v,t:now}); return v; }
const _updateMob12=updateMob; updateMob=function(e,dt){ const d=MOBS[e.t]; if(!d||!d.zombie||d.boss||e.bm||G.bloodmoon||e.sleep||d.fly) return _updateMob12(e,dt);
  const ox=e.x; const r=_updateMob12(e,dt); if(e.dead) return r; const otx=Math.floor((ox+e.w/2)/T), ntx=Math.floor((e.x+e.w/2)/T), ty=Math.floor((e.y+e.h-1)/T);
  if(ntx!==otx&&tierAt(ntx,ty)<=2&&litTile12(ntx,ty)&&!litTile12(otx,ty)){ e.x=ox; e.vx=0; e.lightT12=(e.lightT12||0)+dt; if(!e.lmsg12&&Math.abs(e.x-G.player.x)<14*T){ e.lmsg12=1; if(!V12.lmT||G.clock-V12.lmT>60){ V12.lmT=G.clock; msg('Die Untoten scheuen das Licht – sie warten am Rand des Fackelscheins.','#90caf9'); } } }
  return r; };

// ---------- 4) RPG-Textbox ----------
(function(){ const css=document.createElement('style'); css.textContent=`#rpg12{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);width:min(94vw,900px);z-index:70;display:none;font:bold 15px/1.45 "Courier New",monospace;color:#f4ecd8;image-rendering:pixelated;user-select:none;-webkit-user-select:none}
#rpg12 .fr{position:relative;display:flex;gap:12px;align-items:flex-start;min-height:88px;padding:12px 16px 14px;background:linear-gradient(#1b2340,#10152a);border:4px solid #f4ecd8;box-shadow:0 0 0 4px #10101a,inset 0 0 0 3px #2c3a6a,inset 0 0 0 6px #10152a,0 6px 0 4px rgba(0,0,0,.45)}
#rpg12 .por{flex:none;width:68px;height:84px;background:#0b0f1e;border:3px solid #c8b890;box-shadow:inset 0 0 0 2px #10101a;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
#rpg12 .por canvas{width:60px;height:80px;image-rendering:pixelated}
#rpg12 .tx{flex:1;min-height:64px;text-shadow:2px 2px 0 #000;letter-spacing:.3px}
#rpg12 .who{position:absolute;top:-17px;left:18px;padding:1px 10px;background:#10152a;border:3px solid #f4ecd8;box-shadow:0 0 0 3px #10101a;color:#ffd77a;font-size:13px}
#rpg12 .arr{position:absolute;right:14px;bottom:6px;color:#ffd77a;font-size:16px;animation:rpgb12 .7s steps(2) infinite;display:none}
#rpg12 .pg{position:absolute;right:38px;bottom:6px;color:#8a92b8;font-size:11px}
@keyframes rpgb12{0%{transform:translateY(0)}100%{transform:translateY(3px)}}`; document.head.appendChild(css);
 const d=document.createElement('div'); d.id='rpg12'; d.innerHTML='<div class="fr"><div class="who"></div><div class="por"><canvas width="30" height="40"></canvas></div><div class="tx"></div><div class="pg"></div><div class="arr">▼</div></div>'; document.body.appendChild(d);
 d.addEventListener('pointerdown',e=>{ e.stopPropagation(); e.preventDefault(); storyTap12(); },true); d.addEventListener('touchstart',e=>{ e.stopPropagation(); },{passive:true});
 addEventListener('keydown',e=>{ if(V12.box&&(e.key===' '||e.key==='Enter'||e.key==='e'||e.key==='E')){ e.preventDefault(); e.stopPropagation(); storyTap12(); } },true); })();
V12.q=[]; V12.box=null;
function storyBox12(pages,done){ for(const p of pages) V12.q.push(typeof p==='string'?{t:p}:p); if(done) V12.q[V12.q.length-1].done=done; if(!V12.box) storyNext12(); }
function tutBox12(t,who){ storyBox12([{t,who:who||'Tipp',por:'player'}]); }
function storyNext12(){ const el=$('rpg12'); const p=V12.q.shift(); if(!p){ storyClose12(); return; }
  if(!V12.box){ V12.wasPaused=G.paused; V12.box=true; G.paused=true; try{ INPUT.act=false; INPUT.aim=null; INPUT.jump=false; }catch(e){} }
  V12.cur=p; V12.i=0; el.style.display='block'; const w=el.querySelector('.who'); w.textContent=p.who||''; w.style.display=p.who?'block':'none';
  const por=el.querySelector('.por'); por.style.display=p.por?'flex':'none'; if(p.por){ const c=por.querySelector('canvas'); const g=c.getContext('2d'); g.clearRect(0,0,30,40); g.imageSmoothingEnabled=false; try{ const cv=p.por==='player'?((HERO9C.ok&&(heroFrame9('stand',heroLook9(G.player))||{}).cv)||getSprite(playerLook(),'i').cv):getSprite(p.por,'i').cv; const bb=bbox12(cv); const bw=bb.w, bh=Math.round(bb.h*0.55); const sc=Math.min(30/bw,40/bh); g.drawImage(cv,bb.x,bb.y,bw,bh,(30-bw*sc)/2,40-bh*sc,bw*sc,bh*sc); }catch(e){} }
  el.querySelector('.pg').textContent=V12.q.length?('noch '+V12.q.length):'';
  el.querySelector('.arr').style.display='none'; clearInterval(V12.tm); const tx=el.querySelector('.tx'); tx.textContent=''; const full=p.t;
  V12.tm=setInterval(()=>{ V12.i+=1; tx.textContent=full.slice(0,V12.i); if(V12.i%3===0){ try{ sfx('tick12'); }catch(e){} } if(V12.i>=full.length){ clearInterval(V12.tm); V12.tm=null; el.querySelector('.arr').style.display='block'; } },32); }
function bbox12(cv){ const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data; let x0=cv.width,y0=cv.height,x1=0,y1=0; for(let y=0;y<cv.height;y++) for(let x=0;x<cv.width;x++) if(d[(y*cv.width+x)*4+3]>20){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; } return x1<x0?{x:0,y:0,w:cv.width,h:cv.height}:{x:x0,y:y0,w:x1-x0+1,h:y1-y0+1}; }
function storyTap12(){ if(!V12.box) return; const el=$('rpg12'); if(V12.tm){ clearInterval(V12.tm); V12.tm=null; el.querySelector('.tx').textContent=V12.cur.t; el.querySelector('.arr').style.display='block'; return; } const dn=V12.cur&&V12.cur.done; sfx('click'); if(dn) try{ dn(); }catch(e){} storyNext12(); }
function storyClose12(all){ if(all) V12.q=[]; clearInterval(V12.tm); V12.tm=null; const el=$('rpg12'); if(el) el.style.display='none'; if(V12.box){ V12.box=false; G.paused=!!V12.wasPaused; } }
// Tipp-Ton: leises Tastenklicken (fällt still weg, wenn Klang aus)
(function(){ const _sfx=sfx; sfx=function(k){ if(k==='tick12'){ try{ if(!SND.ctx||!SND.sfx) return; const c=SND.ctx, t=c.currentTime; const o=c.createOscillator(), g=c.createGain(); o.type='square'; o.frequency.value=880+Math.random()*120; g.gain.setValueAtTime(0.025,t); g.gain.exponentialRampToValueAtTime(0.0001,t+0.03); o.connect(g); g.connect(SND.sfx); o.start(t); o.stop(t+0.04); }catch(e){} return; } return _sfx.apply(this,arguments); }; })();
// Einführung nach dem Start einer neuen Welt
function introBox12(){ if(document.getElementById('wald9')){ setTimeout(introBox12,400); return; } if(G.state!=='play') { setTimeout(introBox12,400); return; }
  storyBox12([
   {who:'Irgendwo im Wald …',por:'player',t:'Das Flugzeug ist hin. Rauch, Stille, der Geruch von Kerosin. Aber du lebst.'},
   {who:'Erste Schritte',por:'player',t:'Plündere zuerst das Wrack: Stell dich an eine Kiste und tippe ✋ (oder tippe die Kiste direkt an).'},
   {who:'Erste Schritte',por:'player',t:'Dann fälle Bäume mit ⚒ und sammle Steinchen und Gras. Im 🎒 → Herstellen baust du Steinaxt, Spitzhacke und Lagerfeuer.'},
   {who:'Die Nacht',por:'player',t:'Nachts kommen die Untoten – und es werden viele. Fackeln halten sie nur ganz in der Nähe der Flamme fern. Alle 7 Tage steigt der Blutmond.'},
  ]); }
// Tutorial-Hinweise (erste Male) in die Textbox statt als kurze Einblendung
const TUT12=['Holz!','Tipp:','Ein Feuer!','Bett aufgestellt','Ackerboden!','Verliebt!','Ohne Spitzhacke','Hier draußen schreckt Licht'];
const _msg12=msg; msg=function(t,col){ const s=String(t); if(G.state==='play'&&TUT12.some(p=>s.startsWith(p))&&!(G.flags.tut12||{})[s]){ (G.flags.tut12=G.flags.tut12||{})[s]=1; tutBox12(s.replace(/^Tipp:\s*/,'')); return; } const now=performance.now(); V12.mlast=V12.mlast||{}; if(V12.mlast[s]&&now-V12.mlast[s]<2500) return; V12.mlast[s]=now; return _msg12.apply(this,arguments); }; // gleiche Meldung nicht stapeln (viele Gegner)

// ---------- 5) Musik aus music/playlist.js ----------
V12.mi={};
function applyPlaylist12(m){ if(typeof MUSIK_LISTE==='undefined') return; const L=MUSIK_LISTE[m]; if(!Array.isArray(L)||!L.length) return; const i=V12.mi[m]=(V12.mi[m]==null?Math.floor(Math.random()*L.length):(V12.mi[m]+1)%L.length); MUSIC_FILES[m]='music/'+L[i]; }
(function(){ if(typeof MUSIK_LISTE==='undefined') return; for(const m in MUSIK_LISTE) if(m!=='radio') applyPlaylist12(m);
  if(Array.isArray(MUSIK_LISTE.radio)&&MUSIK_LISTE.radio.length){ RADIO10.length=1; for(const r of MUSIK_LISTE.radio) RADIO10.push({n:r.n,f:'music/'+r.f}); } })();
// Biom-/Zonen-Musik nach Spielerposition (mit 2,5 s Verzögerung gegen Hin-und-her an Grenzen)
for(const [k,b] of [['wald','tag'],['glut','hoehle'],['wolken','tag']]) if(!MUS[k]) MUS[k]=Object.assign({},MUS[b]);
// Lautstärke: Suno-Tracks sind auf -18 LUFS normalisiert (wie die alte Musik) -> einheitlicher Pegel, Kampf etwas leiser; Musik-Bus liegt ohnehin unter SFX
if(typeof MUS_LVL!=='undefined') Object.assign(MUS_LVL,{wald:0.4,wueste:0.4,schnee:0.4,hoehle:0.38,glut:0.4,wolken:0.4,kampf:0.3,boss:0.38,blut:0.38});
function zone12(m){ if(G.state!=='play'||!G.player||!G.w||['kampf','boss','blut'].includes(m)) return m; const P=G.player, tx=Math.floor((P.x+P.w/2)/T), ty=Math.floor((P.y+P.h/2)/T);
  if(ty>=G.w.H-46) return 'glut'; if(ty<34&&ty<(G.w.sky[tx]||99)-18) return 'wolken'; if(m!=='tag') return m;
  const b=biomeAt(tx); return b==='wald'||b==='kiefer'?'wald':b==='wueste'||b==='oedland'?'wueste':b==='schnee'?'schnee':b==='stadt'||b==='verbrannt'?'ruinen':'tag'; }
V12.zw=null; V12.zt=0;
const _musicMode12=musicMode; musicMode=function(m){ let z=m; try{ z=zone12(m); }catch(e){}
  if(m===z||!SND.mode||['titel','kampf','boss','blut'].includes(SND.mode)) V12.zw=null; // sofort wechseln
  else if(z!==SND.mode){ const now=performance.now(); if(V12.zw!==z){ V12.zw=z; V12.zt=now; } if(now-V12.zt<2500) z=SND.mode; }
  if(SND.mode!==z&&z) applyPlaylist12(z); return _musicMode12.call(this,z); };
// Synth-Begleitung aus, sobald ein Datei-Track läuft (nur Suno/Datei, keine Mischung)
const _musicStep12=musicStep; musicStep=function(){ const f=MUSIC_FILES[SND.mode]; const tr=f&&SND.tracks[f]; if(tr&&tr.ok&&/suno\//.test(f)) return; return _musicStep12.apply(this,arguments); };
// Mehrere Tracks pro Stimmung: nach einem Durchlauf weich zum nächsten wechseln; Speicher: ausgeblendete Tracks freigeben (entpackte Musik braucht viel RAM)
const _startMusic12=startMusic; startMusic=function(tr,f){ const had=!!tr.src; _startMusic12.apply(this,arguments); if(!had&&tr.src) tr.t0=SND.ctx.currentTime; };
setInterval(()=>{ try{ if(typeof MUSX==='undefined'||!SND.ctx) return; const m=SND.mode, cur=MUSIC_FILES[m]; const L=typeof MUSIK_LISTE!=='undefined'&&MUSIK_LISTE[m];
  const ct=cur&&MUSX.tr[cur]; if(Array.isArray(L)&&L.length>1&&ct&&ct.src&&ct.buf&&ct.t0!=null&&SND.ctx.currentTime-ct.t0>ct.buf.duration-8){ ct.t0=null; SND.mode='~'; V12.zw=null; musicMode(m); }
  const now=MUSIC_FILES[SND.mode]; for(const k in MUSX.tr){ const tr=MUSX.tr[k]; if(k===now||tr.loading||tr.target>0.001) continue; if(tr.g&&tr.g.gain.value>0.002) continue;
    clearTimeout(tr.stopT); try{ tr.src&&tr.src.stop(); }catch(e){} try{ tr.src&&tr.src.disconnect(); tr.g&&tr.g.disconnect(); }catch(e){} delete MUSX.tr[k]; delete SND.tracks[k]; } }catch(e){} },5000);

$('tver').textContent='Version 1.2 · Mehr Untote & neue Musik';
