// Lifetime 2.2 – Teil A: Das Heiligtum (Hallow) mit eigenen Blöcken, Kristallen, Einhorn & Fee, Ausbreitung im Hardmode; verderbte und heilige Bäume; Seelen
'use strict';
const V22={};
// ---------- Blöcke & Wand ----------
WALLS[19]={n:'Perlsteinwand',c:'#c8b4d8'};
defT(237,{n:'Perlgras',h:1,tool:'hand',drop:['erde',1],c:'#7ae0f0',hall22:true});
defT(238,{n:'Perlstein',h:5,tool:'pick',drop:['perlstein22',1],c:'#e4d4ec',hall22:true});
defT(239,{n:'Perlsand',h:1,tool:'hand',drop:['perlsand22',1],c:'#f4e4f4',hall22:true,falls:TILES[4]&&TILES[4].falls});
defT(240,{n:'Kristallsplitter',s:false,h:0.6,tool:'hand',drop:['kristall22',1],light:0.42,lcol:'blue',c:'#c8a0ff'});
for(const id of [237,238,239]) NATURAL.add(id); NEEDS_FLOOR.add(240);
function wallTex22(){ const c=mkCanvas(T,T), g=c.getContext('2d'); const r=rngSeed(1907); g.fillStyle='#6e6874'; g.fillRect(0,0,T,T);
  for(let i=0;i<18;i++){ g.fillStyle=['#625c6a','#7a7482','#57515e','#857e8c'][i%4]; g.fillRect(r()*T|0,r()*T|0,2+(r()*2|0),1+(r()*2|0)); }
  g.fillStyle='#a07a98'; g.fillRect(4,5,1,1); g.fillStyle='#7aa0a8'; g.fillRect(11,10,1,1); return c; }
function texSet22(){
  GFX.tiles[237]=tex9('#6a4a32',['#5a3e2a','#7a5a3a'],{top:'#9cbcb0',top2:'#b89ab8'});
  GFX.tiles[238]=tex9('#aaa2b0',['#9a92a4','#bab2c2','#8c8498','#a4b4b6','#b8a2b4'],{n:34});
  GFX.tiles[239]=tex9('#c4bac0',['#b4aab4','#d2c8ce','#acb8bc','#c8b2c0'],{n:34,flat:1});
  GFX.walls[19]=wallTex22(); }
const _btt22=buildTileTex; buildTileTex=function(){ _btt22(); texSet22(); }; if(GFX.tiles&&GFX.tiles[1]) texSet22();
SINGLE9[240]=()=>{ const [c,g]=cv9(16,16); const C=[['#7ae8ff','#c8f8ff','#3a9ad0'],['#ff8ae8','#ffd0f8','#b04aa8'],['#b08aff','#e0d0ff','#6a4ac0']];
  const sh=(x,w,h,k)=>{ const p=C[k]; for(let y=0;y<h;y++){ const ww=Math.max(1,Math.round(w*(1-y/h*0.7))); R9(g,p[0],x+((w-ww)>>1),15-y,ww,1); } R9(g,p[1],x+(w>>1)-1,16-h+1,1,Math.max(1,h-4)); R9(g,p[2],x,15,w,1); };
  sh(1,4,9,1); sh(5,5,14,0); sh(10,4,10,2); return outline9(c,'#2a1a44'); };
// ---------- Gegenstände ----------
I('perlstein22',{n:'Perlstein',type:'block',tile:238,st:99,ic:'ore',col:'#e4d4ec'});
I('perlsand22',{n:'Perlsand',type:'block',tile:239,st:99,ic:'ore',col:'#f4e4f4'});
I('perlsteinwand22',{n:'Perlsteinwand',type:'wall',wall:19});
I('kristall22',{n:'Kristallsplitter',type:'block',tile:240,st:99,ic:'gem',col:'#c8a0ff',d:'Leuchtet im Heiligtum. Für Heiliges Wasser und Magie.'});
I('feenstaub22',{n:'Zahnpulver',ic:'powder',col:'#e8f0ff',st:99,d:'Von Zahn-Zenzi. Riecht nach Pfefferminz und Wartezimmer.'});
I('einhornhorn22',{n:'Leitkegel',ic:'ore',col:'#ff7a20',st:99,d:'Vom Pylonen-Pony. Klebeband inklusive.'});
I('seelelicht22',{n:'Seele des Lichts',ic:'gem',col:'#ffb8f8',st:99,d:'Schwebt im Heiligtum (Hardmode-Gegner).'});
I('seelenacht22',{n:'Seele der Nacht',ic:'gem',col:'#a060e0',st:99,d:'Aus der Verderbnis (Hardmode-Gegner).'});
I('heilwasser22',{n:'Heiliges Wasser',ic:'bottle',col:'#a8e8ff',st:30,d:'Benutzen: verwandelt die Umgebung ins Heiligtum und reinigt die Verderbnis.'});
I('einhornlanze22',{n:'Pylonenlanze',type:'weapon',st:1,ic:'spear',col:'#f4e8d0',dmg:50,rate:0.3,reach:4,d:'Weite Reichweite. Vorsicht, Baustelle!'});
I('kristallklinge22',{n:'Kristallklinge',type:'weapon',st:1,ic:'sword',col:'#c8a0ff',dmg:46,rate:0.24,reach:2,d:'Schnell wie ein Lichtstrahl.'});
I('feenfluegel22',{n:'Libellenflügel',type:'armor',st:1,slot:'acc',ic:'ring',col:'#ffb8f0',def:2,d:'Zubehör: langsames Gleiten (Sprungtaste halten) und Doppelsprung.'});
RECIPES.push(
 {o:'perlsteinwand22',i:{perlstein22:1},at:'werkbank',n:4},
 {o:'heilwasser22',i:{feenstaub22:1,flasche:1},at:'hand',n:5},
 {o:'einhornlanze22',i:{einhornhorn22:2,mithrilbarren21:8},at:'amboss'},
 {o:'kristallklinge22',i:{kristall22:12,mithrilbarren21:6},at:'amboss'},
 {o:'feenfluegel22',i:{feenstaub22:15,seelelicht22:10,stoff:4},at:'amboss'});
// ---------- Gegner ----------
Object.assign(MOBS,{
 einhorn:{n:'Pylonen-Pony',hp:240,spd:150,dmg:40,w:30,h:36,xp:110,pete:true,drop:[['einhornhorn22',1]],bestB21:'Heiligtum'},
 fee:{n:'Zahn-Zenzi',hp:90,spd:115,dmg:26,w:20,h:24,xp:60,fly:true,pete:true,drop:[['feenstaub22',1]],bestB21:'Heiligtum · fliegt'}});
// ---------- Heiligtum erzeugen (beim Start des Hardmode; ältere Hardmode-Spielstände bekommen es beim Laden) ----------
function genHallow22(){ const w=G.w; if(!w||w.feat.hall22||(typeof isSky20==='function'&&isSky20())) return null; const sx=w.spawn.x; const c=w.feat.corr21; const side=c?((c.x0+c.x1)/2>sx?-1:1):(Math.random()<0.5?-1:1);
  const ok=['wald','kiefer','oedland','verbrannt']; let cx=null, hw=50, best=1e9; const str=(w.feat.str21||[]).concat((typeof resv21==='function'?resv21():[]).map(r=>({x0:r[0],x1:r[1]})));
  for(const pass of [0,1]) { if(cx!=null) break; for(let x=60+hw;x<w.W-60-hw;x+=6){ const d=Math.abs(x-sx); if(d<160) continue; if(!pass&&(!ok.includes(biomeAt(x))||!ok.includes(biomeAt(x-hw+4))||!ok.includes(biomeAt(x+hw-4)))) continue; if(biomeAt(x-hw)==='stadt'||biomeAt(x+hw)==='stadt'||biomeAt(x)==='stadt') continue;
    if(c&&x+hw>c.x0-12&&x-hw<c.x1+12) continue; if(str.some(o=>x+hw>o.x0-8&&x-hw<o.x1+8)) continue; const cd=c?Math.max(0,c.x0-(x+hw),(x-hw)-c.x1):1e9; const sc=d+((x-sx)*side<0?600:0)+(cd<200?(200-cd)*4:0); if(sc<best){ best=sc; cx=x; } } }
  if(cx==null) return null;
  const x0=cx-hw, x1=cx+hw; const S=S21();
  const conv={2:237,230:237,3:238,231:238,4:239,232:239,82:237};
  for(let x=x0;x<=x1;x++){ const s=groundY21(x); const edge=Math.min(x-x0,x1-x); for(let y=Math.max(0,s-2);y<s+48&&y<w.H-40;y++){ const t=tget(x,y); const to=conv[t]; if(!to) continue; if(edge<7&&Math.random()<(7-edge)/8) continue; S.set(x,y,to); if(to===238&&y>s+6&&Math.random()<0.008&&tget(x,y-1)===0) S.set(x,y-1,240); } }
  // Kristallhöhlen mit Splittern
  for(let k=0;k<4;k++){ const hx=x0+12+Math.random()*(x1-x0-24)|0; const hy=groundY21(hx)+14+Math.random()*20|0; for(let dy=-4;dy<=4;dy++) for(let dx=-7;dx<=7;dx++){ if(dx*dx/49+dy*dy/16>1) continue; const t=tget(hx+dx,hy+dy); if(t&&NATURAL.has(t)) S.set(hx+dx,hy+dy,0); S.bg(hx+dx,hy+dy,19); }
    for(let dx=-7;dx<=7;dx++){ for(let dy=-4;dy<=6;dy++){ const y=hy+dy; if(tget(hx+dx,y)===0&&TILES[tget(hx+dx,y+1)].s){ if(NATURAL.has(tget(hx+dx,y+1))) S.set(hx+dx,y+1,238); if(Math.random()<0.2&&tget(hx+dx-1,y)!==240) S.set(hx+dx,y,240); break; } } } }
  for(let x=x0-2;x<=x1+2;x++) updSky(x); w.feat.hall22={x0,x1}; const s={k:'heiligtum',n:'Heiligtum',x0,x1,y0:groundY21(cx)-4,y1:groundY21(cx)+48}; (w.feat.str21=w.feat.str21||[]).push(s);
  plant22(x0+4,x1-4,'P'); trees22(x0-10,x1+10,true); try{ clearChunks20(); }catch(e){} try{ if(typeof lightReset==='function') lightReset(); }catch(e){} return s; }
const _startHard22=startHard21; startHard21=function(){ const was=G.flags.hard21; const r=_startHard22.apply(this,arguments); try{ if(G.flags.hard21&&G.w&&!G.w.feat.hall22&&genHallow22()){ msg('Ein Heiligtum aus Perlstein ist entstanden – und die Verderbnis bekommt Konkurrenz.','#ffc8f8'); } }catch(e){ console.warn('hall22',e); } return r; };
const _loadGame22=loadGame; loadGame=function(){ const r=_loadGame22.apply(this,arguments); try{ if(r&&G.w&&G.flags&&G.flags.hard21&&!G.w.feat.hall22) genHallow22(); if(r&&G.w&&G.w.feat.corr21&&!G.w.feat.ctree22){ plant22(G.w.feat.corr21.x0+4,G.w.feat.corr21.x1-4,'V'); G.w.feat.ctree22=1; try{ clearChunks20(); }catch(e){} } if(r&&G.w) trees22(0,G.w.W,true); }catch(e){ console.warn(e); } return r; };
const _newGame22=newGame; newGame=function(){ const r=_newGame22.apply(this,arguments); try{ trees22(0,G.w.W,true); }catch(e){ console.warn(e); } return r; };
// ---------- Bäume: Ebenholz (Verderbnis) und Perlholz (Heiligtum) ----------
TK10.V={p:['#7e5a84','#5a3a62','#38223f','#140a17'],dots:'#9a3a5e'};
TK10.P={p:['#c4c0d2','#a29cb6','#746c8c','#2c263c'],dots:'#c0809e'};
function groundKind22(t){ const d=TILES[t]; return d&&d.corrupt21?'V':d&&d.hall22?'P':null; }
function trees22(a,b,all){ const w=G.w, f=w&&w.feat; if(!f||!f.tree10) return; const TR=f.tree10; f.tree22o=f.tree22o||{}; let ch=0;
  const keys=(b-a)>400?Object.keys(TR).map(Number):null; const n0=keys?keys.length:b-a+1; for(let i=0;i<n0;i++){ const x=keys?keys[i]:a+i; if(x<a||x>b||!TR[x]) continue; let y=(w.sky[x]||0)-1; let base=-1; for(let yy=Math.max(1,y-24);yy<Math.min(w.H-1,y+30);yy++){ if(isTrunk10(tget(x,yy))&&!isTrunk10(tget(x,yy+1))){ base=yy; break; } } if(base<0) continue;
    const gk=groundKind22(tget(x,base+1)); const cur=TR[x];
    if(gk&&cur!==gk){ if(cur!=='V'&&cur!=='P') f.tree22o[x]=cur; TR[x]=gk; ch++; }
    else if(!gk&&(cur==='V'||cur==='P')){ TR[x]=f.tree22o[x]||'L'; delete f.tree22o[x]; ch++; } }
  return ch; }
// Haine in Verderbnis und Heiligtum anpflanzen (Terraria: Ebenholz- und Perlholzbäume)
function plant22(a,b,kind){ const w=G.w, f=w.feat; f.tree10=f.tree10||{}; const S=S21(); let n=0;
  for(let x=a;x<=b;x++){ const sy=groundY21(x); const gt=tget(x,sy); const gk=groundKind22(gt); if(!gk||!TILES[gt].s) continue; let ok=true;
    for(let dx=-3;dx<=3&&ok;dx++){ if(Math.abs(dx)<=1&&Math.abs(groundY21(x+dx)-sy)>1) ok=false; for(let y=sy-14;y<sy;y++) if(tget(x+dx,y)!==0&&!(TILES[tget(x+dx,y)]||{}).leaf) ok=false; if(f.tree10[x+dx]) ok=false; } if(!ok||Math.random()<0.2) continue;
    const ht=5+Math.random()*6|0; for(let q=1;q<=ht;q++) S.set(x,sy-q,6); f.tree10[x]=gk; n++; x+=4+(Math.random()*4|0); }
  for(let x=a-1;x<=b+1;x++) updSky(x); try{ TREE10.top={}; }catch(e){} return n; }
const _genCorr22=genCorruption21; genCorruption21=function(){ const r=_genCorr22.apply(this,arguments); try{ const c=G.w.feat.corr21; if(r&&c){ plant22(c.x0+4,c.x1-4,'V'); G.w.feat.ctree22=1; } }catch(e){ console.warn(e); } return r; };
// Stamm-Färbung für Ebenholz/Perlholz: im Chunk-Cache über die Stamm-Pixel getönt (Form und Schattierung bleiben)
const _chunkHash22=chunkHash20; chunkHash20=function(cx,cy){ let h=_chunkHash22(cx,cy); const TR=G.w.feat.tree10; if(!TR) return h; const S=CH20.S; for(let x=cx*S;x<cx*S+S;x++){ const k=TR[x]; if(k==='V') h=(h*31+7)|0; else if(k==='P') h=(h*31+13)|0; } return h; };
const _paintChunk22=paintChunk20; paintChunk20=function(cx,cy,cv){ _paintChunk22(cx,cy,cv); const w=G.w, TR=w.feat.tree10; if(!TR) return; const S=CH20.S; let g=null;
  for(let x=cx*S;x<cx*S+S&&x<w.W;x++){ const k=TR[x]; if(k!=='V'&&k!=='P') continue; for(let y=cy*S;y<cy*S+S&&y<w.H;y++){ if(w.tiles[y*w.W+x]!==6) continue; if(!g){ g=cv.getContext('2d'); g.save(); g.globalCompositeOperation='source-atop'; }
      const sx=(x-cx*S)*T, sy=(y-cy*S)*T; if(bget(x,y)) continue; g.fillStyle=k==='V'?'rgba(70,30,95,0.78)':'rgba(196,190,198,0.62)'; g.fillRect(sx,sy,T,T); g.fillStyle=k==='V'?'rgba(170,80,200,0.35)':'rgba(140,130,160,0.35)'; g.fillRect(sx+5,sy+((x*5+y*3)%12),1,3); } }
  if(g) g.restore(); };
// ---------- Laufzeit: Ausbreitung, Spawns, Glitzern, Himmel, Bäume, Seelen ----------
function inHall22(tx){ const h=G.w&&G.w.feat.hall22; return !!h&&tx>=h.x0-6&&tx<=h.x1+6; }
function tick22(dt){ const P=G.player; if(!P||G.state!=='play'||!G.w) return; const w=G.w; const px=Math.floor((P.x+P.w/2)/T), py=Math.floor((P.y+P.h/2)/T);
  if(G.flags.hard21&&w.feat.hall22){
    V22.hs=(V22.hs||0)-dt; if(V22.hs<=0){ V22.hs=0.3; for(let i=0;i<36;i++){ const x=px+(Math.random()*240-120|0), y=py+(Math.random()*120-60|0); const t=tget(x,y); if(!TILES[t]||!TILES[t].hall22) continue;
        const nx=x+(Math.random()*3-1|0), ny=y+(Math.random()*3-1|0); const n=tget(nx,ny); const to=n===2?237:n===3?238:n===4?239:0; if(to&&!zoneAt21(nx,ny)) tset(nx,ny,to); } }
    V22.sp=(V22.sp||0)-dt; if(V22.sp<=0){ V22.sp=2.4+Math.random()*2; if(inHall22(px)&&py<w.sky[px]+50){ if(Math.random()<0.55) spawnNear21('fee',null,4); else spawnNear21('einhorn',null,3); } }
    if(inHall22(px)&&!V22.hmsg){ V22.hmsg=1; if(typeof banner20==='function') banner20('Das Heiligtum','Pylonen-Ponys und Zahn-Zenzi – nichts hier ist so harmlos, wie es glitzert.','#ffc8f8'); }
    // Glitzern in der Luft
    if(inHall22(px)&&py<(w.sky[px]||0)+8&&Math.random()<dt*14){ const x=P.x+(Math.random()-0.5)*G.VW, y=P.y+(Math.random()-0.6)*G.VH*0.8; G.parts.push({x,y,vx:(Math.random()-0.5)*8,vy:-6-Math.random()*10,life:1.2+Math.random(),col:['#d8d4dc','#b8b0c4','#c8d0d0','#a8a0b0'][Math.random()*4|0],sz:1}); } }
  V22.tt=(V22.tt||0)-dt; if(V22.tt<=0){ V22.tt=2; if(trees22(px-80,px+80)) {} }
  // Himmel-Tönung (weich)
  const want=inHall22(px)?1:0; V22.hw=(V22.hw||0)+(want-(V22.hw||0))*Math.min(1,dt*1.5); }
const _update22a=update; update=function(dt){ _update22a(dt); try{ tick22(dt); }catch(e){ if(!V22.err){ V22.err=1; console.warn('tick22',e); } } };
const _drawBg22=drawBackground; drawBackground=function(){ _drawBg22.apply(this,arguments); try{ const a=V22.hw||0; if(a<0.01||G.state!=='play') return; ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalCompositeOperation='screen'; const W=ctx.canvas.width,H=ctx.canvas.height; const g=ctx.createLinearGradient(0,0,W,H*0.8); g.addColorStop(0,`rgba(176,160,196,${(0.24*a).toFixed(3)})`); g.addColorStop(0.5,`rgba(150,176,184,${(0.18*a).toFixed(3)})`); g.addColorStop(1,`rgba(190,170,160,${(0.12*a).toFixed(3)})`); ctx.fillStyle=g; ctx.fillRect(0,0,W,H); ctx.restore(); }catch(e){} };
// Seelen: Licht von Heiligtum-Gegnern, Nacht von Verderbnis-Gegnern (nur Hardmode)
const _killMob22a=killMob; killMob=function(e,src){ const was=e.dead; const r=_killMob22a.apply(this,arguments); try{ if(!was&&e.dead&&G.flags.hard21&&e.kind==='mob'){ const tx=Math.floor((e.x+e.w/2)/T);
      if((e.t==='einhorn'||e.t==='fee'||(inHall22(tx)&&!MOBS[e.t].boss&&!MOBS[e.t].animal))&&Math.random()<0.45){ spawnDrop('seelelicht22',1,e.x+e.w/2,e.y); }
      else if((e.t==='seelenfresser'||(inCorr21(tx)&&!MOBS[e.t].boss&&!MOBS[e.t].animal))&&Math.random()<0.45){ spawnDrop('seelenacht22',1,e.x+e.w/2,e.y); }
      if(e.t==='fee') for(let i=0;i<14;i++) G.parts.push({x:e.x+e.w/2,y:e.y+e.h/2,vx:(Math.random()-0.5)*160,vy:(Math.random()-0.7)*160,life:0.8,col:['#f0ece0','#ff8a30','#c8c4cc'][i%3],sz:2,light:0.3}); } }catch(err){} return r; };
// Seelen leuchten
const _drawDrops22=drawDrops; drawDrops=function(ox,oy){ _drawDrops22(ox,oy);
  try{ ctx.save(); ctx.globalCompositeOperation='lighter'; for(const d of G.drops){ const it=ITEMS[d.id]; if(!it||!/^seele/.test(d.id)) continue; const x=d.x+4+ox, y=d.y+4+oy; const g=ctx.createRadialGradient(x,y,1,x,y,12); g.addColorStop(0,it.col); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.globalAlpha=0.55+0.2*Math.sin(G.clock*5+d.x); ctx.fillStyle=g; ctx.fillRect(x-12,y-12,24,24); } ctx.restore(); }catch(e){} };
// Heiliges Wasser
const _useHeld22=useHeld; useHeld=function(dt,wx,wy,fresh){ const id=heldItem(); if(id==='heilwasser22'){ if(!fresh) return; const P=G.player; const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h/2)/T); let n=0;
    for(let y=cy-6;y<=cy+6;y++)for(let x=cx-6;x<=cx+6;x++){ const t=tget(x,y); const to=(t===2||t===230)?237:(t===3||t===231)?238:(t===4||t===232)?239:0; if(to&&!zoneAt21(x,y)){ tset(x,y,to); n++; } }
    removeItem(id,1); partBurst(P.x+P.w/2,P.y+10,'#ffc8f8',30,170); sfx('rainbow'); msg(n?'Geheiligt ('+n+' Felder).':'Hier gibt es nichts zu heiligen.','#ffc8f8'); trees22(cx-8,cx+8); return; }
  return _useHeld22.apply(this,arguments); };
// Zubehör: Doppelsprung (Sandsturm in der Flasche) und Feenflügel (Doppelsprung + Gleiten, eigene Flügel) – über alle drei Zubehör-Plätze
ITEMS.sandsturmflasche21.dj22=1; ITEMS.feenfluegel22.dj22=1; ITEMS.feenfluegel22.fairy22=1;
const _armorStats22=armorStats; armorStats=function(){ const a=_armorStats22(); try{ const P=G.player; const E=P&&P.equip; if(E){ for(const k of ['acc','acc2','acc3']){ const d=E[k]&&ITEMS[E[k]]; if(!d||!d.dj22) continue; if(!a.wings){ a.wings=true; a.wingsHide=true; } if(d.fairy22) a.fairy22=true; } } }catch(e){} return a; };
const _drawPlayer22=drawPlayer; drawPlayer=function(ox,oy){ let a=null; try{ a=armorStats(); }catch(e){} const P=G.player;
  if(a&&a.fairy22&&!P.dead){ const x=P.x+P.w/2+ox, y=P.y+oy+14; const f=Math.sin(G.clock*(P.onGround?3:22))*0.35; ctx.save(); ctx.globalAlpha=0.85;
    for(const s of [-1,1]){ ctx.save(); ctx.translate(x-P.dir*3,y); ctx.scale(s*(s===-P.dir?1:0.8),1); ctx.rotate(-0.5+f); const g=ctx.createLinearGradient(0,0,18,-12); g.addColorStop(0,'rgba(214,232,222,0.7)'); g.addColorStop(1,'rgba(150,184,172,0.28)'); ctx.fillStyle=g; ctx.strokeStyle='rgba(30,40,38,0.75)'; ctx.lineWidth=0.7; ctx.beginPath(); ctx.ellipse(11,-5,13,3,-0.35,0,7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(10,2,11,2.6,0.3,0,7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(1,-1); ctx.lineTo(22,-9); ctx.moveTo(1,1); ctx.lineTo(20,5); ctx.stroke(); ctx.restore(); }
    ctx.restore(); if(!P.onGround&&Math.random()<0.4) G.parts.push({x:P.x+P.w/2+(Math.random()-0.5)*16,y:P.y+18,vx:0,vy:24,life:0.5,col:['#c8e0d8','#a8b8b0','#e0e8e4'][Math.random()*3|0],sz:1,light:0.2}); }
  return _drawPlayer22.apply(this,arguments); };
// ---------- Lebenskristalle (Höhlen) und Lebensfrüchte (Hardmode) – dauerhaft mehr Gesundheit wie in Terraria ----------
defT(241,{n:'Lebenskristall',s:false,h:2.5,tool:'pick',drop:['lebenskristall22',1],light:0.35,c:'#ff3a5a'});
defT(242,{n:'Lebensfrucht',s:false,h:1,tool:'hand',drop:['lebensfrucht22',1],light:0.2,c:'#e8d040'});
NEEDS_FLOOR.add(241); NEEDS_FLOOR.add(242);
SINGLE9[241]=()=>{ const [c,g]=cv9(16,16); R9(g,'#5a4a5a',2,13,12,3); R9(g,'#7a6a7a',3,13,10,1); const H=[[4,4],[3,5],[3,6],[3,7],[4,8],[5,9],[6,10],[7,11]]; for(const [x0,y] of H){ const w=16-2*x0; R9(g,'#c0102a',x0,y,w,1); } R9(g,'#c0102a',4,3,3,1); R9(g,'#c0102a',9,3,3,1); R9(g,'#ff4a6a',5,4,2,3); R9(g,'#ff4a6a',9,4,2,2); R9(g,'#ffc0d0',5,4,1,2); R9(g,'#8a0018',7,10,2,1); R9(g,'#ff8aa0',10,6,1,1); return outline9(c,'#2a0610'); };
SINGLE9[242]=()=>{ const [c,g]=cv9(16,16); R9(g,'#3a7a2a',7,1,2,4); R9(g,'#5ab03a',9,2,4,2); R9(g,'#c8a020',4,5,8,9); R9(g,'#f0d040',5,5,6,8); R9(g,'#fff0a0',6,6,2,3); R9(g,'#a07a10',5,13,6,1); R9(g,'#e8b030',10,8,1,4); return outline9(c,'#3a2a04'); };
I('lebenskristall22',{n:'Lebenskristall',ic:'heart',col:'#ff3a5a',st:99,d:'Benutzen: +20 maximale Gesundheit (bis zu 10 Kristalle). Tief in Höhlen zu finden.'});
I('lebensfrucht22',{n:'Lebensfrucht',ic:'heart',col:'#e8d040',st:99,d:'Benutzen: +5 maximale Gesundheit (bis zu 20 Früchte). Wächst im Hardmode tief unter der Erde.'});
function placeLife22(tile,n,dMin){ const w=G.w; let put=0; for(let i=0;i<n*40&&put<n;i++){ const x=60+Math.random()*(w.W-120)|0; const s=groundY21(x); const y=s+dMin+Math.random()*Math.max(10,w.H-s-dMin-70)|0;
    if(tget(x,y)!==0||tget(x,y-1)!==0||!(TILES[tget(x,y+1)]||{}).s||!NATURAL.has(tget(x,y+1))) continue; if(zoneAt21(x,y)) continue; G.w.tiles[y*w.W+x]=tile; put++; } return put; }
function life22gen(){ const f=G.w&&G.w.feat; if(!f||(typeof isSky20==='function'&&isSky20())) return; if(!f.lk22){ f.lk22=placeLife22(241,Math.round(G.w.W/55),22)||1; } if(G.flags&&G.flags.hard21&&!f.lf22){ f.lf22=placeLife22(242,Math.round(G.w.W/90),45)||1; } }
const _newGame22c=newGame; newGame=function(){ const r=_newGame22c.apply(this,arguments); try{ life22gen(); }catch(e){ console.warn(e); } return r; };
const _loadGame22c=loadGame; loadGame=function(){ const r=_loadGame22c.apply(this,arguments); try{ if(r) life22gen(); }catch(e){ console.warn(e); } return r; };
const _startHard22c=startHard21; startHard21=function(){ const r=_startHard22c.apply(this,arguments); try{ life22gen(); }catch(e){} return r; };
const _useHeld22c=useHeld; useHeld=function(dt,wx,wy,fresh){ const id=heldItem(); if(id==='lebenskristall22'||id==='lebensfrucht22'){ if(!fresh) return; const P=G.player; const kr=id==='lebenskristall22'; const k=kr?'lk22':'lf22'; P[k]=P[k]||0; const cap=kr?10:20;
    if(P[k]>=cap){ msg(kr?'Mehr Lebenskristalle wirken nicht mehr – probier Lebensfrüchte.':'Mehr Lebensfrüchte wirken nicht mehr.','#ff8a80'); return; } P[k]++; const add=kr?20:5; P.bonusHp=(P.bonusHp||0)+add; P.hp=Math.min(maxHp(),P.hp+add); removeItem(id,1); sfx('level'); partBurst(P.x+P.w/2,P.y+12,kr?'#ff4a6a':'#f0d040',24,140); msg(`+${add} maximale Gesundheit (${P[k]}/${cap})`,kr?'#ff8aa0':'#f0e080'); UI.refreshHot(); return; }
  return _useHeld22c.apply(this,arguments); };
