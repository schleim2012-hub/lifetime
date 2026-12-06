const S='/workspace/lifetime/shots/v21/';
module.exports=async()=>{ await startGame(); await ev(()=>{ G.time=0.3; G.msgs=[]; tutBox12('Hier draußen schreckt Licht die Untoten nicht ab. Du brauchst einen Störsender (Werkbank).'); });
 await p.waitForTimeout(2500); await p.screenshot({path:S+'dialog.png'}); await log('dlg',()=>{ const r=$('rpg12').getBoundingClientRect(); return [r.width|0,r.height|0,$('rpg12').style.display]; }); };
