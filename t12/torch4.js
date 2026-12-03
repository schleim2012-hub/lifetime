module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(400);
 console.log(await ev(()=>{ const P=G.player; P.dir=1; const fx=Math.floor((P.x+P.w/2)/T), fy=Math.floor((P.y+P.h-1)/T); for(let yy=fy-4;yy<=fy;yy++) for(let xx=fx+1;xx<=fx+4;xx++) G.w.tiles[yy*G.w.W+xx]=0; const tx=fx+2, ty=fy-1; tset(tx,ty,21);
  const o=[]; const wx=tx*T+8, wy=ty*T+8; const mt=mineTick; let calls=0; mineTick=function(a,b,c){ calls++; o.push('mine '+a+','+b); return mt.apply(this,arguments); };
  for(let i=0;i<20;i++){ useHeld(0.05,wx,wy,i===0); } mineTick=mt; return 'calls '+calls+' tile '+tget(tx,ty)+' '+o.slice(0,3).join(';')+' reach '+reachOK(tx,ty,5)+' held '+heldItem(); })); };
