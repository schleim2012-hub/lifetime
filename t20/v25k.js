// nur Szene 6 (Kriecher/Glibber) – schneller Durchlauf
const S='/workspace/lifetime/shots/v25/'; const V=process.env.V25||'';
module.exports=async()=>{ await startGame(); await p.waitForTimeout(3000); await ev(()=>{ try{ UI.close(); }catch(e){} });
 const src=require('fs').readFileSync(__dirname+'/v25.js','utf8'); const place=src.match(/const place=`([^`]+)`/)[1]; await ev(`window.__pl=${place}`); const fx=await flatX();
 const body=src.slice(src.indexOf('// 6) Kriecher')); const code=body.slice(body.indexOf('\n')+1, body.lastIndexOf('};'));
 await (new Function('ev','p','S','V','fx','log','return (async()=>{'+code+'})()'))(ev,p,S,V,fx,log); };
