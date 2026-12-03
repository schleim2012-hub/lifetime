// Lifetime 0.9 – Teil D: Neuer Held (Flugzeugabsturz-Überlebender) mit Animationen, Ausrüstung & Haarfarbe
'use strict';
const HERO9C={raw:{},ok:false,cache:{}};
(function(){ let n=0; const keys=Object.keys(HERO9); for(const k of keys){ const im=new Image(); im.onload=()=>{ const c=mkCanvas(im.width,im.height); c.getContext('2d').drawImage(im,0,0); HERO9C.raw[k]=c; if(++n===keys.length) HERO9C.ok=true; }; im.src=HERO9[k]; } })();
function hx9(h){ return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16)); }
function heroClass9(r,g,b,y,h){ const mx=Math.max(r,g,b), mn=Math.min(r,g,b), sat=mx-mn;
  if(y<h*0.3&&r>g&&g>=b&&mx<150&&sat>18&&!(r>170)) return 'hair';
  if(mx>140&&sat<60&&y>h*0.2&&y<h*0.62) return 'shirt';
  if(y>h*0.5&&b>=r-6&&mx<110&&y<h*0.9) return 'pants';
  if(y>h*0.86&&r>g&&mx<140) return 'shoes';
  if(r>150&&r>g&&g>b&&sat>40) return 'skin';
  return null; }
function heroFrame9(k,look){ const key=k+'|'+look.key; if(HERO9C.cache[key]) return HERO9C.cache[key]; const src=HERO9C.raw[k]; if(!src) return null; const w=src.width,h=src.height;
  const c=mkCanvas(w,h), g=c.getContext('2d'); g.drawImage(src,0,0); const D=g.getImageData(0,0,w,h), s=D.data; let hand=null, top=null; const hb={x0:w,x1:0,y0:h,n:0};
  const rec=(i,col,f)=>{ const C=hx9(col); const l=(s[i]+s[i+1]+s[i+2])/3/150; s[i]=Math.min(255,C[0]*l*(f||1)); s[i+1]=Math.min(255,C[1]*l*(f||1)); s[i+2]=Math.min(255,C[2]*l*(f||1)); };
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){ const i=(y*w+x)*4; if(s[i+3]<10) continue; const cl=heroClass9(s[i],s[i+1],s[i+2],y,h);
    if(cl==='skin'&&k!=='dead'){ if(y>h*0.3&&(!hand||x>hand.x)) hand={x,y}; if(!top||y<top.y) top={x,y}; }
    if(cl==='hair'&&y<h*0.25){ hb.n++; (hb.xs=hb.xs||[]).push(x); hb.y0=Math.min(hb.y0,y); } if(cl==='hair'&&look.hair) rec(i,look.hair,1.25); else if(cl==='shirt'&&look.shirt) rec(i,look.shirt,0.75); else if(cl==='pants'&&look.pants) rec(i,look.pants,1.5); else if(cl==='shoes'&&look.shoes) rec(i,look.shoes,1.4); }
  g.putImageData(D,0,0);
  if(hb.xs){ hb.xs.sort((a,b)=>a-b); const m=hb.xs[hb.xs.length>>1]; hb.x0=m-5; hb.x1=m+4; }
  if(look.hat&&k!=='dead'&&hb.n>3){ const C=look.hatCol||'#555'; const x0=hb.x0-1, x1=hb.x1+1, y0=hb.y0-1; g.fillStyle='#181210'; g.fillRect(x0-1,y0-1,x1-x0+3,7); g.fillStyle=C; g.fillRect(x0,y0,x1-x0+1,5); g.fillStyle='rgba(255,255,255,.3)'; g.fillRect(x0+1,y0,x1-x0-1,1); if(look.hat==='helm'){ g.fillStyle='#181210'; g.fillRect(x0-2,y0+4,x1-x0+5,3); g.fillStyle=C; g.fillRect(x0-1,y0+5,x1-x0+3,1); } }
  if(look.mask&&k!=='dead'){ const t=top||{x:w/2,y:8}; g.fillStyle='#2a2a2a'; g.fillRect(t.x-6,(h*0.12)|0,8,6); g.fillStyle='#6a8a6a'; g.fillRect(t.x-5,(h*0.14)|0,3,3); }
  const r={cv:c,hand:hand||{x:w*0.65,y:h*0.55},top}; HERO9C.cache[key]=r; return r; }
function heroLook9(P){ ensureEquip(P); const e=P.equip||{}; const hair=(HAIR9[P.hair9||0]||[])[1]||null; const L={hair};
  if(e.body&&ITEMS[e.body]) L.shirt=ITEMS[e.body].col; if(e.legs&&ITEMS[e.legs]) L.pants=ITEMS[e.legs].col; if(e.feet&&ITEMS[e.feet]) L.shoes=ITEMS[e.feet].col;
  if(e.head&&ITEMS[e.head]){ if(e.head==='gasmaske') L.mask=1; else { L.hat=/helm/.test(e.head)?'helm':'hat'; L.hatCol=ITEMS[e.head].col; } }
  L.key=[L.hair,L.shirt,L.pants,L.shoes,L.hat,L.hatCol,L.mask].join(','); return L; }
function heroAnim9(P){ if(P.dead) return 'dead'; if(P.hurtT>0.15) return 'hurt'; if(P.attackT>0||P.swing) return 'attack'; if(!P.onGround&&!P.climb&&!P.sit9) return 'jump';
  if(Math.abs(P.vx)>12&&!P.sit9){ const ph=Math.floor(P.walk>0?P.walk*0.5:G.clock*6)%4; return ['walk1','stand','walk2','stand'][ph]; } return 'stand'; }
const _drawPlayer9=drawPlayer; drawPlayer=function(ox,oy){ const P=G.player; if(!HERO9C.ok) return _drawPlayer9(ox,oy);
  if(P.dead){ if(!(P.deadT9>=0)) P.deadT9=0; } else P.deadT9=-1;
  const a=armorStats(); const x=P.x+P.w/2+ox, y=P.y+P.h+oy; if(!P.dead&&P.inv_t>0&&((G.clock*20)|0)%2) return;
  if(a.wings&&!P.dead){ const f=Math.sin(G.clock*(P.onGround?2:14))*3; const bx=x-(P.dir>0?12:-2); px(ctx,'#2a2018',bx-1,y-36-f,10,14); px(ctx,'#7a6a5a',bx,y-35-f,8,12); px(ctx,'#9a8a7a',bx,y-35-f,8,2); }
  const k=heroAnim9(P); const fr=heroFrame9(k,heroLook9(P)); if(!fr) return _drawPlayer9(ox,oy); const c=fr.cv; const w=c.width,h=c.height;
  const bob=(k==='stand'&&P.onGround)?(Math.sin(G.clock*2.2)>0.6?1:0):0;
  ctx.save(); ctx.translate(Math.round(x),Math.round(y)); if(P.dir<0) ctx.scale(-1,1);
  const dx=-Math.round(w/2), dy=-h+1+bob+(P.sit9?6:0);
  if(P.hurtT>0&&((G.clock*24)|0)%2){ ctx.drawImage(tintW9(c),dx,dy); } else ctx.drawImage(c,dx,dy);
  const it=heldItem(); const show=!P.dead&&it&&it!=='hand'&&!P.swing&&(P.attackT>0||it==='fackel'||(ITEMS[it]&&(ITEMS[it].tool||ITEMS[it].dmg||ITEMS[it].ranged||/tool|weapon|gun|bow|throw/.test(ITEMS[it].type||''))));
  if(show){ const ic=GFX.icons[it]; if(ic){ const hp=k==='attack'&&fr.top?fr.top:fr.hand; ctx.save(); ctx.translate(dx+hp.x,dy+hp.y); if(it==='fackel'){ ctx.drawImage(ic,-8,-14); } else { const rot=k==='attack'?-0.9:0.5; ctx.rotate(rot); ctx.drawImage(ic,-4,-12); } ctx.restore(); } }
  if(a.lamp||(P.equip&&P.equip.acc==='stirnlampe')){ ctx.fillStyle='#fff6b0'; ctx.fillRect(dx+w*0.6|0,dy+5,3,2); }
  ctx.restore(); };
const TINT9=new WeakMap(); function tintW9(c){ let t=TINT9.get(c); if(t) return t; t=mkCanvas(c.width,c.height); const g=t.getContext('2d'); g.drawImage(c,0,0); g.globalCompositeOperation='source-atop'; g.fillStyle='rgba(255,80,60,.65)'; g.fillRect(0,0,c.width,c.height); TINT9.set(c,t); return t; }
// Tod: liegende Figur noch kurz zeigen (Original zeichnet nichts)
// Vorschau für die Charakterwahl
function heroPreview9(hair){ const src=HERO9C.raw.stand; if(!src){ return HERO9.stand; } const fr=heroFrame9('stand',{hair:(HAIR9[hair||0]||[])[1]||null,key:'pv'+hair}); const c=mkCanvas(src.width,src.height); c.getContext('2d').drawImage(fr.cv,0,0); return c.toDataURL(); }
