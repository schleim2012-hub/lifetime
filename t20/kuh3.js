module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame();
 await ev(()=>{ const k=G.ents.find(e=>e.t==='kuhfrau'); const P=G.player; P.x=k.x-60; P.y=k.y; window.__h=[]; const o=hurtMob; hurtMob=function(e,d,src){ if(src&&src.t==='kuhfrau') window.__h.push(e.t+':'+(MOBS[e.t]&&MOBS[e.t].farm10)); return o.apply(this,arguments); }; });
 await p.waitForTimeout(6000); console.log(await ev(()=>JSON.stringify({h:window.__h.slice(0,10),near:G.ents.filter(e=>e.kind==='mob'&&!e.dead&&Math.abs(e.x-G.ents.find(k=>k.t==='kuhfrau').x)<60).map(e=>e.t+':'+!!MOBS[e.t].farm10+':'+!!e.pet20)})));
};
