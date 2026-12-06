// ===== Lifetime – Musikliste =====
// Neue Songs (z. B. von Suno): Datei (MP3 oder OGG) in den Ordner www/music/ legen (gern in den Unterordner music/suno/)
// und hier den Dateinamen eintragen. Mehrere Dateien pro Stimmung = sie wechseln sich ab.
// Pfade relativ zu www/music/. Fehlt eine Datei, spielt automatisch die eingebaute Musik weiter.
// Neue Suno-Rohdateien aufbereiten (Lautheit -18 LUFS, Opus 80 kbps): python3 art-src/v12/suno_encode.py
//
// Stimmungen:  titel / tag / nacht            = Titelbild, Tag (Biome ohne eigenen Track), Nacht
//              wald / wueste / schnee / ruinen = Biom-Musik tagsüber (nach Spielerposition, weiche Überblendung)
//              hoehle / glut / wolken          = Untergrund, Glutschicht (ganz unten), Wolkeninseln (Tag und Nacht)
//              kampf / boss / blut             = Kampf, Bosskampf, Blutmond
const MUSIK_LISTE={
  titel:  ['nacht.mp3'],                       // Suno-Titeltrack folgt
  tag:    ['tag.mp3'],                         // Suno-Tagtrack folgt
  nacht:  ['el/nacht.ogg','nacht.mp3'],          // 2.0: ElevenLabs-Nachttrack + alter Track
  wald:   ['suno/wald.ogg','suno/wald_2.ogg','suno/dschungel.ogg'],   // Wald + Kiefernwald (kein eigenes Dschungel-Biom -> läuft im Wald mit)
  wueste: ['suno/wueste.ogg','suno/wueste_2.ogg'],                 // Wüste + Ödland
  schnee: ['suno/schnee.ogg','suno/schnee_2.ogg'],
  ruinen: ['ruinen.mp3'],                      // Stadt / verbrannte Zone (noch alte Musik)
  hoehle: ['suno/hoehle.ogg','suno/hoehle_2.ogg'],
  glut:   ['suno/glutschicht.ogg','suno/glutschicht_2.ogg'],
  wolken: ['suno/wolkeninseln.ogg','suno/wolkeninseln_2.ogg'],
  kampf:  ['suno/kampf.ogg'],
  boss:   ['suno/boss.ogg','suno/boss_2.ogg'],
  blut:   ['suno/blutmond.ogg','suno/blutmond_2.ogg'],
  // Radio-Sender (Radio/Musikbox im Spiel): Name + Datei
  radio: [
    {n:'Lagerfeuer-Folk', f:'radio1.mp3'},
    {n:'Rost-Rock',       f:'radio2.mp3'},
    {n:'Neon-Welle',      f:'radio3.mp3'},
    {n:'Nachtjazz',       f:'radio4.mp3'},
  ],
};
