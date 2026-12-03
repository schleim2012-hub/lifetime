module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x);
 await ev(x0=>{ const gy=surfaceY(x0); const wood=ITEMS.bretter, wall=ITEMS.holzwand;
  for(let xx=x0-1;xx<=x0+12;xx++){ for(let y=gy-8;y<gy;y++){ tset(xx,y,0); bset(xx,y,0); } tset(xx,gy,wood.tile); }
  for(let y=gy-6;y<gy;y++){ tset(x0,y,wood.tile); tset(x0+11,y,wood.tile); } for(let xx=x0;xx<=x0+11;xx++) tset(xx,gy-6,wood.tile);
  for(let xx=x0+1;xx<=x0+10;xx++) for(let y=gy-5;y<gy;y++) bset(xx,y,wall.wall);
  tset(x0+6,gy-5,21); tset(x0+11,gy-1,0); tset(x0+11,gy-2,0); tset(x0+11,gy-3,0);
  // Hintergrundwand unten links abgebaut (wie beim Umbauen)
  for(const [a,b] of [[1,1],[2,1],[3,1],[1,2],[2,2]]) bset(x0+a,gy-b,0);
  const P=G.player; P.x=(x0+5)*T; P.y=(gy-3)*T; P.vx=P.vy=0; P.dir=-1; G.time=0.25; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; window.H11={x0,gy}; },x);
 await ev(()=>{ window._cy=caveY; caveY=x=>G.w.sky[x]+3; }); await shot('haus_vorher',900);
 await ev(()=>{ caveY=window._cy; }); await shot('haus_nachher',600);
 // und mit Abbauen/Setzen per Spielfunktion
 await ev(()=>{ const {x0,gy}=H11; tset(x0+3,gy-2,ITEMS.bretter.tile); breakTile(x0+3,gy-2,true); }); await shot('haus_nachher2',600);
};
