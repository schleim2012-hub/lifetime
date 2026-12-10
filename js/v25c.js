// Lifetime 2.5 – Teil C: Klang – Kettensäge als echter Zweitakter, satte Treffer-, Schwung-, Werkzeug-, Gift- & Schleim-Geräusche
'use strict';
const AUD25={saw:null,sawG:null,cut:null,cutG:null,off:0,last:{},
  map:{hit:['hit',0.62,0.09],swish:['swish',0.5,0.1],mine:['mine',0.58,0.09],dig:['mine',0.42,0.14],chop:['hit',0.36,0.12],gift25:['gift',0.62,0.08],schleim25:['schleim',0.6,0.1],vomit:['kotze',0.6,0.07],splat:['schleim',0.45,0.12]},
  thump:{shoot:0.55,shotgun:0.85,boom:0.6,hit:0.32,woodthud:0.3}};
function thump25(vol){ const c=SND.ctx; if(!c) return; const t=c.currentTime; const o=c.createOscillator(); const g=c.createGain(); o.type='sine'; o.frequency.setValueAtTime(150,t); o.frequency.exponentialRampToValueAtTime(42,t+0.13); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+0.006); g.gain.exponentialRampToValueAtTime(0.0001,t+0.2); o.connect(g); g.connect(SND.sfx); o.start(t); o.stop(t+0.22); }
(function(){ const _sfx=sfx; sfx=function(k){ try{ if(SND.ctx&&SND.samples&&(typeof AUD20==='undefined'||AUD20.on)){ const c=SND.ctx, t=c.currentTime; const th=AUD25.thump[k]; if(th&&t-(AUD25.last['th'+k]||0)>0.04){ AUD25.last['th'+k]=t; thump25(th*0.5); }
      const m=AUD25.map[k]; if(m&&SND.samples['x25_'+m[0]]){ if(t-(AUD25.last[k]||0)<0.035) return; AUD25.last[k]=t; const r=1+(Math.random()*2-1)*m[2];
        if(samp('x25_'+m[0],t,{rate:r,vol:m[1]*(0.9+Math.random()*0.1),rev:0.3})) return; } } }catch(e){}
    return _sfx.apply(this,arguments); }; })();
// Kettensäge: Leerlauf-Schleife + Last-Schleife (beim Sägen), weich überblendet
function loop25(name){ const c=SND.ctx, b=SND.samples[name]; const s=c.createBufferSource(); s.buffer=b; s.loop=true; const L=2.3499; if(b.duration>L+0.03){ s.loopStart=0.025; s.loopEnd=0.025+L; } const g=c.createGain(); g.gain.value=0; s.connect(g); g.connect(SND.sfx); s.start(0,0.025+Math.random()*1.5); return [s,g]; }
sawTick20=function(dt){ if(!SND.ctx||!SND.samples) return; if(!SND.samples.x25_saw||!SND.samples.x25_sawcut){ return; } const P=G.player; let idle=0, cut=0, rate=1;
  if(P&&!P.dead&&heldItem()==='kettensaege'){ idle=0.30; if(P.attackT>0||P.swing||(G.input&&G.input.down)||(typeof PAD13!=='undefined'&&PAD13.fire)){ idle=0.08; cut=0.55; rate=1.04+Math.sin((G.clock||0)*7)*0.02; } }
  for(const e of G.ents||[]){ if(e.dead||e.kind!=='mob') continue; const d=MOBS[e.t]; if(!d||!(d.chainsaw&&e.revved||d.saw)) continue; const dist=Math.hypot(e.x-P.x,e.y-P.y)/T; if(dist<22){ cut=Math.max(cut,0.45*(1-dist/22)); } }
  if(G.state!=='play'||G.paused){ idle=0; cut=0; }
  const c=SND.ctx; if((idle>0||cut>0)&&!AUD25.saw){ [AUD25.saw,AUD25.sawG]=loop25('x25_saw'); [AUD25.cut,AUD25.cutG]=loop25('x25_sawcut'); }
  if(AUD25.saw){ const t=c.currentTime; AUD25.sawG.gain.setTargetAtTime(idle,t,0.07); AUD25.cutG.gain.setTargetAtTime(cut,t,0.05); AUD25.cut.playbackRate.setTargetAtTime(rate,t,0.08);
    if(idle===0&&cut===0){ AUD25.off+=dt; if(AUD25.off>1){ try{ AUD25.saw.stop(); AUD25.cut.stop(); }catch(e){} AUD25.saw=AUD25.cut=null; AUD25.off=0; } } else AUD25.off=0; } };
// Schleim: Glibber getroffen/zerplatzt → schmatzendes Geräusch
const _hurtMob25c=hurtMob; hurtMob=function(e,dmg,src,kb){ const r=_hurtMob25c.apply(this,arguments); try{ if(e&&e.t==='glibber'&&dmg>=3) sfx('schleim25'); }catch(x){} return r; };
