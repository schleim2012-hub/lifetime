// Menüs 2.4: Antippbarkeit aller Knöpfe + Wischen/Scrollen ohne Fehlklick/Ansichtswechsel + Scrollposition bleibt
const S='/workspace/lifetime/shots/v24/'+(process.env.V24||'b')+'_';
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await p.waitForTimeout(3000);
 await ev(()=>{ const P=G.player; P.sp=(P.sp||0)+5; for(const id in ITEMS){ const d=ITEMS[id]; if(d.type==='book'||d.type==='food'||d.type==='block') if(P.inv.filter(Boolean).length<P.inv.length-2) addItem(id,3,true); } addItem('kronkorken',300); addItem('holz',99); addItem('stein',99); UI.close(); });
 const sig=()=>ev(()=>JSON.stringify([UI.tab,G.player.sp,G.player.inv.map(s=>s&&s.id+s.n).join(),$('panel').classList.contains('hide')]));
 const open=async t=>{ await ev((t)=>{ if(t==='laden'){ const P=G.player; const n=G.ents.find(e=>e.kind==='npc'&&(NPCS[e.t].trader||NPCS[e.t].buy))||(()=>{ G.ents.push(makeNPC('uschi',Math.floor(P.x/T)+2,Math.floor(P.y/T))); return npcEnt23('uschi'); })(); UI.npc=n; UI.npcTrade=true; UI.dlg=null; UI.say=null; UI.open('npc'); UI.npc=n; UI.renderPanel(); UI.dlg.shown=1e9; UI.dlg.i=UI.dlg.pages.length-1; UI.renderNPC(); } else UI.open(t); },t); await p.waitForTimeout(500); if(t==='laden'){ await p.click('[data-shop23="buy"]').catch(()=>{}); await p.waitForTimeout(300); } };
 for(const t of ['inv','craft','skills','laden','home23']){ await open(t);
  const tap=await ev(()=>{ const vw=innerWidth,vh=innerHeight; const bad=[], small=[]; let n=0; for(const el of document.querySelectorAll('#panel button,#panel [data-i],#panel [data-t],#panel [data-f24],#panel [data-sort24],#panel [data-crcat],#panel [data-craft],#panel [data-ska],#panel [data-skp],#panel [data-shop23],#panel [data-sell23],#panel [data-buy23],#panel input,#pclose')){ const b=el.getBoundingClientRect(); if(b.width<2) continue; let sc=el.parentElement; let vis=true; while(sc&&sc.id!=='panel'){ const cs=getComputedStyle(sc); if(/auto|scroll|hidden/.test(cs.overflowY)){ const r=sc.getBoundingClientRect(); if(b.bottom<r.top+2||b.top>r.bottom-2) vis=false; } if(/auto|scroll/.test(cs.overflowX)){ const r=sc.getBoundingClientRect(); if(b.right<r.left+2||b.left>r.right-2) vis=false; } sc=sc.parentElement; } if(!vis) continue; n++;
     const cx=b.x+b.width/2, cy=Math.max(b.y+4,Math.min(b.bottom-4,b.y+b.height/2)); const top=document.elementFromPoint(cx,cy); const ok=top&&(top===el||el.contains(top)||top.contains(el)); const off=(b.x<0||b.right>vw||b.y<0||b.bottom>vh)&&!(el.closest('.scr24,.cr11tabs'));
     if(!ok||off) bad.push([(el.textContent||el.className||el.tagName).trim().slice(0,14),b.x|0,b.y|0,b.width|0,b.height|0,top&&(top.id||top.className)]); if(Math.min(b.width,b.height)<36) small.push([(el.textContent||el.className).trim().slice(0,12),b.width|0,b.height|0]); }
    return {n,bad:bad.slice(0,8),nb:bad.length,small:small.slice(0,8),ns:small.length}; });
  console.log('TAP',t,JSON.stringify(tap));
  const sc=await ev(()=>{ const L=[...document.querySelectorAll('#pbody, #pbody *')].filter(el=>/auto|scroll/.test(getComputedStyle(el).overflowY)&&el.scrollHeight>el.clientHeight+8); L.sort((a,b)=>b.clientHeight*b.clientWidth-a.clientHeight*a.clientWidth); const el=L[0]; if(!el) return null; el.setAttribute('data-sc24','1'); const r=el.getBoundingClientRect(); return {cls:el.className||el.id,x:r.x+r.width/2|0,y:r.y+r.height*0.4|0,h:el.scrollHeight-el.clientHeight}; });
  if(!sc){ console.log('SCROLL',t,'nichts scrollbar'); await ev(()=>UI.close()); continue; }
  const s0=await sig();
  // Wischen: Finger auf einem Knopf ablegen, ziehen, loslassen (wie Touch-Scroll)
  for(let k=0;k<3;k++){ await p.mouse.move(sc.x,sc.y); await p.mouse.down(); for(let i=1;i<=6;i++){ await p.mouse.move(sc.x,sc.y-i*12); await ev(()=>{ const e=document.querySelector('[data-sc24]'); if(e) e.scrollTop+=12; }); } await p.mouse.up(); await p.waitForTimeout(150); }
  const top1=await ev(()=>{ const e=document.querySelector('[data-sc24]'); return e?e.scrollTop:-1; }); const s1=await sig();
  // Wheel-Scroll
  await p.mouse.move(sc.x,sc.y); await p.mouse.wheel(0,120); await p.waitForTimeout(250);
  const top2=await ev(()=>{ const e=document.querySelector('[data-sc24]')||[...document.querySelectorAll('#pbody, #pbody *')].filter(el=>/auto|scroll/.test(getComputedStyle(el).overflowY)&&el.scrollHeight>el.clientHeight+8).sort((a,b)=>b.clientHeight*b.clientWidth-a.clientHeight*a.clientWidth)[0]; return e?e.scrollTop:-1; });
  // Neu zeichnen (wie nach Kauf/Tick) → Position bleibt?
  await ev(()=>{ if(UI.tab==='npc') UI.renderNPC(); else UI.renderPanel(); }); await p.waitForTimeout(150);
  const top3=await ev(()=>{ const L=[...document.querySelectorAll('#pbody, #pbody *')].filter(el=>/auto|scroll/.test(getComputedStyle(el).overflowY)&&el.scrollHeight>el.clientHeight+8); L.sort((a,b)=>b.clientHeight*b.clientWidth-a.clientHeight*a.clientWidth); return L[0]?L[0].scrollTop:-1; });
  await p.screenshot({path:S+'scroll_'+t+'.png'});
  console.log('SCROLL',t,JSON.stringify({cls:sc.cls,max:sc.h,drag:top1,wheel:top2,after:top3,unchanged:s0===s1}), s0===s1?'':('\n  vorher '+s0+'\n  nachher '+s1));
  await ev(()=>UI.close()); }
 // Skill kaufen: Knopf drücken, Skillpunkt weg, Ansicht bleibt
 await open('skills'); const k=await ev(()=>{ const b=[...document.querySelectorAll('#pbody button.buy')].find(b=>!b.disabled); if(!b) return null; b.scrollIntoView({block:'center'}); const r=b.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2,sp:G.player.sp,tab:UI.tab}; });
 if(k){ await p.mouse.click(k.x,k.y); await p.waitForTimeout(300); console.log('SKILLBUY',JSON.stringify(k),JSON.stringify(await ev(()=>({sp:G.player.sp,tab:UI.tab,open:!$('panel').classList.contains('hide')})))); await p.screenshot({path:S+'skill_kauf.png'}); }
 await ev(()=>UI.close()); };
