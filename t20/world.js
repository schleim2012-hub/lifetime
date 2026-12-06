module.exports=async()=>{
 for(const size of ['klein','mittel','gross']){
  const r=await ev(async size=>{ NG20.mode='normal'; NG20.size=size; const t0=performance.now(); quickStart9(); await new Promise(r=>setTimeout(r,2500)); if(typeof storyClose12==='function') storyClose12(true);
   const t1=performance.now(); const w=G.w; const bs=w.feat.biomes.map(b=>b.b+':'+(b.x1-b.x0)); let ok=saveGame(true); const sz=(localStorage.getItem(SAVE_KEY)||'').length;
   return {size,W:w.W,H:w.H,ms:Math.round(t1-t0),biomes:bs.join(' '),have:[...new Set(w.feat.biomes.map(b=>b.b))].sort().join(','),save:ok,saveMB:+(sz/1e6).toFixed(2),oceans:JSON.stringify(w.feat.oceans),spawn:w.spawn.x,city:w.feat.city&&w.feat.city.x0}; },size);
  console.log('welt',JSON.stringify(r));
  await ev(()=>{ hurtPlayer=function(){}; G.msgs=[]; });
  await p.waitForTimeout(1500);
  const fps=await ev(()=>new Promise(res=>{ let n=0; const t0=performance.now(); const f=()=>{ n++; if(performance.now()-t0<2000) requestAnimationFrame(f); else res(Math.round(n/2)); }; requestAnimationFrame(f); }));
  console.log('fps',size,fps);
  if(size==='gross'){ await ev(()=>{ const P=G.player; P.x=40*T; P.y=(G.w.feat.oceans[0].lv-6)*T; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; }); await shot('ozean',1500); }
 }
 // Titel-Optionen
 await ev(()=>{ G.state='title'; toTitle(); openChars9(); }); await p.waitForTimeout(600); await shot('neue_welt');
 console.log('ngopts',await ev(()=>!!document.getElementById('ng20')));
};
