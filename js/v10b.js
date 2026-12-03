// Lifetime 1.0 – Teil B: Abbau-/Hack-Animation wie in Terraria (Arm + Werkzeug schwingen im Bogen)
'use strict';
V10.sw=0; V10.swOn=false;
const _update10b=update; update=function(dt){ _update10b(dt); const P=G.player; if(!P) return; const on=!!(G.mineT&&P.attackT>0&&!P.dead); if(on){ V10.sw+=dt; V10.swOn=true; } else { if(V10.swOn&&V10.sw%0.3>0.02&&V10.sw%0.3<0.28) V10.sw+=dt; else { V10.sw=0; V10.swOn=false; } } };
const _heldItem10=heldItem; heldItem=function(){ return V10.hideHeld?'hand':_heldItem10(); };
function sleeve10(){ if(V10.sleeveCol) return V10.sleeveCol; try{ const c=HERO9C.raw.stand; const D=c.getContext('2d').getImageData(0,0,c.width,c.height).data; const w=c.width; const pick=(x,y)=>{ const i=(y*w+x)*4; return D[i+3]>0?`rgb(${D[i]},${D[i+1]},${D[i+2]})`:null; }; V10.sleeveCol=pick(17,17)||pick(16,18)||'#cfc6b4'; }catch(e){ V10.sleeveCol='#cfc6b4'; } return V10.sleeveCol; }
const _drawPlayer10=drawPlayer; drawPlayer=function(ox,oy){ const P=G.player; if(!V10.swOn||P.dead||!HERO9C.ok){ return _drawPlayer10(ox,oy); }
  const it=_heldItem10(); const at=P.attackT; P.attackT=0; V10.hideHeld=true; try{ _drawPlayer10(ox,oy); } finally { V10.hideHeld=false; P.attackT=at; }
  if(P.inv_t>0&&((G.clock*20)|0)%2) return;
  const ph=(V10.sw%0.3)/0.3; const e=ph<0.5?Math.pow(ph*2,1.6)/2:1-Math.pow((1-ph)*2,1.6)/2; const ang=-2.5+e*3.2; // von hinten-oben nach vorne-unten
  const x=Math.round(P.x+P.w/2+ox), y=Math.round(P.y+P.h+oy); const look=heroLook9(P); const sl=look.shirt||sleeve10();
  ctx.save(); ctx.translate(x,y); if(P.dir<0) ctx.scale(-1,1); ctx.translate(1,-30+(P.sit9?6:0)); ctx.rotate(ang);
  // Werkzeug (Griff in der Hand, Kopf nach außen)
  const ic=GFX.icons[it]; if(ic&&it!=='hand'){ ctx.save(); ctx.translate(10,0); ctx.rotate(Math.PI/4); ctx.drawImage(ic,-3,-14); ctx.restore(); }
  // Arm: Ärmel + Hand mit dunkler Kontur
  ctx.fillStyle='#1a1410'; ctx.fillRect(-1,-2,13,5); ctx.fillStyle=sl; ctx.fillRect(0,-1,6,3); ctx.fillStyle='#e0a878'; ctx.fillRect(6,-1,5,3); ctx.fillStyle='rgba(0,0,0,.25)'; ctx.fillRect(0,1,11,1);
  ctx.restore(); };
