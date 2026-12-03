module.exports=async()=>{ await startGame(); await p.waitForTimeout(2500);
 console.log(await ev(()=>['steinaxt','akku','kies','beutel11','angel','akte1','solarlampe11'].map(i=>i+'='+String(GFX.iconURL[i]).slice(0,40)+' ic='+ITEMS[i].ic+' t='+ITEMS[i].tile).join('\n'))); };
