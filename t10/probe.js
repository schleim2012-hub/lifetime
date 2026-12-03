module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(800);
 await ev(()=>{ window._L=LOOK.layers; LOOK.layers=[]; }); await p.waitForTimeout(300); await p.screenshot({path:'/tmp/pr1.png',clip:{x:0,y:30,width:400,height:40}});
 await ev(()=>{ LOOK.layers=window._L; window._D=G.w.feat.deco; G.w.feat.deco=[]; }); await p.waitForTimeout(300); await p.screenshot({path:'/tmp/pr2.png',clip:{x:0,y:30,width:400,height:40}});
 await log('d',()=>window._D.slice(0,5));
};
