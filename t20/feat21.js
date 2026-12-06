const S='/workspace/lifetime/shots/v21/';
module.exports=async()=>{ await startGame();
 await log('sfx',()=>['horn','magic','place','pick','roar','level','click'].filter(n=>!SFX[n]));
 await log('pump',()=>{ let n=0; for(let i=0;i<G.w.tiles.length;i++) if(G.w.tiles[i]===236) n++; return n; });
 // Malen
 await ev(()=>{ const P=G.player; const x=Math.floor(P.x/T); addItem('pinsel21',1); addItem('walze21',1); addItem('farbe21_rot',50); addItem('farbe21_blau',50); G.player.inv.forEach((s,i)=>{ if(s&&s.id==='pinsel21'){ const h=G.player.inv[0]; G.player.inv[0]=s; G.player.inv[i]=h; } }); G.player.sel=0; G.time=0.3; });
 await log('paint',()=>{ const P=G.player; const tx=Math.floor((P.x+P.w/2)/T), ty=Math.floor((P.y+P.h)/T); let n=0; for(let dx=-4;dx<=4;dx++)for(let dy=0;dy<3;dy++){ V21.pcd=0; useHeld(0.016,(tx+dx)*T+8,(ty+dy)*T+8,true); } const a=G.w.paint21; for(let i=0;i<a.length;i++) if(a[i]) n++; return n; });
 await p.waitForTimeout(800); await p.screenshot({path:S+'farbe.png'});
 // Bestiarium
 await ev(()=>{ for(const t of ['schlurfer','knochenwache','mumie','kuh','fleischberg','echsenkrieger']) for(let i=0;i<4;i++) best21add(t); UI.open('inv'); UI.tab='best'; UI.renderPanel(); });
 await p.waitForTimeout(700); await p.screenshot({path:S+'bestiarium.png'});
 await ev(()=>UI.close());
 // Kürbismond
 await ev(()=>{ G.time=0.62; addItem('kuerbismedaillon21',1); summon('kuerbismedaillon21'); });
 await p.waitForTimeout(6000); await log('moon',()=>({m:G.moon21,n:G.ents.filter(e=>e.moon21).map(e=>e.t)}));
 await ev(()=>{ for(const e of G.ents.filter(e=>e.moon21)) killMob(e); });
 await p.waitForTimeout(2500); await p.screenshot({path:S+'kuerbismond.png'});
 await ev(()=>{ G.moon21.wave=8; G.moon21.pts=999; const e=G.ents.find(e=>e.moon21&&!e.dead); if(e) killMob(e); else endMoon21(true); });
 await p.waitForTimeout(1500); await log('moonend',()=>G.moon21);
 await ev(()=>{ startMoon21('frost'); }); await p.waitForTimeout(7000); await p.screenshot({path:S+'frostmond.png'}); await ev(()=>endMoon21(false));
 // Hardmode
 await ev(()=>{ startHard21(); }); await p.waitForTimeout(1500);
 await log('hard',()=>{ const c={}; for(const t of G.w.tiles) if(t>=233&&t<=235) c[t]=(c[t]||0)+1; return c; });
 await log('gate',()=>{ addItem('eisenhacke',1); const P=G.player; const tx=Math.floor((P.x+P.w/2)/T), ty=Math.floor((P.y+P.h)/T)+1; tset(tx,ty,235); G.player.inv[0]={id:'eisenhacke',n:1}; G.player.sel=0; const r=mineTick(tx,ty,0.5); return [r,tget(tx,ty)]; });
 await p.screenshot({path:S+'hardmode.png'});
 await ev(()=>{ G.time=0.3; UI.open('map'); }); await p.waitForTimeout(700); await p.screenshot({path:S+'karte.png'}); await ev(()=>UI.close());
};
