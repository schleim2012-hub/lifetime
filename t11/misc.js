module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x);
 console.log('fade', await ev(()=>{ const P=G.player; const e=makeMob('schlurfer',Math.floor(P.x/T)+2,Math.floor((P.y+P.h-1)/T)); G.ents.push(e); G.fightT=5; G.combatT=4.5; killMob(e,P); return [G.fightT,G.combatT,V11.fade>performance.now()].join(','); }));
 console.log('jump', await ev(()=>{ const P=G.player; P.books=P.books||{}; for(let i=1;i<=5;i++) P.books['heft_hupf11'+i]=1; return magCount('hupf11'); }));
 await ev(()=>{ const P=G.player; INPUT.jumpPressed=true; }); await p.waitForTimeout(60); console.log('vy', await ev(()=>G.player.vy));
 // Intro-Video
 await ev(()=>{ toTitle&&toTitle(); }); await p.waitForTimeout(500);
 await ev(()=>{ startCine5(); }); await p.waitForTimeout(150); await shot('intro_start',0);
 console.log('vid0', await ev(()=>{ const v=document.querySelector('#intro9 video'); return v?[v.className,v.poster.slice(0,20),v.src.split('/').pop(),v.currentTime.toFixed(2),getComputedStyle(v).opacity].join('|'):'none'; }));
 await p.waitForTimeout(1500); console.log('vid1', await ev(()=>{ const v=document.querySelector('#intro9 video'); return v?[v.className,v.currentTime.toFixed(2),v.muted,getComputedStyle(v).opacity].join('|'):'none'; })); await shot('intro_1s',0);
};
