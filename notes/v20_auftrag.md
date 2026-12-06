# Lifetime 2.0 – Auftrag von Pete (2026-12-04 22:05), Start Do 2026-12-10 09:00, Zwischenbericht 10:00
Ohne Rückfragen durcharbeiten bis fertig. Immer am Terraria-Wiki orientieren (gründlich, Seite für Seite).

## Bugs aus Petes Test von 1.2.1
- Controller (DualShock 4 per Bluetooth, Handy am TV): ca. 1 s Eingabeverzögerung -> muss sofort reagieren (Pad pro Frame im Game-Loop pollen, nicht über Events/Timer; native Brücke ohne Puffer/Debounce)
- Rechter Stick reagiert ungenau, viel zu empfindlich -> Deadzone, Response-Kurve, Cursor rastet auf Blöcke ein / Smart-Cursor wie Terraria, Abbauen muss leicht gehen
- Welt viel zu klein -> jedes neue Spiel generiert eine zufällige große Welt mit ALLEN Biomen (Terraria-Weltgrößen klein/mittel/groß)
- Noch alte Gegner im alten Stil -> ALLE Gegner in Petes Stil (art-src/pete_feedback, shots/v12/lineup_alle.png als Referenz)
- Herstellungs-Menü zeigt noch den alten Charakter -> überall die neue Figur

## Version 2.0 – das ganze Spiel verbessern
- Alles, was bisher besprochen wurde und offen ist (notes/*.md, frühere Wünsche), inkl. Skyblock-Modus (siehe unten)
- Professioneller Look: Tiefenwirkung wie Referenzbilder art-src/pete_feedback/v20_tiefe/ref1.jpg + ref2.jpg (und wie Oddworld: Abe's Oddysee): mehrere Parallax-Ebenen im Hintergrund, Vordergrund-Silhouetten, volumetrisches Licht/Lichtkegel, Atmosphären-Nebel, Mündungsfeuer/Partikel, Licht auf Figuren
- Besserer Sound: Schussgeräusche, Kettensäge usw. alle SFX überarbeiten (ElevenLabs Sound Effects verfügbar)
- Flüssigere Steuerung (Touch + Controller), stabile FPS
- Komplett nach Bugs durchtesten

## Skyblock-Modus (von Pete per 👍 abgesegnet)
- Eigener Modus im Neues-Spiel-Menü
- Start auf Schwebeinsel (Gras, Stein, Erze, Baum, Starttruhe mit Startitems)
- Viele zufällige, immer andere Schwebeinseln mit eigenen Strukturen/Materialien, begehbare Wolken, Leere unten = Tod
- Ziel: verstecktes Labor in den Wolken mit kaputtem Generator; 3 Bosse (je eigene Boss-Insel) droppen die 3 fehlenden Komponenten
- Cobblestone-Generator: Lava trifft Wasser = Stein, Wasser wird dabei nach und nach weniger
- Regen füllt Löcher mit Sand-Unterschicht langsam wieder mit Wasser

## Regeln
- Nie build_data.py oder tools/build3.js ausführen; Keystore-Passwort nie ausgeben; nichts löschen ohne Petes Ja
- Bild-/Video-Generierung max 2–3 Versuche pro Motiv
- Am Ende: v2.0, neuer versionCode, APK auf https://schleim2012-hub.github.io/lifetime/Lifetime.apk, curl-Check (200, MIME, sha), Commit + Tag v2.0 (schleim2012-hub). Zwischendurch nur committen, wenn das Limit knapp wird.

## Nachtrag Pete (2026-12-04 22:08): weiter ausbauen, „usw.“ = alles fehlende Terraria-Zeug
- Erst eine vollständige Feature-Lückenliste gegen das Terraria-Wiki erstellen (Seite für Seite: Items, Blöcke, Mechaniken, NPCs, Events, Bosse, Biome) und dann möglichst viel davon einbauen.
- Pflicht: Verkabelung/Mechanismen wie Terraria-Wiring: Kabel (mehrere Farben), Zange/Schraubenschlüssel, Schalter, Hebel, Druckplatten, Timer (1/3/5 s), Logikgatter, Aktuatoren, Fallen (Pfeil-, Speer-, Flammenfallen), Sprengstoff, Türen/Falltüren, Lampen, Statuen-Spawner, Teleporter, Pumpen (Flüssigkeiten bewegen), Förderbänder usw.
- Danach weitere fehlende Systeme: Zubehör-Slots/Accessoires, Verzauberung/Reforge, Angeln, Pflanzen/Kräuter, NPC-Häuser und Händler, Events/Invasionen, Haustiere/Reittiere, Buffs/Tränke usw.

## Nachtrag Pete (2026-12-06 16:45–16:49)
- Keine separate Bug-Jagd vorab: direkt den kompletten Plan umbauen, Bugs dabei mitfixen, kompletter Bug-Check am Ende.
- Neuer NPC: Kuhfrau-Hybride auf der Farm, bei der alles etwas anders ist (eigene Dialoge, eigener Handel, eigenes Verhalten). Petes Bildvorlage folgt (war nicht auffindbar, wurde neu angefragt).
- Bosskämpfe wie in Terraria: Bosse deutlich größer, mehrere Phasen, Angriffsmuster, Boss-Lebensbalken oben, eigene Musik/Arena-Gefühl.
- Schrift/HUD viel kleiner, man sieht fast nichts vom Spiel (Screenshot art-src/pete_feedback/v20_schrift_boss.jpg): Meldungen klein, gestapelt, Duplikate zusammenfassen („×3“), schnell ausblenden; insgesamt UI dezenter.
- Generell das ganze Spiel in allen Bereichen nochmal überarbeiten und verbessern.
- (16:50) Als Referenz echte Screenshots von Terraria und anderen Survival-Games (Starbound, Don't Starve, 7 Days to Die, Minecraft, Core Keeper usw.) aus dem Web holen, in art-src/v20/refs/ speichern und Look, HUD-Größe, Bosse und Biome daran ausrichten.
- (16:52) Skyblock-Modus fest drin. Überall gute, fertige Texturen in Terraria-Qualität – KEINE Platzhalter-Grafiken, die schlecht aussehen.
