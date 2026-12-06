module.exports=async()=>{ await ev(()=>{ NG20.size='klein'; }); await startGame(); const x=await flatX(); await go(x); await ev(()=>{ G.time=0.3; }); await p.waitForTimeout(2500);
 await ev(()=>{ G.paused=true; }); await p.waitForTimeout(200); await shot('cmp_chunk');
 await ev(()=>{ window.__noChunk20=true; }); await p.waitForTimeout(200); await shot('cmp_alt');
};
