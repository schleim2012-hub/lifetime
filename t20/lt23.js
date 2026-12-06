module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='mittel'; }); await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(12000);
 const cdp=await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
 console.log('LT',JSON.stringify(await ev(()=>{ const f=(fn,n)=>{ const t0=performance.now(); for(let i=0;i<n;i++) fn(); return +((performance.now()-t0)/n).toFixed(2); };
   const r={light:f(()=>{ G._lt=null; computeLight&&computeLight(); },10)}; return r; })));
 const r=await ev(()=>new Promise(res=>{ const ts=[]; let last=performance.now(); const f=()=>{ const n=performance.now(); ts.push(n-last); last=n; if(ts.length<200) requestAnimationFrame(f); else { ts.sort((a,b)=>a-b); res({avg:+(ts.reduce((a,b)=>a+b)/ts.length).toFixed(1),p95:+ts[Math.floor(ts.length*0.95)].toFixed(1),max:+ts[ts.length-1].toFixed(1)}); } }; requestAnimationFrame(f); })); console.log('LT2',JSON.stringify(r)); };
