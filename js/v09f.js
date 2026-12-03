// Lifetime 0.9 – Teil F: Intro-Video (Absturz) mit eigenem Ton, überspringbar; danach „Irgendwo im Wald …“
'use strict';
(function(){ const css=document.createElement('style'); css.textContent=`#intro9{position:fixed;inset:0;background:#000;z-index:60;display:flex;align-items:center;justify-content:center}
#intro9 video{width:100%;height:100%;object-fit:contain;background:#000;opacity:0}
#intro9 video.on{opacity:1}
#intro9 video::-webkit-media-controls,#intro9 video::-webkit-media-controls-overlay-play-button,#intro9 video::-webkit-media-controls-start-playback-button,#intro9 video::-webkit-media-controls-panel{display:none!important;-webkit-appearance:none;opacity:0!important}
#intro9 .skip{position:absolute;right:12px;bottom:10px;color:#ccc;font:12px sans-serif;background:rgba(0,0,0,.5);padding:4px 8px;border-radius:4px}
#wald9{position:fixed;inset:0;background:#000;z-index:61;display:flex;align-items:center;justify-content:center;color:#e8dcc0;font:italic 22px Georgia,serif;letter-spacing:1px;opacity:1;transition:opacity 1.2s;pointer-events:none}`; document.head.appendChild(css); })();
function waldCard9(){ const d=document.createElement('div'); d.id='wald9'; d.textContent='Irgendwo im Wald …'; document.body.appendChild(d); setTimeout(()=>{ d.style.opacity='0'; },1700); setTimeout(()=>d.remove(),3000); }
const _startCine9=startCine5; startCine5=function(){ const box=document.createElement('div'); box.id='intro9'; box.innerHTML='<video playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" poster="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAAAAACwAAAAAAQABAAACAkQBADs=" src="media/intro11.mp4"></video><div class="skip">Tippen zum Überspringen</div>'; document.body.appendChild(box);
  const v=box.querySelector('video'); v.controls=false; v.addEventListener('playing',()=>{ requestAnimationFrame(()=>v.classList.add('on')); }); v.addEventListener('timeupdate',()=>{ if(v.currentTime>0.05) v.classList.add('on'); }); let done=false; G.state='video9'; CINE.done=false; $('title').classList.add('hide'); $('hud').classList.add('hide');
  try{ if(typeof MUSX!=='undefined'&&MUSX.tr){ for(const k in MUSX.tr){ const tr=MUSX.tr[k]; tr.target=0; rampMusic(tr,0,1); } } SND.mode='stille'; SND.wantMode='stille'; }catch(e){}
  const fin=()=>{ if(done) return; done=true; try{ v.pause(); }catch(e){} box.remove(); CINE.done=true; try{ localStorage.setItem(INTRO_KEY,'1'); }catch(e){} try{ stopCabin5(); }catch(e){} newGame(); waldCard9(); if(typeof introBox12!=='function') msg('Irgendwo im Wald. Das Flugzeug ist hin. Du lebst.','#ffcc80'); };
  const fallback=()=>{ if(done) return; done=true; box.remove(); _startCine9(); };
  v.addEventListener('ended',fin); v.addEventListener('error',fallback); box.addEventListener('pointerdown',()=>{ if(v.currentTime>0.4) fin(); });
  V09.introFin=fin; const p=v.play(); if(p&&p.catch) p.catch(()=>{ v.muted=true; v.play().catch(fallback); });
  setTimeout(()=>{ if(!done&&v.currentTime===0&&v.readyState<2) fallback(); },4000); };
$('tver').textContent='Version 0.9 · Absturz';
