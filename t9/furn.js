module.exports=async()=>{ await startGame(); const x0=await flatX(); await go(x0+14);
 const r=await ev(x0=>{ const s=surfaceY(x0); const out={};
  for(let x=x0-2;x<=x0+30;x++){ for(let y=s-7;y<s;y++){ tset(x,y,0); bset(x,y,8); } tset(x,s-7,10); tset(x,s,10); }
  for(let y=s-6;y<s;y++){ tset(x0-2,y,10); tset(x0+30,y,10); }
  const put=(id,x,y)=>{ G.player.inv[0]={id,n:1}; G.player.sel=0; const P=G.player; P.x=x*T; P.y=(s-3)*T; return placeAt(x,y); };
  out.bett=put('bett',x0,s-1); out.tisch=put('tisch',x0+5,s-1); out.stuhl=put('stuhl',x0+8,s-1); out.kiste=put('kiste',x0+10,s-1); out.werkbank=put('werkbank',x0+13,s-1); out.amboss=put('amboss',x0+16,s-1);
  out.ofen=put('ofen',x0+19,s-1); out.uhr=put('uhr',x0+23,s-1); out.regal=put('regal',x0+25,s-1); out.sofa=put('sofa',x0+27,s-1);
  out.lat=put('laterne',x0+4,s-6); out.kron=put('kronleuchter',x0+11,s-6); out.bild=put('bild_mann',x0+1,s-5); out.bild2=put('bild_land',x0+17,s-5); out.karte=put('karte',x0+21,s-5);
  out.fackel=put('fackel',x0+9,s-1); out.walkie=put('walkie',x0+6,s-3);
  tset(x0+29,s-1,0); out.door=(()=>{ for(let k=1;k<=3;k++) tset(x0+29,s-k,19); return 1; })();
  out.fill=0; for(let x=x0;x<=x0+30;x++)for(let y=s-7;y<s;y++) if(tget(x,y)===88) out.fill++;
  const P=G.player; P.x=(x0+14)*T; P.y=(s-3)*T; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.time=0.3; return out; },x0);
 console.log('place',JSON.stringify(r)); await shot('furn_day',600);
 await ev(()=>{ G.time=0.85; }); await shot('furn_night',600);
 const t=await ev(x0=>{ const s=surfaceY(x0)+7; const o={}; const P=G.player; P.x=(x0+8)*T; P.y=(s-3)*T; interactAt(x0+8,s-2); o.sit=!!P.sit9; interactAt(x0+23,s-2); o.msg=G.msgs&&G.msgs.length; interactAt(x0+4,s-5); o.lampOff=tget(x0+4,s-6); interactAt(x0+4,s-5); o.lampOn=tget(x0+4,s-6);
   G.player.inv[0]={id:'spitzhacke',n:1}; breakTile(x0+2,s-2,true); o.bedGone=tget(x0,s-1); o.fillAfter=tget(x0+3,s-2); o.fi=findInteract(); return o; },x0);
 console.log('fn',JSON.stringify(t)); };
