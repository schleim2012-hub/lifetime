module.exports=async()=>{ await startGame();
 const tp=async(k,dx,dy,name,wait,pre)=>{ await ev(([k,dx,dy,pre])=>{ const s=G.w.feat.str11.find(q=>q.k===k); const P=G.player; const x=Math.round((s.x0+s.x1)/2)+dx; const y=(k==='labor'?s.top+8:s.gy)-1+dy; P.x=x*T; P.y=(y+1)*T-P.h; P.vx=P.vy=0; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH*0.55; G.msgs=[]; G.time=pre&&pre.time!=null?pre.time:0.35; for(const e of G.ents) if(e.kind==='mob') e.sleep=true; if(pre&&pre.alarm){ s.alarmDone=0; } },[k,dx,dy,pre||null]); await p.waitForTimeout(wait||1500); await ev(()=>{ G.msgs=[]; }); await shot(name,200); };
 await tp('pub',0,0,'pub',1500); await tp('pub',0,0,'pub_nacht',1800,{time:0.92});
 await tp('labor',-14,0,'labor_eingang',1200); await tp('labor',0,0,'labor',1800,{alarm:1}); await tp('labor',4,7,'labor_unten',1200);
 await tp('schule',0,0,'schule',4500); await tp('schule',-8,7,'schule_keller',1500);
 await tp('tanke',0,0,'tankstelle',1500);
 console.log(await ev(()=>G.w.feat.str11.map(s=>s.k+':'+(s.seen?'seen':'-')+(s.alarmDone?' alarm':'')).join(' ')));
};
