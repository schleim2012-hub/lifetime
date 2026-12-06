// Petes Zusatz: Wohnen/Zimmer-Gegenstand, 1-Tag-Anwerben, Verkaufen/Rückkauf → shots/v23/npc23_*.png
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await p.waitForTimeout(4000);
 const r=await ev(()=>{ const out={}; const P=G.player; out.missingIng=[]; for(const k in NPCI23){ for(const i in NPCI23[k].r) if(!ITEMS[i]) out.missingIng.push(k+':'+i); }
  // Zimmer bauen: 12×7 innen, rechts neben Spawn, oben in der Luft
  const WT=+Object.keys(TILES).find(t=>/^Stein$|^Holzbretter$|^Bretter$/.test(TILES[t].n)&&TILES[t].s); out.WT=WT; const sx=Math.floor(P.x/T)+6, sy=Math.floor(P.y/T)-14; const W=12,H=6;
  for(let x=sx-1;x<=sx+W;x++)for(let y=sy-1;y<=sy+H;y++){ const edge=x===sx-1||x===sx+W||y===sy-1||y===sy+H; tset(x,y,edge?WT:0); bset(x,y,1); }
  // Tür links (2 hoch: Tile 19)
  tset(sx-1,sy+H-1,19); tset(sx-1,sy+H-2,19); tset(sx-1,sy+H-3,19);
  const fid=n=>+Object.keys(TILES).find(t=>TILES[t].n===n); out.ids={tisch:fid('Tisch'),stuhl:fid('Stuhl'),fackel:Object.keys(TILES).find(t=>TILES[t].light>0&&!TILES[t].s)};
  tset(sx+2,sy+H-1,out.ids.tisch); tset(sx+4,sy+H-1,out.ids.stuhl); tset(sx+6,sy+1,+out.ids.fackel);
  houseCheck10(sx+3,sy+2); out.before=JSON.stringify(rooms23().map(o=>[o.ok,o.miss,o.npc]));
  // Berta muss existieren
  let b=npcEnt23('kuhfrau'); if(!b){ G.ents.push(makeNPC('kuhfrau',sx+20,sy)); b=npcEnt23('kuhfrau'); } out.berta=!!b;
  tset(sx+8,sy+H-1,TID23.kuhfrau); out.dbg=[TID23.kuhfrau,tget(sx+8,sy+H-1),TILES[TID23.kuhfrau].n,JSON.stringify(room23(sx+3,sy+2).items)];
  return {out,sx,sy}; });
 await p.waitForTimeout(300); await p.waitForTimeout(4500);
 const r2=await ev(()=>({rooms:rooms23().map(o=>[o.ok,o.miss,o.npc,o.items]), home:(npcEnt23('kuhfrau')||{}).home}));
 console.log('NPC23',JSON.stringify(r.out),JSON.stringify(r2));
 await ev(([sx,sy])=>{ G.cam.x=sx*T-G.VW/2+90; G.cam.y=sy*T-G.VH/2+50; G.player.x=sx*T+60; G.player.y=(sy+5)*T-40; G.time=0.3; },[r.sx,r.sy]); await p.waitForTimeout(1200); await shot('npc23_zimmer');
 await ev(()=>{ UI.open('home23'); }); await p.waitForTimeout(500); await p.waitForTimeout(4500); await ev(()=>UI.renderPanel()); await p.waitForTimeout(300); await shot('npc23_wohnungen'); await ev(()=>UI.close());
 // Laden
 await ev(()=>{ const n=G.ents.find(e=>e.kind==='npc'&&(NPCS[e.t].trader||NPCS[e.t].buy))||(()=>{ const P=G.player; G.ents.push(makeNPC('uschi',Math.floor(P.x/T)+2,Math.floor(P.y/T))); return npcEnt23('uschi'); })(); addItem('kronkorken',200); addItem('fleisch',6); addItem('knochen',9); UI.npc=n; UI.npcTrade=true; UI.dlg=null; UI.say=null; UI.open('npc'); UI.npc=n; UI.renderPanel(); UI.dlg.shown=1e9; UI.dlg.i=UI.dlg.pages.length-1; UI.renderNPC(); });
 await p.waitForTimeout(400); await shot('npc23_kaufen');
 await p.click('[data-shop23="sell"]'); await p.waitForTimeout(300); await shot('npc23_verkaufen');
 await p.click('[data-sell23^="knochen"]'); await p.waitForTimeout(200); await p.click('[data-shop23="back"]'); await p.waitForTimeout(300); await shot('npc23_rueckkauf');
 const r3=await ev(()=>({back:G.flags.back23,kk:countItem('kronkorken')})); console.log('SHOP23',JSON.stringify(r3));
 // Anheuern
 const r4=await ev(()=>{ UI.close(); const n=npcEnt23('gerda')||(()=>{ const P=G.player; G.ents.push(makeNPC('gerda',Math.floor(P.x/T)+3,Math.floor(P.y/T))); return npcEnt23('gerda'); })(); if(!n) return 'keine gerda'; n.recruited=false; UI.npc=n; UI.npcTrade=false; UI.open('npc'); UI.npc=n; UI.renderPanel(); UI.dlg.shown=1e9; UI.dlg.i=UI.dlg.pages.length-1; UI.renderNPC(); const hb=!!document.querySelector('[data-n="hire23"]'); UI.npcAct('hire23'); const a=[hb,n.recruited,n.hire23]; UI.close(); G.day++; G.time=0.05; V23E.tick=0; return a; });
 await p.waitForTimeout(800); const r5=await ev(()=>{ const n=npcEnt23('gerda'); return n&&[n.recruited,n.hire23,n.mode]; }); console.log('HIRE23',JSON.stringify(r4),JSON.stringify(r5));
};
