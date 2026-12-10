// Vorher/Nachher an Petes Stellen: Hof mit Kühen, Haus am See, Höhle, Nacht, Inventar
const S='/workspace/lifetime/shots/v24/'+(process.env.V24||'nachher')+'_';
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; window.__mr=Math.random; if(!window.__gw23){ window.__gw23=genWorld; genWorld=function(sd){ return window.__gw23(777001); }; } let s=424242; Math.random=function(){ s|=0; s=s+0x6D2B79F5|0; let t=Math.imul(s^s>>>15,1|s); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }); await startGame(); await ev(()=>{ Math.random=window.__mr; });
 const clean=()=>ev(()=>{ G.msgs=[]; G.flags.farMsg=true; try{ storyClose12&&storyClose12(true); }catch(e){} });
 const snap=async(n,w)=>{ await clean(); await p.waitForTimeout(w||1200); await p.screenshot({path:S+n+'.png'}); };
 // 1) Hof mit Kühen (wie Petes Bild)
 await log('hof',()=>{ const k=G.ents.find(e=>e.t==='kuhfrau'); if(!k) return 'keine'; const P=G.player; P.x=k.x-70; P.y=k.y+k.h-P.h; P.vx=P.vy=0; P.dir=1; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.time=0.3; G.weather=null; return {x:k.x/T|0,y:k.y/T|0}; });
 await snap('hof',1800);
 await ev(()=>{ G.time=0.57; }); await snap('hof_abend',1500);
 await ev(()=>{ G.time=0.95; }); await snap('hof_nacht');
 // 2) Haus am See
 await log('see',()=>{ const L=G.w.feat.lake; if(!L) return 'kein see'; const hs=G.w.feat.houses||[]; let best=null,bd=1e9; for(const h of hs){ const d=Math.min(Math.abs(h.x0-L.x1),Math.abs(h.x1-L.x0)); if(d<bd){ bd=d; best=h; } } const P=G.player; const x=best&&bd<80?Math.round((best.x0+best.x1)/2):L.x0-4; P.x=x*T; P.y=(surfaceY(x)-3)*T; P.vx=P.vy=0; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.time=0.3; G.ents=G.ents.filter(e=>e.kind!=='mob'||MOBS[e.t].animal); return {x,lake:[L.x0,L.x1],house:best,bd}; });
 await snap('see',1800);
 await ev(()=>{ G.time=0.51; }); await snap('see_abend',1500); await ev(()=>{ G.time=0.3; });
 await ev(()=>{ const P=G.player; P.x+=8*T; G.cam.x+=8*T; }); await snap('see_b',600);
 // 3) Höhle direkt unter der Oberfläche (eigener Schacht + Fackel)
 await ev(()=>{ const P=G.player; const x=Math.floor(G.w.spawn.x)-30; const s=surfaceY(x); for(let y=s;y<s+14;y++) for(let i=0;i<3;i++) tset(x+i,y,0); for(let i=-6;i<9;i++) for(let y=s+11;y<s+14;y++) tset(x+i,y,0); tset(x-5,s+13,21); P.x=(x+1)*T; P.y=(s+10)*T; P.vx=P.vy=0; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.time=0.3; try{ clearChunks20(); }catch(e){} });
 await snap('hoehle',1500);
 // 4) Parallax-Ruhe: Kamera schrittweise über Hügel, Hintergrund-Zeile vergleichen
 const par=await ev(async()=>{ const P=G.player; P.y=(surfaceY(Math.floor(P.x/T))-3)*T; const out=[]; for(let i=0;i<6;i++){ P.x+=T*3; P.y=(surfaceY(Math.floor(P.x/T))-3)*T; G.cam.x=P.x-G.VW/2; await new Promise(r=>setTimeout(r,120)); out.push(Math.round(G.cam.y)); } return out; });
 console.log('camY',JSON.stringify(par));
 await ev(()=>{ G.time=0.57; }); await snap('hoehle_abend',900);
 // 5) Inventar
 await ev(()=>{ const P=G.player; const x=Math.floor(G.w.spawn.x); P.x=x*T; P.y=(surfaceY(x)-3)*T; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.time=0.3; try{ const P=G.player; const ids=['notaxt','spitzhacke','eisenaxt','kettensaege','pistole','fackel','beeren','holz','stein','eisenbarren','knochen','kronkorken','kobaltbarren21','heiligbarren22','zahnpulver22','lebenskristall22','pylonenlanze22','glotzblick22'].filter(k=>ITEMS[k]); ids.forEach((k,i)=>P.inv[i]={id:k,n:1+i%5}); UI.refreshHot(); UI.open('inv'); }catch(e){} });
 await snap('inventar',900);
 await ev(()=>{ try{ UI.close&&UI.close(); }catch(e){} });
};
