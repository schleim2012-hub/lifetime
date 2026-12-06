// Lifetime 2.3 – Teil F: Block-Übergänge wie Terraria – höher-priorisierte Materialien greifen mit gezackter Kante
// (2–5 px) in den Nachbarblock, dazu eine feine Schattenlinie. Keine sichtbaren Rechteck-Treppen zwischen Sand/Erde/Stein.
'use strict';
const BL23={base:{2:1,54:56,82:47,230:75,237:1},pr:{17:7,3:6,231:6,238:6,76:5,47:4,83:3,56:3,74:3,34:3,1:2,46:2,75:2,4:1,232:1,239:1},mask:{},cache:new Map()};
function bbase23(t){ return BL23.base[t]||t; }
function jag23(dir,vr){ const k=dir+'_'+vr; if(BL23.mask[k]) return BL23.mask[k]; let s=(dir*7919+vr*104729+17)|0; const rnd=()=>{ s=(s*1103515245+12345)|0; return ((s>>>16)&0x7fff)/32768; };
  const dep=[]; let d=3; for(let i=0;i<16;i++){ d+=Math.round((rnd()-0.5)*2.2); d=Math.max(2,Math.min(5,d)); dep.push(d); } BL23.mask[k]=dep; return dep; }
// dir: 0=oben,1=rechts,2=unten,3=links (Seite, von der der Nachbar hereinwächst)
function blendTex23(nid,v,dir,vr){ const key=nid+'|'+v+'|'+dir+'|'+vr; let c=BL23.cache.get(key); if(c) return c; const src=GFX.tiles[nid]&&GFX.tiles[nid][v]; if(!src) return null;
  c=mkCanvas(16,16); const g=c.getContext('2d'); g.drawImage(src,0,0); const id=g.getImageData(0,0,16,16), D=id.data; const dep=jag23(dir,vr);
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){ const i=dir===0?x:dir===2?x:y; const p=dir===0?y:dir===2?15-y:dir===1?15-x:x; const k=(y*16+x)*4; const dd=dep[i];
    if(p>=dd){ D[k+3]=0; } else if(p===dd-1){ D[k]=D[k]*0.62|0; D[k+1]=D[k+1]*0.62|0; D[k+2]=D[k+2]*0.62|0; } }
  g.putImageData(id,0,0); BL23.cache.set(key,c); if(BL23.cache.size>4000) BL23.cache.clear(); return c; }
const _paintChunk23f=paintChunk20; paintChunk20=function(cx,cy,cv){ _paintChunk23f.apply(this,arguments); if(G.opts&&G.opts.blend23===false) return; try{
  const S=CH20.S, g=cv.getContext('2d'); g.imageSmoothingEnabled=false; const X0=cx*S, Y0=cy*S;
  for(let y=Y0;y<Y0+S;y++)for(let x=X0;x<X0+S;x++){ const t=tget(x,y); if(!t) continue; const b=bbase23(t), pt=BL23.pr[b]; if(!pt) continue;
    const nb=[[x,y-1],[x+1,y],[x,y+1],[x-1,y]]; for(let dir=0;dir<4;dir++){ const n=tget(nb[dir][0],nb[dir][1]); if(!n) continue; const nb2=bbase23(n), pn=BL23.pr[nb2]; if(!pn||pn<=pt||nb2===b) continue;
      const v=((nb[dir][0]*7+nb[dir][1]*13)&3); const vr=((x*31+y*17+dir*5)&3); const c=blendTex23(nb2,v,dir,vr); if(c) g.drawImage(c,(x-X0)*T,(y-Y0)*T); } } }catch(e){} };
try{ clearChunks20(); }catch(e){}
