// Lifetime 2.1 – Teil C: Vollbildkarte mit Zoom/Verschieben, Markierungen für Bauwerke
'use strict';
const MAP21={s:3,cx:0,cy:0,base:null,ptr:new Map(),pd:0};
(function(){ const st=document.createElement('style'); st.textContent=`#map21{position:fixed;inset:0;z-index:60;background:#05070c;display:none;touch-action:none}
#map21 canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}
#map21 .mb{position:absolute;display:flex;gap:6px;z-index:2} #map21 .mb.r{top:10px;right:12px} #map21 .mb.l{top:10px;left:12px;font:700 13px system-ui,sans-serif;color:#f0e6c8;text-shadow:0 1px 2px #000;align-items:center}
#map21 button{min-width:40px;height:40px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(20,24,36,.82);color:#fff;font:700 18px system-ui,sans-serif;padding:0 10px}
#map21 .leg{position:absolute;left:12px;bottom:10px;font:600 11px system-ui,sans-serif;color:#cfd6e8;background:rgba(10,12,20,.7);padding:5px 9px;border-radius:8px;display:flex;gap:12px;flex-wrap:wrap;max-width:70%}
#map21 .leg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:4px;vertical-align:-1px}`; document.head.appendChild(st); })();
function mapEl21(){ let el=$('map21'); if(el) return el; el=document.createElement('div'); el.id='map21';
  el.innerHTML=`<canvas id="map21c"></canvas><div class="mb l"><span id="map21t">Weltkarte</span></div><div class="mb r"><button data-m21="in">+</button><button data-m21="out">−</button><button data-m21="me">◎</button><button data-m21="x">✕</button></div>
  <div class="leg"><span><i style="background:#ff1744"></i>Du</span><span><i style="background:#69f0ae"></i>Bett</span><span><i style="background:#ffd54f"></i>Leute</span><span><i style="background:#8aa0ff"></i>Verlies</span><span><i style="background:#ffd060"></i>Pyramide</span><span><i style="background:#ff9a40"></i>Tempel</span><span><i style="background:#c070ff"></i>Verderbnis</span><span><i style="background:#e040fb"></i>Lager & Orte</span></div>`;
  document.body.appendChild(el); const c=el.querySelector('canvas');
  el.addEventListener('click',ev=>{ const b=ev.target.closest('[data-m21]'); if(!b) return; ev.stopPropagation(); const k=b.dataset.m21; if(k==='x') closeMap21(); else if(k==='in') zoomMap21(1.5); else if(k==='out') zoomMap21(1/1.5); else if(k==='me'){ MAP21.cx=G.player.x/T; MAP21.cy=G.player.y/T; drawMap21(); } sfx('click'); });
  c.addEventListener('pointerdown',e=>{ c.setPointerCapture(e.pointerId); MAP21.ptr.set(e.pointerId,{x:e.clientX,y:e.clientY}); MAP21.pd=0; });
  c.addEventListener('pointermove',e=>{ const p=MAP21.ptr.get(e.pointerId); if(!p) return; if(MAP21.ptr.size===1){ MAP21.cx-=(e.clientX-p.x)/MAP21.s; MAP21.cy-=(e.clientY-p.y)/MAP21.s; } p.x=e.clientX; p.y=e.clientY;
    if(MAP21.ptr.size===2){ const [a,b]=[...MAP21.ptr.values()]; const d=Math.hypot(a.x-b.x,a.y-b.y); if(MAP21.pd) zoomMap21(d/MAP21.pd,true); MAP21.pd=d; } drawMap21(); });
  const up=e=>{ MAP21.ptr.delete(e.pointerId); MAP21.pd=0; }; c.addEventListener('pointerup',up); c.addEventListener('pointercancel',up);
  c.addEventListener('wheel',e=>{ e.preventDefault(); zoomMap21(e.deltaY<0?1.2:1/1.2); },{passive:false});
  window.addEventListener('keydown',e=>{ if(el.style.display!=='block') return; if(e.key==='Escape'||e.key==='m'||e.key==='M'){ closeMap21(); e.stopPropagation(); } },true);
  return el; }
function zoomMap21(f,noDraw){ const minS=Math.max(0.15,window.innerWidth/G.w.W); MAP21.s=Math.max(minS,Math.min(14,MAP21.s*f)); if(!noDraw) drawMap21(); }
function buildMapBase21(){ const w=G.w; const c=document.createElement('canvas'); c.width=w.W; c.height=w.H; const g=c.getContext('2d'); const img=g.createImageData(w.W,w.H); const D=img.data;
  const cols=TILES.map(t=>{ if(!t||!t.c) return [0,0,0]; const s=t.c.slice(1); const h=s.length===3?s.split('').map(x=>x+x).join(''):s; const v=parseInt(h,16); return [v>>16&255,v>>8&255,v&255]; }); const ex=EXS();
  for(let y=0;y<w.H;y++){ const ky=(y>>3)*ex; for(let x=0;x<w.W;x++){ const i=y*w.W+x; let r=8,gg=10,b=16; if(G.explored[ky+(x>>3)]){ const t=w.tiles[i]; if(t){ [r,gg,b]=cols[t]||[90,90,90]; const sh=((x+y)&1)?0.92:1; r*=sh; gg*=sh; b*=sh; } else if(w.bg[i]){ r=46;gg=38;b=34; } else if(y<w.sky[x]){ const k=y/Math.max(1,w.sky[x]); r=90+40*k;gg=140+30*k;b=210; } else { r=26;gg=20;b=16; } }
    D[i*4]=r;D[i*4+1]=gg;D[i*4+2]=b;D[i*4+3]=255; } } g.putImageData(img,0,0); return c; }
function drawMap21(){ const el=$('map21'); if(!el||el.style.display!=='block') return; const c=$('map21c'); const dpr=Math.min(2,window.devicePixelRatio||1); const W=Math.round(window.innerWidth*dpr), H=Math.round(window.innerHeight*dpr); if(c.width!==W||c.height!==H){ c.width=W; c.height=H; }
  const g=c.getContext('2d'); const w=G.w; const s=MAP21.s*dpr; const vw=W/s, vh=H/s; MAP21.cx=Math.max(vw/2-20,Math.min(w.W-vw/2+20,MAP21.cx)); MAP21.cy=Math.max(Math.min(vh/2,w.H/2),Math.min(Math.max(w.H-vh/2,w.H/2),MAP21.cy));
  const x0=MAP21.cx-vw/2, y0=MAP21.cy-vh/2; g.fillStyle='#05070c'; g.fillRect(0,0,W,H); g.imageSmoothingEnabled=false; g.drawImage(MAP21.base,x0,y0,vw,vh,0,0,W,H);
  const P2=(tx,ty)=>[(tx-x0)*s,(ty-y0)*s]; const exp=(tx,ty)=>G.explored[((ty|0)>>3)*EXS()+((tx|0)>>3)];
  const dot=(tx,ty,col,r,label)=>{ const [x,y]=P2(tx,ty); if(x<-60||y<-30||x>W+60||y>H+30) return; g.beginPath(); g.arc(x,y,r*dpr,0,7); g.fillStyle=col; g.fill(); g.lineWidth=1.5*dpr; g.strokeStyle='#000'; g.stroke(); if(label){ g.font=`700 ${11*dpr}px system-ui,sans-serif`; g.lineWidth=3*dpr; g.strokeStyle='rgba(0,0,0,.85)'; g.strokeText(label,x+(r+4)*dpr,y+4*dpr); g.fillStyle='#fff'; g.fillText(label,x+(r+4)*dpr,y+4*dpr); } };
  const f=w.feat; for(const c2 of f.camps||[]) if(exp(c2.x0,c2.y)) dot((c2.x0+c2.x1)/2,c2.y-4,'#e040fb',4,c2.name||'Lager');
  for(const s2 of f.str11||[]) if(exp((s2.x0+s2.x1)/2,s2.y0)) dot((s2.x0+s2.x1)/2,s2.y0,'#e040fb',4,s2.n);
  const sc={verlies:'#8aa0ff',pyramide:'#ffd060',tempel:'#ff9a40',verderbnis:'#c070ff'}; const disc=G.flags.disc21||{};
  for(const s2 of f.str21||[]){ const cx=(s2.x0+s2.x1)/2, cy=s2.k==='tempel'?s2.y0:s2.y0+2; if(exp(cx,cy)||disc[s2.k]) dot(cx,cy,sc[s2.k],5,s2.n); }
  for(const e of G.ents) if(e.kind==='npc'&&exp(e.x/T,e.y/T)) dot(e.x/T,e.y/T,'#ffd54f',3.5,NPCS[e.t]&&s>=4*dpr?NPCS[e.t].n:'');
  const P=G.player; if(P.spawn){ const far=Math.hypot(P.spawn.x-P.x/T,P.spawn.y-P.y/T)*s>40*dpr; dot(P.spawn.x,P.spawn.y,'#69f0ae',4,far?'Bett':''); } dot(P.x/T,P.y/T,'#ff1744',6,'Du');
  const t=$('map21t'); if(t) t.textContent=`Weltkarte · Zoom ${(MAP21.s).toFixed(1)}×`; }
function openMap21(){ if(!G.w) return; const el=mapEl21(); MAP21.base=buildMapBase21(); MAP21.cx=G.player.x/T; MAP21.cy=G.player.y/T; if(!MAP21.s0){ MAP21.s0=1; MAP21.s=4; } el.style.display='block'; G.paused=true; drawMap21(); }
function closeMap21(){ const el=$('map21'); if(el) el.style.display='none'; if($('panel').classList.contains('hide')) G.paused=false; }
window.addEventListener('resize',()=>drawMap21());
// Karten-Tab öffnet die Vollbildkarte, Tippen auf die Minikarte ebenso
UI.renderMap=function(){ $('pbody').innerHTML='<div class="info" style="text-align:center;padding:20px">Die Weltkarte ist geöffnet.</div>'; setTimeout(()=>{ UI.close(); UI.tab='inv'; openMap21(); },0); };
(function(){ const f=()=>{ const m=$('mmframe'); if(!m||m._m21) return; m._m21=1; m.style.cursor='pointer'; m.addEventListener('click',e=>{ if(G.state==='play'){ e.stopPropagation(); openMap21(); } }); }; if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',f); else f(); })();
// entdeckte Bauwerke merken (für Kartenmarkierungen)
const _update21c=update; update=function(dt){ _update21c(dt); try{ if(G.state==='play'&&G.w&&G.w.feat.str21&&V21.zmsg){ G.flags.disc21=G.flags.disc21||{}; for(const k in V21.zmsg) G.flags.disc21[k]=1; } }catch(e){} };
// Controller in der Karte: linker Stick verschiebt, A/RT zoomt hinein, X/LT heraus, Y zentriert, B/Select schließt
(function(){ let prev={}; function loop(){ const el=$('map21'); if(!el||el.style.display!=='block'){ prev={}; requestAnimationFrame(loop); return; }
  const gp=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(g=>g&&g.connected); if(gp){ const b=i=>gp.buttons[i]&&gp.buttons[i].pressed; const edge=i=>b(i)&&!prev[i];
    const ax=gp.axes[0]||0, ay=gp.axes[1]||0; if(Math.abs(ax)>0.15||Math.abs(ay)>0.15){ MAP21.cx+=ax*10/MAP21.s*3; MAP21.cy+=ay*10/MAP21.s*3; drawMap21(); }
    if(edge(0)||edge(7)) zoomMap21(1.4); if(edge(2)||edge(6)) zoomMap21(1/1.4); if(edge(3)){ MAP21.cx=G.player.x/T; MAP21.cy=G.player.y/T; drawMap21(); }
    if(edge(1)||edge(8)) closeMap21(); prev={}; gp.buttons.forEach((x,i)=>prev[i]=x.pressed); }
  requestAnimationFrame(loop); } requestAnimationFrame(loop); })();
