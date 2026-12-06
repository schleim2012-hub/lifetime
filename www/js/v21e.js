// Lifetime 2.1 – Teil E: Anleitung, Versionsanzeige
'use strict';
const _renderHelp21=UI.renderHelp; UI.renderHelp=function(){ _renderHelp21.apply(UI,arguments); try{ const b=$('pbody'); const d=document.createElement('div'); d.className='info'; d.innerHTML=`<b>Neu in 2.1:</b> <b>Verlies</b> (blauer Ziegelturm, tief darunter Hallen voller Knochenwachen), <b>Pyramide</b> in der Wüste (Sarkophag mit Skarabäus und Sandsturm-Flasche), <b>Dschungeltempel</b> tief unter dem Wald (Druckplatten lösen Pfeilfallen aus) und die <b>Verderbnis</b> mit Seelenfressern – sie breitet sich aus, <b>Läuterungspulver</b> (Chemie) reinigt sie. Besiegst du den <b>Fleischberg</b>, beginnt der <b>Hardmode</b>: Kobalt-, Mithril- und Adamanterz (ab Glutspitzhacke), stärkere Gegner. <b>Kürbismond</b> (Kürbismedaillon) und <b>Frostmond</b> (Unheimliches Geschenk) bringen 8 Wellen und Beute. Neu im Menü: <b>Bestiarium</b> und die <b>Weltkarte</b> zum Zoomen und Verschieben (auch Tippen auf die Minikarte). Werkbank: <b>Pinsel, Farbwalze, Farbschaber</b> und Farben, <b>Formhammer</b> für Halbblöcke und Schrägen.`; b.insertBefore(d,b.children[1]||null); }catch(e){} };
try{ $('tver').textContent='Version 2.1'; }catch(e){}
// Dialogfenster auf Handys im Querformat kompakter: verdeckt weniger von der Spielfläche
(function(){ const st=document.createElement('style'); st.textContent=`@media (max-height:460px){
#rpg12{width:min(66vw,620px)!important;bottom:6px!important;font-size:12px!important;line-height:1.35!important}
#rpg12 .fr{min-height:54px!important;padding:7px 10px 8px!important;gap:9px!important;border-width:3px!important}
#rpg12 .por{width:44px!important;height:54px!important}
#rpg12 .por canvas{width:40px!important;height:52px!important}
#rpg12 .tx{min-height:40px!important}
#rpg12 .who{top:-14px!important;font-size:11px!important;padding:0 8px!important;border-width:2px!important}}`; document.head.appendChild(st); })();
