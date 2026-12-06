const S='/workspace/lifetime/shots/v221/'; 
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='mittel'; }); await startGame();
 const hide=()=>ev(()=>{ G.msgs=[]; G.banner=null; G.flags.farMsg=true; try{ for(const el of document.querySelectorAll('#msgs,#banner,.banner')) el.style.display='none'; }catch(e){} });
 const pair=async(n,box)=>{ await hide(); await ev(()=>{ NEON221.on=false; NEON221.t=-9; }); await p.waitForTimeout(400); await p.screenshot({path:S+n+'_aus.png'}); await ev(()=>{ NEON221.on=true; NEON221.t=-9; }); await p.waitForTimeout(700); await p.screenshot({path:S+n+'.png'}); };
 await ev(()=>{ G.time=0.92; let x=G.w.spawn.x+70; const P=G.player; const gy=groundY21(x); P.x=x*T; P.y=(gy-3)*T; P.vx=P.vy=0; G.ents=G.ents.filter(e=>e.kind!=='mob');
   const L=[21,22,57,170,171,171,173,180,184,55,72,85,181,183,204,210,221]; for(let i=0;i<L.length;i++){ const tx=x-18+i*2, ty=gy-7; for(let k=1;k<=3;k++) tset(tx,ty+k,0); tset(tx,ty+4,1); tset(tx,ty,1); tset(tx,ty+1,L[i]); }
   const O=[40,73,128,133,233,234,235,240,241,242]; for(let i=0;i<O.length;i++){ const tx=x-10+i*2, ty=gy-12; tset(tx,ty,O[i]); tset(tx+1,ty,0); tset(tx,ty+1,0); }
   const z=makeMob('knochenwache',x+8,gy-1); z.sleep=false; G.ents.push(z); const f=makeMob(Object.keys(MOBS).find(k=>MOBS[k].fly&&MOBS[k].dmg>0&&!MOBS[k].boss&&!MOBS[k].part22),x+12,gy-8); G.ents.push(f);
   G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2-60; P.god=1; hurtPlayer=function(){}; try{ clearChunks20(); }catch(e){} });
 await p.waitForTimeout(1500); await ev(()=>{ for(const e of G.ents) if(e.kind==='mob'){ e.vx=0; e.ai=null; } }); await pair('nacht_vitrine');
 await log('pts',()=>NEON221.pts.length);
 // Stadt: Fensterglas von außen
 await ev(()=>{ G.time=0.92; let best=null; for(let x=0;x<G.w.W;x++){ if(biomeAt(x)!=='stadt') continue; for(let y=(G.w.sky[x]||0)-30;y<(G.w.sky[x]||0);y++) if(tget(x,y)===12){ best=[x,y]; break; } if(best) break; } const P=G.player; const x=best?best[0]+3:0; P.x=x*T; P.y=(groundY21(x)-3)*T; for(let i=0;i<40;i++){ const gx=x+8+i; } G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2-40; G.ents=G.ents.filter(e=>e.kind!=='mob'); });
 await p.waitForTimeout(1500); await pair('nacht_stadt2'); await log('stadt',()=>({b:biomeAt(Math.round(G.player.x/T)),pts:NEON221.pts.length}));
 // Wolkenlabor
 await ev(()=>{ NG20.mode='sky'; }); await startGame();
 await log('lab',()=>{ const L=G.w.feat.sky20.lab; const P=G.player; P.x=(L.x+6)*T; P.y=(L.y-3)*T; P.vx=P.vy=0; P.god=1; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.time=0.92; const c={}; for(let y=L.y-16;y<L.y+16;y++) for(let x=L.x-30;x<L.x+40;x++){ const t=tget(x,y); if(NC221[t]) c[t]=(c[t]||0)+1; } return {L,c}; });
 await p.waitForTimeout(2500); await pair('nacht_wolkenlabor'); await ev(()=>{ NG20.mode='normal'; }); };
