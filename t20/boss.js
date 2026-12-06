module.exports=async()=>{
 await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); const x=await flatX(); await go(x);
 for(const b of (process.env.BOSSES||'fleischberg,geierkoenigin,rex,toxic').split(',')){
  await ev(b=>{ G.time=0.35; G.ents=G.ents.filter(e=>e.kind!=='mob'); G.boss=null; const P=G.player; P.hp=P.maxhp; P.inv_t=999; const e=makeMob(b,Math.floor(P.x/T)+12,Math.floor(P.y/T)-2,{boss:true,phase:0,pt:2}); e.canStep=false; if(A9MAP[b]){ e.st='intro'; e.stT=1.5; } G.ents.push(e); G.boss=e; },b);
  await p.waitForTimeout(900); await shot('boss_'+b+'_intro');
  await p.waitForTimeout(2600);
  await ev(()=>{ const e=G.boss; e.hp=e.maxhp*0.6; }); await p.waitForTimeout(1500); await shot('boss_'+b+'_p2');
  await ev(()=>{ const e=G.boss; e.hp=e.maxhp*0.3; }); await p.waitForTimeout(2600); await shot('boss_'+b+'_p3');
  console.log(b,await ev(()=>{ const e=G.boss; return JSON.stringify({w:e.w,h:e.h,hp:Math.round(e.hp),max:e.maxhp,ph:e.ph20,proj:G.proj.filter(p=>p.own==='e').map(p=>p.type).join(','),ents:G.ents.filter(m=>m.kind==='mob').length}); }));
  await ev(()=>{ const e=G.boss; e.inv20=0; e.hp=1; hurtMob(e,999,G.player,10); }); await p.waitForTimeout(500); await shot('boss_'+b+'_tod');
 }
};
