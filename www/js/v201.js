// Lifetime 2.0.1 – Tiefe nur nach hinten: keine Vordergrund-Silhouetten, kein Schattenband an der Graskante, kein Dunst über Blöcken/Figuren
'use strict';
// 1) Vordergrund-Ebene (dunkle Grashalme/Felsen/Äste/Stalaktiten vor der Spielebene) komplett aus
if(typeof foreground20==='function') foreground20=function(){};
if(typeof sunShafts20==='function') sunShafts20=function(){};   // Lichtstrahlen lagen als Schleier über Blöcken
if(typeof caveShafts20==='function') caveShafts20=function(){};
// 2) Nebel: Bodennebel-Band (fx/v05a) hinter die Figuren legen, v20b-Bodennebel + Höhlendunst (lagen über Blöcken) entfallen
(function(){ const fogBand=_drawFog5; // v05a: Band nur oberhalb der geglätteten Bodenlinie
  drawFog=function(ox,oy){ // nach den Figuren: nur noch Reittier + Wetterpartikel (Schnee/Asche/Sand), keine Flächen
    try{ if(typeof drawMount20==='function') drawMount20(ox,oy); }catch(e){}
    if(!G.w||!G.w.feat||!G.w.feat.biomes) return; const ws=biomeWeights5(); if(!ws) return; const VW=G.VW, VH=G.VH; const P=G.player;
    if(P&&G.state==='play'){ const under=Math.floor(P.y/T)>G.w.sky[Math.floor(P.x/T)]+12; if(!under){
      if(ws.schnee&&Math.random()<ws.schnee*0.9) for(let i=0;i<2;i++) G.parts.push({x:G.cam.x+Math.random()*VW,y:G.cam.y-4,vx:-10+Math.random()*6,vy:22+Math.random()*14,life:7,col:Math.random()<0.7?'#ffffff':'#dce8f4',sz:1,leaf:true,ph:Math.random()*6});
      if(ws.verbrannt&&Math.random()<ws.verbrannt*0.7) G.parts.push({x:G.cam.x+Math.random()*VW,y:G.cam.y-4,vx:6,vy:14+Math.random()*8,life:7,col:Math.random()<0.85?'#4a4440':'#ff7a30',sz:1,leaf:true,ph:Math.random()*6,light:Math.random()<0.15?0.4:0});
      if((ws.wueste||ws.oedland)&&Math.random()<0.35*Math.max(ws.wueste||0,ws.oedland||0)) G.parts.push({x:G.cam.x-4,y:G.cam.y+VH*(0.3+Math.random()*0.6),vx:60+Math.random()*40,vy:(Math.random()-0.5)*6,life:8,col:ws.oedland?'#c88a6a':'#e8cc90',sz:1}); } } };
  // Bodennebel jetzt in der Welt-Ebene: nach Blöcken/Möbeln, vor den Figuren, leichter
  const _dw=drawWorld; drawWorld=function(){ const v=_dw.apply(this,arguments); try{ if(G.state==='play'&&G.w&&!(G.w.feat&&G.w.feat.sky20)){ /* 2.3: Bodennebel-Band entfernt (lag als dunkler Streifen über dem Boden) */ } }catch(e){} return v; };
})();
// 3) Licht: oberste Erdschichten unter der Graslinie bekommen Tageslicht (sanft abnehmend) – Abdunklung nur noch mit zunehmender Tiefe
(function(){ const _cl=computeLight; computeLight=function(x0,y0,w,h){ _cl(x0,y0,w,h); if(!G.w||!G.w.sky) return; const dl=dayLight(); const sky=G.w.sky, W=G.w.W;
  for(let i=0;i<w;i++){ const x=x0+i; if(x<0||x>=W) continue; const s=sky[x]; for(let k=0;k<6;k++){ const y=s+k, j=y-y0; if(j<0||j>=h) continue; const want=dl*(1-k*0.15); const q=j*w+i; if(LG[q]<want) LG[q]=want; } } }; })();
// 4) Farbkorrektur/Vignette über der Spielebene deutlich zurücknehmen (Blöcke und Figur klar)
grade=function(){ ctx.save(); ctx.globalCompositeOperation='saturation'; ctx.globalAlpha=0.08; ctx.fillStyle='#808080'; ctx.fillRect(0,0,G.VW,G.VH); ctx.restore(); };
(function(){ let vig=null; drawVignette=function(){ if(!vig||vig.width!==G.VW||vig.height!==G.VH){ vig=mkCanvas(G.VW,G.VH); const g=vig.getContext('2d'); const gr=g.createRadialGradient(G.VW/2,G.VH/2,Math.min(G.VW,G.VH)*0.62,G.VW/2,G.VH/2,Math.max(G.VW,G.VH)*0.75); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(8,4,2,0.28)'); g.fillStyle=gr; g.fillRect(0,0,G.VW,G.VH); } ctx.drawImage(vig,0,0); }; })();
try{ $('tver').textContent='Version 2.0.1'; }catch(e){}
