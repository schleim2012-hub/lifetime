module.exports=async()=>{ await startGame(); const x=await flatX(); await go(x); await p.waitForTimeout(800);
 const r=await ev(()=>{ G.paused=true; const cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width*b.height-a.width*a.height)[0]; const g=cv.getContext('2d');
  const band=y=>g.getImageData(0,y,200,14).data; render(); const A=band(76), B=band(58); const out=[];
  const df=(a,b)=>{ let s=0; for(let i=0;i<a.length;i+=4) s+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1]); return s; };
  const names=Object.keys(window).filter(k=>/^(draw|render|paint)/i.test(k)&&typeof window[k]==='function');
  for(const n of names){ const f=window[n]; window[n]=function(){}; try{ render(); const v=df(band(76),A)-df(band(58),B); if(Math.abs(v)>500) out.push(n+':'+v); }catch(e){ } window[n]=f; }
  return out.join(' '); }); console.log(r); };
