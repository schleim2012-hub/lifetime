module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(600);
 await log('m',()=>{ const P=G.player; const cx=Math.floor((P.x+P.w/2)/T); const s=surfaceY(cx); P.inv[P.sel]={id:'steinhacke',n:1}; const r=[]; for(let i=0;i<5;i++){ r.push(mineTick(cx+2,s,0.05), JSON.stringify(G.mineT)); } return {r,held:heldItem(),reach:reachOK(cx+2,s,5),t:tget(cx+2,s),P:[P.x/T,P.y/T]}; });
};
