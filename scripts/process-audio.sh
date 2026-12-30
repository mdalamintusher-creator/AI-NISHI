#!/bin/sh
set -eu
command -v ffmpeg >/dev/null || { echo 'Web Audio fallback enabled';exit 0; }
mkdir -p public/assets
for file in assets/audio/*.wav;do
 [ -f "$file" ] || continue
 id=$(basename "$file" .wav)
 filter='silenceremove=start_periods=1:start_threshold=-55dB,loudnorm=I=-19:TP=-2:LRA=10,aresample=44100'
 case "$id" in
 rain|ambience) filter="$filter,asplit[a][b];[a]atrim=start=1,asetpts=PTS-STARTPTS[x];[b]atrim=end=1,asetpts=PTS-STARTPTS[y];[x][y]acrossfade=d=1";;
 esac
 ffmpeg -y -loglevel error -i "$file" -filter_complex "$filter" -c:a libvorbis -q:a 5 "public/assets/$id.ogg"
 ffmpeg -y -loglevel error -i "public/assets/$id.ogg" -codec:a libmp3lame -q:a 3 "public/assets/$id.mp3"
done
