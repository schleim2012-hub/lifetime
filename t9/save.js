module.exports=async()=>{ await startGame(); const x0=await flatX(); await go(x0);
 await ev(x0=>{ const s=surfaceY(x0); for(let x=x0;x<x0+6;x++) wset(x,s-1,1); G.player.inv[0]={id:'bett',n:1}; G.player.sel=0; placeAt(x0+2,s-1); G.player.inv[1]={id:'glutklinge~scharf',n:1}; G.player.equip.acc='raketenstiefel'; saveGame(true); },x0);
 await p.reload(); await p.waitForTimeout(2500); await ev(()=>{ document.getElementById('t-cont')?document.getElementById('t-cont').click():loadGame(); }); await p.waitForTimeout(2500);
 await log('load',x0=>{ const s=surfaceY(x0); let wires=0; for(let x=x0;x<x0+6;x++) if(wget(x,s-1)&1) wires++; return {state:G.state,wires,bed:tget(x0+2,s-1),fill:tget(x0+5,s-2),inv1:G.player.inv[1],n:ITEMS['glutklinge~scharf']&&ITEMS['glutklinge~scharf'].n,acc:G.player.equip.acc}; },x0);
 await p.waitForTimeout(4000); await shot('after_load',0); };
