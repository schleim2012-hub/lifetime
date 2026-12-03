// ===== 1.1.1: Icon-Reparatur =====
// Ursache: boot() baut die Icons am Ende von main.js – alle später definierten Items bekommen nur dann ein Icon,
// wenn ein eigener Maler es zeichnet. Manche Maler (z. B. paintIcons7 für Akku-Zelle) setzen eine vorhandene
// Leinwand voraus und zeichnen deshalb nie. Hier: alle Items prüfen, fehlende/leere Icons erzeugen, Maler erneut laufen lassen.
const ICOFIX111={fixed:[],runs:0};
function iconBlank111(id){ const c=GFX.icons[id]; if(!c||!GFX.iconURL[id]) return true; try{ const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data; let n=0; for(let i=3;i<d.length;i+=4) if(d[i]>20&&++n>=6) return false; return true; }catch(e){ return false; } }
function fixIcons111(){ if(!GFX.icons||!GFX.icons.hand) return false; ICOFIX111.runs++; const miss=[];
  for(const id in ITEMS){ if(iconBlank111(id)){ miss.push(id); try{ drawIcon(id); }catch(e){ const c=mkCanvas(16,16); GFX.icons[id]=c; } } }
  if(miss.length){ try{ paintIcons7(); }catch(e){} try{ if(typeof paintIcons8==='function') paintIcons8(); }catch(e){}
    for(const id of miss){ const c=GFX.icons[id]; if(c) GFX.iconURL[id]=c.toDataURL(); if(!ICOFIX111.fixed.includes(id)) ICOFIX111.fixed.push(id); }
    try{ if(G.player&&UI.refreshHot) UI.refreshHot(); }catch(e){} }
  return true; }

// eigene Icons für Teile, die bisher gar keins hatten (statt Ersatzbild nach Typ)
const ICO111={
 schraubenschluessel:g=>{ R(g,'#8a8f96',3,10,3,3); R(g,'#8a8f96',5,8,2,3); R(g,'#8a8f96',7,6,2,3); R(g,'#8a8f96',9,4,2,3); R(g,'#c8ccd2',10,1,4,2); R(g,'#c8ccd2',13,1,2,5); R(g,'#c8ccd2',10,5,3,1); R(g,'#5a5e64',2,12,3,3); },
 drahtschneider:g=>{ R(g,'#b8bcc2',6,1,2,6); R(g,'#b8bcc2',9,1,2,6); R(g,'#777',7,7,3,2); R(g,'#c33',4,9,3,6); R(g,'#c33',10,9,3,6); R(g,'#e66',4,9,1,6); },
 aktuator:g=>{ R(g,'#333',2,6,12,6); R(g,'#777',3,7,10,4); R(g,'#c8ccd2',13,8,3,2); R(g,'#e0a020',4,8,3,2); R(g,'#3c3',9,8,2,2); R(g,'#222',2,12,3,2); R(g,'#222',11,12,3,2); },
 schallplatte:g=>{ R(g,'#111',3,1,10,14); R(g,'#111',1,3,14,10); R(g,'#2a2a2a',4,4,8,8); R(g,'#c33',6,6,4,4); R(g,'#eee',7,7,2,2); R(g,'#444',3,3,2,1); },
 fisch_roh:g=>{ R(g,'#7ab0c8',3,6,9,5); R(g,'#9ad0e0',4,5,7,2); R(g,'#7ab0c8',12,5,3,2); R(g,'#7ab0c8',12,9,3,2); R(g,'#111',5,7,1,1); R(g,'#5a90a8',4,10,8,1); },
 fisch_gebraten:g=>{ R(g,'#b06a2a',3,6,9,5); R(g,'#d8964a',4,5,7,2); R(g,'#8a4a1a',12,5,3,2); R(g,'#8a4a1a',12,9,3,2); R(g,'#5a2a0a',6,7,1,3); R(g,'#5a2a0a',9,7,1,3); },
 leuchtfisch:g=>{ R(g,'rgba(120,255,160,.35)',1,3,15,10); R(g,'#5f5',3,6,9,5); R(g,'#bfb',4,5,7,2); R(g,'#5f5',12,5,3,2); R(g,'#5f5',12,9,3,2); R(g,'#111',5,7,1,1); },
 angel:g=>{ for(let i=0;i<12;i++) R(g,'#8b5a2b',2+i,14-i,1,1); R(g,'#5c3a1b',2,13,2,2); R(g,'#ccc',13,3,1,9); R(g,'#c33',12,12,3,2); R(g,'#888',4,11,2,2); },
 angelkiste:g=>{ R(g,'#2d6a8a',2,6,12,8); R(g,'#3d8aaa',2,6,12,2); R(g,'#ddd',7,8,2,2); R(g,'#1d4a6a',5,3,6,3); R(g,'#2d6a8a',6,4,4,1); },
 giftkoeder:g=>{ R(g,'#8a6a4a',4,8,8,6); R(g,'#5c3', 5,6,6,3); R(g,'#3a2',6,9,2,2); R(g,'#3a2',9,10,2,2); R(g,'#eee',7,3,2,3); },
 alter_stiefel:g=>{ R(g,'#5a3a20',5,2,5,9); R(g,'#5a3a20',5,10,9,4); R(g,'#3a2410',5,13,10,2); R(g,'#7ab0c8',11,9,2,1); R(g,'#2a5',6,4,1,3); },
};
function R(g,c,x,y,w,h){ g.fillStyle=c; g.fillRect(x,y,w,h); }
function paint111(){ for(const id in ICO111){ if(!ITEMS[id]||!ICOFIX111.fixed.includes(id)) continue; let c=GFX.icons[id]; if(!c){ c=mkCanvas(16,16); GFX.icons[id]=c; } const g=c.getContext('2d'); g.clearRect(0,0,16,16); ICO111[id](g); GFX.iconURL[id]=c.toDataURL(); } }
// Zweite Ursache: paint10 (v10d) startet, sobald die damals geladenen Sprites fertig sind – das kann passieren, bevor
// v11a/v11b ihre ICO10-Maler eintragen; dann bleiben Rucksäcke, Kochrezepte, Lampen usw. ohne Icon. Hier alle ICO10-Maler nachholen.
function repaintICO10_111(){ if(typeof ICO10==='undefined') return 0; let n=0; for(const id in ICO10){ if(!ITEMS[id]) continue; const c=mkCanvas(16,16), g=c.getContext('2d'); g.imageSmoothingEnabled=false; try{ ICO10[id](g); }catch(e){ continue; }
    let px=0; const d=g.getImageData(0,0,16,16).data; for(let i=3;i<d.length;i+=4) if(d[i]>20) px++; if(px<6) continue; GFX.icons[id]=c; GFX.iconURL[id]=c.toDataURL(); n++; } return n; }
function iconPass111(){ repaintICO10_111(); try{ if(typeof paintHefte11==='function') paintHefte11(); }catch(e){} fixIcons111(); paint111(); try{ if(G.player&&UI.refreshHot) UI.refreshHot(); }catch(e){} }
(function w111(){ if(!GFX.icons||!GFX.icons.hand||(typeof A9n!=='undefined'&&A9n<A9tot)){ setTimeout(w111,300); return; } iconPass111(); setTimeout(iconPass111,1500); setTimeout(iconPass111,5000); })();
$('tver').textContent='Version 1.1.1 · Lager & Labor';
