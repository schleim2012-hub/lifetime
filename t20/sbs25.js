// 3D-SBS-Ansicht (Rokid Max 2): Bild, HUD-Bedienung in der linken Hälfte, Menü in beiden Hälften, FPS
const S='/workspace/lifetime/shots/v25/'; const V=process.env.V25||'';
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await p.waitForTimeout(3000); await ev(()=>{ try{ UI.close(); }catch(e){} });
 const fps=async()=>ev(()=>new Promise(res=>{ const a=[]; let l=performance.now(); const f=()=>{ const n=performance.now(); a.push(n-l); l=n; if(a.length<90) requestAnimationFrame(f); else { a.sort((x,y)=>x-y); res({avg:+(a.reduce((s,x)=>s+x,0)/a.length).toFixed(1),p95:+a[85].toFixed(1)}); } }; requestAnimationFrame(f); }));
 const fx=await flatX(); await ev(x=>{ const P=G.player; P.x=x*T; P.y=(groundY21(x)-3)*T; P.vx=P.vy=0; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.time=0.85; for(let i=0;i<2;i++){ const e=makeMob('glibber',0,0); e.x=P.x-70-i*50; e.y=P.y-30; e.sleep=false; G.ents.push(e); } const k=makeMob('kriecher',0,0); k.x=P.x+70; k.y=P.y+P.h-k.h; k.sleep=false; G.ents.push(k); },fx);
 await p.waitForTimeout(800); console.log('FPS_2D',JSON.stringify(await fps()));
 // Option über das Menü einschalten (Mittel)
 await ev(()=>UI.open('opt')); await p.waitForTimeout(500); await p.screenshot({path:S+V+'sbs_optionen.png'});
 await ev(()=>{ document.querySelector('[data-sbs25="2"]').click(); }); await p.waitForTimeout(300); await ev(()=>UI.close()); await p.waitForTimeout(1200);
 await log('SBS',()=>({lv:SBS25.lv,act:SBS25.act,cvw:cv.width,VW:G.VW,cls:document.documentElement.className,rchild:SBS25.wrapR.children.length}));
 console.log('FPS_SBS',JSON.stringify(await fps())); await p.screenshot({path:S+V+'sbs_3d.png'});
 // Rucksack-Knopf in der linken Hälfte antippen
 const r=await ev(()=>{ const b=document.getElementById('btn-inv').getBoundingClientRect(); return {x:b.x+b.width/2,y:b.y+b.height/2,w:b.width}; }); console.log('BTN',JSON.stringify(r)); await p.touchscreen.tap(r.x,r.y); await p.waitForTimeout(800);
 await log('INV',()=>({open:!$('panel').classList.contains('hide'),tab:UI.tab})); await p.screenshot({path:S+V+'sbs_rucksack.png'}); await ev(()=>UI.close()); await p.waitForTimeout(300);
 // Welt-Tippen: linke & rechte Hälfte → gleicher Weltpunkt
 await log('S2W',()=>{ const r=cv.getBoundingClientRect(); const a=screenToWorld(r.left+r.width*0.25,r.top+r.height/2), b=screenToWorld(r.left+r.width*0.75,r.top+r.height/2); return {a:[a.x|0,a.y|0],b:[b.x|0,b.y|0],center:[(G.cam.x+G.VW/2)|0]}; });
 // wieder aus
 await ev(()=>{ sbsSet25(0); }); await p.waitForTimeout(500); await log('OFF',()=>({act:SBS25.act,cvw:cv.width,VW:G.VW,inBody:document.getElementById('hud').parentNode===document.body})); await p.screenshot({path:S+V+'sbs_aus.png'}); };
