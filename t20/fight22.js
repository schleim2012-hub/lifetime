const S='/workspace/lifetime/shots/v22/';
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='mittel'; }); await startGame();
 await ev(()=>{ G.flags.hard21=1; G.time=0.8; G.ents=G.ents.filter(e=>e.kind!=='mob'); const P=G.player; P.inv[0]={id:'heiligeklinge22',n:1}; P.sel=0; UI.refreshHot(); window._hp=setInterval(()=>{ const P=G.player; if(P.hp<P.maxhp*0.6) P.hp=P.maxhp; },200); });
 for(const [it,name] of [['mechwurm22','zer'],['mechauge22','zw'],['mechschaedel22','st']]){
  await log('sum_'+name,()=>{ G.time=0.8; G.drops=[]; spawnMech22(arguments[0]); return G.boss.t; },name).catch(()=>{});
  await ev(n=>{ G.time=0.8; if(!G.boss) spawnMech22(n); },name);
  await p.waitForTimeout(3500);
  const r=await ev(async()=>{ const sum=()=>G.ents.filter(e=>!e.dead&&MOBS[e.t]&&(MOBS[e.t].mech22||MOBS[e.t].part22)).reduce((a,e)=>a+(e.t==='zerglied22'?0:e.hp),0); const h0=sum(); const P=G.player;
    for(let i=0;i<60;i++){ // 6 s: zum nächsten Teil zielen und schlagen
      const tg=G.ents.filter(e=>!e.dead&&MOBS[e.t]&&(MOBS[e.t].mech22||MOBS[e.t].part22)).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0]; if(tg){ P.x=tg.x+tg.w/2-P.w/2-14; P.y=tg.y+tg.h/2-P.h/2; P.vy=0; INPUT.aim={x:tg.x+tg.w/2-G.cam.x,y:tg.y+tg.h/2-G.cam.y}; P.dir=1; }
      useHeld(0.1,null,null,true); await new Promise(r=>setTimeout(r,100)); }
    INPUT.act=false; return {h0:Math.round(h0),h1:Math.round(sum()),boss:G.boss&&G.boss.t,php:G.player.hp}; });
  console.log('fight',name,JSON.stringify(r)); await p.screenshot({path:S+'kampf_'+name+'.png'});
  await ev(()=>{ for(const e of G.ents) if(MOBS[e.t]&&(MOBS[e.t].mech22||MOBS[e.t].part22)) e.dead=true; G.boss=null; G.mp22=[]; });
  await p.waitForTimeout(500); }
 await ev(()=>clearInterval(window._hp));
};
