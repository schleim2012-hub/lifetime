module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame();
 const r=await ev(()=>{ const k=G.ents.find(e=>e.t==='kuhfrau'); if(!k) return 'keine'; const P=G.player; P.x=k.x-40; P.y=k.y+k.h-P.h; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.time=0.35; return JSON.stringify({x:k.x/T|0,y:k.y/T|0,cows:G.ents.filter(e=>e.t==='kuh').length}); }); console.log('kuh',r);
 await p.waitForTimeout(1500); await shot('kuhfrau_hof');
 await ev(()=>{ const k=G.ents.find(e=>e.t==='kuhfrau'); addItem('weizen10',12); addItem('ei10',3); addItem('eisen',2); UI.talk(k); }); await p.waitForTimeout(800);
 await ev(()=>{ const D=UI.dlg; if(D){ D.i=D.pages.length-1; D.shown=D.pages[D.i].length; } UI.npcAct('trade'); }); await p.waitForTimeout(700); await shot('kuhfrau_tausch');
 console.log(await ev(()=>{ const b=document.querySelector('[data-k20="6"]'); if(b) b.click(); return 'glocke '+countItem('kuhglocke20')+' milch '+countItem('milchflasche10'); }));
 console.log(await ev(()=>{ addItem('fleisch_roh',1); UI.npcAct('trade'); return UI.say; }));
};
