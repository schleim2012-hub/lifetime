// Menüs 2.4: Rucksack/Werken/Skills → shots/v24/<V24>_menu_*.png
const S='/workspace/lifetime/shots/v24/'+(process.env.V24||'ist')+'_';
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await p.waitForTimeout(3000);
 await ev(()=>{ const P=G.player; for(const id of ['spitzhacke','axt','bretter','stein','fleisch','beeren','fackel','eisen','stoff','kekse','cola','leder','knochen','tisch','stuhl','bett','erde','holz']) if(ITEMS[id]) addItem(id,5,true); const bk=Object.keys(ITEMS).filter(k=>ITEMS[k].type==='book').slice(0,3); for(const b of bk) addItem(b,1,true); P.sp=(P.sp||0)+5; P.lvl=Math.max(P.lvl||1,3); if(G.player.new24) G.player.new24={}; });
 for(const t of ['inv','craft','skills']){ await ev((t)=>{ UI.open(t); },t); await p.waitForTimeout(500); await p.screenshot({path:S+'menu_'+t+'.png'}); }
 // Herstellen → Hinweis + NEU
 const cr=await ev(()=>{ UI.open('craft'); const P=G.player; const idx=RECIPES.findIndex(r=>canCraft(r)&&ITEMS[r.o]); if(idx<0) return 'nichts'; craft(idx,1); return RECIPES[idx].o; }); console.log('CRAFT',cr); await p.waitForTimeout(400); await p.screenshot({path:S+'menu_toast.png'});
 await p.click('[data-show24]'); await p.waitForTimeout(600); await p.screenshot({path:S+'menu_neu.png'});
 console.log('PB',JSON.stringify(await ev(()=>{ const r=e=>{ const b=(typeof e==='string'?document.querySelector(e):e); if(!b) return null; const q=b.getBoundingClientRect(); return [q.x|0,q.y|0,q.width|0,q.height|0]; }; return {panel:r('#panel'),tabs:r('#ptabs'),body:r('#pbody'),close:r('#pclose'),scr:r('.scr24'),side:r('.inv24side'),filt:U24.filt}; })));
 await ev(()=>{ U24.filt='alle'; UI.renderInv(); }); await p.waitForTimeout(200); await p.click('.grid24 .slot[data-i="12"]'); await p.waitForTimeout(400); await p.screenshot({path:S+'menu_pick.png'});
 await p.click('.hot24 .slot[data-i="2"]'); await p.waitForTimeout(400); await p.screenshot({path:S+'menu_swap.png'}); console.log('SWAP',JSON.stringify(await ev(()=>[G.player.inv[2]&&G.player.inv[2].id,G.player.inv[12]&&G.player.inv[12].id])));
 await ev(()=>UI.close()); };
