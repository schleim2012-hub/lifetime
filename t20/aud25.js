module.exports=async()=>{ await startGame(); await p.mouse.click(400,200); await p.waitForTimeout(500);
 await ev(()=>{ try{ if(!SND.ctx&&typeof initAudio==='function') initAudio(); }catch(e){} }); await p.waitForTimeout(3000);
 await log('AUD',()=>({ctx:!!SND.ctx,state:SND.ctx&&SND.ctx.state,x25:Object.keys(SND.samples||{}).filter(k=>k.startsWith('x25_')),dur:SND.samples&&SND.samples.x25_saw&&+SND.samples.x25_saw.duration.toFixed(3)}));
 await ev(()=>{ const P=G.player; P.inv[P.sel]={id:'kettensaege',n:1}; UI.refreshHot(); for(const k of ['hit','swish','mine','gift25','schleim25','vomit','shoot']) sfx(k); }); await p.waitForTimeout(800);
 await log('SAW',()=>({saw:!!AUD25.saw,cut:!!AUD25.cut,g:AUD25.sawG&&+AUD25.sawG.gain.value.toFixed(2),old:!!(AUD20&&AUD20.saw)})); };
