module.exports=async()=>{ const tag=process.env.TAG||'nachher'; const S='../v201/';
 await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame();
 const r=await ev(()=>{ const k=G.ents.find(e=>e.t==='kuhfrau'); const P=G.player; const sp=G.w.spawn; const tx=k?Math.round((k.x/T+sp.x)/2):sp.x; P.x=(k?k.x/T-3:sp.x)*T; P.y=(surfaceY(P.x/T|0)-3)*T; P.vx=P.vy=0; G.time=0.3; G.msgs=[]; return JSON.stringify({k:k?[k.x/T|0,k.y/T|0]:null,spawn:[sp.x,sp.y]}); }); console.log('hof',r);
 await p.waitForTimeout(1800); await shot(S+tag+'_hof_tag');
 await ev(()=>{ G.time=0.76; G.msgs=[]; }); await p.waitForTimeout(1500); await shot(S+tag+'_hof_abend');
 await ev(()=>{ G.time=0.95; G.msgs=[]; }); await p.waitForTimeout(1500); await shot(S+tag+'_hof_nacht');
 // Wrack (Absturzstelle = Spawn)
 await ev(()=>{ const P=G.player, sp=G.w.spawn; P.x=sp.x*T; P.y=(surfaceY(sp.x)-3)*T; P.vx=P.vy=0; G.time=0.3; G.msgs=[]; }); await p.waitForTimeout(1800); await shot(S+tag+'_wrack_tag');
 // Graben: Loch unter der Graskante
 await ev(()=>{ const P=G.player; const cx=Math.floor(P.x/T)+4, s=surfaceY(cx); for(let y=s;y<s+5;y++) for(let x=cx;x<cx+3;x++) tset(x,y,0); P.x=(cx+1)*T; P.y=(s+2)*T; P.vx=P.vy=0; G.msgs=[]; }); await p.waitForTimeout(1500); await shot(S+tag+'_graben');
 // Höhle
 await ev(()=>{ const P=G.player; const cx=Math.floor(P.x/T), cy=surfaceY(cx)+40; for(let a=-22;a<=22;a++)for(let b=-6;b<=5;b++){ if((a*a)/484+(b*b)/36<1) tset(cx+a,cy+b,0); } tset(cx-8,cy+2,21); tset(cx+9,cy+1,21); P.x=cx*T; P.y=(cy+2)*T; P.vx=P.vy=0; G.msgs=[]; });
 await p.waitForTimeout(1800); await shot(S+tag+'_hoehle');
};
