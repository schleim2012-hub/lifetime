module.exports=async()=>{ await startGame(); await ev(()=>{ UI.open('inv'); }); await p.waitForTimeout(300); await shot('rucksack_leer',0);
 await ev(()=>{ UI.slotTap(2,'p'); }); await p.waitForTimeout(300); await shot('rucksack_info',0);
 console.log(await ev(()=>document.querySelector('.inv11')?.textContent.slice(0,160)));
 await ev(()=>{ UI.slotTap(4,'p'); }); await p.waitForTimeout(300); await shot('rucksack_info2',0); console.log(await ev(()=>document.querySelector('.inv11')?.textContent.slice(0,160)));};
