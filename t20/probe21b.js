module.exports=async()=>{ await startGame();
 await log('feat',()=>Object.entries(G.w.feat).map(([k,v])=>k+':'+(Array.isArray(v)?'A'+v.length+JSON.stringify(v[0]||'').slice(0,80):typeof v==='object'&&v?JSON.stringify(v).slice(0,80):String(v).slice(0,30))));
};
