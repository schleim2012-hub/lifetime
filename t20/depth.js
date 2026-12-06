module.exports=async()=>{ const tag=process.env.D20||'nachher';
 await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await ev(()=>{ G.player.inv[4]={id:'fackel',n:20}; });
 const x=await flatX(); await go(x); await ev(()=>{ G.time=0.3; }); await p.waitForTimeout(1500); await shot('tiefe_'+tag+'_oberflaeche');
 await ev(()=>{ G.time=0.78; }); await p.waitForTimeout(1200); await shot('tiefe_'+tag+'_abend');
 // Höhle: Raum ausheben + Fackeln
 await ev(()=>{ const P=G.player; const cx=Math.floor(P.x/T), cy=surfaceY(cx)+40; for(let a=-22;a<=22;a++)for(let b=-6;b<=5;b++){ if((a*a)/484+(b*b)/36<1) tset(cx+a,cy+b,0); } tset(cx-8,cy+2,21); tset(cx+9,cy+1,21); P.x=cx*T; P.y=(cy+2)*T; P.vx=P.vy=0; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2;
   const m=makeMob('schlurfer',cx+6,cy+3); G.ents.push(m); G.time=0.3; });
 await p.waitForTimeout(1500); await shot('tiefe_'+tag+'_hoehle');
 // Schuss
 await ev(()=>{ const P=G.player; const k=Object.keys(ITEMS).find(k=>ITEMS[k].ranged&&ITEMS[k].ranged.ammo!=='pfeil'); P.inv[P.sel]={id:k,n:1}; addItem(ITEMS[k].ranged.ammo,50); UI.refreshHot(); fireAt(ITEMS[k],P.x+200,P.y+10); });
 await p.waitForTimeout(16); await shot('tiefe_'+tag+'_schuss');
};
