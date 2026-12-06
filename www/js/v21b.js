// Lifetime 2.1 – Teil B: Bestiarium, Kürbis- und Frostmond, Farbeimer (Pinsel, Walze, Schaber), Kürbisse
'use strict';
// ---------- Kürbisse (wachsen wild auf Gras) ----------
defT(236,{n:'Kürbis',s:false,h:0.6,tool:'hand',drop:['kuerbis21',2],c:'#f08a20'}); NEEDS_FLOOR.add(236);
SINGLE9[236]=()=>{ const [c,g]=cv9(16,16); R9(g,'#c05a10',1,7,14,9); R9(g,'#f08a20',2,6,12,9); R9(g,'#ffb040',4,7,2,7); R9(g,'#ffb040',9,7,2,7); R9(g,'#a04a08',7,6,1,10); R9(g,'#3a6a1a',7,2,2,4); R9(g,'#5a9a2a',9,3,3,2); return outline9(c,'#4a2004'); };
I('kuerbis21',{n:'Kürbis',type:'food',st:30,ic:'food',col:'#f08a20',food:{hu:18,th:4},d:'Essbar. Grundzutat für das Kürbismedaillon.'});
I('kuerbismedaillon21',{n:'Kürbismedaillon',type:'summon',st:5,ic:'offering',col:'#ff8a20',moon21:'kuerbis',d:'Nachts benutzen: ruft den Kürbismond.'});
I('frostgeschenk21',{n:'Unheimliches Geschenk',type:'summon',st:5,ic:'bag',col:'#8ad8ff',moon21:'frost',d:'Nachts benutzen: ruft den Frostmond. (Hardmode-Material)'});
I('sense21',{n:'Kürbissense',type:'weapon',st:1,ic:'axe',col:'#ff8a20',dmg:46,rate:0.42,reach:3,d:'Belohnung des Kürbismonds.'});
I('kuerbishelm21',{n:'Kürbiskopfmaske',type:'armor',st:1,slot:'head',ic:'mask',col:'#f08a20',def:8,d:'Belohnung des Kürbismonds.'});
I('eisklinge21',{n:'Nordpolklinge',type:'weapon',st:1,ic:'sword',col:'#9ae8ff',dmg:52,rate:0.3,reach:2,d:'Belohnung des Frostmonds.'});
I('frostkrone21',{n:'Frostkrone',type:'armor',st:1,slot:'head',ic:'helmet',col:'#bff0ff',def:10,d:'Belohnung des Frostmonds.'});
RECIPES.push({o:'kuerbismedaillon21',i:{kuerbis21:12,glutbarren:4,knochen:6},at:'amboss'},{o:'frostgeschenk21',i:{eiskristall:10,kobaltbarren21:4,stoff:4},at:'amboss'});
function genPumpkins21(){ const w=G.w; if(w.feat.pump21) return; w.feat.pump21=1; let n=0;
  for(let i=0;i<5000&&n<70;i++){ const x=60+Math.random()*(w.W-120)|0; const b=biomeAt(x); if(b!=='wald'&&b!=='kiefer') continue; const y=groundY21(x); if(tget(x,y)!==2||tget(x,y-1)!==0) continue; tset(x,y-1,236); n++; if(Math.random()<0.6&&tget(x+1,y)===2&&tget(x+1,y-1)===0){ tset(x+1,y-1,236); n++; } } }
const _gen21b=gen21; gen21=function(){ const had=G.w&&G.w.feat&&G.w.feat.str21; _gen21b(); try{ if(!(typeof isSky20==='function'&&isSky20())) genPumpkins21(); }catch(e){} };
const _loadGame21b=loadGame; loadGame=function(){ const r=_loadGame21b.apply(this,arguments); try{ if(r&&G.w&&!G.w.feat.pump21&&!(typeof isSky20==='function'&&isSky20())) genPumpkins21(); }catch(e){} return r; };
// ---------- Kürbis- und Frostmond ----------
const MOON21={kuerbis:{n:'Kürbismond',mobs:['kuerbiskopf','kuerbiskopf','schlurfer','kreischerin','mantelmann'],big:'kuerbiskopf',col:'#ff8a20',tint:'rgba(255,120,30,0.30)',rew:[['kuerbis21',4,0],['sense21',1,3],['kuerbishelm21',1,6]]},
 frost:{n:'Frostmond',mobs:['frostmann','frostmann','frostmann','hund','brocken'],big:'frostmann',col:'#8ad8ff',tint:'rgba(90,170,255,0.28)',rew:[['eiskristall',6,0],['eisklinge21',1,3],['frostkrone21',1,6]]}};
const _summon21=summon; summon=function(id){ const d=ITEMS[id]; if(!d||!d.moon21) return _summon21.apply(this,arguments);
  if(!isNight()){ msg('Das wirkt nur nachts.','#ff8a80'); return; } if(G.moon21){ msg(MOON21[G.moon21.k].n+' läuft bereits!'); return; } if(typeof isSky20==='function'&&isSky20()&&false) return;
  removeItem(id,1); startMoon21(d.moon21); try{ if(UI.tab&&!$('panel').classList.contains('hide')) UI.close(); }catch(e){} };
function needMoon21(w){ return 8+w*6; }
function startMoon21(k){ G.moon21={k,wave:1,pts:0,sp:3}; const c=MOON21[k]; if(typeof banner20==='function') banner20(c.n+' – Welle 1',k==='kuerbis'?'Der Mond wird orange. Die Kürbisköpfe erwachen …':'Eisiger Wind. Die Frostmänner kommen …',c.col); sfx('roar'); G.cam.shake=Math.max(G.cam.shake||0,6); }
function endMoon21(won){ const m=G.moon21; if(!m) return; const c=MOON21[m.k]; const P=G.player; G.moon21=null;
  const got=[]; for(const [id,n,minW] of c.rew){ if(m.wave>=minW&&(minW===0||Math.random()<0.55+m.wave*0.05)){ spawnDrop(id,n,P.x+P.w/2,P.y); got.push(ITEMS[id].n); } } spawnDrop('kronkorken',20*m.wave,P.x+P.w/2,P.y);
  if(typeof banner20==='function') banner20(c.n+(won?' bezwungen!':' vorbei'),'Erreicht: Welle '+m.wave+(got.length?' · Beute: '+got.join(', '):''),c.col); try{ gainXP(80*m.wave); }catch(e){} sfx('level'); }
function moonTick21(dt){ const m=G.moon21; if(!m) return; const h=hour(); if(h>=4.5&&h<12){ endMoon21(false); return; } const c=MOON21[m.k]; const P=G.player;
  m.sp-=dt; const alive=G.ents.filter(e=>e.moon21&&!e.dead).length; if(m.sp<=0&&alive<10+m.wave){ m.sp=Math.max(0.55,2.2-m.wave*0.2);
    const side=Math.random()<0.5?-1:1; const x=Math.floor(P.x/T)+side*(Math.ceil(G.VW/T/2)+3+Math.random()*8|0); if(x>5&&x<G.w.W-5){ const y=surfaceY(x); if(y>=G.w.H-4||Math.abs(y-P.y/T)>40) return; const pool=c.mobs; const t=pool[Math.random()*pool.length|0]; if(MOBS[t]){ const e=makeMob(t,x,y-1); e.moon21=1; e.dir=-side; e.hp=e.maxhp=Math.round(e.maxhp*(1+m.wave*0.12)); G.ents.push(e); } } } }
const _killMob21b=killMob; killMob=function(e,src){ const was=e.dead; const r=_killMob21b.apply(this,arguments); try{ if(!was&&e.dead){ best21add(e.t); const m=G.moon21; if(m&&e.moon21){ m.pts+=(e.t===MOON21[m.k].big)?3:1; if(m.pts>=needMoon21(m.wave)){ if(m.wave>=8){ endMoon21(true); } else { m.wave++; m.pts=0; if(typeof banner20==='function') banner20(MOON21[m.k].n+' – Welle '+m.wave,'Mehr kommen. Stärker.',MOON21[m.k].col); sfx('bell11'); } } } } }catch(err){ console.warn(err); } return r; };
// Mondfarbe nur am Himmel (hinter der Spielebene)
const _drawBg21=drawBackground; drawBackground=function(){ _drawBg21.apply(this,arguments); try{ if(G.moon21&&G.state==='play'){ ctx.save(); ctx.setTransform(1,0,0,1,0,0); ctx.globalCompositeOperation='screen'; ctx.fillStyle=MOON21[G.moon21.k].tint; ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height); ctx.restore(); } }catch(e){} };
if(typeof zone12==='function'){ const _zone21=zone12; zone12=function(m){ if(G.moon21&&G.state==='play'&&m!=='boss') return 'blut'; return _zone21(m); }; }
// HUD-Anzeige der Welle (oben mittig, klein, unter dem Banner-Bereich – überdeckt nichts)
function moonHud21(){ let el=$('moon21'); const m=G.moon21; if(!m){ if(el) el.style.display='none'; return; } if(!el){ el=document.createElement('div'); el.id='moon21'; $('hud').appendChild(el); }
  el.style.display=''; const c=MOON21[m.k]; const pr=Math.min(1,m.pts/needMoon21(m.wave)); const k=m.k+m.wave+'|'+(pr*50|0); if(el._k!==k){ el._k=k; el.innerHTML=`<b style="color:${c.col}">${c.n} · Welle ${m.wave}/8</b><i><s style="width:${(pr*100).toFixed(0)}%;background:${c.col}"></s></i>`; } }
(function(){ const st=document.createElement('style'); st.textContent=`#moon21{position:absolute;left:50%;top:6px;transform:translateX(-50%);pointer-events:none;font:700 11px/1.2 system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px #000;text-align:center;background:rgba(10,8,20,.55);padding:3px 10px 5px;border-radius:8px;border:1px solid rgba(255,255,255,.15);z-index:6}
#moon21 i{display:block;width:140px;height:4px;background:rgba(255,255,255,.15);border-radius:3px;margin-top:3px;overflow:hidden}#moon21 s{display:block;height:100%;text-decoration:none}
.best21{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;max-height:100%;}
.best21 .bc{background:rgba(20,24,36,.85);border:1px solid #3a4258;border-radius:8px;padding:5px 6px;display:flex;gap:6px;align-items:center;min-height:58px}
.best21 .bc img{width:44px;height:48px;object-fit:contain;image-rendering:pixelated;flex:none}
.best21 .bc.unk img{filter:brightness(0) opacity(.55)} .best21 .bc b{display:block;font-size:12px;color:#f0e6c8} .best21 .bc small{display:block;font-size:10px;color:#a8b0c8;line-height:1.25}
.best21h{display:flex;justify-content:space-between;align-items:center;margin:0 0 6px;font-size:12px;color:#c8d0e8}.best21h .bar{flex:1;margin:0 10px;height:6px;background:#222838;border-radius:4px;overflow:hidden}.best21h .bar s{display:block;height:100%;background:linear-gradient(90deg,#6ad08a,#e8d070)}`; document.head.appendChild(st); })();
// ---------- Bestiarium ----------
function bestData21(){ G.flags.best21=G.flags.best21||{}; return G.flags.best21; }
function best21add(t){ if(!MOBS[t]) return; const b=bestData21(); const f=(b[t]||0)+1; b[t]=f; try{ const gl=JSON.parse(localStorage.getItem('lifetime_best21')||'{}'); gl[t]=Math.max(gl[t]||0,f); localStorage.setItem('lifetime_best21',JSON.stringify(gl)); }catch(e){} if(f===1){ msg('Bestiarium: '+MOBS[t].n+' eingetragen.','#e8d070'); } }
function bestList21(){ return Object.keys(MOBS).filter(k=>{ const d=MOBS[k]; return !d.npc&&!d.pet&&!d.mount&&!k.startsWith('mini_')&&!/^(proband|hausmeister|nurse)$/.test(k); }); }
const BIMG21={}; function bestImg21(t){ if(BIMG21[t]) return BIMG21[t]; try{ const s=getSprite(t,'i'); const cv=s&&(s.cv||s); if(cv&&cv.width){ BIMG21[t]=cv.toDataURL(); return BIMG21[t]; } }catch(e){} return ''; }
function bestWhere21(t){ const d=MOBS[t]; if(d.bestB21) return d.bestB21; if(d.boss) return 'Boss'; if(d.animal||d.farm10) return 'Tier · Oberfläche'; if(d.fly) return 'Luft'; return d.zombie?'Untot · Nacht':'Wildnis'; }
UI.renderBest21=function(){ const b=bestData21(); let gl={}; try{ gl=JSON.parse(localStorage.getItem('lifetime_best21')||'{}'); }catch(e){} const L=bestList21(); const cnt=t=>Math.max(b[t]||0,gl[t]||0); const known=L.filter(t=>cnt(t)>0).length;
  L.sort((a,c)=>(cnt(c)>0)-(cnt(a)>0)||(MOBS[a].boss?1:0)-(MOBS[c].boss?1:0)||MOBS[a].n.localeCompare(MOBS[c].n,'de'));
  let h=`<div class="best21h"><span>Bestiarium</span><span class="bar"><s style="width:${(known/L.length*100).toFixed(1)}%"></s></span><span>${known} / ${L.length} entdeckt</span></div><div class="best21">`;
  for(const t of L){ const d=MOBS[t]; const n=cnt(t); const img=bestImg21(t);
    if(!n){ h+=`<div class="bc unk">${img?`<img src="${img}">`:''}<div><b>???</b><small>${bestWhere21(t)}</small><small>Noch nicht besiegt</small></div></div>`; continue; }
    const drops=n>=3&&d.drop?d.drop.map(x=>ITEMS[x[0]]?ITEMS[x[0]].n:x[0]).slice(0,3).join(', '):'';
    h+=`<div class="bc">${img?`<img src="${img}">`:''}<div><b>${d.n}</b><small>${bestWhere21(t)} · besiegt: ${n}</small><small>❤ ${d.hp} · ⚔ ${d.dmg} · ➹ ${d.spd}</small>${drops?`<small>Beute: ${drops}</small>`:n<3?`<small style="opacity:.7">Beute ab 3 Siegen sichtbar</small>`:''}</div></div>`; }
  $('pbody').innerHTML=h+'</div>'; };
const _renderPanel21=UI.renderPanel; UI.renderPanel=function(){ const r=_renderPanel21.apply(UI,arguments); try{ const pt=$('ptabs'); if(!UI.cont&&!UI.npc&&pt.querySelector('[data-t="map"]')){ if(!pt.querySelector('[data-t="best"]')){ const d=document.createElement('div'); d.dataset.t='best'; d.textContent='Bestiarium'; if(UI.tab==='best') d.className='on'; pt.insertBefore(d,pt.querySelector('[data-t="story"]')); } if(UI.tab==='best') UI.renderBest21(); } }catch(e){ console.warn(e); } return r; };
// ---------- Farbe ----------
const PAINT21=[null,['rot','#e83a3a','Rote'],['orange','#ff9a2a','Orange'],['gelb','#ffe040','Gelbe'],['gruen','#4ad04a','Grüne'],['blau','#3a7aff','Blaue'],['lila','#a04aff','Lila'],['weiss','#ffffff','Weiße'],['schwarz','#141420','Schwarze'],['pink','#ff6ac0','Pinke'],['tuerkis','#3ae0d0','Türkise']];
const PSRC21={rot:'beeren',orange:'kuerbis21',gelb:'kaktusfrucht',gruen:'faser',blau:'eiskristall',lila:'leuchtpilz',weiss:'knochen',schwarz:'kohle',pink:'federn',tuerkis:'seide'};
for(let i=1;i<PAINT21.length;i++){ const [k,c,n]=PAINT21[i]; I('farbe21_'+k,{n:n+' Farbe',ic:'can',col:c,st:999,paint21:i,d:'Mit Pinsel (Blöcke) oder Walze (Wände) auftragen.'}); if(ITEMS[PSRC21[k]]) RECIPES.push({o:'farbe21_'+k,i:{wasser:1,[PSRC21[k]]:1},at:'werkbank',n:15}); }
I('pinsel21',{n:'Pinsel',type:'tool',st:1,ic:'spear',col:'#e8c070',tool:{hand:1},dmg:2,rate:0.3,reach:6,ptool21:'tile',d:'Bemalt Blöcke mit der ersten Farbe im Rucksack.'});
I('walze21',{n:'Farbwalze',type:'tool',st:1,ic:'club',col:'#7ab0ff',tool:{hand:1},dmg:2,rate:0.3,reach:6,ptool21:'wall',d:'Bemalt Hintergrundwände.'});
I('schaber21',{n:'Farbschaber',type:'tool',st:1,ic:'axe',col:'#c8c8d0',tool:{hand:1},dmg:2,rate:0.3,reach:6,ptool21:'scrape',d:'Kratzt Farbe von Blöcken und Wänden.'});
RECIPES.push({o:'pinsel21',i:{holz:3,faser:4},at:'werkbank'},{o:'walze21',i:{holz:4,stoff:2},at:'werkbank'},{o:'schaber21',i:{eisen:2,holz:2},at:'werkbank'});
function parr21(k){ const w=G.w, N=w.W*w.H; if(!w[k]||w[k].length!==N){ w[k]=new Uint8Array(N); const s=w.feat[k+'s']; if(s){ try{ w[k]=rleDec(s,N); }catch(e){} } } return w[k]; }
const _saveGame21=saveGame; saveGame=function(){ try{ for(const k of ['paint21','wpaint21']){ const a=G.w&&G.w[k]; if(a){ let any=false; for(let i=0;i<a.length;i++) if(a[i]){ any=true; break; } G.w.feat[k+'s']=any?rleEnc(a):null; } } }catch(e){} return _saveGame21.apply(this,arguments); };
const _loadGame21c=loadGame; loadGame=function(){ const r=_loadGame21c.apply(this,arguments); try{ if(G.w){ G.w.paint21=null; G.w.wpaint21=null; if(G.w.feat.paint21s||G.w.feat.wpaint21s){ parr21('paint21'); parr21('wpaint21'); G.w.feat.anyp21=1; } } }catch(e){} return r; };
const _newGame21c=newGame; newGame=function(){ const r=_newGame21c.apply(this,arguments); try{ if(G.w){ G.w.paint21=null; G.w.wpaint21=null; G.w.feat.paint21s=G.w.feat.wpaint21s=null; G.w.feat.anyp21=0; } }catch(e){} return r; };
const _chunkHash21=chunkHash20; chunkHash20=function(cx,cy){ let h=_chunkHash21(cx,cy); const w=G.w; if(!w.feat.anyp21||!w.paint21) return h; const S=CH20.S, W=w.W; const a=w.paint21, b=w.wpaint21;
  for(let y=cy*S;y<cy*S+S&&y<w.H;y++){ const r=y*W; for(let x=cx*S;x<cx*S+S&&x<W;x++){ h=(h*7+a[r+x]*3+b[r+x])|0; } } return h; };
const _paintChunk21=paintChunk20; paintChunk20=function(cx,cy,cv){ _paintChunk21(cx,cy,cv); const w=G.w; if(!w.feat.anyp21||!w.paint21) return; const S=CH20.S, W=w.W; const g=cv.getContext('2d'); const a=w.paint21, b=w.wpaint21; g.save(); g.globalCompositeOperation='source-atop';
  for(let y=cy*S;y<cy*S+S&&y<w.H;y++){ const r=y*W; for(let x=cx*S;x<cx*S+S&&x<W;x++){ const t=w.tiles[r+x], solid=t&&TILES[t]&&TILES[t].s; const pi=solid?a[r+x]:b[r+x]; if(!pi) continue; const P=PAINT21[pi]; if(!P) continue; g.globalAlpha=pi===8?0.6:0.5; g.fillStyle=P[1]; g.fillRect((x-cx*S)*T,(y-cy*S)*T,T,T); } }
  g.restore(); };
function paintTarget21(wx,wy){ const P=G.player; if(wx==null){ const tx=Math.floor((P.x+P.w/2)/T)+P.dir, ty=Math.floor((P.y+P.h-4)/T)-1; return [tx,ty]; } return [Math.floor(wx/T),Math.floor(wy/T)]; }
const _useHeld21b=useHeld; useHeld=function(dt,wx,wy,fresh){ const id=heldItem(); const d=ITEMS[id]; if(!d||!d.ptool21) return _useHeld21b.apply(this,arguments); const P=G.player;
  V21.pcd=(V21.pcd||0); if(G.clock<V21.pcd) return; V21.pcd=G.clock+0.07; const [tx,ty]=paintTarget21(wx,wy); if(tx<0||ty<0||tx>=G.w.W||ty>=G.w.H) return;
  const dx=tx-(P.x+P.w/2)/T, dy=ty-(P.y+P.h/2)/T; if(dx*dx+dy*dy>49){ return; } const i=ty*G.w.W+tx; const pa=parr21('paint21'), wa=parr21('wpaint21'); G.w.feat.anyp21=1;
  if(d.ptool21==='scrape'){ if(pa[i]||wa[i]){ pa[i]=0; wa[i]=0; partBurst(tx*T+8,ty*T+8,'#ddd',5,60); sfx('pick'); } return; }
  const slot=G.player.inv.find(s=>s&&ITEMS[s.id]&&ITEMS[s.id].paint21); if(!slot){ if(fresh) msg('Keine Farbe im Rucksack (Werkbank: Wasser + Farbstoff).','#ffb080'); return; } const pi=ITEMS[slot.id].paint21;
  if(d.ptool21==='tile'){ const t=tget(tx,ty); if(!t||!TILES[t].s||pa[i]===pi) return; pa[i]=pi; } else { if(!bget(tx,ty)||wa[i]===pi){ if(fresh&&!bget(tx,ty)) msg('Hier ist keine Wand.','#ffb080'); return; } wa[i]=pi; }
  removeItem(slot.id,1); partBurst(tx*T+8,ty*T+8,PAINT21[pi][1],6,70); if(Math.random()<0.5) sfx('place'); };
// Farbe verschwindet, wenn der Block abgebaut wird
const _tset21=tset; tset=function(x,y,t){ const r=_tset21.apply(this,arguments); try{ const w=G.w; if(w&&w.paint21&&!t){ w.paint21[y*w.W+x]=0; } }catch(e){} return r; };
const _update21b=update; update=function(dt){ _update21b(dt); try{ if(G.state==='play'&&!G.paused){ moonTick21(dt); } moonHud21(); }catch(e){ if(!V21.e2){ V21.e2=1; console.error(e); } } };
