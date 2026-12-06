module.exports=async()=>{
 await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); const x=await flatX(); await go(x);
 const r=await ev(()=>{ const P=G.player; const x0=Math.floor(P.x/T), s=surfaceY(x0); const L=(x,y,c)=>sset20(x,y,sget20(x,y)|(1<<c));
  for(let a=-12;a<=48;a++) for(let b=1;b<=8;b++) tset(x0+a,s-b,0);
  for(let a=-12;a<=48;a++) bset&&bset(x0+a,s-4,0);
  // Rot: Knopf -> Tür, Fackel, Pfeilfalle, Statue, Logiklampe
  tset(x0+3,s-2,216); for(let a=3;a<=22;a++) L(x0+a,s-3,0); L(x0+3,s-2,0);
  for(let b=1;b<=3;b++) tset(x0+8,s-b,19); L(x0+8,s-3,0);
  tset(x0+11,s-2,21); L(x0+11,s-2,0);
  tset(x0+14,s-1,199); G.w.feat.sig20d=G.w.feat.sig20d||{}; G.w.feat.sig20d[(x0+14)+','+(s-1)]=1; L(x0+14,s-2,0); L(x0+14,s-1,0);
  tset(x0+22,s-1,203); L(x0+22,s-2,0); L(x0+22,s-1,0);
  tset(x0+17,s-2,209); tset(x0+17,s-1,211); L(x0+17,s-2,0);
  // Blau: Gatter -> Sprengstoff
  for(let a=17;a<=30;a++) L(x0+a,s-1,1); tset(x0+30,s-1,202); tset(x0+31,s-1,202); tset(x0+29,s-1,202);
  // Gelb: Taktgeber 1 s -> Flammenfalle, Speerfalle
  tset(x0+36,s-3,192); for(let b=1;b<=3;b++) L(x0+36,s-b,3); for(let a=33;a<=40;a++) L(x0+a,s-1,3); tset(x0+34,s-1,201); G.w.feat.sig20d[(x0+34)+','+(s-1)]=-1; tset(x0+40,s-1,200); G.w.feat.sig20d[(x0+40)+','+(s-1)]=1;
  // Förderband
  for(let a=-10;a<=-4;a++) tset(x0+a,s,207);
  const m=makeMob('schlurfer',x0+18,s-1); G.ents.push(m);
  P.x=(x0+2)*T; P.y=(s-1)*T-P.h+T; P.inv[P.sel]={id:'zange0_20',n:1}; UI.refreshHot(); G.time=0.35; G.cam.x=P.x-G.VW/2+180; SIG20.dirty=true;
  window.__w={x0,s}; return {x0,s,hp:m.hp}; });
 console.log('setup',JSON.stringify(r)); await p.waitForTimeout(900); await shot('kabel_ansicht');
 const r2=await ev(()=>{ const {x0,s}=window.__w; const before={door:tget(x0+8,s-1),torch:tget(x0+11,s-2),lamp:tget(x0+17,s-2),proj:G.proj.length};
   interactAt(x0+3,s-2); return {before,after:{door:tget(x0+8,s-1),torch:tget(x0+11,s-2),lamp:tget(x0+17,s-2),proj:G.proj.length,statue:G.ents.filter(e=>e.statue20).length,gate:G.w.feat.sig20g,ign:SIG20.ign.length}}; });
 console.log('press',JSON.stringify(r2)); await p.waitForTimeout(120); await shot('kabel_ausgeloest');
 await p.waitForTimeout(600);
 console.log('later',JSON.stringify(await ev(()=>{ const {x0,s}=window.__w; return {tnt:[tget(x0+29,s-1),tget(x0+30,s-1),tget(x0+31,s-1)],jets:SIG20.jets.length,spears:SIG20.spears.length,hp:G.player.hp}; })));
 await ev(()=>{ const {x0,s}=window.__w; const P=G.player; P.inv[P.sel]={id:'zange3_20',n:1}; P.x=(x0+36)*T; G.cam.x=P.x-G.VW/2; }); await p.waitForTimeout(500); await shot('kabel_fallen');
 // Förderband
 const b=await ev(async()=>{ const {x0,s}=window.__w; const P=G.player; P.x=(x0-9)*T; P.y=(s-1)*T-P.h+T; P.vx=0; const a=P.x; await new Promise(r=>setTimeout(r,1000)); return {moved:P.x-a}; }); console.log('band',JSON.stringify(b));
 // Speichern/Laden
 console.log('save',JSON.stringify(await ev(()=>{ saveGame(true); const n=G.w.sig20.reduce((a,v)=>a+(v?1:0),0); loadGame(); return {before:n,after:G.w.sig20.reduce((a,v)=>a+(v?1:0),0)}; })));
};
