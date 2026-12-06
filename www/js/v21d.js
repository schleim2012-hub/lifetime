// Lifetime 2.1 – Teil D: Formhammer (Halbblöcke und Schrägen mit echter Kollision), Gegner-Geräusche für die neuen Gegner
'use strict';
// ---------- Formen: 0 voll, 1 halb, 2 Schräge ansteigend nach rechts, 3 Schräge ansteigend nach links ----------
function shp21(){ const w=G.w, N=w.W*w.H; if(!w.shape21||w.shape21.length!==N){ w.shape21=new Uint8Array(N); if(w.feat.shape21s){ try{ w.shape21=rleDec(w.feat.shape21s,N); }catch(e){} } } return w.shape21; }
function shapeOK21(t){ const d=TILES[t]; return !!(t&&d&&d.s&&!d.plat&&!d.glass&&t!==19&&t!==20&&!d.station&&!d.loot&&(t<48||NATURAL.has(t))); }
function shapeAt21(x,y){ const w=G.w; if(!w.feat.anys21||!w.shape21||x<0||y<0||x>=w.W||y>=w.H) return 0; return w.shape21[y*w.W+x]; }
// Kollision: Körper gegen geformten Block
function shapeHit21(b,x,y,s){ const top=y*T, bot=top+T, bb=b.y+b.h; if(b.y>=bot) return false;
  if(s===1) return bb>top+T/2+0.01;
  if(s===2){ const lx=Math.max(0,Math.min(T,b.x+b.w-x*T)); return bb>bot-lx+0.01; }
  if(s===3){ const lx=Math.max(0,Math.min(T,(x+1)*T-b.x)); return bb>bot-lx+0.01; } return true; }
hitsSolid=function(b,dropPlat){ return overlapTiles(b,(x,y,t)=>{ const d=TILES[t]; if(!d||!d.s) return false; const s=shapeAt21(x,y); return s?shapeHit21(b,x,y,s):true; }); };
isSolid=function(px,py){ const x=Math.floor(px/T), y=Math.floor(py/T); const t=tget(x,y); if(!(t&&TILES[t]&&TILES[t].s&&!TILES[t].plat)) return false; const s=shapeAt21(x,y); if(!s) return true; const lx=px-x*T, ly=py-y*T; return s===1?ly>=T/2:s===2?ly>=T-lx:ly>=lx; };
// Bewegung: zusätzlich sanftes Hochsteigen (bis 9 px) für Schrägen und Halbblöcke
moveBody=function(b,dt){
  const wasGround=b.onGround; b.onGround=false; b.hitWall=0; b.stepped=false;
  let dx=b.vx*dt, dy=b.vy*dt; const sx=Math.sign(dx); let rx=Math.abs(dx);
  while(rx>0){ const s=Math.min(1,rx); rx-=s; b.x+=sx*s; if(hitsSolid(b)){
      if(wasGround&&b.vy>=0){ let ok=false; for(let k=1;k<=9;k++){ b.y-=1; if(!hitsSolid(b)){ ok=true; break; } } if(ok){ continue; } b.y+=9; }
      if(b.canStep&&wasGround&&b.vy>=0){ b.y-=T; if(!hitsSolid(b)){ b.stepped=true; continue; } b.y+=T; }
      b.x-=sx*s; b.hitWall=sx; b.vx=0; break; } }
  const sy=Math.sign(dy); let ry=Math.abs(dy);
  while(ry>0){ const s=Math.min(1,ry); ry-=s; const pb=b.y+b.h; b.y+=sy*s; let col=hitsSolid(b); if(!col&&sy>0) col=platHit(b,pb);
    if(col){ b.y-=sy*s; if(sy>0) b.onGround=true; b.vy=0; break; } }
  if(!b.onGround&&b.vy>=0){ const pb=b.y+b.h; b.y+=1; if(hitsSolid(b)||platHit(b,pb)) b.onGround=true; b.y-=1; }
  // beim Abwärtslaufen auf Schrägen am Boden kleben
  if(wasGround&&!b.onGround&&b.vy>=0&&b.vy<240&&b.kind!=='drop'&&G.w.feat.anys21){ for(let k=1;k<=9;k++){ b.y+=1; if(hitsSolid(b)){ b.y-=1; b.onGround=true; break; } } if(!b.onGround) b.y-=9; }
};
// Darstellung im Chunk-Cache
const _chunkHash21d=chunkHash20; chunkHash20=function(cx,cy){ let h=_chunkHash21d(cx,cy); const w=G.w; if(!w.feat.anys21||!w.shape21) return h; const S=CH20.S, W=w.W, a=w.shape21;
  for(let y=cy*S;y<cy*S+S&&y<w.H;y++){ const r=y*W; for(let x=cx*S;x<cx*S+S&&x<W;x++) h=(h*5+a[r+x])|0; } return h; };
const _paintChunk21d=paintChunk20; paintChunk20=function(cx,cy,cv){ _paintChunk21d(cx,cy,cv); const w=G.w; if(!w.feat.anys21||!w.shape21) return; const S=CH20.S, W=w.W, a=w.shape21; const g=cv.getContext('2d');
  for(let y=cy*S;y<cy*S+S&&y<w.H;y++){ for(let x=cx*S;x<cx*S+S&&x<W;x++){ const s=a[y*W+x]; if(!s) continue; const t=w.tiles[y*W+x]; if(!shapeOK21(t)){ continue; } const sx=(x-cx*S)*T, sy=(y-cy*S)*T; const tex=GFX.tiles[t]; if(!tex) continue; const v=((x*7+y*13)&3); let id=t; if(t===2&&TILES[tget(x,y-1)].s) id=1;
      g.clearRect(sx,sy,T,T); const b=bget(x,y); if(b&&GFX.walls[b]){ g.drawImage(GFX.walls[b],sx,sy); g.fillStyle='rgba(0,0,0,0.38)'; g.fillRect(sx,sy,T,T); } else if(y>w.sky[x]+1&&typeof LOOK!=='undefined'&&LOOK.caveWall) g.drawImage(y>w.sky[x]+25?LOOK.caveWall.stone:LOOK.caveWall.dirt,sx,sy);
      const img=(GFX.tiles[id]||tex)[v]||tex[0]; g.save(); g.beginPath();
      if(s===1){ g.rect(sx,sy+T/2,T,T/2); g.clip(); g.drawImage(img,0,0,T,T/2,sx,sy+T/2,T,T/2); g.fillStyle='rgba(0,0,0,.35)'; g.fillRect(sx,sy+T/2,T,1); }
      else { if(s===2){ g.moveTo(sx,sy+T); g.lineTo(sx+T,sy); g.lineTo(sx+T,sy+T); } else { g.moveTo(sx,sy); g.lineTo(sx+T,sy+T); g.lineTo(sx,sy+T); } g.closePath(); g.clip(); g.drawImage(img,sx,sy);
        // Grasnarbe/Kante entlang der Schräge
        g.strokeStyle=t===2?'#5ab83a':'rgba(255,255,255,.18)'; g.lineWidth=t===2?2.5:1; g.beginPath(); if(s===2){ g.moveTo(sx,sy+T); g.lineTo(sx+T,sy); } else { g.moveTo(sx,sy); g.lineTo(sx+T,sy+T); } g.stroke(); }
      const pa=w.paint21&&w.paint21[y*W+x]; if(pa&&PAINT21[pa]){ g.globalCompositeOperation='source-atop'; g.globalAlpha=0.5; g.fillStyle=PAINT21[pa][1]; g.fillRect(sx,sy,T,T); }
      g.restore(); } } };
const _saveGame21d=saveGame; saveGame=function(){ try{ const a=G.w&&G.w.shape21; if(a){ let any=false; for(let i=0;i<a.length;i++) if(a[i]){ any=true; break; } G.w.feat.shape21s=any?rleEnc(a):null; } }catch(e){} return _saveGame21d.apply(this,arguments); };
const _loadGame21d=loadGame; loadGame=function(){ const r=_loadGame21d.apply(this,arguments); try{ if(G.w){ G.w.shape21=null; if(G.w.feat.shape21s){ shp21(); G.w.feat.anys21=1; } } }catch(e){} return r; };
const _newGame21d=newGame; newGame=function(){ const r=_newGame21d.apply(this,arguments); try{ if(G.w){ G.w.shape21=null; G.w.feat.shape21s=null; G.w.feat.anys21=0; } }catch(e){} return r; };
const _tset21d=tset; tset=function(x,y,t){ const r=_tset21d.apply(this,arguments); try{ const w=G.w; if(w&&w.shape21&&!shapeOK21(t)) w.shape21[y*w.W+x]=0; }catch(e){} return r; };
I('formhammer21',{n:'Formhammer',type:'tool',st:1,ic:'club',col:'#b0a090',tool:{hand:2},dmg:8,rate:0.35,reach:6,d:'Auf einen Block tippen: Halbblock → Schräge rechts → Schräge links → voll.'});
RECIPES.push({o:'formhammer21',i:{holz:6,eisen:2},at:'werkbank'});
const _useHeld21d=useHeld; useHeld=function(dt,wx,wy,fresh){ if(heldItem()!=='formhammer21') return _useHeld21d.apply(this,arguments); if(!fresh) return; const P=G.player;
  let tx,ty; if(wx==null){ tx=Math.floor((P.x+P.w/2)/T)+P.dir; ty=Math.floor((P.y+P.h)/T); if(!shapeOK21(tget(tx,ty))) ty--; } else { tx=Math.floor(wx/T); ty=Math.floor(wy/T); }
  const dx=tx-(P.x+P.w/2)/T, dy=ty-(P.y+P.h/2)/T; if(dx*dx+dy*dy>42) return; const t=tget(tx,ty); if(!shapeOK21(t)){ msg('Dieser Block lässt sich nicht formen.','#ffb080'); return; }
  if(TILES[tget(tx,ty-1)].s&&!shapeAt21(tx,ty-1)){ msg('Über dem Block muss frei sein.','#ffb080'); return; }
  const a=shp21(); G.w.feat.anys21=1; const i=ty*G.w.W+tx; a[i]=(a[i]+1)%4; P.attackT=0.2; sfx('clang'); partBurst(tx*T+8,ty*T+8,'#c8b8a0',6,80);
  // Spieler nicht im Block einklemmen
  if(hitsSolid(P)){ for(let k=1;k<=T;k++){ P.y-=1; if(!hitsSolid(P)) break; } } };
// ---------- Geräusche der neuen Gegner (Synthese + vorhandene Aufnahmen, kein Platzhalter) ----------
function sx21(k){ if(!SND.ctx) return; const c=SND.ctx, t=c.currentTime;
  try{ if(k==='bones'){ for(let i=0;i<5;i++){ const tt=t+i*0.055+Math.random()*0.02; osc('square',900+Math.random()*700,tt,0.03,0.05,{to:500}); nz(tt,0.03,0.07,{f:2600+Math.random()*1500,q:6}); } }
    else if(k==='mummy'){ if(!samp('x20_roar',t,{rate:0.62,vol:0.35,lp:900})) osc('sawtooth',90,t,0.8,0.08,{to:60}); nz(t,0.9,0.05,{f:500,q:1,fTo:250}); }
    else if(k==='hiss'){ nz(t,0.45,0.12,{f:5200,q:1.5,type:'highpass'}); osc('sawtooth',260,t,0.18,0.05,{to:160}); }
    else if(k==='screech'){ if(!samp('x20_scream',t,{rate:1.55,vol:0.3,hp:900})) osc('sawtooth',1400,t,0.35,0.06,{to:700}); nz(t,0.3,0.05,{f:3000,q:3}); }
    else if(k==='cackle'){ for(let i=0;i<4;i++) osc('triangle',420-i*30,t+i*0.11,0.09,0.09,{to:300-i*20}); nz(t,0.45,0.03,{f:1800,q:2}); }
    else if(k==='frost'){ for(let i=0;i<6;i++) nz(t+i*0.04,0.05,0.06,{f:6000+Math.random()*3000,q:8}); osc('sine',1800,t,0.4,0.03,{to:2600}); }
  }catch(e){} }
const VOICE21={knochenwache:'bones',mumie:'mummy',echsenkrieger:'hiss',seelenfresser:'screech',kuerbiskopf:'cackle',frostmann:'frost'};
const _update21d=update; update=function(dt){ _update21d(dt); try{ if(G.state!=='play'||G.paused) return; const P=G.player; for(const e of G.ents){ if(e.kind!=='mob'||e.dead) continue; const v=VOICE21[e.t]; if(!v) continue; const d=Math.abs(e.x-P.x)+Math.abs(e.y-P.y)*1.5; if(d>18*T) continue;
    if(e._hp21!=null&&e.hp<e._hp21){ if(!e._vt||G.clock-e._vt>0.35){ e._vt=G.clock; sx21(v); } } e._hp21=e.hp;
    if(!e.sleep&&Math.random()<dt*(d<8*T?0.22:0.08)&&(!e._vt||G.clock-e._vt>2.5)){ e._vt=G.clock; sx21(v); } } }catch(e){} };
const _killMob21d=killMob; killMob=function(e,src){ const was=e.dead; const r=_killMob21d.apply(this,arguments); try{ if(!was&&e.dead&&VOICE21[e.t]) sx21(VOICE21[e.t]); }catch(err){} return r; };
