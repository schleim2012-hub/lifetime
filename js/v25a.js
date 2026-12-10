// Lifetime 2.5 – HUD kompakter, Laden für alle Händler, neue Icons, NEU nur beim ersten Mal, Giftmopp mit Gift-Pfützen, Portraits
'use strict';
const V25={pud:[],ver:'2.5'};
// ---------- 1) Neue Icons (art-src/v25/make25.py) ----------
(function(){ if(typeof ARTICO25==='undefined') return; const mk=u=>{ const i=new Image(); i.src=u; return i; };
  for(const k in ARTICO25.icons){ if(!ITEMS[k]) continue; ART.icons[k]=ARTICO25.icons[k]; ARTI.icons[k]=mk(ARTICO25.icons16[k]); try{ if(typeof ICO10!=='undefined') delete ICO10[k]; if(typeof ICO111!=='undefined') delete ICO111[k]; }catch(e){} }
  const go=()=>{ try{ applyArtIcons(); if(G.player&&UI.refreshHot) UI.refreshHot(); }catch(e){} };
  setTimeout(go,900); setTimeout(go,2600); setTimeout(go,7000); })();

// ---------- 2) HUD ca. 12 % kompakter, Trefferflächen bleiben groß ----------
(function(){ const s=document.createElement('style'); s.id='hud25'; s.textContent=`
#hotwrap{transform:scale(.88);transform-origin:top left}
#rightcol{transform:scale(.88);transform-origin:top right}
#topr .tbtn{position:relative}#topr .tbtn::after{content:'';position:absolute;inset:-6px}
#mmz button{position:relative}#mmz button::after{content:'';position:absolute;inset:-6px}`; document.head.appendChild(s); })();

// ---------- 3) Laden: Kaufen | Verkaufen | Rückkauf bei ALLEN Händlern ----------
const _renderNPC25=UI.renderNPC; UI.renderNPC=function(){ _renderNPC25.apply(UI,arguments); try{ const n=UI.npc; if(!n||!UI.npcTrade) return; const d=NPCS[n.t]; if(!d||!d.trade) return; if(document.querySelector('#pbody .shop23')) return; shop23(n,d); }catch(e){ console.warn('shop25',e); } };

// ---------- 4) NEU-Marker: nur beim ersten Mal oder frisch hergestellt ----------
function seen25init(P){ if(!P||P.seen25) return; P.seen25={}; for(const s of P.inv||[]) if(s&&s.id) P.seen25[s.id]=1; const e=P.equip||{}; for(const k in e) if(e[k]) P.seen25[e[k]]=1; P.new24={}; }
const _markNew25=markNew24; markNew24=function(id){ const P=G.player; if(!P||!id) return; seen25init(P); if(P.seen25[id]&&!V25.craft) return; P.seen25[id]=1; return _markNew25(id); };
const _craft25=craft; craft=function(){ V25.craft=1; try{ return _craft25.apply(this,arguments); } finally{ V25.craft=0; } };
function clearNew25(){ const P=G.player; if(P&&P.new24&&Object.keys(P.new24).length){ P.new24={}; try{ UI.refreshHot&&UI.refreshHot(); }catch(e){} } }
const _uiClose25=UI.close; UI.close=function(){ const wasInv=UI.tab==='inv'&&!UI.cont&&!UI.npc&&!$('panel').classList.contains('hide'); const r=_uiClose25.apply(UI,arguments); if(wasInv) clearNew25(); return r; };
const _renderPanel25=UI.renderPanel; UI.renderPanel=function(){ const prev=V25.lastTab; const cur=UI.cont?'cont':UI.npc?'npc':UI.tab; V25.lastTab=cur; if(prev==='inv'&&cur!=='inv') clearNew25(); return _renderPanel25.apply(UI,arguments); };
setInterval(()=>{ try{ if(G.player) seen25init(G.player); }catch(e){} },400);

// ---------- 5) Giftmopp: vergiftet + leuchtende Gift-Pfützen (~5 s) ----------
try{ if(ITEMS.giftmopp){ ITEMS.giftmopp.desc='Vergiftet Getroffene und hinterlässt giftgrüne Pfützen, die ein paar Sekunden lang ätzen. Nachts leuchten sie.'; } }catch(e){}
function groundY25(px,py){ let tx=Math.floor(px/T), ty=Math.floor(py/T); for(let i=0;i<6;i++){ if(solidAt(tx,ty+1)&&!solidAt(tx,ty)) return (ty+1)*T; if(solidAt(tx,ty)) ty--; else ty++; } return null; }
function addPud25(px,py){ const gy=groundY25(px,py); if(gy==null) return; const L=V25.pud; for(const q of L) if(Math.abs(q.x-px)<10&&q.y===gy){ q.t=5; q.w=Math.min(34,q.w+4); return; } L.push({x:px,y:gy,w:18+Math.random()*8,t:5,ph:Math.random()*6}); if(L.length>14) L.shift(); }
function poison25(e,bx,by){ e.dot8={t:4,dps:7,col:'#7cff5a'}; for(let i=0;i<10;i++) G.parts.push({x:bx,y:by,vx:(Math.random()-0.5)*120,vy:-40-Math.random()*90,life:0.6+Math.random()*0.5,col:i%3?'#7cff5a':'#d8ff6a',sz:i%4?1:2,grav:420,light:0.45}); }
const _hurtMob25=hurtMob; hurtMob=function(e,dmg,src,kb){ const r=_hurtMob25.apply(this,arguments); try{ const P=G.player; if(P&&src===P&&!V25.inPsn&&e&&e.kind==='mob'&&heldItem()==='giftmopp'&&!(e.dot8&&e.dot8.t>3.6)){ const bx=e.x+e.w/2, by=e.y+e.h*0.5; poison25(e,bx,by); addPud25(bx,e.y+e.h-2); try{ sfx('gift25'); }catch(_){} } }catch(err){} return r; };
const _foeFx25=foeFx8; foeFx8=function(dt){ V25.inPsn=1; try{ return _foeFx25.apply(this,arguments); } finally{ V25.inPsn=0; } };
function pudTick25(dt){ const L=V25.pud; for(let i=L.length-1;i>=0;i--){ const q=L[i]; q.t-=dt; q.ph+=dt; if(q.t<=0){ L.splice(i,1); continue; }
   q.hit=(q.hit||0)-dt; if(q.hit<=0){ q.hit=0.35; for(const e of G.ents){ if(e.dead||e.kind!=='mob') continue; const md=MOBS[e.t]; if(md&&md.fly) continue; if(e.x+e.w>q.x-q.w/2&&e.x<q.x+q.w/2&&Math.abs(e.y+e.h-q.y)<6){ V25.inPsn=1; try{ hurtMob(e,2,G.player,0); }finally{ V25.inPsn=0; } if(!(e.dot8&&e.dot8.t>2)) e.dot8={t:2.5,dps:5,col:'#7cff5a'}; } } }
   if(Math.random()<dt*5) G.parts.push({x:q.x+(Math.random()-0.5)*q.w*0.8,y:q.y-1,vx:(Math.random()-0.5)*8,vy:-12-Math.random()*16,life:0.7,col:Math.random()<0.5?'#7cff5a':'#c8ff6a',sz:1,light:0.4}); } }
const _update25=update; update=function(dt){ _update25(dt); try{ if(G.state==='play'&&!G.paused&&V25.pud.length) pudTick25(dt); }catch(e){ if(!V25.e1){ V25.e1=1; console.warn('pud25',e); } } };
function pudDraw25(v,glow){ const L=V25.pud; if(!L.length||!v) return; const ox=v.ox!=null?v.ox:-Math.round(G.cam.x), oy=v.oy!=null?v.oy:-Math.round(G.cam.y); const n=(typeof night221==='function')?night221():0; const neon=!(typeof NEON221!=='undefined')||NEON221.on;
  ctx.save(); if(glow){ ctx.globalCompositeOperation='lighter'; }
  for(const q of L){ const f=Math.min(1,q.t/1.3)*Math.min(1,(5-q.t)/0.15+0.2); const x=Math.round(q.x+ox), y=Math.round(q.y+oy), w=q.w;
    if(!glow){ ctx.globalAlpha=0.85*f; ctx.fillStyle='#2f8a1a'; ctx.beginPath(); ctx.ellipse(x,y-1,w/2,2.6,0,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#7cff5a'; ctx.beginPath(); ctx.ellipse(x-1,y-1.5,w/2-3,1.5,0,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#e6ffb0'; ctx.fillRect(x-w/4,y-3,2,1); ctx.fillRect(x+w/6,y-2,1,1);
      const b=(q.ph*2.3)%1; ctx.globalAlpha=f*(1-b); ctx.strokeStyle='#c8ff6a'; ctx.lineWidth=1; ctx.beginPath(); ctx.arc(x+Math.sin(q.ph*3)*w*0.25,y-2-b*5,1+b*1.5,0,Math.PI*2); ctx.stroke(); }
    else { const k=(neon?0.25+0.75*n:0.2+0.2*n)*f*(0.85+0.15*Math.sin(q.ph*4)); if(k<0.03) continue; const s=neonSpr221('#7cff5a'); ctx.globalAlpha=Math.min(0.9,k*0.9); ctx.drawImage(s,x-w*0.9,y-w*0.55,w*1.8,w*0.9); ctx.globalAlpha=Math.min(0.6,k*0.55); ctx.drawImage(s,x-w*1.6,y-w*1.2,w*3.2,w*1.6); } }
  ctx.restore(); }
const _drawLight25=drawLight; drawLight=function(v){ try{ pudDraw25(v,false); }catch(e){} const r=_drawLight25.apply(this,arguments); try{ pudDraw25(v,true); }catch(e){} return r; };

// ---------- 6) Portraits: Tipp-Box mit detailliertem Spielerbild ----------
function playerPort25(){ const P=G.player; if(!P||typeof PORT25==='undefined') return ART.port.player; try{ const L=heroLook9(P); if(L.mask) return PORT25.player_mask; if(L.hat==='helm') return PORT25.player_helm; if(L.hat) return PORT25.player_hat; }catch(e){} return PORT25['player_h'+Math.max(0,Math.min(4,P.hair9|0))]||PORT25.player_h0; }
(function(){ const s=document.createElement('style'); s.textContent=`#rpg12 .por.p25{width:56px!important;height:56px!important;align-items:center!important}#rpg12 .por.p25 canvas{display:none!important}#rpg12 .por img.por25{width:50px;height:50px;image-rendering:auto;display:block}`; document.head.appendChild(s); })();
const _storyNext25=storyNext12; storyNext12=function(){ const r=_storyNext25.apply(this,arguments); try{ const p=V12.cur, por=document.querySelector('#rpg12 .por'); if(!por) return r; let img=por.querySelector('img.por25'); const src=p&&p.por?(p.por==='player'?playerPort25():(ART.port[p.por]||null)):null;
  if(src){ if(!img){ img=document.createElement('img'); img.className='por25'; por.appendChild(img); } img.src=src; por.classList.add('p25'); } else { if(img) img.remove(); por.classList.remove('p25'); } }catch(e){} return r; };
// Dialog-Portrait des Spielers (z. B. im Menü) passt sich dem Aussehen an
setInterval(()=>{ try{ if(G.player&&typeof PORT25!=='undefined') ART.port.player=playerPort25(); }catch(e){} },1500);
