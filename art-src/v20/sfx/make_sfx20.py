# Baut www/js/sfxdata20.js aus art-src/v20/sfx/out/*.mp3
import base64,os,glob
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out')
root=os.path.abspath(os.path.join(d,'../../../..'))
s='// Lifetime 2.0 – ElevenLabs-Soundeffekte (eingebettet, erzeugt von art-src/v20/sfx/make_sfx20.py)\nconst SFX_DATA20={\n'
for f in sorted(glob.glob(d+'/*.mp3')):
  k=os.path.basename(f)[:-4]; s+=k+":'data:audio/mpeg;base64,"+base64.b64encode(open(f,'rb').read()).decode()+"',\n"
s+='};\nif(typeof SFX_DATA!=="undefined"){ for(const k in SFX_DATA20) SFX_DATA["x20_"+k]=SFX_DATA20[k]; }\n'
open(os.path.join(root,'www/js/sfxdata20.js'),'w').write(s); print(len(s))
