#!/usr/bin/env python3
"""ElevenLabs-Musik (art-src/v20/music/*.mp3) -> www/music/el/*.ogg (Opus 80k, -18 LUFS, Ein-/Ausblendung)"""
import subprocess,json,os,sys
SRC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'music'); DST='/workspace/lifetime/www/music/el'; os.makedirs(DST,exist_ok=True)
for f in sorted(os.listdir(SRC)):
  if not f.endswith('.mp3'): continue
  src=os.path.join(SRC,f); out=os.path.join(DST,f[:-4]+'.ogg')
  if os.path.exists(out) and os.path.getmtime(out)>os.path.getmtime(src): continue
  dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]).decode())
  r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',src,'-af','loudnorm=I=-18:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
  m=json.loads(r[r.rindex('{'):r.rindex('}')+1])
  ln=f"loudnorm=I=-18:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
  subprocess.run(['ffmpeg','-y','-hide_banner','-loglevel','error','-i',src,'-af',f"{ln},afade=t=in:d=0.3,afade=t=out:st={dur-3:.2f}:d=3,aresample=48000",'-c:a','libopus','-b:a','80k','-vbr','on',out],check=True)
  print(f,'->',os.path.getsize(out)//1024,'KB')
