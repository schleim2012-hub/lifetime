const S='/workspace/lifetime/shots/v21/';
module.exports=async()=>{ await startGame();
 const r=await ev(()=>{ const P=G.player; G.ents=G.ents.filter(e=>e.kind!=='mob'); G.time=0.3; const x0=Math.floor(P.x/T)+3, gy=Math.floor((P.y+P.h)/T);
  // flache Bühne bauen: Boden bei gy, Treppe aus Schrägen nach oben
  for(let x=x0-6;x<x0+22;x++){ for(let y=gy-12;y<gy;y++) tset(x,y,0); tset(x,gy,3); }
  for(let k=0;k<6;k++){ for(let j=0;j<=k;j++) tset(x0+4+k,gy-1-j,3); }
  for(let k=0;k<6;k++){ for(let j=0;j<=5-k;j++) tset(x0+10+k,gy-1-j,3); }
  const a=shp21(); G.w.feat.anys21=1; for(let k=0;k<6;k++){ a[(gy-1-k)*G.w.W+x0+4+k]=2; a[(gy-1-(5-k))*G.w.W+x0+10+k]=3; } a[(gy-1)*G.w.W+x0+1]=1;
  try{ clearChunks20(); }catch(e){} P.x=(x0-3)*T; P.y=(gy-3)*T; P.vx=P.vy=0; return {x0,gy}; });
 await p.waitForTimeout(600); await p.screenshot({path:S+'schraege_a.png'});
 const trace=[]; await p.keyboard.down('d'); for(let i=0;i<14;i++){ await p.waitForTimeout(250); trace.push(await ev(()=>[Math.round(G.player.x/T*10)/10,Math.round((G.player.y+G.player.h)/T*10)/10])); if(i===6) await p.screenshot({path:S+'schraege_b.png'}); } await p.keyboard.up('d');
 console.log('trace',JSON.stringify(trace),JSON.stringify(r));
 await log('ham',()=>{ addItem('formhammer21',1); const P=G.player; const i=P.inv.findIndex(s=>s&&s.id==='formhammer21'); const h=P.inv[0]; P.inv[0]=P.inv[i]; P.inv[i]=h; P.sel=0; const tx=Math.floor((P.x+P.w/2)/T)+2, ty=Math.floor((P.y+P.h+2)/T); useHeld(0.016,tx*T+8,ty*T+8,true); return [heldItem(),tget(tx,ty),shapeAt21(tx,ty),(G.msgs||[]).slice(-2).map(m=>m.t||m.text||m)]; });
};
