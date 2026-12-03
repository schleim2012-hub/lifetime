module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x);
 for(let i=0;i<6;i++){ await ev(i=>{ INPUT.jx=i%2?1:-1; },i); await p.waitForTimeout(1500); }
 await ev(()=>{ INPUT.jx=0; G.time=0.85; }); await p.waitForTimeout(3000);
 const r=await ev(()=>{ const o=[]; const kuh=G.ents.find(e=>e.t==='kuh'); const frames=new Set(); if(kuh){ for(let i=0;i<20;i++){ kuh.vx=30; kuh.walk=(kuh.walk||0)+0.7; frames.add(frameFor(kuh,false)); } } o.push('kuhFrames '+[...frames].join(','));
  const h=makeMob('hase',10,10); h.vx=50; const fr=new Set(); for(let i=0;i<12;i++){ h.walk=i*1.0; fr.add(frameFor(h,false)); } o.push('haseFrames '+[...fr].join(','));
  o.push('farmMobs '+G.ents.filter(e=>e.kind==='mob'&&MOBS[e.t].farm10).length);
  const ok=saveGame(true); const n0=G.ents.length; const lr=loadGame(); o.push('save '+ok+' load '+lr+' ents '+n0+'->'+G.ents.length+' trees '+Object.keys(G.w.feat.tree10||{}).length);
  return o.join(' | '); }); console.log(r); await p.waitForTimeout(2000); await shot('smoke_nacht',0); };
