module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x);
 const info=await ev(x0=>{ const gy=surfaceY(x0); const wood=Object.values(ITEMS).find(d=>d.type==='block'&&/brett|planke/i.test(d.n)); const wall=Object.values(ITEMS).find(d=>d.type==='wall'&&/holz|brett/i.test(d.n));
  for(let xx=x0-1;xx<=x0+12;xx++){ for(let y=gy-8;y<gy;y++){ tset(xx,y,0); bset(xx,y,0); } tset(xx,gy,wood.tile); }
  for(let y=gy-6;y<gy;y++){ tset(x0,y,wood.tile); tset(x0+11,y,wood.tile); } for(let xx=x0;xx<=x0+11;xx++) tset(xx,gy-6,wood.tile);
  for(let xx=x0+1;xx<=x0+10;xx++) for(let y=gy-5;y<gy;y++) bset(xx,y,wall.wall);
  tset(x0+6,gy-5,21); // Fackel/Lampe
  const P=G.player; P.x=(x0+4)*T; P.y=(gy-3)*T; P.vx=P.vy=0; P.dir=-1; G.time=0.25; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2;
  window.H11={x0,gy,wood:wood.id,woodT:wood.tile,wall:wall.id,wallW:wall.wall}; return [wood.id,wood.tile,wall.id,wall.wall,gy,hour()]; },x);
 console.log('haus',JSON.stringify(info)); await shot('haus_0',800);
 // Spieler-Aktionen: links unten Boden abbauen und neu setzen, Wand dahinter abbauen und neu setzen
 console.log(await ev(()=>{ const {x0,gy}=H11; const o=[]; const P=G.player; P.inv[0]={id:H11.wood,n:50}; P.inv[1]={id:H11.wall,n:50};
   breakTile(x0+2,gy,true); o.push('nach Abbau boden '+tget(x0+2,gy)+' bg '+bget(x0+2,gy-1));
   return o.join(' | '); })); await shot('haus_1',600);
 console.log(await ev(()=>{ const {x0,gy}=H11; G.player.hot=0; const r=placeAt(H11.x0+2,H11.gy); return 'placed '+r+' tile '+tget(x0+2,gy)+' sky '+G.w.sky[x0+2]+' gy '+gy; })); await shot('haus_2',600);
 console.log(await ev(()=>{ const {x0,gy}=H11; const o=[]; for(let xx=x0-1;xx<=x0+4;xx++){ let s=''; for(let y=gy-7;y<=gy+1;y++) s+=(tget(xx,y)?'#':'.')+(bget(xx,y)?'b':' '); o.push(xx+':'+s+' sky'+G.w.sky[xx]); } return o.join('\n'); }));
};
