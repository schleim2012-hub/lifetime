// Lifetime 1.1 – Teil A: alte Gegner im Pete-Stil, Lager (Kiste 30 Plätze, Kommode, Fass), Absturz-Kisten umgebaut, Info beim Antippen,
// Kampfmusik blendet schnell aus, Rucksäcke (größeres Inventar), Herstellen mit Kategorien + Suche
'use strict';
const V11={};
// ---------- Sprites: alte Gegner neu (Petes Stil) + Struktur-Gegner ----------
(function(){ for(const k in ART11){ A9[k]={}; for(const an in ART11[k]){ A9[k][an]=ART11[k][an].map(u=>{ A9tot++; const im=new Image(); const o={cv:null}; im.onload=()=>{ const c=mkCanvas(im.width,im.height); c.getContext('2d').drawImage(im,0,0); o.cv=c; A9n++; }; im.src=u; return o; }); } } })();
for(const n in ART11) A9MAP[n]={art:n,idle:'idle',walk:'walk',atk:'attack',hit:'hit',die:'death'};
Object.assign(MOBS,{
 proband:{n:'Proband Nr. 7',hp:95,spd:46,dmg:13,w:14,h:40,xp:32,zombie:true,lab11:true,drop:[['verband',1],['kronkorken',4]]},
 hausmeister:{n:'Der Hausmeister',hp:520,spd:30,dmg:26,w:16,h:42,xp:220,zombie:true,mini11:true,drop:[['rohrzange11',1],['kronkorken',40],['heft_bau111',1]]},
});
// ---------- Lager: Kiste kleiner (2×1), 30 Plätze; Kommode 40; Fass 20 ----------
FART9.kiste=function(){ const [c,g]=cv9(32,16); const band='#8a8a94', bl='#c4c4cc';
  R9(g,W9.m,2,6,28,10); for(let y=8;y<15;y+=3) R9(g,W9.l,2,y,28,1); R9(g,W9.d,2,15,28,1);
  R9(g,W9.l,2,1,28,5); R9(g,W9.h,3,0,26,2); R9(g,W9.d,2,5,28,1);
  R9(g,band,5,0,2,16); R9(g,band,25,0,2,16); R9(g,bl,5,0,1,16); R9(g,bl,25,0,1,16);
  R9(g,'#c8a040',14,4,4,5); R9(g,'#f0d070',14,4,4,1); R9(g,'#3a2a10',15,6,2,2); return outline9(c,'#1a0e06'); };
FURN9[26]={w:2,h:1,art:()=>FART9.kiste()}; delete FURNIMG9[26];
TILES[69].chest=true; TILES[69].n='Fass';
const CAP11={26:30,92:40,69:20};
function contXY11(key){ const p=String(key).split(',').map(Number); return p.length===2&&isFinite(p[0])?p:null; }
function contCap11(key){ const arr=G.containers[key]||[]; const p=contXY11(key); const t=p?tget(p[0],p[1]):0; return Math.max(CAP11[t]||30,arr.length); }
function putIn11(key,id,n){ const arr=G.containers[key]||(G.containers[key]=[]); const st=ITEMS[id].st||1; const cap=contCap11(key);
  for(const s of arr){ if(n<=0) break; if(s&&s.id===id&&s.n<st){ const k=Math.min(n,st-s.n); s.n+=k; n-=k; } }
  while(n>0&&arr.length<cap){ const k=Math.min(n,st); arr.push({id,n:k}); n-=k; } return n; }
// alte Möbelteile ohne Hauptteil (Kiste war 2×2) entfernen
function orphanFix11(){ const w=G.w; let n=0; for(let i=0;i<w.tiles.length;i++){ if(w.tiles[i]!==88) continue; const x=i%w.W, y=(i/w.W)|0; if(!findMain9(x,y)){ w.tiles[i]=0; n++; } } return n; }
// Absturz-Kisten (alte Lootkisten am Wrack) -> echte Kisten mit Lagerfunktion, Inhalt bleibt
function crashCrates11(){ const wr=G.w.feat.wreck; if(!wr||G.w.feat.crash11) return 0; let n=0; const oo=UI.openContainer; UI.openContainer=function(){};
  try{ for(let x=wr.x-14;x<=wr.x+14;x++) for(let y=wr.y-5;y<=wr.y+5;y++){ if(tget(x,y)!==29) continue; const key=x+','+y; if(!G.containers[key]) openContainer(x,y);
      const arr=G.containers[key]||[]; let mx=x; if(tget(x+1,y)!==0&&tget(x-1,y)===0){ mx=x-1; delete G.containers[key]; G.containers[mx+','+y]=arr; }
      G.w.tiles[y*G.w.W+mx]=26; if(mx===x){ if(tget(x+1,y)===0) G.w.tiles[y*G.w.W+x+1]=88; } else G.w.tiles[y*G.w.W+x]=88; n++; } }
  finally{ UI.openContainer=oo; } G.w.feat.crash11=1; return n; }
function store11(){ try{ orphanFix11(); crashCrates11(); }catch(e){ console.warn(e); } }
const _newGame11=newGame; newGame=function(){ const r=_newGame11.apply(this,arguments); store11(); return r; };
const _loadGame11=loadGame; loadGame=function(){ const r=_loadGame11.apply(this,arguments); if(r&&G.w) store11(); return r; };
// ---------- Info-Texte & Wert ----------
const TYPEDESC11={mat:'Rohstoff zum Herstellen.',block:'Zum Bauen und Aufstellen.',wall:'Hintergrundwand fürs Haus.',tool:'Werkzeug.',weapon:'Waffe.',ammo:'Munition.',throw:'Zum Werfen.',armor:'Kleidung/Rüstung.',food:'Essbar.',book:'Zum Lesen.',summon:'Ruft etwas herbei …'};
const _itemDesc11=itemDesc; itemDesc=function(d){ let s=_itemDesc11(d); if(!d) return s; if(!d.d&&!/\S/.test(s.replace(/<br>/g,''))) s=(TYPEDESC11[d.type]||'')+s;
  const sl=typeof SELL!=='undefined'&&SELL.find(x=>x[0]===d.id); const st=d.st>1?`Stapel bis ${d.st}`:'nicht stapelbar'; s+=`<br><small style="opacity:.75">${sl?`Wert: ${sl[1]} Kronkorken · `:''}${st}</small>`; return s; };
// ---------- Kisten-Fenster: Antippen = Info, nochmal = rüberlegen ----------
(function(){ const css=document.createElement('style'); css.textContent=`.cont11{display:flex;gap:10px;align-items:flex-start;flex-wrap:nowrap}.cont11 .grid{width:auto!important;display:grid!important;grid-template-columns:repeat(10,30px);gap:2px}.cont11 .slot{width:30px!important;height:30px!important}
.cont11 h3 small{opacity:.7;font-weight:normal}.ci11{min-height:44px;margin:0 0 6px;padding:5px 8px;background:rgba(0,0,0,.35);border:1px solid #5a4030;border-radius:4px;font-size:12px;line-height:1.35}.ci11 b{color:#ffe082}.ci11 .btnrow{margin-top:4px}.inv11 .info{margin:3px 0 0;padding:3px 6px;min-height:0;font-size:12px;line-height:1.3}.inv11 .btnrow button{padding:3px 10px;font-size:12px}
.cr11tabs{display:flex;flex-wrap:wrap;gap:3px;margin:0 0 5px}.cr11tabs button{padding:3px 7px;font-size:11px;opacity:.75}.cr11tabs button.on{opacity:1;outline:2px solid #ffd54f}.cr11top{display:flex;gap:6px;align-items:center;margin-bottom:5px}.cr11top input{flex:1;min-width:120px;padding:4px 6px;font-size:13px;background:#1c1410;color:#f0e0c0;border:1px solid #6a4a30;border-radius:4px}.cr11top label{font-size:11px;white-space:nowrap}`; document.head.appendChild(css); })();
UI.renderCont=function(){ const key=UI.cont; const arr=G.containers[key]||(G.containers[key]=[]); const cap=contCap11(key); const P=G.player; const sel=UI.cpick;
  let info='<div class="ci11">Tippe ein Teil an: Name & Beschreibung erscheinen hier. Nochmal tippen (oder „Rüberlegen“) verschiebt es.</div>';
  if(sel){ const s=(sel.src==='p'?P.inv:arr)[sel.i]; if(s){ const d=ITEMS[s.id]; info=`<div class="ci11">${icon(s.id,18)} <b>${d.n}</b> ×${s.n}<br>${itemDesc(d)}<div class="btnrow"><button data-act="mv11" class="good">${sel.src==='p'?'In die Kiste':'In den Rucksack'}</button>${s.n>1?`<button data-act="mv1_11">Nur 1</button>`:''}</div></div>`; } else UI.cpick=null; }
  let h=info+`<div class="cont11"><div><h3>${UI.contName} <small>${arr.length}/${cap} Plätze</small></h3><div class="grid">`; for(let i=0;i<cap;i++) h+=UI.slotHTML(arr[i],i,'c');
  h+=`</div><div class="btnrow"><button data-act="takeall">Alles nehmen</button><button data-act="putall11">Alles einlagern</button><button data-act="sort11">Sortieren</button></div></div><div><h3>Rucksack <small>${P.inv.filter(Boolean).length}/${P.inv.length}</small></h3><div class="grid">`;
  P.inv.forEach((s,i)=>h+=UI.slotHTML(s,i,'p')); h+='</div></div></div>'; $('pbody').innerHTML=h;
  if(sel) { const el=document.querySelector(`#pbody .slot[data-src="${sel.src}"][data-i="${sel.i}"]`); if(el) el.classList.add('pick'); } };
function mv11(src,i,one){ const P=G.player; const key=UI.cont; const arr=G.containers[key]; if(!arr) return;
  if(src==='p'){ const s=P.inv[i]; if(!s) return; const n=one?1:s.n; const left=putIn11(key,s.id,n); const moved=n-left; s.n-=moved; if(s.n<=0) P.inv[i]=null; if(left>0) msg('Die Kiste ist voll!','#ff8a65'); }
  else { const s=arr[i]; if(!s) return; const n=one?1:s.n; const left=addItem(s.id,n,true,true); const moved=n-left; s.n-=moved; if(s.n<=0) arr.splice(i,1); if(left>0) msg('Rucksack voll!','#ff8a65'); }
  sfx('pick'); }
const _slotTap11=UI.slotTap; UI.slotTap=function(i,src){ if(!UI.cont) return _slotTap11.call(UI,i,src); const P=G.player; const arr=src==='p'?P.inv:G.containers[UI.cont];
  const sel=UI.cpick; if(sel&&sel.i===i&&sel.src===src){ mv11(src,i,false); UI.cpick=null; } else UI.cpick=arr&&arr[i]?{i,src}:null; if(!UI.cpick||sel) sfx('click'); UI.renderPanel(); UI.refreshHot(); };
const _openCont11=UI.openContainer; UI.openContainer=function(k,n){ UI.cpick=null; return _openCont11.call(UI,k,n); };
document.addEventListener('click',ev=>{ const t=ev.target.closest('[data-act]'); if(!t||!UI.cont) return; const a=t.dataset.act; const P=G.player;
  if(a==='mv11'||a==='mv1_11'){ const s=UI.cpick; if(s){ mv11(s.src,s.i,a==='mv1_11'); const arr=(s.src==='p'?P.inv:G.containers[UI.cont]); if(!arr[s.i]) UI.cpick=null; } UI.renderPanel(); UI.refreshHot(); }
  if(a==='putall11'){ let full=false; for(let i=HOT_N;i<P.inv.length;i++){ const s=P.inv[i]; if(!s) continue; const left=putIn11(UI.cont,s.id,s.n); if(left>0){ s.n=left; full=true; } else P.inv[i]=null; } if(full) msg('Die Kiste ist voll!','#ff8a65'); sfx('pick'); UI.cpick=null; UI.renderPanel(); UI.refreshHot(); }
  if(a==='sort11'){ const arr=G.containers[UI.cont]; const m={}; for(const s of arr) m[s.id]=(m[s.id]||0)+s.n; arr.length=0; for(const id of Object.keys(m).sort((a,b)=>(ITEMS[a].type||'').localeCompare(ITEMS[b].type||'')||ITEMS[a].n.localeCompare(ITEMS[b].n))) putIn11(UI.cont,id,m[id]); sfx('click'); UI.cpick=null; UI.renderPanel(); }
  if(a==='takeall') UI.cpick=null; });
// ---------- Kampfmusik: nach dem letzten Gegner schnell ausblenden ----------
V11.fade=0;
const _killMob11=killMob; killMob=function(e,src){ const was=e.dead; _killMob11(e,src); try{ if(!was&&e.dead&&e.kind==='mob'&&MOBS[e.t]&&!MOBS[e.t].animal){ const P=G.player;
  const left=G.ents.some(o=>o!==e&&!o.dead&&o.kind==='mob'&&!o.sleep&&hostile(o)&&Math.abs(o.x-P.x)<9*T&&Math.abs(o.y-P.y)<6*T);
  if(!left){ G.fightT=0; G.combatT=Math.min(G.combatT||0,1.2); V11.fade=performance.now()+8000; } } }catch(err){} };
const _rampMusic11=rampMusic; rampMusic=function(tr,v,f){ if(V11.fadeOv!=null) f=Math.min(f,V11.fadeOv); return _rampMusic11(tr,v,f); };
const _musicMode11=musicMode; musicMode=function(m){ const prev=SND.mode; if((prev==='kampf')&&m!=='kampf'&&m!=='boss'&&V11.fade>performance.now()&&SND.ctx){ V11.fadeOv=1.6; try{ return _musicMode11(m); } finally{ V11.fadeOv=null; V11.fade=0; } } return _musicMode11(m); };
// ---------- Rucksäcke: größeres Inventar (wie Hefte: einmal anlegen, bleibt) ----------
const BAGS11=[['beutel11','Umhängebeutel','#8a7a5a','Ein simpler Stoffbeutel. +10 Plätze im Rucksack.'],['wanderrucksack11','Wanderrucksack','#4a7a3a','Robuster Tagesrucksack. Rucksack auf 70 Plätze.'],['trekkingrucksack11','Trekkingrucksack','#3a5a8a','Großer Trekkingrucksack mit Gestell. Rucksack auf 80 Plätze.'],['militaerrucksack11','Militärrucksack','#55603d','Bundeswehr-Restposten. Rucksack auf 90 Plätze.']];
BAGS11.forEach(([id,n,col,d],i)=>I(id,{n,type:'book',bag11:i+1,st:1,ic:'chest',col,d:d+' Antippen und „Anlegen“.'}));
function invSize11(P){ return INV_N+10*((P&&P.bag11)||0); }
const _ensureSkills11=ensureSkills; ensureSkills=function(P){ _ensureSkills11(P); if(P&&P.inv) while(P.inv.length<invSize11(P)) P.inv.push(null); };
const _addItem11=addItem; addItem=function(id,n,silent,noDrop){ const P=G.player; if(!P||P.inv.length<=INV_N) return _addItem11(id,n,silent,noDrop);
  let left=_addItem11(id,n,true,true); const st=ITEMS[id].st; for(let i=INV_N;i<P.inv.length&&left>0;i++){ if(!P.inv[i]){ const k=Math.min(left,st); P.inv[i]={id,n:k}; left-=k; } }
  if(left>0&&!noDrop){ spawnDrop(id,left,P.x+P.w/2,P.y); G.drops[G.drops.length-1].t=-3; left=0; } if(!silent) UI.refreshHot(); return left; };
removeItem=function(id,n){ const P=G.player; for(let i=P.inv.length-1;i>=0&&n>0;i--){ const s=P.inv[i]; if(s&&s.id===id){ const k=Math.min(n,s.n); s.n-=k; n-=k; if(s.n<=0) P.inv[i]=null; } } UI.refreshHot(); };
const _readBook11=readBook; readBook=function(id){ const d=ITEMS[id]; if(!d||!d.bag11) return _readBook11(id); const P=G.player;
  if((P.bag11||0)>=d.bag11){ msg('Du trägst schon einen gleich großen oder größeren Rucksack.','#cfd8dc'); return; }
  P.bag11=d.bag11; removeItem(id,1); ensureSkills(P); sfx('level'); msg(`${d.n} angelegt: Rucksack hat jetzt ${P.inv.length} Plätze!`,'#ffd54f'); gainXP(30); };
RECIPES.push({o:'beutel11',i:{stoff:6,faser:6,leder:1},at:'werkbank'},{o:'wanderrucksack11',i:{leder:6,stoff:6,draht:2},at:'werkbank'},{o:'trekkingrucksack11',i:{leder:10,seide:3,eisen:4,stoff:4},at:'werkbank'});
for(const t of ['haus','dach','wrack']) if(LOOT[t]) LOOT[t].push(['beutel11',1,1,0.04],['wanderrucksack11',1,1,0.015]);
if(LOOT.tresor) LOOT.tresor.push(['militaerrucksack11',1,1,0.2],['trekkingrucksack11',1,1,0.15]);
if(typeof SELL!=='undefined') SELL.push(['beutel11',8],['wanderrucksack11',20],['trekkingrucksack11',40],['militaerrucksack11',70]);
try{ MOBS.soldat.drop=(MOBS.soldat.drop||[]).concat([['militaerrucksack11',1,0.03]]); }catch(e){}
try{ NPCS.uschi.trade.push(['wanderrucksack11',1,45]); }catch(e){}
// Rucksack-Icons
const bagIco11=(c,c2)=>g=>{ R9(g,c,3,4,10,11); R9(g,c2,3,4,10,2); R9(g,c2,5,9,6,4); R9(g,'#2a1a10',5,9,6,1); R9(g,'#c8a040',7,11,2,1); R9(g,c,5,1,6,2); R9(g,'#2a1a10',6,2,4,1); R9(g,c2,2,6,1,8); R9(g,c2,13,6,1,8); };
ICO10.beutel11=g=>{ R9(g,'#8a7a5a',3,6,10,9); R9(g,'#a8987a',3,6,10,2); R9(g,'#5a4a30',2,1,1,6); R9(g,'#5a4a30',13,1,1,6); R9(g,'#5a4a30',2,1,12,1); R9(g,'#6a5a3a',6,10,4,3); };
ICO10.wanderrucksack11=bagIco11('#4a7a3a','#6a9a4a'); ICO10.trekkingrucksack11=bagIco11('#3a5a8a','#5a7aaa'); ICO10.militaerrucksack11=bagIco11('#55603d','#6f7a52');
// Inventar: „Anlegen“ statt „Lesen“
const _renderInv11=UI.renderInv; UI.renderInv=function(){ _renderInv11.call(UI); const P=G.player; const s=UI.pick&&P.inv[UI.pick.i]; if(s&&ITEMS[s.id].bag11){ const b=document.querySelector('#pbody [data-act="use"]'); if(b) b.textContent='Anlegen'; }
  const h=document.querySelector('#pbody .invrow h3:not(.x)'); const hs=[...document.querySelectorAll('#pbody h3')].find(x=>x.textContent.trim()==='Rucksack'); if(hs) hs.innerHTML=`Rucksack <small style="opacity:.7;font-weight:normal">${P.inv.filter(Boolean).length}/${P.inv.length}</small>`; try{ const inf=document.querySelector('#pbody .invinfo'); const g=document.querySelector('#pbody .invrow .grid'); if(inf&&g&&hs){ const box=document.createElement('div'); box.className='ci11 inv11'; if(s){ const h3=inf.querySelector('h3'); box.innerHTML=(h3?'<b>'+h3.innerHTML+'</b><br>':'')+[...inf.children].filter(x=>x.classList.contains('info')&&x!==inf.lastElementChild||x.classList.contains('btnrow')).map(x=>x.outerHTML).join(''); [...inf.children].forEach(x=>{ if(x.classList.contains('btnrow')||x===h3||x.classList.contains('info')&&x!==inf.lastElementChild) x.remove(); }); } else box.innerHTML='Tippe ein Teil an: Name, Beschreibung und Werte erscheinen hier.'; hs.after(box); } }catch(e){} };
// ---------- Herstellen: Kategorien + Suche ----------
const CATS11=[['alle','Alle'],['werkzeug','Werkzeuge'],['waffen','Waffen'],['ruestung','Rüstung'],['munition','Munition'],['bloecke','Blöcke & Wände'],['moebel','Möbel & Licht'],['strom','Strom & Geräte'],['essen','Essen & Tränke'],['hof','Hof & Garten'],['sonst','Sonstiges']];
function cat11(id){ const d=ITEMS[id]||{}; const ty=d.type;
  if(ty==='food'||d.potion10||(d.use10&&/potion/.test(d.use10))||/trank|tee|kaffee|suppe|eintopf/.test(id)) return 'essen';
  if(ty==='ammo') return 'munition'; if(ty==='armor') return 'ruestung';
  if(ty==='weapon'||ty==='throw'||(d.dmg&&ty!=='tool')) return 'waffen';
  if(ty==='tool'||d.tool||d.use10||/hacke|axt|angel|kescher|schere|kanne|haken|kompass|check/.test(id)) return /samen|setzling/.test(id)?'hof':'werkzeug';
  if(/samen|setzling|zaun|tor10|acker|futter|weizen|karotte|kartoffel/.test(id)||d.seed10) return 'hof';
  if(ty==='wall') return 'bloecke';
  if(ty==='block'){ const t=TILES[d.tile]; if(t&&(t.pw9||t.power9||t.wire9||/generator|lampe|schalter|kabel|draht|sensor|radio|stoersender|labor|batterie/.test(id))) return 'strom'; if(t&&(t.s||t.plat)&&!FURN9[d.tile]) return 'bloecke'; return 'moebel'; }
  if(/kabel|schalter|sensor|akku|batterie|generator|spule|elektronik/.test(id)) return 'strom';
  return 'sonst'; }
const _canCraft11=canCraft; canCraft=function(r){ if(r.mag11&&!magRead11(r.mag11)) return false; return _canCraft11(r); };
function magRead11(m){ const P=G.player; return !!(P&&P.books&&P.books[m]); }
UI.crCat=UI.crCat||'alle'; UI.crQ=UI.crQ||''; UI.crOk=!!UI.crOk;
function crList11(){ const P=G.player; const st={}; for(const k in STATIONS) st[k]=nearStation(k); const q=UI.crQ.trim().toLowerCase();
  let list=RECIPES.map((r,idx)=>({r,idx,ok:canCraft(r),st:st[r.at]})).filter(x=>ITEMS[x.r.o]);
  if(UI.crCat!=='alle'&&!q) list=list.filter(x=>cat11(x.r.o)===UI.crCat);
  if(q) list=list.filter(x=>{ const d=ITEMS[x.r.o]; return d.n.toLowerCase().includes(q)||Object.keys(x.r.i).some(k=>ITEMS[k]&&ITEMS[k].n.toLowerCase().includes(q)); });
  if(UI.crOk) list=list.filter(x=>x.ok);
  list.sort((a,b)=>(b.ok-a.ok)||(b.st-a.st)||ITEMS[a.r.o].n.localeCompare(ITEMS[b.r.o].n));
  let h=''; for(const {r,idx,ok,st:s} of list){ const d=ITEMS[r.o]; const ing=Object.entries(r.i).map(([k,n])=>`<span class="${countItem(k)>=n?'have':'need'}">${n}× ${ITEMS[k]?ITEMS[k].n:k}</span>`).join(', ');
    let lock=''; if(r.sk) for(const k in r.sk) if(P.sk[k]<r.sk[k]) lock=`Skill ${SKILLS[k]?SKILLS[k].n:k} ${r.sk[k]} nötig`; if(r.mag11&&!magRead11(r.mag11)) lock=`Rezept aus „${ITEMS[r.mag11]?ITEMS[r.mag11].n:r.mag11}“`; if(!s) lock=lock||`Braucht: ${STATIONS[r.at]}`;
    h+=`<div class="rec ${ok?'':'no'}" title="${(d.d||'').replace(/"/g,'')}">${icon(r.o)}<div class="nm"><b>${d.n}${(r.n||1)>1?' ×'+r.n:''}</b><small>${ing}${lock?` · <span class="need">${lock}</span>`:''}</small></div><button data-craft="${idx}" ${ok?'':'disabled'}>Herstellen</button><button data-craft5="${idx}" ${ok?'':'disabled'}>5×</button></div>`; }
  return h||'<div class="info">Nichts gefunden.</div>'; }
UI.renderCraft=function(){ const st={}; for(const k in STATIONS) st[k]=nearStation(k);
  const cnt={}; for(const r of RECIPES){ if(!ITEMS[r.o]) continue; const c=cat11(r.o); cnt[c]=(cnt[c]||0)+1; }
  let h=`<div class="cr11top"><input id="crq11" type="search" placeholder="🔍 Suchen (z. B. Fackel, Eisen …)" value="${UI.crQ.replace(/"/g,'&quot;')}"><label><input type="checkbox" id="crok11" ${UI.crOk?'checked':''}> nur herstellbare</label></div>`;
  h+=`<div class="cr11tabs">${CATS11.filter(([k])=>k==='alle'||cnt[k]).map(([k,n])=>`<button data-crcat="${k}" class="${UI.crCat===k?'on':''}">${n}${k!=='alle'?` <small>${cnt[k]}</small>`:''}</button>`).join('')}</div>`;
  h+=`<div class="info" style="margin:0 0 6px">In der Nähe: ${Object.keys(STATIONS).filter(k=>st[k]).map(k=>STATIONS[k]).join(', ')||'–'}</div><div id="crlist11">${crList11()}</div>`;
  $('pbody').innerHTML=h; const q=$('crq11'); q.addEventListener('input',()=>{ UI.crQ=q.value; $('crlist11').innerHTML=crList11(); }); $('crok11').addEventListener('change',e=>{ UI.crOk=e.target.checked; $('crlist11').innerHTML=crList11(); }); };
document.addEventListener('click',ev=>{ const t=ev.target.closest('[data-crcat]'); if(!t) return; UI.crCat=t.dataset.crcat; sfx('click'); UI.renderCraft(); });
// Tastatur in der Suche nicht als Spielsteuerung werten
document.addEventListener('keydown',ev=>{ if(ev.target&&ev.target.id==='crq11') ev.stopPropagation(); },true);
