module.exports=async()=>{ await startGame();
 await log('tiles',()=>Object.entries(TILES).filter(([k,d])=>d&&(d.light||/erz|kristall|fenster|glas|schild|neon|lampe|laterne|fackel|kabel|draht|leitung|labor|ampel/i.test(d.n||''))).map(([k,d])=>k+':'+d.n+(d.light?'*'+(d.light+'').slice(0,4):'')).join(' | '));
 await log('wfeat',()=>({keys:Object.keys(G.w).filter(k=>!['tiles','bg'].includes(k)),wire:Object.keys(G.w).filter(k=>/wire|kabel|sig/i.test(k)),feat:Object.keys(G.w.feat)}));
 await log('glob',()=>Object.keys(window).filter(k=>/WIRE|SIG|wire|FLY|fly10|gluehw|LAB/i.test(k)).slice(0,30)); };
