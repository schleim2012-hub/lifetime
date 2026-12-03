module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x);
 const list=process.env.LINE||'schlurfer,schwester,brandmeister,kotzer,fettsack,kriecher,spinne,hund,geier,bulle,kreischerin,bauarbeiter,soldat,clown,springer,rammbock,brocken,mantelmann,saegesepp,hinterwaeldler,schlaeger,kannibale,doppelkopf,armige,spinnenfrau,hippie,mini_affe,mini_clown,mini_mumie,mini_slasher,mini_vampir,nurse';
 const L=list.split(','); const per=8;
 for(let pg=0;pg*per<L.length;pg++){ await ev(([L,pg,per])=>{ const P=G.player; const cx=Math.floor((P.x+P.w/2)/T); const s=surfaceY(cx); G.ents=G.ents.filter(e=>e.kind!=='mob'); for(let xx=cx-20;xx<=cx+20;xx++){ for(let y=s-20;y<s;y++) G.w.tiles[y*G.w.W+xx]=0; if(G.w.feat.tree10) delete G.w.feat.tree10[xx]; updSky(xx); }
   L.slice(pg*per,pg*per+per).forEach((t,i)=>{ const e=makeMob(t,cx-14+i*4,s-1); e.sleep=true; e.dir=1; G.ents.push(e); }); P.x=(cx+18)*T; G.time=0.3; G.cam.x=(cx-16)*T; },[L,pg,per]);
  await p.waitForTimeout(700); await ev(()=>{ G.paused=true; G.cam.x=G.ents.filter(e=>e.kind==='mob')[0].x-30; render(); }); await shot('lineup_'+(process.env.LTAG||'alt')+pg,0); await ev(()=>{ G.paused=false; }); }
};
