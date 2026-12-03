module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(1500);
 const info=await ev(()=>{ const P=G.player; const cx=Math.floor((P.x+P.w/2)/T); const s=surfaceY(cx); P.inv[P.sel]={id:'steinhacke',n:1}; G.time=0.45; return {cx,s}; });
 await ev(()=>{ G.paused=false; }); await p.waitForTimeout(500);
 await ev(()=>{ window._camFix=[G.cam.x,G.cam.y]; G.parts=[]; });
 await p.screenshot({path:'/tmp/pa.png'});
 for(const [dx,dy] of [[2,0],[3,0],[2,1],[3,1],[-3,0],[-3,1]]){ await ev(([cx,s,dx,dy])=>{ for(let i=0;i<300&&tget(cx+dx,s+dy);i++) mineTick(cx+dx,s+dy,0.05); },[info.cx,info.s,dx,dy]); await p.waitForTimeout(100); }
 await p.waitForTimeout(3500); await ev(()=>{ G.parts=[]; }); await p.waitForTimeout(50);
 await p.screenshot({path:'/tmp/pb.png'});
 await log('cam',([cx,s])=>({cam:[G.cam.x,G.cam.y],fix:window._camFix,cx,s,ts:[-3,2,3].map(d=>[tget(cx+d,s),tget(cx+d,s+1)])}),[info.cx,info.s]);
};
