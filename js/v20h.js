// Lifetime 2.0 – Teil H: Skyblock-Modus, Wetter (Regen), Flüssigkeiten, Eimer, Bruchstein-Generator
'use strict';
// ---------- Kacheln ----------
defT(219,{n:'Boss-Altar',s:false,h:99,tool:'none',drop:null,c:'#7a5a8a',light:0.5,lcol:'red'});
defT(220,{n:'Kaputter Generator',s:false,h:99,tool:'none',drop:null,c:'#556'});
defT(221,{n:'Wolkenlabor-Generator',s:false,h:99,tool:'none',drop:null,c:'#6cf',light:1.1,lcol:'blue'});
defT(222,{n:'Regenwolke',h:0.6,tool:'hand',drop:['regenwolke20',1],c:'#8a94a4'});
SOFT9.add(222); NEEDS_FLOOR.add(219); NEEDS_FLOOR.add(220); NEEDS_FLOOR.add(221);
(function(){ const empty=[0,1,2,3].map(()=>mkCanvas(T,T)); const set=()=>{ for(const id of [219,220,221]) GFX.tiles[id]=empty; GFX.tiles[222]=tex9('#8a94a4',['#a4aebe','#78828f','#6a7482'],{n:32,big:1}); };
  const _b=buildTileTex; buildTileTex=function(){ _b(); set(); }; if(GFX.tiles&&GFX.tiles[1]) set(); })();
I('regenwolke20',{n:'Regenwolke',type:'block',tile:222,st:99,ic:'ore',col:'#8a94a4',d:'Eine Wolke, aus der es ständig nieselt. Darunter füllen sich Sandmulden mit Wasser.'});
I('eimer20',{n:'Eimer',ic:'bottle',col:'#9aa',st:10,bucket20:'leer',d:'Schöpft Wasser oder Lava (auf die Flüssigkeit tippen).'});
I('eimer_wasser20',{n:'Wassereimer',ic:'bottle',col:'#4af',st:1,bucket20:5,d:'Gießt Wasser aus. Wasser + Lava mit einem Feld Abstand = Bruchstein-Generator!'});
I('eimer_lava20',{n:'Lavaeimer',ic:'bottle',col:'#f62',st:1,bucket20:132,d:'Gießt Lava aus. Vorsicht, heiß!'});
I('zahnrad20',{n:'Titan-Zahnradsatz',ic:'ore',col:'#cdb',st:1,d:'Teil 1/3 für den Generator im Wolkenlabor. Beute vom Fleischberg.'});
I('energiekern20',{n:'Sturm-Energiekern',ic:'ore',col:'#6cf',st:1,d:'Teil 2/3 für den Generator im Wolkenlabor. Beute der Geierkönigin.'});
I('platine20',{n:'Knochenhand-Steuerplatine',ic:'ore',col:'#7c5',st:1,d:'Teil 3/3 für den Generator im Wolkenlabor. Beute von Oberst Knochenhand.'});
I('notiz20',{n:'Verkohlte Notiz',ic:'paper',col:'#dca',st:1,d:'„…das Wolkenlabor liegt versteckt in der größten Wolke. Der Generator braucht Zahnräder, einen Energiekern und die Steuerplatine. Die drei Wächter auf den Altar-Inseln tragen sie bei sich…“'});
RECIPES.push({o:'eimer20',i:{eisen:3},at:'werkbank'},{o:'regenwolke20',n:2,i:{wolke:4,wasser:1},at:'werkbank'});
const SKYBOSS20={fleischberg:'zahnrad20',geierkoenigin:'energiekern20',rex:'platine20'};
// Sprites (Altar, Generatoren) – 32×24 groß, unten links verankert
const SPRH20={};
function sprH20(id){ if(SPRH20[id]) return SPRH20[id]; let c,g; const R=(col,x,y,w,h)=>R9(g,col,x,y,w,h);
  if(id===219){ [c,g]=cv9(32,22); R('#3a3040',2,16,28,6); R('#5a4a64',2,16,28,1); R('#2a2230',4,21,24,1); R('#4a3a54',6,8,20,8); R('#6a5a78',6,8,20,1); R('#2e2436',6,15,20,1);
    for(const x of [8,15,22]){ R('#7a6a8a',x,10,2,4); } R('#8a2030',12,4,8,4); R('#c03040',12,4,8,1); R('#ff6070',15,2,2,2); }
  else { [c,g]=cv9(32,30); const on=id===221; R('#2a2e36',1,24,30,6); R('#4a505c',1,24,30,1); R('#3a4250',3,6,26,18); R('#5a6474',3,6,26,1); R('#262c36',3,23,26,1);
    R('#1a1e26',6,9,12,11); R(on?'#6cf':'#202630',7,10,10,9); if(on){ R('#dff',9,12,3,3); R('#9ef',12,15,3,2); } else { R('#3a2020',8,13,8,1); R('#3a2020',11,11,1,6); }
    R('#6a7484',21,9,5,5); R(on?'#7fffb0':'#ff4040',22,10,3,3); R('#6a7484',21,16,5,5); R(on?'#ffd23a':'#3a3020',22,17,3,3);
    R('#8a94a4',10,2,3,4); R('#8a94a4',20,0,3,6); if(!on){ R('#6a3a20',24,6,6,3); R('#1a1a1a',27,4,2,2); } }
  SPRH20[id]=outline9(c,'#111'); return SPRH20[id]; }
// ---------- Skyblock-Welt ----------
function isSky20(){ return !!(G.w&&G.w.feat&&G.w.feat.sky20); }
function skyify20(){ const w=G.w, W=w.W, H=w.H; const R=rngSeed((w.seed||7)*13+5); const ri=(a,b)=>a+Math.floor(R()*(b-a+1));
  w.tiles.fill(0); w.bg.fill(0); G.ents=[]; G.containers={}; G.drops=[]; G.proj=[];
  const f=w.feat; for(const k of ['camps','houses','towers','lakes','suburbs','lairs','deco','veh','poles','anch','oceans','str11','farm10','jammers','gens']) if(Array.isArray(f[k])) f[k]=[];
  const far={x0:-900,x1:-880,y:0,x:-890,lv:0}; for(const k of ['city','cann','lake','shroom','wreck','stash']) if(f[k]) f[k]=Object.assign({},far); f.tree10={}; f.biomes=[{b:'wald',x0:0,x1:W}];
  const S=f.sky20={islands:[],altars:{},lab:null,cg:{},won:false};
  const rects=[]; const free=(x0,y0,x1,y1)=>!rects.some(r=>x0<r[2]+6&&x1>r[0]-6&&y0<r[3]+5&&y1>r[1]-5);
  const T_=(x,y,t)=>{ if(x>=0&&y>=0&&x<W&&y<H) w.tiles[y*W+x]=t; }; const B_=(x,y,b)=>{ if(x>=0&&y>=0&&x<W&&y<H) w.bg[y*W+x]=b; };
  const tree=(x,sy)=>{ const ht=ri(5,9); for(let q=1;q<=ht;q++) T_(x,sy-q,6); f.tree10[x]=R()<0.2?'A':'L'; };
  const chest=(x,y,items,tile)=>{ const t=tile||26; T_(x,y,t); if(FURN9[t]) for(let a=0;a<FURN9[t].w;a++) for(let b=0;b<FURN9[t].h;b++) if(a||b) T_(x+a,y-b,88); if(items) G.containers[x+','+y]=items.map(([id,n])=>({id,n})); };
  // Insel: Kegel mit unregelmäßiger Unterseite
  const island=(cx,cy,wd,type)=>{ const hw=wd>>1; const tops={}; let ph=R()*9;
    for(let dx=-hw;dx<=hw;dx++){ const x=cx+dx; const t=Math.abs(dx)/(hw+0.5); const top=cy-Math.round(Math.sin(dx*0.35+ph)*0.8+(t>0.8?1:0)); const dep=Math.max(2,Math.round((1-Math.pow(t,1.7))*wd*0.42+R()*2.2)); tops[x]=top;
      for(let y=top;y<top+dep;y++){ const d=y-top; let tt;
        if(type==='wueste') tt=d<3?4:(R()<0.06?16:3); else if(type==='schnee') tt=d===0?47:d<3?1:(R()<0.06?15:3);
        else if(type==='himmel') tt=d===0?127:d<3?126:(R()<0.12?128:125); else if(type==='erz') tt=d===0?2:d<2?1:(R()<0.1?14:R()<0.08?15:R()<0.05?16:R()<0.03?40:3);
        else if(type==='glut') tt=d===0?131:(R()<0.1?133:131); else if(type==='arena') tt=d===0?10:d<2?10:3; else tt=d===0?2:d<4?1:(R()<0.05?14:R()<0.04?15:3);
        T_(x,y,tt); } }
    rects.push([cx-hw,cy-14,cx+hw,cy+Math.round(wd*0.45)+2]); S.islands.push({x:cx,y:cy,w:wd,type}); return tops; };
  // Startinsel
  const sx=W>>1, sy=118; const tops=island(sx,sy,17,'wald'); for(let dx=-8;dx<=8;dx++) T_(sx+dx,sy,2); for(let dx=-8;dx<=8;dx++) for(let y=sy+1;y<sy+4;y++) T_(sx+dx,y,1);
  tree(sx-5,sy); T_(sx+5,sy-1,31);
  chest(sx+2,sy-1,[['eimer_wasser20',1],['eimer_lava20',1],['eimer20',1],['baumsamen10',3],['fackel',6],['brot',3],['notiz20',1],['erde',8]].filter(([id])=>ITEMS[id]));
  w.spawn={x:sx-1,y:sy-1}; f.spawn9={x:sx-1,y:sy-1};
  // Boss-Inseln (Arena mit Altar)
  const bosses=['fleischberg','geierkoenigin','rex']; const bx=[Math.round(W*0.14),Math.round(W*0.86),Math.round(W*(R()<0.5?0.3:0.7))];
  bosses.forEach((b,i)=>{ const cx=bx[i]+ri(-30,30), cy=ri(80,150); island(cx,cy,46,'arena'); for(let dx=-20;dx<=20;dx+=8){ for(let q=1;q<=4;q++) T_(cx+dx,cy-q,10); T_(cx+dx,cy-5,21); }
    T_(cx-1,cy-1,219); S.altars[(cx-1)+','+(cy-1)]=b; chest(cx+12,cy-1,null,130); });
  // Verstecktes Wolkenlabor in einer großen Wolke
  { let lx=0, ly=0; for(let k=0;k<200;k++){ lx=ri(160,W-160); ly=ri(45,80); if(Math.abs(lx-sx)>300&&free(lx-34,ly-16,lx+34,ly+16)) break; }
    for(let dx=-34;dx<=34;dx++) for(let dy=-14;dy<=14;dy++){ const e=(dx*dx)/(34*34)+(dy*dy)/(14*14)+Math.sin(dx*0.4)*0.05+Math.cos(dy*0.7+dx*0.1)*0.06; if(e<1) T_(lx+dx,ly+dy,125); }
    for(let dx=-11;dx<=11;dx++) for(let dy=-5;dy<=1;dy++){ const edge=dx===-11||dx===11||dy===-5||dy===1; T_(lx+dx,ly+dy,edge?13:0); if(!edge) B_(lx+dx,ly+dy,4); }
    T_(lx-11,ly,19); T_(lx-11,ly-1,19); T_(lx-11,ly-2,19); T_(lx-6,ly,220); T_(lx+5,ly,130); T_(lx-9,ly-2,21); T_(lx+9,ly-2,21); T_(lx+1,ly-2,21);
    if(FURN9[85]){ T_(lx+7,ly,85); for(let a=0;a<3;a++) for(let b=0;b<2;b++) if(a||b) T_(lx+7+a,ly-b,88); }
    rects.push([lx-34,ly-14,lx+34,ly+14]); S.lab={x:lx-6,y:ly}; }
  // Zufällige Inseln
  const types=['wald','wald','erz','wueste','schnee','himmel','erz','wald','glut'];
  for(let k=0;k<900&&S.islands.length<Math.round(W/55);k++){ const wd=ri(9,30), cx=ri(50,W-50), cy=ri(55,205); if(!free(cx-wd/2,cy-14,cx+wd/2,cy+wd*0.45)) continue; const ty=types[ri(0,types.length-1)];
    const tp=island(cx,cy,wd,ty); const xs=Object.keys(tp).map(Number);
    if(ty==='wald'||ty==='schnee'){ for(const x of xs) if(R()<0.16&&Math.abs(x-cx)<wd/2-1&&tget(x,tp[x])) { tree(x,tp[x]); } }
    if(ty==='wueste'){ for(const x of xs) if(R()<0.1){ const h=ri(2,4); for(let q=1;q<=h;q++) T_(x,tp[x]-q,79); } }
    if(ty==='himmel'&&R()<0.6){ const x=cx+ri(-3,3); chest(x,tp[x]-1,null,130); }
    if(ty==='wald'&&R()<0.4){ const x=cx+ri(-4,4); if(tget(x,tp[x]-1)===0) T_(x,tp[x]-1,31); }
    if(R()<0.22){ const x=cx+ri(-3,3); if(tget(x,tp[x]-1)===0&&tget(x+1,tp[x]-1)===0) chest(x,tp[x]-1,null,29); } }
  // Wolkenbänder (begehbar) und Regenwolken
  for(let k=0;k<Math.round(W/45);k++){ const len=ri(14,46), cx=ri(30,W-30), cy=ri(50,215); if(!free(cx-len/2,cy-2,cx+len/2,cy+3)) continue; const rain=R()<0.25;
    for(let dx=-(len>>1);dx<=(len>>1);dx++){ const t=Math.abs(dx)/(len/2); const th=t>0.85?1:t>0.6?2:3; const off=Math.round(Math.sin(dx*0.3)*0.6); for(let q=0;q<th;q++) T_(cx+dx,cy+q+off,rain?222:125); } rects.push([cx-len/2,cy-2,cx+len/2,cy+3]); }
  for(let x=0;x<W;x++) updSky(x);
  G.player.x=w.spawn.x*T+1; G.player.y=(w.spawn.y+1)*T-G.player.h; G.player.vx=G.player.vy=0; G.player.fallY=G.player.y; G.player.fall=0; G.player.spawn={x:w.spawn.x,y:w.spawn.y};
  G.time=0.3; G.flags.sky20intro=0; G.flags.farMsg=true; }
// ---------- Licht/Hintergrund im Himmel ----------
const _caveY20h=caveY; caveY=function(x){ if(isSky20()) return 1e9; return _caveY20h(x); };
const _computeLight20h=computeLight; computeLight=function(x0,y0,w,h){ _computeLight20h(x0,y0,w,h); if(!isSky20()) return; const dl=dayLight()*0.92; const W=G.w.W, H=G.w.H, tl=G.w.tiles, bg=G.w.bg;
  for(let j=0;j<h;j++){ const y=y0+j; if(y<0||y>=H) continue; for(let i=0;i<w;i++){ const x=x0+i; if(x<0||x>=W) continue; const k=y*W+x; const t=tl[k]; if((t===0||!TILES[t].s||t===125||t===222)&&!bg[k]){ const q=j*w+i; const v=t===125||t===222?dl*0.9:dl; if(LG[q]<v) LG[q]=v; } } }
  for(let j=0;j<h;j++){ let v=0; for(let i=0;i<w;i++){ const k=j*w+i; v=Math.max(LG[k],v-0.2); LG[k]=v; } v=0; for(let i=w-1;i>=0;i--){ const k=j*w+i; v=Math.max(LG[k],v-0.2); LG[k]=v; } }
  for(let i=0;i<w;i++){ let v=0; for(let j=0;j<h;j++){ const k=j*w+i; v=Math.max(LG[k],v-0.2); LG[k]=v; } v=0; for(let j=h-1;j>=0;j--){ const k=j*w+i; v=Math.max(LG[k],v-0.2); LG[k]=v; } } };
const CLOUD20={};
function cloudSpr20(k){ if(CLOUD20[k]) return CLOUD20[k]; const R=rngSeed(500+k*17); const c=mkCanvas(260,110), g=c.getContext('2d');
  for(let i=0;i<16;i++){ const x=40+R()*180, y=50+R()*30-(Math.abs(x-130)<60?20:0), r=18+R()*26; const gr=g.createRadialGradient(x,y,r*0.2,x,y,r); gr.addColorStop(0,'rgba(255,255,255,0.95)'); gr.addColorStop(0.7,'rgba(240,246,255,0.75)'); gr.addColorStop(1,'rgba(240,246,255,0)'); g.fillStyle=gr; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }
  g.globalCompositeOperation='source-atop'; const sh=g.createLinearGradient(0,40,0,110); sh.addColorStop(0,'rgba(0,0,0,0)'); sh.addColorStop(1,'rgba(90,110,150,0.45)'); g.fillStyle=sh; g.fillRect(0,0,260,110); CLOUD20[k]=c; return c; }
function sunMoon20(sx,sy,mx,my){ const VH=G.VH; const dl=dayLight();
  if(sy<VH+20){ ctx.save(); ctx.globalCompositeOperation='lighter'; const g=ctx.createRadialGradient(sx,sy,4,sx,sy,90); g.addColorStop(0,'rgba(255,240,190,0.55)'); g.addColorStop(0.25,'rgba(255,220,150,0.18)'); g.addColorStop(1,'rgba(255,200,120,0)'); ctx.fillStyle=g; ctx.fillRect(sx-90,sy-90,180,180);
    ctx.globalCompositeOperation='source-over'; const d=ctx.createRadialGradient(sx-2,sy-2,1,sx,sy,10); d.addColorStop(0,'#fffef4'); d.addColorStop(0.7,'#fff3c0'); d.addColorStop(1,'#ffe08a'); ctx.fillStyle=d; ctx.beginPath(); ctx.arc(sx,sy,9.5,0,7); ctx.fill(); ctx.restore(); }
  if(my<VH+20){ const red=G.bloodmoon; ctx.save(); ctx.globalCompositeOperation='lighter'; const g=ctx.createRadialGradient(mx,my,3,mx,my,red?80:55); g.addColorStop(0,red?'rgba(255,40,30,0.5)':'rgba(200,215,255,0.32)'); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(mx-80,my-80,160,160);
    ctx.globalCompositeOperation='source-over'; ctx.fillStyle=red?'#d82018':'#eef1f8'; ctx.beginPath(); ctx.arc(mx,my,8,0,7); ctx.fill(); ctx.fillStyle=red?'#9a1010':'#c6cbd8'; for(const [a,b,r] of [[-3,-2,2.2],[2.5,1.5,1.6],[-1,3.5,1.2],[3,-3.5,1]]){ ctx.beginPath(); ctx.arc(mx+a,my+b,r,0,7); ctx.fill(); }
    ctx.fillStyle='rgba(0,0,0,0.12)'; ctx.beginPath(); ctx.arc(mx+3,my+1,7.5,-1.2,1.9); ctx.fill(); ctx.restore(); } }
const _drawBackground20h=drawBackground; drawBackground=function(){ if(!isSky20()) return _drawBackground20h(); const VW=G.VW, VH=G.VH, cam=G.cam; const dl=dayLight();
  const [c1,c2]=skyColors(); const gr=ctx.createLinearGradient(0,0,0,VH); gr.addColorStop(0,c1); gr.addColorStop(1,c2); ctx.fillStyle=gr; ctx.fillRect(0,0,VW,VH);
  const h=hour(); const ang=((h-6)/24)*Math.PI*2; const sx=VW/2-Math.cos(ang)*VW*0.45, sy=VH*0.75-Math.sin(ang)*VH*0.65; const mx=VW/2+Math.cos(ang)*VW*0.45, my=VH*0.75+Math.sin(ang)*VH*0.65;
  if(isNight()&&!G.bloodmoon){ ctx.fillStyle='#fff'; for(let i=0;i<70;i++){ const x=((i*137.5+(-cam.x*0.02))%VW+VW)%VW, y=(i*71.3)%(VH*0.75); ctx.globalAlpha=0.4+0.6*Math.abs(Math.sin(G.clock*0.7+i)); ctx.fillRect(x,y,i%7===0?2:1,i%7===0?2:1);} ctx.globalAlpha=1; }
  sunMoon20(sx,sy,mx,my);
  for(const [f,sc,a,yb] of [[0.05,0.55,0.5,0.5],[0.12,0.8,0.65,0.68],[0.22,1.1,0.8,0.88]]){ ctx.globalAlpha=a*(0.3+dl*0.7); const span=420*sc; const off=((cam.x*f+G.clock*6*f)%span+span)%span; const by=VH*yb-(cam.y-G.w.H*T*0.35)*f*0.3;
    for(let x=-span;x<VW+span;x+=span){ const k=Math.floor((x+cam.x*f)/span); const img=cloudSpr20(((k%5)+5)%5); ctx.drawImage(img,x-off,by-60*sc+((k*37)%30),260*sc*1.4,110*sc); } }
  ctx.globalAlpha=1; const gy=(G.w.H*T-cam.y); const top=Math.max(0,gy-VH*1.2); const vd=ctx.createLinearGradient(0,top,0,gy); vd.addColorStop(0,'rgba(10,14,30,0)'); vd.addColorStop(1,'rgba(6,8,18,0.95)'); ctx.fillStyle=vd; ctx.fillRect(0,top,VW,VH*1.3); };
// ---------- Zeichnen der Sonder-Kacheln ----------
const _furnDraw20h=furnDraw; furnDraw=function(ox,oy){ _furnDraw20h(ox,oy); if(!G.w) return; const cam=G.cam; const x0=Math.max(0,Math.floor(cam.x/T)-3), y0=Math.max(0,Math.floor(cam.y/T)-2), x1=Math.min(G.w.W-1,x0+Math.ceil(G.VW/T)+5), y1=Math.min(G.w.H-1,y0+Math.ceil(G.VH/T)+4); const W=G.w.W, tl=G.w.tiles;
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){ const t=tl[y*W+x]; if(t!==219&&t!==220&&t!==221) continue; const img=sprH20(t); const px=x*T+ox, py=(y+1)*T+oy-img.height; ctx.drawImage(img,px,py);
    if(t===219||t===221){ ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.25+0.12*Math.sin(G.clock*3); const g=ctx.createRadialGradient(px+16,py+6,2,px+16,py+6,40); g.addColorStop(0,t===219?'rgba(255,60,80,0.8)':'rgba(90,200,255,0.9)'); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(px-24,py-34,80,80); ctx.restore(); }
    if(t===220&&Math.random()<0.04) G.parts.push({x:x*T+26,y:y*T-22,vx:(Math.random()-0.5)*30,vy:-20,life:0.5,col:Math.random()<0.5?'#ffd23a':'#fff',sz:1}); } };
// ---------- Bedienung: Altar & Generator ----------
const _interactAt20h=interactAt; interactAt=function(tx,ty,wx,wy){ let t=tget(tx,ty), mx=tx, my=ty; for(const dx of [0,-1]){ const q=tget(tx+dx,ty); if(q===219||q===220||q===221){ t=q; mx=tx+dx; break; } }
  if((t===219||t===220||t===221)&&reachOK(mx,my,6)){ const S=G.w.feat.sky20||{};
    if(t===219){ const b=(S.altars||{})[mx+','+my]||'fleischberg'; if(G.boss&&!G.boss.dead){ msg('Ein Boss ist schon da!','#ff8a80'); return true; } if(G.flags['boss_'+b]&&G.flags['sky20done_'+b]){ msg('Der Altar ist erloschen. Dieser Wächter ist besiegt.','#b0bec5'); return true; }
      const e=makeMob(b,mx,my-8,{boss:true,phase:0,pt:2}); e.canStep=false; e.sky20=b; G.ents.push(e); G.boss=e; msg(`${MOBS[b].n} ist erwacht!`,'#ff1744'); sfx('roar'); G.cam.shake=10; for(let i=0;i<30;i++) G.parts.push({x:mx*T+16,y:my*T,vx:(Math.random()-0.5)*200,vy:-Math.random()*220,life:0.9,col:Math.random()<0.5?'#ff3050':'#ffd0d8',sz:2}); return true; }
    if(t===220){ const need=['zahnrad20','energiekern20','platine20']; const miss=need.filter(k=>countItem(k)<=0);
      if(miss.length){ msg(`Der Generator ist kaputt. Es fehlen: ${miss.map(k=>ITEMS[k].n).join(', ')}.`,'#ffcc80'); sfx('clang'); return true; }
      for(const k of need) removeItem(k,1); V09.raw9(mx,my,221); S.won=true; G.flags.sky20win=1; sfx('level'); G.cam.shake=6; msg('Das Wolkenlabor-Generator läuft wieder!','#80d8ff');
      for(let i=0;i<60;i++) G.parts.push({x:mx*T+16,y:my*T-10,vx:(Math.random()-0.5)*260,vy:-Math.random()*260,life:1.2,col:['#6cf','#dff','#ffd23a'][i%3],sz:2});
      for(const [id,n] of [['wolkensilber',20],['raketenstiefel',1],['teleporter20',2],['kronkorken',200]]) if(ITEMS[id]) addItem(id,n);
      if(typeof banner20==='function') banner20('Skyblock geschafft!','Das Wolkenlabor lebt wieder.','#80d8ff'); return true; }
    if(t===221){ msg('Der Generator summt zufrieden. Strom für das ganze Labor.','#80d8ff'); return true; } }
  return _interactAt20h(tx,ty,wx,wy); };
const _findInteract20h=findInteract; findInteract=function(){ const r=_findInteract20h(); if(r&&r.e) return r; const P=G.player; if(!P||P.dead||!G.w) return r; const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h/2)/T);
  for(let y=cy-2;y<=cy+2;y++)for(let x=cx-3;x<=cx+2;x++){ const t=tget(x,y); if(t===219) return {lbl:'Beschwören',x,y}; if(t===220) return {lbl:'Reparieren',x,y}; } return r; };
const _killMob20h=killMob; killMob=function(e,src){ const r=_killMob20h.apply(this,arguments); try{ if(isSky20()&&MOBS[e.t]&&MOBS[e.t].boss&&SKYBOSS20[e.t]){ const id=SKYBOSS20[e.t]; spawnDrop(id,1,e.x+e.w/2,e.y+e.h/2); G.flags['sky20done_'+e.t]=1; msg(`${MOBS[e.t].n} ließ ${ITEMS[id].n} fallen!`,'#ffd54f'); } }catch(err){} return r; };
// ---------- Eimer ----------
const _useHeld20h=useHeld; useHeld=function(dt,wx,wy,fresh){ const id=heldItem(); const d=ITEMS[id]; if(!d||d.bucket20==null) return _useHeld20h(dt,wx,wy,fresh); if(!fresh) return;
  let tx,ty; if(wx!=null){ tx=Math.floor(wx/T); ty=Math.floor(wy/T); } else { const t=frontTile(true); if(!t) return; tx=t.x; ty=t.y; } if(!reachOK(tx,ty,6)) return; const P=G.player; const t=tget(tx,ty);
  const swap=nid=>{ const s=P.inv[P.sel]; if(s&&s.n>1){ s.n--; addItem(nid,1); } else P.inv[P.sel]={id:nid,n:1}; UI.refreshHot&&UI.refreshHot(); };
  if(d.bucket20==='leer'){ if(t===5||t===132){ V09.raw9(tx,ty,0); swap(t===5?'eimer_wasser20':'eimer_lava20'); sfx(t===5?'splash':'fire'); P.attackT=0.2; } return; }
  if(t!==0&&t!==35) return; V09.raw9(tx,ty,d.bucket20); swap('eimer20'); sfx(d.bucket20===5?'splash':'fire'); P.attackT=0.2; LIQ20.wake=1;
  if(!G.flags.cgTip20&&isSky20()){ G.flags.cgTip20=1; msg('Tipp: Wasser und Lava mit einem freien Feld dazwischen – dort entsteht immer neuer Bruchstein.','#b3e5fc'); } };
// ---------- Flüssigkeiten, Bruchstein-Generator, Regen-Auffüllung ----------
const LIQ20={t:0,cg:0,rain:0,wake:0};
function liqTick20(dt){ const w=G.w, W=w.W, H=w.H, tl=w.tiles; const P=G.player; const cx=Math.floor(P.x/T), cy=Math.floor(P.y/T); const x0=Math.max(1,cx-48), x1=Math.min(W-2,cx+48), y0=Math.max(1,cy-30), y1=Math.min(H-2,cy+30);
  LIQ20.t-=dt; if(LIQ20.t<=0){ LIQ20.t=0.09; for(let y=y1;y>=y0;y--) for(let x=x0;x<=x1;x++){ const k=y*W+x, t=tl[k]; if(t!==5&&t!==132) continue; const b=tl[k+W];
      if(b===0||b===35){ tl[k+W]=t; tl[k]=0; } else if(b===5&&t===132){ tl[k]=0; tl[k+W]=131; steam20(x,y+1); } else if(b===132&&t===5){ tl[k+W]=131; tl[k]=0; steam20(x,y+1); } }
    if(y1>=H-3) for(let x=x0;x<=x1;x++){ const k=(H-2)*W+x; if(tl[k]===5||tl[k]===132) tl[k]=0; } }
  // Bruchstein-Generator
  LIQ20.cg-=dt; if(LIQ20.cg<=0){ LIQ20.cg=1.6; const f=w.feat; const cg=f.cg20=f.cg20||{};
    for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++){ const k=y*W+x; if(tl[k]!==0) continue; const L=tl[k-1], Rr=tl[k+1], U=tl[k-W];
      let wk=null; if(L===5&&Rr===132) wk=(x-1)+','+y; else if(L===132&&Rr===5) wk=(x+1)+','+y; else if(U===132&&(L===5||Rr===5)) wk=(L===5?x-1:x+1)+','+y; if(!wk) continue;
      tl[k]=9; steam20(x,y); if(Math.abs(x-cx)<20) sfx('brk'); const left=(cg[wk]==null?40:cg[wk])-1; cg[wk]=left;
      if(left<=0){ const [a,b]=wk.split(',').map(Number); if(tl[b*W+a]===5) tl[b*W+a]=0; delete cg[wk]; msg('Das Wasser im Generator ist verdunstet – Regen oder ein Wassereimer füllt nach.','#90caf9'); }
      else if(left===8) msg('Das Wasser im Bruchstein-Generator wird knapp.','#90caf9'); } }
  // Regen füllt Mulden mit Sand darunter
  const raining=WEA20.r>0.35; LIQ20.rain-=dt; if(LIQ20.rain<=0){ LIQ20.rain=1.2;
    for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++){ const k=y*W+x; if(tl[k]!==0||tl[k+W]!==4) continue; const sl=TILES[tl[k-1]], sr=TILES[tl[k+1]]; if(!((sl.s||tl[k-1]===5)&&(sr.s||tl[k+1]===5))) continue;
      let open=raining&&y<w.sky[x]+1; if(!open){ for(let q=1;q<=14;q++){ const a=tl[(y-q)*W+x]; if(a===222){ open=true; break; } if(a&&TILES[a].s) break; } } if(!open||Math.random()>0.25) continue; tl[k]=5; for(let i=0;i<4;i++) G.parts.push({x:x*T+8,y:y*T+4,vx:(Math.random()-0.5)*40,vy:-30,life:0.3,col:'#9cf',sz:1}); } } }
function steam20(x,y){ for(let i=0;i<8;i++) G.parts.push({x:x*T+8+(Math.random()-0.5)*10,y:y*T+6,vx:(Math.random()-0.5)*30,vy:-30-Math.random()*40,life:0.8,col:Math.random()<0.5?'#ddd':'#bbb',sz:2}); }
// ---------- Wetter ----------
const WEA20={r:0,tgt:0,t:40,drops:[],snd:null,sndG:null};
function weatherTick20(dt){ WEA20.t-=dt; if(WEA20.t<=0){ WEA20.t=60+Math.random()*140; WEA20.tgt=Math.random()<(isSky20()?0.4:0.3)?0.6+Math.random()*0.4:0; if(WEA20.tgt>0.3&&!G.flags.rainMsg20){ G.flags.rainMsg20=1; msg('Es fängt an zu regnen.','#90caf9'); } }
  if(G.bloodmoon) WEA20.tgt=0; WEA20.r+=(WEA20.tgt-WEA20.r)*Math.min(1,dt*0.25);
  // Klang
  try{ if(SND.ctx&&SND.noiseBuf){ const c=SND.ctx; const P=G.player; const under=!isSky20()&&P&&P.y/T>G.w.sky[Math.floor(P.x/T)]+6; const want=WEA20.r>0.05?WEA20.r*(under?0.015:0.09):0;
    if(want>0&&!WEA20.snd){ const s=c.createBufferSource(); s.buffer=SND.noiseBuf; s.loop=true; const f=c.createBiquadFilter(); f.type='bandpass'; f.frequency.value=1700; f.Q.value=0.5; const g=c.createGain(); g.gain.value=0; s.connect(f); f.connect(g); g.connect(SND.sfx); s.start(); WEA20.snd=s; WEA20.sndG=g; }
    if(WEA20.snd){ WEA20.sndG.gain.setTargetAtTime(G.state==='play'?want:0,c.currentTime,0.5); if(want===0&&WEA20.r<0.02){ try{ WEA20.snd.stop(); }catch(e){} WEA20.snd=null; } } } }catch(e){} }
function drawRain20(){ const r=WEA20.r; const VW=G.VW, VH=G.VH, cam=G.cam; const wind=-0.25;
  // Regenwolken nieseln lokal
  const D=WEA20.drops; const want=Math.round(r*220); while(D.length<want) D.push({x:Math.random()*VW*1.2,y:Math.random()*VH,s:500+Math.random()*250,l:7+Math.random()*7}); if(D.length>want) D.length=want;
  if(!D.length) return; const dl=dayLight(); ctx.save(); ctx.strokeStyle=`rgba(180,200,230,${0.25+dl*0.3})`; ctx.lineWidth=1; ctx.beginPath(); const dt=Math.min(0.05,G.dt||0.016);
  for(const d of D){ d.y+=d.s*dt; d.x+=d.s*wind*dt; if(d.y>VH||d.x<-20){ d.y=-10-Math.random()*40; d.x=Math.random()*VW*1.25; }
    const wx=d.x+cam.x, wy=d.y+cam.y; const tx=Math.floor(wx/T), ty=Math.floor(wy/T); const t=tget(tx,ty); if(t&&(TILES[t].s||t===5)){ if(Math.random()<0.25) G.parts.push({x:wx,y:ty*T,vx:(Math.random()-0.5)*40,vy:-30-Math.random()*30,life:0.18,col:'#bcd',sz:1}); d.y=-10-Math.random()*40; d.x=Math.random()*VW*1.25; continue; }
    if(G.w.bg[ty*G.w.W+tx]&&!isSky20()) continue; ctx.moveTo(d.x,d.y); ctx.lineTo(d.x-d.l*wind,d.y-d.l); }
  ctx.stroke(); ctx.fillStyle=`rgba(40,50,64,${r*0.16})`; ctx.fillRect(0,0,VW,VH); ctx.restore(); }
function drawCloudDrizzle20(ox,oy){ const cam=G.cam; const x0=Math.max(0,Math.floor(cam.x/T)-2), y0=Math.max(0,Math.floor(cam.y/T)-2), x1=Math.min(G.w.W-1,x0+Math.ceil(G.VW/T)+4), y1=Math.min(G.w.H-1,y0+Math.ceil(G.VH/T)+4); const W=G.w.W, tl=G.w.tiles;
  ctx.save(); ctx.strokeStyle='rgba(170,195,230,0.55)'; ctx.beginPath(); for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++){ if(tl[y*W+x]!==222||tl[(y+1)*W+x]===222) continue; for(let i=0;i<2;i++){ const ph=((G.clock*2.2+(x*0.37+i*0.5))%1); const px=x*T+ox+4+i*8, py=(y+1)*T+oy+ph*14*T*0.4; ctx.moveTo(px,py); ctx.lineTo(px-1,py-5); } } ctx.stroke(); ctx.restore(); }
const _drawLight20h=drawLight; drawLight=function(){ const r=_drawLight20h.apply(this,arguments); try{ if(G.w&&G.state==='play'){ drawCloudDrizzle20(-Math.round(G.cam.x),-Math.round(G.cam.y)); if(WEA20.r>0.03) drawRain20(); } }catch(e){} return r; };
// ---------- Takt ----------
const _update20h=update; update=function(dt){ _update20h(dt); if(G.state!=='play'||!G.w) return; try{ G.dt=dt; weatherTick20(dt); liqTick20(dt); if(isSky20()) skyTick20(dt); }catch(err){ console.error(err); } };
function skyTick20(dt){ const P=G.player; const H=G.w.H; if(!P.dead&&P.y/T>H-10){ msg('Du bist ins Nichts gestürzt …','#ff8a80'); die(); }
  for(const e of G.ents){ if(!e.dead&&e.y/T>H-8){ e.dead=true; if(G.boss===e){ G.boss=null; msg(`${MOBS[e.t].n} stürzt ins Nichts – der Altar wartet.`,'#ffab91'); } } }
  if(!G.flags.sky20intro){ G.flags.sky20intro=1; if(typeof banner20==='function') banner20('Skyblock','Überleben über den Wolken','#80d8ff'); msg('Du stehst auf einer winzigen Insel über dem Nichts. In der Kiste liegt, was du brauchst.','#b3e5fc'); msg('Ziel: Repariere den Generator im versteckten Wolkenlabor. Die drei Wächter auf den Altar-Inseln tragen die Teile.','#ffe082'); } }
