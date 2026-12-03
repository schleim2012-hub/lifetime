module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(800);
 const r=await ev(()=>{ const out=[]; const f=G.w.feat||{}; for(const k in f){ const v=f[k]; if(Array.isArray(v)) out.push(k+':'+v.length); } const P=G.player; const d=(f.deco||[]).filter(o=>Math.abs(o.x-P.x)<600).map(o=>o.k+'@'+Math.round(o.x/T)+','+Math.round(o.y/T)+' surf'+surfaceY(Math.floor(o.x/T))); return out.join(' ')+' || '+d.join(' ')+' | P '+Math.round(P.x/T)+','+Math.round(P.y/T); }); console.log(r);
 await shot('probe_b',0);
 // Ebenen einzeln abschalten
 const names=await ev(()=>Object.keys(window).filter(k=>/^draw/i.test(k)&&typeof window[k]==='function').join(',')); console.log(names);
};
