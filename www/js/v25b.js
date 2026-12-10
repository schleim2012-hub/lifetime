// Lifetime 2.5 – Teil B: neuer Kriecher, flüssigere Bewegungen, Treffer-Effekte, Neon-Schleim & Leuchte-Kotze bei Nacht
'use strict';
// ---------- Kriecher: neue, detaillierte Kriech-Animation (art-src/v25/make25k.py) ----------
(function(){ if(typeof ART25==='undefined') return; for(const k in ART25){ A9[k]={}; for(const an in ART25[k]){ A9[k][an]=ART25[k][an].map(u=>{ A9tot++; const im=new Image(); const o={cv:null}; im.onload=()=>{ const c=mkCanvas(im.width,im.height); c.getContext('2d').drawImage(im,0,0); o.cv=c; A9n++; }; im.src=u; return o; }); } }
  A9MAP.kriecher={art:'kriecher',idle:'idle',walk:'walk',atk:'attack',hit:'hit',die:'death'}; try{ SPR.cache.clear(); }catch(e){} })();
const V25B={rings:[]};
function neonOn25(){ return typeof NEON221==='undefined'||NEON221.on; }
function night25(){ try{ return night221(); }catch(e){ return 0; } }
// ---------- Flüssigere Bewegungen: Atmen, Gang-Wippen, Sprung-Strecken, Landen, Rückstoß ----------
function motion25(e,dt){ const m=e._m25||(e._m25={ph:Math.random()*6,land:0,g:true,vy:0,seed:Math.random()*6}); const mv=Math.abs(e.vx||0);
  if(mv>4) m.ph+=dt*(5+Math.min(9,mv*0.09)); if(e.onGround&&!m.g&&m.vy>140) m.land=0.18; m.g=!!e.onGround; m.vy=e.vy||0; if(m.land>0) m.land-=dt; return m; }
function xf25(e,isP){ const m=motion25(e,1/60), c=G.clock||0, d=(!isP&&MOBS[e.t])||{}; const dir=e.dir||1; let rot=0,sx=1,sy=1,ty=0,tx=0; const mv=Math.abs(e.vx||0);
  if(d.fly){ ty=Math.sin(c*3+m.seed)*1.6; rot=Math.sin(c*2.1+m.seed)*0.05; sy=1+Math.sin(c*4+m.seed)*0.04; sx=1-Math.sin(c*4+m.seed)*0.03; return {rot,sx,sy,ty,tx}; }
  if(!e.onGround&&!isP){ const v=e.vy||0; if(v<-40){ sy=1.07; sx=0.95; } else if(v>80){ sy=0.97; sx=1.02; } }
  else if(mv>6){ const s=Math.sin(m.ph); ty=-Math.abs(s)*(d.crawl?0.8:1.4); rot=dir*(0.035+Math.min(0.04,mv*0.0004))+s*0.03; if(d.crawl){ sx=1+Math.abs(s)*0.06; sy=1-Math.abs(s)*0.05; } }
  else { const b=Math.sin(c*2.4+m.seed); sy=1+b*0.022; sx=1-b*0.012; }
  if(m.land>0){ const k=m.land/0.18; sy*=1-0.12*k; sx*=1+0.10*k; }
  if(!isP&&e.hurtT>0&&typeof human23==='function'&&human23(e.t)){ const h=Math.min(1,e.hurtT/0.2); rot+=-dir*0.16*h; tx+=-dir*3*h; sx*=1-0.05*h; sy*=1+0.04*h; }
  return {rot,sx,sy,ty,tx}; }
const _drawEnt25=drawEnt; drawEnt=function(e,ox,oy){ if(!e||e.dead||(e.kind!=='mob'&&e.kind!=='npc')||(MOBS[e.t]&&(MOBS[e.t].seg||MOBS[e.t].boss))) return _drawEnt25.apply(this,arguments);
  let f; try{ f=xf25(e,false); }catch(x){ return _drawEnt25.apply(this,arguments); } const x=e.x+e.w/2+ox, y=e.y+e.h+oy;
  ctx.save(); ctx.translate(x+f.tx,y+f.ty); ctx.rotate(f.rot); ctx.scale(f.sx,f.sy); ctx.translate(-x,-y); try{ return _drawEnt25.apply(this,arguments); } finally{ ctx.restore(); } };
// Spieler: Lauf-Neigung, Sprung-Strecken, Schwung-Spur
const _drawPlayer25=drawPlayer; drawPlayer=function(ox,oy){ const P=G.player; if(!P||P.dead||P.sit9||P.climb) return _drawPlayer25.apply(this,arguments);
  const dir=P.dir||1, mv=Math.abs(P.vx||0); let rot=0,sx=1,sy=1; if(!P.onGround){ const v=P.vy||0; if(v<-60){ sy=1.06; sx=0.95; } else if(v>120){ sy=0.98; sx=1.02; } } else if(mv>20) rot=dir*Math.min(0.07,mv*0.0006);
  if(P.swing){ rot+=dir*0.05; }
  if(!rot&&sx===1&&sy===1) return _drawPlayer25.apply(this,arguments); const x=P.x+P.w/2+ox, y=P.y+P.h+oy;
  ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.scale(sx,sy); ctx.translate(-x,-y); try{ return _drawPlayer25.apply(this,arguments); } finally{ ctx.restore(); } };
const _drawSwing25=drawSwing; drawSwing=function(ox,oy){ const r=_drawSwing25.apply(this,arguments); try{ const P=G.player, s=P&&P.swing; if(!s||P.dead||s.ang==null) return r; s.tr25=s.tr25||[]; s.tr25.push(s.ang); if(s.tr25.length>6) s.tr25.shift();
    const cx=P.x+P.w/2+ox, cy=P.y+16+oy, L=(s.d.reach||2)>2.8?24:19; ctx.save(); ctx.globalCompositeOperation='lighter'; const col=s.id==='giftmopp'?'124,255,90':'255,236,200';
    for(let i=1;i<s.tr25.length;i++){ const a0=s.tr25[i-1], a1=s.tr25[i]; ctx.globalAlpha=0.08+0.07*i; ctx.strokeStyle=`rgba(${col},1)`; ctx.lineWidth=1+i*0.6; ctx.beginPath(); ctx.arc(cx,cy,L,Math.min(a0,a1),Math.max(a0,a1)); ctx.stroke(); } ctx.restore(); }catch(e){} return r; };
// ---------- Treffer-Effekte: Funken, Ring, Schlag-Blitz ----------
const _hurtMob25b=hurtMob; hurtMob=function(e,dmg,src,kb){ const was=e&&!e.dead&&e.hp; const r=_hurtMob25b.apply(this,arguments); try{ const P=G.player; if(was&&src===P&&dmg>=4&&e.kind==='mob'){ const dir=(e.x+e.w/2)>(P.x+P.w/2)?1:-1; const bx=e.x+e.w/2-dir*e.w*0.3, by=e.y+e.h*0.45; const green=heldItem()==='giftmopp';
      for(let i=0;i<7;i++){ const a=(Math.random()-0.5)*1.6, sp=120+Math.random()*160; G.parts.push({x:bx,y:by,vx:Math.cos(a)*sp*dir,vy:Math.sin(a)*sp-40,life:0.18+Math.random()*0.16,col:green?(i%2?'#b8ff70':'#eaffc0'):(i%2?'#ffd27a':'#fff4d8'),sz:1,grav:500,light:0.35}); }
      V25B.rings.push({x:bx,y:by,t:0,c:green?'#7cff5a':'#ffe2a0',big:dmg>=25}); if(V25B.rings.length>12) V25B.rings.shift(); } }catch(x){} return r; };
// ---------- Neon bei Nacht: Glibber verliert leuchtenden Schleim, Leuchte-Kotze, Kotz-Pfützen ----------
const _update25b=update; update=function(dt){ _update25b(dt); try{ if(G.state!=='play'||G.paused||!G.ents) return; const n=night25(), neon=neonOn25();
  for(const e of G.ents){ if(e.dead||e.t!=='glibber') continue; const m=Math.hypot(e.vx||0,e.vy||0); const rate=(1.5+Math.min(6,m*0.06))*(neon?1:0.5);
    if(Math.random()<dt*rate) G.parts.push({x:e.x+e.w*(0.25+Math.random()*0.5),y:e.y+e.h*0.85,vx:(e.vx||0)*0.15+(Math.random()-0.5)*14,vy:10+Math.random()*20,life:1.2+Math.random()*0.6,col:Math.random()<0.6?'#7cff5a':'#c8ff9a',sz:Math.random()<0.4?2:1,grav:380,stick:true,light:neon?0.25+0.35*n:0.15,slime25:1}); }
  for(const q of V25B.rings) q.t+=dt; V25B.rings=V25B.rings.filter(q=>q.t<0.22); }catch(e){ if(!V25B.e1){ V25B.e1=1; console.warn('v25b',e); } } };
const _drawLight25b=drawLight; drawLight=function(v){ const r=_drawLight25b.apply(this,arguments); try{ if(G.state!=='play'||!v) return r; const ox=v.ox!=null?v.ox:-Math.round(G.cam.x), oy=v.oy!=null?v.oy:-Math.round(G.cam.y); const n=night25(), neon=neonOn25(); const now=G.clock||0;
  ctx.save(); ctx.globalCompositeOperation='lighter';
  for(const q of V25B.rings){ const k=q.t/0.22; ctx.globalAlpha=0.7*(1-k); ctx.strokeStyle=q.c; ctx.lineWidth=2*(1-k)+0.5; ctx.beginPath(); ctx.arc(q.x+ox,q.y+oy,3+k*(q.big?16:10),0,Math.PI*2); ctx.stroke(); if(k<0.35){ ctx.globalAlpha=0.5*(1-k/0.35); ctx.drawImage(neonSpr221(q.c),q.x+ox-10,q.y+oy-10,20,20); } }
  if(neon&&n>0.1){ const S=neonSpr221('#7cff5a');
    for(const e of G.ents){ if(e.dead||e.t!=='glibber') continue; const cx=e.x+e.w/2+ox, cy=e.y+e.h/2+oy; ctx.globalAlpha=0.32*n*(0.85+0.15*Math.sin(now*3)); ctx.drawImage(S,cx-30,cy-30,60,60); }
    for(const p of G.proj){ if(p.type!=='kotze') continue; ctx.globalAlpha=0.55*n; ctx.drawImage(S,p.x+ox-14,p.y+oy-14,28,28); }
    for(const p of G.parts){ if(!p.slime25&&!(p.light&&(p.col==='#7cff5a'||p.col==='#b8ff70'||(typeof NEON!=='undefined'&&NEON.includes(p.col))))) continue; ctx.globalAlpha=Math.min(0.45,0.5*n*Math.min(1,p.life*2)); const R=p.sz>1?7:5; ctx.drawImage(S,p.x+ox-R,p.y+oy-R,R*2,R*2); }
    for(const q of (G.puddles||[])){ const f=Math.min(1,q.life/2); ctx.globalAlpha=0.45*n*f*(0.85+0.15*Math.sin(now*2+q.ph)); ctx.drawImage(neonSpr221('#b8ff70'),q.x+ox-q.w,q.y+oy-q.w*0.45,q.w*2,q.w*0.9); }
    for(const dd of (G.decals||[])){ if(!dd||!dd.col||(dd.col!=='#7cff5a'&&dd.col!=='#c8ff9a')) continue; ctx.globalAlpha=0.2*n; ctx.drawImage(S,dd.x+ox-4,dd.y+oy-4,8,8); } }
  ctx.restore(); }catch(e){ if(!V25B.e2){ V25B.e2=1; console.warn('v25b light',e); } } return r; };
