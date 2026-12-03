module.exports=async()=>{ await ev(()=>{ localStorage.removeItem('lifetime_intro_seen'); beginNew5(); }); await p.waitForTimeout(3000);
 await log('vid',()=>{ const v=document.querySelector('#intro9 video'); return v?{t:v.currentTime,muted:v.muted,rs:v.readyState,err:v.error&&v.error.code,state:G.state}:{none:1,state:G.state}; }); await shot('intro_video',0);
 await p.mouse.click(300,200); await p.waitForTimeout(700); await shot('intro_wald',0); await log('after',()=>({state:G.state,intro:!!document.getElementById('intro9'),wald:!!document.getElementById('wald9')})); };
