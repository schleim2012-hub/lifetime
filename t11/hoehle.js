module.exports=async()=>{ await startGame(); const x0=await flatX();
 await ev(x0=>{ const w=G.w; const s=w.sky[x0]; for(let x=x0-6;x<=x0+6;x++) for(let y=s+10;y<s+14;y++){ tset(x,y,0); bset(x,y,0); } const P=G.player; P.x=x0*T; P.y=(s+11)*T; P.vx=P.vy=0; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.player.inv[2]={id:'fackel',n:5}; G.player.hot=2; },x0);
 await shot('hoehle_check',900); };
