// Lifetime 2.3 – Teil E (Petes Zusatz): NPC-Wohnen wie Terraria (Zimmer + persönlicher Gegenstand), 1-Tag-Anwerben,
// Verkaufen-Tab mit fairen Preisen und Rückkauf.
'use strict';
const V23E={tick:0,rooms:null};
// ---------- 1) Persönliche Gegenstände je NPC (1-Block-Möbel, Pixel-Art) ----------
// Pixelkarte 12×12 (unten ausgerichtet), Zeichen → Palette; Kontur kommt automatisch dazu
const NPCI23={
 kalle:{id:'werkzeugkiste23',n:'Kalles Werkzeugkiste',d:'Rot, verbeult, voller Schrauben, die nirgends passen. Kalle zieht nur ein, wo sie steht.',r:{eisen:3,bretter:2},
  pal:{r:'#c8382a',R:'#8a2018',h:'#e86a50',g:'#9aa0a8',G:'#5a6068'},px:['....gggg....','....g..g....','.hhhhhhhhhh.','.rrrrrrrrrr.','.rRRRRRRRRr.','.rrrrggrrrr.','.rrrrGGrrrr.','.rrrrrrrrrr.','.RRRRRRRRRR.']},
 gerda:{id:'munikiste23',n:'Gerdas Munitionskiste',d:'„Zielwasser hab ich genug.“ Olivgrün, schwer, riecht nach Waffenöl.',r:{eisen:2,bretter:3},
  pal:{o:'#5a6a32',O:'#3a4620',h:'#7a8a4a',y:'#e0c040',k:'#2a2a20'},px:['.hhhhhhhhhh.','.oooooooooo.','.oyyyyyyyyo.','.okkyyykkyo.','.oyyyyyyyyo.','.oooooooooo.','.ooookkoooo.','.oooooooooo.','.OOOOOOOOOO.']},
 brems:{id:'arztkoffer23',n:'Dr. Brems’ Arztkoffer',d:'Haben Sie sich gewaschen? Der Koffer schon.',r:{stoff:3,eisen:1},
  pal:{w:'#eeeae0',W:'#b8b2a8',r:'#d03030',k:'#3a3a3a'},px:['....kkkk....','....k..k....','.wwwwwwwwww.','.wwwwrrwwww.','.wwwwrrwwww.','.wwrrrrrrww.','.wwrrrrrrww.','.wwwwrrwwww.','.wwwwrrwwww.','.WWWWWWWWWW.']},
 mecki:{id:'boxsack23',n:'Meckis Boxsack',d:'Hat schon drei Apokalypsen überlebt. Mecki auch.',r:{leder:4,stoff:2},
  pal:{r:'#b0302a',R:'#701c18',h:'#d85a48',k:'#3a3a40',b:'#e8d8b0'},px:['.....kk.....','.....kk.....','....hrrr....','...hrrrrr...','...rrbbrr...','...rrrrrR...','...rrrrrR...','...rrbbrR...','...rrrrrR...','...RRRRRR...','....kkkk....','...kkkkkk...']},
 uschi:{id:'kioskkasse23',n:'Uschis Kiosk-Kasse',d:'Nimmt nur Kronkorken. Klingelt trotzdem.',r:{eisen:3,elektronik:1},
  pal:{g:'#8a9098',G:'#5a6068',h:'#b8c0c8',d:'#2a3a2a',l:'#6aff9a',k:'#3a3a40',y:'#e0b040'},px:['..dddddd....','..dlllld....','..dddddd....','.hhhhhhhhh..','.gkgkgkgkg..','.gggggggggg.','.ggggyyyggg.','.GGGGGGGGGG.']},
 willi:{id:'hundenapf23',n:'Willis Hundenapf',d:'Für den Hund, den er nicht hat. Steht trotzdem jeden Abend voll da.',r:{eisen:1},
  pal:{b:'#3a6ad0',B:'#244a90',h:'#6a9af0',f:'#8a5a2a',k:'#2a2a30'},px:['..ffffffff..','.hhhhhhhhhh.','.bbbbbbbbbb.','..bBkkkkBb..','..BBBBBBBB..']},
 funker:{id:'funkstation23',n:'Fritz’ Funkstation',d:'Himmelsnetz ist erwacht. Oder nur Rauschen.',r:{elektronik:2,kabel:2,eisen:1},
  pal:{g:'#5a6a4a',G:'#3a4630',h:'#7a8a6a',k:'#2a2a2a',r:'#ff4a3a',y:'#e0d070'},px:['.........k..','.........k..','.........k..','.hhhhhhhhkh.','.gggggggggg.','.gkkgyyygrg.','.gkkgggggg..','.gggggkgkgg.','.GGGGGGGGGG.']},
 rudi:{id:'sheriffstern23',n:'Rudis Sheriffstern',d:'Das Gesetz, auf einen Ständer geschraubt.',r:{eisen:3,kronkorken:5},
  pal:{y:'#f0c840',Y:'#b08a20',h:'#fff0a0',w:'#8a5a2a',W:'#5a3a1a'},px:['.....y......','....yyy.....','.yyyyhyyyy..','..yyyyyyy...','...yyYyy....','..yyY.Yyy...','..y.....y...','.....w......','.....w......','.....w......','...WWWWW....']},
 doris:{id:'geweih23',n:'Doris’ Geweih-Trophäe',d:'Von einem Hirsch, der „nur kurz gucken“ wollte.',r:{knochen:4,bretter:2},
  pal:{b:'#e8dcc0',B:'#b0a080',w:'#8a5a2a',W:'#5a3a1a'},px:['b..b..b..b..','bb.b..b.bb..','.bbb..bbb...','..bbbbbb....','....BB......','...wwww.....','..wwwwww....','..WWWWWW....']},
 kater:{id:'auflaufform23',n:'Lasses Lasagne-Auflaufform',d:'Montags leer. Immer.',r:{stein:4,fleisch:2},
  pal:{o:'#e86a2a',r:'#c83a20',y:'#f0d070',c:'#d8d0c0',C:'#9a9080'},px:['.yryryryry..','cyyryyrryyc.','cooooooooocc','cCCCCCCCCCc.','.CCCCCCCCC..']},
 krawatte:{id:'zapfhahn23',n:'Kurts Zapfhahn',d:'Pub-Bedarf. Kricketschläger nicht enthalten.',r:{eisen:3,bretter:2},
  pal:{m:'#b8bcc4',M:'#787c84',k:'#2a2a2a',r:'#c03a2a',w:'#8a5a2a',W:'#5a3a1a',y:'#e0b040'},px:['....rr......','....rr......','....kk......','...mmmm.....','...mmmmmm...','...mm..mm...','...mm..yy...','...mm.......','.wwwwwwwwww.','.WWWWWWWWWW.']},
 frosch:{id:'seerosentopf23',n:'Quaks Seerosen-Topf',d:'Ein Stück Teich für unterwegs. Quak.',r:{stein:3,faser:2},
  pal:{g:'#4aa83a',G:'#2a6a22',p:'#f0a0c0',b:'#4a7ac8',t:'#a0522d',T:'#6a3418'},px:['....pp......','...pppp.....','.ggg.ggg....','ggggggggg...','.bbbbbbbbb..','.tttttttttt.','..tttttttt..','..TTTTTTTT..']},
 kuhfrau:{id:'melkschemel23',n:'Bertas Melkschemel',d:'Drei Beine, ein Eimer, null Ausreden. Berta melkt nur hier.',r:{bretter:3,eisen:1},
  pal:{w:'#b07a42',W:'#7a4e26',h:'#d09a5a',m:'#c8ccd4',M:'#8a8e96',l:'#f4f4ee'},px:['.......mmm..','.......mlm..','.......mmm..','.hhhhh.MMM..','.wwwww......','.w.w.w......','.w.w.w......','.W.W.W......']},
};
const TID23={}; (function(){ let t=243; for(const k in NPCI23){ const o=NPCI23[k]; TID23[k]=t; o.tile=t;
  defT(t,{n:o.n,s:false,h:0.6,tool:'hand',drop:[o.id,1],c:o.pal[Object.keys(o.pal)[0]],npc23:k}); NEEDS_FLOOR.add(t);
  I(o.id,{n:o.n,type:'block',tile:t,st:5,ic:'scrap',col:TILES[t].c,d:o.d+' (Zimmer-Gegenstand für '+((NPCS[k]&&NPCS[k].n)||k)+')'});
  RECIPES.push({o:o.id,i:Object.assign({},o.r),at:'werkbank'}); t++; } })();
function npcSpr23(k){ const o=NPCI23[k]; if(o.cv) return o.cv; const c=mkCanvas(16,16), g=c.getContext('2d'); const rows=o.px; const oy=16-rows.length-1;
  for(let j=0;j<rows.length;j++) for(let i=0;i<12;i++){ const ch=rows[j][i]; if(!ch||ch==='.') continue; g.fillStyle=o.pal[ch]||'#f0f'; g.fillRect(i+2,oy+j,1,1); }
  const id=g.getImageData(0,0,16,16), D=id.data; const A=new Uint8Array(256); for(let i=0;i<256;i++) A[i]=D[i*4+3]?1:0; for(let y=0;y<16;y++)for(let x=0;x<16;x++){ const k2=y*16+x; if(A[k2]) continue; if((x>0&&A[k2-1])||(x<15&&A[k2+1])||(y>0&&A[k2-16])||(y<15&&A[k2+16])){ D[k2*4]=26; D[k2*4+1]=18; D[k2*4+2]=14; D[k2*4+3]=255; } }
  g.putImageData(id,0,0); o.cv=c; return c; }
(function paint23e(){ if(!GFX.tiles||!GFX.icons||!GFX.icons.hand){ setTimeout(paint23e,300); return; } for(const k in NPCI23){ const o=NPCI23[k]; const c=npcSpr23(k); GFX.tiles[o.tile]=[c,c,c,c]; const ic=mkCanvas(16,16); ic.getContext('2d').drawImage(c,0,0); GFX.icons[o.id]=ic; GFX.iconURL[o.id]=ic.toDataURL(); } try{ clearChunks20(); }catch(e){} })();
// ---------- 2) Zimmer prüfen (ohne Meldung) ----------
function room23(sx,sy){ const W=G.w.W; const r={ok:false,miss:[],items:[],n:0,key:null,floor:null};
  if(TILES[tget(sx,sy)]&&TILES[tget(sx,sy)].s){ r.miss.push('keine freie Stelle'); return r; }
  const seen=new Set(), st=[[sx,sy]]; let open=false, door=false, light=false, table=false, chair=false, walls=0, mk=1e18;
  while(st.length){ const [x,y]=st.pop(); const k=y*W+x; if(seen.has(k)) continue; seen.add(k); const t=tget(x,y); const d=TILES[t];
    if(t===19||t===20||t===150||t===151){ door=true; continue; } if(d&&d.s&&!d.plat) continue; if(d&&d.plat){ door=true; continue; }
    r.n++; if(r.n>750){ open=true; break; } if(k<mk){ mk=k; } if(bget(x,y)>0) walls++;
    if(d&&d.npc23) r.items.push(d.npc23); const fi=furnName10(x,y); if(fi.d&&fi.d.light>0) light=true;
    if(/Tisch|Werkbank|Schreibtisch|Theke|Amboss|Schmiede|Chemiestation/.test(fi.n)) table=true; if(/Stuhl|Sofa|Bank|Hocker|Thron|Sessel|Bett|Melkschemel/.test(fi.n)||(fi.f&&fi.f.seat)) chair=true;
    if(TILES[tget(x,y+1)]&&TILES[tget(x,y+1)].s&&(!r.floor||y>r.floor.y)) r.floor={x,y};
    st.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]); }
  if(open) r.miss.push('der Raum ist nicht geschlossen'); else { if(r.n<60) r.miss.push(`zu klein (${r.n} von mind. 60 Feldern)`); if(walls<r.n*0.85) r.miss.push('Hintergrundwände fehlen'); }
  if(!door) r.miss.push('eine Tür'); if(!light) r.miss.push('eine Lichtquelle'); if(!table) r.miss.push('ein Tisch'); if(!chair) r.miss.push('ein Stuhl');
  r.ok=!r.miss.length; r.key=mk; return r; }
function rooms23(){ const f=G.w.feat; f.rooms23=f.rooms23||[]; return f.rooms23; }
function npcEnt23(k){ return G.ents.find(e=>!e.dead&&e.kind==='npc'&&e.t===k); }
function moveIn23(R,k){ const n=npcEnt23(k); if(!n) return false; for(const o of rooms23()) if(o!==R&&o.npc===k) o.npc=null; R.npc=k; n.home={x:R.fx,y:R.fy}; n.room23=R.key;
  if(!(n.recruited&&n.mode==='follow')){ n.mode='home'; if(Math.abs(n.x/T-R.fx)>30||Math.abs(n.y/T-R.fy)>30){ n.x=R.fx*T+1; n.y=(R.fy+1)*T-n.h; n.vx=n.vy=0; } } return true; }
// Zimmer registrieren/aktualisieren (bei Platzieren eines NPC-Gegenstands, beim Wohnungs-Check, regelmäßig)
function scanRoom23(x,y,quiet){ const r=room23(x,y); const L=rooms23(); let R=L.find(o=>o.key===r.key); if(!r.key) return r;
  if(!R){ R={key:r.key,x,y,fx:(r.floor||{x}).x,fy:(r.floor||{y}).y,npc:null}; L.push(R); } R.x=x; R.y=y; if(r.floor){ R.fx=r.floor.x; R.fy=r.floor.y; } R.ok=r.ok; R.items=r.items; R.miss=r.miss;
  if(r.ok){ for(const k of r.items){ if(R.npc&&R.npc!==k&&r.items.includes(R.npc)) break; if(R.npc===k) break; const n=npcEnt23(k); if(!n) continue; const other=L.find(o=>o!==R&&o.npc===k&&o.ok); if(other) continue; moveIn23(R,k); if(!quiet){ msg(`${NPCS[k].n} zieht hier ein!`,'#a5d6a7'); sfx('craft'); } break; } }
  if(R.npc&&(!r.ok||!r.items.includes(R.npc))){ const k=R.npc; R.npc=null; const n=npcEnt23(k); if(n){ n.room23=null; } if(!quiet) msg(`${NPCS[k].n} hat kein gültiges Zimmer mehr.`,'#ffab91'); }
  return r; }
const _tset23e=tset; tset=function(x,y,t){ const old=G.w?tget(x,y):0; const r=_tset23e.apply(this,arguments); try{ if(G.state==='play'&&G.w&&((TILES[t]&&TILES[t].npc23)||(TILES[old]&&TILES[old].npc23))){ setTimeout(()=>{ try{ scanRoom23(x,y,false); }catch(e){} },0); } }catch(e){} return r; };
// Wohnungs-Check: zeigt jetzt auch Bewohner und fehlenden Gegenstand
houseCheck10=function(sx,sy){ const r=scanRoom23(sx,sy,true); const R=rooms23().find(o=>o.key===r.key);
  if(!r.ok){ msg('Keine gültige Wohnung – es fehlt: '+r.miss.join(', ')+'.','#ffab91'); sfx('error'); return; }
  if(R&&R.npc){ msg(`Gültige Wohnung – hier wohnt ${NPCS[R.npc].n}.`,'#a5d6a7'); sfx('craft'); return; }
  msg('Gültige Wohnung! Stell den Lieblings-Gegenstand eines Bewohners hinein (z. B. Bertas Melkschemel), dann zieht er ein.','#a5d6a7'); sfx('craft'); };
const _upd23e=update; update=function(dt){ _upd23e(dt); if(G.state!=='play'||!G.w) return; V23E.tick-=dt; if(V23E.tick>0) return; V23E.tick=4;
  try{ for(const R of rooms23().slice()) scanRoom23(R.x,R.y,false); }catch(e){}
  // 1-Tag-Anwerbung: am nächsten Morgen wieder gehen
  try{ const h=hour(); const HF=G.flags.hire23||{}; for(const n of G.ents){ if(n.kind!=='npc'||n.dead) continue; if(!n.hire23&&HF[n.t]) n.hire23=HF[n.t]; if(!n.hire23) continue; if(G.day>n.hire23&&h>=6&&h<12){ n.hire23=0; delete HF[n.t]; n.recruited=false; n.mode='home'; msg(`${NPCS[n.t].n}: „Schicht vorbei. War mir ein Vergnügen.“ – geht nach Hause.`,'#ffe082'); } } }catch(e){} };
// Banner über bewohnten Zimmern (wie Terraria)
const _furnDraw23=furnDraw; furnDraw=function(ox,oy){ _furnDraw23.apply(this,arguments); try{ if(!G.w||!G.w.feat.rooms23) return; ctx.save(); ctx.font='bold 7px sans-serif'; ctx.textAlign='center';
  for(const R of G.w.feat.rooms23){ if(!R.ok) continue; let ty=R.fy; while(ty>R.fy-12&&!(TILES[tget(R.fx,ty-1)]&&TILES[tget(R.fx,ty-1)].s)) ty--; const x=R.fx*T+8+ox, y=ty*T+oy; if(x<-20||x>G.VW+20||y<-30||y>G.VH+30) continue;
    const col=R.npc?((NPCS[R.npc]&&(NPCS[R.npc].shirt||NPCS[R.npc].col))||'#c84a30'):'#6a6a6a'; ctx.fillStyle='#1a120c'; ctx.fillRect(x-6,y,12,13); ctx.fillStyle=col; ctx.fillRect(x-5,y+1,10,9); ctx.beginPath(); ctx.moveTo(x-5,y+10); ctx.lineTo(x,y+7); ctx.lineTo(x+5,y+10); ctx.lineTo(x+5,y+12); ctx.lineTo(x-5,y+12); ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.25)'; ctx.fillRect(x-5,y+1,10,1); ctx.fillStyle='#fff'; ctx.fillText(R.npc?NPCS[R.npc].n[0]:'?',x,y+8); }
  ctx.restore(); }catch(e){} };
// ---------- Tab „Wohnungen“: wer wohnt wo, Zimmer zuweisen ----------
const _renderPanel23e=UI.renderPanel; UI.renderPanel=function(){ const r=_renderPanel23e.apply(UI,arguments); try{ const pt=$('ptabs'); if(!UI.cont&&!UI.npc&&pt.querySelector('[data-t="map"]')&&!pt.querySelector('[data-t="home23"]')){ const d=document.createElement('div'); d.dataset.t='home23'; d.textContent='Wohnen'; if(UI.tab==='home23') d.className='on'; pt.insertBefore(d,pt.querySelector('[data-t="story"]')); } if(UI.tab==='home23'&&!UI.cont&&!UI.npc) UI.renderHomes23(); }catch(e){ console.warn(e); } return r; };
UI.renderHomes23=function(){ const L=rooms23(); let h='<div class="homes23"><h3>Wohnungen</h3><div class="info">Ein Zimmer ist gültig mit Hintergrundwand, Tür, Licht, Tisch und Stuhl (60–750 Felder). Jeder Bewohner zieht nur ein, wenn sein <b>Lieblings-Gegenstand</b> im Zimmer steht (an der Werkbank herstellen).</div><div class="hl23">';
  for(const k in NPCI23){ const d=NPCS[k]; if(!d) continue; const n=npcEnt23(k); const R=L.find(o=>o.npc===k&&o.ok); const it=NPCI23[k];
    const st=R?`<span class="ok23">wohnt bei (${R.fx}, ${R.fy})</span>`:n?`<span class="no23">sucht ein Zimmer</span>`:`<span class="gone23">noch nicht getroffen</span>`;
    const cands=L.filter(o=>o.ok&&o.items&&o.items.includes(k)&&o.npc!==k);
    h+=`<div class="hr23"><span class="hic23">${icon(it.id)}</span><div class="hn23"><b>${d.n}</b><small>${st} · braucht: ${it.n}${countItem(it.id)?` (hast ${countItem(it.id)})`:''}</small></div>${cands.length&&n?`<button data-home23="${k}|${cands[0].key}">Zimmer zuweisen</button>`:''}</div>`; }
  h+='</div>'; const free=L.filter(o=>o.ok&&!o.npc).length; h+=`<div class="info">${L.filter(o=>o.ok).length} gültige Zimmer, davon ${free} frei.</div></div>`; $('pbody').innerHTML=h; };
document.addEventListener('click',ev=>{ const t=ev.target.closest&&ev.target.closest('[data-home23]'); if(!t) return; const [k,key]=t.dataset.home23.split('|'); const R=rooms23().find(o=>String(o.key)===key); if(R&&R.ok&&R.items.includes(k)){ moveIn23(R,k); msg(`${NPCS[k].n} zieht ins Zimmer ein.`,'#a5d6a7'); sfx('craft'); } UI.renderPanel(); });
// ---------- 3) 1-Tag-Anwerbung (gegen Kronkorken) ----------
const HIRE23={gerda:35,mecki:30,funker:35,rudi:40};
const _renderNPC23=UI.renderNPC; UI.renderNPC=function(){ _renderNPC23.apply(UI,arguments); try{ const n=UI.npc; if(!n) return; const d=NPCS[n.t]; const ch=document.querySelector('#pbody .choices'); if(!ch) return;
    if(HIRE23[n.t]&&!n.recruited){ const b=document.createElement('button'); b.dataset.n='hire23'; b.textContent=`Für 1 Tag anheuern (${SKILLFX.price(HIRE23[n.t])} Kronkorken)`; ch.appendChild(b); }
    if(n.hire23){ const s=document.createElement('div'); s.className='info'; s.textContent='Angeheuert bis morgen früh.'; ch.appendChild(s); }
    if(UI.npcTrade&&(d.trader||d.buy)) shop23(n,d); }catch(e){ console.warn(e); } };
const _npcAct23=UI.npcAct; UI.npcAct=function(a){ const n=UI.npc; if(a==='hire23'&&n){ const pr=SKILLFX.price(HIRE23[n.t]||30); if(countItem('kronkorken')<pr){ UI.say=`${pr} Kronkorken für einen Tag. Keinen weniger.`; dlgSet(UI.say); UI.renderNPC(); sfx('error'); return; }
    removeItem('kronkorken',pr); n.recruited=true; n.mode='follow'; n.hire23=G.day; (G.flags.hire23=G.flags.hire23||{})[n.t]=G.day; UI.say='Abgemacht – bis morgen früh gehöre ich dir. Danach geh ich heim.'; dlgSet(UI.say); msg(`${NPCS[n.t].n} ist für einen Tag angeheuert.`,'#a5d6a7'); sfx('pick'); UI.renderNPC(); return; }
  return _npcAct23.apply(this,arguments); };
// ---------- 4) Laden: Kaufen | Verkaufen | Rückkauf ----------
function value23(id){ const d=ITEMS[id]; if(!d) return 0; let best=0; for(const k in NPCS){ for(const [tid,n,pr] of (NPCS[k].trade||[])) if(tid===id){ const u=pr/n; if(!best||u<best) best=u; } } if(best) return best;
  const s=(typeof SELL!=='undefined'?SELL:[]).find(o=>o[0]===id); if(s) return s[1]*3.3;
  let v=d.st>=99?0.6:3; if(d.dmg) v+=d.dmg*1.2; if(d.ranged) v+=12; if(d.tool) v+=6+(d.pw||0)*2; if(d.def) v+=d.def*5; if(d.food) v+=((d.food.hu||0)+(d.food.th||0)+(d.food.hp||0))*0.12; if(d.tile&&d.st>=99) v=0.4; if(/21$|22$/.test(id)) v*=2.5; if(d.rare||d.boss) v*=3; return Math.max(0.3,v); }
function sell23(id){ return Math.max(1,Math.round(value23(id)*0.3)); }
function shop23(n,d){ const pb=$('pbody'); const kids=[...pb.children]; let cut=false; for(const el of kids){ if(el.tagName==='H3'&&/Angebot/.test(el.textContent)) cut=true; if(cut) el.remove(); }
  const nb=pb.querySelector('.npcbox'); if(nb){ nb.classList.add('mini23'); const sy=nb.querySelector('.say'); if(sy){ sy.style.minHeight='0'; sy.style.padding='4px 10px'; } const st=nb.querySelector('#saytxt'); if(st){ st.style.minHeight='0'; st.style.maxHeight='2.8em'; st.style.overflow='hidden'; } }
  const tab=UI.shop23||'buy', all=!!UI.sellAll23, kk=countItem('kronkorken'); let h=`<div class="shop23"><div class="stabs23"><button data-shop23="buy" class="${tab==='buy'?'on':''}">Kaufen</button><button data-shop23="sell" class="${tab==='sell'?'on':''}">Verkaufen</button><button data-shop23="back" class="${tab==='back'?'on':''}">Rückkauf</button>${tab==='sell'?`<button data-shop23="all" class="tg23 ${all?'on':''}">${all?'Ganzer Stapel':'Einzeln'}</button>`:''}<span class="kk23">${icon('kronkorken',20)} ${kk}</span></div><div class="sgrid23">`;
  const cell=(id,cnt,price,attr,dis,tip)=>`<div class="sc23 ${dis?'dis':''}" ${dis?'':attr} title="${tip}">${icon(id,32)}${cnt>1?`<span class="n">${cnt}</span>`:''}<span class="p23">${price}</span></div>`;
  if(tab==='buy'){ for(let i=0;i<d.trade.length;i++){ const [id,n2,pr0]=d.trade[i]; const pr=SKILLFX.price(pr0); h+=cell(id,n2,pr,`data-buy="${i}"`,kk<pr,`${n2}× ${ITEMS[id].n} – ${pr} Kronkorken`); } }
  else if(tab==='sell'){ const seen=new Set(); for(const s of G.player.inv){ if(!s||seen.has(s.id)||s.id==='kronkorken'||!ITEMS[s.id]) continue; seen.add(s.id); const c=countItem(s.id), pr=sell23(s.id); h+=cell(s.id,c,all?pr*c:pr,`data-sell23="${s.id}|${all?c:1}"`,false,`${ITEMS[s.id].n} – ${pr} Kronkorken pro Stück`); }
    if(!seen.size) h+='<div class="info">Nichts zu verkaufen.</div>'; }
  else { const b=G.flags.back23; if(b&&ITEMS[b.id]) h+=cell(b.id,b.n,b.pr,'data-back23="1"',kk<b.pr,`${b.n}× ${ITEMS[b.id].n} zurückkaufen`); else h+='<div class="info">Zuletzt nichts verkauft.</div>'; }
  h+=`</div><div class="sinfo23" id="sinfo23">${tab==='sell'?'Tippe einen Gegenstand an, um ihn zu verkaufen. Händler zahlen etwa ein Drittel des Werts.':tab==='back'?'Das zuletzt Verkaufte kannst du zum selben Preis zurückkaufen.':'Tippe einen Gegenstand an, um ihn zu kaufen.'}</div></div>`; pb.insertAdjacentHTML('beforeend',h); }
document.addEventListener('click',ev=>{ const t=ev.target.closest&&ev.target.closest('[data-shop23],[data-sell23],[data-back23]'); if(!t||!UI.npc) return; ev.stopPropagation();
  if(t.dataset.shop23){ if(t.dataset.shop23==='all') UI.sellAll23=!UI.sellAll23; else UI.shop23=t.dataset.shop23; sfx('click'); }
  else if(t.dataset.sell23){ const [id,c]=t.dataset.sell23.split('|'); const n=Math.min(+c,countItem(id)); if(n>0){ const pr=sell23(id)*n; removeItem(id,n); addItem('kronkorken',pr); G.flags.back23={id,n,pr}; sfx('pick'); msg(`${n}× ${ITEMS[id].n} verkauft (+${pr} Kronkorken).`,'#ffe082'); } }
  else if(t.dataset.back23){ const b=G.flags.back23; if(b&&countItem('kronkorken')>=b.pr){ removeItem('kronkorken',b.pr); addItem(b.id,b.n); G.flags.back23=null; sfx('pick'); msg(`${b.n}× ${ITEMS[b.id].n} zurückgekauft.`,'#ffe082'); } }
  UI.renderNPC(); },true);
// Händler bieten ihren Zimmer-Gegenstand gleich mit an
try{ for(const k in NPCI23){ const d=NPCS[k]; if(d&&d.trade&&(d.trader||d.buy)) d.trade.push([NPCI23[k].id,1,20]); } NPCS.uschi.trade.push(['melkschemel23',1,25],['werkzeugkiste23',1,25]); }catch(e){}
// Stil
(function(){ const s=document.createElement('style'); s.textContent=`.shop23 .stabs23{display:flex;gap:6px;align-items:center;margin:8px 0 6px}.shop23 .stabs23 button{opacity:.65}.shop23 .stabs23 button.on{opacity:1;outline:2px solid #ffd27a}.kk23{margin-left:auto;display:flex;align-items:center;gap:4px;color:#ffe9a8;font-weight:bold}.kk23 img{width:20px;height:20px}
.npcbox.mini23 .portrait{display:none}.npcbox.mini23 .say{min-height:0;padding:4px 10px}.npcbox.mini23 #saytxt{max-height:2.6em;overflow:hidden;font-size:.9em}.npcbox.mini23 .next{display:none}
.sgrid23{display:grid;grid-template-columns:repeat(auto-fill,48px);gap:4px;margin-top:4px}.sc23{position:relative;width:48px;height:48px;background:linear-gradient(#3a4f8a,#2c3c70);border:2px solid #1a2246;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);border-radius:4px;display:flex;align-items:flex-start;justify-content:center;padding-top:2px;cursor:pointer}.sc23 img{image-rendering:pixelated}.sc23 .n{position:absolute;left:3px;top:1px;font-size:10px;font-weight:bold;color:#fff;text-shadow:1px 1px 0 #000}.sc23 .p23{position:absolute;bottom:1px;right:3px;font-size:10px;font-weight:bold;color:#ffe08a;text-shadow:1px 1px 0 #000}.sc23.dis{opacity:.45}.sc23:active{transform:scale(.94)}.sinfo23{font-size:11px;opacity:.75;margin-top:4px}.tg23{font-size:.85em}.hl23{display:grid;grid-template-columns:1fr 1fr;gap:4px}#ptabs div{padding-left:8px!important;padding-right:8px!important}.npcbox.mini23,.npcbox.mini23 .say{min-height:0!important;height:auto!important}.hr23{display:flex;align-items:center;gap:8px;background:rgba(0,0,0,.22);border:1px solid rgba(255,220,160,.18);border-radius:4px;padding:4px 8px}.hn23{flex:1;display:flex;flex-direction:column}.hn23 small{opacity:.85;font-size:11px}.hn23 b{font-size:13px}.hr23 button{font-size:11px;padding:3px 6px}.hic23 img{width:28px;height:28px;image-rendering:pixelated}.ok23{color:#9be29b}.no23{color:#ffc27a}.gone23{color:#9aa}`; document.head.appendChild(s); })();
// Anleitung: Neu in 2.3 + Quellen
const _renderHelp23=UI.renderHelp; UI.renderHelp=function(){ _renderHelp23.apply(UI,arguments); try{ const b=$('pbody'); const d=document.createElement('div'); d.className='info';
  d.innerHTML=`<b>Neu in 2.3 (Qualitätsrunde):</b> Neues Licht – die Erde wird nach unten gleichmäßig dunkler, keine schwarzen Flecken mehr. Ruhiger Hintergrund, neue Spielfigur mit flüssigen Animationen, laufende NPCs und Gegner, einheitliche Icons, weiche Block-Übergänge.<br>
  <b>Wohnen:</b> Baue ein Zimmer (Hintergrundwand, Tür, Licht, Tisch, Stuhl) und stell den Lieblings-Gegenstand eines Bewohners hinein (z. B. <b>Bertas Melkschemel</b>, <b>Kalles Werkzeugkiste</b>) – dann zieht er ein. Der Wohnungs-Check zeigt, was fehlt; im Tab <b>Wohnen</b> siehst du, wer wo wohnt, und kannst Zimmer zuweisen. Ein Banner an der Decke zeigt den Bewohner.<br>
  <b>Anheuern:</b> Gerda, Mecki, Funker Fritz und Sheriff Rudi helfen dir für Kronkorken einen Tag lang – am nächsten Morgen gehen sie heim.<br>
  <b>Händler:</b> Im Laden gibt es jetzt <b>Kaufen</b>, <b>Verkaufen</b> (alles aus dem Rucksack, faire Preise) und <b>Rückkauf</b> des zuletzt Verkauften.`;
  const cr=b.querySelector('h3'); if(cr&&/Credits/.test(cr.textContent)) b.insertBefore(d,cr); else b.appendChild(d);
  const cc=b.querySelector('.credits'); if(cc&&!cc.querySelector('.cr23')){ const s=document.createElement('span'); s.className='cr23'; s.innerHTML='<br>Bewegungs-Vorlage der Spielfigur: „Platformer Animations“ von Clint Bellanger (CC-BY 3.0, OpenGameArt.org). Licht-Technik (Flutfüllung pro Block) nach den Open-Source-Projekten TerraLegion (MIT, © 2016 Jon R) und merraria (MIT) – eigene Umsetzung.'; cc.appendChild(s); } }catch(e){} };
