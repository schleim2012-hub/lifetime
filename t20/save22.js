module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='mittel'; }); await startGame();
 const a=await ev(()=>{ startHard21(); const w=G.w; const P=G.player; P.inv[0]={id:'lebenskristall22',n:1}; P.sel=0; useHeld(0.1,null,null,true); let n237=0; for(const t of w.tiles) if(t===237||t===238||t===239) n237++; const tk=Object.values(w.feat.tree10).filter(k=>k==='V'||k==='P').length; G.flags.mech22={zer:1}; saveGame(true); return {hall:w.feat.hall22,n237,tk,lk:P.lk22,mhp:maxHp(),lf:w.feat.lf22,lk22:w.feat.lk22}; });
 const b=await ev(()=>{ G.flags={}; const ok=loadGame(); const w=G.w; const P=G.player; let n237=0; for(const t of w.tiles) if(t===237||t===238||t===239) n237++; const tk=Object.values(w.feat.tree10).filter(k=>k==='V'||k==='P').length; return {ok,hall:w.feat.hall22,n237,tk,lk:P.lk22,mhp:maxHp(),mech:G.flags.mech22,lf:w.feat.lf22}; });
 console.log('save22',JSON.stringify(a)); console.log('load22',JSON.stringify(b));
 // alter 2.1-Hardmode-Spielstand ohne Heiligtum: wird beim Laden nachgerüstet
 const m=await ev(()=>{ const w=G.w; delete w.feat.hall22; delete w.feat.lf22; delete w.feat.lk22; w.feat.str21=w.feat.str21.filter(s=>s.k!=='heiligtum'); saveGame(true); const t0=performance.now(); loadGame(); return {ms:Math.round(performance.now()-t0),hall:G.w.feat.hall22,lk:G.w.feat.lk22,lf:G.w.feat.lf22}; }); console.log('mig22',JSON.stringify(m));
};
