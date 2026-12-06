module.exports=async()=>{
 await ev(()=>{ NG20.mode='sky'; }); const t0=Date.now(); await startGame(); console.log('gen ms',Date.now()-t0);
 console.log(await ev(()=>{ const S=G.w.feat.sky20; return JSON.stringify({W:G.w.W,H:G.w.H,isl:S.islands.length,alt:S.altars,lab:S.lab,spawn:G.w.spawn,P:[G.player.x/T|0,G.player.y/T|0],ents:G.ents.length,cont:Object.keys(G.containers).length}); }));
 await p.waitForTimeout(2500); await shot('sky_start');
 await ev(()=>{ G.time=0.8; }); await p.waitForTimeout(1200); await shot('sky_abend');
 // Generator bauen: Wasser _ Lava
 console.log(await ev(async()=>{ G.time=0.35; const P=G.player; const x=G.w.spawn.x+3, y=G.w.spawn.y; // Mulde graben
   for(const dx of [0,1,2]) tset(x+dx,y+1,0); tset(x,y+2,3); tset(x+1,y+2,3); tset(x+2,y+2,3); tset(x,y+1,5); tset(x+2,y+1,132);
   await new Promise(r=>setTimeout(r,2500)); return 'cg '+tget(x+1,y+1); }));
 await shot('sky_generator');
 // Labor
 await ev(()=>{ const L=G.w.feat.sky20.lab; const P=G.player; P.x=(L.x+2)*T; P.y=(L.y)*T-P.h+T; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; }); await p.waitForTimeout(1500); await shot('sky_labor');
 // Boss-Insel
 const k=await ev(()=>{ const A=G.w.feat.sky20.altars; const k=Object.keys(A)[0]; const [x,y]=k.split(',').map(Number); const P=G.player; P.x=(x-3)*T; P.y=(y+1)*T-P.h; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; return k; });
 await p.waitForTimeout(1200); await shot('sky_altar');
 console.log(await ev(k=>{ const [x,y]=k.split(',').map(Number); interactAt(x,y); return G.boss?G.boss.t:'none'; },k)); await p.waitForTimeout(2500); await shot('sky_boss');
 console.log(await ev(()=>{ const b=G.boss; b.hp=1; hurtMob(b,50,G.player,10); return JSON.stringify(G.drops.map(d=>d.id)); }));
 // Regen
 await ev(()=>{ WEA20.r=0.9; WEA20.tgt=0.9; WEA20.t=999; G.boss=null; G.ents=[]; const P=G.player; P.x=G.w.spawn.x*T; P.y=G.w.spawn.y*T-20; }); await p.waitForTimeout(1500); await shot('sky_regen');
 // Leere
 console.log(await ev(async()=>{ const P=G.player; P.y=(G.w.H-5)*T; await new Promise(r=>setTimeout(r,300)); return 'dead '+P.dead; }));
};
