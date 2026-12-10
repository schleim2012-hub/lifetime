module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='mittel'; }); await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(1500); await ev(()=>UI.close());
 const r=await ev(()=>{ const S=CH20.S; const cv=mkCanvas(S*T,S*T); const P=G.player; const cx=Math.floor(P.x/T/S), cy=Math.floor(P.y/T/S); const out={};
  const tm=(f)=>{ const t=performance.now(); for(let i=0;i<6;i++) for(let k=-1;k<=1;k++) f(cx+k,cy+(i%3)-1,cv); return +((performance.now()-t)/18).toFixed(2); };
  out.full=tm(paintChunk20); out.ohne24=tm(_paintChunk24); A24.on=true; return out; });
 console.log('CHUNK',JSON.stringify(r)); };
