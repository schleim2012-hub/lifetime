// Lifetime 2.4 – Teil C: Bücher reparieren (erneut lesen → EP, fairer Verkaufspreis) + Angriffs-/Treffer-Animation für Bosse & Sonderfiguren
'use strict';
// ---------- Bücher ----------
function bookXP24(d){ return 8+((d&&d.issue)||1)*3; }
const _readBook24=readBook; readBook=function(id){ const d=ITEMS[id]; const P=G.player;
  if(d&&d.mag&&P&&P.books&&P.books[id]){ if(countItem(id)<=0) return; removeItem(id,1); const xp=bookXP24(d); gainXP(xp); sfx('pick');
    msg(`Schon gelesen: ${d.n} – nochmal durchgeblättert, +${xp} EP.`,'#ffe082'); try{ num(P.x+P.w/2,P.y-8,'+'+xp+' EP','#ffe082'); }catch(e){} try{ UI.refreshHot(); }catch(e){} return; }
  return _readBook24.apply(this,arguments); };
// Beschreibung im Rucksack: Hinweis bei bereits gelesenen Heften
const _itemDesc24=itemDesc; itemDesc=function(d){ let s=_itemDesc24.apply(this,arguments); try{ if(d&&d.mag&&G.player&&G.player.books&&G.player.books[d.id]) s+=`<br><span style="color:#ffe082">Schon gelesen – nochmal lesen bringt +${bookXP24(d)} EP, oder beim Händler für ${sell23(d.id)} Kronkorken verkaufen.</span>`; }catch(e){} return s; };
// fairer Verkaufspreis für Bücher (Hefte 12, Taschen-Pläne 25 Kronkorken)
if(typeof sell23==='function'){ const _sell24=sell23; sell23=function(id){ const d=ITEMS[id]; if(d&&d.type==='book') return d.bag11?25:12; return _sell24(id); }; }
try{ for(const s of SELL) if(ITEMS[s[0]]&&ITEMS[s[0]].type==='book') s[1]=12; }catch(e){}
// ---------- Angriffs-/Treffer-Animation (Bosse, Sonderfiguren, Tiere ohne eigene Angriffsbilder) ----------
function anim24ok(e){ if(e.kind!=='mob'||e.dead) return false; const d=MOBS[e.t]; if(!d) return false; if(e.t==='zerglied22'||d.seg) return false; try{ if(typeof human23==='function'&&human23(e.t)&&!d.boss&&!d.pete) return false; }catch(x){} return true; }
function trig24(e){ const c=G.clock||0; const st=e._s24||(e._s24={atk:0,at:0,zap:0,cd:0,acd:0,lu:0,t:-9});
  const hit=((e.atk||0)>st.atk+0.2)||((e.attackT||0)>st.at+0.05)||((e.zapT||0)>st.zap+0.05)||((e.rbT||0)>0&&!st.rb)||((e.cd||0)>st.cd+0.4)||((e.atkCD||0)>st.acd+0.4)||((e.lunge||0)>st.lu+0.2)||(e.slamming&&!st.sl);
  st.atk=e.atk||0; st.at=e.attackT||0; st.zap=e.zapT||0; st.rb=(e.rbT||0)>0; st.cd=e.cd||0; st.acd=e.atkCD||0; st.lu=e.lunge||0; st.sl=!!e.slamming;
  if(hit&&c-st.t>0.35) st.t=c; return Math.max(0,c-st.t); }
const _drawEnt24=drawEnt; drawEnt=function(e,ox,oy){ if(!anim24ok(e)) return _drawEnt24.apply(this,arguments);
  const age=trig24(e); const D=0.5; const dir=e.dir||1; const x=e.x+e.w/2+ox, y=e.y+e.h+oy; let rot=0, sx=1, sy=1, tx=0, strike=-1;
  if(age<D){ const k=age/D; if(k<0.35){ const q=k/0.35; rot=-dir*0.10*q; sx=1-0.08*q; sy=1+0.07*q; tx=-dir*2*q; } else if(k<0.65){ const q=(k-0.35)/0.3; rot=dir*(0.16*q-0.10*(1-q)); sx=1+0.12*q; sy=1-0.08*q; tx=dir*6*q; strike=q; } else { const q=(k-0.65)/0.35; rot=dir*0.16*(1-q); sx=1+0.12*(1-q); sy=1-0.08*(1-q); tx=dir*6*(1-q); strike=q<0.5?1:-1; } }
  if(e.hurtT>0){ const h=Math.min(1,e.hurtT/0.2); rot+=-dir*0.14*h; tx+=-dir*3*h; sx*=1-0.06*h; sy*=1+0.05*h; }
  if(!rot&&sx===1&&sy===1&&!tx) return _drawEnt24.apply(this,arguments);
  ctx.save(); ctx.translate(x+tx,y); ctx.rotate(rot); ctx.scale(sx,sy); ctx.translate(-x,-y); let r; try{ r=_drawEnt24.apply(this,arguments); } finally{ ctx.restore(); }
  if(strike>=0){ try{ const R=Math.max(10,e.h*0.5), cx=x+tx+dir*e.w*0.35, cy=y-e.h*0.55; ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.55*(1-Math.abs(strike-0.5)); ctx.strokeStyle='#fff2d0'; ctx.lineWidth=2.5; ctx.beginPath(); if(dir>0) ctx.arc(cx,cy,R,-1.1,0.9); else ctx.arc(cx,cy,R,Math.PI-0.9,Math.PI+1.1); ctx.stroke(); ctx.globalAlpha*=0.5; ctx.lineWidth=5; ctx.strokeStyle='#ffb050'; ctx.stroke(); ctx.restore(); }catch(x){} }
  return r; };
// Anleitung: Neu in 2.4
const _renderHelp24=UI.renderHelp; UI.renderHelp=function(){ _renderHelp24.apply(UI,arguments); try{ const b=$('pbody'); const d=document.createElement('div'); d.className='info';
  d.innerHTML=`<b>Neu in 2.4:</b> Endzeit-Stimmung zurück – Dunst und Nebel in der Ferne, Asche und Staub in der Luft, verwitterte Farbstimmung, weichere Blockkanten. Keller und Höhlen haben jetzt sichtbare Wände statt schwarzer Flecken.<br>
  <b>Menüs neu:</b> Im Rucksack gibt es Filter (Alle, Neu, Werkzeug, Blöcke, Essen, Bücher, Möbel, Material) und <b>Ordnen</b>. Frisch Hergestelltes bekommt ein leuchtendes <b>NEU</b>; der Hinweis nach dem Herstellen springt mit <b>Zeigen</b> dorthin. Schnellleiste: Gegenstand antippen, dann einen Platz 1–10.<br>
  <b>Bücher:</b> Ein schon gelesenes Heft bringt beim nochmaligen Lesen Erfahrung und wird verbraucht. Alle Bücher lassen sich beim Händler zu einem fairen Preis verkaufen.<br>
  <b>Bosse und Sonderfiguren</b> haben deutlichere Angriffs- und Trefferbewegungen.`;
  b.appendChild(d); }catch(e){ console.warn(e); } };
