// Lifetime 2.5: HUD, Laden (alle Händler), Giftmopp-Pfützen, Tipp-Portrait, NEU-Marker, Kriecher/Glibber bei Nacht → shots/v25/
const S='/workspace/lifetime/shots/v25/'; require('fs').mkdirSync(S,{recursive:true}); const V=process.env.V25||'';
module.exports=async()=>{ await ev(()=>{ NG20.mode='normal'; NG20.size='klein'; }); await startGame(); await p.waitForTimeout(3500);
 await ev(()=>{ try{ UI.close(); }catch(e){} }); await p.waitForTimeout(300);
 const place=`(x)=>{ const P=G.player; P.x=x*T; P.y=(groundY21(x)-3)*T; P.vx=P.vy=0; P.dir=1; G.ents=G.ents.filter(e=>e.kind!=='mob'); G.cam.x=P.x-G.VW/2; G.cam.y=P.y-G.VH/2; G.msgs=[]; G.flags.farMsg=true; }`;
 await ev(`window.__pl=${place}`); const fx=await flatX(); await ev(x=>__pl(x),fx); await p.waitForTimeout(800);
 // 1) HUD
 await ev(()=>{ const P=G.player; P.inv[3]={id:'giftmopp',n:1}; P.sel=3; UI.refreshHot(); G.time=0.35; }); await p.waitForTimeout(900);
 await log('HUD',()=>{ const r=s=>{ const e=document.querySelector(s); if(!e) return null; const b=e.getBoundingClientRect(); return [b.x|0,b.y|0,b.width|0,b.height|0]; }; return {slot:r('#hot .slot'),tbtn:r('#topr .tbtn'),mmin:r('#mm-in'),hot:r('#hotwrap'),right:r('#rightcol'),hit:(()=>{ const b=document.querySelector('#mm-in').getBoundingClientRect(); const t=document.elementFromPoint(b.x-3,b.y+b.height/2); return t&&(t.id||t.parentElement.id); })()}; });
 await p.screenshot({path:S+V+'hud.png'});
 // 2) Laden: alle Händler
 const shops=await ev(async()=>{ const out=[]; const P=G.player; const wait=ms=>new Promise(r=>setTimeout(r,ms));
  for(const k in NPCS){ const d=NPCS[k]; if(!d.trade) continue; const n=makeNPC(k,P.x+30,P.y); n.met=true; G.ents.push(n); removeItem('kronkorken',countItem('kronkorken')); addItem('kronkorken',2000); addItem('stein',5); if(k==='kuhfrau') for(const m of ['fleisch_roh','fleisch']) removeItem(m,countItem(m));
    UI.talk(n); UI.npcAct('trade'); for(let i=0;i<20&&!document.querySelector('#pbody .shop23');i++){ UI.npcAct('__next'); await wait(120); } UI.shop23='buy'; UI.renderNPC(); await wait(50); if(!document.querySelector('[data-shop23]')){ out.push({k,tabs:'',txt:($('pbody').innerText||'').replace(/\s+/g,' ').slice(0,200)}); UI.close(); G.ents=G.ents.filter(e=>e!==n); continue; } const r={k,tabs:[...document.querySelectorAll('[data-shop23]')].map(b=>b.textContent).join('/')};
    const b0=document.querySelector('[data-buy="0"]'); const id0=d.trade[0][0]; const c0=countItem(id0); if(b0) b0.click(); await wait(50); r.buy=countItem(id0)>c0;
    document.querySelector('[data-shop23="sell"]').click(); await wait(50); const kk=countItem('kronkorken'); const sc=document.querySelector('[data-sell23^="stein|"]'); r.sellCells=document.querySelectorAll('[data-sell23]').length; if(sc) sc.click(); await wait(50); r.sell=countItem('kronkorken')>kk;
    document.querySelector('[data-shop23="back"]').click(); await wait(50); const st=countItem('stein'); const bb=document.querySelector('[data-back23]'); if(bb) bb.click(); await wait(50); r.back=countItem('stein')>st;
    UI.close(); G.ents=G.ents.filter(e=>e!==n); out.push(r); } return out; });
 for(const s of shops) console.log('SHOP',JSON.stringify(s)); console.log('SHOP_OK',shops.every(s=>s.buy&&s.sell&&s.back&&/Verkaufen/.test(s.tabs)));
 await ev(()=>{ const P=G.player; const n=makeNPC('kalle',P.x+30,P.y); n.met=true; G.ents.push(n); for(const id of ['apfel10','bretter','eisen','fackel','muni']) addItem(id,3); UI.talk(n); UI.npcAct('trade'); UI.shop23='sell'; UI.renderNPC(); }); await p.waitForTimeout(600);
 await p.screenshot({path:S+V+'kalle_verkaufen.png'}); await ev(()=>{ UI.close(); G.ents=G.ents.filter(e=>e.kind!=='npc'||e.t!=='kalle'||!e.met); }); await p.waitForTimeout(300);
 // 3) Giftmopp bei Nacht: Treffer → Gift + Pfütze
 await ev(()=>{ G.time=0.92; const P=G.player; P.inv[3]={id:'giftmopp',n:1}; P.sel=3; UI.refreshHot(); for(let i=0;i<2;i++){ const e=makeMob('schlurfer',0,0); e.x=P.x+40+i*34; e.y=P.y+P.h-e.h; e.sleep=false; G.ents.push(e); } }); await p.waitForTimeout(700);
 await ev(()=>{ const P=G.player; for(const e of G.ents) if(e.kind==='mob'&&!e.dead){ e.hp=999; hurtMob(e,10,P,0); } G.player.attackT=0.2; }); await p.waitForTimeout(400);
 await log('MOPP',()=>({pud:V25.pud.length,psn:G.ents.filter(e=>e.kind==='mob'&&e.dot8&&e.dot8.t>0).length})); await p.screenshot({path:S+V+'mopp_nacht.png'});
 await p.waitForTimeout(2500); await p.screenshot({path:S+V+'mopp_nacht_3s.png'}); await p.waitForTimeout(2600); await log('MOPP5',()=>({pud:V25.pud.length}));
 // 4) Tipp-Portrait
 await ev(()=>{ G.ents=G.ents.filter(e=>e.kind!=='mob'); G.time=0.35; tutBox12('Hier draußen schreckt Licht die Untoten nicht ab. Du brauchst einen Störsender (Werkbank).'); }); await p.waitForTimeout(3600);
 await p.screenshot({path:S+V+'tipp.png'}); await ev(()=>{ storyClose12(true); const P=G.player; ensureEquip(P); P.equip.head='gasmaske'; tutBox12('Mit Gasmaske.'); }); await p.waitForTimeout(1200); await p.screenshot({path:S+V+'tipp_maske.png'}); await ev(()=>{ storyClose12(true); G.player.equip.head=null; });
 // 5) NEU-Marker
 await ev(()=>{ const P=G.player; P.seen25=undefined; P.new24={stein:1,bretter:1,fackel:1}; }); await p.waitForTimeout(700);
 const nw=await ev(()=>{ const P=G.player; const a=Object.keys(P.new24||{}).length; addItem('stein',3); const b=Object.keys(P.new24).length; addItem('kometenkern',1); const c=Object.keys(P.new24); return {afterMig:a,afterOld:b,afterNew:c}; });
 console.log('NEW',JSON.stringify(nw)); await ev(()=>UI.open('inv')); await p.waitForTimeout(700); await p.screenshot({path:S+V+'neu_erstmal.png'}); const nb1=await ev(()=>document.querySelectorAll('.nb24').length);
 await ev(()=>UI.close()); await p.waitForTimeout(200); await ev(()=>UI.open('inv')); await p.waitForTimeout(700); const nb2=await ev(()=>document.querySelectorAll('.nb24').length); await p.screenshot({path:S+V+'neu_danach.png'}); await ev(()=>UI.close());
 console.log('NEWBADGE',nb1,nb2);
 // 6) Kriecher & Glibber bei Nacht
 await ev(x=>{ __pl(x); G.time=0.92; const P=G.player; for(let i=0;i<3;i++){ const e=makeMob('kriecher',0,0); e.x=P.x+80+i*46; e.y=P.y+P.h-e.h; e.sleep=false; G.ents.push(e); } for(let i=0;i<2;i++){ const e=makeMob('glibber',0,0); e.x=P.x-90-i*70; e.y=P.y-30-i*12; e.sleep=false; G.ents.push(e); } const k=makeMob('kotzer',0,0); k.x=P.x+230; k.y=P.y+P.h-k.h; k.sleep=false; G.ents.push(k); },fx); await p.waitForTimeout(1300);
 await ev(()=>{ const P=G.player; const k=G.ents.find(e=>e.t==='kotzer'); if(k) vomitAt(k,P.x,P.y); }); await p.waitForTimeout(500);
 await p.screenshot({path:S+V+'kriecher_glibber_nacht.png'}); await p.waitForTimeout(600); await p.screenshot({path:S+V+'kriecher_glibber_nacht2.png'});
 await log('MOBS',()=>G.ents.filter(e=>e.kind==='mob').map(e=>e.t+':'+(e.dead?'x':Math.round((e.x-G.player.x)/T)))); };
