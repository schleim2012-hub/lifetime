module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(600);
 const info=await ev(()=>{ const P=G.player; const cx=Math.floor((P.x+P.w/2)/T); const s=surfaceY(cx); P.inv[P.sel]={id:'steinhacke',n:1}; return {cx,s}; });
 for(const [dx,dy] of [[2,0],[3,0],[2,1],[3,1],[3,2],[-2,0],[-2,1],[-3,0]]){ await ev(([cx,s,dx,dy])=>{ for(let i=0;i<200&&tget(cx+dx,s+dy);i++) mineTick(cx+dx,s+dy,0.05); },[info.cx,info.s,dx,dy]); await p.waitForTimeout(120); }
 await p.waitForTimeout(2500);
 await p.screenshot({path:'/workspace/lifetime/shots/v10/pix_b.png'});
 await log('dec',([cx,s])=>{ const o=[]; for(let dy=-1;dy<4;dy++){ const r=[]; for(let dx=-4;dx<=4;dx++) r.push(tget(cx+dx,s+dy)); o.push(r.join(' ')); } return {o,decals:G.decals.length,debris:G.debris.length,sky:[-3,-2,2,3].map(d=>G.w.sky[cx+d]-s)}; },[info.cx,info.s]);
};
