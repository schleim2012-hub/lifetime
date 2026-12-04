module.exports=async()=>{
 const install=()=>ev(()=>{
   const mk=()=>({pressed:false,value:0,touched:false});
   const gp={id:'Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 09cc)',index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:18},mk),timestamp:performance.now()};
   window.__padTest13=gp;
   try{ navigator.getGamepads=()=>[gp]; }catch(e){}
   window.__padSet=(axes,btns)=>{ const g=__padTest13; if(axes) g.axes=axes; if(g.buttons) g.buttons.forEach((b,i)=>{ const on=!!(btns&&btns[i]); b.pressed=on; b.value=on?1:0; b.touched=on; }); g.timestamp=performance.now(); };
   window.__padIdle=()=>__padSet([0,0,0,0],null);
   window.dispatchEvent(new Event('gamepadconnected'));
 });

 await ev(()=>{ G.state='title'; });
 await install();
 // Steuerkreuz runter, dann Kreuz (Bestätigen) – Fokus wandert in der Titelleiste
 await ev(()=>__padSet(null,{13:1}));
 await p.waitForTimeout(250);
 await ev(()=>__padIdle());
 await ev(()=>__padSet(null,{0:1}));
 await p.waitForTimeout(200);
 await ev(()=>__padIdle());
 console.log('titel', JSON.stringify(await ev(()=>({pad:PAD13.on,hide:PAD13.hide,focus:[...document.querySelectorAll('.pad-focus')].map(e=>e.id||(e.textContent||'').trim().slice(0,24)), panel:!$('panel').classList.contains('hide'), tab:UI.tab}))));

 await ev(()=>{ UI.tab='opt'; $('title').classList.add('hide'); $('panel').classList.remove('hide'); G.paused=true; UI.renderPanel(); });
 await p.waitForTimeout(300);
 await ev(()=>{ const t=document.querySelector('#padhelp13'); if(t) t.scrollIntoView({block:'start'}); });
 await p.waitForTimeout(200);
 await shot('belegung');
 await ev(()=>{ const t=document.querySelector('#padhelp13 h3'); if(t) t.scrollIntoView({block:'start'}); });
 await p.waitForTimeout(150);
 await shot('belegung_tv');
 console.log('belegung', JSON.stringify(await ev(()=>({table:!!document.querySelector('#padhelp13 .map'), rows:document.querySelectorAll('#padhelp13 .map div').length, tv:!!document.querySelector('[data-uisz="1.5"]')}))));

 await ev(()=>{ document.querySelector('[data-uisz="1.5"]').click(); });
 await p.waitForTimeout(120);
 console.log('uisz', JSON.stringify(await ev(()=>({z:G.opts.uisz, cls:document.documentElement.className}))));
 await ev(()=>{ document.querySelector('[data-uisz="1"]').click(); UI.close(); });

 await startGame();
 const x=await flatX(); await go(x);
 await install();

 await ev(()=>__padSet([0.9,0,0,0],null));
 await p.waitForTimeout(200);
 console.log('lauf', JSON.stringify(await ev(()=>({jx:+INPUT.jx.toFixed(2), hide:PAD13.hide, chrome:document.body.classList.contains('pad-on'), stickVis:getComputedStyle($('stick')).visibility, btnVis:getComputedStyle($('btns')).visibility}))));

 await ev(()=>__padIdle());
 await ev(()=>__padSet([0,0,0,0],{0:1}));
 await p.waitForTimeout(80);
 console.log('sprung', JSON.stringify(await ev(()=>({jump:INPUT.jump}))));
 await ev(()=>__padIdle());

 await ev(()=>__padSet([0,0,0.8,-0.4],{7:1}));
 await p.waitForTimeout(120);
 console.log('zielen', JSON.stringify(await ev(()=>({act:INPUT.gpAct, aim:!!INPUT.aim, dx:INPUT.aim?+(INPUT.aim.x-(G.player.x+G.player.w/2)).toFixed(1):0, dy:INPUT.aim?+(INPUT.aim.y-(G.player.y+G.player.h*0.4)).toFixed(1):0}))));
 await ev(()=>__padIdle());

 await ev(()=>__padSet([0,0,0,0],{6:1}));
 await p.waitForTimeout(80);
 console.log('platzieren', JSON.stringify(await ev(()=>({act:INPUT.gpAct}))));
 await ev(()=>__padIdle());

 const sel0=await ev(()=>G.player.sel);
 await ev(()=>__padSet([0,0,0,0],{5:1}));
 await p.waitForTimeout(80);
 await ev(()=>__padIdle());
 const sel1=await ev(()=>G.player.sel);
 console.log('hotbar', sel0, '->', sel1, 'ok', sel1!==sel0);

 await ev(()=>__padSet([0,0,0,0],{3:1}));
 await p.waitForTimeout(200);
 await ev(()=>__padIdle());
 console.log('inventar', JSON.stringify(await ev(()=>({open:!$('panel').classList.contains('hide'), tab:UI.tab, focus:!!document.querySelector('#panel .pad-focus')}))));

 await ev(()=>__padSet([0,0,0,0],{15:1}));
 await p.waitForTimeout(250);
 await ev(()=>__padIdle());
 console.log('fokus-move', JSON.stringify(await ev(()=>({fk:PAD13.fk}))));

 await p.waitForTimeout(80);
 await ev(()=>__padSet([0,0,0,0],{1:1}));
 await p.waitForTimeout(200);
 await ev(()=>__padIdle());
 console.log('kreis-zu', await ev(()=>$('panel').classList.contains('hide')));

 await ev(()=>__padSet([0,0,0,0],{2:1}));
 await p.waitForTimeout(150);
 const cr=await ev(()=>({open:!$('panel').classList.contains('hide'), tab:UI.tab}));
 await ev(()=>__padIdle());
 await ev(()=>__padSet([0,0,0,0],{1:1}));
 await p.waitForTimeout(120);
 await ev(()=>__padIdle());
 await ev(()=>__padSet([0,0,0,0],{9:1}));
 await p.waitForTimeout(150);
 const mn=await ev(()=>({open:!$('panel').classList.contains('hide'), tab:UI.tab}));
 console.log('craft/menü', JSON.stringify(cr), JSON.stringify(mn));
 await ev(()=>__padIdle()); await ev(()=>{ try{UI.close();}catch(e){} });

 await ev(()=>{ PAD13.hide=true; document.body.classList.add('pad-on'); });
 await p.touchscreen.tap(400, 200);
 await p.waitForTimeout(150);
 console.log('touch-wieder', JSON.stringify(await ev(()=>({hide:PAD13.hide, cls:document.body.classList.contains('pad-on'), vis:getComputedStyle($('stick')).visibility}))));

 await ev(()=>{ storyBox12([{t:'Erste Seite vom Controller-Test.',who:'Test',por:'player'},{t:'Zweite Seite.'}]); });
 await p.waitForTimeout(400);
 await ev(()=>__padSet([0,0,0,0],{0:1}));
 await p.waitForTimeout(200);
 await ev(()=>__padIdle());
 await p.waitForTimeout(80);
 await ev(()=>__padSet([0,0,0,0],{0:1}));
 await p.waitForTimeout(200);
 await ev(()=>__padIdle());
 console.log('textbox', JSON.stringify(await ev(()=>({box:!!V12.box, txt:(($('rpg12')&&$('rpg12').querySelector('.tx').textContent)||'').slice(0,40)}))));
 await ev(()=>{ storyClose12(true); });
};
