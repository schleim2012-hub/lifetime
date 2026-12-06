module.exports=async()=>{ for(let k=0;k<6;k++){ await startGame(); await log('str',()=>G.w.feat.str21.map(s=>s.k+(s.x1-s.x0)).join(',')); } };
