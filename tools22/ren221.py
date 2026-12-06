import sys
R={
'v22a.js':[
("n:'Feenstaub',ic:'powder',col:'#ffb8f0',st:99,d:'Von Feen. Glitzert, auch wenn keiner hinsieht.'","n:'Zahnpulver',ic:'powder',col:'#e8f0ff',st:99,d:'Von Zahn-Zenzi. Riecht nach Pfefferminz und Wartezimmer.'"),
("n:'Einhornhorn',ic:'ore',col:'#f4e8d0',st:99,d:'Von Einhörnern. Erstaunlich spitz.'","n:'Leitkegel',ic:'ore',col:'#ff7a20',st:99,d:'Vom Pylonen-Pony. Klebeband inklusive.'"),
("n:'Einhornlanze'","n:'Pylonenlanze'"),
("d:'Weite Reichweite. Glitzert beim Zustechen.'","d:'Weite Reichweite. Vorsicht, Baustelle!'"),
("n:'Feenflügel'","n:'Libellenflügel'"),
("einhorn:{n:'Einhorn',","einhorn:{n:'Pylonen-Pony',"),
("fee:{n:'Fee',","fee:{n:'Zahn-Zenzi',"),
("'Regenbogen, Feen und Einhörner – nichts hier ist so harmlos, wie es aussieht.'","'Pylonen-Ponys und Zahn-Zenzi – nichts hier ist so harmlos, wie es glitzert.'"),
],
'v22b.js':[
("d:'Von mechanischen Bossen. Das edelste Metall.'","d:'Von den Schrott-Bossen. Das edelste Altmetall.'"),
("d:'Vom Zerstörer.'","d:'Von der Geisterbahn.'"),("d:'Von den Zwillingen.'","d:'Von den Glotzzwillingen.'"),("d:'Vom Stahlschädel.'","d:'Von Schrott-Schorsch.'"),
("n:'Mechanischer Wurm'","n:'Entwertete Fahrkarte'"),("n:'Mechanisches Auge'","n:'Alte Fernbedienung'"),("n:'Mechanischer Schädel'","n:'Rostiger Ölkanister'"),
("ruft den Zerstörer.'","ruft die Geisterbahn.'"),("ruft die Zwillinge.'","ruft die Glotzzwillinge.'"),("ruft den Stahlschädel.'","ruft Schrott-Schorsch.'"),
("n:'Zwillingsblick'","n:'Glotzblick'"),
("n:'Der Zerstörer'","n:'Die Geisterbahn'"),("n:'Zerstörer-Glied'","n:'Waggon'"),("n:'Sonde'","n:'Drohne'"),
("n:'Retinazer'","n:'Glotze Rot'"),("n:'Spazmatism'","n:'Glotze Grün'"),("n:'Der Stahlschädel'","n:'Schrott-Schorsch'"),
("'Boss · Mechanischer Wurm'","'Boss · Schrott-Boss'"),("'Boss · Mechanisches Auge'","'Boss · Schrott-Boss'"),("'Boss · Mechanischer Schädel'","'Boss · Schrott-Boss'"),
("title:'DER ZERSTÖRER',sub:'Ein Wurm aus Stahl, so lang wie die Nacht'","title:'DIE GEISTERBAHN',sub:'Nächster Halt: Endstation'"),
("title:'DIE ZWILLINGE',sub:'Retinazer & Spazmatism – sie sehen alles'","title:'DIE GLOTZZWILLINGE',sub:'Glotze Rot & Glotze Grün – Sendeschluss gibt es nicht'"),
("title:'DER STAHLSCHÄDEL',sub:'Vier Arme, kein Gewissen'","title:'SCHROTT-SCHORSCH',sub:'Vier Arme vom Schrottplatz, kein Gewissen'"),
("title:'DER GOLEM',sub:'Der Tempel erwacht – und er ist wütend'","title:'BETON-BODO',sub:'Der Polier des Tempels – und er hat schlechte Laune'"),
("'Der Boden bebt … Der Zerstörer gräbt sich heran!'","'Der Boden bebt … Die Geisterbahn rattert heran!'"),
("'Zwei Augen öffnen sich am Himmel …'","'Zwei alte Fernseher flimmern am Himmel …'"),
("'Metall kreischt. Der Stahlschädel erhebt sich!'","'Metall kreischt. Schrott-Schorsch erhebt sich!'"),
("'Der Stahlschädel dreht durch!'","'Schrott-Schorsch dreht durch!'"),
("' des Stahlschädels ist zerstört!'","' von Schrott-Schorsch ist zerstört!'"),
("'Alle mechanischen Bosse besiegt!'","'Alle Schrott-Bosse besiegt!'"),
(">Die Zwillinge</span>",">Die Glotzzwillinge</span>"),
("n:'Sonnenbatterie'","n:'Baustellenleuchte'"),("weckt den Golem.'","weckt Beton-Bodo.'"),
("n:'Sonnenstein'","n:'Warnblinker'"),("Warm wie Mittagssonne.'","Blinkt beruhigend orange.'"),
("n:'Der Golem'","n:'Beton-Bodo'"),("n:'Golemkopf'","n:'Bodos Kopf'"),
("'Die Batterie bleibt kalt. Erst im Hardmode.'","'Die Leuchte bleibt dunkel. Erst im Hardmode.'"),
("'Die Sonnenbatterie wirkt nur im Dschungeltempel.'","'Die Baustellenleuchte wirkt nur im Dschungeltempel.'"),
("'Steine knirschen. Der Golem erwacht!'","'Beton knirscht. Beton-Bodo erwacht!'"),
("'Der Golem erstarrt wieder zu Stein …'","'Beton-Bodo macht Feierabend …'"),
("'Der Golemkopf fliegt frei und feuert aus allen Rohren.'","'Bodos Kopf fliegt frei und feuert aus allen Rohren.'"),
],
'v22c.js':[
("<b>Einhörner</b> und <b>Feen</b>","<b>Pylonen-Ponys</b> und <b>Zahn-Zenzi</b>"),
("die drei <b>mechanischen Bosse</b>: <b>Der Zerstörer</b> (Mechanischer Wurm), <b>Die Zwillinge</b> (Mechanisches Auge) und <b>Der Stahlschädel</b> (Mechanischer Schädel)","die drei <b>Schrott-Bosse</b>: <b>Die Geisterbahn</b> (Entwertete Fahrkarte), <b>Die Glotzzwillinge</b> (Alte Fernbedienung) und <b>Schrott-Schorsch</b> (Rostiger Ölkanister)"),
]}
for f,L in R.items():
    s=open(f).read()
    for a,b in L:
        n=s.count(a)
        if n<1: print('MISSING',f,a[:60]); continue
        s=s.replace(a,b)
    open(f,'w').write(s)
print('ok')
