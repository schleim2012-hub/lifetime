// Lifetime 2.5 – Teil D: 3D-Modus für Datenbrillen (Rokid Max 2 u. ä.) – Side-by-Side mit echter Ebenen-Parallaxe
'use strict';
const SBS25={lv:+(localStorage.getItem('lifetime_sbs25')||0)||0, eye:0, D:[0,4,7,11], names:['Aus','Sanft','Mittel','Stark'], L:null, R:null, wrapL:null, wrapR:null, mo:null, tm:0, act:false};
function sbsOn25(){ return SBS25.lv>0&&G.state==='play'&&!!G.w; }
// Verschiebung je Ebene: f>0 hinter der Bildebene (Himmel, Ferne), f<0 davor (Figuren, Effekte). Nur das rechte Auge wird verschoben.
function sbsShift25(f){ return SBS25.eye===1?Math.round(SBS25.D[SBS25.lv]*f):0; }
function sbsWrap25(name,f,stretch){ const o=window[name]; if(typeof o!=='function') return; window[name]=function(){ const d=SBS25.eye?sbsShift25(f):0; if(!d) return o.apply(this,arguments); ctx.save();
    if(stretch){ const W=G.VW; ctx.translate(W/2+d,0); ctx.scale(1+2*Math.abs(d)/W+0.01,1); ctx.translate(-W/2,0); } else ctx.translate(d,0);
    try{ return o.apply(this,arguments); } finally{ ctx.restore(); } }; }
// Ebenen: Ferne/Himmel → Mittel-Parallaxe → Spielebene (0) → Figuren → Vordergrund/Effekte
sbsWrap25('skyExtras',0.45,false);      // Sterne, Sternschnuppen, Mond (+ Hintergrund-Verschiebung = ganz hinten)
sbsWrap25('drawBackground',0.6,true);   // Himmel, Berge, Silhouetten
sbsWrap25('drawEnt',-0.25,false); sbsWrap25('drawPlayer',-0.25,false); sbsWrap25('drawDrops',-0.15,false); sbsWrap25('drawProj',-0.35,false);
sbsWrap25('drawParts',-0.5,false);
function off25(){ const c=document.createElement('canvas'); return {cv:c,g:c.getContext('2d')}; }
// Was beim Zeichnen weiterläuft, darf im zweiten Durchgang nicht doppelt laufen → Kopien
function snap25(){ const S=[]; const cp=a=>a.map(o=>o&&typeof o==='object'?Object.assign({},o):o); const take=(obj,k)=>{ if(obj&&Array.isArray(obj[k])){ S.push([obj,k,obj[k]]); obj[k]=cp(obj[k]); } };
  try{ take(V09,'deaths'); take(V09,'heads'); }catch(e){} try{ take(D20,'motes'); take(D20,'flash'); }catch(e){} take(G,'shoot'); return S; }
function unsnap25(S){ for(const [o,k,v] of S) o[k]=v; }
const _render25d=render; render=function(){ if(!sbsOn25()){ if(SBS25.act) sbsOff25(); return _render25d(); }
  if(!SBS25.act) sbsStart25(); const W=G.VW, H=G.VH; if(cv.width!==W*2||cv.height!==H){ cv.width=W*2; cv.height=H; }
  for(const k of ['L','R']){ if(!SBS25[k]) SBS25[k]=off25(); const o=SBS25[k]; if(o.cv.width!==W||o.cv.height!==H){ o.cv.width=W; o.cv.height=H; } }
  const main=ctx, sh=G.cam.shake||0; const sx=sh?Math.round((Math.random()-0.5)*sh):0, sy=sh?Math.round((Math.random()-0.5)*sh):0; G.cam.shake=0; let snaps=null;
  try{ for(const k of ['L','R']){ const o=SBS25[k]; SBS25.eye=k==='L'?-1:1; ctx=o.g; ctx.setTransform(1,0,0,1,0,0); ctx.imageSmoothingEnabled=false; ctx.fillStyle='#000'; ctx.fillRect(0,0,W,H); ctx.save(); ctx.translate(sx,sy);
      if(k==='R') snaps=snap25(); try{ _render25d(); } finally{ ctx.restore(); if(snaps){ unsnap25(snaps); snaps=null; } } } }
  finally{ ctx=main; SBS25.eye=0; G.cam.shake=sh; }
  ctx.setTransform(1,0,0,1,0,0); ctx.imageSmoothingEnabled=false; ctx.drawImage(SBS25.L.cv,0,0); ctx.drawImage(SBS25.R.cv,W,0); };
// Tippen: beide Bildhälften zeigen dieselbe Welt
const _s2w25=screenToWorld; screenToWorld=function(cx,cy){ if(!SBS25.act) return _s2w25(cx,cy); const r=cv.getBoundingClientRect(); const fx=((cx-r.left)/r.width*2)%1; return {x:fx*G.VW+G.cam.x, y:(cy-r.top)/r.height*G.VH+G.cam.y}; };
// HUD & Menüs: links gestaucht (bleibt bedienbar), rechts als Live-Kopie
(function(){ const s=document.createElement('style'); s.textContent=`
#sbsL25,#sbsR25{position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none}
:where(#sbsL25)>*{pointer-events:auto}
html.sbs25 #sbsL25{transform:scaleX(.5);transform-origin:0 0}
html.sbs25 #sbsR25{transform:translateX(50vw) scaleX(.5);transform-origin:0 0;display:block}
#sbsR25{display:none;z-index:2147483000}#sbsR25 *{animation:none!important;transition:none!important;pointer-events:none!important}
html.sbs25 #c{width:100vw!important;height:100vh!important}
#sbs25{flex-wrap:wrap!important}.sbs25row{display:inline-flex!important;flex-direction:row!important;gap:6px;align-items:center;margin-left:8px}.sbs25row button{margin:0!important}.sbs25row button.on{outline:2px solid #ffd27a}.sbs25hint{display:block;flex-basis:100%;width:100%;opacity:.8;margin-top:4px}`; document.head.appendChild(s); })();
function sbsMove25(el){ if(!el||el.nodeType!==1||el.id==='c'||el.id==='sbsL25'||el.id==='sbsR25'||/^(SCRIPT|STYLE|LINK)$/.test(el.tagName)) return; SBS25.wrapL.appendChild(el); }
function sbsStart25(){ SBS25.act=true; if(!SBS25.wrapL){ const L=document.createElement('div'); L.id='sbsL25'; const R=document.createElement('div'); R.id='sbsR25'; document.body.appendChild(L); document.body.appendChild(R); SBS25.wrapL=L; SBS25.wrapR=R; }
  for(const el of [...document.body.children]) sbsMove25(el);
  SBS25.mo=new MutationObserver(ms=>{ for(const m of ms) for(const n of m.addedNodes) if(n.parentNode===document.body) sbsMove25(n); }); SBS25.mo.observe(document.body,{childList:true});
  document.documentElement.classList.add('sbs25'); clearInterval(SBS25.tm); SBS25.tm=setInterval(sbsMirror25,90); }
function sbsOff25(){ SBS25.act=false; clearInterval(SBS25.tm); try{ SBS25.mo&&SBS25.mo.disconnect(); }catch(e){} document.documentElement.classList.remove('sbs25'); if(SBS25.wrapR) SBS25.wrapR.replaceChildren();
  if(SBS25.wrapL){ for(const el of [...SBS25.wrapL.children]) document.body.insertBefore(el,SBS25.wrapL); } try{ resize(); }catch(e){} }
function sbsMirror25(){ if(!SBS25.act) return; const L=SBS25.wrapL, R=SBS25.wrapR; const out=[];
  for(const el of L.children){ if(el.classList.contains('hide')) continue; const cs=getComputedStyle(el); if(cs.display==='none'||cs.visibility==='hidden') continue; const c=el.cloneNode(true);
    const a=el.querySelectorAll('canvas'), b=c.querySelectorAll('canvas'); for(let i=0;i<a.length&&i<b.length;i++){ try{ b[i].width=a[i].width; b[i].height=a[i].height; b[i].getContext('2d').drawImage(a[i],0,0); }catch(e){} }
    if(el.scrollTop||el.scrollLeft){ c.dataset.st=el.scrollTop; } out.push([el,c]); }
  R.replaceChildren(...out.map(x=>x[1]));
  // Scroll-Positionen (z. B. Rucksack-Liste) übernehmen
  for(const [el,c] of out){ const a=el.querySelectorAll('*'), b=c.querySelectorAll('*'); if(a.length!==b.length) continue; for(let i=0;i<a.length;i++){ if(a[i].scrollTop) b[i].scrollTop=a[i].scrollTop; if(a[i].scrollLeft) b[i].scrollLeft=a[i].scrollLeft; } } }
// Optionen
function sbsSet25(lv){ SBS25.lv=Math.max(0,Math.min(3,lv|0)); localStorage.setItem('lifetime_sbs25',String(SBS25.lv)); if(!SBS25.lv&&SBS25.act) sbsOff25(); }
const _renderOpt25=UI.renderOpt; UI.renderOpt=function(){ _renderOpt25.apply(UI,arguments); try{ const b=$('pbody'); const d=document.createElement('div'); d.className='opt'; d.id='sbs25';
  d.innerHTML=`3D-Modus (Rokid Max 2 · SBS) <span class="sbs25row">${SBS25.names.map((n,i)=>`<button data-sbs25="${i}" class="${SBS25.lv===i?'on':''}">${n}</button>`).join('')}</span><small class="sbs25hint">Brille auf 3D/SBS stellen. Himmel und Ferne liegen hinten, Figuren und Effekte kommen nach vorn. Bedienen weiter am Handy (linke Bildhälfte).</small>`;
  const n=$('neon221'); if(n&&n.parentNode) n.parentNode.insertBefore(d,n.nextSibling); else b.appendChild(d); }catch(e){} };
document.addEventListener('click',e=>{ const t=e.target&&e.target.closest&&e.target.closest('[data-sbs25]'); if(!t) return; sbsSet25(+t.dataset.sbs25); try{ sfx('click'); }catch(err){} try{ UI.renderPanel(); }catch(err){} });
// Anleitung: Neu in 2.5 + Version
const _renderHelp25=UI.renderHelp; UI.renderHelp=function(){ _renderHelp25.apply(UI,arguments); try{ const b=$('pbody'); const d=document.createElement('div'); d.className='info';
  d.innerHTML=`<b>Neu in 2.5:</b> Schlankere Anzeige oben links und rechts. Bei <b>allen Händlern</b> gibt es jetzt Kaufen, Verkaufen und Rückkauf.<br>
  <b>Giftmopp:</b> Wer getroffen wird, wird vergiftet – und am Boden bleibt eine giftgrüne Pfütze, die ein paar Sekunden ätzt und nachts leuchtet. Viele Gegenstände haben neue, detailliertere Bilder.<br>
  <b>NEU</b> steht nur noch an Dingen, die du zum ersten Mal hast oder frisch hergestellt hast – nach dem ersten Anschauen ist es weg.<br>
  <b>Kriecher</b> robben jetzt richtig über den Boden. Figuren bewegen sich flüssiger, Treffer sprühen Funken. Nachts verliert der Glibber leuchtenden Schleim, und Kotze leuchtet (mit der Neon-Option).<br>
  <b>Klang:</b> Die Kettensäge knattert wie ein echter Zweitakter, Treffer, Hiebe, Werkzeug, Gift und Schleim klingen satter.<br>
  <b>3D-Modus</b> für Datenbrillen wie die Rokid Max 2 (Optionen → 3D-Modus): Side-by-Side mit Tiefe Sanft, Mittel oder Stark.`;
  b.appendChild(d); }catch(e){ console.warn(e); } };
try{ $('tver').textContent='Version 2.5'; }catch(e){}
