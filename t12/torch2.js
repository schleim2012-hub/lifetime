module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(500);
 for(const [lab,t,dy,dx] of [['Fackel neben Kopf',21,1,1],['Fackel Fußhöhe',21,0,1],['Fackel 2 weiter',21,1,2],['Laterne',60,0,1],['Tür',19,0,1],['Solarlampe',170,0,1]]){
  const r0=await ev(([t,dy,dx])=>{ const P=G.player; P.dir=1; P.inv[0]={id:'spitzhacke',n:1}; if(!ITEMS.spitzhacke) P.inv[0]={id:Object.keys(ITEMS).find(k=>ITEMS[k].tool&&ITEMS[k].tool.pick),n:1}; P.sel=0;
   const tx=Math.floor((P.x+P.w/2)/T)+dx, ty=Math.floor((P.y+P.h-1)/T)-dy; for(let yy=ty-3;yy<=ty+dy;yy++) for(let xx=tx-dx+1;xx<=tx+2;xx++) if(yy<Math.floor((P.y+P.h-1)/T)+1) G.w.tiles[yy*G.w.W+xx]=0; if(FURN9[t]) putF11(t,tx,ty); else tset(tx,ty,t); window._tt=[tx,ty,t]; G.ents=G.ents.filter(e=>e.kind!=='mob'); INPUT.act=true; INPUT.actFresh=true; return heldItem(); },[t,dy,dx]);
  await p.waitForTimeout(3000); console.log(lab, r0, await ev(()=>{ INPUT.act=false; const [x,y,t]=_tt; const n=tget(x,y); return n===t?'NICHT abgebaut':'weg (jetzt '+n+')'; })); }
 // Tippen-halten auf Fackel
 const pos=await ev(()=>{ const P=G.player; const tx=Math.floor((P.x+P.w/2)/T)+1, ty=Math.floor((P.y+P.h-1)/T)-1; tset(tx,ty,21); const s={x:(tx*T+8-G.cam.x)*G.VW/G.VW,y:ty*T+8-G.cam.y}; const r=document.getElementById('c').getBoundingClientRect(); return {x:r.left+(tx*T+8-G.cam.x)*r.width/G.VW,y:r.top+(ty*T+8-G.cam.y)*r.height/G.VH,tx,ty}; });
 await p.touchscreen.tap(pos.x,pos.y); await p.waitForTimeout(300); console.log('tap', await ev(p=>tget(p.tx,p.ty),pos));
};
