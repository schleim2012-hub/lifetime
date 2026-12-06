// Animationsblatt: Original-Stand | bereinigt | Lauf 0-7 | Angriff 0-3 | Treffer → shots/v23/anim_<gruppe>.png
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await p.waitForTimeout(1500);
 const groups=(process.env.A23||'knochenwache,mumie,echsenkrieger,kuerbiskopf,frostmann,soldat,bulle,schwester,schlurfer,kettenkalle,krawatte,kuhfrau').split(';');
 for(let gi=0;gi<groups.length;gi++){ const ids=groups[gi].split(',');
  const url=await ev((ids)=>{ const codes=['O','i','W0','W1','W2','W3','W4','W5','W6','W7','A0','A1','A2','A3','H0'];
   const S=3; const cw=70*S, ch=70*S; const c=document.createElement('canvas'); c.width=codes.length*cw; c.height=ids.length*ch; const g=c.getContext('2d'); g.imageSmoothingEnabled=false; g.fillStyle='#86a486'; g.fillRect(0,0,c.width,c.height); g.font='14px sans-serif';
   ids.forEach((id,r)=>{ codes.forEach((cd,i)=>{ let s; try{ if(cd==='O'){ C23.on=false; s=getSprite(id,'i'); C23.on=true; } else s=getSprite(id,cd); }catch(e){ C23.on=true; return; } if(!s||!s.cv) return; const an=spriteAnchor(id); const x=i*cw+cw/2, y=r*ch+ch-12;
     g.drawImage(s.cv,Math.round(x-(cd==='O'?Math.round(s.cv.width/2):an.ax)*S),Math.round(y-(cd==='O'?s.cv.height-1:an.ay)*S),s.cv.width*S,s.cv.height*S); g.fillStyle='rgba(0,0,0,.25)'; g.fillRect(i*cw,y,cw,1); if(r===0){ g.fillStyle='#000'; g.fillText(cd,i*cw+4,14); } }); g.fillStyle='#000'; g.fillText(id,4,r*ch+30); });
   return c.toDataURL(); },ids);
  require('fs').writeFileSync('/workspace/lifetime/shots/v23/anim_'+gi+'.png',Buffer.from(url.split(',')[1],'base64')); } };
