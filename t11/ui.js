module.exports=async()=>{ await startGame();
 // Kiste am Wrack öffnen
 await ev(()=>{ const wr=G.w.feat.wreck; let k=null; for(let x=wr.x-14;x<=wr.x+14&&!k;x++) for(let y=wr.y-5;y<=wr.y+5;y++) if(tget(x,y)===26){ k=[x,y]; break; } const P=G.player; P.x=k[0]*T; P.y=(k[1]+1)*T-P.h; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH*0.55; G.msgs=[]; window._k=k; });
 await p.waitForTimeout(800); await shot('kiste_welt',100);
 await ev(()=>{ openContainer(_k[0],_k[1]); }); await p.waitForTimeout(300);
 await ev(()=>{ UI.slotTap(0,'c'); }); await shot('kiste',300);
 console.log(await ev(()=>{ const t=document.querySelector('.ci11'); return t?t.innerText.slice(0,160):'-'; }));
 await ev(()=>{ UI.slotTap(0,'c'); const P=G.player; return P.inv.filter(Boolean).length; });
 await ev(()=>{ for(const id of ['holz','stein','eisen','stoff','faser','leder','kohle','glas','bretter','seide','draht']) addItem(id,40); UI.close(); });
 // Fass als Lager
 await ev(()=>{ const P=G.player; const x=Math.floor(P.x/T)+3, y=Math.floor((P.y+P.h-1)/T); putF11(69,x,y); window._f=[x,y]; openContainer(x,y); }); await p.waitForTimeout(200);
 console.log('fass', await ev(()=>[UI.cont,UI.contName,contCap11(UI.cont)].join('|')));
 await ev(()=>{ document.querySelector('[data-act="putall11"]').click(); }); await shot('fass',300);
 await ev(()=>UI.close());
 // Herstellen
 await ev(()=>{ UI.tab='craft'; UI.open('craft'); }); await p.waitForTimeout(300); await shot('herstellen',100);
 await ev(()=>{ document.querySelector('[data-crcat="werkzeug"]').click(); }); await shot('herstellen_werkzeug',200);
 await p.fill('#crq11','fack'); await p.waitForTimeout(200); await shot('herstellen_suche',100);
 console.log('suche', await ev(()=>[...document.querySelectorAll('#crlist11 .rec b')].map(b=>b.textContent).join(', ')));
 await ev(()=>{ UI.crQ=''; UI.crCat='alle'; UI.close(); });
 // Rucksack
 await ev(()=>{ addItem('wanderrucksack11',1); readBook('wanderrucksack11'); UI.tab='inv'; UI.open('inv'); }); await p.waitForTimeout(300); await shot('rucksack',100);
 console.log('inv', await ev(()=>G.player.inv.length+' bag '+G.player.bag11));
 await ev(()=>UI.close());
 // Hefte
 await ev(()=>{ for(const id of ['heft_koch111','heft_koch112','heft_volt111','heft_hupf111','heft_hupf112','heft_hupf113']) { addItem(id,1); readBook(id); } UI.tab='skills'; UI.skA='hefte'; UI.skP='koch11'; UI.open('skills'); }); await p.waitForTimeout(300);
 await ev(()=>{ const c=document.querySelector('[data-ska="hefte"]'); if(c) c.click(); }); await p.waitForTimeout(200); await ev(()=>{ const c=document.querySelector('[data-skp="koch11"]'); if(c) c.click(); }); await shot('hefte',300);
 console.log('jump', await ev(()=>magCount('hupf11')+' pilz '+canCraft(RECIPES.find(r=>r.o==='pilzpfanne11'))+' braten '+canCraft(RECIPES.find(r=>r.o==='festbraten11'))));
};
