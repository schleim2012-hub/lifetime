# Lifetime ↔ Terraria – Vollabgleich (Stand 1.0)

Stand: 03.12.2026 · Code-Stand **v1.0 (versionCode 11)** · Quellen: terraria.wiki.gg (Seiten *Walkthrough, Town NPCs, Housing, Trees, Critters, Rope, Herbs, Potions, Grappling hooks, Magic Mirror, Well Fed, Campfire, Music Box, Bug Net, Blocks*), Steam-Screenshots (12 Stück) und Frames aus dem Journey's-End-Trailer (`research10/`, nicht im Repo).
Legende: ✅ **hat** (schon vor 1.0) · 🆕 **in 1.0 gebaut** · 🟡 teilweise · ❌ **fehlt**
Regeln eingehalten: eigene Namen, eigene Pixel-Art, keine Terraria-Grafiken/-Texte; Spieltexte Deutsch.

## A) Seiten-für-Seite-Abgleich der Kernmechaniken

### A1 Bewegung & Erkunden
| Mechanik | Terraria (Wiki) | Lifetime 1.0 | Status |
|---|---|---|---|
| Laufen/Springen/Plattformen | Beschleunigung, ~5 Kacheln Sprung, Plattformen durchspringen | vorhanden | ✅ |
| Leitern/Klettern | (Seile, Ketten, Ranken) | Leiter + **Seil** | ✅/🆕 |
| Seil (Rope) | 1×1, kletterbar, auf Seil setzen verlängert nach unten, schnelles Klettern | **Seil** (Tile 134): auf Seil gesetzt wird es unten verlängert, schneller Kletterspeed, 5 Seile aus 3 Fasern; bei Uschi/Gerda kaufbar | 🆕 |
| Seilrolle (Rope Coil) | Wurf, rollt 10 Seile nach unten ab | **Seilrolle**: 10 Seile abrollen, ab Zielpunkt nach unten | 🆕 |
| Enterhaken | Haken schießt zum Block, zieht heran, Springen löst | **Enterhaken** (Amboss: 4 Eisen + 10 Seile, oder bei Kalle): Kette, Ziehen, Hängen, Springen löst | 🆕 |
| Zauberspiegel (Rückkehr) | teleportiert zum Spawn/Bett | **Heimkompass**: 1,2 s surren → zurück zum Bett | 🆕 |
| Flügel/Doppelsprung | viele Accessoires | Raketenstiefel, Flügel | ✅ |
| Karte/Minimap | Minimap + Vollkarte, Nebel | vorhanden | ✅ |
| Reittiere | viele | – | ❌ |

### A2 Abbauen, Bauen, Welt
| Mechanik | Terraria | Lifetime 1.0 | Status |
|---|---|---|---|
| Werkzeug-Schwung | Arm + Werkzeug schwingen im Bogen beim Abbauen/Hacken | **neue Schwung-Animation**: Arm + Werkzeug kreisen um die Schulter, im Takt der Abbau-Schläge (auch Hacke, Kescher, Schere) | 🆕 |
| Risse an Blöcken | Risse heilen nach einigen Sekunden | **Risse heilen nach 6 s**; liegengelassene Abbau-Markierungen (Kachel, Wand, Deko-Balken) verschwinden nach 0,45 s | 🆕 |
| Schwebende Reste | nichts bleibt in der Luft | Deko ohne Boden fällt herunter (mit Drop), lose Blattreste entfernt, schwebende Pfähle über Lagern entfernt | 🆕 |
| Bäume | Gruppen ähnlicher Höhe, je Biom eigene Art, 3 Kronen-Varianten, Äste, Wurzeln | **Bäume komplett neu**: Höhen in Hainen (4–13 Kacheln), Laub-, Apfel-, Kirsch-, Herbst-, Nadel-, Schnee- und Totholzbäume, je 3 Kronen-Varianten × Größen, Äste mit Blattbüscheln, Wurzeln; dichtere Wälder | 🆕 |
| Eicheln/Setzlinge | Eichel pflanzen → Baum wächst | **Baumsamen** beim Fällen (75 %) → **Setzling** wächst in 3–7 Min. zum Baum der Biom-Art | 🆕 |
| Bäume schütteln | Anhauen lässt manchmal Items fallen | beim Hacken 4 % je Schlag: Apfel/Samen/Faser | 🆕 |
| Hämmern (Schrägen) | Halbblöcke, Schrägen | – | ❌ |
| Wände, Türen, Möbel, Kabel | sehr viele | Wände, Türen, Möbel-Sets, Strom/Verkabelung (0.9) | ✅ |
| Flüssigkeiten | Wasser, Lava, Honig, Schimmer | Wasser + Glut/Magma-Schicht (0.9) | 🟡 |
| Sand/Statik | Sand fällt | Sand/Kies fällt, Statik-Einsturz | ✅ |

### A3 Wohnen & NPCs
| Mechanik | Terraria | Lifetime 1.0 | Status |
|---|---|---|---|
| Wohnungs-Check | 60–750 Felder, Wände, Tür/Plattform, Licht, Tisch, Stuhl | **Wohnungs-Check** (2 Bretter): Flutfüllung prüft alles und nennt, was fehlt; bei Erfolg zieht der nächste NPC dort ein | 🆕 |
| NPC-Looks | einheitlicher Stil | **alle 9 alten NPCs neu** im Stil von Petes Figuren (Idle, 4 Lauf-, 4 Angriffs-, Treffer-, Tod-Frames) | 🆕 |
| Händler | Shops je NPC | Handel mit Kronkorken; 1.0 erweitert: Willi (Saatgut, Hacke, Kanne, Kescher, Schere), Uschi (Radio, Seil, Brot, Wohnungs-Check), Funker (Radio), Doris (Kräutersamen), Brems (Heiltrank), Kalle (Enterhaken, Heimkompass) | ✅/🆕 |
| Zufriedenheit/Preise je Nachbar | Happiness-System | – | ❌ |
| NPCs ziehen bei Meilensteinen ein | ja | NPCs sind in der Welt verteilt, anwerbbar | 🟡 |

### A4 Natur, Tiere, Landwirtschaft
| Mechanik | Terraria (+ Minecraft-Hof für Petes Notiz 10) | Lifetime 1.0 | Status |
|---|---|---|---|
| Kleintiere (Critters) | Hase, Eichhörnchen, Vogel, Frosch, Schmetterling; tagsüber, harmlos | **neu: Eichhörnchen, Spatz (fliegt auf), Laubfrosch (hüpft, nahe Wasser), Schmetterling (flattert)**; Hase neu gezeichnet; eigener Spawner (tags, Oberfläche) | 🆕 |
| Kescher (Bug Net) | fängt Kleintiere als Item, freilassen | **Kescher**: fängt alle Kleintiere als Item; „Benutzen“ = freilassen | 🆕 |
| Tier-Animationen | Laufzyklen | **Laufzyklen für alle Tiere** (Hase 6, Huhn/Kuh/Schaf/Schwein/Hirsch/Eichhorn 4, Vogel Flügelschlag, Frosch Sprung) + Grasen/Picken im Stand | 🆕 |
| Hoftiere & Zucht | (Minecraft) füttern → verliebt → Junges, Junge wachsen | **Kuh, Schaf, Schwein, Huhn**: mit Weizen/Weizen/Karotte/Samen locken & füttern → Herzen → Jungtier (klein, folgt der Mutter, wächst in 20 Min., Füttern beschleunigt), 5 Min. Pause | 🆕 |
| Tierprodukte | Eier, Milch, Wolle | Huhn legt Eier (4–7 Min.), Kuh melken (leere Flasche), Schaf scheren (Schere, Wolle wächst nach 5 Min.) | 🆕 |
| Zaun & Tor | Tiere bleiben im Gehege | **Holzzaun** (Tiere steigen nicht drüber, du schon) + **Zauntor** (antippen) | 🆕 |
| Ackerbau | (Minecraft) hacken, säen, gießen, ernten | **Gartenhacke** → Ackerboden, **Weizen, Karotten, Kartoffeln** in 4 Stufen, **Gießkanne** = doppelt so schnell, Ernte per Antippen, Samen zurück | 🆕 |
| Kräuter | Blühkraut-Arten je Biom, blühen, Samen | **Sonnenkraut** (Wald, wächst nur tagsüber), **Frostminze** (Schnee, leuchtet), **Wüstendorn** (Wüste/Ödland); wild verteilt, pflanzbar | 🆕 |
| Angeln | Angel, Gewässer, Kisten | seit 0.9 | ✅ |

### A5 Essen, Tränke, Buffs
| Mechanik | Terraria | Lifetime 1.0 | Status |
|---|---|---|---|
| Satt (Well Fed) | Mahlzeit → +Tempo, +Abbau, Werte | **Satt**: Mahlzeiten (≥25 Hunger, Brot, Kuchen …) 3–8 Min.: +15 % Tempo, +15 % Abbau, langsame Heilung | 🆕 |
| Hunger/Durst | – (Lifetime-Survival) | sinkt jetzt **2,4× langsamer** (100 → ca. 40 Min.) | 🆕 |
| Tränke | Heiltrank + Trankübelkeit, Buff-Tränke | **Heiltrank** (+70, 45 s Übelkeit), **Wendigkeit** (+25 % Tempo), **Leuchttrank**, **Bergbautrank** (+25 % Abbau), **Eisenhaut** (+8 Verteidigung) an der Chemiestation | 🆕 |
| Lagerfeuer-Buff | Gemütliches Feuer: Regeneration | **Gemütlich** in 8 Kacheln Nähe eines Lagerfeuers: Leben regeneriert | 🆕 |
| Buff-Leiste | Icons unter der Hotbar | seit 0.8, 1.0 zeigt neue Buffs mit Restzeit | ✅ |
| Menü-Beschriftung | – | nur echte Lebensmittel zeigen „Essen/Trinken“, alles andere „Benutzen“ | 🆕 |

### A6 Musik & Präsentation
| Mechanik | Terraria | Lifetime 1.0 | Status |
|---|---|---|---|
| Musik je Biom/Zeit | ja, Lautstärke regelbar | vorhanden; **Grundpegel halbiert** | ✅/🆕 |
| Spieluhr/Radio | Music Box spielt gespeicherten Titel dauerhaft | **Radio** (Werkbank oder kaufen): 4 eigene Sender (Lagerfeuer-Folk, Rost-Rock, Neon-Welle, Nachtjazz), läuft dauerhaft im Hintergrund in ~30 Kacheln Umkreis, ersetzt solange die Spielmusik | 🆕 |
| Intro | – | Intro-Video läuft jetzt **bei jeder neuen Welt** (neue, kompatiblere H.264-Baseline-Datei) | 🆕 |

### A7 Kampf, Fortschritt, Events (Stand unverändert gegenüber 0.9)
| Mechanik | Terraria | Lifetime | Status |
|---|---|---|---|
| Nahkampf/Fernkampf/Wurf/Magie/Beschwörer | 5 Klassen | alle 5 (Magie 0.8, Beschwörer 0.9) | ✅ |
| Bosse mit Beschwörung, Boss-Leiste, Musik | ja | ja, mehrere | ✅ |
| Blutmond | zufällig | alle 7 Tage (Petes Entscheidung) | ✅ |
| Invasionen | Goblin-Armee u. a. | Überfall (0.9) | 🟡 |
| Hardmode-Phase | nach Unterwelt-Boss | – | ❌ |
| Präfixe/Umschmieden | ja | Präfixe (0.9) | ✅ |
| Mana-Kristalle | ja | Funkenenergie | 🟡 |
| Wurm-Gegner | ja | – | ❌ |
| Dschungel/Unterwelt-Biom | ja | Glutschicht als Unterwelt-Ersatz | 🟡 |

## B) Screenshot-Vergleich (`shots/v10/vergleich_terraria_lifetime.png`)
- **Bäume:** Terraria hat hohe dünne Stämme und eine große, runde Krone aus Blatt-Klumpen mit dunklem Umriss; Lifetime hatte runde Kugeln aus Blatt-Kacheln, teils schwebend → jetzt Kronen-Sprites mit Klumpen, Licht oben links, Umriss, Ästen, Höhen in Gruppen.
- **Tiere:** Terraria-Critters haben 2–6 Lauf-Frames und wirken lebendig → alle Tiere haben jetzt Laufzyklen und Grasen.
- **Wohnung + Seil:** Terraria-Basen haben Seile als schnelle Vertikalwege → Seil + Seilrolle.
- **Hof:** (Petes Wunsch, Minecraft) Zaun-Gehege mit Kühen/Schafen/Schweinen/Hühnern, Acker daneben.

## C) Was noch fehlt (Kandidaten für 1.1)
1. Hämmern: Halbblöcke & Schrägen.
2. NPC-Zufriedenheit (Nachbarn/Biom beeinflussen Preise).
3. Hardmode-Weltphase mit neuen Erzen.
4. Wurm-Gegner (Segmente) und Dschungel-Biom.
5. Reittiere.
6. Tierkäfige/Terrarien als Deko für gefangene Kleintiere, Köder-Bonus beim Angeln.
7. Meilenstein-Einzug von NPCs (aktuell Wohnungs-Check + vorhandene NPCs).
