// Kosten der 2.4-Atmosphäre einzeln messen (CPU x4)
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='mittel'; }); await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(1500); await ev(()=>UI.close());
 const cdp=await p.context().newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
 const meas=async(l)=>{ const r=await ev(()=>new Promise(res=>{ const ts=[]; let last=performance.now(); const f=()=>{ const n=performance.now(); ts.push(n-last); last=n; if(ts.length<120) requestAnimationFrame(f); else { ts.sort((a,b)=>a-b); res({avg:+(ts.reduce((a,b)=>a+b)/ts.length).toFixed(1),med:+ts[60].toFixed(1)}); } }; requestAnimationFrame(f); })); console.log('P24',l,JSON.stringify(r)); };
 await ev(()=>{ window.__o={grade24,softLight24,atmosBg24,parts24}; });
 await meas('alles');
 await ev(()=>{ grade24=function(){}; }); await meas('ohne_grade'); await ev(()=>{ grade24=__o.grade24; });
 await ev(()=>{ softLight24=function(c){ return c; }; }); await meas('ohne_softlight'); await ev(()=>{ softLight24=__o.softLight24; });
 await ev(()=>{ atmosBg24=function(){}; }); await meas('ohne_atmos'); await ev(()=>{ atmosBg24=__o.atmosBg24; });
 await ev(()=>{ parts24=function(){}; }); await meas('ohne_parts'); await ev(()=>{ parts24=__o.parts24; });
 await ev(()=>{ grade24=function(){}; softLight24=function(c){ return c; }; atmosBg24=function(){}; parts24=function(){}; }); await meas('ohne_alle4');
 await cdp.send('Emulation.setCPUThrottlingRate',{rate:1}); };
