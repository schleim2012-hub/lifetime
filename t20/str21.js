const S='/workspace/lifetime/shots/v21/';
module.exports=async()=>{ await startGame();
 const tp=async(n,f)=>{ await ev(f); await p.waitForTimeout(1600); await p.screenshot({path:S+n+'.png'}); };
 const at=(x,y)=>`const P=G.player; P.x=${x}*T; P.y=(${y})*T; P.vx=P.vy=0; G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.time=0.3; G.flags.farMsg=true; try{ storyClose12(true); }catch(e){}`;
 const st=await ev(()=>G.w.feat.str21);
 const g=k=>st.find(s=>s.k===k);
 const d=g('verlies'), py=g('pyramide'), te=g('tempel'), co=g('verderbnis');
 if(d){ await tp('verlies_eingang',new Function(at(d.ex+9,d.gy-3))); await tp('verlies_halle',new Function(at(d.ex+14,d.gy+1+8+5))); }
 if(py){ await tp('pyramide_aussen',new Function(at(py.cx+28,py.gy-3))); await tp('pyramide_kammer',new Function(at(py.cx-4,py.y1-3))); }
 if(te){ await tp('tempel',new Function(at(te.cx-10,te.y0+7))); }
 if(co){ await tp('verderbnis',new Function(at(co.x0+8,`surfaceY(${co.x0+8})-3`))); await tp('verderbnis_schlucht',new Function(at(Math.round(co.x0+(co.x1-co.x0)*0.2)+3,`surfaceY(${Math.round(co.x0+(co.x1-co.x0)*0.2)+3})-3`))); }
 await log('str',()=>G.w.feat.str21.map(s=>s.k+':'+s.x0+'-'+s.x1+' gy'+s.gy)); await log('near',()=>G.ents.filter(e=>e.kind==='mob'&&Math.abs(e.x-G.player.x)<600).map(e=>e.t));
};
