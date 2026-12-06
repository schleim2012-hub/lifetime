// Lifetime 2.3 – Teil C: Figuren sauber + echte Animationen für Gegner, NPCs und Berta
// 1) Bereinigung gegen „KI-Matsch“: harte Alphakante, Palette auf 20 Farben (Median-Cut), Einzelpixel weg, 1-px-Kontur
// 2) Menschliche Figuren: 8-Frame-Laufzyklus aus dem sauberen Stand-Bild (Beine um die Hüfte geschwungen, Schwungbein hebt
//    sich, hinteres Bein dunkler, Körper federt), Atmen im Stand, Angriff als Ausfallschritt (4), Treffer-Pose.
'use strict';
const C23={cache:new Map(),hum:new Map(),on:true};
function medianCut23(px,n){ let boxes=[px]; while(boxes.length<n){ let bi=-1,br=-1,bc=0; for(let i=0;i<boxes.length;i++){ const b=boxes[i]; if(b.length<2) continue; for(let c=0;c<3;c++){ let mn=255,mx=0; for(const p of b){ if(p[c]<mn)mn=p[c]; if(p[c]>mx)mx=p[c]; } if(mx-mn>br){ br=mx-mn; bi=i; bc=c; } } } if(bi<0||br<6) break; const b=boxes[bi].sort((p,q)=>p[bc]-q[bc]); const m=b.length>>1; boxes.splice(bi,1,b.slice(0,m),b.slice(m)); }
  return boxes.map(b=>{ let r=0,g=0,bb=0; for(const p of b){ r+=p[0]; g+=p[1]; bb+=p[2]; } return [r/b.length|0,g/b.length|0,bb/b.length|0]; }); }
function clean23(src){ const pad=2; const w=src.width, h=src.height, W=w+pad*2, H=h+pad; const c=mkCanvas(W,H), g=c.getContext('2d'); g.drawImage(src,pad,pad); const id=g.getImageData(0,0,W,H), D=id.data;
  const px=[]; for(let i=0;i<W*H;i++){ if(D[i*4+3]>=110){ D[i*4+3]=255; px.push([D[i*4],D[i*4+1],D[i*4+2]]); } else D[i*4+3]=0; }
  if(px.length<4){ return src; } const P=medianCut23(px,20); const near=(r,g2,b)=>{ let bi=0,bd=1e9; for(let i=0;i<P.length;i++){ const q=P[i]; const d=(q[0]-r)**2*0.3+(q[1]-g2)**2*0.59+(q[2]-b)**2*0.11; if(d<bd){ bd=d; bi=i; } } return P[bi]; };
  for(let i=0;i<W*H;i++){ if(!D[i*4+3]) continue; const q=near(D[i*4],D[i*4+1],D[i*4+2]); D[i*4]=q[0]; D[i*4+1]=q[1]; D[i*4+2]=q[2]; }
  // einzelne Streupixel (ohne gleichfarbigen Nachbarn, alle Nachbarn gleich) an Umgebung angleichen
  const at=(x,y)=>(y*W+x)*4; for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){ const i=at(x,y); if(!D[i+3]) continue; const ns=[at(x-1,y),at(x+1,y),at(x,y-1),at(x,y+1)]; if(ns.some(k=>!D[k+3])) continue; let same=0; for(const k of ns) if(D[k]===D[i]&&D[k+1]===D[i+1]&&D[k+2]===D[i+2]) same++; if(same) continue; const k=ns[0]; if(ns.every(j=>D[j]===D[k]&&D[j+1]===D[k+1]&&D[j+2]===D[k+2])){ D[i]=D[k]; D[i+1]=D[k+1]; D[i+2]=D[k+2]; } }
  // Kontur
  let dr=255,dg=255,db=255,dl=1e9; for(const q of P){ const l=q[0]+q[1]+q[2]; if(l<dl){ dl=l; dr=q[0]; dg=q[1]; db=q[2]; } } const oc=[Math.min(30,dr*0.5)|0,Math.min(22,dg*0.5)|0,Math.min(18,db*0.5)|0];
  const A=new Uint8Array(W*H); for(let i=0;i<W*H;i++) A[i]=D[i*4+3]?1:0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){ const k=y*W+x; if(A[k]) continue; if((x>0&&A[k-1])||(x<W-1&&A[k+1])||(y>0&&A[k-W])||(y<H-1&&A[k+W])){ const i=k*4; D[i]=oc[0]; D[i+1]=oc[1]; D[i+2]=oc[2]; D[i+3]=255; } }
  g.putImageData(id,0,0); return c; }
// Figur in Teile: Oberkörper, vorderes/hinteres Bein (Facing rechts)
function split23(cv){ const w=cv.width,h=cv.height; const D=cv.getContext('2d').getImageData(0,0,w,h).data; let x0=w,x1=0,y0=h,y1=0; for(let y=0;y<h;y++)for(let x=0;x<w;x++) if(D[(y*w+x)*4+3]){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; }
  const hy=Math.round(y0+(y1-y0)*0.6); let fx0=w,fx1=0; for(let y=Math.max(hy,y1-4);y<=y1;y++)for(let x=x0;x<=x1;x++) if(D[(y*w+x)*4+3]){ if(x<fx0)fx0=x; if(x>fx1)fx1=x; }
  // Beinspalten: unten gemessen, nach oben bis zur Hüfte nur leicht verbreitert (Hände/Werkzeuge bleiben am Oberkörper)
  const inLeg=(x,y)=>{ const t=(y1-y)/Math.max(1,y1-hy); return x>=fx0-1-t*1.5&&x<=fx1+1+t*1.5; };
  let sx=0,n=0; for(let y=hy;y<=y1;y++)for(let x=x0;x<=x1;x++) if(D[(y*w+x)*4+3]&&inLeg(x,y)){ sx+=x; n++; } const mx=n?sx/n:(x0+x1)/2;
  const mk=f=>{ const c=mkCanvas(w,h), g=c.getContext('2d'); const id=g.createImageData(w,h); for(let y=0;y<h;y++)for(let x=0;x<w;x++){ const i=(y*w+x)*4; if(!D[i+3]) continue; if(!f(x,y)) continue; id.data[i]=D[i]; id.data[i+1]=D[i+1]; id.data[i+2]=D[i+2]; id.data[i+3]=255; } g.putImageData(id,0,0); return c; };
  let fs=0,fn=0,bs=0,bn=0; for(let y=hy;y<=y1;y++)for(let x=x0;x<=x1;x++) if(D[(y*w+x)*4+3]&&inLeg(x,y)){ if(x>=mx){ fs+=x; fn++; } else { bs+=x; bn++; } }
  const fcx=fn?fs/fn:mx, bcx=bn?bs/bn:mx;
  return {w,h,hy,mx,y1,fcx,bcx,top:mk((x,y)=>y<hy||!inLeg(x,y)),fl:mk((x,y)=>y>=hy&&inLeg(x,y)&&x>=mx),bl:mk((x,y)=>y>=hy&&inLeg(x,y)&&x<mx)}; }
// Pixelgenaue Drehung (nächster Nachbar) um Drehpunkt
function rot23(dst,src,a,px,py,dx,dy,dark,sh){ sh=sh||0; const w=src.width,h=src.height; const S=src.getContext('2d').getImageData(0,0,w,h).data; const g=dst.getContext('2d'); const W=dst.width,H=dst.height; const id=g.getImageData(0,0,W,H); const O=id.data; const c=Math.cos(a), s=Math.sin(a);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){ const X=x-px-dx, Y=y-py-dy; const u=Math.round(c*X+s*Y+px-sh), v=Math.round(-s*X+c*Y+py); if(u<0||v<0||u>=w||v>=h) continue; const i=(v*w+u)*4; if(!S[i+3]) continue; const o=(y*W+x)*4; const f=dark?0.78:1; O[o]=S[i]*f; O[o+1]=S[i+1]*f; O[o+2]=S[i+2]*f; O[o+3]=255; }
  g.putImageData(id,0,0); }
function human23(id){ if(C23.hum.has(id)) return C23.hum.get(id); const d=MOBS[id]||(typeof NPCS!=='undefined'&&NPCS[id]); let ok=false; if(id==='kater'){ C23.hum.set(id,false); return false; }
  if(d){ const npc=typeof NPCS!=='undefined'&&NPCS[id]&&!MOBS[id]; ok=npc||(!d.animal&&!d.fly&&!d.mech22&&!d.part22&&(d.h||40)>=30&&(d.h||40)<=60&&(d.w||14)<=26&&!d.crawl&&!/spinne|hund|geier|kriecher|rex|glibber|frosch|kater|pony|einhorn|seelenfresser|fee|brocken|fettsack|fleischberg|doppelkopf|armige/.test(id)); }
  C23.hum.set(id,ok); return ok; }
function gen23(id,code,base){ const key=id+'|'+code; let r=C23.cache.get(key); if(r) return r; if(C23.cache.size>1500) C23.cache.clear();
  let p=base.parts; if(!p) p=base.parts=split23(base.cv); const w=p.w,h=p.h; const c=mkCanvas(w,h); const k=code[0], n=parseInt(code.slice(1))||0;
  let bob=0,ta=0,tdx=0,fa=0,ba=0,lf=0,lb=0,walk=false;
  if(k==='W'){ const ph=n/8*Math.PI*2; fa=0.36*Math.sin(ph); ba=-fa; lf=Math.cos(ph)>0.3?-1:0; lb=Math.cos(ph+Math.PI)>0.3?-1:0; bob=Math.abs(Math.sin(ph))<0.4?-1:0; ta=0.03; walk=true; }
  else if(k==='B'){ bob=n?1:0; }
  else if(k==='A'){ const t=[0.08,0.2,0.32,0.16][n]||0; ta=t; tdx=[0,1,3,1][n]||0; fa=-0.25*Math.min(1,n/2); ba=0.2*Math.min(1,n/2); }
  else if(k==='H'){ ta=-0.2; tdx=-1; fa=0.12; ba=-0.12; }
  const hx=p.mx, hy=p.hy; // Drehpunkte: Hüfte
  const sf=walk?(hx-p.fcx)*0.85:0, sb=walk?(hx-p.bcx)*0.85:0; // im Lauf beide Beine zur Hüftmitte, dann symmetrisch schwingen
  // Bein, das gerade vorn ist, zuletzt zeichnen
  const frontFirst=false; // hinteres (dunkles) Bein immer hinten
  const L1=()=>rot23(c,p.bl,-ba,hx,hy,0,lb,true,sb), L2=()=>rot23(c,p.fl,-fa,hx,hy,0,lf,false,sf);
  if(frontFirst){ L2(); } else L1(); rot23(c,p.top,-ta,hx,hy,tdx,bob,false); if(frontFirst) L1(); else L2();
  r={cv:c,w,h,hand:null}; C23.cache.set(key,r); return r; }
// Bereinigte Grundbilder
const _getSprite23=getSprite; getSprite=function(id,fr,rad){ const s=_getSprite23.apply(this,arguments); if(!C23.on||!s||!s.cv) return s; const big=(s.cv.width>90||s.cv.height>90);
  const isA=typeof A9MAP!=='undefined'&&A9MAP[id]; if(!isA||big) return s;
  if(!s.c23){ if(s.cv.width<4) return s; s.c23={cv:clean23(s.cv),w:0,h:0,hand:s.hand}; s.c23.w=s.c23.cv.width; s.c23.h=s.c23.cv.height; }
  return s.c23; };
const _spriteAnchor23=spriteAnchor; spriteAnchor=function(id,rad){ const a=_spriteAnchor23.apply(this,arguments); return a; };
// Bildcodes umlenken: Laufen/Stehen/Angriff/Treffer für menschliche Figuren generieren
const _frameFor23=frameFor; frameFor=function(e,isP){ const f=_frameFor23.apply(this,arguments); if(!C23.on||isP||!f||e.dead) return f; if(!human23(e.t)) return f;
  const c=f[0]; if(c==='w'){ e.w23=(e.w23||0); return 'W'+(Math.floor((e.walk||0)*0.9)%8); }
  if(c==='i'||c==='I'){ return 'B'+((Math.floor(G.clock*1.6+e.x*0.013))%2); }
  if(c==='a'){ return 'A'+Math.min(3,parseInt(f.slice(1))||0); }
  if(c==='h'){ return 'H0'; } return f; };
const _getSprite23b=getSprite; getSprite=function(id,fr,rad){ const c=fr&&fr[0]; if(C23.on&&(c==='W'||c==='B'||c==='A'||c==='H')&&human23(id)){ const base=getSprite(id,'i',rad); if(base&&base.cv&&base.cv.width>4) return gen23(id+'|'+(rad||''),fr,base); return _getSprite23b(id,'i',rad); } return _getSprite23b.apply(this,arguments); };
