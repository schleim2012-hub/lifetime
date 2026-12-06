module.exports=async()=>{
 await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(500);
 // nativer Mock wie Android-Brücke
 await ev(()=>{ window.__nat={a:[0,0,0,0,-1,-1,0,0,0,0,0,0],b:0,p:0}; window.LifetimePad={poll(){ const d=__nat; const r=JSON.stringify({on:true,a:d.a,b:d.b,p:d.p,name:'Wireless Controller'}); d.p=0; return r; },connected(){return true;}}; });
 await p.waitForTimeout(200);
 // Latenz: Stick rechts → wie viele Frames bis INPUT.jx>0?
 const lat=await ev(()=>new Promise(res=>{ let f=0; __nat.a[0]=0.9; const t0=performance.now(); const chk=()=>{ f++; if(INPUT.jx>0.3) res({frames:f,ms:Math.round(performance.now()-t0),jx:+INPUT.jx.toFixed(2)}); else if(f<60) requestAnimationFrame(chk); else res({frames:f,fail:1}); }; requestAnimationFrame(chk); }));
 console.log('latenz',JSON.stringify(lat));
 await ev(()=>{ __nat.a[0]=0; }); await p.waitForTimeout(100);
 // kurzer Tap (nur p-Flanke) → Sprung
 await ev(()=>{ __nat.p=1; }); await p.waitForTimeout(50);
 console.log('tap',JSON.stringify(await ev(()=>({jump:INPUT.jump,jp:INPUT.jumpPressed,vy:Math.round(G.player.vy)}))));
 await p.waitForTimeout(800);
 // Rechter Stick schräg runter, R2: ersten Block treffen und abbauen
 await ev(()=>{ const P=G.player; P.inv[P.sel]={id:'spitzhacke',n:1}; if(!ITEMS.spitzhacke){ const k=Object.keys(ITEMS).find(k=>ITEMS[k].tool&&ITEMS[k].tool.pick); P.inv[P.sel]={id:k,n:1}; } UI.refreshHot(); });
 const before=await ev(()=>{ const P=G.player; const tx=Math.floor((P.x+P.w/2)/T), ty=Math.floor((P.y+P.h-1)/T)+1; return {tx,ty,t:tget(tx,ty),t2:tget(tx+1,ty)}; });
 await ev(()=>{ __nat.a[2]=0.35; __nat.a[3]=0.9; }); await p.waitForTimeout(150);
 console.log('cursor',JSON.stringify(await ev(()=>({cx:Math.floor(PAD13.cx/T),cy:Math.floor(PAD13.cy/T),aim:PAD13.aim, t:tget(Math.floor(PAD13.cx/T),Math.floor(PAD13.cy/T))}))),JSON.stringify(before));
 await shot('pad_cursor');
 await ev(()=>{ __nat.a[5]=1; }); await p.waitForTimeout(2500);
 console.log('abgebaut',JSON.stringify(await ev(()=>({cx:Math.floor(PAD13.cx/T),cy:Math.floor(PAD13.cy/T),t:tget(Math.floor(PAD13.cx/T),Math.floor(PAD13.cy/T)),mine:G.mineT}))));
 await ev(()=>{ __nat.a[5]=-1; __nat.a[2]=0; __nat.a[3]=0; }); await p.waitForTimeout(900);
 // ohne rechten Stick: Smart-Cursor auf Block vor der Figur; R2 halten baut ab
 await ev(()=>{ const P=G.player; const fx=Math.floor((P.x+P.w/2)/T), fy=Math.floor((P.y+P.h-1)/T); tset(fx+1,fy,3); P.dir=1; });
 await p.waitForTimeout(100);
 console.log('auto',JSON.stringify(await ev(()=>({cx:Math.floor(PAD13.cx/T),cy:Math.floor(PAD13.cy/T),autoT:PAD13.autoT,px:Math.floor((G.player.x+G.player.w/2)/T)}))));
 await ev(()=>{ __nat.a[5]=1; }); await p.waitForTimeout(2500);
 console.log('dbg',JSON.stringify(await ev(()=>({sel:G.player.inv[G.player.sel],aim:INPUT.aim,gp:INPUT.gpAct,mine:G.mineT,r2:PAD13.r2}))));console.log('auto_ab',JSON.stringify(await ev(()=>{ const P=G.player; const fx=Math.floor((P.x+P.w/2)/T), fy=Math.floor((P.y+P.h-1)/T); return {t:tget(fx+1,fy)}; })));
 await ev(()=>{ __nat.a[5]=-1; });
 // Inventar-Figur
 await ev(()=>UI.open('inv')); await p.waitForTimeout(500); await shot('inv_figur'); await ev(()=>UI.close());
};
