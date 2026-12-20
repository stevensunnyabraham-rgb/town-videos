#!/bin/bash
# usage: mix.sh OUT.mp4   (run inside the story work dir after render + tts + audio)
set -e
(for f in $(ls scenes/s*.mp4 | sort -V); do echo "file '$f'"; done) > list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -c copy video_only.mp4
ffmpeg -y -loglevel error -i voice.wav -i sfx_music.wav -filter_complex "[0]aresample=48000,volume=1.6,asplit[v][vk];[1][vk]sidechaincompress=threshold=0.05:ratio=4:attack=20:release=300[m];[v][m]amix=inputs=2:normalize=0,alimiter=limit=0.95,atrim=0:600" -ar 48000 mix.wav
ffmpeg -y -loglevel error -i video_only.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$1"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$1"
