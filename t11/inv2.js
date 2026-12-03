module.exports=async()=>{ await startGame(); await ev(()=>{ UI.open('inv'); UI.slotTap(2,'p'); }); await p.waitForTimeout(300);
 console.log(await ev(()=>document.querySelector('.inv11').outerHTML.slice(0,600)+'\n---\n'+document.querySelector('#pbody .invinfo').outerHTML.slice(0,600)+'\n'+(/inv11 \.info/.test(document.head.innerHTML))));};
