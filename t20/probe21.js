module.exports=async()=>{ await startGame();
 await log('mobs',()=>Object.keys(MOBS).map(k=>k+(MOBS[k].boss?'*':'')+(MOBS[k].animal?'a':'')+(MOBS[k].npc?'n':'')).join(' '));
 await log('badrec',()=>RECIPES.filter(r=>!ITEMS[r.o]||Object.keys(r.i).some(k=>!ITEMS[k])).map(r=>r.o+':'+Object.keys(r.i).filter(k=>!ITEMS[k])));
 await log('badloot',()=>Object.entries(LOOT).flatMap(([k,l])=>l.filter(e=>!ITEMS[e[0]]).map(e=>k+':'+e[0])));
 await log('str',()=>G.w.feat.str21);
 await log('biomes',()=>G.w.feat.biomes.map(b=>b.b+':'+b.x0+'-'+b.x1).join(' ')+' W'+G.w.W+' H'+G.w.H+' spawn'+G.w.spawn.x);
 await log('ents21',()=>G.ents.filter(e=>e.home21).map(e=>e.t+'@'+Math.round(e.x/T)+','+Math.round(e.y/T)));
};
