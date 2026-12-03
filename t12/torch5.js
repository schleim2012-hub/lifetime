module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(400);
 await ev(()=>{ const P=G.player; P.dir=1; const fx=Math.floor((P.x+P.w/2)/T), fy=Math.floor((P.y+P.h-1)/T); for(let yy=fy-4;yy<=fy;yy++) for(let xx=fx+1;xx<=fx+4;xx++) G.w.tiles[yy*G.w.W+xx]=0; const tx=fx+2, ty=fy-1; tset(tx,ty,21); window._t=[tx,ty]; INPUT.aim={x:tx*T+8,y:ty*T+8}; INPUT.aimFresh=true; window._pl=[]; });
 for(let i=0;i<8;i++){ await p.waitForTimeout(250); await ev(()=>_pl.push((G.mineT?G.mineT.x+','+G.mineT.y+':'+G.mineT.p.toFixed(2):'null')+' t'+tget(..._t)+' aim'+(INPUT.aim?1:0))); }
 console.log(await ev(()=>_pl.join(' | ')+' TILE21 '+JSON.stringify(TILES[21]))); };
