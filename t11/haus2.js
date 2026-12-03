module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x);
 await ev(x0=>{ const gy=surfaceY(x0); const wood=ITEMS.bretter, wall=ITEMS.holzwand;
  for(let xx=x0-1;xx<=x0+12;xx++){ for(let y=gy-8;y<gy;y++){ tset(xx,y,0); bset(xx,y,0); } tset(xx,gy,wood.tile); }
  for(let y=gy-6;y<gy;y++){ tset(x0,y,wood.tile); tset(x0+11,y,wood.tile); } for(let xx=x0;xx<=x0+11;xx++) tset(xx,gy-6,wood.tile);
  for(let xx=x0+1;xx<=x0+10;xx++) for(let y=gy-5;y<gy;y++) bset(xx,y,wall.wall);
  tset(x0+6,gy-5,21); const P=G.player; P.x=(x0+5)*T; P.y=(gy-3)*T; P.vx=P.vy=0; P.dir=-1; G.time=0.25; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; window.H11={x0,gy}; },x);
 await shot('haus2_0',800);
 await ev(()=>{ const {x0,gy}=H11; bset(x0+2,gy-1,0); bset(x0+3,gy-1,0); bset(x0+2,gy-2,0); }); await shot('haus2_bg',600);
 await ev(()=>{ const {x0,gy}=H11; bset(x0+2,gy-1,2); bset(x0+3,gy-1,2); bset(x0+2,gy-2,2); tset(x0+2,gy-1,ITEMS.bretter.tile); }); await shot('haus2_blk',600);
 await ev(()=>{ const {x0,gy}=H11; breakTile(x0+2,gy-1,true); }); await shot('haus2_brk',600);
 console.log(await ev(()=>{ const {x0,gy}=H11; return 'bg nach Abbau '+bget(H11.x0+2,H11.gy-1)+' tile '+tget(H11.x0+2,H11.gy-1); }));
};
