module.exports=async()=>{ await ev(()=>{ window._ml=[]; const o=msg; msg=function(t,c){ _ml.push([(performance.now()/1000).toFixed(1),t]); return o.apply(this,arguments); }; });
 await startGame(); await p.waitForTimeout(25000); console.log(await ev(()=>_ml.map(x=>x.join(' ')).join('\n'))); };
