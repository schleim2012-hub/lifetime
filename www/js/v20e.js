// Lifetime 2.0 – Teil E: Performance – statische Kacheln (Wände + Blöcke) in 16×16-Chunks zwischenspeichern
'use strict';
const CH20={S:16,map:new Map(),max:90,born:0,stat:{hit:0,miss:0}};
function chunkHash20(cx,cy){ const w=G.w, S=CH20.S, W=w.W, H=w.H; let h=0; const x0=cx*S-1, y0=cy*S-1;
  for(let y=y0;y<=y0+S+1;y++){ if(y<0||y>=H){ h=(h*31+7)|0; continue; } const r=y*W; for(let x=x0;x<=x0+S+1;x++){ if(x<0||x>=W){ h=(h*31+3)|0; continue; } h=(h*31+w.tiles[r+x])|0; h=(h*17+w.bg[r+x])|0; } }
  for(let x=x0+1;x<=x0+S;x++) h=(h*13+((w.sky&&w.sky[x])|0))|0; return h; }
function dynTile20(t){ const d=TILES[t]; return t===5||t===55||!!(d&&d.leaf)||t===22||t===24||!!(d&&d.lava9); }
function paintChunk20(cx,cy,cv){ const S=CH20.S, w=G.w; const g=cv.getContext('2d'); g.clearRect(0,0,S*T,S*T); g.imageSmoothingEnabled=false; const old=ctx; ctx=g;
  try{ const X0=cx*S, Y0=cy*S;
    for(let y=Y0;y<Y0+S;y++)for(let x=X0;x<X0+S;x++){ const b=bget(x,y); const sx=(x-X0)*T, sy=(y-Y0)*T;
      if(b&&GFX.walls[b]) g.drawImage(GFX.walls[b],sx,sy);
      else if(x>=0&&x<w.W&&tget(x,y)===0&&y>caveY(x)) g.drawImage(y>w.sky[x]+25?LOOK.caveWall.stone:LOOK.caveWall.dirt,sx,sy); }
    for(let y=Y0;y<Y0+S;y++)for(let x=X0;x<X0+S;x++){ if(bget(x,y)){ g.fillStyle=(x>=0&&x<w.W&&y>w.sky[x]+8)?'rgba(0,0,0,0.36)':'rgba(0,0,0,0.16)'; g.fillRect((x-X0)*T,(y-Y0)*T,T,T); } }
    for(let y=Y0;y<Y0+S;y++)for(let x=X0;x<X0+S;x++){ const t=tget(x,y); if(!t||dynTile20(t)) continue; const tex=GFX.tiles[t]; if(!tex) continue; const v=((x*7+y*13)&3); const sx=(x-X0)*T, sy=(y-Y0)*T; const d=TILES[t];
      if(d.s&&!d.glass&&!d.plat&&t!==19&&t!==20&&(NATURAL.has(t)||t<48)){ let id=t; if(t===2&&TILES[tget(x,y-1)].s) id=1; if(t===54&&TILES[tget(x,y-1)].s) id=56; const m=exposedMask(x,y); g.drawImage(m?framedTile(id,v,m):GFX.tiles[id][v],sx,sy); }
      else if(tex[v]) g.drawImage(tex[v],sx,sy); } }
  finally{ ctx=old; } }
function getChunk20(cx,cy){ const k=cx+','+cy; const h=chunkHash20(cx,cy); let c=CH20.map.get(k);
  if(c&&c.h===h){ CH20.stat.hit++; c.used=G.clock; return c.cv; }
  if(!c){ if(CH20.map.size>=CH20.max){ let ok=null,ou=1e18; for(const [kk,cc] of CH20.map) if(cc.used<ou){ ou=cc.used; ok=kk; } if(ok){ c=CH20.map.get(ok); CH20.map.delete(ok); } }
    if(!c) c={cv:mkCanvas(CH20.S*T,CH20.S*T)}; CH20.map.set(k,c); }
  CH20.stat.miss++; paintChunk20(cx,cy,c.cv); c.h=h; c.used=G.clock; return c.cv; }
function clearChunks20(){ CH20.map.clear(); }
const drawWorldBase20=function(){
  const cam=G.cam, w=G.w; const x0=Math.floor(cam.x/T)-1, y0=Math.floor(cam.y/T)-1, x1=x0+Math.ceil(G.VW/T)+2, y1=y0+Math.ceil(G.VH/T)+2;
  const ox=-Math.round(cam.x), oy=-Math.round(cam.y); const S=CH20.S;
  if(CH20.w!==w){ CH20.w=w; clearChunks20(); CH20.born=performance.now(); }
  const age=performance.now()-CH20.born; if((age>2000&&!CH20.c1)||(age>6000&&!CH20.c2)){ if(age>6000) CH20.c2=1; CH20.c1=1; clearChunks20(); } // späte Texturen (Möbel/Icons) übernehmen
  for(let cy=Math.floor(y0/S);cy<=Math.floor(y1/S);cy++) for(let cx=Math.floor(x0/S);cx<=Math.floor(x1/S);cx++){ ctx.drawImage(getChunk20(cx,cy),cx*S*T+ox,cy*S*T+oy); }
  // dynamische Teile: Wasser, Lava, Pilze, Feuer, Grashalme, Wurzeln, Risse
  const deco=[];
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){ const t=tget(x,y); if(!t) continue; const d=TILES[t]; const sx=x*T+ox, sy=y*T+oy; const v=((x*7+y*13)&3);
    if(dynTile20(t)&&!d.leaf){ const tex=GFX.tiles[t];
      if(t===5){ if(tex) ctx.drawImage(tex[(v+((G.clock*3)|0))&3],sx,sy); if(tget(x,y-1)===0){ ctx.fillStyle='rgba(190,230,255,0.75)'; ctx.fillRect(sx,sy,T,1); ctx.fillStyle='rgba(120,190,255,0.35)'; ctx.fillRect(sx,sy+1,T,1);} }
      else if(t===55){ deco.push(LOOK.bigShroom[(x+y)%3],sx-3,sy+T-30); if(Math.random()<0.02) G.parts.push({x:x*T+8+(Math.random()-0.5)*12,y:y*T,vx:(Math.random()-0.5)*6,vy:-8-Math.random()*8,life:2,col:Math.random()<0.5?'#7ac8ff':'#bfe4ff',sz:1,light:0.35}); }
      else { if(tex&&tex[v]) ctx.drawImage(tex[v],sx,sy); if((t===22||t===24)&&Math.random()<0.15) G.parts.push({x:x*T+8+(Math.random()-0.5)*6,y:y*T+4,vx:0,vy:-20,life:0.6,col:Math.random()<0.5?'#ffb300':'#ff6a00',sz:1}); } }
    else if((t===2||t===54)&&tget(x,y-1)===0&&t===2) deco.push(LOOK.blades[(x*3+y)&3],sx,sy-7);
    else if(t===6&&TILES[tget(x,y+1)].s&&tget(x,y+1)!==6) deco.push(LOOK.roots,sx-5,sy+T-4);
    const dm=G.dmg.get(y*w.W+x); if(dm){ const f=dm/(d.h*25); if(!FXS.crack.length) buildCracks(); ctx.drawImage(FXS.crack[Math.min(4,f*5|0)],sx,sy); } }
  for(let i=0;i<deco.length;i+=3) if(deco[i]) ctx.drawImage(deco[i],deco[i+1],deco[i+2]);
  drawCrowns(x0,y0,x1,y1,ox,oy);
  if(G.mineT&&G.mineT.p>0){ const m=G.mineT; const sx=m.x*T+ox, sy=m.y*T+oy; ctx.strokeStyle='rgba(255,240,200,0.55)'; ctx.strokeRect(sx+0.5,sy+0.5,T-1,T-1); if(!FXS.crack.length) buildCracks(); ctx.drawImage(FXS.crack[Math.min(4,m.p*5|0)],sx,sy); }
  return {x0,y0,x1,y1,ox,oy}; };
const drawWorldOld20=drawWorld;
drawWorld=function(){ if(window.__noChunk20) return drawWorldOld20(); if(G.w&&G.w.feat&&!G.w.feat.decorated) decorateWorld(); const v=drawWorldBase20(); G._ox=v.ox; G._oy=v.oy; furnDraw(v.ox,v.oy); return v; };
addEventListener('resize',()=>{ clearChunks20(); });
