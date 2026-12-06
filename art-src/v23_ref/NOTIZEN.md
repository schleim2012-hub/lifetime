# Lifetime 2.3 – Recherche (Qualitätsrunde)

## Terraria-Referenz (nur Beobachtung, kein Code/Sprites übernommen)
- Licht: pro Block ein Lichtwert, Ausbreitung per Flood-Fill, Abschwächung je Medium (Luft gering, feste Blöcke stark, ca. 7 Blöcke durch Erde). Gerendert wird die Blockauflösung mit linearer Interpolation → weiche Übergänge, keine Klumpen. Tiefe wird über Lichtabfall vermittelt, nicht über Nebel. (teemo.dev Systems Teardown; gamedev.net „2D Tile Based Lighting“; jvm-gaming „Starbound lighting techniques“)
- Himmelslicht: fällt von oben in jede Spalte, bis es auf feste Blöcke trifft, dann normale Ausbreitung (auch seitlich in Höhleneingänge).
- Parallax: 3–4 ruhige Hintergrundebenen, an die Kamera-X mit festen Faktoren gebunden, vertikal fest an der Oberflächenhöhe verankert; unter der Erde Höhlenwand-Hintergrund statt Landschaft.
- Figur: ca. 2×3 Blöcke (≈20×42 px), Körper aus Teilen (Kopf, Torso, Arme, Beine) – Beine laufen in ~14 Frames, Arm schwingt Werkzeug in 4 Posen. Klar lesbare Silhouette, 1 px dunkle Kontur, 3–4 Farbstufen pro Material.
- Items/Icons: Gegenstand frei auf transparentem Grund, max. ~32 px, kräftige Kontur, Licht von oben links.
- HUD (Switch): Hotbar 10 Felder oben links, Herzen oben rechts, kleine Schrift, halbtransparente blaue Slots.

## Open-Source-Klone (Technik studiert)
- TerraLegion (Java/LibGDX), MIT, © 2016 Jon R – https://github.com/jmrapp1/TerraLegion – rekursiver Flood-Fill mit „light blocking amount“ je Block, Licht nach unten aus dem Himmel (applyLightDown). Quelltext zur Ansicht: terralegion_src/LightUtils.java (+ LICENSE).
- merraria (TypeScript/Canvas2D), MIT – https://github.com/calimero-network/merraria – 2D Flood-Fill-Licht, pro Kachel Multiply.
- Sandbox-2D (C++), MIT – https://github.com/Acerx-AMJ/Terraria-Clone
- Umsetzung in Lifetime 2.3: eigene JS-Implementierung (Queue-Flood-Fill mit Medium-Abzug + Himmelslicht von oben), Technik nach TerraLegion/merraria, kein Code kopiert.

## Freie Assets (Lizenz)
- Clint Bellanger, „Platformer Animations“, CC-BY 3.0 – https://opengameart.org/content/platformer-animations – Posen-Vorlage (Laufen 8 Frames, Schwingen, Springen/Fallen, Treffer/Tod). Dateien: platformer_sprites_base.png / _pixelized.png. Nur als Posen-Referenz für die Teile-Animation genutzt (Credits im Spiel unter Hilfe/Credits).
- LuizMelo „Warrior Character“ (CC0, itch.io) – Referenz für Frame-Anzahlen (Idle 10, Walk 8, Jump 3, Fall 3, Hit 3, Death 6).
- OpenGameArt „CC0 Walk Cycles“ Sammlung – https://opengameart.org/content/cc0-walk-cycles
- Videos (YouTube) auf der Box geblockt → übersprungen.
