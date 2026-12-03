module.exports=async()=>{ await startGame(); const x=await ev(()=>{ for(let x=60;x<G.w.W-60;x++){ if(biomeAt(x)!=='wald') continue; const s0=surfaceY(x); let ok=true; for(let k=-16;k<=14;k++){ if(surfaceY(x+k)!==s0||tget(x+k,s0)!==2) { ok=false; break; } } if(ok) return x; } return null; }); console.log('x',x); await go(x); await p.waitForTimeout(800);
 const r=await ev(()=>{ const out=[]; const P=G.player; const cx=Math.floor((P.x+P.w/2)/T); const s=surfaceY(cx);
  G.ents=G.ents.filter(e=>e.kind!=='mob'); for(let xx=cx-16;xx<=cx+14;xx++){ for(let y=s-20;y<s;y++) G.w.tiles[y*G.w.W+xx]=0; delete G.w.feat.tree10[xx]; updSky(xx); }
  // Acker rechts
  P.inv[P.sel]={id:'gartenhacke10',n:1}; for(let i=2;i<=8;i++){ P.x=(cx+i-2)*T; P.cd=0; useHeld(0.016,(cx+i)*T+8,(s)*T+8,true); } P.x=(cx+3)*T;
  out.push('soil '+[2,3,4,5,6,7,8].map(i=>tget(cx+i,s)).join(','));
  const seeds=[['weizensamen10',2],['weizensamen10',3],['karotte10',4],['karotte10',5],['kartoffel10',6],['kartoffel10',7],['weizensamen10',8]];
  for(const [id,i] of seeds){ P.inv[P.sel]={id,n:5}; P.cd=0; useHeld(0.016,(cx+i)*T+8,(s-1)*T+8,true); }
  out.push('crops '+[2,3,4,5,6,7,8].map(i=>tget(cx+i,s-1)).join(','));
  P.inv[P.sel]={id:'giesskanne10',n:1}; P.cd=0; useHeld(0.016,(cx+2)*T+8,(s)*T+8,true);
  growCrops10(400); growCrops10(400); growCrops10(100); out.push('grown '+[2,3,4,5,6,7,8].map(i=>tget(cx+i,s-1)).join(','));
  // Zaun links mit Tieren
  for(let k=-16;k<=-4;k++){} tset(cx-15,s-1,149); tset(cx-3,s-1,150);
  const sp=(t,dx,o)=>{ const e=makeMob(t,cx+dx,surfaceY(cx+dx)-1); Object.assign(e,o||{}); G.ents.push(e); return e; };
  sp('kuh',-12); sp('kuh',-10,{baby10:true,grow10:900}); sp('schaf',-8); sp('schaf',-6,{shorn10:true}); sp('huhn',-5); sp('schwein',-13,{love10:20});
  // Seil
  P.inv[P.sel]={id:'seilrolle10',n:2}; for(let y=s;y<s+14;y++){ tset(cx+11,y,0); tset(cx+12,y,0); } for(let y=s-1;y<s+14;y++) bset(cx+11,y,3); P.x=(cx+9)*T; useHeld(0.016,(cx+11)*T+8,(s-1)*T+8,true); P.x=(cx+3)*T; out.push('rope '+[0,1,2,3,4,10].map(k=>tget(cx+11,s-1+k)).join(','));
  tset(cx+1,s-1,152); radioToggle10(cx+1,s-1); out.push('radio '+JSON.stringify(G.w.feat.radio10));
  P.inv[P.sel]={id:'kescher10',n:1}; window._cx=cx; window._s=s; return out.join(' | '); }); console.log(r);
 await p.waitForTimeout(2500); await ev(()=>{ G.msgs=[]; UI.msgs&&UI.msgs(); G.cam.x-=60; }); await shot('farm',300);
 console.log(await ev(()=>{ const A=V10.radioA; return 'radio audio '+(A&&A.src)+' paused '+(A&&A.paused)+' on '+V10.radioOn+' mobs '+G.ents.filter(e=>e.kind==='mob').map(e=>e.t+(e.baby10?'(b)':'')).join(','); }));
 // Seil-Ansicht
 await ev(()=>{ const P=G.player; P.x=(window._cx+11)*T+2; P.y=(window._s)*T; P.climb=true; }); await p.waitForTimeout(800); await shot('seil',0);
};
