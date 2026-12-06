module.exports=async()=>{ await startGame();
 await log('dbg',()=>{ const w=G.w; const sx=w.spawn.x; const c=w.feat.corr21; const bs=w.feat.biomes.map(b=>b.b+':'+b.x0+'-'+b.x1).join(' ');
   const TR=w.feat.tree10; const xs=Object.keys(TR).map(Number).filter(x=>c&&x>=c.x0-10&&x<=c.x1+10);
   const g=[]; if(c) for(let x=c.x0;x<=c.x1;x+=6){ const sy=groundY21(x); g.push(x+':'+sy+':'+tget(x,sy)); }
   return {W:w.W,sx,c,bs,xs,g:g.join(' '),ctree:w.feat.ctree22}; });
};
