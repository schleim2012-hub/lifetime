module.exports=async()=>{ await startGame(); await p.waitForTimeout(+(process.env.W||7000));
 const r=await p.evaluate(()=>{ const ids=new Set(Object.keys(ITEMS)); const rec=[]; for(const rc of RECIPES){ rec.push(rc.o); for(const k in (rc.i||{})) rec.push(k); }
  const noitem=rec.filter(x=>!ITEMS[x]); const bad=[...ids].filter(id=>typeof iconBlank111==='function'?iconBlank111(id):!GFX.iconURL[id]);
  const plain=[...ids].filter(id=>{ const d=ITEMS[id]; return d.type!=='block'&&d.type!=='wall'&&!d.ic&&(typeof ICOFIX111!=='undefined'&&ICOFIX111.fixed.includes(id)); });
  return {items:ids.size,recipes:RECIPES.length,noitem,bad,fixed:typeof ICOFIX111!=='undefined'?ICOFIX111.fixed:null,plain}; });
 console.log(JSON.stringify(r)); };
