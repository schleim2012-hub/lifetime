module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='mittel'; }); await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(1500);
 const cdp=await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate',{rate:+(process.env.THR||4)});
 const meas=async(l)=>{ const r=await ev(()=>new Promise(res=>{ const ts=[]; let last=performance.now(); const f=()=>{ const n=performance.now(); ts.push(n-last); last=n; if(ts.length<150) requestAnimationFrame(f); else { ts.sort((a,b)=>a-b); res({avg:+(ts.reduce((a,b)=>a+b)/ts.length).toFixed(1),p95:+ts[Math.floor(ts.length*0.95)].toFixed(1),VW:G.VW,VH:G.VH}); } }; requestAnimationFrame(f); })); console.log('fps',l,JSON.stringify(r)); };
 // Profil: render-Teile
 await meas('oberflaeche');
 await ev(()=>{ INPUT.jx=1; }); await meas('laufen'); await ev(()=>{ INPUT.jx=0; });
 await ev(()=>{ const P=G.player; const cx=Math.floor(P.x/T), cy=surfaceY(cx)+40; for(let a=-22;a<=22;a++)for(let b=-6;b<=5;b++){ if((a*a)/484+(b*b)/36<1) tset(cx+a,cy+b,0); } tset(cx-8,cy+2,21); tset(cx+9,cy+1,21); P.x=cx*T; P.y=(cy+2)*T; P.vx=P.vy=0; for(let i=0;i<8;i++) G.ents.push(makeMob('schlurfer',cx+3+i,cy+3)); });
 await p.waitForTimeout(600); await meas('hoehle_mobs');
 const prof=await ev(()=>{ const fns=['render','drawBackground','drawWorld','drawLight','drawFog','drawParts','drawEnt','update','computeLight','grade','drawVignette','drawDecals','drawCrowns','drawPlayer','skyHaze','drawProj','drawDebris']; const acc={}; const orig={}; for(const n of fns){ orig[n]=window[n]; acc[n]=0; const f=orig[n]; window[n]=function(){ const t=performance.now(); try{ return f.apply(this,arguments); } finally{ acc[n]+=performance.now()-t; } }; }
   return new Promise(res=>{ let k=0; const f=()=>{ if(++k<90) requestAnimationFrame(f); else { for(const n of fns) window[n]=orig[n]; const o={}; for(const n of fns) o[n]=+(acc[n]/90).toFixed(2); res(o); } }; requestAnimationFrame(f); }); });
 console.log('profil ms/frame',JSON.stringify(prof));
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});
};
