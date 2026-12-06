const fs=require('fs');
module.exports=async()=>{ await startGame(); await p.waitForTimeout(3000);
 const r=await ev(()=>{ const out=[]; const old=ctx; const items=[];
  for(const t of Object.keys(MOBS)){ if(MOBS[t].cann){ for(const lk of ['ghul_m','ghul_f','ghul_boss']) items.push({t,lk,lab:t+' ('+lk+')'}); } else items.push({t,lab:t}); }
  for(const t of Object.keys(NPCS)) items.push({t,npc:true,lab:'NPC '+t});
  for(const it of items){ const c=document.createElement('canvas'); c.width=200; c.height=150; const g=c.getContext('2d'); g.imageSmoothingEnabled=false; ctx=g; let ok=true;
    try{ const e=it.npc?makeNPC(it.t,0,0):makeMob(it.t,0,0); e.sleep=false; e.dir=1; if(it.lk){ e.look=it.lk; e.wpn='hackebeil'; } e.x=100-e.w/2; e.y=140-e.h; e.hurtT=0; e.met=true; drawEnt(e,0,0); }catch(err){ ok=String(err).slice(0,60); } ctx=old;
    out.push({lab:it.lab,url:c.toDataURL(),ok}); } return out; });
 const dir='/tmp/lu20_'+Date.now()+'/'; fs.mkdirSync(dir); console.log('dir',dir);
 r.forEach((x,i)=>fs.writeFileSync(dir+String(i).padStart(3,'0')+'__'+x.lab.replace(/[^a-zA-Z0-9_ ()-]/g,'')+'.png',Buffer.from(x.url.split(',')[1],'base64')));
 console.log('figuren',r.length,'fehler',JSON.stringify(r.filter(x=>x.ok!==true).map(x=>x.lab+':'+x.ok))); };
