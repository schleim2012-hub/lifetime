const pw=require('/usr/local/lib/pnpm/5/.pnpm/playwright-core@1.59.1/node_modules/playwright-core');
const S='/workspace/lifetime/shots/v08/'; const mode=process.argv[2]||'all'; const has=m=>mode==='all'||mode.split(',').includes(m);
(async()=>{ const b=await pw.chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']}); const ctx=await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2.625,isMobile:true,hasTouch:true}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
 await p.goto('http://localhost:18611/index.html'); await p.evaluate(()=>{ localStorage.clear(); localStorage.setItem('lifetime_intro_seen','1'); }); await p.reload(); await p.waitForTimeout(2500);
 const shot=async(n,w)=>{ if(w) await p.waitForTimeout(w); await p.screenshot({path:S+n+'.png'}); };
 const ev=(f,a)=>p.evaluate(f,a); const log=async(l,f,a)=>console.log(l,JSON.stringify(await p.evaluate(f,a)));
 if(has('title')) await shot('title',500);
 await p.tap('#t-new'); await p.waitForTimeout(2500);
 await ev(()=>{ window._hp=hurtPlayer; hurtPlayer=function(){}; G.time=0.3; G.msgs=[]; });
 const go=async(x)=>ev(x=>{ const P=G.player; x=x||G.w.spawn.x+30; P.x=x*T; P.y=(surfaceY(x)-3)*T; P.vx=P.vy=0; G.ents=G.ents.filter(e=>e.kind!=='mob'); G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.msgs=[]; UI.msgs&&UI.msgs(); },x);
 if(has('sky')){ await go(); await ev(()=>{ G.time=0.25; }); await shot('sky_tag',1500); await ev(()=>{ G.time=0.52; }); await shot('sky_abend',1200); }
 if(has('music')){ await go(); await ev(()=>{ G.combatT=0; G.fightT=0; const P=G.player; const x=Math.floor(P.x/T)+3; for(const t of ['hase','reh','hirsch','wildschwein','huhn']) if(MOBS[t]){ G.ents.push(makeMob(t,x,surfaceY(x)-1,{})); break; } });
   const r=await ev(async()=>{ const e=G.ents.find(e=>e.kind==='mob'&&!hostile(e)); if(!e) return 'kein Tier'; hurtMob(e,1,G.player,50); await new Promise(r=>setTimeout(r,600)); return {tier:e.t,fightT:G.fightT,combatT:G.combatT,music:SND.musMode||SND.mode||null}; }); console.log('tier',JSON.stringify(r));
   await shot('kampfmusik_tier',100);
   const r2=await ev(async()=>{ const P=G.player; const x=Math.floor(P.x/T)+5; const z=makeMob('schlurfer',x,surfaceY(x)-1,{}); G.ents.push(z); hurtMob(z,1,G.player,50); await new Promise(r=>setTimeout(r,400)); return {fightT:G.fightT,combatT:G.combatT}; }); console.log('zombie',JSON.stringify(r2)); }

 if(has('magic')){ await go(); await ev(()=>{ G.time=0.62; const P=G.player; for(const id of ['funkenstab','sporenzepter','frostspule','strahlrohr','kometenrute','kometenkern','leuchtbrause']) addItem(id,id==='kometenkern'?3:1); P.fe=20; });
   await log('fe0',()=>{ const P=G.player; return [P.fe,feMax8()]; });
   await ev(()=>{ eat('kometenkern'); eat('kometenkern'); }); await log('fe_kern',()=>[G.player.fe,feMax8()]);
   const spawnZ=async(n,dx)=>ev(([n,dx])=>{ const P=G.player; for(let i=0;i<n;i++){ const x=Math.floor(P.x/T)+dx+i*2; const z=makeMob('schlurfer',x,surfaceY(x)-1,{}); z.sleep=false; G.ents.push(z); } },[n,dx]);
   for(const w of ['funkenstab','sporenzepter','frostspule','strahlrohr','kometenrute']){ await ev(()=>{ G.ents=G.ents.filter(e=>e.kind!=='mob'); G.msgs=[]; UI.msgs&&UI.msgs(); G.player.fe=feMax8(); }); await spawnZ(2,7);
     await ev(w=>{ const P=G.player; const i=P.inv.findIndex(s=>s&&s.id===w); if(i>=HOT_N){ const t=P.inv[0]; P.inv[0]=P.inv[i]; P.inv[i]=t; P.sel=0; } else P.sel=i; UI.refreshHot(); },w);
     for(let k=0;k<4;k++){ await ev(()=>{ const P=G.player; P.cd=0; useHeld(0.016,null,null,true); }); await p.waitForTimeout(90); }
     await shot('magie_'+w,60); await log(w,()=>({fe:G.player.fe,mp:V08.mp.length,zhp:G.ents.filter(e=>e.kind==='mob').map(e=>Math.round(e.hp)+(e.burn8>0?'B':'')+(e.dot8&&e.dot8.t>0?'D':'')+(e.slow8>0?'S':''))})); await p.waitForTimeout(500); }
   await ev(()=>{ G.player.fe=0; G.player.feDelay=0; }); await p.waitForTimeout(3000); await log('regen3s',()=>G.player.fe);
   await ev(()=>{ eat('leuchtbrause'); }); await log('brause',()=>[G.player.fe,G.player.sick]); await shot('magie_hud_fe',300);
   // Kometenschauer
   await ev(()=>{ G.ents=G.ents.filter(e=>e.kind!=='mob'); G.time=0.7; G.flags['kst'+G.day]=1; V08.starT=0; }); await p.waitForTimeout(400); await ev(()=>{ const P=G.player; for(let i=0;i<3;i++) V08.stars.push({x:P.x+(i-1)*60,y:G.cam.y+10+i*25,vx:30,vy:280,trail:[]}); }); await shot('magie_kometenschauer',350); await p.waitForTimeout(1500); await log('staub',()=>G.drops.filter(d=>d.id==='kometenstaub').length);
   // Labor
   await ev(()=>{ const P=G.player; const x=Math.floor(P.x/T)+2; const s=surfaceY(x); tset(x,s-1,85); }); await log('labor_ohne_strom',()=>nearStation('labor'));
   await ev(()=>{ const P=G.player; const x=Math.floor(P.x/T)-2; const s=surfaceY(x); tset(x,s-1,84); addItem('benzin',1); fuelGen7(x,s-1); G.msgs=[]; }); await log('labor_mit_strom',()=>nearStation('labor')); await shot('magie_labor',400);
   await ev(()=>{ G.time=0.3; }); }
 if(has('acc')){ await go(); await ev(()=>{ for(const id of ['bastelhaube','funkenkittel','kabelhose','kupferspule','funkenring','aluhut','sternenumhang']) addItem(id,1); const P=G.player; for(const id of ['bastelhaube','funkenkittel','kabelhose','kupferspule','funkenring','aluhut']){ const i=P.inv.findIndex(s=>s&&s.id===id); equipItem(i); } P.sick=3; G.msgs=[]; });
   await log('equip',()=>({eq:G.player.equip,sets:setsOn8().map(s=>s.n),ms:magStats8(),femax:feMax8()}));
   await shot('zubehoer_hud',500); await ev(()=>{ UI.open('inv'); }); await shot('zubehoer_inventar',700);
   await p.tap('[data-buff]').catch(()=>{}); await ev(()=>UI.close&&UI.close()); await shot('zubehoer_buff_tipp',400); }
 if(has('tv')){ await go(await ev(()=>{ for(let i=0;i<1400;i++){ const x=G.w.spawn.x+((i%2)?1:-1)*(30+Math.floor(i/2)*3); if(x<40||x>G.w.W-40) continue; const s0=surfaceY(x); let ok=true; for(let k=-18;k<=12;k++){ const s=surfaceY(x+k); if(Math.abs(s-s0)>1||TILES[tget(x+k,s-2)].s||TILES[tget(x+k,s-4)].s||tget(x+k,s)===5||(TILES[tget(x+k,s-1)].s)){ ok=false; break; } if(G.w.feat.houses.some(h=>x+k>=h.x0-2&&x+k<=h.x1+2)) { ok=false; break; } } if(ok) return x-3; } return G.w.spawn.x-60; })); await ev(()=>{ G.time=0.45; const P=G.player; const x=Math.floor(P.x/T)+3; const s=surfaceY(x); tset(x,s-1,87); tset(x+2,surfaceY(x+2)-1,84); addItem('benzin',2); fuelGen7(x+2,surfaceY(x+2)-1); P.x=(x+7)*T; P.y=(surfaceY(x+7)-3)*T; P.vx=P.vy=0; G.cam.x=P.x-G.VW/2-4*T; G.cam.y=P.y-G.VH/2; G.msgs=[]; });
   await log('tvs',()=>[tvs8().map(v=>[v.x,v.y,v.on,tvOn8(v)]),G.player.x/T|0,G.player.y/T|0,G.cam.x/T|0,G.cam.y/T|0,G.w.W,G.w.H]);
   await ev(()=>{ const v=tvs8()[0]; for(let i=0;i<3;i++){ const x=v.x-12-i*2; const z=makeMob('schlurfer',x,surfaceY(x)-1,{}); z.sleep=false; G.ents.push(z); } });
   const d0=await ev(()=>{ const v=tvs8()[0]; return G.ents.filter(e=>e.kind==='mob').map(e=>Math.round(e.x/T-v.x)); }); await p.waitForTimeout(6000);
   const d1=await ev(()=>{ const v=tvs8()[0]; return G.ents.filter(e=>e.kind==='mob').map(e=>Math.round(e.x/T-v.x)); }); console.log('koeder',JSON.stringify([d0,d1]));
   await ev(()=>{ G.msgs=[]; UI.msgs&&UI.msgs(); }); await shot('tv_koeder',100);
   await ev(()=>{ G.drops=[]; for(const [id,n] of MOBS.tvzombie.drop) addItem(id,n); }); await log('tvloot',()=>MOBS.tvzombie.drop.map(d=>ITEMS[d[0]].n));
   await ev(()=>{ const P=G.player; const x=Math.floor(P.x/T)+4; tset(x,surfaceY(x)-1,86); interactAt(x,surfaceY(x)-1); }); await log('gen2',()=>G.w.feat.gens.map(g=>[g.big||false,g.fuel]));
   await ev(()=>{ G.ents=G.ents.filter(e=>e.kind!=='mob'); const P=G.player; const i=P.inv.findIndex(s=>s&&s.id==='fernbedienung'); const t=P.inv[0]; P.inv[0]=P.inv[i]; P.inv[i]=t; P.sel=0; const x=Math.floor(P.x/T)+9; const z=makeMob('schlurfer',x,surfaceY(x)-1,{}); z.sleep=false; G.ents.push(z); G.msgs=[]; });
   await ev(()=>{ G.player.cd=0; useHeld(0.016,null,null,true); }); await p.waitForTimeout(150); await ev(()=>{ G.player.cd=0; useHeld(0.016,null,null,true); }); await shot('tv_radiowellen',90); await log('proj',()=>G.proj.map(q=>q.tv||q.type)); }
 if(has('boss')){ await go(); await ev(()=>{ G.time=0.582; G.day=7; G.flags={}; G.bloodmoon=false; }); await p.waitForTimeout(1500); await log('bm',()=>[G.bloodmoon,hour()]);
   await ev(()=>{ const P=G.player; const x=Math.floor(P.x/T)+3; const s=surfaceY(x); addItem('benzin',2); tset(x,s-1,84); fuelGen7(x,s-1); G.flags.tvGenAt-=2.1; });
   await p.waitForTimeout(2500); await log('boss',()=>G.boss&&[G.boss.t,G.boss.hp]);
   await ev(()=>{ G.time=0.955; }); await p.waitForTimeout(3000); await log('nacht_bleibt',()=>[hour().toFixed(2),isNight(),V08.bossNight,G.bloodmoon]); await ev(()=>{ G.msgs=[]; UI.msgs(); const b=G.boss; if(b){ b.x=G.player.x+8*T; } }); await shot('boss_blutmond_nacht',600);
   await ev(()=>{ const b=G.boss; if(b) hurtMob(b,99999,G.player,10); }); await p.waitForTimeout(2500); await log('nach_sieg',()=>[hour().toFixed(2),isNight(),G.bloodmoon]); await shot('boss_morgen',200); }
 if(has('bmusic')){ for(const bb of ['wueste','schnee','stadt']){ const x=await ev(bb=>{ const s=G.w.feat.biomes.find(o=>o.b===bb); return s?Math.round((s.x0+s.x1)/2):null; },bb); if(x==null) continue; await go(x); await ev(()=>{ G.time=0.3; G.fightT=0; G.combatT=0; G.boss=null; G.bloodmoon=false; }); await p.waitForTimeout(800); await log('musik_'+bb,()=>[SND.mode,biomeAt(Math.floor(G.player.x/T))]); } }
 console.log('errs',errs.slice(0,10)); await b.close(); })();
