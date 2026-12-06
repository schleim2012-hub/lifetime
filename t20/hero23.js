// Posen-Blatt des neuen Helden: shots/v23/held_posen.png (6x vergrößert)
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame();
 const url=await ev(()=>{ const P=G.player; const look=heroLook9(P); const L=[]; for(let f=0;f<4;f++) L.push(['idle',f]); for(let f=0;f<14;f++) L.push(['walk',f]); L.push(['jump',0],['fall',0]); for(let f=0;f<6;f++) L.push(['swing',f]); for(const a of [0.4,1.2,1.57,2.0,2.7]) L.push(['aim',0,a]); L.push(['hurt',0],['climb',0],['climb',1],['sit',0]);
   const S=4, cols=12, cw=H23.W*S, ch=H23.H*S; const c=document.createElement('canvas'); c.width=cols*cw; c.height=Math.ceil(L.length/cols)*ch; const g=c.getContext('2d'); g.imageSmoothingEnabled=false; g.fillStyle='#7a9a7a'; g.fillRect(0,0,c.width,c.height);
   L.forEach(([an,f,a],i)=>{ const fr=frame23(an,f,look,a); const x=(i%cols)*cw, y=Math.floor(i/cols)*ch; g.fillStyle='rgba(0,0,0,.08)'; g.fillRect(x,y+H23.FY*S,cw,2); g.drawImage(fr.body,x,y,cw,ch); const ic=GFX.icons['spitzhacke']||GFX.icons['axt']; g.drawImage(fr.arm,x,y,cw,ch); g.fillStyle='#000'; g.font='12px sans-serif'; g.fillText(an+f,x+3,y+12); });
   return c.toDataURL(); });
 require('fs').writeFileSync('/workspace/lifetime/shots/v23/held_posen.png',Buffer.from(url.split(',')[1],'base64')); };
