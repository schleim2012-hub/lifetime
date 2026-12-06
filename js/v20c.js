// Lifetime 2.0 – Teil C: Weltgrößen wie Terraria (klein/mittel/groß), alle Biome in zufälliger Reihenfolge, Ozeane an den Rändern, Spielmodus-Wahl
'use strict';
// Breiten wie in Terraria; Höhe fürs Handy angepasst (Tiefe reicht für Höhlen, Pilzhöhle, Unterwelt)
const WSIZES20={klein:{W:4200,H:320,n:'Klein'},mittel:{W:6400,H:380,n:'Mittel'},gross:{W:8400,H:440,n:'Groß'}};
const NG20={mode:'normal',size:'mittel'}; try{ Object.assign(NG20,JSON.parse(localStorage.getItem('lifetime_ng20')||'{}')); }catch(e){}
let WSIZE20=null; // nur während newGame gesetzt
function ngOpts20(){ const b=(k,v,n)=>`<button class="ng20 ${NG20[k]===v?'on':''}" data-ng20="${k}:${v}">${n}</button>`;
  const card=(v,n,t)=>`<button class="ng20 mc20 ${NG20.mode===v?'on':''}" data-ng20="mode:${v}"><img src="media/mode_${v}20.jpg" alt=""><b>${n}</b><i>${t}</i></button>`;
  return `<div id="ng20"><div class="cards20">${card('normal','Normale Welt','Biome, Höhlen, Ruinen – überleben am Boden')}${card('sky','Skyblock','Schwebende Inseln, Wolken, die Leere darunter')}</div>
    <div class="${NG20.mode==='sky'?'dis':''}"><span>Weltgröße</span>${b('size','klein','Klein')}${b('size','mittel','Mittel')}${b('size','gross','Groß')}</div>
    <small>${NG20.mode==='sky'?'Skyblock: Start auf einer schwebenden Insel. Unten ist nur die Leere.':'Jede Welt wird neu und zufällig erzeugt – mit allen Biomen. '+WSIZES20[NG20.size].W+' Felder breit.'}</small></div>`; }
(function(){ const st=document.createElement('style'); st.textContent=`#ng20{margin:8px auto 0;display:flex;flex-direction:column;gap:5px;align-items:center;font-size:13px}
#ng20>div{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:center}#ng20 span{min-width:76px;text-align:right;opacity:.85}
#ng20 button.ng20{min-width:0!important;padding:5px 10px!important;font-size:13px;opacity:.75}#ng20 button.ng20.on{opacity:1;border-color:#ffb060;box-shadow:0 0 6px rgba(255,150,60,.5);color:#ffd8a8}
#ng20 .dis{opacity:.35;pointer-events:none}#ng20 small{opacity:.8;font-size:11px;text-align:center}`; document.head.appendChild(st); })();
document.addEventListener('click',ev=>{ const t=ev.target.closest('[data-ng20]'); if(!t) return; ev.stopPropagation(); const [k,v]=t.dataset.ng20.split(':'); NG20[k]=v; try{ localStorage.setItem('lifetime_ng20',JSON.stringify(NG20)); }catch(e){} sfx('click'); const box=$('ng20'); if(box) box.outerHTML=ngOpts20(); },true);
// Optionen in die Charakterwahl („Neue Welt starten“) einhängen
const _openChars20=openChars9; openChars9=function(){ _openChars20.apply(this,arguments); const box=$('charmodal').firstElementChild; const inj=()=>{ if(!$('ng20')&&box.querySelector('#ch-go')){ const row=box.querySelector('.row'); if(row) row.insertAdjacentHTML('beforebegin',ngOpts20()); } };
  inj(); if(!box._mo20){ box._mo20=new MutationObserver(inj); box._mo20.observe(box,{childList:true}); } };

// Biome: Spawn-Wald bleibt am Absturz, Stadt bleibt an der Stadt, alles andere zufällig gemischt – jedes Biom mindestens einmal
const BIOMES20=['kiefer','wueste','verbrannt','schnee','oedland'];
planBiomes=function(w){ const W=w.W; const R=rngSeed((w.seed|0)+2020); const ri=(a,b)=>a+Math.floor(R()*(b-a+1)); const fl=w.spawn.x>W/2; const m=v=>fl?W-v:v;
  const cx=m(w.spawn.x); const c0=w.feat.city||{x0:Math.round(W*0.6),x1:Math.round(W*0.8)}; const c={x0:Math.min(m(c0.x0),m(c0.x1)),x1:Math.max(m(c0.x0),m(c0.x1))};
  const L=[{b:'wald',x0:0,x1:cx+60}];
  const fill=(x0,x1,first)=>{ let x=x0; const out=[]; let pool=first.slice(); let last=L[L.length-1].b;
    while(x<x1-60){ if(!pool.length){ pool=BIOMES20.concat(['wald']).slice(); }
      let i=ri(0,pool.length-1); if(pool[i]===last&&pool.length>1) i=(i+1)%pool.length; const b=pool.splice(i,1)[0]; let wd=ri(150,300); if(x1-(x+wd)<90) wd=x1-x; out.push({b,x0:x,x1:Math.min(x1,x+wd)}); x+=wd; last=b; }
    if(out.length) out[out.length-1].x1=x1; else out.push({b:first[0]||'kiefer',x0,x1}); return out; };
  const sh=BIOMES20.slice(); for(let i=sh.length-1;i>0;i--){ const j=ri(0,i); [sh[i],sh[j]]=[sh[j],sh[i]]; }
  const leftLen=(c.x0-8)-(cx+60), rightLen=W-(c.x1+8); const nl=Math.max(1,Math.min(sh.length-1,Math.round(sh.length*leftLen/(leftLen+rightLen))));
  L.push(...fill(cx+60,c.x0-8,sh.slice(0,nl))); L.push({b:'stadt',x0:c.x0-8,x1:c.x1+8}); L.push(...fill(c.x1+8,W,sh.slice(nl)));
  let out=L.filter(s=>s.x1>s.x0); if(fl) out=out.map(s=>({b:s.b,x0:W-s.x1,x1:W-s.x0})).reverse();
  // Sicherheitsnetz: fehlt ein Biom (sehr kleine Welt), ersetze den längsten Doppelten
  for(const b of BIOMES20) if(!out.some(s=>s.b===b)){ const d=out.filter(s=>s.b!=='stadt'&&out.filter(q=>q.b===s.b).length>1).sort((a,b)=>(b.x1-b.x0)-(a.x1-a.x0))[0]; if(d) d.b=b; }
  return out; };
// Schwierigkeit: Biom + Entfernung zum Absturz (zufällige Reihenfolge darf nicht direkt neben dem Start hart sein)
tierAt=function(tx,ty){ const w=G.w; const depth=Math.max(0,ty-(w.sky[tx]||0)); const bt=BIOME_TIER[biomeAt(tx)]||0; const sx=w.spawn?w.spawn.x:(w.feat.wreck?w.feat.wreck.x:w.W/2);
  const dt=Math.min(5,Math.abs(tx-sx)/(w.W/9)); const base=Math.round(bt*0.45+dt*0.65); return Math.max(0,Math.min(5,base+Math.floor(depth/35))); };

// Ozeane an beiden Weltenden + zusätzliche Tiefe für große Welten
function oceans20(w){ const W=w.W,H=w.H; const I=(x,y)=>y*W+x; const get=(x,y)=>w.tiles[I(x,y)]; const set=(x,y,t)=>{ if(x>=0&&y>=0&&x<W&&y<H) w.tiles[I(x,y)]=t; };
  const surf=x=>{ for(let y=10;y<H-5;y++){ const t=get(x,y); if(t&&TILES[t].s&&!TILES[t].tree) return y; } return H-5; };
  const LEN=WSIZE20&&WSIZE20.ocean?WSIZE20.ocean-12:Math.round(Math.min(110,W*0.015)); w.feat.oceans=[];
  for(const side of [0,1]){ const inner=side?W-LEN-6:LEN+6; const lvl=surf(inner)+1; w.feat.oceans.push({x0:side?W-LEN:0,x1:side?W:LEN,lv:lvl});
    for(let k=0;k<LEN+6;k++){ const x=side?W-1-k:k; const d=Math.max(0,Math.min(1,(LEN-k)/LEN)); const bed=lvl+Math.round(26*(d*d*(3-2*d)))+(k>LEN?-Math.round((k-LEN)/2):0);
      for(let y=4;y<bed;y++){ const t=get(x,y); if(t===17) continue; set(x,y,y>=lvl?5:0); w.bg[I(x,y)]=0; }
      for(let y=bed;y<bed+6;y++){ if(get(x,y)!==17) set(x,y,4); } } }
  // Ents im Ozeanbereich entfernen
  w.ents=w.ents.filter(e=>{ const tx=e.x/T; return tx>LEN+4&&tx<W-LEN-4; }); }
function deepExtra20(w,seed){ const W=w.W,H=w.H; if(W<=3200) return; const R=rngSeed((seed|0)+777); const ri=(a,b)=>a+Math.floor(R()*(b-a+1)); const I=(x,y)=>y*W+x;
  const get=(x,y)=>(x<0||y<0||x>=W||y>=H)?17:w.tiles[I(x,y)]; const set=(x,y,t)=>{ if(x>=0&&y>=0&&x<W&&y<H&&w.tiles[I(x,y)]!==17) w.tiles[I(x,y)]=t; };
  // weitere große Höhlenräume und Erznester in der neuen Tiefe
  const n=Math.round((W-3200)/700)+Math.round((H-300)/40);
  for(let k=0;k<n;k++){ const cx=ri(120,W-120), cy=ri(Math.min(H-60,190),H-55); const rx=ri(9,16), ry=ri(4,7); for(let a=-rx;a<=rx;a++)for(let b=-ry;b<=ry;b++){ if((a*a)/(rx*rx)+(b*b)/(ry*ry)<1) set(cx+a,cy+b,0); } }
  for(let k=0;k<Math.round(W*H/9000);k++){ const x=ri(10,W-10), y=ri(150,H-50); if(get(x,y)!==3) continue; const t=y>H-110?(R()<0.5?40:15):(R()<0.5?15:14); for(let j=0;j<6;j++){ const a=x+ri(-2,2), b=y+ri(-2,2); if(get(a,b)===3) set(a,b,t); } } }
const _genWorld20=genWorld; genWorld=function(seed){ const w=_genWorld20(seed); if(WSIZE20){ try{ oceans20(w); deepExtra20(w,seed); }catch(e){ console.error('v20 world',e); } w.feat.size20=WSIZE20.key; } return w; };
const _newGame20=newGame; newGame=function(){ const mode=NG20.mode; if(mode==='sky'&&typeof skyify20==='function'){ WSIZE20={W:2200,H:300,key:'sky',ocean:0}; try{ const r=_newGame20.apply(this,arguments); skyify20(); return r; } finally{ WSIZE20=null; } }
  const s=WSIZES20[NG20.size]||WSIZES20.mittel; WSIZE20={W:s.W,H:s.H,key:NG20.size,ocean:Math.round(Math.min(110,s.W*0.015))+12}; try{ return _newGame20.apply(this,arguments); } finally{ WSIZE20=null; } };
