module.exports=async()=>{ await startGame();
 await log('ov',()=>{ const f=G.w.feat; const out=[]; for(const s of f.str21){ for(const [k,v] of Object.entries(f)){ const arr=Array.isArray(v)?v:(v&&typeof v==='object'?[v]:[]); for(const o of arr){ if(!o||typeof o!=='object') continue; const a=o.x0!=null?o.x0:(o.x!=null&&o.x<G.w.W?o.x-5:null); const b=o.x1!=null?o.x1:(a!=null?a+10:null); if(a==null) continue; if(b>s.x0&&a<s.x1&&k!=='biomes'&&k!=='str21') out.push(s.k+'~'+k+':'+JSON.stringify(o).slice(0,70)); } } } return out.slice(0,30); });
};
