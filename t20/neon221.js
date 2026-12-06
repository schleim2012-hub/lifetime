const S='/workspace/lifetime/shots/v221/'; require('fs').mkdirSync(S,{recursive:true});
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='mittel'; }); await startGame();
 const tp=async(f)=>{ await ev(f); await p.waitForTimeout(1500); };
 const pair=async(n)=>{ await ev(()=>{ NEON221.on=false; NEON221.t=-9; }); await p.waitForTimeout(400); await p.screenshot({path:S+n+'_aus.png'}); await ev(()=>{ NEON221.on=true; NEON221.t=-9; }); await p.waitForTimeout(700); await p.screenshot({path:S+n+'.png'}); };
 const place=`(x)=>{ const P=G.player; P.x=x*T; P.y=(groundY21(x)-3)*T; P.vx=P.vy=0; G.ents=G.ents.filter(e=>e.kind!=='mob'); G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.msgs=[]; G.flags.farMsg=true; }`;
 await ev(`window.__pl=${place}`);
 // Stadt bei Nacht
 await tp(()=>{ G.time=0.9; const c=G.w.feat.city; let x=c&&(c.x!=null?c.x:c.x0!=null?Math.round((c.x0+c.x1)/2):null); if(x==null){ for(let i=0;i<G.w.W;i+=20) if(biomeAt(i)==='stadt'){ x=i+60; break; } } __pl(x); });
 await log('stadt',()=>({x:Math.round(G.player.x/T),b:biomeAt(Math.round(G.player.x/T)),pts:NEON221.pts.length}));
 await pair('nacht_stadt');
 // Wald mit Glühwürmchen
 await tp(()=>{ let x=null; for(let i=G.w.spawn.x;i<G.w.W-50;i+=10) if(biomeAt(i)==='wald'&&biomeAt(i+30)==='wald'){ x=i+15; break; } __pl(x||G.w.spawn.x); });
 await p.waitForTimeout(1500); await log('wald',()=>({ff:NEON221.ff.length,b:biomeAt(Math.round(G.player.x/T))})); await pair('nacht_wald');
 // Höhle mit Erzen (Hardmode-Erze einsetzen, sichtbar freiliegend)
 await tp(()=>{ startHard21(); const P=G.player; const x=Math.floor(P.x/T); for(let y=groundY21(x)+30;y<G.w.H-60;y++){ if(tget(x,y)===0&&tget(x,y-1)===0&&tget(x,y-2)===0&&TILES[tget(x,y+1)].s){ P.x=x*T; P.y=(y-2)*T; break; } } G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.ents=G.ents.filter(e=>e.kind!=='mob');
   const px=Math.floor(P.x/T), py=Math.floor(P.y/T); let k=0; for(let dy=-8;dy<=8;dy++) for(let dx=-20;dx<=20;dx++){ const t=tget(px+dx,py+dy); if(t&&TILES[t].s&&NATURAL.has(t)&&exposed221(px+dx,py+dy)&&Math.random()<0.12){ tset(px+dx,py+dy,[233,234,235,40,240][k++%5]); } } try{ clearChunks20(); }catch(e){} });
 await p.waitForTimeout(800); await pair('nacht_hoehle');
 // Heiligtum bei Nacht
 await tp(()=>{ const h=G.w.feat.hall22; if(h) __pl(Math.round((h.x0+h.x1)/2)); G.time=0.9; });
 await p.waitForTimeout(1500); await pair('nacht_heiligtum');
 // Kabelansicht
 await tp(()=>{ __pl(G.w.spawn.x+40); const P=G.player; const x0=Math.floor(P.x/T)-8, y0=Math.floor(P.y/T)-2; for(let i=0;i<16;i++){ wset(x0+i,y0,1); sset20(x0+i,y0+3,1|2); } tset(x0+16,y0+3,184); tset(x0-1,y0,173); const id=Object.keys(ITEMS).find(k=>ITEMS[k].wire9); if(id){ P.inv[P.sel]={id,n:50}; UI.refreshHot(); } try{ clearChunks20(); }catch(e){} });
 await pair('nacht_kabel');
 // Bosskampf bei Nacht (Glotzzwillinge)
 await tp(()=>{ __pl(G.w.spawn.x+60); G.time=0.9; const P=G.player; P.inv[P.sel]={id:'mechauge22',n:1}; UI.refreshHot(); hurtPlayer=function(){}; useHeld(0.1,null,null,true); });
 await p.waitForTimeout(5000); await p.screenshot({path:S+'nacht_boss.png'});
 // Leistung: Neon an/aus
 const fps=async()=>ev(()=>new Promise(res=>{ const a=[]; let l=performance.now(); const f=()=>{ const n=performance.now(); a.push(n-l); l=n; if(a.length<120) requestAnimationFrame(f); else { a.sort((x,y)=>x-y); res({avg:+(a.reduce((s,x)=>s+x,0)/a.length).toFixed(1),p95:+a[114].toFixed(1)}); } }; requestAnimationFrame(f); }));
 await ev(()=>{ G.ents=G.ents.filter(e=>e.kind!=='mob'||!MOBS[e.t].boss); G.boss=null; G.mp22=[]; });
 await tp(()=>{ const c=G.w.feat.city; let x=null; for(let i=0;i<G.w.W;i+=20) if(biomeAt(i)==='stadt'){ x=i+60; break; } __pl(x); });
 await ev(()=>{ NEON221.on=false; }); const off=await fps(); await ev(()=>{ NEON221.on=true; }); const on=await fps(); console.log('fps',JSON.stringify({off,on}));
 // Tag: Neon muss praktisch unsichtbar sein
 await ev(()=>{ G.time=0.35; }); await p.waitForTimeout(800); await p.screenshot({path:S+'tag_stadt.png'});
 // Wolkenlabor (Skyblock)
 await ev(()=>{ NG20.mode='sky'; }); await startGame(); await ev(()=>{ G.flags.farMsg=true; const L=G.w.feat.sky20.lab; const P=G.player; P.x=(L.x+2)*T; P.y=(L.y)*T-P.h+T; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.time=0.9; }); await p.waitForTimeout(2500); await pair('nacht_wolkenlabor'); await ev(()=>{ NG20.mode='normal'; }); };
