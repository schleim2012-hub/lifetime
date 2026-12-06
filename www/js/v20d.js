// Lifetime 2.0 – Teil D: Meldungen (klein, gestapelt, Duplikate ×N), Ereignis-Banner
'use strict';
const MSG20={max:4};
const _msg20=msg; msg=function(t,col){ const s=String(t); if(!G.msgs) G.msgs=[];
  if(/ ist besiegt!|Blutmond|Invasion/.test(s)&&G.state==='play'){ banner20(s,'',col); }
  const ex=G.msgs.find(m=>m.t0===s&&m.life>0.25); if(ex){ ex.n=(ex.n||1)+1; ex.life=Math.max(ex.life,3.2); if(ex.el){ ex.el.textContent=s; const b=document.createElement('b'); b.className='x'; b.textContent='×'+ex.n; ex.el.appendChild(b); ex.el.style.opacity=1; ex._o=1; } return; }
  const n0=G.msgs.length; const r=_msg20.apply(this,arguments); const m=G.msgs[G.msgs.length-1];
  if(m&&(G.msgs.length>n0||m.t===t)&&!m.t0){ m.t0=s; m.n=1; m.life=Math.min(m.life||4,2.6+s.length/28); }
  while(G.msgs.length>MSG20.max){ const o=G.msgs.shift(); if(o.el) o.el.remove(); }
  return r; };
function banner20(t,sub,col){ let b=$('banner20'); if(!b){ b=document.createElement('div'); b.id='banner20'; $('hud').appendChild(b); } b.innerHTML=String(t).replace(/</g,'')+(sub?`<small>${String(sub).replace(/</g,'')}</small>`:''); b.style.color=col||'#ffe0a0'; b.classList.add('on'); clearTimeout(b._t); b._t=setTimeout(()=>b.classList.remove('on'),2600); }
// Sichtweite: mehr von der Welt sehen (wie Terraria). Alte Standardwerte einmalig anheben.
if(!G.opts.v20){ G.opts.v20=1; if(!G.opts.zoomVH||G.opts.zoomVH<=300) G.opts.zoomVH=370; try{ saveOpts(); }catch(e){} try{ resize(); }catch(e){} }
const _renderOpt20=UI.renderOpt; UI.renderOpt=function(){ _renderOpt20.apply(UI,arguments); try{ const pb=$('pbody'); const z=G.opts.zoomVH; pb.querySelectorAll('[data-z]').forEach(b=>{ const m={240:270,300:370,370:540}; if(m[b.dataset.z]) b.dataset.z=m[b.dataset.z]; b.classList.toggle('on',+b.dataset.z===z); });
  const sp=[...pb.querySelectorAll('.opt')].find(o=>o.querySelector('[data-z]')); if(sp){ const s=sp.querySelector('span'); if(s) s.textContent='aktuell '+(z<=270?'Nah':z<=370?'Normal':'Weit'); } }catch(e){} };
