// Angriffs-/Treffer-Animation 2.4: Fernsehzombie, Schwester, Boss beim Angreifen
const S='/workspace/lifetime/shots/v24/'+(process.env.V24||'b')+'_';
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await p.waitForTimeout(3000);
 await ev(()=>{ UI.close(); const P=G.player; P.maxHp=P.hp=99999; G.time=0.35; const tx=Math.floor(P.x/T), ty=Math.floor(P.y/T); window.__a24=[]; for(const [t,dx] of [['tvzombie',-3],['nurse',3],['rex',7]]){ if(!MOBS[t]) continue; const e=makeMob(t,tx+dx,ty+1); G.ents.push(e); __a24.push(e); } });
 let trig={}; for(let f=0;f<14;f++){ await p.waitForTimeout(140); if(f%2===0) await p.screenshot({path:S+'anim_'+String(f).padStart(2,'0')+'.png',clip:{x:200,y:60,width:380,height:260}});
  const r=await ev(()=>__a24.map(e=>[e.t,e._s24?+(G.clock-e._s24.t).toFixed(2):null,e.dead?1:0])); for(const [t,a] of r) if(a!==null&&a<0.5) trig[t]=(trig[t]||0)+1; }
 console.log('ANIM',JSON.stringify(trig),JSON.stringify(await ev(()=>__a24.map(e=>[e.t,Math.round(e.x-G.player.x),e.hp])))); };
