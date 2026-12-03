module.exports=async()=>{ await startGame(); const x0=await flatX(); await go(x0);
 await ev(()=>{ const P=G.player; P.inv[0]={id:'eisenhacke',n:1}; P.sel=0; G.cam.zoom=2; });
 await shot('hero_stand',400);
 await ev(()=>{ G.player.vx=90; G.player.walk=3; heroAnim9.__t=1; }); await shot('hero_walk',0); await ev(()=>{ G.player.vx=0; G.player.onGround=false; G.player.vy=-200; }); await shot('hero_jump',0);
 await p.waitForTimeout(800); await ev(()=>{ G.player.attackT=0.3; G.player.equip.head='helm'; G.player.equip.body='polizeiweste'; G.player.hair9=3; }); await shot('hero_attack_equip',30);
 await log('fr',()=>({ok:HERO9C.ok,anim:heroAnim9(G.player),keys:Object.keys(HERO9C.cache).length,equip:G.player.equip}));
};
