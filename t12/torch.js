module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x);
 console.log(await ev(()=>{ const P=G.player; const o=[]; const tx=Math.floor((P.x+P.w/2)/T)+1, ty=Math.floor((P.y+P.h-1)/T);
  const ids=[21,95,57,58,59,60,72,96,97,98,99,100,170,171,172,173,174,19,20,152,177,26,69,92,28,90]; P.inv[0]={id:'steinspitzhacke',n:1}; if(!ITEMS.steinspitzhacke) P.inv[0]={id:Object.keys(ITEMS).find(k=>ITEMS[k].tool&&ITEMS[k].tool.pick),n:1}; P.hot=0; P.dir=1;
  for(const t of ids){ if(!TILES[t]) { o.push(t+':?'); continue; } for(let yy=ty-4;yy<=ty;yy++) for(let xx=tx-1;xx<=tx+4;xx++){ G.w.tiles[yy*G.w.W+xx]=0; } 
   const id=Object.keys(ITEMS).find(k=>ITEMS[k].tile===t); try{ if(FURN9[t]) putF11(t,tx+1,ty); else tset(tx+1,ty,t); }catch(e){ tset(tx+1,ty,t); }
   let r='', ok=false; for(let i=0;i<400&&!ok;i++){ G.mineT&&0; try{ mineTick(tx+1,ty,0.05); }catch(e){ r='ERR '+e.message; break; } let tt=tget(tx+1,ty); if(tt===0||tt!==t&&!(LAMP9[t]===tt||LAMPOFF9[t]===tt)) ok=true; }
   o.push(t+'('+TILES[t].n+',tool='+TILES[t].tool+'):'+(ok?'abbaubar':'NICHT '+r)); }
  return o.join('\n'); })); };
