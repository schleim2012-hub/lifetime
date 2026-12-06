const S='/workspace/lifetime/shots/v21/';
module.exports=async()=>{ await startGame();
 await ev(()=>{ const P=G.player, ex=EXS(); const px=P.x/T|0; for(let y=0;y<G.w.H;y++) for(let x=Math.max(0,px-400);x<Math.min(G.w.W,px+400);x++) G.explored[(y>>3)*ex+(x>>3)]=1; for(const s of G.w.feat.str21) for(let y=s.y0;y<s.y1;y++) for(let x=s.x0;x<s.x1;x++) if(x>=0&&y>=0) G.explored[(y>>3)*ex+(x>>3)]=1; UI.open('map'); });
 await p.waitForTimeout(1200); await p.screenshot({path:S+'karte_voll.png'});
 await ev(()=>{ zoomMap21(1/3); }); await p.waitForTimeout(300); await p.screenshot({path:S+'karte_weit.png'});
 await ev(()=>closeMap21()); await p.waitForTimeout(300); await log('paused',()=>G.paused);
};
