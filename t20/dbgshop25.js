module.exports=async()=>{ await startGame(); await p.waitForTimeout(3000);
 const r=await ev(async()=>{ const out=[]; const P=G.player; const wait=ms=>new Promise(r=>setTimeout(r,ms));
  for(const k in NPCS){ const d=NPCS[k]; if(!d.trade) continue; const n=makeNPC(k,P.x+30,P.y); n.met=true; G.ents.push(n); UI.talk(n); try{ clearInterval(UI.dlgTimer); UI.dlg=null; }catch(e){} UI.npcAct('trade'); UI.renderNPC(); await wait(50);
   out.push([k,!!(d.trader||d.buy),UI.npcTrade,UI.tab,!!UI.npc,document.querySelectorAll('[data-shop23]').length,($('pbody').innerText||'').replace(/\s+/g,' ').slice(0,160)]); UI.close(); G.ents=G.ents.filter(e=>e!==n); } return out; });
 for(const x of r) console.log('S',JSON.stringify(x)); };
