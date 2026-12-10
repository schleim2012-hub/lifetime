# Lifetime 2.0 – Fortschritt (laufend)
Start: So 06.12.2026 16:35 (Berlin)

- [x] 1 Controller: Lag weg (Poll im Spieltakt, Java ohne Lock/IPC pro Frame, Tap-Latch), Achsen-Lernen, Deadzone/Kurve, Smart-Cursor (Raycast, Hysterese, Auto-Ziel) – v20a.js, MainActivity.java (Latenz-Test: 1 Frame)
- [x] 2 Große Zufallswelt: Klein 4200×320 / Mittel 6400×380 / Groß 8400×440, Biome zufällig gemischt (jedes mind. 1×), Ozeane an beiden Rändern, extra Tiefenhöhlen; Auswahl in „Neue Welt“ (v20c.js). Gen ~3 s, Save ≤1 MB
- [x] 3 Restliche Gegner im Pete-Stil (10 Kreaturen, artmob20.js) + neue Figur im Inventar/Herstellen – shots/v20/lineup_alle.png
- [x] 4 Tiefenwirkung (v20b.js): Mittel-Parallax je Biom + Luftperspektive, Vordergrund-Silhouetten (Gras/Äste/Fels/Stalaktiten, unscharf), Sonnenstrahlen, Höhlen-Lichtschächte, Bloom + Staub an Lichtern, Bodennebel, Höhlendunst, Lichtkante an Figuren, Mündungsfeuer+Hülsen+Tracer, weicheres Licht – shots/v20/tiefe_vorher_*/tiefe_nachher_*
- [ ] 5 SFX neu (ElevenLabs): Schüsse, Kettensäge, …
- [~] 6 FPS: Chunk-Cache für Kacheln (drawWorld 2,8→0,15 ms), Sichtweite größer (370/540)
- [ ] 7 Skyblock-Modus
- [ ] 8 Terraria-Lückenliste (notes/v20_terraria_luecken.md) + Wiring/Mechanismen (Pflicht)
- [ ] 9 Weitere Systeme (Accessoires, Reforge, Angeln, Kräuter, NPC-Häuser, Events, Pets/Mounts, Buffs)
- [ ] 10 Bug-Check komplett
- [x] 11 Build v2.0 (versionCode 16), Deploy gh-pages, curl 200 + MIME + sha 315c19bb…7048, Tag v2.0 (master e16de67, gh-pages e5dbd33)

Nachtrag 06.12. 16:45:
- [x] 12 Meldungen/HUD klein & dezent, Duplikate „×3“, schnell ausblenden (Ref: pete_feedback/v20_schrift_boss.jpg)
- [ ] 13 Bosse wie Terraria: größer, Phasen, Angriffsmuster, Boss-HP-Balken oben, Boss-Musik/Arena
- [ ] 14 Kuhfrau-NPC auf der Farm (eigene Dialoge/Handel/Verhalten) – Vorlage von Pete abwarten, notfalls nach Pete-Stil
- [x] 15 Referenz-Screenshots (Terraria, Starbound, Don't Starve, 7DtD, Minecraft, Core Keeper) in art-src/v20/refs/
- [ ] 16 Texturen ohne Platzhalter, alles verbessern

### SFX Runde 2 (17:15) – Generation-IDs
hit 1XsGTNP5uNc9Ffg9L7IV · brk vUyuNOMIma7ZG9DJTAl5 · dig FImNuNiNpc4Lhv5jMavU · treefall 9JvyvG7WijxtfVabNM24 · level WvsxAuVhRkcawBaDR9Xj · splash S62WOl8gDp8IJMsX3vwM · door xNQmviFBfuo2f3F3LLjW
Offen (Knoten): zap yhiU5CtS7oFaq1hwlOEv, amb_cave xXbf7ZlDL6LJ9MJavVNL, amb_day 2AC5WpSKnX50cfDHxO4y, amb_night pGbVyqh6ceqFNQLCpEil, place UhrMQi3aRjE6dQvrOI8g, pick Tpl5dt8jDwfxQL1hRa1y
- [x] Signal-Verkabelung (v20f.js): 4 Farben, Knopf/Schalter/Hebel/Druckplatte/Taktgeber 1/3/5 s, Logiklampen + UND/ODER/XOR/NAND, Türen, Falltüren, Lampen, Aktuatoren, Pfeil-/Speer-/Flammenfalle, Sprengstoff (Kette), Zombie-Statue, Teleporter, Pumpen, Förderbänder, Glocke. Test t20/wire.js ok.
- [x] Klang: 12 ElevenLabs-Samples eingebettet (sfxdata20.js, v20g.js) mit Tonhöhen-/Lautstärke-Variation, Kettensägen-Schleife (Spieler + Säge-Gegner), Synth bleibt Rückfall.
- [x] Skyblock (v20h.js): Startinsel mit Kiste (Wasser-/Lava-/leerer Eimer, Baumsamen, Notiz), ~40 Zufallsinseln (Wald/Erz/Wüste/Schnee/Himmel/Glut), begehbare Wolkenbänder + Regenwolken, verstecktes Wolkenlabor mit kaputtem Generator, 3 Boss-Altar-Inseln (Fleischberg→Zahnradsatz, Geierkönigin→Energiekern, Rex→Steuerplatine), Leere tötet, Bruchstein-Generator (Wasser verdunstet nach 40 Steinen), Regen füllt Sandmulden, eigener Himmel (Wolkenschichten, Abgrund), Licht durch Wolken.
- [x] Wetter: Regen (Streifen, Spritzer, Abdunklung, Rauschen) in beiden Modi; runde Sonne/Mond mit Schein (statt Quadrate).
- [x] Flüssigkeiten fallen (Wasser/Lava), Lava+Wasser → Glutgestein, Eimer.
- [x] Bosse 2.0 (v20i.js): 1,35–1,75× größer, 1,7–1,9× HP, 3 Phasen (Wut-Banner, Blitz, Unverwundbarkeit 0,9 s, Diener), neue Muster (Kotz-Fächer, Schockwellen, Federsalven, Säureregen, Orb-Ringe, Salven), Boss-Leiste oben mit Nachzieh-Balken + Phasen-Rauten, Intro-Karte mit Kinobalken, Arena-Vignette, Zeitlupe beim Tod.
SFX Runde 3 Gen-IDs: zap qGnDxXEXYCeqgCniVpUg, amb_cave P5CccurMrs08m2JbasWV, amb_day I7I88GwQJTcwCezqvbPM, amb_night 8s9pCI4xDuLrOovZiQs8, place tGlj0dmcqYcXJ5ZMMWtG, pick vchofNnMO1tZXWHwXyGt
- [x] Berta nach Petes Vorlage (art-src/pete_feedback/kuhfrau): 8 Lauf-, 6 Kampf-Frames, Atmen, Porträt aus vorlage_gross.jpg (make_kuh20.py, kuhport20.js); Berta verprügelt Gegner auf dem Hof (Faust/Tritt)
- [x] SFX Runde 3 eingebaut (zap/place/pick) + Atmosphäre-Schleifen Tag/Nacht/Höhle (AMB20, weich überblendet)
- [x] Haustiere/Einkaufswagen/Erfolge/Sonnenfinsternis getestet (t20/extra.js), Wagen wird vor dem Spieler gezeichnet, runde Sonne auch in look.js
- [~] Musik: zweite Suno-Fassungen (_2) per art-src/v20/suno_encode20.py; ElevenLabs-Musik Titel dAhBFjukAPVOFBGK68Pa, Tag vpGqbbZ2sWDBzG6qiycU, Nacht KuCaAzDR4E0zPgyK2crD (Flow In2B506uT5EcafrArUw6)
- [x] Menü: Weltwahl als Bildkarten (Normale Welt / Skyblock, Grafiken per GenerateImage, art-src/v20/menu), durchscheinendes Panel, kompakter
- [x] Musik: 7 zweite Suno-Fassungen eingebunden (Wüste, Schnee, Höhle, Glut, Wolken, Boss, Blutmond), ElevenLabs-Nachttrack (www/music/el/nacht.ogg), Skyblock spielt immer Wolkeninsel-Musik
- [!] ElevenLabs: Titel-/Tagmusik + Berta-Stimmen fehlgeschlagen, danach verlangt der Connector neue Anmeldung/Berechtigung -> nicht weiter genutzt (kein Umweg über den API-Key)
- [x] Testlauf komplett (pad, lineup, world, depth, hud, fps, wire, sky, boss, kuh, kuh2, extra, aud): errs [] ; Testharness schließt Charakter-Dialog nach Spielstart
- [x] 2.0.1 (vc17) deployt: sha e46bc947…2758, Schattenband/Vordergrund weg (v201.js). Vorher/Nachher shots/v201/
- v2.1 ElevenLabs: Berta kvXDb4nkeCeTICT5M16O, Titel kGc4FZXuBAa5S6FxDxDj, Tag PwDp9P2avf6bPx5Tplhr

## 2.1 (vc18) – 06.12.2026
- [x] v21a.js: Verlies (Ziegelturm, Schacht, 4 Hallen, Stacheln, Spinnweben, Verlieskisten, Knochenwachen), Pyramide (Wüste, Gang, Grabkammer, Sarkophag, Mumien), Dschungeltempel (unterirdisch, 3 Etagen, Druckplatten→Pfeilfallen über rote Leitung, Tempeltruhen, Echsenkrieger), Verderbnis (Faulgras/Ebenstein/Ebensand, Schluchten, Ausbreitung, Seelenfresser, violetter Himmel nur im Hintergrund, Läuterungspulver). Platzierung meidet Häuser/Städte/Lager/Seen/Fahrzeuge/Spieler-Bauten (Migration alter Spielstände), Himmelsinseln werden übersprungen (groundY21).
- [x] Hardmode nach erstem Fleischberg-Sieg: Kobalt/Mithril/Adamant (Abbaustufe pmin 8/10/12), Barren, Bohrer, Klingen, Helme, Panzer; Gegner 1,7× LP, 1,35× Schaden, zusätzliche Nacht-Spawns.
- [x] v21b.js: Bestiarium-Tab (Silhouetten, Werte, Beute ab 3 Siegen, global in localStorage), Kürbismond/Frostmond (8 Wellen, Fortschrittsleiste, Beute, Himmelstönung), wilde Kürbisse, Farben (10), Pinsel/Walze/Schaber (Chunk-Cache-Overlay + Hash, gespeichert).
- [x] v21c.js: Vollbild-Weltkarte (Ziehen, Pinch, Mausrad, +/−, Zentrieren, Controller), Markierungen für Bauwerke/Lager/Leute/Bett; Tippen auf Minikarte öffnet sie.
- [x] v21d.js: Formhammer – Halbblöcke und Schrägen mit echter Kollision (hitsSolid/isSolid/moveBody, sanftes Hochsteigen), Darstellung im Chunk-Cache; Geräusche der 6 neuen Gegner (Synthese + vorhandene Samples).
- [x] v21e.js: Anleitung „Neu in 2.1“, Version 2.1, kompakter Dialog auf Handys. v21f.js: handgezeichnete Icons für alle neuen Gegenstände.
- [!] ElevenLabs: Titel-/Tagmusik (3. Versuch) und Berta-Stimme (2. Versuch) erneut „failed“. Ursache: Der Workspace bietet aktuell keine Audio-Knoten (nur Bild/Sandbox/Dubbing). Konto-Abfrage verlangt neue Berechtigung (user_read). Nicht weiter versucht (Regel max. 2–3 Versuche).
- Tests: t20/str21, feat21, mobs21, slope21, map21, ui21, save21, sc21, dlg21 + alle alten (hof, sky, depth, wire, extra, kuh2, kuh3, menu, world, boss, hud, ids, pad, fps, aud): errs []. Screenshots shots/v21/.
- [x] 2.1 (vc18) deployt 06.12.2026 18:55 (Berlin): sha256 cac6abfe7d0918e20b7cba629c47b68d775fdc16d109d202d0335f0a06081d3f, 52,65 MB, Tag v2.1, gh-pages 055e938
- 2.2 ElevenLabs (Flow oDGPwUffrICYVqjGi0u8): Berta-TTS kOEpe7iTBioR56D0fWPW (eleven_v4, Lotte), Titel 3AJRQQFO20N8yhthgHkt, Tag t8mqz5aJUbsv8NkY9pOC (je 1. Versuch der neuen Runde)
  → Ergebnis: alle drei „failed“; Berta 2. Versuch (eleven_multilingual_v2, eQe7G8p65w889RsGpb6j) ebenfalls „failed“. creative_get_flow_node_types: nur image-generation, sandbox, dubbing-video → keine Audio-Erzeugung verfügbar. Kein Umweg über API-Key. Spiel nutzt weiter die vorhandenen Musik-/Sounddateien.

## 2.2 (vc19) – 06.12.2026
- [x] v22a.js: Heiligtum (Perlgras/-stein/-sand, Perlsteinwand, Kristallsplitter mit Licht, Kristallhöhlen), Einhorn + Fee (KI-Sprites, art-src/v22/make22.py), Ausbreitung im Hardmode, Heilwasser (läutert Verderbnis), Seelen Licht/Nacht, Einhornlanze, Kristallklinge, Feenflügel; Platzierung gegenüber der Verderbnis, meidet Städte/Bauwerke; Migration alter Hardmode-Spielstände.
- [x] Bäume: Ebenholz (Verderbnis) und Perlholz (Heiligtum), Stammtönung im Chunk-Cache, Haine bei Generierung + Migration.
- [x] Doppelsprung (Sandsturm-Flasche/Feenflügel) jetzt echt (2.1-Fehler). Lebenskristalle/-früchte in Höhlen.
- [x] v22b.js: Zerstörer, Die Zwillinge, Stahlschädel (Beschwörung nur nachts im Hardmode, 3 Phasen, Intro-Karte, Lebensbalken inkl. Zwillings-Gesamtbalken, Flucht bei Tag, Beute Heiligbarren/Seelen der Macht/Sicht/Schrecken, Heilig-Ausrüstung); Golem im Tempel (Sonnenbatterie). Boss-Sprites art-src/v22/make22b.py.
- [x] v22d.js: Treffer-Stopp, Lande-/Laufstaub, Stauchen, Todesring, Vibration Handy + Controller (Option), VIBRATE-Recht.
- [x] Fehler behoben: Phasen-Rauten verschwanden (UI.hud), Verlies konnte Verderbnis überlappen, Boss-Labels über Segmenten.
- Tests: hall22, mech22, fight22, golem22, save22, pol22 + alle alten Suiten: errs []. (pad-„latenz fail“ nur wenn direkt nach kuh – identisch in 2.1, Testreihenfolge.)
- Performance: Frametime wie 2.1 (≈32–34 ms bei 4× CPU-Drossel).
- [x] Nachtrag 2.2: Ausrüstungsplätze mit Silhouetten (Kopf/Brust/Beine/Füße/Zubehör) und einzeiligen Beschriftungen (vorher graue Kästen, „ZUBEHÖR 2“ umgebrochen); Heiligtum hält Abstand zur Verderbnis; Heiligtum entsteht zuverlässig, sobald Hardmode aktiv ist und noch keines existiert.
- [x] Fehler (seit 2.0): Nach Tod → neue Welt/Laden blieb das Todes-Overlay im DOM → Controller hing im Menü-Modus (Stick ohne Wirkung). Overlay wird jetzt bei newGame/loadGame entfernt (v22d.js). Test t20/paddeath22.
- [x] 2.2 (vc19) deployt 06.12.2026 20:21 (Berlin): sha256 d62e60f38e0df3b423c1a296b72f7b207ef99d9bc47bc16ebdc050072a341e1a, 52,86 MB, signiert v2+v3, Tag v2.2 (61578dc), gh-pages 267677f, curl 200 + application/vnd.android.package-archive

## 2.2.1 (vc20) – alles im Pete-Stil + dezentes Nacht-Neon
- Neue Sprites (GenerateImage mit Petes Figuren als Referenz, art-src/v221/, max. 2 Versuche/Motiv): Knochenwache, Klopapier-Mumie, Echsen-Ede, Seelenfresser, Kürbiskopf, Frostmann, Pylonen-Pony (statt Einhorn), Zahn-Zenzi (statt Fee); Bosse Die Geisterbahn (+Waggon, Drohne), Glotzzwillinge, Schrott-Schorsch, Beton-Bodo; 79 Icons (make221c.py).
- Itemnamen angepasst (Pylonenlanze, Libellenflügel, Zahnpulver, Leitkegel, Entwertete Fahrkarte, Alte Fernbedienung, Rostiger Ölkanister, Baustellenleuchte …). Heiligtum/Verderbnis entkitscht (gedämpfte Farben).
- v221.js: Neon-Akzente bei Nacht (Lampen, Fackeln, Erze/Kristalle freiliegend, Schilder/Fenster in Städten, Wolkenlabor, Gegneraugen, Glühwürmchen, Kabel in Kabelansicht), Alpha ≤0.35, Option „Neon-Akzente bei Nacht“. FPS an/aus gleich (16,6 ms).
- Tests: Suite A+B errs [], neon221/neon221b (Nacht-Shots shots/v221/), Lineup shots/v221/lineup_neu.png.

## 2.3 (vc21) – Qualitätsrunde + Petes Zusatz
- v23a: neues Licht (Flutfüllung pro Block, 8 Nachbarn, Abnahme Luft 0.068 / Block 0.135 / Wasser 0.1; Himmelslicht bis erstem undurchsichtigen Block; Technik nach TerraLegion/merraria, MIT, eigene Umsetzung). fogBand und Vordergrund-Streifen entfernt. Hintergrund-Anker surfSm23 (gleitender Mittelwert ±48 Spalten, zeitlich geglättet). Deko (Wrack) bekommt Nacht-Tönung, weiche Rauchwolken.
- v23b: neue Spielfigur (Rig 40×54, Idle 4, Lauf 14, Sprung/Fall, Schlag 6, Zielen 11 Stufen, Treffer, Klettern, Sitzen, Tod). Posen nach Clint Bellanger „Platformer Animations“ (CC-BY 3.0).
- v23c: Sprite-Säuberung (Median-Cut 20 Farben, Kontur) + generierte Lauf-/Angriffs-/Treffer-Frames für Menschen-Gegner und NPCs (Lasse Lasagne ausgenommen – liegt auf dem Sofa).
- v23d: Icon-Normalisierer (28 px in 32, 16 Farben, Kontur).
- v23e (Petes Zusatz): 13 Zimmer-Gegenstände (Tile 243–255, Werkbank), Zimmer-Prüfung room23, Einzug nur mit passendem Gegenstand, Banner, Tab „Wohnen“ mit Zuweisung, 1-Tag-Anheuern (Gerda 35, Mecki 30, Fritz 35, Rudi 40 Kronkorken; G.flags.hire23), Laden mit Kaufen/Verkaufen/Rückkauf (Preis = 30 % Wert, G.flags.back23).
- v23f: Block-Übergänge (gezackte 2–5 px Kanten, Priorität Grundgestein > Stein > Sandstein > Schnee > Kies/Schlamm/Asche > Erde > Sand).
- Achtung: Welt-Tiles sind Uint8 – neue Tile-IDs müssen < 256 sein (frei waren nur noch 119,153,155,162–169,217,218,243–255).
- Tests: t20/v23.js, npc23.js, anim23.js, hero23.js, icons23.js, wrack23.js, lt23.js, prof23.js.

## 2.4 (vc22) – Endzeit-Stimmung, Menüs, Touch, Bücher
- v24a (Optik): Dunst-/Nebel-Schichten am Horizont, Smog im Himmel, Bodennebel, Asche/Staub/Glut-Partikel, warme verwitterte Farbstimmung + Vignette (als ein gecachter Multiply-Streifen), weiches Licht (kein Kachel-Raster, kein schwarzes Band unter der Graslinie). Blöcke: runde Außenecken mit Kontur, Grasbüschel, großflächige Textur-Variation. Hinterwände in Kellern/Höhlen: keine flachen schwarzen Rechtecke mehr, Wand sichtbar mit weicher Kanten-Verschattung. Automatische Qualitätsstufe: läuft es länger unter ~26 FPS, fällt die Farbstimmung weg und es gibt weniger Partikel.
- v24b (Menüs): Vollbild-Panel mit 2-spaltiger Symbol-Leiste links (Schließen dort). Rucksack: Filter-Chips (Alle, Neu, Werkzeug, Blöcke, Essen, Bücher, Möbel, Material) mit Anzahl, Ordnen, Schnellleiste 1–10 als eigene Reihe, Ausrüstung/Info rechts. NEU-Marker mit Leuchten für frisch Erhaltenes/Hergestelltes + Hinweis mit „Zeigen“. Werken: kompakter Kopf (Suche, Nur herstellbare), Kategorien waagerecht scrollbar, Zutaten farbig. Skills: Spalten passen, Kauf bleibt in der Ansicht.
- Scrollen/Ansichtswechsel: Ursache gefunden – Neuzeichnen setzte die Scrollposition zurück (späterer renderPanel-Wrapper entfernte die Scroll-Klasse vor dem Speichern), und Wischen auf nicht scrollbaren Flächen endete als Klick. Behoben: Position speichern vor dem Neuzeichnen und wiederherstellen, Wisch-Schutz (>8 px bzw. Scroll unterdrückt den folgenden Klick). Filter-/Kategoriewechsel startet bewusst oben.
- Wichtiger Fehler behoben: `#panel{display:grid!important}` in v24b überstimmte `.hide` → Panel ließ sich nicht schließen und verdeckte das HUD. Jetzt `#panel.hide{display:none!important}`.
- Touch: HUD-Schnellleiste 40 px (+Hit-Erweiterung), Rucksack/Karte/Menü 44 px, Minimap +/− 40 px und frei neben der Minimap, Aktionsknöpfe 48–58 px. Alle erreichbar (elementFromPoint), nichts abgeschnitten.
- v24c (Bücher): schon gelesenes Heft nochmal lesen → 8+3×Ausgabe EP (Nr. 1: 11 EP), Buch wird verbraucht; Rucksack, Knopf „Benutzen“ und Schnellleiste. Verkaufspreis: Hefte 12, Taschen-Pläne 25 Kronkorken. Angriffs-/Treffer-Animation für Bosse und Pete-Sonderfiguren (Ausholen, Vorstoß, Stauchen, Schwung-Bogen, Rückstoß bei Treffer).
- Tests: t20/v24.js (Szenen), menu24, book24 (85 Bücher ok), scroll24 (Wischen/Rad, Position bleibt, keine Ansichtswechsel), hud24, anim24. Regressionssuiten boss, fight22, golem22, mobs21, feat21, mech22, save21, save22, menu, hud, ui21, dlg21, map21, world, sky, depth, slope21, kuh, hof, wire, extra, npc23, neon221, icons23, hero23: errs [].
