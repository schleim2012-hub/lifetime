module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(800);
 const r=await ev(()=>{ const o=[]; const P=G.player; for(let t=134;t<=161;t++) if(!TILES[t]) o.push('noTile'+t);
  const ids=['seil10','seilrolle10','gartenhacke10','giesskanne10','weizensamen10','weizen10','karotte10','kartoffel10','brot10','kuchen10','radio10','kescher10','k_falter','heiltrank10','enterhaken10','heimkompass10','wohnungscheck10','baumsamen10','apfel10','sonnenkraut10'];
  for(const id of ids){ if(!ITEMS[id]) o.push('noItem '+id); else if(!GFX.icons[id]) o.push('noIcon '+id); }
  for(const r of RECIPES) for(const k in r.i||{}) if(!ITEMS[k]) o.push('badIng '+r.o+':'+k);
  // Trank
  P.hp=20; P.inv[P.sel]={id:'heiltrank10',n:2}; useHeld(0.016,null,null,true); o.push('hp '+Math.round(P.hp));
  P.inv[P.sel]={id:'tempo10',n:1}; useHeld(0.016,null,null,true); o.push('buffs '+buffs8().map(b=>b.n).join('/'));
  // Hunger
  const h0=P.hu; for(let i=0;i<600;i++) survival(0.1); o.push('hunger/min '+((h0-P.hu)).toFixed(2));
  // Herbs
  let hc=0; for(let i=0;i<G.w.tiles.length;i++){ const d=TILES[G.w.tiles[i]]; if(d&&d.herb10) hc++; } o.push('herbs '+hc);
  return o.join(' | '); }); console.log(r);
 // Enterhaken
 await ev(()=>{ const P=G.player; P.inv[P.sel]={id:'enterhaken10',n:1}; const cx=Math.floor((P.x+P.w/2)/T); const s=surfaceY(cx); for(let i=-2;i<=6;i++) tset(cx+i,s-8,3); hookFire10((cx+4)*T+8,(s-8)*T+8); });
 await p.waitForTimeout(120); await shot('haken',0); await p.waitForTimeout(900); console.log(await ev(()=>JSON.stringify({h:V10.hook&&V10.hook.st,hang:V10.hook&&V10.hook.hang,py:Math.round(G.player.y/T)})));
 await shot('haken2',0);
 // Inventar-Menü Beschriftung
 const lab=await ev(()=>{ const out=[]; const P=G.player; for(const id of ['beeren','fackel','heiltrank10','karotte10','k_falter']){ P.inv[5]={id,n:1}; UI.open&&UI.open('inv'); UI.pick={i:5}; UI.renderInv(); const b=[...document.querySelectorAll('#pbody button')].map(b=>b.textContent).join(','); out.push(id+': '+b); } UI.close(); return out.join(' || '); }); console.log(lab);
};
