// Lifetime 1.0 – Teil C: Bäume wie in Terraria (Gruppen, Größen, runde Kronen, Äste, Wurzeln, Setzlinge) + Pixelfehler-Fixes
'use strict';
// ================= Pixelfehler beim Abbauen =================
V10.stale={};
function staleClr10(key,obj,dt,onClr){ const s=V10.stale; if(!obj){ s[key]=null; return; } const p=obj.p; if(!s[key]||s[key].o!==obj||s[key].p!==p){ s[key]={o:obj,p,t:0}; return; } s[key].t+=dt; if(s[key].t>0.45){ onClr(obj); s[key]=null; } }
const _update10c=update; update=function(dt){ _update10c(dt); if(G.state!=='play'||!G.w) return;
  staleClr10('m',G.mineT,dt,()=>{ G.mineT=null; }); staleClr10('w',G.wallT,dt,()=>{ G.wallT=null; }); staleClr10('d',G.decoT,dt,o=>{ if(o.d) o.d.dmg=0; G.decoT=null; });
  // Risse heilen nach ein paar Sekunden (wie in Terraria)
  if(G.dmg&&G.dmg.size){ V10.dmgT=V10.dmgT||new Map(); for(const [i,v] of G.dmg){ const o=V10.dmgT.get(i); if(!o||o.v!==v) V10.dmgT.set(i,{v,t:0}); else if((o.t+=dt)>6){ G.dmg.delete(i); V10.dmgT.delete(i); } } }
  // Deko ohne Boden darunter fällt (statt in der Luft zu schweben)
  V10.decoChk=(V10.decoChk||0)-dt; if(V10.decoChk<=0){ V10.decoChk=0.5; const f=G.w.feat; const P=G.player; if(f.deco&&P) for(const d of f.deco){ if(d.gone||Math.abs(d.x-P.x)>40*T||d.k==='plane') continue; const tx=Math.floor(d.x/T), ty=Math.floor((d.y+1)/T); const below=TILES[tget(tx,ty)]; if(!below||!below.s){ const b2=TILES[tget(tx-1,ty)], b3=TILES[tget(tx+1,ty)]; if((b2&&b2.s)||(b3&&b3.s)) continue; d.gone=true; const D=DECO6&&DECO6[d.k]; if(D&&D.drops) for(const [id,a] of D.drops) if(ITEMS[id]&&a>0) spawnDrop(id,a,d.x,d.y-8); partBurst(d.x,d.y-6,'#8a7a62',8,90); } } } };
// schwebende Stacheln über Banditenlagern + lose Blattreste entfernen
function fixWorld10(){ const w=G.w, W=w.W; const f=w.feat; if(f.fix10) return; f.fix10=1;
  for(const c of f.camps||[]){ for(let x=c.x0-2;x<=c.x1+2;x++) for(let y=c.y-8;y<c.y-2;y++){ if(tget(x,y)===27&&!TILES[tget(x,y+1)].s) w.tiles[y*W+x]=0; } } }
// ================= Bäume =================
const TK10={ L:{p:['#8be060','#56b83c','#2f8028','#103a10']}, A:{p:['#8be060','#56b83c','#2f8028','#103a10'],fruit:1}, K:{p:['#ffd6e6','#f59ac0','#c85a86','#5a1838'],dots:'#fff4fa'},
  H:{p:['#ffd25a','#f29a22','#b8561a','#4a1c06'],dots:'#e0461a'}, N:{p:['#4cba82','#2a8a5c','#175c3c','#06261a'],pine:1}, S:{p:['#4cba82','#2a8a5c','#175c3c','#06261a'],pine:1,snow:1}, T:{p:['#9a7a58','#6e4e32','#4a3220','#1a0e06'],dead:1} };
const TREE10={cache:new Map(),top:{}};
function circ10(R,cx,cy,r,fn){ for(let y=Math.floor(cy-r-1);y<=Math.ceil(cy+r+1);y++) for(let x=Math.floor(cx-r-1);x<=Math.ceil(cx+r+1);x++){ const dx=x-cx, dy=y-cy; const d=Math.sqrt(dx*dx+dy*dy); if(d<=r) fn(x,y,dx/r,dy/r,d/r); } }
function crownLeaf10(k,v,s){ const P=TK10[k].p; const r=rngSeed(v*977+Math.round(s*100)); const W=Math.round(70*s)+10, H=Math.round(62*s)+10; const R=new Ras(W,H); const cx=W/2, cy=H*0.56;
  const cl=[]; const n=6+v; for(let i=0;i<n;i++){ const a=Math.PI*(1.08+0.84*i/(n-1))+(r()-0.5)*0.25; const dd=(16+r()*5)*s; cl.push([cx+Math.cos(a)*dd*1.15,cy+Math.sin(a)*dd*0.9,(10+r()*4)*s]); }
  cl.push([cx-18*s,cy+8*s,(10+r()*2)*s],[cx+18*s,cy+8*s,(10+r()*2)*s],[cx,cy+10*s,(13)*s],[cx,cy-4*s,18*s]);
  cl.sort((a,b)=>a[1]-b[1]);
  for(const [x0,y0,rr] of cl){ circ10(R,x0,y0,rr,(x,y,nx,ny,d)=>{ const l=-nx*0.55-ny*0.8; let c=P[1]; if(l>0.45) c=P[0]; else if(l<-0.35) c=P[2]; if(d>0.9&&ny>-0.2) c=P[3]; if(d>0.93&&ny>0.2) c=P[3]; R.set(x,y,c); }); }
  // Blattstruktur
  for(let i=0;i<W*H/7;i++){ const x=r()*W|0, y=r()*H|0; const c=R.get(x,y); if(!c||c===P[3]) continue; if(c===P[1]&&r()<0.5){ R.set(x,y,P[0]); if(R.get(x+1,y)===P[1]) R.set(x+1,y,P[0]); } else if(c===P[0]&&r()<0.3) R.set(x,y,P[1]); else if(c===P[2]&&r()<0.4) R.set(x,y,P[3]); else if(c===P[1]) { R.set(x,y,P[2]); } }
  const T0=TK10[k]; if(T0.dots) for(let i=0;i<W*H/45;i++){ const x=r()*W|0, y=r()*H|0; const c=R.get(x,y); if(c&&c!==P[3]){ R.set(x,y,T0.dots); } }
  if(T0.fruit) for(let i=0;i<5+v;i++){ const x=cx+(r()-0.5)*W*0.6, y=cy+(r()-0.2)*H*0.35; if(R.get(x,y)&&R.get(x+1,y+1)){ R.set(x,y,'#ff5a4a'); R.set(x+1,y,'#d82a20'); R.set(x,y+1,'#d82a20'); R.set(x+1,y+1,'#9a1410'); R.set(x,y-1,'#3a2410'); } }
  return {cv:R.toCanvas(true,P[3]),ay:Math.round(H-6*s)}; }
function crownPine10(k,v,s){ const P=TK10[k].p; const snow=TK10[k].snow; const r=rngSeed(v*331+Math.round(s*100)); const tiers=4+(s>1.05?1:0); const W=Math.round(54*s)+8, H=Math.round(84*s)+8; const R=new Ras(W,H); const cx=W/2;
  const th=(H-6)/(tiers+0.6);
  for(let i=0;i<tiers;i++){ const y0=4+i*th*0.86, y1=y0+th*1.25; const hw=(7+i*(W/2-10)/(tiers-0.6))*(0.95+r()*0.1);
    for(let y=Math.floor(y0);y<=y1;y++){ const f=(y-y0)/(y1-y0); const w2=Math.max(1,hw*Math.pow(f,0.85)); for(let x=Math.round(cx-w2);x<=Math.round(cx+w2);x++){ const rel=(x-cx)/w2; let c=rel<-0.35?P[0]:rel>0.45?P[2]:P[1]; if(f>0.86) c=P[2]; if(((x*7+y*3+i)%11)===0&&c===P[1]) c=P[0]; R.set(x,y,c); }
      if(f>0.9){ for(let x=Math.round(cx-w2);x<=Math.round(cx+w2);x+=4) { R.set(x,y+1,P[2]); R.set(x,y+2,P[3]); } } }
    if(snow){ for(let y=Math.floor(y0);y<y0+th*0.45;y++){ const f=(y-y0)/(y1-y0); const w2=hw*Math.pow(f,0.85); for(let x=Math.round(cx-w2);x<=Math.round(cx+w2);x++){ if(y<y0+3||(((x*13+i*5)%7)>2&&y<y0+th*0.3)) R.set(x,y,x<cx?'#ffffff':'#d8e6f6'); } } } }
  R.set(cx,1,P[1]); R.set(cx,2,P[1]); R.set(cx,3,P[0]); if(snow){ R.set(cx,1,'#fff'); R.set(cx,2,'#fff'); }
  return {cv:R.toCanvas(true,P[3]),ay:H-4}; }
function crownDead10(k,v,s){ const P=TK10[k].p; const r=rngSeed(v*73+5); const W=Math.round(50*s)+8, H=Math.round(44*s)+8; const R=new Ras(W,H);
  const br=(x,y,a,len,thk,d)=>{ for(let t=0;t<len;t+=0.5){ const px=x+Math.sin(a)*t, py=y-Math.cos(a)*t; for(let q=0;q<thk;q++) R.set(px+q,py,q===0?P[0]:P[1]); } const ex=x+Math.sin(a)*len, ey=y-Math.cos(a)*len; if(d<3){ br(ex,ey,a-0.5-r()*0.3,len*0.65,Math.max(1,thk-1),d+1); br(ex,ey,a+0.45+r()*0.3,len*0.6,Math.max(1,thk-1),d+1); } };
  br(W/2-1,H-2,(r()-0.5)*0.2,14*s,3,0); return {cv:R.toCanvas(true,P[3]),ay:H-1}; }
function crown10(k,v,s){ s=Math.round(s*10)/10; const key=k+v+':'+s; let c=TREE10.cache.get(key); if(!c){ const T0=TK10[k]; c=T0.pine?crownPine10(k,v,s):T0.dead?crownDead10(k,v,s):crownLeaf10(k,v,s); TREE10.cache.set(key,c); } return c; }
function branch10(k,side){ const key='b'+k+side; let c=TREE10.cache.get(key); if(c) return c; const P=TK10[k].p; const R=new Ras(24,18);
  // Ast
  for(let t=0;t<11;t++){ const x=side>0?t:23-t, y=12-Math.floor(t*0.45); R.set(x,y-1,'#9a6a40'); R.set(x,y,'#7a5432'); R.set(x,y+1,'#4e321c'); }
  if(TK10[k].pine){ const lx=side>0?14:9; for(let j=0;j<7;j++){ const hw=1+j*0.9; for(let x=Math.round(lx-hw);x<=Math.round(lx+hw);x++) R.set(x,3+j,TK10[k].snow&&j<2?'#ffffff':(x<lx?P[0]:j>5?P[2]:P[1])); } }
  else if(!TK10[k].dead){ const lx=side>0?15:8; circ10(R,lx,7,6.2,(x,y,nx,ny,d)=>{ const l=-nx*0.5-ny*0.8; R.set(x,y,d>0.85&&ny>0?P[2]:l>0.4?P[0]:P[1]); }); if(TK10[k].snow) for(let x=lx-4;x<=lx+4;x++) R.set(x,2+Math.abs(x-lx)/3|0,'#ffffff'); if(TK10[k].dots) { R.set(lx-2,6,TK10[k].dots); R.set(lx+2,8,TK10[k].dots); } }
  c={cv:R.toCanvas(true,P[3])}; TREE10.cache.set(key,c); return c; }
const isTrunk10=t=>t===6||t===80||t===81;
function h32(a){ a=(a^61)^(a>>>16); a=a+(a<<3); a=a^(a>>>4); a=Math.imul(a,0x27d4eb2d); a=a^(a>>>15); return a>>>0; }
// Welt umbauen: Kronen aus Kacheln entfernen, Höhe nach Gruppen (Waldstücke ähnlich hoch), Baumart pro Stamm
function convertTrees10(){ const w=G.w, W=w.W, H=w.H; const f=w.feat; if(f.tree10v===1&&f.tree10) return; f.tree10={}; const R=rngSeed((w.seed||1)*7+3);
  const grid=[]; for(let i=0;i<=Math.ceil(W/22)+1;i++) grid.push(R());
  const hAt=x=>{ const g=x/22, i=Math.floor(g), t=g-i; const s=t*t*(3-2*t); return grid[i]*(1-s)+grid[i+1]*s; };
  const isLeaf=t=>TILES[t]&&TILES[t].leaf;
  const touched=new Set();
  for(let x=3;x<W-3;x++){ const sy=w.sky[x]; let base=-1; for(let y=Math.max(1,sy-2);y<Math.min(H-1,sy+2);y++){ if(isTrunk10(w.tiles[y*W+x])&&TILES[w.tiles[(y+1)*W+x]].s&&!isTrunk10(w.tiles[(y+1)*W+x])){ base=y; break; } } if(base<0) continue;
    let top=base; while(top>1&&isTrunk10(w.tiles[(top-1)*W+x])) top--; const h0=base-top+1; const tt=w.tiles[base*W+x];
    // Blattart in der Nähe der Spitze
    const cnt={}; for(let y=top-6;y<=top+5;y++) for(let dx=-4;dx<=4;dx++){ const t=tget(x+dx,y); if(isLeaf(t)) cnt[t]=(cnt[t]||0)+1; }
    let lt=0, best=0; for(const k in cnt) if(cnt[k]>best){ best=cnt[k]; lt=+k; }
    if(tt===6&&!best&&h0<3) continue;
    const b=biomeAt(x); let kind;
    if(tt===81) kind='T'; else if(tt===80||lt===51) kind=(b==='schnee')?'S':'N'; else if(lt===49) kind='K'; else if(lt===50) kind='H'; else kind=(h32(x*31)%5===0)?'A':'L';
    if(b==='schnee'&&kind==='N') kind='S'; if((b==='verbrannt'||b==='oedland')&&tt!==80) kind='T';
    // Kronen-Kacheln (eigener Baum) entfernen
    const st=[]; for(let y=top-1;y<=base;y++) for(const dx of [-1,0,1]) st.push([x+dx,y]); const seen=new Set();
    while(st.length){ const [a,c]=st.pop(); const k=c*W+a; if(seen.has(k)) continue; seen.add(k); if(Math.abs(a-x)>5||c<top-8||c>base) continue; const t=tget(a,c); if(!(isLeaf(t)||(a===x&&c>=top&&c<=base))) continue; if(isLeaf(t)){ w.tiles[k]=0; touched.add(a); } st.push([a+1,c],[a-1,c],[a,c-1],[a,c+1]); }
    // Zielhöhe: Gruppen ähnlicher Höhe, dazu kleine Abweichung
    let ht=Math.round(5+hAt(x)*7+(R()-0.5)*2.4); if(kind==='N'||kind==='S') ht+=1; if(kind==='T') ht=Math.min(ht,4+(R()*5|0)); ht=Math.max(4,Math.min(13,ht));
    if(ht>h0){ let y=top-1; for(let k=h0;k<ht;k++,y--){ let free=true; for(let q=0;q<4;q++) if(tget(x,y-q)!==0&&!isLeaf(tget(x,y-q))) free=false; if(!free||y<3) break; w.tiles[y*W+x]=tt; } }
    else if(ht<h0){ for(let y=top;y<base-ht+1;y++) w.tiles[y*W+x]=0; }
    f.tree10[x]=kind; touched.add(x); }
  // Wälder dichter bepflanzen (Haine wie in Terraria)
  const g2=[]; for(let i=0;i<=Math.ceil(W/16)+1;i++) g2.push(R()); const dens=x=>{ const g=x/16, i=Math.floor(g), t=g-i; const s=t*t*(3-2*t); return g2[i]*(1-s)+g2[i+1]*s; };
  for(let x=6;x<W-6;x++){ const b=biomeAt(x); if(b!=='wald'&&b!=='kiefer'&&b!=='schnee') continue; if(dens(x)<0.3) continue; const sy=w.sky[x]; const gt=w.tiles[sy*W+x]; if(gt!==2&&gt!==82) continue;
    let ok=true; for(let dx=-3;dx<=3&&ok;dx++){ for(let y=sy-4;y<=sy;y++) if(isTrunk10(tget(x+dx,y))) ok=false; if(Math.abs(w.sky[x+dx]-sy)>1) ok=false; } if(!ok) continue;
    for(let y=sy-16;y<sy&&ok;y++){ const t=tget(x,y); if(t!==0&&t!==35&&!(TILES[t]&&TILES[t].leaf)) ok=false; if(w.bg[y*W+x]) ok=false; } if(!ok||R()>0.55) continue;
    const kind=b==='schnee'?'S':b==='kiefer'?(R()<0.8?'N':'L'):(R()<0.12?'A':R()<0.1?'K':R()<0.1?'H':'L'); const tt=(kind==='N'||kind==='S')?80:6;
    let ht=Math.round(5+hAt(x)*7+(R()-0.5)*2.4)+(tt===80?1:0); ht=Math.max(4,Math.min(13,ht)); for(let q=1;q<=ht;q++) w.tiles[(sy-q)*W+x]=tt; f.tree10[x]=kind; touched.add(x); x+=2+(R()*3|0); }
  // lose Blattreste (ohne Stamm in der Nähe) entfernen
  for(let x=2;x<W-2;x++){ const sy=w.sky[x]; for(let y=Math.max(1,sy-26);y<sy;y++){ const t=w.tiles[y*W+x]; if(!isLeaf(t)) continue; let near=false; for(let dx=-4;dx<=4&&!near;dx++) for(let dy=-3;dy<=8&&!near;dy++) if(isTrunk10(tget(x+dx,y+dy))) near=true;
      // Büsche am Boden behalten
      let ground=false; for(let dy=1;dy<=2;dy++) if(TILES[tget(x,y+dy)].s) ground=true; if(!near&&!ground){ w.tiles[y*W+x]=0; touched.add(x); } } }
  for(const x of touched) updSky(x); f.tree10v=1; }
function treeTop10(x,y0,y1){ const c=TREE10.top[x]; if(c!=null&&isTrunk10(tget(x,c))&&!isTrunk10(tget(x,c-1))) return c; for(let y=Math.max(0,y0);y<=y1;y++){ if(isTrunk10(tget(x,y))&&!isTrunk10(tget(x,y-1))){ TREE10.top[x]=y; return y; } } return null; }
const _drawCrowns10=drawCrowns; drawCrowns=function(x0,y0,x1,y1,ox,oy){ _drawCrowns10(x0,y0,x1,y1,ox,oy); const f=G.w.feat; const TR=f.tree10; if(!TR) return;
  for(let x=x0-5;x<=x1+5;x++){ const k=TR[x]; if(!k) continue; const top=treeTop10(x,y0-22,y1+2); if(top==null) continue; let base=top; while(isTrunk10(tget(x,base+1))&&base-top<30) base++; const h=base-top+1;
    const hs=h32(x*7919); const s=Math.max(0.75,Math.min(1.3,0.72+h*0.04+((hs&7)-3)*0.015)); const v=hs%3;
    // Äste
    for(let y=top+2;y<=base-3;y++){ const hh=h32(x*92821+y*6899); if(hh%6!==0||h32(x*92821+(y-1)*6899)%6===0) continue; const side=(hh>>4)&1?1:-1; if(tget(x+side,y)!==0) continue; const b=branch10(k,side); ctx.drawImage(b.cv,Math.round(x*T+ox+(side>0?9:-17)),Math.round(y*T+oy-6)); }
    const c=crown10(k,v,s); const cx=x*T+8+ox; const by=top*T+oy+(TK10[k].pine?Math.round(T*1.6):TK10[k].dead?4:Math.round(10*s)); ctx.drawImage(c.cv,Math.round(cx-c.cv.width/2),Math.round(by-c.ay)); } };
// Fällen: mehr Holz je nach Höhe, Setzlinge/Äpfel, Blätterregen aus der Krone
const _fellTree10=fellTree; fellTree=function(tx,ty){ const f=G.w&&G.w.feat; const TR=f&&f.tree10; let info=null;
  if(TR){ for(const dx of [0,-1,1,-2,2]){ const x=tx+dx; if(TR[x]&&isTrunk10(tget(x,ty))){ const top=treeTop10(x,ty-30,ty); let base=ty; while(isTrunk10(tget(x,base+1))) base++; info={x,k:TR[x],top,h:base-(top==null?ty:top)+1}; break; } } }
  _fellTree10(tx,ty); if(!info) return; if(isTrunk10(tget(info.x,info.top))) return; delete TR[info.x]; delete TREE10.top[info.x];
  const P=TK10[info.k].p; const cx=info.x*T+8, cy=(info.top||ty)*T-20; for(let i=0;i<60;i++) G.parts.push({x:cx+(Math.random()-0.5)*60,y:cy+(Math.random()-0.5)*40,vx:(Math.random()-0.5)*120,vy:-Math.random()*80,life:1.6+Math.random()*1.8,col:P[i%3],sz:2,grav:110,leaf:true,ph:Math.random()*6});
  if(info.k!=='T'){ if(Math.random()<0.75) spawnDrop('baumsamen10',1+(Math.random()<0.35?1:0),cx,cy); if(Math.random()<0.7) spawnDrop('faser',1+Math.random()*3|0,cx,cy); }
  if(info.k==='A') spawnDrop('apfel10',1+(Math.random()*3|0),cx,cy); else if(info.k==='L'&&Math.random()<0.15) spawnDrop('apfel10',1,cx,cy);
  if(info.h>8) spawnDrop('holz',Math.round((info.h-8)*0.8),cx,(info.top||ty)*T); };
// Schütteln (Terraria: Baum anhauen → manchmal fällt etwas herunter)
const _dmgFx10=typeof mineTick==='function'?mineTick:null;
mineTick=function(tx,ty,dt){ const t=tget(tx,ty); const r=_dmgFx10(tx,ty,dt); const TR=G.w.feat.tree10; if(TR&&isTrunk10(t)&&TR[tx]&&G.mineT&&G.mineT.snd===0.25&&Math.random()<0.04){ const top=treeTop10(tx,ty-30,ty); if(top!=null){ const k=TR[tx]; const it=k==='A'?'apfel10':Math.random()<0.5?'baumsamen10':(k==='T'?'holz':'faser'); spawnDrop(it,1,tx*T+8+(Math.random()-0.5)*30,top*T-10); } } return r; };
// ================= Setzlinge =================
defT(154,{n:'Setzling',s:false,h:0.3,tool:'hand',drop:['baumsamen10',1],c:'#5a3'}); NEEDS_FLOOR.add(154);
SINGLE9[154]=()=>{ const [c,g]=cv9(16,16); R9(g,'#6b4428',7,8,2,8); R9(g,'#4caf3a',4,4,4,4); R9(g,'#4caf3a',9,2,4,5); R9(g,'#8be060',5,4,2,2); R9(g,'#8be060',10,2,2,2); R9(g,'#2f8028',8,7,3,2); return outline9(c,'#103a10'); };
I('baumsamen10',{n:'Baumsamen',type:'block',tile:154,st:99,ic:'ore',col:'#8a6a3a',d:'Auf Gras oder Erde pflanzen – wächst in einigen Minuten zu einem Baum heran.'});
I('apfel10',{n:'Apfel',type:'food',st:30,ic:'food',col:'#e53935',food:{hu:14,th:4,hp:3},d:'Frisch vom Baum.'});
const _tset10=tset; tset=function(x,y,t){ const old=G.w?tget(x,y):0; _tset10(x,y,t); if(!G.w) return; const f=G.w.feat; if(t===154&&old!==154){ (f.sap10=f.sap10||{})[x+','+y]=180+Math.random()*240; } else if(old===154&&t!==154&&f.sap10) delete f.sap10[x+','+y];
  if(old!==t&&TREE10.top[x]!=null&&(isTrunk10(old)||isTrunk10(t))) delete TREE10.top[x]; };
function growSap10(dt){ const f=G.w.feat; if(!f.sap10) return; for(const k in f.sap10){ f.sap10[k]-=dt; if(f.sap10[k]>0) continue; const [x,y]=k.split(',').map(Number); if(tget(x,y)!==154){ delete f.sap10[k]; continue; }
    const ground=tget(x,y+1); const ht=6+Math.random()*8|0; let free=0; for(let q=0;q<ht+4;q++){ if(tget(x,y-q)!==0&&q>0) break; free++; } if(free<6||!TILES[ground].s){ f.sap10[k]=60; continue; }
    const b=biomeAt(x); const kind=b==='schnee'?'S':b==='kiefer'?'N':(b==='verbrannt'||b==='oedland')?'T':(Math.random()<0.2?'A':Math.random()<0.12?'K':Math.random()<0.12?'H':'L'); const tt=kind==='T'?81:(kind==='N'||kind==='S')&&b==='kiefer'?80:6;
    delete f.sap10[k]; for(let q=0;q<Math.min(ht,free-3);q++) G.w.tiles[(y-q)*G.w.W+x]=tt; (f.tree10=f.tree10||{})[x]=kind; delete TREE10.top[x]; updSky(x); partBurst(x*T+8,y*T,'#7ed957',14,120); } }
const _update10c2=update; update=function(dt){ _update10c2(dt); if(G.state==='play'&&G.w&&!G.paused){ V10.sapT=(V10.sapT||0)+dt; if(V10.sapT>1){ growSap10(V10.sapT); V10.sapT=0; } } };
// Welt-Hooks
function world10(){ try{ fixWorld10(); convertTrees10(); }catch(e){ console.error(e); } TREE10.top={}; }
const _newGame10=newGame; newGame=function(){ _newGame10(); world10(); };
const _loadGame10=loadGame; loadGame=function(){ const r=_loadGame10.apply(this,arguments); if(r&&G.w) world10(); return r; };
