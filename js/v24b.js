// Lifetime 2.4 – Teil B: Menü-Umbau (Rucksack, Werken, Skills), Touch-Erreichbarkeit, Scroll-/Tap-Fix
'use strict';
const U24={pc:document.getElementById('pclose'),filt:'alle',drag:false,sx:0,sy:0,scr:{},flash:null};
const HOTN24=()=>(typeof HOT_N!=='undefined'?HOT_N:10);
// ---------- Kategorien ----------
const CH24=[['alle','Alle','wanderrucksack11'],['neu','Neu',null],['gear','Werkzeug','steinspitzhacke'],['block','Blöcke','erde'],['food','Essen','fleisch'],['book','Bücher','heft_schrauber1'],['moebel','Möbel','stuhl'],['mat','Material','bretter']];
function cat24(id){ const d=ITEMS[id]; if(!d) return 'mat'; if(d.type==='book'&&!d.bag11) return 'book'; if(d.bag11||d.type==='armor') return 'gear'; if(d.npc23||(d.tile&&TILES[d.tile]&&TILES[d.tile].npc23)) return 'moebel';
  let c='sonst'; try{ c=cat11(id); }catch(e){} if(c==='werkzeug'||c==='waffen'||c==='ruestung'||c==='munition') return 'gear'; if(c==='bloecke') return 'block'; if(c==='moebel'||c==='strom') return 'moebel'; if(c==='essen') return 'food'; return 'mat'; }
function isNew24(id){ const P=G.player; return !!(P&&P.new24&&P.new24[id]); }
function markNew24(id){ const P=G.player; if(!P||!id||id==='kronkorken') return; P.new24=P.new24||{}; P.new24[id]=Date.now(); }
// Neu aufgesammelt/hergestellt → markieren (nicht beim Umräumen aus Kisten)
const _addItem24=addItem; addItem=function(id,n,silent,noDrop){ const before=G.player?countItem(id):0; const r=_addItem24.apply(this,arguments); try{ if(G.player&&!UI.cont&&countItem(id)>before) markNew24(id); }catch(e){} return r; };
const _craft24=craft; craft=function(idx,times){ const P=G.player; const snap=P.inv.map(s=>s?s.id+':'+s.n:''); const r=_craft24.apply(this,arguments);
  try{ let slot=-1, id=null; P.inv.forEach((s,i)=>{ if(s&&(s.id+':'+s.n)!==snap[i]){ if(slot<0||!isNew24(id)){ slot=i; id=s.id; } markNew24(s.id); } }); if(slot>=0){ U24.flash={i:slot,id,t:Date.now()}; toast24(id,slot); } }catch(e){} return r; };
function toast24(id,slot){ let el=document.getElementById('toast24'); if(!el){ el=document.createElement('div'); el.id='toast24'; document.body.appendChild(el); }
  const where=slot<HOTN24()?`Schnellleiste Platz ${slot+1}`:'im Rucksack'; el.innerHTML=`${icon(id,28)}<div><b>${ITEMS[id].n}</b><small>hergestellt · ${where}</small></div><button data-show24="${id}">Zeigen</button>`; el.className='on'; clearTimeout(U24.tt); U24.tt=setTimeout(()=>{ el.className=''; },4200); }
document.addEventListener('click',ev=>{ const t=ev.target.closest&&ev.target.closest('[data-show24]'); if(!t) return; ev.stopPropagation(); const el=$('toast24'); if(el) el.className=''; UI.cont=null; UI.npc=null; U24.filt='neu'; UI.pick=null; UI.open('inv'); },true);
// ---------- Scroll-Positionen behalten + Wisch-vs-Tipp-Schutz ----------
function scrKey24(el,i){ const c=el.id||(el.classList.contains('scr24')?'scr24':String(el.className).split(' ')[0])||el.tagName; return (UI.cont?'cont':UI.npc?'npc':UI.tab)+'|'+c; }
function saveScr24(){ const pb=$('pbody'); if(!pb) return; const L=[pb,...pb.querySelectorAll('.scr24,.sk7l,.sk7m,.sk7r,#crlist11,.inv24side,.cr11tabs')]; L.forEach((el,i)=>{ if(el.scrollTop||el.scrollLeft) U24.scr[scrKey24(el,i)]=[el.scrollTop,el.scrollLeft]; else delete U24.scr[scrKey24(el,i)]; }); }
function loadScr24(){ const pb=$('pbody'); if(!pb) return; const L=[pb,...pb.querySelectorAll('.scr24,.sk7l,.sk7m,.sk7r,#crlist11,.inv24side,.cr11tabs')]; L.forEach((el,i)=>{ const v=U24.scr[scrKey24(el,i)]; if(v){ el.scrollTop=v[0]; el.scrollLeft=v[1]; } }); }
for(const k of ['renderPanel','renderInv','renderCraft','renderSkills','renderNPC']){ const f=UI[k]; if(typeof f!=='function') continue; UI[k]=function(){ U24.dep=(U24.dep||0)+1; if(U24.dep===1) saveScr24(); let r; try{ r=f.apply(UI,arguments); } finally{ U24.dep--; } try{ if(k==='renderInv'||(k==='renderPanel'&&UI.tab==='inv'&&!UI.cont&&!UI.npc)) inv24(); if(k==='renderCraft'||(k==='renderPanel'&&UI.tab==='craft'&&!UI.cont&&!UI.npc)) craft24(); if(k==='renderSkills'||(k==='renderPanel'&&UI.tab==='skills'&&!UI.cont&&!UI.npc)) skills24(); tabs24(); }catch(e){ console.warn(e); } loadScr24(); return r; }; }
// Tab-Wechsel setzt die Scrollposition bewusst zurück
document.addEventListener('click',ev=>{ const t=ev.target.closest&&ev.target.closest('[data-crcat],[data-f24],[data-sort24],[data-show24]'); if(!t) return; for(const k in U24.scr) if(!/cr11tabs/.test(k)) delete U24.scr[k]; const l=document.querySelector('#pbody .scr24'); if(l) l.scrollTop=0; },true);
document.addEventListener('input',ev=>{ if(ev.target&&ev.target.id==='crq11'){ delete U24.scr['craft|crlist11']; } },true);
document.addEventListener('click',ev=>{ const t=ev.target.closest&&ev.target.closest('#ptabs [data-t]'); if(t){ const pb=$('pbody'); if(pb) pb.scrollTop=0; } },true);
addEventListener('pointerdown',e=>{ if(!e.target.closest||!e.target.closest('#panel')) return; U24.drag=false; U24.sx=e.clientX; U24.sy=e.clientY; U24.pd=true; },true);
addEventListener('pointermove',e=>{ if(!U24.pd) return; if(Math.abs(e.clientX-U24.sx)>8||Math.abs(e.clientY-U24.sy)>8) U24.drag=true; },true);
addEventListener('pointerup',()=>{ U24.pd=false; },true); addEventListener('pointercancel',()=>{ U24.pd=false; U24.drag=true; },true);
addEventListener('scroll',e=>{ if(e.target&&e.target.closest&&e.target.closest('#panel')) U24.drag=true; },true);
document.addEventListener('click',ev=>{ if(!U24.drag) return; if(ev.target&&ev.target.closest&&ev.target.closest('#panel')){ ev.stopPropagation(); ev.preventDefault(); } U24.drag=false; },true);
// ---------- Tab-Leiste links mit Symbolen ----------
const TABIC24={inv:'wanderrucksack11',craft:'werkbank',skills:'heft_schrauber1',map:'karte',best:'knochen',home23:'melkschemel23',story:'tagebuch',menu:'fackel',opt:'werkbank',help:'heft_waidmann1',cont:'kiste',npc:null};
function tabs24(){ const pt=$('ptabs'); if(!pt) return; const pc=U24.pc||(U24.pc=$('pclose')); if(pc&&pt.lastElementChild!==pc) pt.appendChild(pc); for(const d of pt.querySelectorAll('[data-t]')){ if(d.querySelector('img')) continue; const k=d.dataset.t; let id=TABIC24[k]; if(id&&!ITEMS[id]) id=['beutel11','rucksack','kiste'].find(x=>ITEMS[x])||null; if(!id||!GFX.iconURL[id]) continue; d.insertAdjacentHTML('afterbegin',`<img src="${GFX.iconURL[id]}" class="tic24">`); } }
// ---------- Rucksack ----------
function inv24(){ const pb=$('pbody'); const row=pb.querySelector('.invrow'); if(!row||pb.querySelector('.inv24')) return; const P=G.player; pb.classList.add('fix24');
  const eq=row.querySelector('.eqcol'); const grid=row.querySelector('.grid'); const info=row.querySelector('.invinfo'); const cap=row.querySelector('.ci11'); if(!grid) return;
  const slots=[...grid.querySelectorAll('.slot')]; const n=HOTN24(); const cnt={}; let nn=0; for(const s of P.inv){ if(!s) continue; const c=cat24(s.id); cnt[c]=(cnt[c]||0)+1; if(isNew24(s.id)) nn++; } cnt.neu=nn;
  if(U24.filt==='neu'&&!nn) U24.filt='alle';
  const W=document.createElement('div'); W.className='inv24';
  let bar='<div class="fbar24">'; for(const [k,lab,ic] of CH24){ if(k!=='alle'&&k!=='neu'&&!cnt[k]) continue; if(k==='neu'&&!nn) continue; let im=ic&&ITEMS[ic]&&GFX.iconURL[ic]?ic:null; if(!im&&k!=='neu'){ const f=P.inv.find(x=>x&&cat24(x.id)===k&&GFX.iconURL[x.id]); if(f) im=f.id; } if(k==='neu'){ const f=P.inv.find(x=>x&&isNew24(x.id)); if(f) im=f.id; }
    bar+=`<button data-f24="${k}" class="${U24.filt===k?'on':''} ${k==='neu'?'neu24':''}"><span class="ci24">${im?`<img src="${GFX.iconURL[im]}">`:''}${k!=='alle'?`<i>${cnt[k]||0}</i>`:''}</span><span>${lab}</span></button>`; }
  bar+=`<button data-sort24="1" class="sort24"><b>⇅</b><span>Ordnen</span></button></div>`;
  const main=document.createElement('div'); main.className='inv24main'; main.innerHTML=bar+'<div class="hot24lab">Schnellleiste – Gegenstand antippen, dann einen Platz 1–10 antippen zum Ablegen</div>';
  const hot=document.createElement('div'); hot.className='hot24'; const scr=document.createElement('div'); scr.className='scr24 grid24'; let shown=0;
  slots.forEach(el=>{ const i=+el.dataset.i; const s=P.inv[i]; if(s&&isNew24(s.id)){ el.classList.add('new24'); el.insertAdjacentHTML('beforeend','<span class="nb24">NEU</span>'); } if(U24.flash&&U24.flash.i===i&&Date.now()-U24.flash.t<8000) el.classList.add('flash24');
    if(i<n){ hot.appendChild(el); return; } const ok=U24.filt==='alle'||(s&&(U24.filt==='neu'?isNew24(s.id):cat24(s.id)===U24.filt)); if(!ok) return; if(!s&&U24.filt!=='alle') return; scr.appendChild(el); shown++; });
  if(!shown) scr.insertAdjacentHTML('beforeend','<div class="info empty24">Keine Gegenstände in dieser Kategorie.</div>');
  main.appendChild(hot); main.appendChild(scr);
  const side=document.createElement('div'); side.className='inv24side';
  if(UI.pick||UI.eqSel){ if(info) side.appendChild(info); } else { if(eq) side.appendChild(eq); if(info){ const inf=[...info.querySelectorAll('.info')].pop(); if(inf) side.appendChild(inf); } }
  if(cap&&(UI.pick||UI.eqSel)) side.appendChild(cap);
  if(UI.pick||UI.eqSel){ for(const x of side.querySelectorAll('.info')) if(/^\s*Stufe \d/.test(x.textContent)) x.remove(); }
  W.appendChild(main); W.appendChild(side); row.replaceWith(W); pb.querySelectorAll(':scope > h3').forEach(h=>h.remove());
  try{ const pc=$('eqprev'); if(pc&&typeof heroPrev20==='function') heroPrev20(pc); }catch(e){}
  if(U24.flash&&Date.now()-U24.flash.t<8000){ const f=scr.querySelector('.flash24')||hot.querySelector('.flash24'); if(f&&f.parentNode===scr) setTimeout(()=>{ try{ f.scrollIntoView({block:'nearest'}); }catch(e){} },30); } }
document.addEventListener('click',ev=>{ const t=ev.target.closest&&ev.target.closest('[data-f24],[data-sort24]'); if(!t) return; ev.stopPropagation(); if(t.dataset.f24){ U24.filt=t.dataset.f24; const pb=$('pbody'); const s=pb&&pb.querySelector('.scr24'); if(s) s.scrollTop=0; delete U24.scr[Object.keys(U24.scr).find(k=>k.startsWith('inv|scr24'))]; } else sort24(); sfx('click'); UI.renderInv(); },true);
// NEU-Markierung verschwindet beim Antippen
const _slotTap24=UI.slotTap; UI.slotTap=function(i,src){ try{ const P=G.player; const s=src==='p'&&P.inv[i]; if(s&&P.new24&&P.new24[s.id]){ delete P.new24[s.id]; } }catch(e){} return _slotTap24.apply(UI,arguments); };
function sort24(){ const P=G.player; const n=HOTN24(); const ord=['gear','food','book','block','moebel','mat']; const rest=P.inv.slice(n).filter(Boolean);
  const m=[]; for(const s of rest){ const st=(ITEMS[s.id]&&ITEMS[s.id].st)||99; const o=m.find(x=>x.id===s.id&&x.n<st&&!s.dur&&!x.dur&&Object.keys(s).length===2&&Object.keys(x).length===2); if(o){ const add=Math.min(st-o.n,s.n); o.n+=add; s.n-=add; if(s.n>0) m.push(s); } else m.push(s); }
  m.sort((a,b)=>{ const ca=ord.indexOf(cat24(a.id)), cb=ord.indexOf(cat24(b.id)); if(ca!==cb) return ca-cb; if(isNew24(a.id)!==isNew24(b.id)) return isNew24(a.id)?-1:1; return (ITEMS[a.id].n||'').localeCompare(ITEMS[b.id].n||'','de'); });
  for(let i=n;i<P.inv.length;i++) P.inv[i]=m[i-n]||null; UI.pick=null; msg('Rucksack sortiert.','#b9f6ca'); }
// ---------- Werken ----------
function craft24(){ const pb=$('pbody'); if(!pb.querySelector('.cr11top')||pb.querySelector('.cr24')) return; pb.classList.add('fix24');
  const top=pb.querySelector('.cr11top'), tabs=pb.querySelector('.cr11tabs'), list=$('crlist11'); const near=[...pb.children].find(e=>e.classList&&e.classList.contains('info'));
  const head=document.createElement('div'); head.className='cr24'; const lab=top.querySelector('label'); if(lab){ lab.classList.add('ok24'); if(UI.crOk) lab.classList.add('on'); lab.lastChild.textContent=' Nur herstellbare'; }
  head.appendChild(top); head.appendChild(tabs); if(near){ near.classList.add('near24'); head.appendChild(near); } pb.insertBefore(head,pb.firstChild); if(list) list.classList.add('scr24');
  const cb=$('crok11'); if(cb) cb.addEventListener('change',()=>{ lab.classList.toggle('on',cb.checked); }); }
// ---------- Skills ----------
function skills24(){ const pb=$('pbody'); if(pb.querySelector('.sk7')) pb.classList.add('fix24','sk24'); }
// Skills/Panel: nach Kauf kurz bestätigen statt springen
document.addEventListener('click',ev=>{ const t=ev.target.closest&&ev.target.closest('button.buy,[data-perk],[data-attr]'); if(!t) return; setTimeout(()=>{ const c=document.querySelector('#pbody .pcard.on'); if(c){ c.classList.add('ok24'); setTimeout(()=>c.classList.remove('ok24'),600); } },0); });
// Sonst: pbody normal scrollbar (Karte, Bestiarium, Tagebuch, NPC, Kiste …)
const _renderPanel24b=UI.renderPanel; UI.renderPanel=function(){ const pb=$('pbody'); if(!U24.dep) saveScr24(); U24.dep=(U24.dep||0)+1; if(pb) pb.classList.remove('fix24','sk24'); try{ return _renderPanel24b.apply(UI,arguments); } finally{ U24.dep--; if(!U24.dep) loadScr24(); } };
// ---------- Stil ----------
(function(){ const s=document.createElement('style'); s.textContent=`
#panel.hide{display:none!important}#panel{left:2px!important;top:2px!important;transform:none!important;width:calc(100vw - 4px)!important;height:calc(100vh - 4px)!important;max-width:none!important;max-height:none!important;border-width:9px!important;display:grid!important;grid-template-columns:104px minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:0 8px;padding-left:env(safe-area-inset-left)!important;padding-right:env(safe-area-inset-right)!important}
#ptabs{grid-column:1;grid-row:1;display:grid!important;grid-template-columns:50px 50px;grid-auto-rows:50px;gap:4px!important;margin:0!important;padding:0!important;overflow-y:auto;overscroll-behavior:contain;align-content:start}
#ptabs div{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:2px 1px!important;font-size:8.5px!important;letter-spacing:0!important;text-transform:none!important;line-height:1;border-radius:3px!important;text-align:center;overflow:hidden;white-space:nowrap}
#ptabs div .tic24{width:26px;height:26px;image-rendering:pixelated;flex:0 0 26px;filter:drop-shadow(0 1px 0 #000)}
#pclose{position:static!important;width:50px!important;height:50px!important;font-size:18px!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;line-height:1}
#pclose::after{content:'Schließen';font-size:8.5px;margin-top:2px}
#pbody{grid-column:2;grid-row:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;border-top:none!important;padding:2px 2px 2px 0!important}
#pbody.fix24{overflow:hidden;display:flex;flex-direction:column}
.cr11tabs{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;overflow-y:hidden!important;touch-action:pan-x;overscroll-behavior:contain;scrollbar-width:none;-webkit-mask-image:linear-gradient(90deg,#000 0,#000 calc(100% - 28px),transparent);mask-image:linear-gradient(90deg,#000 0,#000 calc(100% - 28px),transparent);padding-right:24px!important}.cr11tabs::-webkit-scrollbar{display:none}.cr11tabs button{flex:0 0 auto;min-height:44px!important;height:44px!important}.scr24{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;min-height:0}
#panel button,#panel .eqslot{min-height:40px}
/* Rucksack */
.inv24{display:grid;grid-template-columns:minmax(0,1fr) 156px;gap:8px;height:100%;min-height:0}
.inv24main{display:flex;flex-direction:column;min-height:0;gap:4px}
.fbar24{display:flex;gap:3px;overflow-x:auto;overscroll-behavior:contain;touch-action:pan-x;flex:0 0 auto;padding-bottom:2px}
.fbar24 button{flex:0 0 auto;min-width:44px;height:44px;padding:2px 3px!important;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:9.5px!important;line-height:1}
.fbar24 button img{width:20px;height:20px;image-rendering:pixelated}
.fbar24 .ci24{position:relative;display:block;height:20px}.fbar24 button i{font-style:normal;position:absolute;right:-9px;top:-4px;background:#2a1a10;border:1px solid #8a6a40;border-radius:6px;font-size:8px;padding:0 2px;line-height:10px;color:#f0d8a0}.fbar24 .neu24 i{background:#e8a020;color:#2a1608;border-color:#ffd54a}
.fbar24 button.on{outline:2px solid #ffd27a;outline-offset:-2px;color:#ffe9a8}
.fbar24 .neu24{color:#ffe14a}.fbar24 .neu24 b{font-size:11px;text-shadow:0 0 6px rgba(255,200,40,.8)}
.fbar24 .sort24{margin-left:auto}.fbar24 .sort24 b{font-size:16px}
.hot24lab{font-size:9.5px;opacity:.65;flex:0 0 auto}
.hot24,.grid24{display:grid;grid-template-columns:repeat(auto-fill,43px);gap:2px;align-content:start}
.hot24{flex:0 0 auto;padding-bottom:4px;border-bottom:1px solid rgba(255,210,150,.18)}
.grid24{flex:1 1 auto}
.inv24 .slot{width:43px!important;height:43px!important}.inv24 .slot img{width:32px!important;height:32px!important}
.slot.new24{box-shadow:0 0 0 2px #ffd54a,0 0 10px 2px rgba(255,200,40,.75)!important}
.slot .nb24{position:absolute;right:-2px;top:-3px;background:#e8a020;color:#2a1608;font:bold 8px sans-serif;padding:1px 3px;border-radius:3px;box-shadow:0 1px 0 #000;pointer-events:none}
.slot.flash24{animation:flash24 .7s ease-in-out 5}
@keyframes flash24{50%{transform:scale(1.14);box-shadow:0 0 0 3px #fff,0 0 16px 6px rgba(255,220,80,.9)}}
.inv24side>*{flex-shrink:0}.inv24side{touch-action:pan-y;overflow-y:auto;overscroll-behavior:contain;min-height:0;display:flex;flex-direction:column;gap:6px}
.inv24side .eqcol{width:auto!important}.inv24side .eqtop{display:flex;gap:6px}.inv24side .eqgrid{display:grid;grid-template-columns:repeat(2,44px);gap:3px}.inv24side .eqslot{width:44px!important;height:44px!important}
.inv24side canvas#eqprev{width:58px!important;height:96px!important}
.inv24side .info{white-space:normal!important;word-break:break-word;font-size:11px!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important}.inv24side h3{font-size:13px!important;margin:2px 0!important}
.inv24side .btnrow{display:flex;flex-direction:column;gap:5px}.inv24side .btnrow button{width:100%;min-height:44px}
.empty24{grid-column:1/-1}
/* Werken */
.cr24{flex:0 0 auto;display:flex;flex-direction:column;gap:4px;padding-bottom:4px;border-bottom:1px solid rgba(255,210,150,.18)}
.cr24 .cr11top{display:flex;gap:6px;align-items:center}.cr24 #crq11{flex:1;height:40px;font-size:14px}
.cr24 label.ok24{display:flex;align-items:center;gap:4px;height:40px;padding:0 10px;background:rgba(0,0,0,.3);border:1px solid rgba(255,210,150,.3);border-radius:4px;font-size:12px;white-space:nowrap}
.cr24 label.ok24.on{outline:2px solid #ffd27a;color:#ffe9a8}.cr24 label.ok24 input{width:20px;height:20px}
.cr24 .cr11tabs{display:flex;flex-wrap:nowrap!important;overflow-x:auto;gap:3px;touch-action:pan-x;overscroll-behavior:contain}
.cr24 .cr11tabs button{flex:0 0 auto;min-height:38px!important;height:38px;font-size:11px!important}
.cr24 .near24{margin:0!important;padding:2px 6px!important;font-size:10px!important;opacity:.8;height:auto!important;min-height:0!important}.cr24 .cr11top label{padding:0 10px!important}.cr24 .cr11top{height:42px}
#crlist11.scr24{flex:1 1 auto}
#crlist11 .rec{min-height:46px;padding:2px 6px!important;margin:0 0 2px!important}#crlist11 .rec button{min-height:42px;margin:0!important;padding:4px 12px!important}
/* Skills */
#pbody.sk24 .sk7{height:100%;display:flex;flex-direction:column}#pbody.sk24 .sk7body{flex:1;min-height:0}
#pbody.sk24 .sk7l,#pbody.sk24 .sk7m,#pbody.sk24 .sk7r{overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;max-height:100%;min-height:0}
#pbody.sk24 .skcat{min-height:44px}#pbody.sk24 button.buy{min-height:44px}
.pcard.ok24{animation:ok24 .6s}@keyframes ok24{40%{box-shadow:0 0 0 3px #9be29b,0 0 14px 4px rgba(120,255,120,.6)}}
/* Hergestellt-Hinweis */
#toast24{position:fixed;left:50%;bottom:-80px;transform:translateX(-50%);z-index:60;display:flex;align-items:center;gap:8px;background:rgba(24,16,10,.94);border:2px solid #b88a50;border-radius:6px;padding:4px 6px 4px 8px;color:#f0e0c0;transition:bottom .25s;box-shadow:0 4px 18px rgba(0,0,0,.7)}
#toast24.on{bottom:12px}#toast24 small{display:block;font-size:10px;opacity:.75}#toast24 img{image-rendering:pixelated}#toast24 button{min-height:44px;min-width:64px}
/* HUD: Touch-Flächen mind. 44 px */
html:not(.uisz-lg):not(.uisz-xl) #hot .slot,#hot .slot{width:40px!important;height:40px!important;border-width:2px!important}
html:not(.uisz-lg):not(.uisz-xl) #hot .slot img,#hot .slot img{width:30px!important;height:30px!important}
html:not(.uisz-lg):not(.uisz-xl) #hot .slot .n{font-size:10px!important}html:not(.uisz-lg):not(.uisz-xl) #hot .slot .k{font-size:9px!important}
#hot{gap:4px!important}
#hot .slot::after,.tbtn::after,#mm-in::after,#mm-out::after{content:'';position:absolute;inset:-3px}
.tbtn{width:44px!important;height:44px!important;font-size:20px!important;position:relative}
#mm-in,#mm-out{width:40px!important;height:40px!important;font-size:20px!important;line-height:40px!important;position:relative}
#mmz{left:-46px!important;top:2px!important;gap:4px!important;display:flex!important;flex-direction:column!important}
`; document.head.appendChild(s); })();
