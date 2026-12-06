// Lifetime 2.0 – Teil L: Menü-Feinschliff (Charakter-/Weltwahl als Karten, durchscheinendes Panel)
(function(){ const st=document.createElement('style'); st.textContent=`
#charmodal{background:radial-gradient(ellipse at 50% 40%,rgba(10,6,4,.35),rgba(0,0,0,.78))!important;backdrop-filter:blur(3px)}
#charmodal .box{background:linear-gradient(180deg,rgba(44,28,20,.94),rgba(18,11,9,.96))!important;border:1px solid rgba(255,150,70,.5)!important;box-shadow:0 0 0 1px rgba(0,0,0,.8),0 0 40px rgba(255,90,20,.22),inset 0 1px 0 rgba(255,220,180,.12);border-radius:4px;padding:10px 18px 12px!important;max-width:min(860px,94vw)!important}
#charmodal h2{font-size:20px;margin:2px 0 6px;letter-spacing:5px;text-shadow:0 2px 0 #000,0 0 14px rgba(255,120,40,.45)}
#charmodal .box p{font-size:9.5px!important;opacity:.6!important;line-height:1.25;margin:3px auto 0!important;max-width:560px}
#charmodal h2{margin:0 0 3px!important;font-size:17px!important}
#ng20{margin-top:5px!important;gap:4px!important}#ng20 small{font-size:9.5px;opacity:.7}
#charmodal .row{margin-top:6px}#charmodal .row button{padding:6px 14px!important;font-size:13px!important}
#charmodal .slots .slot{transform:scale(.82);margin:-8px 0}
#ng20 .cards20{gap:12px!important}
#ng20 button.mc20{position:relative;width:150px;height:72px;padding:0!important;overflow:hidden;border:2px solid rgba(90,60,40,.9)!important;border-radius:4px;background:#000!important;opacity:.62;transition:transform .15s,opacity .15s,box-shadow .15s}
#ng20 button.mc20 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.75) brightness(.8);transition:filter .2s}
#ng20 button.mc20 b{position:absolute;left:7px;top:5px;font-size:12px;letter-spacing:1px;color:#fff1dc;text-shadow:0 1px 0 #000,0 0 6px #000}
#ng20 button.mc20 i{position:absolute;left:8px;right:6px;bottom:4px;font-size:8.5px;line-height:1.15;font-style:normal;color:#e8d4b8;text-align:left;text-shadow:0 1px 0 #000}
#ng20 button.mc20::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.55),rgba(0,0,0,0) 35%,rgba(0,0,0,0) 55%,rgba(0,0,0,.85))}
#ng20 button.mc20 b,#ng20 button.mc20 i{z-index:1}
#ng20 button.mc20.on{opacity:1;transform:translateY(-2px);border-color:#ffb060!important;box-shadow:0 0 0 1px #000,0 0 16px rgba(255,150,60,.65)}
#ng20 button.mc20.on img{filter:none}
#ng20 button.mc20:focus-visible,#ng20 button.mc20.f13{outline:2px solid #fff3c0}
`; document.head.appendChild(st); })();
// Musik: Skyblock spielt immer die Wolkeninsel-Tracks (außer Kampf/Boss/Blutmond)
if(typeof zone12==='function'){ const _zone20=zone12; zone12=function(m){ try{ if(typeof isSky20==='function'&&isSky20()&&G.state==='play'&&!['kampf','boss','blut'].includes(m)) return 'wolken'; }catch(e){} return _zone20(m); }; }
