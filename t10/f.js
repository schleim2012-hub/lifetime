module.exports=async()=>{ await startGame();
 const st=await ev(()=>{ const c={}; for(const k in G.w.feat.tree10) c[G.w.feat.tree10[k]]=(c[G.w.feat.tree10[k]]||0)+1; return JSON.stringify(c); }); console.log('trees',st);
 for(const [nm,kinds] of [['baeume_laub','L'],['baeume_nadel','N'],['baeume_schnee','S']]){
 const x=await ev(k=>{ const TR=G.w.feat.tree10; let best=null,bc=0; for(let x=60;x<G.w.W-60;x+=3){ let c=0; for(let d=-16;d<16;d++) if(TR[x+d]&&k.includes(TR[x+d])) c++; if(c>bc){ bc=c; best=x; } } return best; },kinds);
 if(x==null) continue; await go(x); await p.waitForTimeout(1200); await ev(()=>{ G.paused=true; G.cam.y-=70; render(); }); await shot(nm,100); await ev(()=>{ G.paused=false; }); }
};
