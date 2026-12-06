// Alle Item-Icons als Raster → shots/v23/<V23>_icons.png
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await p.waitForTimeout(9000);
 const url=await ev(async()=>{ const ids=Object.keys(ITEMS).filter(k=>k!=='hand'&&GFX.iconURL[k]); const C=24, S=40; const c=document.createElement('canvas'); c.width=C*S; c.height=Math.ceil(ids.length/C)*S; const g=c.getContext('2d'); g.fillStyle='#2a3a6a'; g.fillRect(0,0,c.width,c.height);
   for(let i=0;i<ids.length;i++){ const im=new Image(); im.src=GFX.iconURL[ids[i]]; await new Promise(r=>{ im.onload=r; im.onerror=r; }); const x=(i%C)*S, y=Math.floor(i/C)*S; g.fillStyle='#3a4f8a'; g.fillRect(x+2,y+2,S-4,S-4); g.imageSmoothingEnabled=false; g.drawImage(im,x+4,y+4,32,32); }
   return c.toDataURL(); });
 require('fs').writeFileSync('/workspace/lifetime/shots/v23/'+(process.env.V23||'nachher')+'_icons.png',Buffer.from(url.split(',')[1],'base64')); };
