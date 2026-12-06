module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); const x=await flatX(); await go(x);
 await ev(()=>{ const P=G.player; addItem('ferkel20',1); addItem('einkaufswagen20',1); addItem('kraehe20',1); P.inv[P.sel]={id:'ferkel20',n:1}; useHeld(0.016,null,null,true); P.inv[P.sel]={id:'einkaufswagen20',n:1}; useHeld(0.016,null,null,true); P.inv[P.sel]={id:'kettensaege',n:1}; UI.refreshHot(); G.time=0.35; });
 await p.waitForTimeout(2000); await shot('extra_haustier_wagen');
 await ev(()=>{ const P=G.player; P.pet20=null; P.inv[P.sel]={id:'kraehe20',n:1}; useHeld(0.016,null,null,true); G.day=5; G.time=0.07; G.flags.eclChk20=0; const r=Math.random; Math.random=()=>0.01; eclipseTick20(0.1); Math.random=r; });
 await p.waitForTimeout(3000); await shot('extra_finsternis');
 console.log(await ev(()=>JSON.stringify({ecl:G.eclipse20,ach:Object.keys(ACHS20.got),dl:dayLight()})));
};
