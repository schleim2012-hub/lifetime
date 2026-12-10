module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await p.waitForTimeout(2500);
 console.log('D',JSON.stringify(await ev(()=>{ addItem('holz',99); UI.open('craft'); const r=s=>{ const e=document.querySelector(s); if(!e) return null; const b=e.getBoundingClientRect(); const cs=getComputedStyle(e); return [b.x|0,b.y|0,b.width|0,b.height|0,cs.overflowX,cs.display,e.scrollWidth]; };
  const l=$('crlist11'); l.scrollTop=300; const k1=JSON.stringify(U24.scr); UI.renderPanel(); const a=$('crlist11').scrollTop; const k2=JSON.stringify(U24.scr); $('crlist11').scrollTop=300; UI.renderCraft(); const b=$('crlist11').scrollTop;
  return {tabs:r('.cr11tabs'),pb:r('#pbody'),cr:r('.cr24'),list:r('#crlist11'),a,b,k1,k2,dep:U24.dep,par:$('crlist11').parentElement.className}; })));
};
