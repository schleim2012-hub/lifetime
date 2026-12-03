module.exports=async()=>{ await startGame(); await p.waitForTimeout(2500);
 console.log(await ev(()=>{ const ks=['schlurfer','schwester','brandmeister','kotzer','fettsack','bulle','kreischerin','bauarbeiter','soldat','clown','springer','rammbock','mantelmann','saegesepp','hinterwaeldler','schlaeger','kannibale'];
  return ks.map(k=>{ const w=new Set(), a=new Set(); for(let i=0;i<8;i++) w.add(getSprite(k,'w'+i).cv); for(let i=0;i<4;i++) a.add(getSprite(k,'a'+i).cv); return k+':'+w.size+'/'+a.size; }).join(' ');
 }));
 // welche Frame-Codes nutzt das Spiel wirklich für Gegner?
 console.log(await ev(()=>{ const P=G.player; const e=makeMob('schlurfer',Math.floor(P.x/T)+4,Math.floor((P.y+P.h-1)/T)); G.ents.push(e); const seen=new Set(); const o=getSprite; getSprite=function(id,fr,r){ if(id==='schlurfer') seen.add(fr); return o.apply(this,arguments); }; window._seen=seen; return 'ok'; }));
 await p.waitForTimeout(4000); console.log(await ev(()=>[..._seen].sort().join(',')));
};
