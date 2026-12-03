module.exports=async()=>{ await startGame(); await go(); await ev(()=>{ G.day=5; G.time=0.62; G.flags.bossNightDay9=0; G.player.hp=9999; G.player.bonusHp=9000; }); await p.waitForTimeout(8000);
 await log('s1',()=>({h:hour().toFixed(1),boss:G.boss&&G.boss.t,ents:G.ents.filter(e=>!e.dead&&e.kind==='mob').map(e=>e.t).slice(0,12),frog:!!G.ents.find(e=>e.t==='frosch')}));
 await ev(()=>{ if(!G.boss) spawnBoss9('toxic'); }); await p.waitForTimeout(6000); await shot('boss_toxic',0); await log('s2',()=>({boss:G.boss&&[G.boss.t,Math.round(G.boss.hp),G.boss.st],proj:G.proj.length}));
 await ev(()=>{ if(G.boss){ G.boss.dead=true; G.boss=null; } spawnBoss9('rex'); }); await p.waitForTimeout(5000); await shot('boss_rex',0); await log('s3',()=>({boss:G.boss&&[G.boss.t,Math.round(G.boss.hp),G.boss.st,Math.round(G.boss.x-G.player.x)]}));
};
