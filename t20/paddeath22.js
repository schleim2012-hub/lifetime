module.exports=async()=>{ await ev(()=>{ NG20.mode='sky'; }); await startGame(); await p.waitForTimeout(1500);
 await log('die',async()=>{ const P=G.player; P.y=(G.w.H-5)*T; await new Promise(r=>setTimeout(r,600)); return {dead:P.dead}; });
 await p.waitForTimeout(4000); await log('after',()=>({dead:G.player.dead,state:G.state,mode:NG20.mode, ax:JSON.stringify(AX20).slice(0,300)})); await ev(()=>{ NG20.mode='normal'; }); };
