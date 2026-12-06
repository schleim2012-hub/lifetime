module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame();
 console.log(await ev(()=>{ const k=G.ents.find(e=>e.t==='kuhfrau'); if(!k) return 'keine'; const P=G.player; P.x=k.x-50; P.y=k.y+k.h-P.h; G.time=0.3; k.graze20=0; return 'ok '+k.w+'x'+k.h; }));
 await p.waitForTimeout(1200); await shot('berta_hof');
 await ev(()=>{ const k=G.ents.find(e=>e.t==='kuhfrau'); k.vx=40; k.dir=1; }); await p.waitForTimeout(150); await shot('berta_laufen');
 await ev(()=>{ const k=G.ents.find(e=>e.t==='kuhfrau'); const m=makeMob('schlurfer',(k.x+k.w+6)/T|0,(k.y+k.h)/T-1|0); G.ents.push(m); }); await p.waitForTimeout(250); await shot('berta_kampf');
 await p.waitForTimeout(2500); console.log(await ev(()=>{ const m=G.ents.find(e=>e.t==='schlurfer'&&!e.dead); return m?'zombie hp '+m.hp:'zombie besiegt'; }));
 await ev(()=>{ const k=G.ents.find(e=>e.t==='kuhfrau'); UI.talk(k); }); await p.waitForTimeout(800); await shot('berta_dialog');
};
