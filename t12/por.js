module.exports=async()=>{ await startGame(); console.log(await ev(()=>{ const r=heroFrame9('stand',heroLook9(G.player)); return Object.prototype.toString.call(r)+' '+Object.keys(r).join(','); })); };
