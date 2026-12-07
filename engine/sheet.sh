F=$1; out=$2; arr=(${F//,/ }); n=${#arr[@]}
python3 render.py stills $F 2>&1 | grep -i -E "pageerror|exception|Error" | head -5
ins=""; fl=""; st=""; for j in $(seq 0 $((n-1))); do ins="$ins -i stills/f$(printf %04d ${arr[$j]}).jpg"; fl="$fl[$j]scale=240:426[v$j];"; st="$st[v$j]"; done
lay=$(python3 -c "print('|'.join(f'{(i%8)*240}_{(i//8)*426}' for i in range($n)))")
ffmpeg -y -loglevel error $ins -filter_complex "$fl${st}xstack=inputs=$n:layout=$lay:fill=black" $out
