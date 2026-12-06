// Lifetime 2.2.1 – Pete-Stil: neue Icons für alle 2.1/2.2-Gegenstände, dezente Neon-Akzente bei Nacht, Version
'use strict';
// ---------- Icons (art-src/v221/make221c.py) ----------
(function(){ if(typeof ARTICO221==='undefined') return; const mk=u=>{ const i=new Image(); i.src=u; return i; };
  for(const k in ARTICO221.icons){ if(!ITEMS[k]) continue; ART.icons[k]=ARTICO221.icons[k]; ARTI.icons[k]=mk(ARTICO221.icons16[k]); try{ if(typeof ICO10!=='undefined') delete ICO10[k]; if(typeof ICO111!=='undefined') delete ICO111[k]; }catch(e){} }
  const go=()=>{ try{ applyArtIcons(); if(G.player&&UI.refreshHot) UI.refreshHot(); }catch(e){} };
  setTimeout(go,700); setTimeout(go,2200); setTimeout(go,6500); })();

// ---------- Neon bei Nacht: dezent, gezielt, ohne die Spielebene zu überstrahlen ----------
const NEON221={spr:{},pts:[],t:0,ff:[],on:localStorage.getItem('lifetime_neon')!=='0'};
function neonSpr221(hex){ let c=NEON221.spr[hex]; if(c) return c; c=mkCanvas(32,32); const g=c.getContext('2d'); const r=parseInt(hex.slice(1,3),16), gg=parseInt(hex.slice(3,5),16), b=parseInt(hex.slice(5,7),16);
  const gr=g.createRadialGradient(16,16,0,16,16,16); gr.addColorStop(0,`rgba(${r},${gg},${b},1)`); gr.addColorStop(0.25,`rgba(${r},${gg},${b},0.55)`); gr.addColorStop(0.6,`rgba(${r},${gg},${b},0.14)`); gr.addColorStop(1,`rgba(${r},${gg},${b},0)`);
  g.fillStyle=gr; g.fillRect(0,0,32,32); NEON221.spr[hex]=c; return c; }
// [Farbe, Radius px, Stärke, Art]  Art: 0 ruhig, 1 Neon-Puls, 2 Neon-Flackern, 3 Erz (nur freiliegend)
const NC221={21:['#ffa040',16,0.13,0],22:['#ff9030',20,0.14,0],24:['#ff8030',16,0.12,0],57:['#ffd070',18,0.12,0],58:['#ffb050',12,0.12,0],59:['#ffb050',12,0.12,0],60:['#ffc060',14,0.13,0],70:['#ff8a30',14,0.11,0],72:['#9aff7a',12,0.14,0],
  55:['#5ad8ff',12,0.16,1],77:['#ff3a3a',10,0.18,1],85:['#9aff5a',14,0.16,1],170:['#fff0b0',12,0.10,0],171:['#ff5ad0',12,0.20,1],173:['#ff3fa0',22,0.26,2],180:['#ffb040',16,0.18,2],181:['#7ad8ff',14,0.18,1],183:['#6aff9a',12,0.16,1],184:['#4af0ff',22,0.24,1],
  204:['#c070ff',16,0.20,1],210:['#7dff6a',12,0.18,1],219:['#ff5a3a',16,0.18,1],221:['#5ae8ff',24,0.22,1],
  40:['#6af0ff',8,0.16,3],73:['#c070ff',10,0.20,3],128:['#c8d8ff',8,0.16,3],133:['#ff8a30',9,0.20,3],233:['#4a8aff',9,0.22,3],234:['#4aff7a',9,0.20,3],235:['#ff4a4a',9,0.20,3],240:['#9af4ff',12,0.24,1],241:['#ff4a6a',10,0.22,1],242:['#ffe050',9,0.18,1]};
const LICHTKETTE221=['#ff5ad0','#5af0ff','#ffe050','#7dff6a'];
function night221(){ const dl=dayLight(); return Math.max(0,Math.min(1,(1-dl)/0.7)); }
function exposed221(x,y){ for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const t=tget(x+dx,y+dy); if(!t||!(TILES[t]&&TILES[t].s)) return true; } return false; }
function scan221(v){ const w=G.w, pts=[]; const city=(x)=>{ try{ return biomeAt(x)==='stadt'; }catch(e){ return false; } };
  for(let y=v.y0;y<=v.y1;y++) for(let x=v.x0;x<=v.x1;x++){ const t=tget(x,y); if(!t) continue; const c=NC221[t];
    if(c){ if(c[3]===3&&!exposed221(x,y)) continue; const deep=y>(w.sky[x]||0)+10; pts.push({x:x*T+8,y:y*T+8,c:t===171?LICHTKETTE221[(x+y)&3]:c[0],r:c[1],a:c[2],k:c[3],deep,h:(x*73+y*151)%628/100}); }
    else if(t===12&&city(x)&&((x*31+y*17)%7)<4&&!(y>(w.sky[x]||0)+6)){ pts.push({x:x*T+8,y:y*T+8,c:((x*13+y*7)%5===0)?'#a8d8ff':'#ffd890',r:11,a:0.12,k:0,deep:false,h:(x*7+y)%6}); }
    if(pts.length>320) return pts; }
  return pts; }
function ffTick221(dt,n){ const F=NEON221.ff; const P=G.player; if(!P||n<0.5||G.w.feat.sky20){ F.length=0; return; }
  const px=Math.floor((P.x+P.w/2)/T); let b=''; try{ b=biomeAt(px); }catch(e){} const ok=(b==='wald'||b==='kiefer'||(typeof inHall22==='function'&&inHall22(px)))&&P.y/T<(G.w.sky[px]||0)+6;
  const want=ok?10:0; while(F.length<want){ const x=G.cam.x+Math.random()*G.VW, tx=Math.floor(x/T); const sy=(G.w.sky[tx]||80)*T; F.push({x,y:sy-10-Math.random()*70,vx:(Math.random()-0.5)*14,vy:(Math.random()-0.5)*8,ph:Math.random()*6.28,life:6+Math.random()*8}); }
  for(let i=F.length-1;i>=0;i--){ const f=F[i]; f.life-=dt; f.ph+=dt*(1.6+Math.sin(f.ph*0.3)); f.vx+=(Math.random()-0.5)*20*dt; f.vy+=(Math.random()-0.5)*16*dt; f.vx*=0.98; f.vy*=0.98; f.x+=f.vx*dt; f.y+=f.vy*dt;
    if(f.life<=0||f.x<G.cam.x-60||f.x>G.cam.x+G.VW+60||F.length>want) F.splice(i,1); } }
function eyes221(ox,oy,n){ for(const e of G.ents){ if(e.dead||e.kind!=='mob') continue; const d=MOBS[e.t]; if(!d||d.boss||d.part22||d.animal||!(d.dmg>0)) continue; if(e.sleep) continue;
    const x=e.x+e.w/2+ox, y=e.y+oy; if(x<-20||x>G.VW+20||y<-40||y>G.VH+20) continue; const dir=e.dir||(e.vx<0?-1:1);
    const col=d.zombie||d.undead?'#ff3a2a':d.fly?'#ffe040':'#ffb030'; const s=neonSpr221(col); const ex=x+dir*e.w*0.2, ey=y+Math.min(10,e.h*0.17); ctx.globalAlpha=0.32*n; ctx.drawImage(s,ex-5,ey-5,10,10); } }
const _drawLight221=drawLight; drawLight=function(v){ const r=_drawLight221.apply(this,arguments);
  try{ if(!NEON221.on||G.state!=='play'||!G.w||!v) return r; const n=night221(); const now=G.clock||0; const ox=v.ox!=null?v.ox:-Math.round(G.cam.x), oy=v.oy!=null?v.oy:-Math.round(G.cam.y);
    if(now-NEON221.t>0.3||now<NEON221.t){ NEON221.t=now; NEON221.pts=scan221(v); }
    const dt=Math.min(0.05,Math.max(0,now-(NEON221.lt||now))); NEON221.lt=now; ffTick221(dt,n);
    ctx.save(); ctx.globalCompositeOperation='lighter';
    for(const p of NEON221.pts){ const w=p.deep?0.85:n; if(w<0.05) continue; let a=p.a*w; if(p.k===1) a*=0.85+0.15*Math.sin(now*2.2+p.h); else if(p.k===2){ const f=Math.sin(now*13+p.h*3)+Math.sin(now*3.1+p.h); a*=f>1.75?0.25:1; } else if(p.k===3) a*=0.7+0.3*Math.max(0,Math.sin(now*1.3+p.h));
      const s=neonSpr221(p.c), R=p.r; ctx.globalAlpha=Math.min(0.35,a); ctx.drawImage(s,p.x+ox-R,p.y+oy-R,R*2,R*2); }
    if(n>0.15){ eyes221(ox,oy,n);
      for(const f of NEON221.ff){ const b=Math.max(0,Math.sin(f.ph)); if(b<0.05) continue; const x=f.x+ox, y=f.y+oy; ctx.globalAlpha=0.32*b*n; ctx.drawImage(neonSpr221('#d8ff6a'),x-7,y-7,14,14); ctx.globalAlpha=0.9*b*n; ctx.fillStyle='#f4ffb0'; ctx.fillRect(Math.round(x),Math.round(y),2,2); } }
    // Kabel: nur in der Kabelansicht (wie im Original), dezent leuchtend
    if(n>0.15&&((typeof wireView9==='function'&&wireView9())||(typeof sigView20==='function'&&sigView20()))){ const a9=wireArr9&&wireArr9(), a20=sigArr20&&sigArr20(), W=G.w.W; const SC=['#ff4040','#4a8aff','#4aff7a','#ffe040']; let k=0;
      for(let y=v.y0;y<=v.y1&&k<500;y++) for(let x=v.x0;x<=v.x1&&k<500;x++){ const q=y*W+x; if(a9&&a9[q]){ k++; ctx.globalAlpha=0.10*n; ctx.drawImage(neonSpr221('#ffb030'),x*T+8+ox-7,y*T+8+oy-7,14,14); } if(a20&&a20[q]){ k++; const m=a20[q]; for(let c=0;c<4;c++) if(m&(1<<c)){ ctx.globalAlpha=0.10*n; ctx.drawImage(neonSpr221(SC[c]),x*T+8+ox-6,y*T+8+oy-6,12,12); } } } }
    ctx.restore(); }catch(e){ if(!NEON221.err){ NEON221.err=1; console.warn('neon221',e); } } return r; };
// Option
const _renderOpt221=UI.renderOpt; UI.renderOpt=function(){ _renderOpt221.apply(UI,arguments); try{ const b=$('pbody'); const d=document.createElement('div'); d.className='opt'; d.id='neon221'; d.innerHTML=`Neon-Akzente bei Nacht <button data-neon221="1">${NEON221.on?'An':'Aus'}</button>`; const v=$('vib22'); if(v&&v.parentNode) v.parentNode.insertBefore(d,v.nextSibling); else b.appendChild(d); }catch(e){} };
document.addEventListener('click',e=>{ const t=e.target&&e.target.closest&&e.target.closest('[data-neon221]'); if(!t) return; NEON221.on=!NEON221.on; localStorage.setItem('lifetime_neon',NEON221.on?'1':'0'); t.textContent=NEON221.on?'An':'Aus'; try{ sfx('click'); }catch(err){} });
// Hilfe + Version
const _renderHelp221=UI.renderHelp; UI.renderHelp=function(){ _renderHelp221.apply(UI,arguments); try{ const b=$('pbody'); const d=document.createElement('div'); d.className='info'; d.innerHTML=`<b>Neu in 2.2.1:</b> Alle neuen Gegner und Bosse im Lifetime-Stil: <b>Knochenwache</b> (Wachmann-Skelett), <b>Klopapier-Mumie</b>, <b>Echsen-Ede</b>, <b>Seelenfresser</b> mit Propellermütze, <b>Kürbiskopf</b> mit Heckenschere, <b>Frostmann</b> im Schneemann-Kostüm, <b>Pylonen-Pony</b> und <b>Zahn-Zenzi</b> im Heiligtum, dazu die Schrott-Bosse <b>Die Geisterbahn</b>, <b>Die Glotzzwillinge</b>, <b>Schrott-Schorsch</b> und <b>Beton-Bodo</b>. Neue Icons für alle 2.1/2.2-Gegenstände. Nachts leuchten Lampen, Neonschilder, Fenster, Erze, Kristalle, Kabel (in der Kabelansicht), Glühwürmchen und Gegneraugen dezent – abschaltbar in den Optionen.`; b.insertBefore(d,b.firstChild?b.firstChild.nextSibling:null); }catch(e){} };
try{ $('tver').textContent='Version 2.2.1'; }catch(e){}
