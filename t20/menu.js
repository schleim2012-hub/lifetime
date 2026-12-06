module.exports=async()=>{ await shot('menu_titel'); await ev(()=>{ const b=document.getElementById('t-new'); if(b) b.click(); }); await p.waitForTimeout(900); await shot('menu_neu');
 await ev(()=>{ const ids=[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.id+':'+b.textContent.trim().slice(0,20)); window.__b=ids; }); console.log(await ev(()=>JSON.stringify(window.__b)));
};
