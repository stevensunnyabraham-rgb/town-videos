#!/bin/bash
set -e
{ cat ../../engine/common_ep.js; cat plan.js;
  for e in lava doors sheep signs brain; do f=../$e/shots_ep.js; [ -f $f ] || f=../../examples/$e/shots_ep.js
    L=$(grep -n '^// ---------- shots ----------' $f | cut -d: -f1)
    echo "const EP_$e = (() => {"; tail -n +$L $f; echo "return { SHOTS, PLAN, HL, SPK }; })();"; done
  cat long_ep.js; } > shots.js
cat lib.js head2.js shots.js tail.js > scene.js
