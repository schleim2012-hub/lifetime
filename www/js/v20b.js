// Lifetime 2.0 – Teil B: Tiefenwirkung (Atmosphäre, Parallax-Mittelebene, Vordergrund-Silhouetten, Lichtstrahlen, Nebel, Mündungsfeuer, Licht auf Figuren)
'use strict';
const D20={fg:null,mid:{},motes:[],shaftT:0,shafts:[],flash:[],q:1};
function mk20(w,h){ const c=mkCanvas(w,h); return [c,c.getContext('2d')]; }
// ---------- vorgerenderte Texturen ----------
function buildFG20(){ const W=768; const out={};
  // Vordergrund-Gras/Farn (dunkel, leicht unscharf = Tiefenunschärfe)
  { const [c,g]=mk20(W,90); const r=rngSeed(2001); g.filter='blur(1.6px)'; g.fillStyle='#0a0806';
    for(let k=0;k<7;k++){ const cx=r()*W, wd=60+r()*120, h=18+r()*34; g.beginPath(); g.moveTo(cx-wd/2,90); g.quadraticCurveTo(cx,90-h*1.4,cx+wd/2,90); g.fill();
      for(let b=0;b<26;b++){ const bx=cx+(r()-0.5)*wd, bh=h*(0.8+r()*1.2), lean=(r()-0.5)*26; g.beginPath(); g.moveTo(bx-2,90); g.quadraticCurveTo(bx+lean*0.4,90-bh*0.6,bx+lean,90-bh); g.quadraticCurveTo(bx+lean*0.4+2,90-bh*0.55,bx+3,90); g.fill(); } }
    out.grass=c; }
  // Vordergrund-Felsen + Stalaktiten (Höhle)
  { const [c,g]=mk20(W,90); const r=rngSeed(2002); g.filter='blur(1.4px)'; g.fillStyle='#07060a';
    for(let k=0;k<5;k++){ const cx=r()*W, wd=70+r()*140, h=14+r()*40; g.beginPath(); g.moveTo(cx-wd/2,90); for(let i=0;i<=8;i++){ const t=i/8; g.lineTo(cx-wd/2+t*wd+(r()-0.5)*8, 90-Math.sin(t*Math.PI)*h*(0.7+r()*0.5)); } g.lineTo(cx+wd/2,90); g.fill(); }
    out.rock=c; }
  { const [c,g]=mk20(W,80); const r=rngSeed(2003); g.filter='blur(1.4px)'; g.fillStyle='#07060a'; g.fillRect(0,0,W,4);
    for(let k=0;k<16;k++){ const cx=r()*W, wd=8+r()*26, h=14+r()*58; g.beginPath(); g.moveTo(cx-wd/2,0); g.quadraticCurveTo(cx-wd*0.2,h*0.6,cx+(r()-0.5)*4,h); g.quadraticCurveTo(cx+wd*0.2,h*0.6,cx+wd/2,0); g.fill(); }
    out.stal=c; }
  // Äste von oben (Wald)
  { const [c,g]=mk20(W,70); const r=rngSeed(2004); g.filter='blur(1.8px)'; g.fillStyle='#090c07';
    for(let k=0;k<3;k++){ const x0=r()*W; g.lineWidth=5; g.strokeStyle='#090c07'; g.beginPath(); g.moveTo(x0,-4); g.quadraticCurveTo(x0+40,20,x0+90+r()*40,26+r()*16); g.stroke();
      for(let l=0;l<34;l++){ const t=r(); const lx=x0+t*120+(r()-0.5)*20, ly=4+t*30+(r()-0.5)*18; g.beginPath(); g.ellipse(lx,ly,5+r()*5,2.5+r()*2,r()*3,0,7); g.fill(); } }
    out.branch=c; }
  // weiche Nebelbank (kachelbar)
  { const [c,g]=mk20(W,60); const r=rngSeed(2005); g.filter='blur(7px)'; for(let k=0;k<40;k++){ const x=r()*W, y=20+r()*28, rr=20+r()*40; g.fillStyle=`rgba(255,255,255,${0.10+r()*0.12})`; g.beginPath(); g.ellipse(x,y,rr*1.8,rr*0.45,0,0,7); g.fill(); g.beginPath(); g.ellipse(x-W,y,rr*1.8,rr*0.45,0,0,7); g.fill(); g.beginPath(); g.ellipse(x+W,y,rr*1.8,rr*0.45,0,0,7); g.fill(); }
    out.fog=c; }
  // Lichtstrahl (vertikaler Verlauf, an den Rändern weich)
  { const [c,g]=mk20(64,256); const gx=g.createLinearGradient(0,0,64,0); gx.addColorStop(0,'rgba(255,255,255,0)'); gx.addColorStop(0.5,'rgba(255,255,255,1)'); gx.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=gx; g.fillRect(0,0,64,256);
    g.globalCompositeOperation='destination-in'; const gy=g.createLinearGradient(0,0,0,256); gy.addColorStop(0,'rgba(0,0,0,0.9)'); gy.addColorStop(0.6,'rgba(0,0,0,0.45)'); gy.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gy; g.fillRect(0,0,64,256); out.beam=c; }
  // Mündungsfeuer
  { const [c,g]=mk20(48,32); const gr=g.createRadialGradient(10,16,0,10,16,16); gr.addColorStop(0,'rgba(255,255,230,1)'); gr.addColorStop(0.35,'rgba(255,210,90,0.9)'); gr.addColorStop(1,'rgba(255,120,20,0)'); g.fillStyle=gr; g.fillRect(0,0,48,32);
    g.fillStyle='rgba(255,240,170,0.95)'; g.beginPath(); g.moveTo(6,16); g.lineTo(46,13); g.lineTo(30,16); g.lineTo(46,19); g.closePath(); g.fill(); g.beginPath(); g.moveTo(8,14); g.lineTo(26,4); g.lineTo(16,16); g.lineTo(26,28); g.closePath(); g.fill(); out.flash=c; }
  D20.fg=out; }
// Mittlere Parallax-Ebene: Silhouetten zwischen Hintergrund und Spielwelt (pro Biom)
function buildMid20(b){ const W=1024, H=130; const [c,g]=mk20(W,H); const r=rngSeed(b.length*977+31);
  const col={wald:'#2c4a38',kiefer:'#1f3d36',wueste:'#a8805a',verbrannt:'#2a2220',stadt:'#3a3e48',schnee:'#7a90a6',oedland:'#8a5040'}[b]||'#334';
  g.fillStyle=col; g.fillRect(0,H-12,W,12);
  if(b==='stadt'){ for(let x=0;x<W;){ const w=30+r()*60, h=40+r()*80; g.fillRect(x,H-12-h,w,h); if(r()<0.4){ g.fillRect(x+w*0.3,H-12-h-14,3,14); } g.fillStyle='rgba(255,210,120,0.0)'; g.fillStyle=col; x+=w+4+r()*20; } }
  else if(b==='wueste'||b==='oedland'){ for(let x=0;x<W;x+=1){ const h=14+Math.sin(x*0.012)*10+Math.sin(x*0.04+1)*5; g.fillRect(x,H-12-h,1,h); } for(let k=0;k<6;k++){ const x=r()*W; const h=26+r()*30; g.fillRect(x,H-12-h,4,h); g.fillRect(x-8,H-12-h*0.65,8,3); g.fillRect(x-8,H-12-h*0.65-8,3,8); g.fillRect(x+4,H-12-h*0.5,8,3); g.fillRect(x+9,H-12-h*0.5-9,3,9); } }
  else if(b==='verbrannt'){ for(let k=0;k<28;k++){ const x=r()*W, h=30+r()*70; g.fillRect(x,H-12-h,2+r()*2,h); if(r()<0.6) g.fillRect(x-6,H-12-h*0.7,8,2); } }
  else { const pine=b==='kiefer'||b==='schnee'; for(let k=0;k<(pine?44:30);k++){ const x=r()*W, h=40+r()*70; if(pine){ for(let y=0;y<h;y++){ const hw=1+y*0.24; g.fillRect(x-hw,H-12-h+y,hw*2,1); } } else { g.fillRect(x-1.5,H-12-h*0.5,3,h*0.5); g.beginPath(); g.ellipse(x,H-12-h*0.62,12+r()*10,h*0.32,0,0,7); g.fill(); } } }
  D20.mid[b]=c; return c; }
function camDepth20(){ const w=G.w; const P=G.player; const tx=Math.floor((G.cam.x+G.VW/2)/T), ty=(G.cam.y+G.VH/2)/T; const s=(w.sky&&w.sky[Math.max(0,Math.min(w.W-1,tx))])||84; return ty-s; }

// ---------- Hintergrund: Mittelebene + Luftperspektive ----------
const _drawBackground20=drawBackground;
drawBackground=function(){ _drawBackground20(); if(G.state!=='play'||!G.w||!G.w.feat||!G.w.feat.biomes||G.w.feat.sky20) return; try{
  const ws=biomeWeights5(); const VW=G.VW, VH=G.VH; const cam=G.cam; const dl=dayLight(); const f=0.62;
  const surf=((typeof surfSm23==='function'?surfSm23():84)*T-cam.y); // 2.3: ruhig, springt nicht mit dem Gelände
  const by=Math.round(surf+ (VH*0.55-surf)*0.35)+4; if(by<-10||by-130>VH) return;
  for(const b in ws){ const c=D20.mid[b]||buildMid20(b); const off=-(((cam.x*f)%1024)+1024)%1024; ctx.save(); ctx.globalAlpha=Math.min(1,ws[b])*0.95; for(let x=off;x<VW;x+=1024) ctx.drawImage(c,Math.round(x),by-130); if(by<VH){ ctx.fillStyle={wald:'#2c4a38',kiefer:'#1f3d36',wueste:'#a8805a',verbrannt:'#2a2220',stadt:'#3a3e48',schnee:'#7a90a6',oedland:'#8a5040'}[b]||'#334'; ctx.fillRect(0,by-1,VW,VH-by+1); } ctx.restore(); }
  // Dunst über der Mittelebene: weiter weg = heller/blasser (Luftperspektive)
  const hz=G.bloodmoon?'60,10,10':dl>0.6?'205,200,190':'40,48,70'; const gr=ctx.createLinearGradient(0,by-140,0,by+20); gr.addColorStop(0,`rgba(${hz},0)`); gr.addColorStop(0.7,`rgba(${hz},${0.22*Math.max(0.35,dl)})`); gr.addColorStop(1,`rgba(${hz},${0.3*Math.max(0.35,dl)})`);
  ctx.fillStyle=gr; ctx.fillRect(0,by-140,VW,160);
}catch(e){ if(!D20.e1){ D20.e1=1; console.error(e); } } };

// ---------- Nebel (vor dem Licht → wird nachts mit abgedunkelt) ----------
const _drawFog20=drawFog;
drawFog=function(ox,oy){ _drawFog20(ox,oy); if(G.state!=='play'||!G.w||!G.player) return; try{ if(!D20.fg) buildFG20();
  const VW=G.VW, VH=G.VH; const h=hour(); const dep=camDepth20();
  if(dep<10&&!G.w.feat.sky20){ // Bodennebel morgens/abends/nachts
    const k=(h<8.5?Math.max(0,1-(h-4)/4.5):h>18?Math.min(1,(h-18)/3):0)*0.9+0.18; const surf=(G.w.sky[Math.floor((G.cam.x+VW/2)/T)]||84)*T+oy;
    const c=D20.fg.fog; for(let L=0;L<2;L++){ const sp=L?0.75:1.15; const off=-(((G.cam.x*sp+G.clock*(L?4:7))%768)+768)%768; ctx.globalAlpha=k*(L?0.55:0.8); for(let x=off;x<VW;x+=768) ctx.drawImage(c,Math.round(x),Math.round(surf-44+L*10)); }
    ctx.globalAlpha=1; }
  else if(dep>=10){ // Höhlendunst: schwacher, kühler Schleier für Tiefenstaffelung
    const k=Math.min(1,(dep-10)/30); ctx.fillStyle=`rgba(40,46,62,${0.08*k})`; ctx.fillRect(0,0,VW,VH); }
}catch(e){ if(!D20.e2){ D20.e2=1; console.error(e); } } };

// ---------- nach dem Licht: Strahlen, Glühen, Staub, Mündungsfeuer, Licht auf Figuren, Vordergrund ----------
function lightTiles20(v){ const L=[]; for(let y=v.y0;y<=v.y1;y++)for(let x=v.x0;x<=v.x1;x++){ const t=tget(x,y); const d=TILES[t]; if(d&&d.light>=0.5) L.push({x:x*T+8,y:y*T+8,k:d.lcol==='blue'?'blue':d.lcol==='green'?'neon':'warm',t,s:d.light}); if(L.length>60) return L; } return L; }
function sunShafts20(v){ const dl=dayLight(); const dep=camDepth20(); if(dl<0.35||dep>6) return; const h=hour(); const VW=G.VW, VH=G.VH; const c=D20.fg.beam;
  const ang=(h-13)/7*0.55; const warm=h<9||h>16.5; ctx.save(); ctx.globalCompositeOperation='lighter';
  for(let i=0;i<5;i++){ const ph=i*1.7+G.cam.x*0.0006; const x=((i*211+G.cam.x*-0.08)%(VW+260)+VW+260)%(VW+260)-130; const a=(0.035+0.03*Math.sin(G.clock*0.35+ph))*(warm?1.5:1)*dl*(1-Math.max(0,dep)/6);
    ctx.globalAlpha=Math.max(0,a); ctx.save(); ctx.translate(x,-20); ctx.rotate(ang); ctx.filter='none'; ctx.drawImage(c,-30-i*6,0,60+i*14,VH*1.25); ctx.restore(); }
  ctx.restore(); }
function caveShafts20(v){ // Licht fällt durch Öffnungen nach unten in Höhlen
  if(dayLight()<0.4) return; const now=G.clock; if(now-D20.shaftT>0.4){ D20.shaftT=now; D20.shafts=[]; const w=G.w;
    for(let x=v.x0;x<=v.x1;x++){ const s=w.sky[x]||0; if(v.y1<s+3) continue; // Spalte offen bis in die Höhle?
      let y=s; while(y<v.y1&&!TILES[tget(x,y)].s&&bget(x,y)===0) y++; if(y-s>=8&&y>v.y0) D20.shafts.push({x,y0:s,y1:y}); } }
  if(!D20.shafts.length) return; ctx.save(); ctx.globalCompositeOperation='lighter'; const c=D20.fg.beam;
  for(const s of D20.shafts){ ctx.globalAlpha=0.06*dayLight(); ctx.drawImage(c,s.x*T+v.ox-10,s.y0*T+v.oy,T+20,(s.y1-s.y0)*T+14); }
  ctx.restore(); }
function bloom20(v,L){ ctx.save(); ctx.globalCompositeOperation='lighter';
  for(const l of L){ const x=l.x+v.ox, y=l.y+v.oy; const fl=0.9+Math.sin(G.clock*9+l.x)*0.06+Math.sin(G.clock*23+l.y)*0.04; const r=(l.t===21||l.t===22?150:170)*fl; ctx.globalAlpha=0.34*Math.min(1,l.s);
    ctx.drawImage(LOOK.glow[l.k]||LOOK.glow.warm,x-r,y-r,r*2,r*2); }
  ctx.restore();
  // Staubpartikel in der Nähe von Lichtquellen
  if(L.length&&D20.motes.length<70&&Math.random()<0.5){ const l=L[(Math.random()*L.length)|0]; D20.motes.push({x:l.x+(Math.random()-0.5)*80,y:l.y+(Math.random()-0.5)*60,vx:(Math.random()-0.5)*4,vy:-2-Math.random()*3,life:3+Math.random()*3,k:l.k}); }
  ctx.save(); ctx.globalCompositeOperation='lighter'; for(let i=D20.motes.length-1;i>=0;i--){ const m=D20.motes[i]; m.life-=1/60; m.x+=m.vx/60+Math.sin(G.clock+m.y*0.1)*0.05; m.y+=m.vy/60; if(m.life<=0){ D20.motes.splice(i,1); continue; }
    ctx.globalAlpha=Math.min(1,m.life)*0.55; ctx.fillStyle=m.k==='blue'?'#9fd0ff':m.k==='neon'?'#b8ff9a':'#ffd9a0'; ctx.fillRect(Math.round(m.x+v.ox),Math.round(m.y+v.oy),1,1); } ctx.restore(); }
function rim20(v,L){ // Figuren nahe einer Lichtquelle bekommen eine warme Lichtkante zur Lichtseite
  const list=[G.player].concat(G.ents.filter(e=>!e.dead&&(e.kind==='mob'||e.kind==='npc'))); ctx.save(); ctx.globalCompositeOperation='lighter';
  for(const e of list){ if(!e) continue; const cx=e.x+e.w/2, cy=e.y+e.h/2; const sx=cx+v.ox, sy=cy+v.oy; if(sx<-40||sx>G.VW+40||sy<-40||sy>G.VH+40) continue; let best=null,bd=1e9;
    for(const l of L){ const d=Math.hypot(l.x-cx,l.y-cy); if(d<bd){ bd=d; best=l; } } if(!best||bd>7*T) continue; const k=1-bd/(7*T); const dx=(best.x-cx)/(bd||1), dy=(best.y-cy)/(bd||1); const r=Math.max(e.w,e.h)*0.8;
    ctx.globalAlpha=0.32*k; ctx.drawImage(LOOK.glow[best.k]||LOOK.glow.warm,sx+dx*e.w*0.45-r,sy+dy*e.h*0.3-r,r*2,r*2); }
  ctx.restore(); }
function flashes20(v){ if(!D20.flash.length) return; ctx.save(); ctx.globalCompositeOperation='lighter';
  for(let i=D20.flash.length-1;i>=0;i--){ const f=D20.flash[i]; f.t-=1/60; if(f.t<=0){ D20.flash.splice(i,1); continue; } const k=f.t/f.t0; const x=f.x+v.ox, y=f.y+v.oy;
    ctx.globalAlpha=0.65*k; const r=70+f.big*40; ctx.drawImage(LOOK.glow.warm,x-r,y-r,r*2,r*2);
    ctx.globalAlpha=Math.min(1,k*1.4); ctx.save(); ctx.translate(x,y); ctx.rotate(f.a); const s=0.7+f.big*0.4+Math.random()*0.25; ctx.drawImage(D20.fg.flash,-6*s,-16*s,48*s,32*s); ctx.restore(); }
  ctx.restore(); }
function tracers20(v){ ctx.save(); ctx.globalCompositeOperation='lighter'; for(const p of G.proj){ if(p.type!=='bullet') continue; const x=p.x+v.ox, y=p.y+v.oy; const sp=Math.hypot(p.vx,p.vy)||1; const L=14;
    ctx.globalAlpha=0.75; ctx.strokeStyle='#ffe9a0'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-p.vx/sp*L,y-p.vy/sp*L); ctx.stroke(); ctx.globalAlpha=0.25; ctx.drawImage(LOOK.glow.warm,x-10,y-10,20,20); } ctx.restore(); }
function foreground20(){ const VW=G.VW, VH=G.VH; const dep=camDepth20(); const fg=D20.fg; if(G.w.feat.sky20) return; const f=1.35;
  const draw=(c,y,al,sp,sc)=>{ sc=sc||1; const w=768*sc; const off=-(((G.cam.x*sp)%w)+w)%w; ctx.globalAlpha=al; for(let x=off;x<VW;x+=w) ctx.drawImage(c,Math.round(x),Math.round(y),Math.round(w),Math.round(c.height*sc)); };
  ctx.save(); const dl=Math.max(0.5,dayLight());
  if(dep<8){ const b=biomeAt(Math.floor((G.cam.x+VW/2)/T)); const surf=(G.w.sky[Math.floor((G.cam.x+VW/2)/T)]||84)*T-G.cam.y; const y=surf-90*0.5+22; if(y<VH-20&&y>VH*0.3){
    if(b!=='stadt') draw(fg.grass,y,0.62,f,0.5); else draw(fg.rock,y+6,0.75,f,0.5); }
    if(b==='wald'||b==='kiefer') draw(fg.branch,-8,0.85*dl,f*1.1); }
  else { draw(fg.rock,VH-58,0.95,f); draw(fg.stal,-4,0.95,f*1.08); }
  ctx.restore(); }
const _drawLight20=drawLight;
drawLight=function(v){ _drawLight20(v); if(G.state!=='play'||!G.w) return; try{ if(!D20.fg) buildFG20(); const L=lightTiles20(v);
  if(!G.w.feat.sky20){ sunShafts20(v); caveShafts20(v); }
  bloom20(v,L); if(L.length) rim20(v,L); tracers20(v); flashes20(v);
  if(G.opts.fg20!==false) foreground20();
}catch(e){ if(!D20.e3){ D20.e3=1; console.error(e); } } };

// ---------- Mündungsfeuer + Hülsen beim Schießen ----------
const _fireAt20=fireAt; fireAt=function(d,tx,ty){ const P=G.player; const cd0=P.cd; const n0=G.proj.length; const r=_fireAt20.apply(this,arguments);
  try{ if(G.proj.length>n0&&d.ranged&&d.ranged.ammo!=='pfeil'){ const cx=P.x+P.w/2, cy=P.y+17; const a=Math.atan2(ty-cy,tx-cx); const big=(d.ranged.pellets||1)>1?1:0;
      D20.flash.push({x:cx+Math.cos(a)*12,y:cy+Math.sin(a)*12,a,t:0.07,t0:0.07,big}); G.cam.shake=Math.max(G.cam.shake,big?4:2.5);
      G.parts.push({x:cx,y:cy,vx:-P.dir*(40+Math.random()*40),vy:-90-Math.random()*50,life:1.2,col:'#d8b060',sz:1,grav:520});
      for(let i=0;i<3+big*3;i++) G.parts.push({x:cx+Math.cos(a)*14,y:cy+Math.sin(a)*14,vx:Math.cos(a)*30+(Math.random()-0.5)*20,vy:Math.sin(a)*30-8-Math.random()*10,life:0.7+Math.random()*0.5,col:Math.random()<0.5?'#8a8480':'#6a6460',sz:2,grav:-10,dust:true}); } }catch(e){}
  return r; };

// Licht: weicherer Abfall in Luft + minimale Grundhelligkeit (Silhouetten bleiben lesbar)
const _computeLight20=computeLight; computeLight=function(x0,y0,w,h){ _computeLight20(x0,y0,w,h); const n=w*h; for(let i=0;i<n;i++){ const l=LG[i]; LG[i]=l<0.06?0.06:l<0.6?l*1.12:l; } };
