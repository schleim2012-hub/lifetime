module.exports=async()=>{ await ev(()=>{ if(typeof quickStart9==='function') quickStart9(); else document.getElementById('t-new').click(); }); await p.waitForTimeout(1600);
 await shot('textbox_tippen',0); console.log('box', await ev(()=>[V12.box,G.paused,$('rpg12').style.display,$('rpg12').querySelector('.tx').textContent].join('|')));
 await p.waitForTimeout(3500); await shot('textbox_1',0);
 await ev(()=>storyTap12()); await p.waitForTimeout(250); await shot('textbox_2_schreibt',0); await ev(()=>storyTap12()); await p.waitForTimeout(200); await shot('textbox_2',0);
 await ev(()=>{ storyTap12(); storyTap12(); storyTap12(); storyTap12(); storyTap12(); storyTap12(); }); await p.waitForTimeout(200);
 console.log('nach', await ev(()=>[V12.box,G.paused,$('rpg12').style.display].join('|')));
 await ev(()=>{ msg('Holz! Sammle die Stücke ein und stell dir im Rucksack eine Steinaxt her.'); }); await p.waitForTimeout(3000); await shot('textbox_tipp',0); await ev(()=>storyClose12(true));
};
