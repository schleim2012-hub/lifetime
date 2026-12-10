// alle Item-Icons als PNG-Daten ausgeben → /tmp/v25/icons.json
const fs=require('fs');
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await p.waitForTimeout(8000);
 const r=await ev(()=>{ const o={}; for(const id in ITEMS){ const u=GFX.iconURL[id]; o[id]={u:u||'',n:ITEMS[id].n,t:ITEMS[id].type||'',ic:ITEMS[id].ic||'',art:!!(ART.icons&&ART.icons[id])}; } return o; });
 fs.writeFileSync('/tmp/v25/icons.json',JSON.stringify(r)); console.log('ICONS',Object.keys(r).length); };
