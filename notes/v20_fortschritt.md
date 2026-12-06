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
