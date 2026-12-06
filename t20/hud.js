module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(800);
 await ev(()=>{ msg('The Toxic Avendture ist besiegt!','#ffd54f'); msg('The Toxic Avendture zerfließt … Die Luft wird wieder atembar.','#b9f6ca'); for(let i=0;i<3;i++) msg('Leuchtende Kotze! Das ätzt!','#b2ff59'); msg('Holz +2','#fff'); });
 await p.waitForTimeout(500); await shot('hud_kompakt');
 await p.waitForTimeout(5000); console.log('msgs nach 5s',await ev(()=>G.msgs.length));
};
