const fs=require('fs');
module.exports=async()=>{ await startGame(); await p.waitForTimeout(4000);
 const r=await ev(()=>({npcs:Object.keys(NPCS).map(k=>[k,NPCS[k].n,!!(ART.port&&ART.port[k])]),ports:Object.keys(ART.port||{}).filter(k=>/^[a-z_]+$/.test(k)).slice(0,40),pl:ART.port.player}));
 fs.writeFileSync('/tmp/v25/port_player.txt',r.pl||''); console.log('NPCS',JSON.stringify(r.npcs)); console.log('PORTS',r.ports.join(' ')); };
