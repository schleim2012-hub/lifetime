module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; }); await startGame();
 const ids=await ev(()=>{ const P=G.player; const old=['notaxt','spitzhacke','eisenaxt','kettensaege','pistole','fackel','beeren','holz','stein','eisenbarren','knochen','kronkorken'].filter(k=>ITEMS[k]);
  const nw=Object.keys(ITEMS).filter(k=>/21$|22$/.test(k)); const all=old.concat(nw); P.inv=P.inv.map(()=>null); while(P.inv.length<all.length) P.inv.push(null); all.forEach((k,i)=>P.inv[i]={id:k,n:1}); UI.refreshHot(); return {old:old.length,nw:nw.length,list:nw}; });
 console.log('ico',JSON.stringify(ids)); await ev(()=>UI.open('inv')); await p.waitForTimeout(500);
 await ev(()=>{ const g=document.querySelector('.invgrid')||document.querySelector('#pbody'); }); await shot('ico221_a');
 await ev(()=>{ const s=document.querySelector('.invscroll')||[...document.querySelectorAll('#pbody *')].find(e=>e.scrollHeight>e.clientHeight+20); if(s) s.scrollTop=s.scrollHeight/2; }); await p.waitForTimeout(200); await shot('ico221_b');
 await ev(()=>{ const s=document.querySelector('.invscroll')||[...document.querySelectorAll('#pbody *')].find(e=>e.scrollHeight>e.clientHeight+20); if(s) s.scrollTop=s.scrollHeight; }); await p.waitForTimeout(200); await shot('ico221_c'); };
