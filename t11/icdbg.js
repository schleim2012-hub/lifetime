module.exports=async()=>{ await startGame(); await p.waitForTimeout(6000);
 console.log(await ev(()=>{ const o=[]; for(const id in ICO10){ try{ const c=mkCanvas(16,16); ICO10[id](c.getContext('2d')); }catch(e){ o.push(id+':'+e.message); } } return o.join(' | ')||'alle ok'; })); };
