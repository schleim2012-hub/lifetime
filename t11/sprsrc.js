module.exports=async()=>{ await startGame(); await p.waitForTimeout(3000);
 console.log(await ev(()=>{ const P=G.player; const o=[]; const tx=Math.floor(P.x/T)+3, ty=Math.floor((P.y+P.h-1)/T);
  for(const t in MOBS){ let e; try{ e=makeMob(t,tx,ty); G.ents.push(e); for(let i=0;i<3;i++) try{ updateMob(e,0.016); }catch(er){} }catch(er){ o.push(t+': ERR'); continue; }
   const k=e.look||e.t; const src=A9MAP[k]?'A9:'+A9MAP[k].art:(typeof ARTI!=='undefined'&&ARTI.crea[k])?'ARTcrea':(LOOKS[k]?'LOOKS':'?');
   const s=getSprite(k,'i'); o.push(t+'('+MOBS[t].n+')'+' key='+k+' src='+src+' h='+(s&&s.h)+(MOBS[t].pete?' PETE':'')+(MOBS[t].boss?' BOSS':'')); G.ents.splice(G.ents.indexOf(e),1); }
  return o.join('\n'); }));
 console.log(await ev(()=>{ const n=G.ents.filter(e=>e.kind!=='mob'&&e.kind!=='drop').map(e=>e.kind+':'+(e.look||e.t)+(A9MAP[e.look||e.t]?' A9':'')); return [...new Set(n)].join(' '); }));
 console.log(await ev(()=>'LOOKS: '+Object.keys(LOOKS).join(' ')+'\nA9MAP: '+Object.keys(A9MAP).join(' ')+'\nARTcrea: '+(typeof ARTI!=='undefined'?Object.keys(ARTI.crea).join(' '):'')));
};
