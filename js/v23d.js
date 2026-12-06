// Lifetime 2.3 – Teil D: Einheitliche Icons wie Terraria-Items – alle Gegenstände durch denselben Normalisierer:
// auf Inhalt zuschneiden, auf gleiche Größe bringen (28 px in 32 px), Palette 16 Farben, flache Icons bekommen 3-Ton-Fase
// (oben-links hell, unten-rechts dunkel), überall dieselbe 1-px-Kontur.
'use strict';
const I23={done:{},busy:false,n:0,mine:{}};
function norm23(src,S,fill){ // src: Canvas/Image → neues Canvas S×S
  const w=src.width,h=src.height; if(!w||!h) return null; const t=mkCanvas(w,h), tg=t.getContext('2d'); tg.drawImage(src,0,0); const D=tg.getImageData(0,0,w,h).data;
  let x0=w,x1=-1,y0=h,y1=-1; for(let y=0;y<h;y++)for(let x=0;x<w;x++) if(D[(y*w+x)*4+3]>60){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; } if(x1<0) return null;
  const bw=x1-x0+1, bh=y1-y0+1; let k=Math.min(fill/bw,fill/bh); if(k>=1) k=Math.max(1,Math.floor(k+0.25)); const ow=Math.max(1,Math.round(bw*k)), oh=Math.max(1,Math.round(bh*k));
  const c=mkCanvas(S,S), g=c.getContext('2d'); g.imageSmoothingEnabled=k<1; g.drawImage(t,x0,y0,bw,bh,Math.round((S-ow)/2),Math.round((S-oh)/2+(S>20?0.5:0)),ow,oh);
  const id=g.getImageData(0,0,S,S), O=id.data; const px=[]; for(let i=0;i<S*S;i++){ if(O[i*4+3]>=100){ O[i*4+3]=255; px.push([O[i*4],O[i*4+1],O[i*4+2]]); } else O[i*4+3]=0; }
  const P=medianCut23(px,16); const near=(r,gg,b)=>{ let bi=0,bd=1e9; for(let i=0;i<P.length;i++){ const q=P[i]; const d=(q[0]-r)**2*0.3+(q[1]-gg)**2*0.59+(q[2]-b)**2*0.11; if(d<bd){ bd=d; bi=i; } } return P[bi]; };
  const cols=new Set(); for(let i=0;i<S*S;i++){ if(!O[i*4+3]) continue; const q=near(O[i*4],O[i*4+1],O[i*4+2]); O[i*4]=q[0]; O[i*4+1]=q[1]; O[i*4+2]=q[2]; cols.add(q.join()); }
  const A=new Uint8Array(S*S); for(let i=0;i<S*S;i++) A[i]=O[i*4+3]?1:0; const ok=(x,y)=>x>=0&&y>=0&&x<S&&y<S&&A[y*S+x];
  if(cols.size<=5){ // flach → Fase
    for(let y=0;y<S;y++)for(let x=0;x<S;x++){ if(!A[y*S+x]) continue; const i=(y*S+x)*4; const tl=!ok(x-1,y)||!ok(x,y-1), br=!ok(x+1,y)||!ok(x,y+1); const f=tl&&!br?1.28:br&&!tl?0.68:1; if(f!==1){ O[i]=Math.min(255,O[i]*f+(f>1?18:0)); O[i+1]=Math.min(255,O[i+1]*f+(f>1?18:0)); O[i+2]=Math.min(255,O[i+2]*f+(f>1?18:0)); } } }
  let dl=1e9,dc=[0,0,0]; for(const q of P){ const l=q[0]+q[1]+q[2]; if(l<dl){ dl=l; dc=q; } } const oc=[Math.min(34,dc[0]*0.45)|0,Math.min(26,dc[1]*0.45)|0,Math.min(22,dc[2]*0.45)|0];
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){ const k2=y*S+x; if(A[k2]) continue; if(ok(x-1,y)||ok(x+1,y)||ok(x,y-1)||ok(x,y+1)){ const i=k2*4; O[i]=oc[0]; O[i+1]=oc[1]; O[i+2]=oc[2]; O[i+3]=255; } }
  g.putImageData(id,0,0); return c; }
function sig23(id){ const u=GFX.iconURL&&GFX.iconURL[id]; const c=GFX.icons&&GFX.icons[id]; return (u&&typeof u==='string'?u.length+':'+u.slice(-24):'')+'|'+(c?(c.__n23?'n':'c'):''); }
function iconPass23(){ if(!GFX.icons||!GFX.icons.hand) return; for(const id in ITEMS){ if(id==='hand') continue; const d=I23.done[id]; const sg=sig23(id); if(d&&d.sig===sg) continue;
    const u=GFX.iconURL[id]; const c16=GFX.icons[id];
    const fin=(src)=>{ try{ const big=norm23(src,32,28); if(!big) return; const sm=norm23(src,16,14); const url=big.toDataURL(); GFX.iconURL[id]=url; I23.mine[id]=url;
        let c=GFX.icons[id]; if(!c){ c=mkCanvas(16,16); GFX.icons[id]=c; } const g=c.getContext('2d'); g.clearRect(0,0,16,16); g.drawImage(sm,0,0); c.__n23=1; I23.done[id]={sig:sig23(id)}; I23.n++; }catch(e){} };
    if(u&&typeof u==='string'&&u.startsWith('data:')&&u!==I23.mine[id]){ const im=new Image(); im.onload=()=>fin(im); im.src=u; I23.done[id]={sig:'loading'}; }
    else if(c16&&!c16.__n23){ fin(c16); } } }
setTimeout(iconPass23,2600); setTimeout(iconPass23,5400); setTimeout(iconPass23,7800); setInterval(()=>{ try{ iconPass23(); }catch(e){} },4000);
