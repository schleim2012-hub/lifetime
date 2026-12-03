module.exports=async()=>{ await ev(()=>{ document.getElementById('t-new').click(); }); await p.waitForTimeout(500); await shot('chars_list',0);
 await ev(()=>{ document.querySelector('#charmodal [data-new]').click(); }); await p.waitForTimeout(300); await ev(()=>{ document.querySelector('#charmodal [data-h="2"]').click(); document.getElementById('nc-name').value='Pete'; }); await shot('chars_new',100);
 await ev(()=>{ document.getElementById('nc-ok').click(); }); await p.waitForTimeout(300); await shot('chars_list2',0);
 await ev(()=>{ document.getElementById('ch-go').click(); }); await p.waitForTimeout(2500);
 await log('start',()=>({state:G.state,name:G.player&&G.player.name9,hair:G.player&&G.player.hair9,store:JSON.parse(localStorage.getItem('lifetime_chars_v1')).slots.map(s=>s.name)}));
 await ev(()=>{ G.player.inv[3]={id:'eisen',n:42}; G.player.lvl=5; saveGame(true); });
 await log('saved',()=>{ const s=JSON.parse(localStorage.getItem('lifetime_chars_v1')); const c=s.slots.find(o=>o.id===s.world); return {n:c.name,lvl:c.lvl,inv:c.data&&c.data.inv&&c.data.inv[3]}; });
 // neue Welt mit gleichem Charakter
 await ev(()=>{ G.state='title'; document.getElementById('title').classList.remove('hide'); document.getElementById('t-new').click(); }); await p.waitForTimeout(300); await ev(()=>{ document.getElementById('ch-go').click(); }); await p.waitForTimeout(300); await ev(()=>{ document.getElementById('ng-yes').click(); }); await p.waitForTimeout(2500);
 await log('world2',()=>({inv3:G.player.inv[3],lvl:G.player.lvl,name:G.player.name9,seed:G.w.seed}));
};
