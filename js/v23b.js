// Lifetime 2.3 – Teil B: Neuer Spieler-Held als Teile-Rig (Kopf, Rumpf, Arme, Beine, Stiefel) – sauberes Pixel-Art,
// 1-px-Kontur, 3 Tonstufen, innere Konturen zwischen Gliedmaßen. Animationen: Idle (Atmen), Laufen (14 Frames),
// Springen, Fallen, Schwingen (6), Zielen (12 Winkel), Treffer, Klettern, Sitzen, Tod. Posen-Vorlage: Clint Bellanger
// „Platformer Animations“ (CC-BY 3.0, opengameart.org). Aussehen nach Petes Absturz-Überlebendem.
'use strict';
const H23={W:40,H:54,FY:51,cache:new Map(),on:true,death:0};
function hx23(c){ if(c[0]!=='#'){ const m=c.match(/\d+/g)||[128,128,128]; return [+m[0],+m[1],+m[2]]; } if(c.length===4) c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]; return [1,3,5].map(i=>parseInt(c.slice(i,i+2),16)); }
function tone23(c,f,warm){ const [r,g,b]=hx23(c); const k=f<1?f:1; const add=f>1?(f-1)*255*0.55:0; let R=r*k+add, G2=g*k+add, B=b*k+add; if(f<1&&warm){ R*=0.98; B*=1.06; } return (255<<24)|(Math.min(255,B|0)<<16)|(Math.min(255,G2|0)<<8)|Math.min(255,R|0); }
function pal23(base){ return [tone23(base,1.18),tone23(base,1),tone23(base,0.72,1)]; } // hell, mittel, dunkel
const OUT23=tone23('#1c120c',1);
// Ebene: Farbpuffer + Maske
function lay23(){ return {c:new Uint32Array(H23.W*H23.H),m:new Uint8Array(H23.W*H23.H)}; }
function put23(L,x,y,col){ x|=0; y|=0; if(x<0||y<0||x>=H23.W||y>=H23.H) return; const k=y*H23.W+x; L.c[k]=col; L.m[k]=1; }
// Glied als Kapsel A→B, Radius r, zylindrisch schattiert (Licht von oben-vorn)
function limb23(L,ax,ay,bx,by,r,P3){ const dx=bx-ax, dy=by-ay, l2=dx*dx+dy*dy||1, len=Math.sqrt(l2); const nx=-dy/len, ny=dx/len; const x0=Math.floor(Math.min(ax,bx)-r-1), x1=Math.ceil(Math.max(ax,bx)+r+1), y0=Math.floor(Math.min(ay,by)-r-1), y1=Math.ceil(Math.max(ay,by)+r+1);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){ const px=x+0.5-ax, py=y+0.5-ay; let t=(px*dx+py*dy)/l2; t=t<0?0:t>1?1:t; const qx=px-dx*t, qy=py-dy*t; const d=Math.sqrt(qx*qx+qy*qy); if(d>r) continue;
    const s=(qx*nx+qy*ny); const lit=-(nx*0.45+ny*0.9)*s; // Seite zum Licht
    put23(L,x,y,lit>r*0.45?P3[0]:lit<-r*0.35?P3[2]:P3[1]); } }
function blob23(L,cx,cy,rx,ry,P3){ for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){ const u=(x+0.5-cx)/rx, v=(y+0.5-cy)/ry; const d=u*u+v*v; if(d>1) continue; put23(L,x,y,(u*0.5+v*0.85)<-0.45?P3[0]:(u*0.4+v*0.9)>0.5?P3[2]:P3[1]); } }
// Ebene mit eigener Kontur auf den Rahmen setzen (innere Konturen über darunterliegenden Teilen)
function comp23(F,L){ const W=H23.W,H=H23.H; for(let y=0;y<H;y++)for(let x=0;x<W;x++){ const k=y*W+x; if(L.m[k]) continue; if((x>0&&L.m[k-1])||(x<W-1&&L.m[k+1])||(y>0&&L.m[k-W])||(y<H-1&&L.m[k+W])){ F.c[k]=OUT23; F.m[k]=1; } }
  for(let k=0;k<W*H;k++) if(L.m[k]){ F.c[k]=L.c[k]; F.m[k]=1; } }
function dir23(a,l){ return [Math.sin(a)*l,Math.cos(a)*l]; }
// ---- Posen ----
function pose23(an,f,arg){ const p={tf:0,sf:0,tb:0,sb:0,uaf:0.12,faf:0.35,uab:-0.1,fab:0.2,lean:0,head:0,bob:0,crouch:0};
  if(an==='idle'){ const b=Math.sin(f/4*Math.PI*2); p.bob=b>0.3?1:0; p.uaf=0.1+b*0.04; p.uab=-0.08-b*0.04; p.tf=0.06; p.sf=0.0; p.tb=-0.06; p.sb=-0.06; }
  else if(an==='walk'){ const ph=f/14*Math.PI*2; const A=0.44; p.tf=A*Math.sin(ph); p.sf=p.tf-(0.1+0.8*Math.max(0,Math.cos(ph))); p.tb=A*Math.sin(ph+Math.PI); p.sb=p.tb-(0.1+0.8*Math.max(0,Math.cos(ph+Math.PI)));
    p.uaf=-0.5*Math.sin(ph); p.faf=p.uaf+0.45; p.uab=0.5*Math.sin(ph); p.fab=p.uab+0.45; p.lean=0.06; }
  else if(an==='jump'){ p.tf=1.05; p.sf=0.05; p.tb=-0.3; p.sb=-0.75; p.uaf=2.3; p.faf=2.7; p.uab=-0.8; p.fab=-0.4; p.lean=0.05; }
  else if(an==='fall'){ p.tf=0.45; p.sf=-0.25; p.tb=-0.2; p.sb=-0.65; p.uaf=2.0; p.faf=2.5; p.uab=-1.9; p.fab=-2.3; }
  else if(an==='swing'){ const e=f/5; const k=e<0.5?Math.pow(e*2,1.5)/2:1-Math.pow((1-e)*2,1.5)/2; p.uaf=-2.55+k*3.3; p.faf=p.uaf; p.uab=-0.3+k*0.4; p.fab=p.uab+0.3; p.lean=-0.04+k*0.12; p.tf=0.25*k; p.sf=0.05; p.tb=-0.18; p.sb=-0.25; }
  else if(an==='aim'){ const a=arg; p.uaf=a; p.faf=a; p.uab=a*0.6; p.fab=a*0.6+0.2; p.tf=0.12; p.sf=0; p.tb=-0.12; p.sb=-0.15; }
  else if(an==='hurt'){ p.lean=-0.18; p.uaf=1.0; p.faf=1.6; p.uab=-1.2; p.fab=-0.8; p.tf=0.3; p.sf=-0.2; p.tb=-0.25; p.sb=-0.4; p.head=-1; }
  else if(an==='climb'){ const s=f?1:-1; p.uaf=2.7+0.25*s; p.faf=2.9+0.2*s; p.uab=2.7-0.25*s; p.fab=2.9-0.2*s; p.tf=0.5+0.4*s; p.sf=-0.3; p.tb=0.5-0.4*s; p.sb=-0.3; }
  else if(an==='sit'){ p.tf=1.45; p.sf=0.1; p.tb=1.35; p.sb=0.05; p.uaf=0.4; p.faf=1.1; p.uab=0.3; p.fab=1.0; p.crouch=6; }
  return p; }
// ---- Kopf (Blick nach rechts): h Haar, d Haar dunkel, s Haut, S Haut Schatten, e Auge, b Bartschatten, o Ohr ----
const HEAD23=['....hhhhh...','..hhhhhhhhh.','.hhhhhdhhhhh','.hhdhhhhhhh.','.hdhhhsssss.','.hdhhsssssss','.hdhossesss.','.hhdoSssssss','..dSssssss..','..SSssbbbs..','...Ssbbbb...','....SSSS....'];
function head23(L,ox,oy,C){ for(let j=0;j<HEAD23.length;j++){ const row=HEAD23[j]; for(let i=0;i<row.length;i++){ const ch=row[i]; if(ch==='.') continue; const col={h:C.hair[1],d:C.hair[2],s:C.skin[1],S:C.skin[2],e:OUT23,b:tone23(C.skinB,1),o:C.skin[2]}[ch]; put23(L,ox+i,oy+j,col); } }
  put23(L,ox+3,oy+1,C.hair[0]); put23(L,ox+4,oy+1,C.hair[0]); put23(L,ox+5,oy+0,C.hair[0]); put23(L,ox+6,oy+2,C.hair[0]); put23(L,ox+8,oy+5,C.skin[0]); put23(L,ox+7,oy+4,C.skin[0]); }
function frame23(an,f,look,arg){ const key=an+f+'|'+(arg==null?'':arg.toFixed(2))+'|'+look.key; let r=H23.cache.get(key); if(r) return r; if(H23.cache.size>900) H23.cache.clear();
  const C={hair:pal23(look.hair||'#5c3a22'),skin:pal23('#d9a07a'),skinB:'#b98266',shirt:pal23(look.shirt||'#d6ccb6'),pants:pal23(look.pants||'#36445e'),shoes:pal23(look.shoes||'#5a3a24'),pack:pal23('#6e5232'),strap:tone23('#4a3420',1)};
  const p=pose23(an,f,arg); const W=H23.W; const cx=20;
  // Gelenke (vor Bodenausgleich)
  let hipY=33+p.crouch; const lean=p.lean; const shX=cx+Math.round(Math.sin(lean)*12), shY=hipY-12; const hip=[cx,hipY];
  const knF=[hip[0]+dir23(p.tf,8)[0],hip[1]+dir23(p.tf,8)[1]], anF=[knF[0]+dir23(p.sf,8)[0],knF[1]+dir23(p.sf,8)[1]];
  const knB=[hip[0]-1+dir23(p.tb,8)[0],hip[1]+dir23(p.tb,8)[1]], anB=[knB[0]+dir23(p.sb,8)[0],knB[1]+dir23(p.sb,8)[1]];
  let dy=0; if(an!=='jump'&&an!=='fall'&&an!=='climb'&&an!=='sit') dy=H23.FY-2-Math.max(anF[1],anB[1]); else if(an==='sit') dy=0; else dy=H23.FY-2-Math.max(anF[1],anB[1])-2;
  dy=Math.round(dy)-p.bob; const Y=v=>v+dy;
  const shF=[shX+1,shY+2], shB=[shX-2,shY+2];
  const elF=[shF[0]+dir23(p.uaf,7)[0],shF[1]+dir23(p.uaf,7)[1]], haF=[elF[0]+dir23(p.faf,6)[0],elF[1]+dir23(p.faf,6)[1]];
  const elB=[shB[0]+dir23(p.uab,7)[0],shB[1]+dir23(p.uab,7)[1]], haB=[elB[0]+dir23(p.fab,6)[0],elB[1]+dir23(p.fab,6)[1]];
  const F=lay23(), A=lay23(); const dk=P3=>P3.map(c=>{ const r=c&255,g=(c>>8)&255,b=(c>>16)&255; return (255<<24)|((b*0.78)<<16)|((g*0.76)<<8)|(r*0.76); });
  // hinterer Arm
  { const L=lay23(); limb23(L,shB[0],Y(shB[1]),elB[0],Y(elB[1]),1.9,dk(C.shirt)); limb23(L,elB[0],Y(elB[1]),haB[0],Y(haB[1]),1.5,dk(C.skin)); blob23(L,haB[0],Y(haB[1]),1.6,1.6,dk(C.skin)); comp23(F,L); }
  // hinteres Bein + Stiefel
  const leg=(kn,an_,sa,P,S,dark)=>{ const L=lay23(); const pp=dark?dk(P):P, ss=dark?dk(S):S; limb23(L,hip[0]-(dark?1:0),Y(hip[1]),kn[0],Y(kn[1]),2.6,pp); limb23(L,kn[0],Y(kn[1]),an_[0],Y(an_[1]),2.2,pp);
    const fx=Math.round(an_[0]), fy=Math.round(Y(an_[1])); const c=Math.cos(sa*0.6), s=Math.sin(sa*0.6); for(let j=-1;j<=1;j++)for(let i=-2;i<=3;i++){ if(j===-1&&i>1) continue; const rx=i*c-j*s, ry=i*s+j*c; put23(L,Math.round(fx+rx),Math.round(fy+1+ry),j===1?ss[2]:i>=2?ss[0]:ss[1]); } comp23(F,L); };
  leg(knB,anB,p.sb,C.pants,C.shoes,true);
  // Rucksack
  { const L=lay23(); const bx=shX-9, by=Y(shY)+1; for(let j=0;j<10;j++)for(let i=0;i<5;i++) put23(L,bx+i,by+j,j===0||i===0?C.pack[0]:j>7||i===4?C.pack[2]:C.pack[1]); put23(L,bx+1,by+3,C.strap); put23(L,bx+2,by+3,C.strap); comp23(F,L); }
  // Rumpf (Hemd), Gürtel
  { const L=lay23(); for(let y=Y(shY);y<=Y(hipY)+1;y++){ const t=(y-Y(shY))/(hipY-shY); const xm=shX+(cx-shX)*t; const hw=t<0.15?4.5:4; for(let x=Math.round(xm-hw-0.5);x<=Math.round(xm+hw-0.5);x++){ const e=x-(xm-hw); const col=y>=Y(hipY)?C.pants[1]:e<1.3?C.shirt[0]:e>hw*2-1.6?C.shirt[2]:C.shirt[1]; put23(L,x,y,col); } }
    const by=Y(hipY)-1; for(let x=cx-3;x<=cx+3;x++) put23(L,x,by,C.strap); put23(L,cx+2,by,tone23('#c8a050',1));
    for(let k=0;k<7;k++) put23(L,Math.round(shX-2+k*0.8),Y(shY)+1+k,C.strap); // Rucksackgurt
    put23(L,shX+1,Y(shY),C.skin[1]); put23(L,shX+2,Y(shY),C.skin[1]); comp23(F,L); }
  leg(knF,anF,p.sf,C.pants,C.shoes,false);
  // Kopf + Kopfbedeckung
  { const L=lay23(); const hx=shX-5, hy=Y(shY)-12+(p.head||0); head23(L,hx,hy,C);
    if(look.hat){ const hc=pal23(look.hatCol||'#555555'); for(let i=0;i<11;i++) for(let j=0;j<4;j++) put23(L,hx+i,hy-1+j,j===0?hc[0]:j===3?hc[2]:hc[1]); if(look.hat==='helm'){ for(let i=-1;i<11;i++) put23(L,hx+i,hy+3,hc[2]); } else { for(let i=4;i<12;i++) put23(L,hx+i,hy+3,hc[2]); } }
    if(look.mask){ for(let i=5;i<11;i++) for(let j=6;j<10;j++) put23(L,hx+i,hy+j,j===6?tone23('#4a4a4a',1):tone23('#2c2c2c',1)); put23(L,hx+9,hy+8,tone23('#6a8a6a',1)); }
    comp23(F,L); }
  // vorderer Arm (eigene Ebene: Werkzeug liegt dazwischen)
  { const L=lay23(); limb23(L,shF[0],Y(shF[1]),elF[0],Y(elF[1]),2.2,C.shirt); limb23(L,elF[0],Y(elF[1]),haF[0],Y(haF[1]),1.7,C.skin); blob23(L,haF[0],Y(haF[1]),1.9,1.9,C.skin); comp23(A,L); }
  const mk=(B)=>{ const c=mkCanvas(W,H23.H); const g=c.getContext('2d'); const id=g.createImageData(W,H23.H); new Uint32Array(id.data.buffer).set(B.c.map((v,i)=>B.m[i]?v:0)); g.putImageData(id,0,0); return c; };
  r={body:mk(F),arm:mk(A),hand:{x:haF[0],y:Y(haF[1])},ang:p.faf,head:{x:shX,y:Y(shY)-6}}; H23.cache.set(key,r); return r; }
// ---- Animationszustand ----
function anim23(P){ const it=heldItem(); const d=ITEMS[it]||{};
  if(P.hurtT>0.15) return ['hurt',0];
  if(V10&&V10.swOn) return ['swing',Math.min(5,Math.floor((V10.sw%0.3)/0.3*6))];
  if(P.attackT>0&&(d.ranged||d.dmg||d.tool)&&!d.ranged){ P.sw23=(P.sw23||0); return ['swing',Math.min(5,Math.floor((1-P.attackT/0.2)*6))]; }
  if(d.ranged&&(P.attackT>0||P.aim23>0)){ const a=P.aimA23==null?Math.PI/2:P.aimA23; const q=Math.round(a/(Math.PI/11))*(Math.PI/11); return ['aim',0,Math.max(0,Math.min(Math.PI,q))]; }
  if(P.climb) return ['climb',((G.clock*6)|0)%2];
  if(P.sit9) return ['sit',0];
  if(!P.onGround){ return P.vy<0?['jump',0]:['fall',0]; }
  if(Math.abs(P.vx)>12){ P.wph23=((P.wph23||0)+Math.abs(P.vx)*(G.dt23||0.016)/2.4)%14; return ['walk',Math.floor(P.wph23)]; }
  return ['idle',Math.floor(G.clock*2.2)%4]; }
const _update23b=update; update=function(dt){ G.dt23=dt; _update23b(dt); try{ const P=G.player; if(!P) return; if(P.aim23>0) P.aim23-=dt;
  }catch(e){} };
const _fireAt23=fireAt; fireAt=function(d,tx,ty){ try{ const P=G.player; const cx=P.x+P.w/2, cy=P.y+17; P.aimA23=Math.atan2(Math.abs(tx-cx),ty-cy); P.aim23=0.45; }catch(e){} return _fireAt23.apply(this,arguments); };
const EMPTY23={cv:null,hand:{x:20,y:24}};
const _drawPlayer23=drawPlayer; drawPlayer=function(ox,oy){ const P=G.player; if(!H23.on||!P) return _drawPlayer23.apply(this,arguments);
  // übrige Ebenen (Flügel, Haken, Raketen, Feenflügel …) ohne alten Körper zeichnen
  if(!EMPTY23.cv) EMPTY23.cv=mkCanvas(34,44); const hf=heroFrame9, sw=V10.swOn, hh=V10.hideHeld; heroFrame9=function(){ return EMPTY23; }; V10.swOn=false; V10.hideHeld=true;
  try{ if(!P.dead) _drawPlayer23.apply(this,arguments); } finally { heroFrame9=hf; V10.swOn=sw; V10.hideHeld=hh; }
  if(!P.dead&&P.inv_t>0&&((G.clock*20)|0)%2) return;
  const look=heroLook9(P); const x=Math.round(P.x+P.w/2+ox), y=Math.round(P.y+P.h+oy);
  let an,f,arg; if(P.dead){ an='hurt'; f=0; } else [an,f,arg]=anim23(P);
  const fr=frame23(an,f,look,arg);
  ctx.save(); ctx.translate(x,y+(an==='sit'?2:0)); if(P.dir<0) ctx.scale(-1,1);
  if(P.dead){ H23.death=Math.min(1,(H23.death||0)+(G.dt23||0.016)*2.5); ctx.rotate(-H23.death*Math.PI/2); ctx.globalAlpha=1-Math.max(0,H23.death-0.6)*0.6; } else H23.death=0;
  try{ if(V22D&&V22D.land>0){ const k=Math.min(1,V22D.land/0.26)*(V22D.lk||1); ctx.scale(1+0.12*k,1-0.12*k); } }catch(e){}
  const dx=-20, dy=-H23.FY; const red=P.hurtT>0&&((G.clock*24)|0)%2;
  const blit=(c)=>{ if(red){ ctx.drawImage(tintW9(c),dx,dy); } else ctx.drawImage(c,dx,dy); };
  blit(fr.body);
  // gehaltener Gegenstand zwischen Körper und vorderem Arm
  const it=_heldItem10?_heldItem10():heldItem(); const d=ITEMS[it]||{}; const ic=GFX.icons[it];
  if(!P.dead&&ic&&it!=='hand'&&(an==='swing'||an==='aim'||it==='fackel'||d.tool||d.dmg||d.ranged)){ const hx=dx+fr.hand.x, hy=dy+fr.hand.y;
    ctx.save(); ctx.translate(hx,hy);
    if(it==='fackel'&&an!=='swing'){ ctx.drawImage(ic,-5,-13); }
    else if(an==='aim'){ ctx.rotate(Math.PI/2-fr.ang); ctx.drawImage(ic,-3,-9); }
    else { const a=an==='swing'?fr.ang:(an==='walk'||an==='idle'?0.35:fr.ang); ctx.rotate(-a+Math.PI); ctx.rotate(Math.PI/4); ctx.drawImage(ic,-3,-13); }
    ctx.restore(); }
  blit(fr.arm);
  ctx.restore(); };
// Inventar-Figur, Charakter-Vorschau und Porträts zeigen den neuen Helden
const _heroFrame9_23=heroFrame9; heroFrame9=function(k,look){ if(!H23.on||k!=='stand') return _heroFrame9_23.apply(this,arguments);
  const L=look&&look.key!=null?look:Object.assign({key:'pv'},look||{}); const fr=frame23('idle',0,L); const c=mkCanvas(H23.W,H23.H); const g=c.getContext('2d'); g.drawImage(fr.body,0,0); g.drawImage(fr.arm,0,0); return {cv:c,hand:fr.hand,top:null}; };
