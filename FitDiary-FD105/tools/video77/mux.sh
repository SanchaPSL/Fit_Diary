#!/bin/bash
# mux.sh тема выход части... : склейка частей и музыки
t=$1;o=$2;shift 2;rm -f l_$t.txt;for a in "$@";do echo "file ${t}_$a.mp4">>l_$t.txt;done
ffmpeg -v error -y -f concat -i l_$t.txt -i $t.wav -c:v libx264 -crf ${CRF:-22} -preset slow -profile:v high -pix_fmt yuv420p -af loudnorm=I=-15:TP=-1.5 -ar 44100 -c:a aac -b:a 160k -shortest -movflags +faststart $o
