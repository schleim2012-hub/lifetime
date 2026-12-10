module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await p.waitForTimeout(2500);
 await ev(()=>{ UI.close(); G.time=0.35; const P=G.player; P.y+=0; G.cam.y+=60; window.__fl=G.cam.y; }); await p.waitForTimeout(600);
 await p.screenshot({path:'/tmp/sty/patch_a.png',clip:{x:150,y:120,width:480,height:240}});
 await ev(()=>{ window.__dl=drawLight; drawLight=function(){}; }); await p.waitForTimeout(500);
 await p.screenshot({path:'/tmp/sty/patch_b.png',clip:{x:150,y:120,width:480,height:240}});
 await ev(()=>{ drawLight=__dl; });
};
