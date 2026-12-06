module.exports=async()=>{ await startGame();
 const a=await ev(()=>{ const w=G.w; const i=(w.spawn.y+2)*w.W+w.spawn.x; parr21('paint21')[i]=3; parr21('wpaint21')[i+5]=4; w.feat.anyp21=1; shp21()[i+1]=2; w.feat.anys21=1; G.flags.hard21=1; best21add('mumie'); saveGame(true); return {str:w.feat.str21.length,i}; });
 const b=await ev((i)=>{ G.w.paint21=null; G.w.shape21=null; G.flags={}; const ok=loadGame(); const w=G.w; return {ok,p:w.paint21&&w.paint21[i],wp:w.wpaint21&&w.wpaint21[i+5],s:w.shape21&&w.shape21[i+1],hard:G.flags.hard21,best:G.flags.best21,str:w.feat.str21&&w.feat.str21.length,anys:w.feat.anys21,anyp:w.feat.anyp21}; },a.i);
 console.log('save',JSON.stringify(a),JSON.stringify(b));
 const m=await ev(()=>{ delete G.w.feat.str21; delete G.w.feat.pump21; saveGame(true); const t0=performance.now(); loadGame(); return {ms:Math.round(performance.now()-t0),str:(G.w.feat.str21||[]).map(s=>s.k),pump:G.w.feat.pump21}; }); console.log('mig',JSON.stringify(m));
};
module.exports.mig=1;
