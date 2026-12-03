module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(1000);
 const info=await ev(()=>{ const P=G.player; const cx=Math.floor((P.x+P.w/2)/T); const s=surfaceY(cx); P.inv[P.sel]={id:'eisenhacke',n:1}; if(!ITEMS.eisenhacke) P.inv[P.sel]={id:'steinhacke',n:1}; tset(cx+2,s-1,3); tset(cx-2,s-1,21); tset(cx+4,s-1,22); window._px=P.x; window._py=P.y; return {cx,s}; });
 const scr=async(tx,ty)=>ev(([tx,ty])=>{ const r=document.getElementById('c').getBoundingClientRect(); return {x:r.left+((tx+0.5)*T-G.cam.x)/G.VW*r.width, y:r.top+((ty+0.5)*T-G.cam.y)/G.VH*r.height}; },[tx,ty]);
 await shot('pix_vor',300);
 const tg=[[2,-1],[-2,-1],[4,-1],[3,0],[4,0],[4,1],[-3,0],[-3,1]];
 for(const [dx,dy] of tg){ const q=await scr(info.cx+dx,info.s+dy); await p.mouse.move(q.x,q.y); await ev(()=>{ G.player.x=window._px; G.player.y=window._py; G.player.vx=0; }); await p.mouse.down(); await p.waitForTimeout(2600); await p.mouse.up(); await p.waitForTimeout(200); }
 await ev(()=>{ G.drops=[]; UI.close&&UI.close(); G.cam.x=window._px-G.VW/2; }); await p.waitForTimeout(3000); await shot('pix_nach',0);
 console.log(JSON.stringify(await ev(([cx,s])=>{ const o=[]; for(let y=s-2;y<=s+2;y++){ let r=''; for(let x=cx-4;x<=cx+5;x++) r+=tget(x,y)+' '; o.push(r);} return o; },[info.cx,info.s])));
};
