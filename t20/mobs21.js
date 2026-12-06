const S='/workspace/lifetime/shots/v21/';
module.exports=async()=>{ await startGame();
 await ev(()=>{ const P=G.player; G.ents=G.ents.filter(e=>e.kind!=='mob'); G.time=0.3; const x=Math.floor(P.x/T); let i=0; for(const t of ['knochenwache','mumie','echsenkrieger','seelenfresser','kuerbiskopf','frostmann']){ const tx=x+(i<3?-4-i*3:4+(i-3)*3); const e=makeMob(t,tx,surfaceY(tx)-(t==='seelenfresser'?4:1)); e.sleep=false; G.ents.push(e); i++; } P.inv_t=0; });
 await p.waitForTimeout(1500); await p.screenshot({path:S+'gegner_neu.png'});
 await p.waitForTimeout(2500); await log('mobs',()=>G.ents.filter(e=>e.kind==='mob').map(e=>e.t+':'+Math.round(e.x/T)+','+Math.round(e.y/T)+' hp'+e.hp)); await log('php',()=>G.player.hp);
 await p.screenshot({path:S+'gegner_neu2.png'});
};
