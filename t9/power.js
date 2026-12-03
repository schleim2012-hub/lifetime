module.exports=async()=>{ await startGame(); const x0=await flatX(); await go(x0+8);
 const r=await ev(x0=>{ const s=surfaceY(x0); const P=G.player; const o={};
  for(let x=x0-8;x<=x0+30;x++){ for(let y=s-8;y<s;y++) tset(x,y,0); tset(x,s,3); } G.ents=G.ents.filter(e=>e.kind!=='mob');
  const put=(id,x,y)=>{ P.inv[0]={id,n:1}; P.sel=0; P.x=(x+1)*T; P.y=(s-6)*T; return placeAt(x,y); };
  o.amb=put('amboss',x0-6,s-1);
  o.gen=put('generator2',x0,s-1); o.sol=put('solar',x0+3,s-1); o.bat=put('batteriebank',x0+6,s-1); o.sw=put('schalter',x0+9,s-1); o.tur=put('geschuetz',x0+12,s-1); o.sg=put('schrotgeschuetz',x0+14,s-1); o.zaun=put('elektrozaun',x0+16,s-1); o.kl=put('klingenfalle',x0+18,s-1); o.sp=put('scheinwerfer',x0+20,s-1); o.shield=put('schildgen',x0+22,s-1); o.mine=put('sprengfalle',x0+26,s-1); o.rel=put('relais',x0+24,s-3);
  for(let x=x0;x<=x0+24;x++) wset(x,s-1,1); wset(x0+24,s-2,1); wset(x0+24,s-3,1);
  const g=gens7().find(g=>g.x===x0&&g.y===s-1); o.g=!!g; if(g) g.fuel=1; o.sw2=tget(x0+9,s-1); P.x=(x0+9)*T; interactAt(x0+9,s-1); o.sw3=tget(x0+9,s-1);
  P.inv[0]={id:'muni',n:50}; P.x=(x0+12)*T; interactAt(x0+12,s-2); P.inv[0]={id:'schraubenschluessel',n:1}; P.inv[1]={id:'draht',n:10};
  P.x=(x0+12)*T; P.y=(s-3)*T; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; return o; },x0);
 console.log('place',JSON.stringify(r)); await p.waitForTimeout(800);
 await log('net',()=>{ const o={}; for(const k in PWR.nets) o[k]=PWR.nets[k]; return {nets:o,devs:PWR.devs.length,shields:PWR.shields.length,cover:!!shieldCover9(G.player.x/T|0,0)}; });
 await ev(x0=>{ const s=surfaceY(x0); const P=G.player; G.ents.push(makeMob('schlurfer',x0+19,s-2,{})); G.ents.push(makeMob('schlurfer',x0+26,s-2,{})); },x0).catch(e=>console.log('spawnerr',e.message));
 await p.waitForTimeout(1500); await shot('power_wire',100);
 await log('after',x0=>{ const s=surfaceY(x0); const f=G.w.feat; return {ammo:f.dev9[(x0+12)+','+(s-1)],mobs:G.ents.filter(e=>e.kind==='mob'&&!e.dead).map(e=>[e.t,Math.round(e.hp),e.stun9>0]),mine:tget(x0+26,s-1),spot:tget(x0+20,s-1),hud:document.getElementById('pow9').textContent}; },x0);
 // Schalter aus -> Geräte rechts davon ohne Strom
 await ev(x0=>{ const s=surfaceY(x0); G.player.x=(x0+9)*T; interactAt(x0+9,s-1); },x0); await p.waitForTimeout(600);
 await log('swoff',()=>{ const o={}; for(const k in PWR.nets){ const n=PWR.nets[k]; o[k]=[n.sup,n.use,n.ok]; } return o; });
 // Komet abfangen
 await ev(x0=>{ G.player.inv[0]={id:'hand',n:1}; },x0);
};
