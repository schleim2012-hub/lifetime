const S='/workspace/lifetime/shots/v22/';
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='mittel'; }); await startGame();
 const god=()=>ev(()=>{ const P=G.player; P.hp=P.maxhp; P.inv_t=0; G.msgs=[]; });
 await ev(()=>{ G.flags.hard21=1; G.time=0.8; const P=G.player; P.inv_t=0; G.ents=G.ents.filter(e=>e.kind!=='mob'); window._hp=setInterval(()=>{ const P=G.player; if(P.hp<P.maxhp*0.6) P.hp=P.maxhp; P.dead=false; },200); });
 // Beschwörung per Gegenstand
 await log('summon',()=>{ addItem('mechwurm22',1); summon('mechwurm22'); return {boss:G.boss&&G.boss.t,segs:G.ents.filter(e=>e.t==='zerglied22').length}; });
 await p.waitForTimeout(3500); await p.screenshot({path:S+'zerstoerer_1.png'});
 await p.waitForTimeout(2500); await p.screenshot({path:S+'zerstoerer_1b.png'});
 await log('z2',()=>{ const b=G.boss; b.hp=b.maxhp*0.6; return {hp:b.hp,ph:b.ph20}; }); await p.waitForTimeout(4500); await p.screenshot({path:S+'zerstoerer_2.png'});
 await log('z3',()=>{ const b=G.boss; b.hp=b.maxhp*0.3; const segs=G.ents.filter(e=>e.t==='zerglied22'&&!e.dead); hurtMob(segs[5],100,G.player,50); return {hp:Math.round(b.hp),ph:b.ph20,probes:G.ents.filter(e=>e.t==='sonde22'&&!e.dead).length,mp:(G.mp22||[]).length}; });
 await p.waitForTimeout(3000); await p.screenshot({path:S+'zerstoerer_3.png'});
 await log('zkill',()=>{ const b=G.boss; killMob(b,G.player); return {boss:!!G.boss,segsAlive:G.ents.filter(e=>e.t==='zerglied22'&&!e.dead).length,drops:G.drops.map(d=>d.id+':'+d.n).join(','),flags:G.flags.mech22}; });
 await p.waitForTimeout(700); await p.screenshot({path:S+'zerstoerer_tod.png'}); await p.waitForTimeout(3000);
 // Zwillinge
 await ev(()=>{ G.drops=[]; G.mp22=[]; G.time=0.8; });
 await log('zw',()=>{ addItem('mechauge22',1); summon('mechauge22'); return {boss:G.boss&&G.boss.t}; });
 await p.waitForTimeout(4000); await p.screenshot({path:S+'zwillinge_1.png'});
 await log('zwT',()=>{ const a=G.ents.find(e=>e.t==='retinazer22'), b=G.ents.find(e=>e.t==='spazmatism22'); a.hp=a.maxhp*0.45; b.hp=b.maxhp*0.45; return 1; });
 await p.waitForTimeout(900); await p.screenshot({path:S+'zwillinge_verwandlung.png'});
 await p.waitForTimeout(3500); await p.screenshot({path:S+'zwillinge_2.png'});
 await p.waitForTimeout(2500); await p.screenshot({path:S+'zwillinge_2b.png'});
 await log('zw1',()=>{ const a=G.ents.find(e=>e.t==='retinazer22'); killMob(a,G.player); return {boss:G.boss&&G.boss.t,ph:G.boss&&G.boss.ph20,name:document.getElementById('bossname').textContent,drops:G.drops.length}; });
 await p.waitForTimeout(1500); await p.screenshot({path:S+'zwillinge_allein.png'});
 await log('zw2',()=>{ killMob(G.boss,G.player); return {boss:!!G.boss,drops:G.drops.map(d=>d.id+':'+d.n).join(','),flags:G.flags.mech22}; });
 await p.waitForTimeout(3000);
 // Stahlschädel
 await ev(()=>{ G.drops=[]; G.mp22=[]; G.time=0.8; });
 await log('st',()=>{ addItem('mechschaedel22',1); summon('mechschaedel22'); return {boss:G.boss&&G.boss.t,hands:G.ents.filter(e=>e.t==='stahlhand22').length}; });
 await p.waitForTimeout(4000); await p.screenshot({path:S+'stahlschaedel_1.png'});
 await p.waitForTimeout(2000); await p.screenshot({path:S+'stahlschaedel_1b.png'});
 await log('st2',()=>{ const b=G.boss; b.hp=b.maxhp*0.6; const h=G.ents.find(e=>e.t==='stahlhand22'&&e.hk==='saege'); hurtMob(h,5000,G.player,0); return {ph:b.ph20,hands:G.ents.filter(e=>e.t==='stahlhand22'&&!e.dead).length}; });
 await p.waitForTimeout(4500); await p.screenshot({path:S+'stahlschaedel_2.png'});
 await log('st3',()=>{ const b=G.boss; b.hp=b.maxhp*0.3; b.sc22=0; return {ph:b.ph20}; }); await p.waitForTimeout(2500); await p.screenshot({path:S+'stahlschaedel_3.png'});
 await log('stk',()=>{ killMob(G.boss,G.player); return {boss:!!G.boss,hands:G.ents.filter(e=>e.t==='stahlhand22'&&!e.dead).length,drops:G.drops.map(d=>d.id+':'+d.n).join(','),flags:G.flags.mech22}; });
 await p.waitForTimeout(4500); await p.screenshot({path:S+'mech_alle.png'});
 // Tag: Flucht
 await log('flee',()=>{ addItem('mechauge22',1); summon('mechauge22'); const ok=!!G.boss; G.time=0.3; return ok; }); await p.waitForTimeout(4000); await log('fled',()=>({boss:!!G.boss,alive:G.ents.filter(e=>!e.dead&&MOBS[e.t]&&(MOBS[e.t].mech22||MOBS[e.t].part22)).length}));
 await log('dayfail',()=>{ addItem('mechauge22',1); summon('mechauge22'); return {boss:!!G.boss,n:G.player.inv.filter(s=>s&&s.id==='mechauge22').reduce((a,s)=>a+s.n,0)}; });
 await ev(()=>clearInterval(window._hp));
};
