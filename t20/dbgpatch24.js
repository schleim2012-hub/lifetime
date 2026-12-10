module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await p.waitForTimeout(2500);
 console.log(await ev(()=>{ UI.close(); const P=G.player, w=G.w; const tx=Math.floor((P.x)/T), ty=Math.floor((P.y+P.h)/T); const L=[]; const W=w.W||w.w;
  for(let y=ty-1;y<ty+12;y++){ let s=(y-ty+'').padStart(3)+' '; for(let x=tx-16;x<tx+16;x++){ const t=tget(x,y); const wl=typeof wget==='function'?wget(x,y):0; s+=t===0?(wl?'w':'.'):(t<10?t:String.fromCharCode(55+Math.min(t,90)%36)); } L.push(s); }
  const ex=[]; for(let y=ty;y<ty+12;y++) for(let x=tx-16;x<tx+16;x++){ const t=tget(x,y); if(t===0) ex.push([x-tx,y-ty,typeof wget==='function'?wget(x,y):null,typeof bget==='function'?bget(x,y):null]); }
  return L.join('\n')+'\nkeys:'+Object.keys(w).join(',')+'\nair:'+JSON.stringify(ex.slice(0,12)); }));
};
