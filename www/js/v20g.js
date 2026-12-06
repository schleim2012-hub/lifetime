// Lifetime 2.0 – Teil G: Klang (ElevenLabs-Samples mit Variation, Kettensägen-Schleife, Synth als Rückfall)
const AUD20={last:{},voices:{},saw:null,sawG:null,on:true,
  map:{shoot:['shoot',0.55,0.07],shotgun:['shotgun',0.62,0.05],bow:['bow',0.6,0.08],boom:['boom',0.85,0.06],swish:['swish',0.38,0.12],mine:['mine',0.45,0.1],
       woodthud:['woodthud',0.55,0.1],chop:['woodthud',0.5,0.12],roar:['roar',0.7,0.06],hurt:['hurt',0.55,0.08],craft:['craft',0.5,0.06],scream:['scream',0.55,0.08],
       hit:['hit',0.5,0.1],brk:['brk',0.42,0.1],dig:['dig',0.4,0.1],treefall:['treefall',0.7,0.04],level:['level',0.45,0.0],splash:['splash',0.5,0.08],door:['door',0.45,0.06],zap:['zap',0.6,0.08],place:['place',0.42,0.1],pick:['pick',0.38,0.08]}};
(function(){ const _sfx=sfx; sfx=function(k){ const m=AUD20.on&&AUD20.map[k]; if(m&&SND.ctx&&SND.samples&&SND.samples['x20_'+m[0]]){ try{ const c=SND.ctx, t=c.currentTime; const lk=AUD20.last[k]||0; if(t-lk<0.035) return; AUD20.last[k]=t;
      const r=1+(Math.random()*2-1)*m[2]; if(samp('x20_'+m[0],t,{rate:r,vol:m[1]*(0.88+Math.random()*0.12),rev:k==='boom'||k==='roar'?0.7:0.35})) return; }catch(e){} }
    return _sfx.apply(this,arguments); }; })();
if(typeof SFX!=='undefined'&&!SFX.fire) SFX.fire=function(){ const t=now(); nz(t,0.5,0.14,{f:700,fTo:2400,q:0.5,type:'bandpass',rev:0.3}); nz(t,0.4,0.06,{f:300,q:0.6,type:'lowpass'}); };
// Kettensäge: Schleife, solange der Spieler sägt oder ein Säge-Gegner in der Nähe tobt
function sawTick20(dt){ if(!SND.ctx||!SND.samples||!SND.samples.x20_saw) return; const P=G.player; let want=0, rate=1;
  if(P&&!P.dead&&heldItem()==='kettensaege'){ want=0.12; if(P.attackT>0||(G.input&&G.input.down)||(typeof PAD13!=='undefined'&&PAD13.fire)){ want=0.42; rate=1.18; } }
  for(const e of G.ents){ if(e.dead||e.kind!=='mob') continue; const d=MOBS[e.t]; if(!d||!(d.chainsaw&&e.revved||d.saw)) continue; const dist=Math.hypot(e.x-P.x,e.y-P.y)/T; if(dist<22){ want=Math.max(want,0.38*(1-dist/22)); } }
  if(G.state!=='play'||G.paused) want=0;
  const c=SND.ctx; if(want>0&&!AUD20.saw){ const s=c.createBufferSource(); s.buffer=SND.samples.x20_saw; s.loop=true; s.loopStart=0.3; s.loopEnd=Math.max(0.6,s.buffer.duration-0.2); const g=c.createGain(); g.gain.value=0; s.connect(g); g.connect(SND.sfx); s.start(); AUD20.saw=s; AUD20.sawG=g; }
  if(AUD20.saw){ AUD20.sawG.gain.setTargetAtTime(want,c.currentTime,0.08); AUD20.saw.playbackRate.setTargetAtTime(rate,c.currentTime,0.1); if(want===0){ AUD20.sawOff=(AUD20.sawOff||0)+dt; if(AUD20.sawOff>1){ try{ AUD20.saw.stop(); }catch(e){} AUD20.saw=null; AUD20.sawOff=0; } } else AUD20.sawOff=0; } }
const _update20g=update; update=function(dt){ _update20g(dt); try{ sawTick20(dt); }catch(e){} };

// Atmosphäre: Tag / Nacht / Höhle als nahtlose Schleifen, weich überblendet
const AMB20={src:{},g:{},on:true};
function ambTick20(dt){ if(!SND.ctx||!SND.samples||!SND.sfx) return; const c=SND.ctx, P=G.player; if(!P) return;
  let want={day:0,night:0,cave:0};
  if(AMB20.on&&G.state==='play'&&!G.paused&&!P.dead){ const ty=P.y/T|0; const sky=G.w&&G.w.sky? G.w.sky[P.x/T|0]:0; const deep=!(typeof isSky20==='function'&&isSky20())&&sky&&ty>sky+12;
    const dl=dayLight(); const v=0.16;
    if(deep){ want.cave=v*Math.min(1,(ty-sky-12)/14+0.3); }
    else { want.day=v*Math.max(0,Math.min(1,(dl-0.35)/0.35)); want.night=v*Math.max(0,Math.min(1,(0.6-dl)/0.35)); if(G.bloodmoon||G.eclipse20) want.night*=1.4; } }
  for(const k of ['day','night','cave']){ const key='x20_amb_'+k; const buf=SND.samples[key]; if(!buf) continue;
    if(want[k]>0.001&&!AMB20.src[k]){ const s=c.createBufferSource(); s.buffer=buf; s.loop=true; const g=c.createGain(); g.gain.value=0; s.connect(g); g.connect(SND.sfx); s.start(c.currentTime, Math.random()*buf.duration); AMB20.src[k]=s; AMB20.g[k]=g; AMB20['off'+k]=0; }
    if(AMB20.src[k]){ AMB20.g[k].gain.setTargetAtTime(want[k],c.currentTime,1.2); if(want[k]<=0.001){ AMB20['off'+k]=(AMB20['off'+k]||0)+dt; if(AMB20['off'+k]>6){ try{ AMB20.src[k].stop(); }catch(e){} AMB20.src[k]=null; } } else AMB20['off'+k]=0; } } }
const _update20g2=update; update=function(dt){ _update20g2(dt); try{ ambTick20(dt); }catch(e){} };
