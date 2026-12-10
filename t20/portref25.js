const fs=require('fs');
module.exports=async()=>{ await startGame(); await p.waitForTimeout(4000);
 const r=await ev(()=>{ const out={}; const up=(cv)=>{const c=document.createElement('canvas');c.width=cv.width*6;c.height=cv.height*6;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(cv,0,0,c.width,c.height);return c.toDataURL();};
  out.hero=up(heroFrame9('stand',heroLook9(G.player)).cv);
  for(const k of ['kater','krawatte','frosch']){ try{ out[k]=up(getSprite(k,'i').cv);}catch(e){out[k]=String(e);} } return out; });
 for(const k in r){ if(r[k].startsWith('data:')) fs.writeFileSync('/tmp/v25/ref_'+k+'.png',Buffer.from(r[k].split(',')[1],'base64')); else console.log(k,r[k]); } };
