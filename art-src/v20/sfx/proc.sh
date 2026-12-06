#!/bin/bash
# usage: proc.sh name  -> out/name.mp3 (getrimmt, normalisiert, mono 32k)
f=$1
ffmpeg -v error -y -i $f.mp3 -af "silenceremove=start_periods=1:start_threshold=-55dB,areverse,silenceremove=start_periods=1:start_threshold=-58dB,areverse,loudnorm=I=-15:TP=-1.0" -ac 1 -ar 32000 /tmp/$f.wav
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 /tmp/$f.wav)
if [ "$d" = "N/A" ] || [ -z "$d" ]; then ffmpeg -v error -y -i $f.mp3 -af "loudnorm=I=-15:TP=-1.0" -ac 1 -ar 32000 /tmp/$f.wav; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 /tmp/$f.wav); fi
st=$(python3 -c "print(max(0,float('$d')-0.06))")
ffmpeg -v error -y -i /tmp/$f.wav -af "afade=t=in:d=0.004,afade=t=out:st=$st:d=0.06" -b:a 56k out/$f.mp3
echo "$f $(ffprobe -v error -show_entries format=duration -of csv=p=0 out/$f.mp3)"
