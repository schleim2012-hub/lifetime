#!/usr/bin/env python3
"""Suno-Tracks -> www/music/suno/*.ogg (Opus 80 kbps, Loudness -18 LUFS wie die alte Musik, kurze Ein-/Ausblendung)"""
import subprocess, json, os, re
SRC='/workspace/lifetime/music-suno'; DST='/workspace/lifetime/www/music/suno'
PICK={'kampf':['Lifetime - Kampf.mp3'],'blutmond':['Lifetime - Blutmond.mp3'],'boss':['Lifetime - Boss.mp3'],
 'wald':['Lifetime - Wald (1).mp3','Lifetime - Wald.mp3'],'dschungel':['Lifetime - Dschungel.mp3'],'wueste':['Lifetime - Wueste (1).mp3'],
 'schnee':['Lifetime - Schnee.mp3'],'hoehle':['Lifetime - Hoehle (1).mp3'],'wolkeninseln':['Lifetime - Wolkeninseln (1).mp3'],'glutschicht':['Lifetime - Glutschicht.mp3']}
os.makedirs(DST,exist_ok=True)
for key,files in PICK.items():
  for i,f in enumerate(files):
    src=os.path.join(SRC,f); out=os.path.join(DST,f'{key}{"" if i==0 else "_2"}.ogg')
    dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]).decode())
    r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',src,'-af','loudnorm=I=-18:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
    m=json.loads(r[r.rindex('{'):r.rindex('}')+1])
    ln=f"loudnorm=I=-18:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
    af=f"{ln},afade=t=in:d=0.08,afade=t=out:st={dur-2.5:.2f}:d=2.5,aresample=48000"
    subprocess.run(['ffmpeg','-y','-hide_banner','-loglevel','error','-i',src,'-af',af,'-c:a','libopus','-b:a','80k','-vbr','on','-application','audio',out],check=True)
    print(key, f, '->', os.path.basename(out), os.path.getsize(out)//1024, 'KB', 'in', m['input_i'])
