module.exports=async()=>{ await startGame(); await p.waitForTimeout(7000);
 const r=await p.evaluate(()=>{ const save={i:{...GFX.icons},u:{...GFX.iconURL}}; const gen=[];
  for(const id of ICOFIX111.fixed){ const before=save.u[id]; try{ drawIcon(id); }catch(e){ gen.push(id+':throw'); continue; } const g=GFX.iconURL[id]; if(g===before) gen.push(id+'('+(ITEMS[id].ic||ITEMS[id].type)+')'); GFX.icons[id]=save.i[id]; GFX.iconURL[id]=before; }
  return gen; }); console.log('generic', r.length, JSON.stringify(r));
 await ev(()=>{ UI.open('craft'); }); await p.waitForTimeout(300); await ev(()=>{ const q=document.querySelector('#crq11'); q.value='akku'; q.dispatchEvent(new Event('input')); }); await p.waitForTimeout(300); await shot('icon_akku',0);
};
