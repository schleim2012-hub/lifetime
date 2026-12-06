// Lifetime 2.2 – Teil D: Feinschliff Spielgefühl – Treffer-Stopp, Landestaub und Stauchen, Laufstaub, Todes-Ring, Vibration (Handy & Controller)
'use strict';
const V22D={hs:0,land:0,run:0,rings:[]};
// kurzer Treffer-Stopp bei eigenen Nahkampftreffern (fühlt sich wuchtiger an)
const _hurtMob22d=hurtMob; hurtMob=function(e,dmg,src,kb){ const hp0=e&&e.hp; const r=_hurtMob22d.apply(this,arguments); try{ const P=G.player; if(src===P&&P.swing&&e&&e.hp<hp0){ const big=dmg>=40||e.dead; V22D.hs=Math.max(V22D.hs,big?0.06:0.035); if(big) G.cam.shake=Math.max(G.cam.shake||0,3); vib22(big?18:10); } }catch(err){} return r; };
const _update22d=update; update=function(dt){ if(V22D.hs>0&&G.state==='play'){ V22D.hs-=dt; return; } _update22d(dt); try{ feel22(dt); }catch(e){} };
function feel22(dt){ const P=G.player; if(!P||P.dead) return; const feet=P.y+P.h;
  // Landung: Staubwolke + Stauchen, stärker je tiefer der Fall
  if(P.onGround&&!V22D.wasG&&V22D.vy>220){ const k=Math.min(1,(V22D.vy-220)/380); V22D.land=0.16+0.1*k; V22D.lk=0.5+0.5*k; const n=6+k*10|0; for(let i=0;i<n;i++){ const s=i%2?1:-1; G.parts.push({x:P.x+P.w/2+s*(2+Math.random()*6),y:feet-1,vx:s*(40+Math.random()*90)*(0.6+k),vy:-10-Math.random()*40,life:0.35+Math.random()*0.25,col:['#c8b8a0','#a89880','#e0d4c0'][i%3],sz:1+(Math.random()<0.4?1:0)}); } if(k>0.4) vib22(14); }
  V22D.wasG=P.onGround; V22D.vy=P.vy; if(V22D.land>0) V22D.land-=dt;
  // Laufstaub
  if(P.onGround&&Math.abs(P.vx)>70){ V22D.run-=dt; if(V22D.run<=0){ V22D.run=0.22; G.parts.push({x:P.x+P.w/2-Math.sign(P.vx)*5,y:feet-1,vx:-Math.sign(P.vx)*(15+Math.random()*25),vy:-8-Math.random()*16,life:0.3,col:'#bfb09a',sz:1}); } }
  for(const r of V22D.rings) r.t+=dt; V22D.rings=V22D.rings.filter(r=>r.t<r.d); }
// Stauchen beim Landen (nur Darstellung)
const _drawPlayer22d=drawPlayer; drawPlayer=function(ox,oy){ if(V22D.land>0&&!G.player.dead){ const P=G.player; const k=Math.min(1,V22D.land/0.26)*(V22D.lk||1); const fx=P.x+P.w/2+ox, fy=P.y+P.h+oy; ctx.save(); ctx.translate(fx,fy); ctx.scale(1+0.14*k,1-0.14*k); ctx.translate(-fx,-fy); try{ return _drawPlayer22d.apply(this,arguments); } finally{ ctx.restore(); } } return _drawPlayer22d.apply(this,arguments); };
// Ring beim Tod eines Gegners
const _killMob22d=killMob; killMob=function(e,src){ const was=e&&e.dead; const r=_killMob22d.apply(this,arguments); try{ if(!was&&e&&e.dead&&e.kind==='mob'){ const d=MOBS[e.t]; V22D.rings.push({x:e.x+e.w/2,y:e.y+e.h/2,t:0,d:d&&d.boss?0.6:0.3,r:Math.max(e.w,e.h)*(d&&d.boss?1.6:0.9)}); if(d&&d.boss) vib22(120); } }catch(err){} return r; };
const _drawParts22d=drawParts; drawParts=function(ox,oy){ _drawParts22d.apply(this,arguments); if(!V22D.rings.length) return; ctx.save(); for(const r of V22D.rings){ const f=r.t/r.d; ctx.globalAlpha=(1-f)*0.7; ctx.strokeStyle='#fff6dc'; ctx.lineWidth=2*(1-f)+0.5; ctx.beginPath(); ctx.arc(r.x+ox,r.y+oy,4+r.r*f,0,7); ctx.stroke(); } ctx.restore(); };
// Vibration: Handy (Vibrations-API) und Controller (Rumble), kurz und dezent; in den Optionen über „Vibration“ abschaltbar
function vib22(ms){ try{ if(localStorage.getItem('lifetime_vib')==='0') return; const now=performance.now(); if(V22D.vt&&now-V22D.vt<60) return; V22D.vt=now;
  if(navigator.vibrate&&('ontouchstart' in window)) navigator.vibrate(ms);
  const pads=navigator.getGamepads?navigator.getGamepads():[]; for(const g of pads){ if(g&&g.vibrationActuator&&g.vibrationActuator.playEffect) g.vibrationActuator.playEffect('dual-rumble',{duration:ms,strongMagnitude:Math.min(1,ms/120),weakMagnitude:0.5}).catch(()=>{}); } }catch(e){} }
const _hurtPlayer22d=hurtPlayer; hurtPlayer=function(dmg,src){ const P=G.player; const h0=P&&P.hp; const r=_hurtPlayer22d.apply(this,arguments); try{ if(P&&P.hp<h0) vib22(Math.min(60,20+dmg)); }catch(e){} return r; };
const _renderOpt22=UI.renderOpt; UI.renderOpt=function(){ _renderOpt22.apply(UI,arguments); try{ const b=$('pbody'); const on=localStorage.getItem('lifetime_vib')!=='0'; const d=document.createElement('div'); d.className='opt'; d.id='vib22'; d.innerHTML=`Vibration (Handy &amp; Controller) <button data-vib22="1">${on?'An':'Aus'}</button>`; const first=b.querySelector('.opt'); if(first&&first.nextSibling) b.insertBefore(d,first.parentNode===b?first.nextSibling:null); else b.appendChild(d); }catch(e){} };
document.addEventListener('click',ev=>{ const t=ev.target.closest&&ev.target.closest('[data-vib22]'); if(!t) return; const on=localStorage.getItem('lifetime_vib')!=='0'; localStorage.setItem('lifetime_vib',on?'0':'1'); t.textContent=on?'Aus':'An'; if(!on) vib22(40); });
// 2.2: Übrig gebliebenes Todes-Overlay (z. B. Tod → Zurück ins Menü → neue Welt) entfernen; sonst blieb der Controller im Menü-Modus hängen.
(function(){ const clr=()=>{ try{ document.querySelectorAll('.dead').forEach(e=>e.remove()); }catch(e){} };
  const _ng=newGame; newGame=function(){ clr(); return _ng.apply(this,arguments); };
  const _lg=loadGame; loadGame=function(){ const r=_lg.apply(this,arguments); if(r) clr(); return r; }; })();
