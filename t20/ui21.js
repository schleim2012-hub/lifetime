const S='/workspace/lifetime/shots/v21/';
module.exports=async()=>{ await startGame();
 await ev(()=>{ for(const id of ['kobaltbarren21','adamanterz21','kobalthelm21','knochenschwert21','tempelziegel21','fauleschuppe21','sandsturmflasche21','frostgeschenk21','farbe21_gruen','walze21','schaber21','sense21','kuerbishelm21','frostkrone21','echsenei21','wasserkerze21','kobaltbohrer21','mithrilklinge21','adamantpanzer21','farbe21_rot','farbe21_blau','pinsel21','formhammer21','kuerbismedaillon21','laeuterpulver21','skarabaeus21','sonnenscheibe21','kuerbis21']) addItem(id,1,true); UI.open('inv'); });
 await p.waitForTimeout(5500); await ev(()=>UI.renderPanel()); await p.waitForTimeout(400); await p.screenshot({path:S+'rucksack.png'});
 await ev(()=>{ UI.close(); UI.open('help'); UI.tab='help'; UI.renderPanel(); }); await p.waitForTimeout(500); await p.screenshot({path:S+'hilfe.png'}); await ev(()=>UI.close());
 await log('ver',()=>$('tver').textContent);
};
