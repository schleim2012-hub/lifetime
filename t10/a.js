module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(800);
 await ev(()=>{ const P=G.player; const cx=Math.floor((P.x+P.w/2)/T); const s=surfaceY(cx); P.inv[P.sel]={id:'steinhacke',n:1}; window._t=[cx+2,s]; G.time=0.3;
   const sp=(t,dx,o)=>{ const e=makeMob(t,cx+dx,surfaceY(cx+dx)-1,o); G.ents.push(e); return e; };
   sp('kuh',-6); sp('schaf',-9); sp('schwein',5); sp('huhn',7); const b=sp('kuh',-4); b.baby10=true; sp('hase',9); sp('eichhorn',10); sp('vogel',-11); sp('falter',4); sp('frosch10',-12);
   for(const [n,dx] of [['kalle',-15],['gerda',-17],['brems',12],['mecki',14],['uschi',16],['willi',-19],['funker',18],['rudi',20],['doris',-21]]){ const e=makeNPC(n,cx+dx,surfaceY(cx+dx)-1); G.ents.push(e); } });
 // Schwung-Animation in Einzelbildern
 for(let i=0;i<4;i++){ await ev(()=>{ const [tx,ty]=window._t; G.mineT={x:tx,y:ty,p:0.3,snd:1}; G.player.attackT=0.2; V10.swOn=true; V10.sw=0.06+0.075*window._i; },null); await ev(i=>{ window._i=i; V10.sw=0.02+0.075*i; V10.swOn=true; G.mineT={x:window._t[0],y:window._t[1],p:0.3,snd:1}; G.player.attackT=0.2; G.paused=true; render(); },i); await p.screenshot({path:'/tmp/sw'+i+'.png',clip:{x:330,y:120,width:120,height:110}}); }
 await ev(()=>{ G.paused=false; }); await p.waitForTimeout(1500);
 await shot('tiere_npcs',0);
 await ev(()=>{ G.cam.x-=300; }); 
};
