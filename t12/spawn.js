module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x);
 const cnt=()=>ev(()=>{ const P=G.player; const n=G.ents.filter(e=>!e.dead&&e.kind==='mob'&&MOBS[e.t].zombie&&Math.abs(e.x-P.x)<70*T); const types={}; for(const e of n) types[e.t]=(types[e.t]||0)+1; return {n:n.length,types,hp:Math.round(P.hp),day:G.day}; });
 for(const [lab,set] of [['Tag 1',()=>{G.time=0.3;G.day=1;G.bloodmoon=false;}],['Tag 5',()=>{G.time=0.3;G.day=5;}],['Nacht 1',()=>{G.time=0.9;G.day=1;}],['Nacht 5',()=>{G.time=0.9;G.day=5;}],['Blutmond 5',()=>{G.time=0.9;G.day=5;G.bloodmoon=true;G.bmSpawned=0;}]]){
  await ev(set); await ev(()=>{ G.ents=G.ents.filter(e=>e.kind!=='mob'); hurtPlayer=function(){}; });
  let fr=0; const t0=Date.now(); const res=[]; for(let i=0;i<6;i++){ for(let k=0;k<10;k++){ await p.waitForTimeout(500); await ev(()=>{ try{storyClose12(true);}catch(e){} G.player.hp=G.player.maxhp; }); } res.push((await cnt()).n); }
  const c=await cnt(); const fps=await ev(()=>new Promise(r=>{ let n=0; const t=performance.now(); const f=()=>{ n++; if(performance.now()-t<1000) requestAnimationFrame(f); else r(n); }; requestAnimationFrame(f); }));
  console.log(lab.padEnd(11),'Gegner je 5s:',res.join(','),'| Typen',JSON.stringify(c.types),'| fps',fps);
  if(lab==='Nacht 5') await shot('spawn_nacht5'); if(lab==='Blutmond 5') await shot('spawn_blutmond'); if(lab==='Tag 5') await shot('spawn_tag5'); }
};
