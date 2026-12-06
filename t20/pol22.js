const S=process.env.SHOTDIR||'/workspace/lifetime/shots/v22/nach/';
module.exports=async()=>{ require('fs').mkdirSync(S,{recursive:true});
 await p.screenshot({path:S+'01_titel.png'});
 await startGame();
 await ev(()=>{ G.flags.farMsg=true; G.time=0.3; const P=G.player; G.ents=G.ents.filter(e=>e.kind!=='mob'); P.inv[0]={id:'eisenaxt',n:1}; P.sel=0; UI.refreshHot(); P.inv_t=0; });
 await p.waitForTimeout(2500); await p.screenshot({path:S+'02_tag.png'});
 // Treffer-Moment
 await ev(()=>{ const P=G.player; const x=Math.floor((P.x+P.w/2)/T)+2; const e=makeMob('schlurfer',x,Math.floor((P.y+P.h)/T)-1); e.sleep=false; e.hp=e.maxhp=400; G.ents.push(e); P.dir=1; window._e=e; });
 await p.waitForTimeout(300); await ev(()=>{ G.player.cd=0; useHeld(0.016,null,null,true); }); await p.waitForTimeout(140); await p.screenshot({path:S+'03_treffer.png'});
 await p.waitForTimeout(200); await p.screenshot({path:S+'03b_treffer.png'});
 // Landung / Laufen
 await ev(()=>{ G.ents=G.ents.filter(e=>e.kind!=='mob'); const P=G.player; P.y-=6*T; P.vy=200; }); await p.waitForTimeout(420); await p.screenshot({path:S+'04_landung.png'});
 // Abend + Höhle
 await ev(()=>{ G.time=0.55; }); await p.waitForTimeout(1500); await p.screenshot({path:S+'05_abend.png'});
 // Rucksack, Herstellen, Karte
 await ev(()=>{ for(const id of ['eisen','holz','stein','kronkorken','fackel','glas','knochen','eisenhacke']) addItem(id,20); UI.open('inv'); UI.tab='inv'; UI.renderPanel(); }); await p.waitForTimeout(500); await p.screenshot({path:S+'06_rucksack.png'});
 await ev(()=>{ UI.tab='craft'; UI.renderPanel(); }); await p.waitForTimeout(400); await p.screenshot({path:S+'07_herstellen.png'});
 await ev(()=>{ UI.close(); }); await p.waitForTimeout(300);
};
