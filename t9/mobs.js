module.exports=async()=>{ await startGame(); const x0=await flatX(); await go(x0);
 await ev(x0=>{ const s=surfaceY(x0); G.time=0.3; const L=[['maskenmann',-14],['kettenkalle',-9],['glibber',-5],['toxic',8],['rex',22]]; for(const [t,dx] of L){ const e=makeMob(t,x0+dx,s-1,{}); e.sleep=false; e.ai=99; if(MOBS[t].boss){ e.boss=true; e.st='intro'; e.stT=99; } G.ents.push(e); }
   G.ents.push(makeNPC('kater',x0-20,s-1)); G.ents.push(makeNPC('krawatte',x0-24,s-1)); G.ents.push(makeNPC('frosch',x0-28,s-1)); G.player.x=(x0-4)*T; G.cam.x=G.player.x-G.VW/2; },x0);
 await shot('mobs9',800);
 await log('st',()=>({A9n,A9tot,ents:G.ents.filter(e=>!e.dead).map(e=>e.t)}));
 await ev(()=>{ for(const e of G.ents) if(e.kind==='mob'&&['maskenmann','glibber','toxic'].includes(e.t)) killMob(e,G.player); }); await shot('mobs9_death',400);
 await ev(()=>{ const r=G.ents.find(e=>e.t==='rex'); killMob(r,G.player); }); await p.waitForTimeout(300); await log('phase2',()=>({boss:G.boss&&G.boss.t,deaths:V09.deaths.length}));
 await ev(()=>{ const n=G.ents.find(e=>e.t==='frosch'); UI.talk(n); }); await p.waitForTimeout(1500); await ev(()=>{ const D=UI.dlg; if(D){ D.i=D.pages.length-1; D.shown=D.pages[D.i].length; } UI.renderNPC(); }); await shot('frog_dialog',300);
 await log('hire',()=>{ G.player.inv[5]={id:'kronkorken',n:60}; UI.npcAct('hire9'); return {rec:UI.npc.recruited,mode:UI.npc.mode,until:G.flags.frogHire9}; });
};
