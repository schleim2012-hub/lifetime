// Lifetime 0.9 – Teil G: Wolkeninseln, Glutschicht (Lava), Angeln, Überfall, Präfixe, Beschwörer-Waffen, Verschwörungsakten
'use strict';
// ---------- Kacheln ----------
defT(125,{n:'Wolke',h:0.6,tool:'hand',drop:['wolke',1],c:'#e8f0f8'});
defT(126,{n:'Himmelserde',h:1,tool:'hand',drop:['wolke',1],c:'#a8b8d0'});
defT(127,{n:'Himmelsgras',h:1,tool:'hand',drop:['wolke',1],c:'#8ad0c0'});
defT(128,{n:'Wolkensilber-Erz',h:4,tool:'pick',drop:['wolkenerz',1],c:'#c8e8ff',light:0.25,lcol:'blue'});
defT(129,{n:'Sonnenziegel',h:4,tool:'pick',drop:['sonnenziegel',1],c:'#e8c060'});
defT(130,{n:'Himmelskiste',s:false,h:2,tool:'hand',drop:null,loot:'himmel',c:'#e8c060'});
defT(131,{n:'Glutgestein',h:5,tool:'pick',drop:['stein',1],c:'#3a2220'});
defT(132,{n:'Lava',s:false,h:0,tool:'hand',drop:null,c:'#ff6a10',light:1,lcol:'warm',lava9:true});
defT(133,{n:'Glutsteinerz',h:6,tool:'pick',drop:['glutsteinerz',1],c:'#ff8a3a',light:0.35,lcol:'warm'});
SOFT9.add(125); SOFT9.add(126); SOFT9.add(127);
function tex9(base,spots,o){ o=o||{}; return [0,1,2,3].map(v=>{ const c=mkCanvas(T,T), g=c.getContext('2d'); const r=rngSeed(9001+v*31+(o.seed||0)); g.fillStyle=base; g.fillRect(0,0,T,T);
  for(let i=0;i<(o.n||26);i++){ g.fillStyle=spots[i%spots.length]; const w=o.big&&i%5===0?3:2; g.fillRect(r()*T|0,r()*T|0,w,o.flat?1:w-1||1); }
  if(o.top){ g.fillStyle=o.top; g.fillRect(0,0,T,3); g.fillStyle=o.top2||o.top; for(let x=0;x<T;x+=3) g.fillRect(x+(v&1),3,1,1+((x+v)%2)); }
  if(o.brick){ g.fillStyle=o.brick; for(let y=0;y<T;y+=4){ g.fillRect(0,y,T,1); for(let x=((y/4)&1)*4;x<T;x+=8) g.fillRect(x,y,1,4); } }
  if(o.ore){ for(let i=0;i<5;i++){ g.fillStyle=o.ore[i%o.ore.length]; g.fillRect(2+r()*11|0,2+r()*11|0,3,2); } } return c; }); }
const _btt9g=buildTileTex; buildTileTex=function(){ _btt9g(); texSet9(); };
function texSet9(){ GFX.tiles[125]=tex9('#eef4fb',['#ffffff','#d8e4f2','#c8d6ea'],{n:30,big:1}); GFX.tiles[126]=tex9('#a8b8d0',['#98a8c4','#b8c8de'],{}); GFX.tiles[127]=tex9('#a8b8d0',['#98a8c4'],{top:'#7ad8b8',top2:'#5ab898'});
  GFX.tiles[128]=tex9('#eef4fb',['#d8e4f2'],{ore:['#9fe0ff','#ffffff','#6ac0f0']}); GFX.tiles[129]=tex9('#e8c060',['#f0d080','#d0a040'],{brick:'#a07a20'}); GFX.tiles[131]=tex9('#3a2220',['#2a1614','#4a2a26','#5a1a10'],{n:30});
  GFX.tiles[132]=tex9('#ff6a10',['#ffb030','#ffd060','#e04000'],{n:22,big:1}); GFX.tiles[133]=tex9('#3a2220',['#2a1614'],{ore:['#ffb030','#ff6a10','#ffe080']}); GFX.tiles[130]=[0,1,2,3].map(()=>mkCanvas(T,T)); }
if(GFX.tiles&&GFX.tiles[1]) texSet9();
SINGLE9[130]=()=>{ const [c,g]=cv9(16,16); R9(g,'#c8a040',1,5,14,11); R9(g,'#f0d070',1,5,14,2); R9(g,'#a07a20',1,9,14,1); R9(g,'#8ad0ff',6,7,4,4); R9(g,'#ffffff',7,8,1,1); return outline9(c,'#3a2a08'); };
NEEDS_FLOOR.add(130);
LOOT.himmel=[['wolkenerz',3,8,.8],['raketenstiefel',1,1,.25],['kraehenstab',1,1,.25],['federn',3,8,.6],['kronkorken',10,30,.8],['sternenherz',1,1,.15],['akte7',1,1,.3]];
// ---------- Gegenstände ----------
I('wolke',{n:'Wolke',type:'block',tile:125,st:99,ic:'ore',col:'#eef4fb',d:'Fluffig – aber man kann drauf stehen.'});
I('sonnenziegel',{n:'Sonnenziegel',type:'block',tile:129,st:99,ic:'ore',col:'#e8c060'});
I('wolkenerz',{n:'Wolkensilber-Erz',ic:'ore',col:'#bfe8ff'}); I('wolkensilber',{n:'Wolkensilber',ic:'bar',col:'#d8f0ff'});
I('glutsteinerz',{n:'Glutsteinerz',ic:'ore',col:'#ff8a3a'}); I('glutbarren',{n:'Glutbarren',ic:'bar',col:'#ff7a20'});
I('raketenstiefel',{n:'Raketenstiefel',type:'armor',st:1,slot:'acc',ic:'boots',col:'#c86a20',def:1,warm:0,rocket:true,d:'Doppelsprung mit Rückstoß! Damit kommst du zu den Wolkeninseln.'});
I('glutspitzhacke',{n:'Glutspitzhacke',type:'tool',st:1,ic:'pick',col:'#ff7a20',tool:{pick:8,hand:3},dmg:16,rate:0.26,reach:4,d:'Glüht. Frisst sich durch alles außer Grundgestein.'});
I('glutklinge',{n:'Glutklinge',type:'weapon',st:1,ic:'sword',col:'#ff7a20',dmg:52,rate:0.34,reach:3,d:'Setzt Gegner in Brand (zumindest gefühlt).'});
I('wolkenbogen',{n:'Wolkenbogen',type:'weapon',st:1,ic:'bow',col:'#d8f0ff',dmg:30,rate:0.4,ranged:{ammo:'pfeil',spd:760,grav:180},d:'Leicht wie eine Wolke, trifft wie ein Hagelkorn.'});
I('kraehenstab',{n:'Krähenstab',type:'summon9',st:1,ic:'spear',col:'#2a2a3a',minion:'kraehe',d:'Ruft eine Zombie-Krähe, die für dich kämpft (max. 2 Helfer).'});
I('fledermauspfeife',{n:'Fledermaus-Pfeife',type:'summon9',st:1,ic:'whistle',col:'#6a3a6a',minion:'fledermaus',d:'Ruft eine Fledermaus, die Gegner beißt (max. 2 Helfer).'});
I('angel',{n:'Angel',type:'fish9',st:1,ic:'spear',col:'#a8743f',d:'Am Wasser benutzen. Wenn der Schwimmer zuckt: schnell nochmal tippen!'});
I('fisch_roh',{n:'Roher Fisch',type:'food',ic:'meat',col:'#8ac0d0',food:{hu:6,hp:-3},d:'Am Lagerfeuer braten!'});
I('fisch_gebraten',{n:'Gebratener Fisch',type:'food',ic:'meat',col:'#d0a060',food:{hu:28,hp:10},d:'Knusprig. Riecht nach Urlaub.'});
I('leuchtfisch',{n:'Leuchtfisch',type:'food',ic:'meat',col:'#7cff5a',food:{hu:12,hp:20,th:-5},d:'Mutiert. Heilt erstaunlich gut. Leuchtet im Bauch.'});
I('alter_stiefel',{n:'Alter Stiefel',ic:'boots',col:'#5a4a3a',d:'Wer verliert so was? Wer angelt so was?'});
I('angelkiste',{n:'Angelkiste',type:'fish9',st:10,ic:'bag',col:'#4a8ac0',crate:true,d:'Benutzen: öffnen!'});
RECIPES.push({o:'wolkensilber',i:{wolkenerz:3},at:'esse'},{o:'glutbarren',i:{glutsteinerz:3,kohle:1},at:'esse'},{o:'glutspitzhacke',i:{glutbarren:10,bretter:3},at:'amboss'},{o:'glutklinge',i:{glutbarren:12},at:'amboss'},
 {o:'wolkenbogen',i:{wolkensilber:8,faser:6},at:'amboss'},{o:'raketenstiefel',i:{eisen:6,motorteil:1,benzin:2},at:'amboss'},{o:'kraehenstab',i:{federn:10,knochen:4,wolkensilber:3},at:'amboss'},{o:'fledermauspfeife',i:{knochen:6,glutbarren:2},at:'amboss'},
 {o:'angel',i:{bretter:2,faser:4,draht:1},at:'werkbank'},{o:'fisch_gebraten',i:{fisch_roh:1},at:'feuer'},{o:'sonnenziegel',n:4,i:{wolke:2,stein:2},at:'esse'});
// Raketenstiefel: Doppelsprung (wie Flügel, aber ohne Gleiten-Grafik)
const _armorStats9g=armorStats; armorStats=function(){ const a=_armorStats9g(); const P=G.player; if(P&&P.equip&&P.equip.acc&&ITEMS[P.equip.acc]&&ITEMS[P.equip.acc].rocket){ a.rocket=true; if(!a.wings){ a.wings=true; a.wingsHide=true; } } return a; };
const _drawPlayer9g=drawPlayer; drawPlayer=function(ox,oy){ const P=G.player; const a=armorStats(); if(a.rocket&&!P.onGround&&P.vy<0&&Math.random()<0.6) G.parts.push({x:P.x+P.w/2+(Math.random()-0.5)*6,y:P.y+P.h,vx:(Math.random()-0.5)*30,vy:60+Math.random()*40,life:0.3,col:Math.random()<0.5?'#ffb030':'#ff5a10',sz:2,light:0.5});
  if(a.wingsHide){ const o=armorStats; armorStats=function(){ const b=o(); b.wings=false; return b; }; try{ _drawPlayer9g(ox,oy); } finally { armorStats=o; } } else _drawPlayer9g(ox,oy); };
// ---------- Weltgenerator: Wolkeninseln + Glutschicht ----------
function genSky9(){ const w=G.w; const r=rngSeed((w.seed||1)*7+99); const n=Math.max(6,Math.floor(w.W/260)); const sp=w.spawn?w.spawn.x:w.W/2; let made=0;
  for(let k=0;k<n*3&&made<n;k++){ const cx=40+Math.floor(r()*(w.W-80)); if(Math.abs(cx-sp)<70) continue; let mn=999; for(let x=cx-20;x<=cx+20;x++) mn=Math.min(mn,w.sky[x]||999); const cy=Math.max(10,Math.min(26,mn-30)); if(mn-cy<22) continue;
    let clash=false; for(let x=cx-18;x<=cx+18&&!clash;x++)for(let y=cy-8;y<=cy+6;y++) if(tget(x,y)){ clash=true; break; } if(clash) continue;
    const hw=9+Math.floor(r()*7); for(let x=-hw;x<=hw;x++){ const d=1-(x/hw)**2; const depth=Math.max(1,Math.round(5*Math.sqrt(d)+r()*1.5)); for(let y=0;y<depth;y++){ const yy=cy+y; tset(cx+x,yy,y===0?127:y<2?126:125); if(y>=2&&r()<0.08) tset(cx+x,yy,128); }
      if(r()<0.3) tset(cx+x,cy+depth,125); }
    // kleines Sonnenziegel-Häuschen mit Himmelskiste
    const hx=cx-3; for(let x=hx;x<=hx+6;x++){ tset(x,cy-6,129); for(let y=cy-5;y<cy;y++){ bset(x,y,3); if(x===hx||x===hx+6){ if(y<cy-3) tset(x,y,129); } } }
    tset(hx+3,cy-1,130); tset(hx+1,cy-1,21); made++; }
  return made; }
function genUnder9(){ const w=G.w; const r=rngSeed((w.seed||1)*13+7); const y0=w.H-44, y1=w.H-4;
  for(let x=1;x<w.W-1;x++){ const wob=Math.round(Math.sin(x*0.05)*3+Math.sin(x*0.013)*4); for(let y=y0+wob;y<y1;y++){ const t=tget(x,y); if(t===17) continue; if(t===3||t===9||t===14||t===15||t===16||t===40||t===1||t===46) tset(x,y,131); } }
  // Höhlen + Lavaseen
  for(let k=0;k<Math.floor(w.W/22);k++){ const cx=Math.floor(r()*w.W), cy=y0+8+Math.floor(r()*24); const rx=6+Math.floor(r()*14), ry=3+Math.floor(r()*5);
    for(let x=-rx;x<=rx;x++)for(let y=-ry;y<=ry;y++){ if((x/rx)**2+(y/ry)**2>1) continue; const tx=cx+x, ty=cy+y; if(tget(tx,ty)!==131) continue; tset(tx,ty,(y>ry*0.45&&r()<0.85)?132:0); } }
  for(let k=0;k<Math.floor(w.W/9);k++){ const x=Math.floor(r()*w.W), y=y0+4+Math.floor(r()*34); for(let i=0;i<4+r()*4;i++){ const tx=x+Math.floor(r()*4)-2, ty=y+Math.floor(r()*3)-1; if(tget(tx,ty)===131) tset(tx,ty,133); } }
  return true; }
// Sky-Linie ignoriert schwebende Inseln (sonst wäre unter jeder Insel „Untergrund“)
updSky=function(x){ const w=G.w; const H=w.H, W=w.W; const op=y=>opaque(w.tiles[y*W+x]); let y=0; for(let k=0;k<8;k++){ while(y<H&&!op(y)) y++; if(y>=H||y>42) break; let run=0, g=-1; for(let yy=y;yy<Math.min(H,y+26);yy++){ if(op(yy)) run=0; else if(++run>=8){ g=yy+1; break; } } if(g<0) break; y=g; } w.sky[x]=y; };
function skyAll9(){ if(!G.w) return; for(let x=0;x<G.w.W;x++) updSky(x); }
function genV09(){ if(G.w&&G.w.feat&&G.w.feat.gen9){ skyAll9(); return; } if(!G.w||!G.w.feat) return; G.w.feat.gen9=1; try{ G.w.feat.sky9=genSky9(); genUnder9(); skyAll9(); }catch(e){ console.error(e); } }
const _newGame9g=newGame; newGame=function(){ _newGame9g(); genV09(); };
const _loadGame9g=loadGame; loadGame=function(){ preVar9(); const r=_loadGame9g.apply(this,arguments); if(r&&G.w){ if(!G.w.spawn){ const f=G.w.feat||{}; const P=G.player; G.w.spawn=f.spawn9||(P&&P.spawn?{x:P.spawn.x,y:P.spawn.y}:{x:G.w.W>>1,y:G.w.sky[G.w.W>>1]-1}); } genV09(); } return r; };
const _saveGame9g=saveGame; saveGame=function(q){ if(G.w&&G.w.spawn&&G.w.feat) G.w.feat.spawn9={x:G.w.spawn.x,y:G.w.spawn.y}; return _saveGame9g(q); };
// ---------- Lava ----------
function lavaTick9(dt){ const P=G.player; const hit=e=>{ const x0=Math.floor(e.x/T), x1=Math.floor((e.x+e.w-1)/T), y0=Math.floor(e.y/T), y1=Math.floor((e.y+e.h-1)/T); for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++) if(tget(x,y)===132) return true; return false; };
  if(!P.dead&&hit(P)){ P.vy=Math.min(P.vy,60); P.vx*=0.5; V09.lavaT=(V09.lavaT||0)-dt; if(V09.lavaT<=0){ V09.lavaT=0.5; P.inv_t=0; hurtPlayer(18,null); if(!V09.lavaMsg||G.clock-V09.lavaMsg>8){ V09.lavaMsg=G.clock; msg('LAVA! Raus da!','#ff6a10'); } } }
  for(const e of G.ents){ if(e.dead||e.kind!=='mob'||MOBS[e.t].boss) continue; if(hit(e)&&Math.random()<dt*3) hurtMob(e,12,null,0); } }
// ---------- Himmel/Unterwelt-Gegner ----------
function zoneSpawn9(dt){ V09.zT=(V09.zT||4)-dt; if(V09.zT>0) return; V09.zT=5; const P=G.player; if(P.dead) return; const ty=P.y/T, tx=Math.floor(P.x/T); const hostN=G.ents.filter(e=>!e.dead&&e.kind==='mob'&&hostile(e)).length; if(hostN>8) return;
  if(ty<34&&Math.random()<0.6){ const t=Math.random()<0.6?'geier':'glibber'; const e=makeMob(t,tx+(Math.random()<0.5?-22:22),Math.max(2,Math.floor(ty)-6),{spawned:true}); G.ents.push(e); }
  else if(ty>G.w.H-48&&Math.random()<0.5){ const t=['glibber','kettenkalle','brocken'][Math.random()*3|0]; const sx=tx+(Math.random()<0.5?-20:20); let sy=Math.floor(ty); for(let k=0;k<20&&solidAt(sx,sy);k++) sy--; if(!solidAt(sx,sy)&&!solidAt(sx,sy-1)&&tget(sx,sy)!==132){ const e=makeMob(t==='brocken'&&Math.random()<0.7?'kettenkalle':t,sx,sy,{spawned:true}); G.ents.push(e); } } }
// ---------- Beschwörer-Helfer ----------
V09.minions=[];
function mkMinionArt9(kind){ const k='min_'+kind; if(FURNIMG9[k]) return FURNIMG9[k]; const [c,g]=cv9(16,12); if(kind==='kraehe'){ R9(g,'#1a1a24',4,4,8,5); R9(g,'#2a2a3a',1,3,4,3); R9(g,'#2a2a3a',11,3,4,3); R9(g,'#1a1a24',11,5,3,2); R9(g,'#e8c040',14,6,2,1); R9(g,'#ff3030',12,5,1,1); }
  else { R9(g,'#3a1a3a',5,4,6,5); R9(g,'#5a2a5a',0,2,5,4); R9(g,'#5a2a5a',11,2,5,4); R9(g,'#ff3030',6,5,1,1); R9(g,'#ff3030',9,5,1,1); R9(g,'#fff',7,8,1,1); } FURNIMG9[k]=outline9(c,'#08080c'); return FURNIMG9[k]; }
function summonMinion9(id){ const d=ITEMS[id]; const P=G.player; if(V09.minions.length>=2){ const old=V09.minions.shift(); partBurst(old.x,old.y,'#888',6,80); } V09.minions.push({kind:d.minion,x:P.x+P.w/2,y:P.y,vx:0,vy:0,cd:0,ph:Math.random()*6}); partBurst(P.x+P.w/2,P.y,'#c8a0ff',10,120); sfx('bird'); msg(`${d.minion==='kraehe'?'Eine Krähe':'Eine Fledermaus'} kämpft jetzt für dich.`,'#d1c4e9'); }
function minionTick9(dt){ const P=G.player; if(P.dead){ V09.minions=[]; return; } for(const m of V09.minions){ m.ph+=dt; m.cd-=dt; let tgt=null, bd=14*T; for(const e of G.ents){ if(e.dead||e.kind!=='mob'||!hostile(e)) continue; const dd=Math.hypot(e.x+e.w/2-m.x,e.y+e.h/2-m.y); if(dd<bd&&Math.hypot(e.x-P.x,e.y-P.y)<18*T){ bd=dd; tgt=e; } }
  let gx,gy; if(tgt){ gx=tgt.x+tgt.w/2; gy=tgt.y+tgt.h/3; } else { gx=P.x+P.w/2+Math.cos(m.ph*1.3)*26; gy=P.y-14+Math.sin(m.ph*2.1)*8; }
  const sp=tgt?300:180; const dx=gx-m.x, dy=gy-m.y; const L=Math.hypot(dx,dy)||1; m.vx+=(dx/L*sp-m.vx)*Math.min(1,dt*4); m.vy+=(dy/L*sp-m.vy)*Math.min(1,dt*4); m.x+=m.vx*dt; m.y+=m.vy*dt;
  if(tgt&&bd<14&&m.cd<=0){ m.cd=0.6; hurtMob(tgt,m.kind==='kraehe'?11:9,P,40); m.vx=-m.vx; m.vy=-140; } if(Math.hypot(m.x-P.x,m.y-P.y)>40*T){ m.x=P.x; m.y=P.y-20; } } }
function drawMinions9(ox,oy){ for(const m of V09.minions){ const img=mkMinionArt9(m.kind); const fl=((G.clock*10)|0)%2; ctx.save(); ctx.translate(Math.round(m.x+ox),Math.round(m.y+oy)); if(m.vx<0) ctx.scale(-1,1); ctx.drawImage(img,-8,fl?-7:-5,16,fl?12:9); ctx.restore(); } }
// ---------- Angeln ----------
V09.fish=null;
function waterNear9(){ const P=G.player; const cx=Math.floor((P.x+P.w/2)/T), cy=Math.floor((P.y+P.h)/T); for(let d=1;d<=7;d++)for(const sx of [P.dir,-P.dir]){ for(let y=cy-1;y<=cy+5;y++){ const x=cx+sx*d; if(tget(x,y)===5&&tget(x,y-1)!==5) return {x,y}; } } return null; }
function fishUse9(fresh){ const P=G.player; const id=heldItem(); if(!fresh) return; if(id==='angelkiste'){ removeItem('angelkiste',1); const L=[['kronkorken',8,20],['muni',5,15],['eisen',2,5],['verband',1,3],['akte'+(1+Math.random()*8|0),1,1],['leuchtfisch',1,2],['raketenstiefel',1,1]]; for(let i=0;i<3;i++){ const [it,a,b]=L[Math.random()*L.length|0]; addItem(it,a+Math.floor(Math.random()*(b-a+1))); } sfx('pick'); msg('Angelkiste geöffnet!','#80d8ff'); return; }
  const F=V09.fish; if(F){ if(F.bite>0){ const r=Math.random(); const it=r<0.06?'angelkiste':r<0.16?'alter_stiefel':r<0.3?'leuchtfisch':'fisch_roh'; addItem(it,1); msg(`Gefangen: ${ITEMS[it].n}!`,'#80d8ff'); sfx('splash'); gainXP(6); } else msg('Zu früh gezogen – nichts dran.','#b0bec5'); V09.fish=null; return; }
  const w=waterNear9(); if(!w){ msg('Kein Wasser in Reichweite.','#ffab91'); return; } V09.fish={x:w.x*T+8,y:w.y*T+3,t:2+Math.random()*5,bite:0}; sfx('splash'); }
function fishTick9(dt){ const F=V09.fish; if(!F) return; if(heldItem()!=='angel'){ V09.fish=null; return; } if(F.bite>0){ F.bite-=dt; if(F.bite<=0){ V09.fish=null; msg('Der Fisch ist weg …','#b0bec5'); } return; } F.t-=dt; if(F.t<=0){ F.bite=1.2; sfx('splash'); num(F.x,F.y-10,'!','#ffeb3b'); } }
function drawFish9(ox,oy){ const F=V09.fish; if(!F) return; const P=G.player; const hx=P.x+P.w/2+P.dir*12+ox, hy=P.y+6+oy; const by=F.y+oy+(F.bite>0?3+Math.sin(G.clock*30)*2:Math.sin(G.clock*3)); ctx.strokeStyle='rgba(230,230,230,.7)'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(hx,hy); ctx.quadraticCurveTo((hx+F.x+ox)/2,Math.max(hy,by)+10,F.x+ox,by); ctx.stroke(); ctx.fillStyle='#e33'; ctx.fillRect(F.x+ox-2,by-2,4,3); ctx.fillStyle='#fff'; ctx.fillRect(F.x+ox-2,by-3,4,1); }
// ---------- Verschwörungsakten ----------
const AKTEN9=[['Akte 1: Die Chemtrail-Wolken','Notiz auf Butterbrotpapier: „Die Wolkeninseln sind keine Wolken. Das ist geparkter Chemtrail-Nebel, den die da oben nicht mehr losgeworden sind. Deshalb kann man drauf stehen. Logisch.“'],
 ['Akte 2: Der Mond ist ein Ei','Gekritzelt auf einer Pizzaschachtel: „Alle 7 Tage wird der Mond rot. Warum? Weil er brütet. Wenn er schlüpft, gibt\'s Rührei für alle. Ich hab Pfannen gehortet.“'],
 ['Akte 3: Zombies sind Vegetarier','Laborzettel, verschmiert: „Proband 12 hat den Salat gegessen und das Gehirn liegen lassen. Bitte NICHT an die Presse. Image der Zombies muss gewahrt bleiben.“'],
 ['Akte 4: Das Flugzeug','Bordkarte, angesengt: „Flug 0912 – Ziel: geheim. Fracht: 400 kg Glitzer, ein Frosch mit Hut, ein Kater (bewusstlos, satt).“ Ob das was mit dir zu tun hat?'],
 ['Akte 5: Der Toxic-Plan','Putzplan, offiziell gestempelt: „Montag: Wischen. Dienstag: Wischen. Mittwoch: Radioaktiven Eimer NICHT in den Gully kippen. Donnerstag: siehe Mittwoch.“ Jemand hat Mittwoch durchgestrichen.'],
 ['Akte 6: Fernsehen macht Zombies','Flugblatt: „Wer 8 Stunden am Stück Werbung guckt, verliert den Puls. ZUFALL? Schaltet ab! (Nur nicht während meiner Lieblingsserie.)“'],
 ['Akte 7: Die Sonnenziegel','In eine Wolke geritzt: „Wer hat hier oben Häuser gebaut? Ich sag\'s euch: die Tauben. Die waren nie echt. Drohnen mit Federn.“'],
 ['Akte 8: Der Oberst','Militärakte, Seite 3 von 400: „Oberst K. hat das Kommando über die Dino-Kavallerie erhalten. Budget: unbegrenzt. Begründung: ‚Weil es geil aussieht.‘“']];
AKTEN9.forEach(([n,t],i)=>I('akte'+(i+1),{n,type:'note9',st:5,ic:'book',col:'#c8b080',text:t,d:'Eine Verschwörungsakte. Benutzen zum Lesen.'}));
for(const k of ['haus','buero','gang']) if(LOOT[k]) for(let i=1;i<=8;i++) LOOT[k].push(['akte'+i,1,1,0.012]);
RUMORS.push('Man sagt, auf den Wolken liegen Kisten aus Sonnenziegeln. Wer da raufkommt, braucht Raketenstiefel – oder eine sehr hohe Leiter.','Tief unten soll es heiß werden. Glutsteinerz, Lava – und Leute mit Kettensägen, die nie Feierabend machen.','Der Frosch mit den Revolvern? Er antwortet auf Walkie-Talkies. Einmal am Tag. Wenn man nett fragt.','Es heißt, die Räuberbande mit der Maske plant einen Überfall. Mach deine Tür dicht – und stell ein paar Geschütze auf.','Mein Schwager sagt, der Blutmond ist ein Werbetrick für Tomatensaft. Mein Schwager sagt viel.');
function readNote9(id){ const d=ITEMS[id]; const P=G.player; P.notes9=P.notes9||{}; const first=!P.notes9[id]; P.notes9[id]=1; let el=document.getElementById('note9'); if(!el){ el=document.createElement('div'); el.id='note9'; el.style.cssText='position:fixed;inset:0;z-index:62;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center'; document.body.appendChild(el); }
  el.innerHTML=`<div style="max-width:520px;margin:10px;background:#e8dcb8;color:#2a2010;padding:14px 18px;font:14px Georgia,serif;box-shadow:0 4px 20px #000;transform:rotate(-1deg)"><b style="font-size:16px">${d.n}</b><p style="margin:8px 0">${d.text}</p><small>(${Object.keys(P.notes9).length}/8 Akten gefunden – tippen zum Schließen)</small></div>`; el.style.display='flex'; el.onclick=()=>{ el.style.display='none'; }; if(first){ gainXP(15); if(Object.keys(P.notes9).length===8){ msg('Alle Verschwörungsakten gefunden! Die Wahrheit ist … irgendwo da draußen.','#ffd54f'); gainXP(150); } } sfx('pick'); }
// ---------- Benutzen ----------
const _useHeld9g=useHeld; useHeld=function(dt,wx,wy,fresh){ const id=heldItem(); const d=ITEMS[id]; if(d&&d.type==='summon9'){ if(fresh) summonMinion9(id); return; } if(d&&d.type==='fish9'){ fishUse9(fresh); return; } if(d&&d.type==='note9'){ if(fresh) readNote9(id); return; } return _useHeld9g(dt,wx,wy,fresh); };
// ---------- Waffen-Präfixe (beim Herstellen) ----------
const PRE9=[['scharf','Scharfe',1.15,1,30],['wuchtig','Wuchtige',1.22,1.1,20],['flink','Flinke',1,0.85,22],['rostig','Rostige',0.85,1,14],['legendaer','Legendäre',1.25,0.88,4],['wackelig','Wackelige',0.92,1.05,10]];
function varItem9(base,pk){ const id=base+'~'+pk; if(ITEMS[id]) return id; const b=ITEMS[base]; const p=PRE9.find(q=>q[0]===pk); if(!b||!p) return base; const d=Object.assign({},b,{id,n:p[1]+' '+b.n,dmg:b.dmg?Math.round(b.dmg*p[2]):b.dmg,rate:b.rate?+(b.rate*p[3]).toFixed(3):b.rate,base9:base,pre9:pk}); ITEMS[id]=d; d.d=(b.d?b.d+' ':'')+`[${p[1].replace(/e$/,'')}: ${Math.round(p[2]*100-100)>=0?'+':''}${Math.round(p[2]*100-100)} % Schaden${p[3]!==1?', '+(p[3]<1?'schneller':'langsamer'):''}]`;
  if(GFX.icons&&GFX.icons[base]){ GFX.icons[id]=GFX.icons[base]; GFX.iconURL[id]=GFX.iconURL[base]; } return id; }
function rollPre9(){ const tot=PRE9.reduce((s,p)=>s+p[4],0); let r=Math.random()*tot; for(const p of PRE9){ r-=p[4]; if(r<=0) return p[0]; } return PRE9[0][0]; }
function preVar9(){ try{ const s=(localStorage.getItem(SAVE_KEY)||'')+(localStorage.getItem('lifetime_chars_v1')||''); const re=/"([a-z0-9_]+)~([a-z]+)"/g; let m; while((m=re.exec(s))) if(ITEMS[m[1]]) varItem9(m[1],m[2]); }catch(e){} }
preVar9();
const _craft9=craft; craft=function(idx,times){ const r=RECIPES[idx]; const d=ITEMS[r.o]; if(d&&d.dmg&&(d.type==='weapon'||d.type==='tool')&&!d.base9){ const _add=addItem; addItem=function(id,n,a,b){ if(id===r.o&&Math.random()<0.65){ const v=varItem9(id,rollPre9()); msg(`Hergestellt: ${ITEMS[v].n}!`,'#ffd54f'); return _add(v,n,a,b); } return _add(id,n,a,b); }; try{ return _craft9(idx,times); } finally { addItem=_add; } } return _craft9(idx,times); };
// ---------- Überfall der Masken-Bande ----------
function raidStart9(){ const f=G.flags; if(V09.raid) return; const P=G.player; const side=Math.random()<0.5?-1:1; V09.raid={side,wave:0,left:0,leader:null,t:4}; f.raidDay9=G.day; msg('ÜBERFALL! Die Masken-Bande greift an – angeführt von Mad Maske!','#ff5252'); sfx('honk'); }
function raidTick9(dt){ const f=G.flags; const R=V09.raid; const P=G.player;
  if(!R){ if(G.day>=8&&f.raidDay9!==G.day&&!isNight()&&hour()>=10&&hour()<11&&!G.bloodmoon&&!(G.boss&&!G.boss.dead)){ f.raidDay9=G.day; if(Math.random()<0.3) raidStart9(); } return; }
  R.t-=dt; const alive=G.ents.filter(e=>!e.dead&&e.raid9); if(R.t<=0&&alive.length<3&&R.wave<3){ R.wave++; R.t=12; const tx=Math.floor(P.x/T)+R.side*30; const n=3+R.wave*2; for(let i=0;i<n;i++){ const x=tx+R.side*i*2; const t=['hinterwaeldler','schlaeger','maskenmann'][Math.min(2,(Math.random()*(1+R.wave))|0)]; const e=makeMob(t,x,surfaceY(x)-1,{spawned:true}); e.raid9=1; e.y=surfaceY(x)*T-e.h; G.ents.push(e); }
    if(R.wave===3){ const x=tx+R.side*4; const L=makeMob('maskenmann',x,surfaceY(x)-1,{spawned:true}); L.raid9=1; L.leader9=1; L.hp*=5; L.maxhp=L.hp; L.y=surfaceY(x)*T-L.h; G.ents.push(L); R.leader=L; msg('Mad Maske persönlich! Schalte den Anführer aus!','#ff5252'); } else msg(`Überfall – Welle ${R.wave}/3`,'#ff8a80'); }
  let el=document.getElementById('raid9'); if(!el){ el=document.createElement('div'); el.id='raid9'; el.style.cssText='position:absolute;left:50%;top:6px;transform:translateX(-50%);z-index:4;font:bold 12px sans-serif;color:#ff8a80;background:rgba(30,6,6,.8);border:1px solid #8a2a2a;border-radius:4px;padding:2px 8px;pointer-events:none'; document.body.appendChild(el); }
  el.style.display='block'; el.textContent=`Überfall · Welle ${R.wave}/3 · ${alive.length} Räuber`;
  if(R.wave>=3&&R.leader&&R.leader.dead&&alive.length===0){ V09.raid=null; el.style.display='none'; msg('Überfall abgewehrt! Die Bande lässt ihre Beute zurück.','#69f0ae'); spawnDrop('kronkorken',40,P.x,P.y-20); spawnDrop('muni',30,P.x,P.y-20); spawnDrop('akte'+(1+Math.random()*8|0),1,P.x,P.y-20); gainXP(250); sfx('level'); }
  if(P.dead){ V09.raid=null; el.style.display='none'; for(const e of alive) e.dead=true; } }
// ---------- Takt & Zeichnen ----------
const _update9g=update; update=function(dt){ _update9g(dt); if(G.state!=='play'||!G.w) return; try{ lavaTick9(dt); zoneSpawn9(dt); minionTick9(dt); fishTick9(dt); raidTick9(dt); }catch(err){ console.error(err); } };
const _drawDebris9g=drawDebris; drawDebris=function(ox,oy){ _drawDebris9g(ox,oy); try{ drawMinions9(ox,oy); drawFish9(ox,oy); }catch(err){} };
