// Bücher 2.4: erstes Lesen, erneut lesen → EP + verbraucht, Schnellleiste, Rucksack-Knopf, Verkauf im Laden
const S='/workspace/lifetime/shots/v24/'+(process.env.V24||'b')+'_';
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await p.waitForTimeout(3000);
 const r=await ev(()=>{ const P=G.player; let xp=0; const g=gainXP; window.gainXP=function(n){ xp+=n; return g(n); };
  const bad=[]; let n=0; for(const id in ITEMS){ const d=ITEMS[id]; if(d.type!=='book'||d.bag11) continue; n++; P.inv.fill(null); addItem(id,2,true);
   xp=0; readBook(id); const a=[countItem(id),xp,!!P.books[id]]; xp=0; readBook(id); const b=[countItem(id),xp];
   if(!(a[0]===1&&a[1]>0&&a[2]&&b[0]===0&&b[1]>0)) bad.push([id,a,b]); }
  // Schnellleiste
  const hid=Object.keys(ITEMS).find(k=>ITEMS[k].mag); P.inv.fill(null); P.inv[0]={id:hid,n:2}; P.sel=0; xp=0; useHeld(0.016,null,null,true); const h1=[countItem(hid),xp];
  window.gainXP=g; return {n,bad,hid,h1}; });
 console.log('BOOK',JSON.stringify(r));
 // Rucksack-Knopf: schon gelesenes Heft
 await ev(()=>{ const P=G.player; P.inv.fill(null); P.inv[12]={id:'heft_schrauber1',n:3}; P.books.heft_schrauber1=1; UI.open('inv'); });
 await p.waitForTimeout(400); await p.click('.slot[data-i="12"]'); await p.waitForTimeout(300); await p.screenshot({path:S+'buch_info.png'});
 const xp0=await ev(()=>G.player.xp+G.player.lvl*1e6); await p.click('[data-act="use"]'); await p.waitForTimeout(400); await p.screenshot({path:S+'buch_nochmal.png'});
 console.log('BTN',JSON.stringify(await ev((x)=>[countItem('heft_schrauber1'),G.player.xp+G.player.lvl*1e6-x],xp0)));
 await ev(()=>UI.close());
 // Laden
 await ev(()=>{ const P=G.player; addItem('heft_schrauber2',2,true); addItem(BAGS11[0][0],1,true); const n=G.ents.find(e=>e.kind==='npc'&&(NPCS[e.t].trader||NPCS[e.t].buy))||(()=>{ G.ents.push(makeNPC('uschi',Math.floor(P.x/T)+2,Math.floor(P.y/T))); return npcEnt23('uschi'); })(); UI.npc=n; UI.npcTrade=true; UI.dlg=null; UI.say=null; UI.open('npc'); UI.npc=n; UI.renderPanel(); UI.dlg.shown=1e9; UI.dlg.i=UI.dlg.pages.length-1; UI.renderNPC(); });
 await p.waitForTimeout(400); await p.click('[data-shop23="sell"]'); await p.waitForTimeout(300); await p.screenshot({path:S+'buch_laden.png'});
 const k0=await ev(()=>countItem('kronkorken')); await p.click('[data-sell23^="heft_schrauber2|1"]'); await p.waitForTimeout(300);
 console.log('SELL',JSON.stringify(await ev((k)=>[countItem('kronkorken')-k,countItem('heft_schrauber2'),sell23(BAGS11[0][0])],k0)));
 await ev(()=>UI.close()); };
