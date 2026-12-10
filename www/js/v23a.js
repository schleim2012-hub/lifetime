// Lifetime 2.3 – Teil A: Licht wie Terraria (Flood-Fill pro Block, weiche Übergänge), ruhiger Hintergrund
// Technik nach TerraLegion (MIT, © 2016 Jon R) und merraria (MIT): Licht breitet sich pro Block aus und verliert
// je Medium einen festen Betrag; Himmelslicht fällt von oben bis zum ersten festen Block. Eigene Umsetzung.
'use strict';
const L23={air:0.068,solid:0.135,water:0.1,amb:0,ambD:14,sun:null,sunW:0,M:14,buf:null,dec:null};
// erste lichtundurchlässige Zeile je Spalte (Cache, bei Blockänderung neu)
function sunTop23(x){ const W=G.w.W; if(!L23.sun||L23.sunW!==W||L23.sunWorld!==G.w){ L23.sun=new Int32Array(W).fill(-1); L23.sunW=W; L23.sunWorld=G.w; }
  if(x<0||x>=W) return 0; let v=L23.sun[x]; if(v>=0) return v; const H=G.w.H; let y=0; for(;y<H;y++){ const t=tget(x,y); const d=TILES[t]; if(t&&d&&d.s&&!d.glass&&!d.leaf&&!d.plat) break; if(t===5) break; } L23.sun[x]=y; return y; }
const _tset23=tset; tset=function(x,y,t){ const r=_tset23.apply(this,arguments); if(L23.sun&&x>=0&&x<L23.sunW) L23.sun[x]=-1; return r; };
function opaque23(t){ const d=TILES[t]; return !!(t&&d&&d.s&&!d.glass&&!d.leaf&&!d.plat); }
const _computeLightOld23=computeLight;
computeLight=function(x0,y0,w,h){
  if(typeof isSky20==='function'&&isSky20()) return _computeLightOld23(x0,y0,w,h);
  const n=w*h; if(!LG||LG.length<n) LG=new Float32Array(n);
  const M=L23.M, X0=x0-M, Y0=y0-M, W2=w+2*M, H2=h+2*M, N=W2*H2;
  if(!L23.buf||L23.buf.length<N){ L23.buf=new Float32Array(N); L23.dec=new Float32Array(N); }
  const B=L23.buf, D=L23.dec; const Wd=G.w.W, Hd=G.w.H; const dl=dayLight(); const bm=G.bloodmoon;
  // Medium + Himmelslicht
  for(let i=0;i<W2;i++){ const x=X0+i; const st=(x>=0&&x<Wd)?sunTop23(x):0;
    for(let j=0;j<H2;j++){ const y=Y0+j, k=j*W2+i; if(x<0||x>=Wd||y<0||y>=Hd){ B[k]=0; D[k]=L23.solid; continue; }
      const t=tget(x,y); D[k]=t===5?L23.water:(opaque23(t)?L23.solid:L23.air);
      let l=0; if(y<st){ l=bget(x,y)?dl*0.9:dl; } else if(y===st&&t===5){ l=dl*0.9; } else if(L23.amb>0&&y<st+L23.ambD){ l=dl*L23.amb*(1-(y-st)/L23.ambD); }
      const d=TILES[t]; if(d&&d.light) l=Math.max(l,d.light); B[k]=l; } }
  // Lichtquellen aus Figuren/Effekten (wie bisher, jetzt mit echter Ausbreitung)
  const S=(px,py,l)=>{ const a=Math.floor(px/T)-X0, b=Math.floor(py/T)-Y0; if(a>=0&&b>=0&&a<W2&&b<H2){ const k=b*W2+a; if(B[k]<l) B[k]=l; } };
  const P=G.player; if(P&&!P.dead){ S(P.x+P.w/2,P.y+12,0.32); try{ if(heldItem()==='fackel') S(P.x+P.w/2+P.dir*6,P.y+8,0.95); }catch(e){} try{ if(armorStats().lamp) S(P.x+P.w/2+P.dir*10,P.y+6,0.8); }catch(e){} }
  for(const p of G.parts) if(p.light) S(p.x,p.y,p.light);
  for(const q of (G.puddles||[])) S(q.x,q.y-4,0.55*Math.min(1,q.life/3));
  for(const e of G.ents){ if(e.dead) continue; const md=e.kind==='mob'&&MOBS[e.t]; if(e.rad||(md&&md.glow)) S(e.x+e.w/2,e.y+e.h/2,0.6);
    if(md){ if(md.mech22) S(e.x+e.w/2,e.y+e.h/2,0.85); else if(e.t==='stahlhand22'||e.t==='sonde22') S(e.x+e.w/2,e.y+e.h/2,0.6); else if(e.t==='zerglied22'&&e.idx%3===0) S(e.cx,e.cy,0.5); else if(e.t==='fee'||e.t==='einhorn') S(e.x+e.w/2,e.y+e.h/2,0.7); } }
  for(const p of (G.mp22||[])) S(p.x,p.y,0.6);
  for(const e of G.proj) if(e.light) S(e.x,e.y,e.light);
  try{ const pt=P&&P.pet20; if(pt&&PET20[pt.k].light) S(pt.x,pt.y,0.85); }catch(e){}
  // Ausbreitung: 8 Nachbarn (Diagonale ×1,41) in Vor- und Rückwärtslauf, zweimal → runde, weiche Lichtkegel ohne Rauten
  const Q=1.414;
  for(let pass=0;pass<2;pass++){
    for(let j=0;j<H2;j++){ const r=j*W2; for(let i=0;i<W2;i++){ const k=r+i; const dk=D[k]; let v=B[k];
        if(i>0){ const u=B[k-1]-dk; if(u>v) v=u; } if(j>0){ const u=B[k-W2]-dk; if(u>v) v=u; if(i>0){ const u2=B[k-W2-1]-dk*Q; if(u2>v) v=u2; } if(i<W2-1){ const u3=B[k-W2+1]-dk*Q; if(u3>v) v=u3; } } B[k]=v; } }
    for(let j=H2-1;j>=0;j--){ const r=j*W2; for(let i=W2-1;i>=0;i--){ const k=r+i; const dk=D[k]; let v=B[k];
        if(i<W2-1){ const u=B[k+1]-dk; if(u>v) v=u; } if(j<H2-1){ const u=B[k+W2]-dk; if(u>v) v=u; if(i<W2-1){ const u2=B[k+W2+1]-dk*Q; if(u2>v) v=u2; } if(i>0){ const u3=B[k+W2-1]-dk*Q; if(u3>v) v=u3; } } B[k]=v; } } }
  const fl=0.025; for(let j=0;j<h;j++){ const r=(j+M)*W2+M, o=j*w; for(let i=0;i<w;i++){ const v=B[r+i]; LG[o+i]=v<fl?fl:v; } }
};
// ---------- Hintergrund: Höhe an der mittleren Weltoberfläche verankern (nicht an der Spalte unter der Kamera) ----------
function surf23(){ const w=G.w; if(!w||!w.sky) return 84; if(w._surf23&&w._surf23n===w.W) return w._surf23; const a=Array.from(w.sky).filter(v=>v>0).sort((p,q)=>p-q); w._surf23=a.length?a[a.length>>1]:84; w._surf23n=w.W; return w._surf23; }
try{ $('tver').textContent='Version 2.3'; }catch(e){}
// gleitender Mittelwert der Oberfläche (±48 Blöcke um die Bildmitte) + zeitliche Glättung → folgt dem Gelände weich, ohne Springen
function surfSm23(){ const w=G.w; if(!w||!w.sky) return 84; const W=w.W;
  if(!w._ps23||w._ps23.length!==W+1){ const ps=new Float64Array(W+1); for(let i=0;i<W;i++) ps[i+1]=ps[i]+(w.sky[i]||84); w._ps23=ps; }
  const cx=Math.floor((G.cam.x+G.VW/2)/T), a=Math.max(0,cx-48), b=Math.min(W,cx+49); const tgt=b>a?(w._ps23[b]-w._ps23[a])/(b-a):surf23();
  const now=G.clock||0; if(w._sm23==null||Math.abs(now-(w._smT23||0))>2) w._sm23=tgt; else w._sm23+=(tgt-w._sm23)*Math.min(1,(now-w._smT23)*1.2); w._smT23=now; return w._sm23; }
// Himmelsspalten-Cache auch bei neuen Welten/Laden zurücksetzen
const _tsetSky23=typeof setSky==='function'?null:null;
// 2.3: Vordergrund-Streifen (Gras/Fels/Äste vor dem Bild) entfernt – wurde nach dem Licht gezeichnet (nachts hell, sprang mit der Spalte unter der Kamera)
foreground20=function(){};
// 2.3: weiche Rauchwolken statt harter Scheiben
function puff23(){ if(puff23.c) return puff23.c; const c=mkCanvas(32,32), g=c.getContext('2d'); const gr=g.createRadialGradient(16,16,2,16,16,16); gr.addColorStop(0,'rgba(48,42,40,0.9)'); gr.addColorStop(0.55,'rgba(42,36,34,0.5)'); gr.addColorStop(1,'rgba(40,34,32,0)'); g.fillStyle=gr; g.fillRect(0,0,32,32); puff23.c=c; return c; }
// 2.3: Deko (Flugzeugwrack, Masten, Requisiten) bekommt dieselbe Tageszeit-Tönung wie der Hintergrund (war nachts hell)
const D23A={cv:null};
function deco23(tint){ if(!(tint>0.02)){ drawDeco5(); return; } const VW=G.VW, VH=G.VH; const sc=ctx.getTransform?ctx.getTransform():null; let c=D23A.cv; const W=ctx.canvas.width, H=ctx.canvas.height; if(!c||c.width!==W||c.height!==H){ c=D23A.cv=mkCanvas(W,H); }
  const g=c.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,W,H); if(sc) g.setTransform(sc); g.imageSmoothingEnabled=false; const old=ctx; ctx=g; try{ drawDeco5(); } finally{ ctx=old; }
  g.save(); g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation='source-atop'; g.fillStyle=G.bloodmoon?`rgba(40,0,0,${tint})`:`rgba(6,10,30,${tint})`; g.fillRect(0,0,W,H); g.restore();
  ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.drawImage(c,0,0); ctx.restore(); }
