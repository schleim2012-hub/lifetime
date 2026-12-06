// Lifetime 2.0 – Teil A: Kreaturen im Pete-Stil, neue Figur im Inventar/Crafting, Controller ohne Verzögerung + Smart-Cursor
'use strict';
// ---------- 1) Pete-Stil-Kreaturen (ersetzen die alten KI-Sprites) ----------
(function(){ if(typeof ART20==='undefined') return; for(const k in ART20){ A9[k]={}; for(const an in ART20[k]){ A9[k][an]=ART20[k][an].map(u=>{ A9tot++; const im=new Image(); const o={cv:null}; im.onload=()=>{ const c=mkCanvas(im.width,im.height); c.getContext('2d').drawImage(im,0,0); o.cv=c; A9n++; }; im.src=u; return o; }); } }
  for(const n in ART20) A9MAP[n]={art:n,idle:'idle',walk:'walk',atk:'attack',hit:'hit',die:'death'}; })();

// ---------- 2) Neue Spielfigur auch in Inventar/Herstellen ----------
function heroPrev20(c){ if(!c||typeof heroFrame9!=='function'||!G.player) return; const fr=heroFrame9('stand',heroLook9(G.player)); if(!fr) return; const g=c.getContext('2d'); g.clearRect(0,0,c.width,c.height); g.imageSmoothingEnabled=false;
  const s=Math.min((c.width-2)/fr.cv.width,(c.height-2)/fr.cv.height); const w=fr.cv.width*s, h=fr.cv.height*s; g.drawImage(fr.cv,Math.round((c.width-w)/2),Math.round(c.height-h-1),w,h); }
const _renderPanel20=UI.renderPanel; UI.renderPanel=function(){ const r=_renderPanel20.apply(UI,arguments); try{ heroPrev20($('eqprev')); }catch(e){} return r; };
const _renderInv20=UI.renderInv; UI.renderInv=function(){ const r=_renderInv20.apply(UI,arguments); try{ heroPrev20($('eqprev')); }catch(e){} return r; };
if(!HERO9C.ok){ const iv=setInterval(()=>{ if(HERO9C.ok){ clearInterval(iv); try{ heroPrev20($('eqprev')); }catch(e){} } },300); }

// ---------- 3) Controller: Abfrage im Spieltakt, nativ zuerst, Smart-Cursor ----------
// Nativ (Android) hat Vorrang: die WebView-Gamepad-API bekommt dort keine frischen Daten und war die Ursache für Verzögerung.
readPad13=function(){ const nat=readNative13(); if(nat) return nat; return readApi13(); };
// Kurze Taps aus dem nativen Puffer (p = seit letzter Abfrage gedrückt) zählen als Druck
const _readNative20=readNative13; readNative13=function(){ try{ if(typeof LifetimePad==='undefined'||!LifetimePad.poll) return null; const s=LifetimePad.poll(); const d=typeof s==='string'?JSON.parse(s):s; if(!d||!d.on) return null;
    const a=d.a||[]; let b=(d.b||0)|(d.p||0); if(d.p) PAD13.tap20=(PAD13.tap20||0)|d.p;
    if((a[9]||0)<-0.5) b|=1<<12; if((a[9]||0)>0.5) b|=1<<13; if((a[8]||0)<-0.5) b|=1<<14; if((a[8]||0)>0.5) b|=1<<15;
    const m=mapAxes13(a,!!(b&64),!!(b&128)); return {name:d.name||'Controller',b,live:true,...m,src:'native'}; }catch(e){ return null; } };

// Achsen-Erkennung lernt pro Gerät: Ruhewert -1 = Trigger, beide Richtungen um 0 = Stick. Verhindert, dass Trigger den Cursor verziehen.
const AX20={n:0,st:{}};
function axStat20(i,v){ const s=AX20.st[i]||(AX20.st[i]={min:0,max:0,c0:0,cm:0,n:0}); s.n++; if(v<s.min) s.min=v; if(v>s.max) s.max=v; if(Math.abs(v)<0.06) s.c0++; if(v<-0.94) s.cm++; return s; }
function isTrig20(i){ const s=AX20.st[i]; if(!s||s.n<4) return false; return s.cm>s.n*0.5||(i>=4&&s.min>-0.1&&s.max>0.3); }
function isStick20(i){ const s=AX20.st[i]; return !!s&&s.min<-0.3&&s.max>0.3&&s.cm<s.n*0.3; }
mapAxes13=function(a,l2b,r2b){
  if(!a||!a.length) return {lx:0,ly:0,rx:0,ry:0,l2:l2b?1:0,r2:r2b?1:0};
  const lx=a[0]||0, ly=a[1]||0; let rx=0,ry=0,l2=0,r2=0;
  if(a.length>=8){ const z=a[2]||0, rz=a[3]||0, ax=a[4]||0, ay=a[5]||0, lt=a[6]||0, rt=a[7]||0, br=a[10]||0, gs=a[11]||0;
    [2,3,4,5].forEach(i=>axStat20(i,a[i]||0));
    const dedic=Math.max(lt,rt,br,gs)>0.04; if(dedic) AX20.ded=true;
    const rIsStick=(isStick20(4)||isStick20(5))&&!(isStick20(2)||isStick20(3));
    if(rIsStick){ rx=ax; ry=ay; if(isTrig20(2)) l2=z<0?(z+1)/2:z; if(isTrig20(3)) r2=rz<0?(rz+1)/2:rz; }
    else { rx=isTrig20(2)?0:z; ry=isTrig20(3)?0:rz; if(!AX20.ded){ if(isTrig20(4)||ax>0.1) l2=isTrig20(4)&&AX20.st[4].cm?(ax+1)/2:Math.max(0,ax); if(isTrig20(5)||ay>0.1) r2=isTrig20(5)&&AX20.st[5].cm?(ay+1)/2:Math.max(0,ay); } }
    l2=Math.max(l2,lt,br); r2=Math.max(r2,rt,gs);
  } else { rx=a.length>=4?a[2]:0; ry=a.length>=4?a[3]:0; if(a.length>=6){ l2=trig13(a[4]); r2=trig13(a[5]); } }
  if(l2b) l2=Math.max(l2,1); if(r2b) r2=Math.max(r2,1);
  return {lx,ly,rx,ry,l2:l2>0.08?Math.min(1,l2):0,r2:r2>0.08?Math.min(1,r2):0}; };
// Taktung: tickPad13 läuft jetzt direkt vor update() im selben Frame (kein eigener requestAnimationFrame mehr)
const _loop20=loop; loop=function(t){ try{ tickPad13(t||performance.now()); }catch(e){} return _loop20(t); };

// Stick-Kurve: radiale Totzone + weiche Kurve (kleine Ausschläge = feine Bewegung)
function stick20(x,y,dz,pow){ const m=Math.hypot(x,y); if(m<dz) return {x:0,y:0,m:0}; const k=Math.min(1,(m-dz)/(1-dz)); const c=Math.pow(k,pow||1.7); return {x:x/m*c,y:y/m*c,m:c,ang:Math.atan2(y,x)}; }
function minable20(t){ if(!t) return false; const d=TILES[t]; return d&&!d.liquid&&!d.lava9&&d.tool!=='none'&&t!==5; }
function solid20(t){ const d=TILES[t]; return !!(t&&d&&d.s); }
// Ermittelt die Ziel-Kachel: beim Abbauen den ersten abbaubaren Block in Stickrichtung, beim Bauen die letzte freie Kachel davor.
function smartTarget20(P,st,mode){ const ox=(P.x+P.w/2)/T, oy=(P.y+P.h*0.45)/T; const R=mode==='mine'?4.6:5.2; const dx=Math.cos(st.ang), dy=Math.sin(st.ang);
  const want=Math.max(1.0,0.9+st.m*(R-0.9)); let last=null;
  for(let d=0.5; d<=R; d+=0.25){ const tx=Math.floor(ox+dx*d), ty=Math.floor(oy+dy*d); const t=tget(tx,ty);
    if(mode==='mine'){ if(minable20(t)&&!(tx===Math.floor(ox)&&ty===Math.floor(oy))) return {x:tx,y:ty}; if(d>=want&&st.m<0.98) { /* nichts getroffen bis zur Wunschdistanz: weiter suchen bis Reichweite */ } }
    else { if(solid20(t)) return last||{x:tx,y:ty}; last={x:tx,y:ty}; if(d>=want) return last; } }
  return {x:Math.floor(ox+dx*want), y:Math.floor(oy+dy*want)}; }
const CUR20={tx:null,ty:null,hold:0,auto:true};
playPad13=function(now){
  if(G.state!=='play'||!G.player||G.player.dead) return;
  const P=G.player; const dt=Math.min(0.05,(now-(CUR20.last||now))/1000); CUR20.last=now;
  const L=stick20(PAD13.lx,PAD13.ly,0.2,1.25);
  const touchOn=typeof touches==='object'&&Object.keys(touches).length;
  if(L.m>0||!touchOn){ INPUT.jx=L.x; INPUT.jy=Math.abs(L.y)>0.05?L.y:0; INPUT.kb=false; }
  const tap=PAD13.tap20||0; PAD13.tap20=0;
  if(press13(0)||(tap&1)){ INPUT.jump=true; INPUT.jumpPressed=true; }
  if(release13(0)&&!held13(0)) INPUT.jump=false;
  if(held13(0)) INPUT.jump=true;
  const r2=PAD13.r2>0.35||held13(7), l2=PAD13.l2>0.35||held13(6);
  const d=ITEMS[heldItem()]||ITEMS.hand; const ranged=!!(d.ranged||d.type==='throw');
  const mode=l2&&!r2?'place':'mine';
  const R=stick20(PAD13.rx,PAD13.ry,0.24,1.7);
  const ox=P.x+P.w/2, oy=P.y+P.h*0.45;
  if(R.m>0){ CUR20.hold=0.6; CUR20.auto=false;
    if(ranged){ PAD13.cx=ox+Math.cos(R.ang)*8*T; PAD13.cy=oy+Math.sin(R.ang)*8*T; CUR20.tx=null; }
    else { const tg=smartTarget20(P,R,mode);
      // Hysterese: Ziel springt erst, wenn die neue Kachel stabil ist
      if(CUR20.tx==null||tg.x!==CUR20.tx||tg.y!==CUR20.ty){ if(CUR20.cand&&CUR20.cand.x===tg.x&&CUR20.cand.y===tg.y){ CUR20.candT+=dt; } else { CUR20.cand=tg; CUR20.candT=0; }
        if(CUR20.tx==null||CUR20.candT>0.045){ CUR20.tx=tg.x; CUR20.ty=tg.y; } }
      PAD13.cx=CUR20.tx*T+T/2; PAD13.cy=CUR20.ty*T+T/2; }
    PAD13.aim=true; }
  else { CUR20.hold-=dt; if(CUR20.hold<=0){ CUR20.auto=true; CUR20.tx=null; PAD13.aim=false; }
    if(CUR20.auto){ // Smart-Cursor ohne rechten Stick: Block vor/unter/über der Figur (linker Stick hoch/runter wählt)
      let t=null; if(!ranged){ t=frontTile(mode==='place'); if(mode==='mine'&&t&&!minable20(tget(t.x,t.y))) t=null; }
      if(t){ PAD13.cx=t.x*T+T/2; PAD13.cy=t.y*T+T/2; PAD13.autoT=true; } else { PAD13.cx=ox+P.dir*2*T; PAD13.cy=oy; PAD13.autoT=false; } } }
  // R2 abbauen/angreifen, L2 platzieren/benutzen. Ohne Ziel: automatisches Ziel (nächster Gegner / Block davor)
  const aimPt=(PAD13.aim||PAD13.autoT)?{x:PAD13.cx,y:PAD13.cy}:null;
  if(r2){ if(aimPt){ INPUT.aim=aimPt; INPUT.act=false; } else { INPUT.aim=null; INPUT.act=true; } INPUT.gpAct='mine'; if(!PAD13._r2) INPUT.aimFresh=true, INPUT.actFresh=true; PAD13._r2=true; }
  else if(l2){ INPUT.aim={x:PAD13.cx,y:PAD13.cy}; INPUT.gpAct='place'; if(!PAD13._l2) INPUT.aimFresh=true; PAD13._l2=true; INPUT.act=false; }
  else { if(PAD13._r2||PAD13._l2){ INPUT.aim=null; INPUT.gpAct=null; INPUT.act=false; } PAD13._r2=PAD13._l2=false; }
  // Feindnähe beim Abbauen: wenn ein Gegner direkt am Cursor steht, greift R2 ihn an (useHeld macht das über entAt)
  if(press13(4)||(tap&16)||(held13(4)&&now>(PAD13.rep.l1||0)&&PAD13.rep.l1)){ P.sel=(P.sel-1+HOT_N)%HOT_N; UI.refreshHot(); PAD13.rep.l1=now+(press13(4)?280:120); sfx('click'); }
  if(!held13(4)) PAD13.rep.l1=0;
  if(press13(5)||(tap&32)||(held13(5)&&now>(PAD13.rep.r1||0)&&PAD13.rep.r1)){ P.sel=(P.sel+1)%HOT_N; UI.refreshHot(); PAD13.rep.r1=now+(press13(5)?280:120); sfx('click'); }
  if(!held13(5)) PAD13.rep.r1=0;
  if(press13(3)) UI.open('inv');
  if(press13(2)) UI.open('craft');
  if(press13(9)) UI.open('menu');
  if(press13(17)||press13(8)) UI.open('map');
};
// Cursor-Anzeige: Kachelrahmen + Abbaufortschritt, dezentes Fadenkreuz nur beim Zielen
drawPadCursor13=function(){
  if(!PAD13.on||!PAD13.hide||G.state!=='play'||!G.player||G.paused) return;
  const tx=Math.floor(PAD13.cx/T)*T-G.cam.x, ty=Math.floor(PAD13.cy/T)*T-G.cam.y; const d=ITEMS[heldItem()]||ITEMS.hand; const ranged=!!(d.ranged||d.type==='throw');
  ctx.save(); ctx.imageSmoothingEnabled=false;
  if(ranged){ const x=PAD13.cx-G.cam.x, y=PAD13.cy-G.cam.y; if(PAD13.aim){ ctx.strokeStyle='rgba(255,243,160,.9)'; ctx.beginPath(); ctx.arc(x,y,4,0,7); ctx.moveTo(x-7,y); ctx.lineTo(x-3,y); ctx.moveTo(x+3,y); ctx.lineTo(x+7,y); ctx.stroke(); } ctx.restore(); return; }
  if(!PAD13.aim&&!PAD13.autoT){ ctx.restore(); return; }
  const pulse=0.65+0.35*Math.sin(G.clock*8);
  ctx.strokeStyle=`rgba(255,213,79,${PAD13.aim?0.95:0.55*pulse})`; ctx.lineWidth=1; ctx.strokeRect(tx+0.5,ty+0.5,T-1,T-1);
  ctx.strokeStyle='rgba(0,0,0,.6)'; ctx.strokeRect(tx-0.5,ty-0.5,T+1,T+1);
  if(G.mineT&&G.mineT.x*T-G.cam.x===tx&&G.mineT.y*T-G.cam.y===ty&&G.mineT.p){ ctx.fillStyle='rgba(255,213,79,.85)'; ctx.fillRect(tx,ty+T+1,Math.round(T*Math.min(1,G.mineT.p)),2); }
  ctx.restore(); };
$('tver').textContent='Version 2.0';
