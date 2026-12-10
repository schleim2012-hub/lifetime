// Lifetime 2.4 – Teil A: Endzeit-Atmosphäre zurück + hochwertigere Optik
// Dunst-Schichten, Bodennebel, Smog, Asche/Staub, Glut, warme verwitterte Farbstimmung, Vignette,
// weiches Licht (kein Kachel-Raster, kein schwarzes Band unter der Graslinie), organische Blockkanten, Grasbüschel, Textur-Variation.
'use strict';
const A24={parts:[],t:0,vig:null,vigW:0,vigH:0,soft:null,noise:null,fog:null,on:true};
// ---------- Licht: sanfter in die Erde, weiches Hochskalieren ----------
L23.solid=0.09; L23.amb=0.34; L23.ambD=14;
function softLight24(src){ const w=src.width, h=src.height, k=2; let c=A24.soft; if(!c||c.width!==w*k||c.height!==h*k){ c=A24.soft=mkCanvas(w*k,h*k); }
  const g=c.getContext('2d'); g.clearRect(0,0,c.width,c.height); g.imageSmoothingEnabled=true; g.imageSmoothingQuality='high';
  try{ g.filter='blur(1.1px)'; }catch(e){} g.drawImage(src,0,0,w*k,h*k); try{ g.filter='none'; }catch(e){} return c; }
// ---------- Tageszeit-Farben (verwittert, staubig) ----------
function mix24(a,b,k){ return [0,1,2].map(i=>a[i]+(b[i]-a[i])*k); }
function tod24(){ const h=hour(); const day=[150,164,168], dusk=[214,120,62], night=[22,28,52], dawn=[190,130,100];
  if(h>=7&&h<16.5) return day; if(h>=16.5&&h<18.5) return mix24(day,dusk,(h-16.5)/2); if(h>=18.5&&h<20) return dusk; if(h>=20&&h<21.5) return mix24(dusk,night,(h-20)/1.5);
  if(h>=21.5||h<4.5) return night; if(h<6) return mix24(night,dawn,(h-4.5)/1.5); return mix24(dawn,day,(h-6)/1); }
const rgba24=(c,a)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
// ---------- Hintergrund: Dunst zwischen den Ebenen, Smog, Bodennebel ----------
function fogSpr24(){ if(A24.fog) return A24.fog; const c=mkCanvas(128,48), g=c.getContext('2d'); let s=7; const r=()=>{ s=(s*16807)%2147483647; return s/2147483647; }; for(let i=0;i<14;i++){ const x=14+r()*100, y=16+r()*16, rad=10+r()*16; const gr=g.createRadialGradient(x,y,1,x,y,rad); gr.addColorStop(0,'rgba(255,255,255,0.32)'); gr.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=gr; g.fillRect(0,0,128,48); } A24.fog=c; return c; }
function atmosBg24(){ if(!A24.on||!G.w||G.state!=='play') return; if(G.w.feat.sky20||(typeof isSky20==='function'&&isSky20())) return; const VW=G.VW, VH=G.VH; const cam=G.cam;
  const sy=(typeof surfSm23==='function'?surfSm23():84)*T-cam.y; if(sy<-VH*0.2) return; const c=tod24(); const h=hour(); const night=h>=21||h<4.5;
  ctx.save(); ctx.globalCompositeOperation='source-over';
  const hk=(h>=7&&h<16.5)?0.62:1; const key=c.map(v=>v>>3).join(',')+'|'+night+'|'+hk; let st=A24.strip; if(!st||st.key!==key){ st=A24.strip={key,a:mkCanvas(1,128),b:mkCanvas(1,128)}; let q=st.a.getContext('2d'); let g=q.createLinearGradient(0,0,0,128); g.addColorStop(0,rgba24(mix24(c,[60,50,45],0.5),night?0.10:0.16)); g.addColorStop(1,rgba24(c,0)); q.fillStyle=g; q.fillRect(0,0,1,128);
    q=st.b.getContext('2d'); g=q.createLinearGradient(0,0,0,128); const e=(VH*0.55)/(VH*0.55+30); g.addColorStop(0,rgba24(c,0)); g.addColorStop(0.55*e,rgba24(c,(night?0.12:0.24)*hk)); g.addColorStop(0.85*e,rgba24(c,(night?0.2:0.36)*hk)); g.addColorStop(1,rgba24(c,(night?0.22:0.4)*hk)); q.fillStyle=g; q.fillRect(0,0,1,128); }
  ctx.imageSmoothingEnabled=true; ctx.drawImage(st.a,0,0,VW,VH*0.45);
  const hy=Math.min(VH+40,sy); ctx.drawImage(st.b,0,hy-VH*0.55,VW,VH*0.55+30); if(hy+30<VH){ ctx.fillStyle=rgba24(c,(night?0.22:0.4)*hk); ctx.fillRect(0,hy+30,VW,VH-hy-30); }
  const f=fogSpr24(); A24.t=G.clock||0; ctx.globalAlpha=night?0.3:0.5; for(let i=0;i<5;i++){ const sp=0.25+i*0.07; const w=280; const x=((i*173-cam.x*sp+A24.t*(5+i*2))%(VW+w)+VW+w)%(VW+w)-w; const y=hy-26-((i*37)%40); ctx.drawImage(f,Math.round(x),Math.round(y),w,90); }
  ctx.restore(); }
// ---------- Partikel: Asche, Staub, Glut (vor dem Licht → werden im Dunkeln mit abgedunkelt) ----------
function parts24(v){ if(!A24.on||G.state!=='play'||!G.w||G.w.feat.sky20) return; const VW=G.VW, VH=G.VH; const P=G.player; if(!P) return; const tx=Math.floor((G.cam.x+VW/2)/T); const depth=Math.floor((G.cam.y+VH/2)/T)-(G.w.sky[tx]||0); if(depth>16) return;
  const b=(typeof biomeAt==='function')?biomeAt(tx):'wald'; const burnt=b==='verbrannt'||b==='oedland'||b==='stadt'; const want=(burnt?90:55)>>(A24.lite?1:0); const dt=1/60;
  while(A24.parts.length<want){ A24.parts.push({x:Math.random()*VW,y:Math.random()*VH,z:0.4+Math.random()*0.8,s:Math.random(),ph:Math.random()*6.3,em:burnt&&Math.random()<0.12}); }
  if(A24.parts.length>want) A24.parts.length=want; const dx=(A24.lx==null?0:G.cam.x-A24.lx), dy=(A24.ly==null?0:G.cam.y-A24.ly); A24.lx=G.cam.x; A24.ly=G.cam.y; const wind=(G.weather==='sturm'?60:14);
  const B=[[],[],[],[]]; ctx.save(); for(const p of A24.parts){ p.ph+=dt*(0.8+p.s); p.x+=(wind*p.z+Math.sin(p.ph)*8)*dt-dx*p.z; p.y+=(p.em?-10:9+p.z*7)*dt-dy*p.z; if(p.x<-4) p.x+=VW+8; if(p.x>VW+4) p.x-=VW+8; if(p.y<-4) p.y+=VH+8; if(p.y>VH+4) p.y-=VH+8;
    if(p.em){ if(Math.sin(p.ph*3)>-0.5) B[0].push(p); } else B[(p.s<0.5?1:2)+(p.z>0.8?0:0)].push(p); }
  const CL=[['#ff9a3a',0.75],['#cfc6b8',0.5],['#8a8278',0.5]]; for(let k=0;k<3;k++){ if(!B[k].length) continue; ctx.globalAlpha=CL[k][1]; ctx.fillStyle=CL[k][0]; ctx.beginPath(); for(const p of B[k]) ctx.rect(p.x|0,p.y|0,(!p.em&&p.z>1)?2:1,1); ctx.fill(); }
  ctx.restore(); }
// ---------- Farbstimmung + Vignette (nach dem Licht) ----------
function vig24(VW,VH){ if(A24.vig&&A24.vigW===VW&&A24.vigH===VH) return A24.vig; const c=mkCanvas(VW,VH), g=c.getContext('2d'); const gr=g.createRadialGradient(VW/2,VH*0.48,Math.min(VW,VH)*0.35,VW/2,VH*0.48,Math.hypot(VW,VH)*0.62); gr.addColorStop(0,'rgba(10,6,4,0)'); gr.addColorStop(1,'rgba(10,6,4,0.5)'); g.fillStyle=gr; g.fillRect(0,0,VW,VH); A24.vig=c; A24.vigW=VW; A24.vigH=VH; return c; }
function grade24(){ if(!A24.on||G.state!=='play') return; const VW=G.VW, VH=G.VH; const c=tod24(); const t=mix24(c,[170,120,70],0.5).map(v=>Math.min(255,v*1.35)); const m=t.map(v=>255-(255-v)*0.32);
  const key=VW+'x'+VH+'|'+m.map(v=>v>>2).join(','); let G2=A24.gr; if(!G2||G2.key!==key){ const w=Math.ceil(VW/2), h=Math.ceil(VH/2); const cv=(G2&&G2.cv&&G2.cv.width===w&&G2.cv.height===h)?G2.cv:mkCanvas(w,h); const g=cv.getContext('2d'); g.globalCompositeOperation='source-over'; g.fillStyle=rgba24(m,1); g.fillRect(0,0,w,h);
    g.globalCompositeOperation='multiply'; const gr=g.createRadialGradient(w/2,h*0.48,Math.min(w,h)*0.35,w/2,h*0.48,Math.hypot(w,h)*0.62); gr.addColorStop(0,'rgb(255,255,255)'); gr.addColorStop(1,'rgb(132,124,118)'); g.fillStyle=gr; g.fillRect(0,0,w,h); G2=A24.gr={key,cv}; }
  ctx.save(); ctx.globalCompositeOperation='multiply'; ctx.globalAlpha=1; ctx.imageSmoothingEnabled=true; ctx.drawImage(G2.cv,0,0,VW,VH); ctx.restore(); }
// Automatische Qualitätsstufe: läuft das Spiel länger unter ~26 FPS, fällt die Farbstimmung weg und es gibt weniger Partikel
function perf24(){ const n=performance.now(); const d=A24.pt?Math.min(0.25,(n-A24.pt)/1000):0.016; A24.pt=n; A24.ema=(A24.ema||0.016)*0.95+d*0.05; if(A24.ema>0.038){ A24.slow=(A24.slow||0)+d; A24.fast=0; if(A24.slow>4) A24.lite=true; } else if(A24.ema<0.024){ A24.fast=(A24.fast||0)+d; A24.slow=0; if(A24.fast>8) A24.lite=false; } }
const _drawLight24=drawLight; drawLight=function(v){ try{ perf24(); parts24(v); }catch(e){} const r=_drawLight24.apply(this,arguments); try{ if(!A24.lite) grade24(); }catch(e){} return r; };
// ---------- Blöcke: runde Außenecken, Grasbüschel, großflächige Textur-Variation ----------
function noise24(){ if(A24.noise) return A24.noise; const S=256, c=mkCanvas(S,S), g=c.getContext('2d'); let s=91; const r=()=>{ s=(s*16807)%2147483647; return s/2147483647; };
  g.fillStyle='#808080'; g.fillRect(0,0,S,S); for(let i=0;i<220;i++){ const x=r()*S, y=r()*S, rad=8+r()*38, l=r()<0.5?0:255, al=0.10+r()*0.12; for(const ox of [-S,0,S]) for(const oy of [-S,0,S]){ const gr=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,rad); gr.addColorStop(0,`rgba(${l},${l},${l},${al})`); gr.addColorStop(1,`rgba(${l},${l},${l},0)`); g.fillStyle=gr; g.fillRect(x+ox-rad,y+oy-rad,rad*2,rad*2); } }
  A24.noise=c; return c; }
const NAT24=new Set([1,2,3,4,9,14,15,16,17,34,40,46,47,54,56,74,75,76,82,83,230,231,232,233,234,235,237,238,239]);
const GRASS24={2:'#5aa83a',54:'#3a8ac8',82:'#e8f0f4',230:'#8a6a4a',237:'#6ad0c8'};
const _paintChunk24=paintChunk20; paintChunk20=function(cx,cy,cv){ _paintChunk24.apply(this,arguments); if(!A24.on) return; try{
  const S=CH20.S, X0=cx*S, Y0=cy*S, g=cv.getContext('2d'); g.imageSmoothingEnabled=false;
  const sol=(x,y)=>{ const t=tget(x,y); const d=TILES[t]; return !!(t&&d&&d.s&&!d.glass&&!d.plat&&t!==19&&t!==20); };
  const n=noise24(); const tmp=A24.tmp||(A24.tmp=mkCanvas(S*T,S*T)); const tg=tmp.getContext('2d'); tg.globalCompositeOperation='source-over'; tg.clearRect(0,0,S*T,S*T);
  const ox=-(((X0*T)%256)+256)%256, oy=-(((Y0*T)%256)+256)%256; for(let a=ox;a<S*T;a+=256) for(let b=oy;b<S*T;b+=256) tg.drawImage(n,a,b); tg.globalCompositeOperation='destination-in'; tg.drawImage(cv,0,0); tg.globalCompositeOperation='source-over';
  g.save(); g.globalCompositeOperation='overlay'; g.globalAlpha=0.55; g.drawImage(tmp,0,0); g.restore();
  const cut=(cx2,cy2,qx,qy)=>{ const R=7, rx=qx>0?cx2:cx2-R, ry=qy>0?cy2:cy2-R; g.save(); g.beginPath(); g.rect(rx,ry,R,R); g.clip(); g.globalCompositeOperation='destination-out'; g.beginPath(); g.rect(rx,ry,R,R); g.arc(cx2+qx*R,cy2+qy*R,R,0,Math.PI*2); g.fill('evenodd');
    g.globalCompositeOperation='source-atop'; g.strokeStyle='rgba(20,12,8,0.75)'; g.lineWidth=1.2; g.beginPath(); g.arc(cx2+qx*R,cy2+qy*R,R-0.6,0,Math.PI*2); g.stroke(); g.restore(); };
  for(let y=Y0;y<Y0+S;y++)for(let x=X0;x<X0+S;x++){ const t=tget(x,y); if(!NAT24.has(t)) continue; if(!sol(x,y)) continue; const up=sol(x,y-1), dn=sol(x,y+1), lf=sol(x-1,y), rt=sol(x+1,y); const px=(x-X0)*T, py=(y-Y0)*T;
    if(!up&&!lf) cut(px,py,1,1); if(!up&&!rt) cut(px+T,py,-1,1); if(!dn&&!lf) cut(px,py+T,1,-1); if(!dn&&!rt) cut(px+T,py+T,-1,-1);
    const gc=GRASS24[t]; if(gc&&!up&&y-1>=Y0&&!tget(x,y-1)){ const hsh=(x*73856093^y*19349663)>>>0; for(let i=0;i<4;i++){ const bx=px+1+((hsh>>(i*3))&3)+i*4; if(bx>px+T-1) continue; const bh=2+((hsh>>(i*4+2))&3); g.fillStyle=t===2?(i%2?gc:'#3e7a2a'):(i%2?gc:'rgba(0,0,0,0.25)'); g.fillRect(bx,py-bh,1,bh); } } }
  // Hinterwände in Kellern/Höhlen: nicht als flacher schwarzer Block, sondern sichtbare Wand mit weicher Kanten-Verschattung
  const AO=A24.ao||(A24.ao=(()=>{ const m={}; for(const d of ['u','d','l','r']){ const c=mkCanvas(T,T), q=c.getContext('2d'); const gr=d==='u'?q.createLinearGradient(0,0,0,7):d==='d'?q.createLinearGradient(0,T,0,T-7):d==='l'?q.createLinearGradient(0,0,7,0):q.createLinearGradient(T,0,T-7,0); gr.addColorStop(0,'rgba(8,5,3,0.55)'); gr.addColorStop(1,'rgba(8,5,3,0)'); q.fillStyle=gr; q.fillRect(0,0,T,T); m[d]=c; } return m; })());
  for(let y=Y0;y<Y0+S;y++)for(let x=X0;x<X0+S;x++){ if(tget(x,y)||!bget(x,y)) continue; if(x<0||x>=G.w.W||y<=G.w.sky[x]+1) continue; const px=(x-X0)*T, py=(y-Y0)*T;
    g.save(); g.globalCompositeOperation='screen'; g.fillStyle='rgba(120,96,74,0.26)'; g.fillRect(px,py,T,T); g.restore();
    if(sol(x,y-1)) g.drawImage(AO.u,px,py); if(sol(x,y+1)) g.drawImage(AO.d,px,py); if(sol(x-1,y)) g.drawImage(AO.l,px,py); if(sol(x+1,y)) g.drawImage(AO.r,px,py); }
  }catch(e){ console.warn(e); } };
try{ clearChunks20(); }catch(e){}
