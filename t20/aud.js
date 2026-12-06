module.exports=async()=>{ await startGame(); await p.mouse.click(300,200); await p.waitForTimeout(1500);
 console.log(await ev(()=>JSON.stringify({ctx:!!SND.ctx,st:SND.ctx&&SND.ctx.state,keys:Object.keys(SND.samples||{}).filter(k=>k.startsWith('x20')).length})));
 console.log(await ev(()=>{ const n0=0; sfx('shoot'); sfx('boom'); sfx('fire'); G.player.inv[G.player.sel]={id:'kettensaege',n:1}; G.player.attackT=0.3; return JSON.stringify(AUD20.last); }));
 await p.waitForTimeout(300); console.log(await ev(()=>!!AUD20.saw)); await ev(()=>{ G.time=0.3; sfx("pick"); sfx("place"); sfx("zap"); }); await p.waitForTimeout(2500); console.log(await ev(()=>JSON.stringify({amb:Object.keys(AMB20.src).filter(k=>AMB20.src[k]),g:AMB20.g.day&&AMB20.g.day.gain.value,last:Object.keys(AUD20.last)})));
};
