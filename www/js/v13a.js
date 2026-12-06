// Lifetime 1.2.1 – Controller (PS4 / Xbox / generisch): Gamepad-API + native Android-Brücke
'use strict';
const PAD13={on:false,touch:false,name:'',lx:0,ly:0,rx:0,ry:0,l2:0,r2:0,
  b:0,prev:0,cx:0,cy:0,aim:false,act:null,fi:0,fk:'',navT:0,rep:{},hide:false,seen:0};

(function css13(){ const s=document.createElement('style'); s.textContent=`
body.pad-on #stick,body.pad-on #btns,body.pad-on #topr{opacity:0;pointer-events:none;transition:opacity .25s}
body.pad-on #stick,body.pad-on #btns{visibility:hidden}
.pad-focus{outline:3px solid #ffd54f!important;outline-offset:2px;box-shadow:0 0 0 2px #000,0 0 12px #ffd54f!important;z-index:5}
#padhelp13{margin-top:8px}
#padhelp13 .map{display:grid;grid-template-columns:1fr 1fr;gap:2px 16px;background:#22150d;border-radius:8px;padding:6px 10px;font-size:12px}
#padhelp13 .map div{padding:2px 0;border-bottom:1px solid #3a2618}
#padhelp13 .map b{color:#ffd54f;display:inline-block;min-width:9.5em}
#padhelp13 .onpad{margin:4px 0 6px;color:#b9f6ca;font-size:12px}
html.uisz-lg #panel{width:min(96vw,1020px);height:min(94vh,640px)}
html.uisz-lg #ptabs div{font-size:16px;padding:8px 14px}
html.uisz-lg button,.b{ }
html.uisz-lg #panel button,html.uisz-lg #panel .info,html.uisz-lg #panel .opt,html.uisz-lg #panel h3,html.uisz-lg #panel .rec .nm,html.uisz-lg #panel .credits{font-size:16px}
html.uisz-lg #panel h3{font-size:18px}
html.uisz-lg #rpg12{font-size:20px}
html.uisz-lg #tmenu button{font-size:20px;padding:12px 16px;width:260px}
html.uisz-lg #msgs div{font-size:16px}
html.uisz-lg .slot{width:46px;height:46px}
html.uisz-lg .slot img{width:34px;height:34px}
html.uisz-xl #panel{width:min(98vw,1100px);height:min(96vh,700px)}
html.uisz-xl #ptabs div{font-size:18px;padding:10px 16px}
html.uisz-xl #panel button,html.uisz-xl #panel .info,html.uisz-xl #panel .opt,html.uisz-xl #panel .rec .nm,html.uisz-xl #panel .credits{font-size:18px}
html.uisz-xl #panel h3{font-size:20px}
html.uisz-xl #rpg12{font-size:22px}
html.uisz-xl #tmenu button{font-size:22px;padding:14px 18px;width:280px}
html.uisz-xl #msgs div{font-size:18px}
html.uisz-xl .slot{width:52px;height:52px}
html.uisz-xl .slot img{width:38px;height:38px}
html.uisz-xl .dead{font-size:36px}
`; document.head.appendChild(s); })();

function applyUiSz13(){ const z=G.opts.uisz||1; document.documentElement.classList.remove('uisz-lg','uisz-xl'); if(z>=1.45) document.documentElement.classList.add('uisz-xl'); else if(z>=1.2) document.documentElement.classList.add('uisz-lg'); }

function padChrome13(hide){ PAD13.hide=!!hide; document.body.classList.toggle('pad-on',!!hide); }

function dead13(v,z){ z=z||0.22; return Math.abs(v)<z?0:(Math.abs(v)-z)/(1-z)*Math.sign(v); }
function trig13(v){ if(v==null) return 0; if(v<0) v=(v+1)*0.5; return v>0.08?Math.min(1,v):0; }
function held13(i){ return !!(PAD13.b&(1<<i)); }
function press13(i){ return !(PAD13.prev&(1<<i))&&!!(PAD13.b&(1<<i)); }
function release13(i){ return !!(PAD13.prev&(1<<i))&&!(PAD13.b&(1<<i)); }

// Achsen: Standard-Gamepad [lx,ly,rx,ry] + optionale Analog-Trigger. Native Android: [X,Y,Z,RZ,RX,RY,LT,RT,HATX,HATY,BRAKE,GAS]
function mapAxes13(a,l2b,r2b){
  if(!a||!a.length) return {lx:0,ly:0,rx:0,ry:0,l2:l2b?1:0,r2:r2b?1:0};
  const lx=a[0]||0, ly=a[1]||0;
  let rx=a.length>=4?a[2]:0, ry=a.length>=4?a[3]:0, l2=0, r2=0;
  if(a.length>=8){ // native Rohachsen
    const z=a[2]||0, rz=a[3]||0, ax=a[4]||0, ay=a[5]||0, lt=a[6]||0, rt=a[7]||0, br=a[10]||0, gs=a[11]||0;
    l2=Math.max(lt,br); r2=Math.max(rt,gs);
    const stickZ=Math.abs(z)+Math.abs(rz), stickR=Math.abs(ax)+Math.abs(ay);
    const rLooksTrig=ax>=-0.02&&ay>=-0.02&&ax<=1.02&&ay<=1.02&&(ax>0.15||ay>0.15)&&!(ax<-0.2||ay<-0.2);
    if(l2+r2>0.05){ rx=stickR>=stickZ?ax:z; ry=stickR>=stickZ?ay:rz; }
    else if(rLooksTrig){ l2=Math.max(l2,ax); r2=Math.max(r2,ay); rx=z; ry=rz; }
    else if(stickR>=stickZ){ rx=ax; ry=ay; }
    else { rx=z; ry=rz; }
  } else if(a.length>=6){ l2=trig13(a[4]); r2=trig13(a[5]); }
  if(l2b) l2=Math.max(l2,1); if(r2b) r2=Math.max(r2,1);
  return {lx,ly,rx,ry,l2:trig13(l2)||(l2>0.08?Math.min(1,l2):0),r2:trig13(r2)||(r2>0.08?Math.min(1,r2):0)};
}

function readNative13(){
  try{ if(typeof LifetimePad==='undefined'||!LifetimePad.poll) return null; const s=LifetimePad.poll(); const d=typeof s==='string'?JSON.parse(s):s; if(!d||!d.on) return null;
    const a=d.a||[]; let b=d.b||0;
    if((a[9]||0)<-0.5) b|=1<<12; if((a[9]||0)>0.5) b|=1<<13; if((a[8]||0)<-0.5) b|=1<<14; if((a[8]||0)>0.5) b|=1<<15;
    const m=mapAxes13(a,!!(b&64),!!(b&128));
    return {name:d.name||'Controller',b,live:true,...m,src:'native'}; }catch(e){ return null; } }

function readApi13(){
  try{
    const mock=window.__padTest13; let gp=mock;
    if(!gp){ const list=(navigator.getGamepads&&navigator.getGamepads())||[]; for(let i=0;i<list.length;i++) if(list[i]&&list[i].connected){ gp=list[i]; break; } }
    if(!gp) return null;
    let b=0; const bt=gp.buttons||[];
    for(let i=0;i<18;i++){ const x=bt[i]; if(x&&(x.pressed||x.value>0.5)) b|=1<<i; }
    const ax=gp.axes||[0,0,0,0];
    const l2b=!!(b&64)||(bt[6]&&bt[6].value>0.5), r2b=!!(b&128)||(bt[7]&&bt[7].value>0.5);
    const std=(!gp.mapping||gp.mapping==='standard') && ax.length>=4;
    let m;
    if(std) m={lx:ax[0]||0,ly:ax[1]||0,rx:ax[2]||0,ry:ax[3]||0,l2:bt[6]?bt[6].value:(l2b?1:0),r2:bt[7]?bt[7].value:(r2b?1:0)};
    else m=mapAxes13(ax,l2b,r2b);
    const live=Math.abs(m.lx)+Math.abs(m.ly)+Math.abs(m.rx)+Math.abs(m.ry)+m.l2+m.r2>0.04||b!==0||(gp.timestamp&&gp.timestamp!==PAD13._ts);
    PAD13._ts=gp.timestamp;
    return {name:gp.id||'Gamepad',b,live,lx:m.lx,ly:m.ly,rx:m.rx,ry:m.ry,l2:m.l2,r2:m.r2,src:'api'};
  }catch(e){ return null; } }

function readPad13(){
  const api=readApi13(), nat=readNative13();
  if(api&&api.live) return api;
  if(nat&&nat.live) return nat;
  if(api) return api;
  if(nat) return nat;
  return null;
}

function layer13(){
  const vis=id=>{ const e=$(id); return e&&!e.classList.contains('hide')&&e.style.display!=='none'?e:null; };
  if(vis('charmodal')) return vis('charmodal');
  if(vis('ngmodal')) return vis('ngmodal');
  const dead=document.querySelector('.dead'); if(dead) return dead;
  if(typeof V12!=='undefined'&&V12.box) return $('rpg12');
  if(vis('intro')) return vis('intro');
  if(vis('wald9')) return vis('wald9');
  if(vis('cine')) return vis('cine');
  if(vis('panel')) return vis('panel');
  if(G.state==='title'&&vis('title')) return $('tmenu')||vis('title');
  return null;
}
function focusables13(root){
  if(!root) return [];
  const sel='button:not([disabled]), #ptabs div[data-t], .slot, [data-m], [data-act], [data-z], [data-c], [data-uisz], [data-n], [data-craft], [data-craft5], [data-skill], [data-crcat], [data-buy], [data-sell], [data-perk], [data-attr], input[type=range], input[type=checkbox], #pclose, #t-new, #t-cont:not(.hide), #t-help, #t-opt, #introskip, #rot-ok, #ng-yes, #ng-no, #ch-go, #charmodal .slot, #cineskip';
  return [...root.querySelectorAll(sel)].filter(el=>{
    if(el.id==='crq11'||el.closest('.hide')) return false;
    const st=getComputedStyle(el); if(st.display==='none'||st.visibility==='hidden') return false;
    const r=el.getBoundingClientRect(); return r.width>2&&r.height>2;
  });
}
function markFocus13(list){
  document.querySelectorAll('.pad-focus').forEach(e=>e.classList.remove('pad-focus'));
  if(!list||!list.length) return;
  if(PAD13.fi<0||PAD13.fi>=list.length) PAD13.fi=0;
  const el=list[PAD13.fi]; if(!el) return;
  el.classList.add('pad-focus');
  try{ el.scrollIntoView({block:'nearest',inline:'nearest'}); }catch(e){}
  PAD13.fk=keyOf13(el);
}
function keyOf13(el){ if(!el) return ''; return el.id||el.dataset.t||(el.dataset.i!=null?el.dataset.src+':'+el.dataset.i:'')||el.dataset.m||el.dataset.act||el.dataset.craft||el.dataset.skill||el.dataset.crcat||el.dataset.n||el.dataset.uisz||el.dataset.z||el.dataset.c||(el.textContent||'').trim().slice(0,24); }
function restoreFocus13(list){ if(!list.length) return; if(PAD13.fk){ const i=list.findIndex(e=>keyOf13(e)===PAD13.fk); if(i>=0){ PAD13.fi=i; markFocus13(list); return; } } markFocus13(list); }
function moveFocus13(dx,dy){
  const list=focusables13(layer13()); if(!list.length) return;
  const cur=list[PAD13.fi]||list[0]; const r=cur.getBoundingClientRect(); const cx=r.left+r.width/2, cy=r.top+r.height/2;
  let best=-1, score=1e9;
  for(let i=0;i<list.length;i++){ if(list[i]===cur) continue; const b=list[i].getBoundingClientRect(); const x=b.left+b.width/2-cx, y=b.top+b.height/2-cy;
    if(dx&&x*dx<=4) continue; if(dy&&y*dy<=4) continue;
    const align=dx?Math.abs(y):Math.abs(x); const dist=Math.hypot(x,y)+align*2.4;
    if(dist<score){ score=dist; best=i; } }
  if(best>=0){ PAD13.fi=best; markFocus13(list); sfx('click'); }
}
function activate13(){
  const list=focusables13(layer13()); const el=list[PAD13.fi]; if(!el) return;
  if(el.matches('input[type=range]')) return;
  if(el.matches('input[type=checkbox]')){ el.checked=!el.checked; el.dispatchEvent(new Event('change',{bubbles:true})); el.dispatchEvent(new Event('input',{bubbles:true})); return; }
  el.click();
}
function nudgeRange13(dir){
  const list=focusables13(layer13()); const el=list[PAD13.fi]; if(!el||!el.matches('input[type=range]')) return false;
  const step=+el.step||0.05; el.value=Math.max(+el.min,Math.min(+el.max,+el.value+dir*step));
  el.dispatchEvent(new Event('input',{bubbles:true})); return true;
}

function menuNav13(now){
  const root=layer13(); if(!root){ document.querySelectorAll('.pad-focus').forEach(e=>e.classList.remove('pad-focus')); return false; }
  if(root.id==='rpg12'){ if(press13(0)||press13(12)||press13(15)||press13(7)) storyTap12(); else if(press13(1)) storyClose12(true); return true; }
  if(root.id==='wald9'||root.id==='cine'){ if(press13(0)||press13(1)||press13(9)||press13(7)){ const t=root.querySelector('#cineskip')||root; t.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})); if(t.click) t.click(); } return true; }
  const list=focusables13(root);
  if(list.length&&!root.querySelector('.pad-focus')) restoreFocus13(list);
  const dx=(held13(15)?1:0)-(held13(14)?1:0), dy=(held13(13)?1:0)-(held13(12)?1:0);
  const sx=Math.abs(PAD13.lx)>0.55?(PAD13.lx>0?1:-1):0, sy=Math.abs(PAD13.ly)>0.55?(PAD13.ly>0?1:-1):0;
  const mx=dx||sx, my=dy||sy;
  if(mx||my){ if(now>PAD13.navT){ if(!(mx&&nudgeRange13(mx))) moveFocus13(mx,my); PAD13.navT=now+(PAD13.navT?140:220); } }
  else PAD13.navT=0;
  if(press13(0)) activate13();
  if(press13(1)){ if(root.id==='panel') UI.close(); else if(root.id==='ngmodal') $('ng-no')&&$('ng-no').click(); else if(root.id==='charmodal') $('charmodal').classList.add('hide'); else if(root.id==='intro') $('introskip')&&$('introskip').click(); }
  if(press13(9)){ if(root.id==='panel'){ if(UI.tab==='menu'||UI.tab==='opt'||UI.tab==='help') UI.close(); else { UI.close(); if(G.state==='play') UI.open('menu'); } } }
  if(G.state==='play'&&root.id==='panel'&&!UI.cont&&!UI.npc){ if(press13(3)){ UI.tab='inv'; UI.pick=null; UI.renderPanel(); } if(press13(2)){ UI.tab='craft'; UI.pick=null; UI.renderPanel(); } }
  return true;
}

function playPad13(now){
  if(G.state!=='play'||!G.player||G.player.dead) return;
  const P=G.player;
  // Links: Laufen (hoch = springen, bereits in ai.js über INPUT.jy)
  const lx=dead13(PAD13.lx), ly=dead13(PAD13.ly,0.25);
  if(Math.abs(lx)+Math.abs(ly)>0||!(typeof touches==='object'&&Object.keys(touches).length)){ INPUT.jx=lx; INPUT.jy=ly; INPUT.kb=false; }
  // Kreuz = Springen
  if(press13(0)){ INPUT.jump=true; INPUT.jumpPressed=true; }
  if(release13(0)&&!held13(0)) INPUT.jump=false;
  if(held13(0)) INPUT.jump=true;
  // Rechter Stick: Cursor
  const rz=0.18, rx=dead13(PAD13.rx,rz), ry=dead13(PAD13.ry,rz);
  const reach=7*T; const ox=P.x+P.w/2, oy=P.y+P.h*0.4;
  if(Math.hypot(rx,ry)>0){ PAD13.cx=ox+rx*reach; PAD13.cy=oy+ry*reach; PAD13.aim=true; }
  else if(!PAD13.aim){ const t=typeof frontTile==='function'?frontTile(false):null; PAD13.cx=t?t.x*T+T/2:ox+P.dir*2*T; PAD13.cy=t?t.y*T+T/2:oy; }
  const wx=PAD13.cx, wy=PAD13.cy;
  // R2 abbauen/angreifen, L2 platzieren/benutzen
  const r2=PAD13.r2>0.45||held13(7), l2=PAD13.l2>0.45||held13(6);
  if(r2){ INPUT.aim={x:wx,y:wy}; INPUT.gpAct='mine'; if(!PAD13._r2) INPUT.aimFresh=true; PAD13._r2=true; INPUT.act=false; }
  else if(l2){ INPUT.aim={x:wx,y:wy}; INPUT.gpAct='place'; if(!PAD13._l2) INPUT.aimFresh=true; PAD13._l2=true; INPUT.act=false; }
  else { if(PAD13._r2||PAD13._l2){ INPUT.aim=null; INPUT.gpAct=null; } PAD13._r2=PAD13._l2=false; }
  // L1/R1 Hotbar
  if(press13(4)||(held13(4)&&now>(PAD13.rep.l1||0)&&PAD13.rep.l1)){ P.sel=(P.sel-1+HOT_N)%HOT_N; UI.refreshHot(); PAD13.rep.l1=now+(press13(4)?280:120); sfx('click'); }
  if(!held13(4)) PAD13.rep.l1=0;
  if(press13(5)||(held13(5)&&now>(PAD13.rep.r1||0)&&PAD13.rep.r1)){ P.sel=(P.sel+1)%HOT_N; UI.refreshHot(); PAD13.rep.r1=now+(press13(5)?280:120); sfx('click'); }
  if(!held13(5)) PAD13.rep.r1=0;
  // Dreieck Inventar, Quadrat Crafting, Options Pause, Kreis / Share
  if(press13(3)) UI.open('inv');
  if(press13(2)) UI.open('craft');
  if(press13(9)) UI.open('menu');
  if(press13(17)||press13(8)) UI.open('map'); // Touchpad / Share optional: Karte
}

function drawPadCursor13(){
  if(!PAD13.on||!PAD13.hide||G.state!=='play'||!G.player||G.paused) return;
  const x=PAD13.cx-G.cam.x, y=PAD13.cy-G.cam.y; const tx=Math.floor(PAD13.cx/T)*T-G.cam.x, ty=Math.floor(PAD13.cy/T)*T-G.cam.y;
  ctx.save(); ctx.imageSmoothingEnabled=false;
  ctx.strokeStyle='rgba(255,213,79,.95)'; ctx.lineWidth=1; ctx.strokeRect(tx+0.5,ty+0.5,T-1,T-1);
  ctx.strokeStyle='rgba(0,0,0,.7)'; ctx.strokeRect(tx-0.5,ty-0.5,T+1,T+1);
  ctx.beginPath(); ctx.moveTo(x-4,y); ctx.lineTo(x+4,y); ctx.moveTo(x,y-4); ctx.lineTo(x,y+4); ctx.strokeStyle='#fff3a0'; ctx.stroke();
  ctx.restore();
}

const _useHeld13=useHeld;
useHeld=function(dt,wx,wy,fresh){
  if(INPUT.gpAct==='mine'&&wx!=null){
    const d=ITEMS[heldItem()]||ITEMS.hand;
    if(d.type==='block'||d.type==='wall'||d.type==='food'||d.type==='book'||d.type==='summon'){
      const inv=G.player.inv, sel=G.player.sel, save=inv[sel]; inv[sel]=null;
      try{ return _useHeld13(dt,wx,wy,fresh); } finally{ inv[sel]=save; }
    }
  }
  if(INPUT.gpAct==='place'&&wx!=null){
    const d=ITEMS[heldItem()]||ITEMS.hand;
    if(!(d.type==='block'||d.type==='wall')){
      if(fresh){ const it=typeof findInteract==='function'?findInteract():null; if(it) doInteract(); else _useHeld13(dt,wx,wy,fresh); }
      return;
    }
  }
  return _useHeld13(dt,wx,wy,fresh);
};

const _render13=render;
render=function(){ _render13(); try{ drawPadCursor13(); }catch(e){} };

const _renderOpt13=UI.renderOpt;
UI.renderOpt=function(){ _renderOpt13.call(UI); try{
  const z=G.opts.uisz||1; const box=document.createElement('div'); box.id='padhelp13';
  const on=PAD13.on?`<div class="onpad">Controller erkannt${PAD13.name?': '+PAD13.name.replace(/</g,'') :''}. Die Touch-Knöpfe sind ausgeblendet – einmal auf den Bildschirm tippen, um sie wieder zu sehen.</div>`:`<div class="info">Kein Controller verbunden. Ein PS4- oder Xbox-Controller lässt sich per Bluetooth mit dem Handy koppeln.</div>`;
  box.innerHTML=`<h3>Bildschirmgröße (TV)</h3>
    <div class="opt">Schrift &amp; Menüs <button data-uisz="1">Normal</button><button data-uisz="1.25">Groß</button><button data-uisz="1.5">TV</button> <span>aktuell ${z>=1.45?'TV':z>=1.2?'Groß':'Normal'}</span></div>
    <h3>Controller</h3>${on}
    <div class="map">
      <div><b>Linker Stick</b> Laufen, hoch springen</div>
      <div><b>Rechter Stick</b> Zielen (Abbauen und Platzieren)</div>
      <div><b>R2 / RT</b> Abbauen / Angreifen</div>
      <div><b>L2 / LT</b> Platzieren / Benutzen</div>
      <div><b>Kreuz / A</b> Springen, in Menüs Bestätigen</div>
      <div><b>L1 / R1 · LB / RB</b> Hotbar links / rechts</div>
      <div><b>Dreieck / Y</b> Rucksack</div>
      <div><b>Quadrat / X</b> Herstellen</div>
      <div><b>Kreis / B</b> Zurück / Schließen</div>
      <div><b>Options / Menu</b> Pause / Menü</div>
      <div><b>Steuerkreuz</b> Menüs, Inventar, Truhen, Textbox</div>
      <div><b>Touchpad / Share</b> Karte (optional)</div>
    </div>`;
  const cred=$('pbody').querySelector('h3'); // Credits
  if(cred&&(cred.textContent||'').indexOf('Credits')>=0) $('pbody').insertBefore(box,cred); else $('pbody').appendChild(box);
}catch(e){} };

document.addEventListener('click',e=>{ const t=e.target.closest('[data-uisz]'); if(!t) return; G.opts.uisz=+t.dataset.uisz; saveOpts(); applyUiSz13(); if(!$('panel').classList.contains('hide')&&UI.tab==='opt') UI.renderPanel(); },true);

const _renderPanel13=UI.renderPanel;
UI.renderPanel=function(){ _renderPanel13.apply(UI,arguments); if(PAD13.on) setTimeout(()=>{ const list=focusables13(layer13()); restoreFocus13(list); },0); };

addEventListener('gamepadconnected',()=>{ PAD13.seen=performance.now(); audioInit(); });
addEventListener('gamepaddisconnected',()=>{ if(!readPad13()){ PAD13.on=false; padChrome13(false); } });
addEventListener('pointerdown',e=>{ if(e.pointerType==='touch'||e.pointerType==='mouse'||e.pointerType===''){ if(PAD13.hide&&e.isPrimary!==false){ // Touch-Buttons wieder einblenden
    const t=e.target; if(t&&(t.closest&&(t.closest('#panel')||t.closest('#rpg12')||t.closest('#title')||t.closest('#padhelp13')))) return;
    if(e.pointerType==='touch'||(e.pointerType==='mouse'&&e.button===0&&PAD13.hide)){ PAD13.touch=true; padChrome13(false); } } } },true);

function tickPad13(t){
  const pad=readPad13(); const now=t||performance.now();
  PAD13.prev=PAD13.b;
  if(pad){ const active=Math.abs(pad.lx)+Math.abs(pad.ly)+Math.abs(pad.rx)+Math.abs(pad.ry)+pad.l2+pad.r2>0.06||pad.b;
    PAD13.lx=pad.lx; PAD13.ly=pad.ly; PAD13.rx=pad.rx; PAD13.ry=pad.ry; PAD13.l2=pad.l2; PAD13.r2=pad.r2; PAD13.b=pad.b; PAD13.name=pad.name||PAD13.name;
    if(!PAD13.on){ PAD13.on=true; audioInit(); }
    if(active){ PAD13.seen=now; PAD13.touch=false; if(!PAD13.hide) padChrome13(true); }
  } else {
    PAD13.b=0; PAD13.lx=PAD13.ly=PAD13.rx=PAD13.ry=PAD13.l2=PAD13.r2=0;
    if(PAD13.on&&now-PAD13.seen>2500){ PAD13.on=false; padChrome13(false); INPUT.gpAct=null; if(!INPUT.kb){ /* sticks nicht anfassen, falls Touch aktiv */ } }
  }
  try{
    if(PAD13.on){ const hadLayer=!!layer13(); if(menuNav13(now)){ if(hadLayer||layer13()||G.state!=='play'){ INPUT.jump=false; if(INPUT.gpAct){ INPUT.aim=null; INPUT.gpAct=null; PAD13._r2=PAD13._l2=false; } } else playPad13(now); }
      else playPad13(now); }
  }catch(err){ if(!PAD13.err){ PAD13.err=1; console.error(err); } }
}

applyUiSz13();
// 2.0: tickPad13 wird in v20a.js direkt aus der Hauptschleife aufgerufen
$('tver').textContent='Version 1.2.1 · Controller';
