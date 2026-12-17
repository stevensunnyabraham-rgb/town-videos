# In This Town: automatic Shorts pipeline

The task runs ONCE a day (8:41 AM Toronto time, after the YouTube limit resets at midnight Pacific). Every run makes and posts exactly ONE new 60-second vertical "In This Town" comedy Short, uploads it to Steven's YouTube channel and his Instagram (as a Reel), and sends him a notification. Work in `/home/claude/town-videos` (clone it if missing).

## The format
- An impossible rule, said like it's normal: "In this town, every ___."
- A fast, deadpan narrator, a new shot every 1.5–2.5 seconds, and dialogue from characters.
- Five beats over 60s: (0–10) the rule, shown happening; (10–20) the town adapts in funny ways; (20–35) two or three escalating examples with different people; (35–48) authorities or scientists react, then set up the final scene; (48–60) the punchline, a big visual payoff, a last line, and a cut to black at about 58.6s.
- Blocky 3D characters with bold black outlines and cel shading (engine/lib.js). Big captions, 2–3 words at a time, with key words in yellow and a speaker label over dialogue.
- Every story must be NEW. Read `stories.md` first and don't reuse a rule, punchline or main location from the last 10 entries. Change the settings (beach, school, office, hospital, farm, airport, space, wedding, zoo, supermarket, court...) and the cast. The series is for a general audience and is NOT made for kids, so keep a queued script's original jokes and catchphrases. Still: no real people, no brands, no copyrighted characters, and nothing explicit, hateful or graphic.

## Series: "Nobody Knows Why" (Steven's channel)
- **Use the queue first.** If `queue/` has any `NN-*.md` file, build the LOWEST-numbered one: follow its timing, lines, featured character, reveal and final twist closely. When it's published, `git mv` it to `queue/done/` and commit. Only invent a new story when the queue is empty (in the same series format below).
- **Recurring cast** (defined in engine/head2.js): `makeChar(REPORTER)` (black suit, purple tie, sunglasses, speaker id `r`) holds a yellow mic via `micProp(c.armR)` with `armR.rotation.x = -1.3`; voice `am_onyx` at 0.95 (dry baritone). `makeChar(WITNESS)` (green tunic, brown boots, speaker id `w`) uses voice `am_fenrir` at 1.0 (Steven wants the witness FIRM and punchy; write shouts with exclamation marks, e.g. "Huzz huzz!") and shouts the episode's catchphrase in the cold open. The narrator is speaker `n`, voice `am_michael` at 1.05 (serious documentary tone).
- **Talking mouths:** give every character who speaks a speaker id that matches its lines.json speaker, e.g. `makeChar({ ...GRANDMA, spk: 'g' })`. tail.js then opens and closes its mouth automatically while its line plays. Don't let two characters share a speaker id in one shot.
- **Beats:** cold open with the rule, then "And nobody knows why." plus the witness's shout and a bass hit; the reporter's "This was supposed to be a normal day." (with a pop); the witness's "Bro, this is getting out of hand." (with a record scratch); the reporter to camera, "Authorities are still searching for an explanation." (slow zoom, low drums); the reveal line in close-up, with the music stopped for a 1-second hold; the final twist, where the reporter silently lowers his mic, then a bass hit and a hard cut to the end card.
- **End card:** make the last PLAN entry `endCardShot` (add `endCardShot,` to SHOTS) at about 58.4s. Set `BLACK_AT` to the same time.
- **Non-human featured characters** (fridge, toilet, sun, pizza, sign...) are built from outlined boxes, with a face texture made by `faceTex(color, expr)` on a front-facing box (see `makeChar` in lib.js for the material-array trick).
- **Don't use real brand or product names in dialogue or on signs.** Replace them with generic words: "Minecraft world" becomes "block world", "Monopoly box" becomes "board game box". Keep the prompt's catchphrases. The style is generic blocky, never a copy of any game's art.
- **Captions:** `SPK` labels are `REPORTER`, `WITNESS` and the featured character's role (for example `GRANDMA` or `FRIDGE`). The narrator gets no label.
- **Titles:** `<Episode title> | Nobody Knows Why #Shorts`. Descriptions open with the rule line, followed by `#NobodyKnowsWhy #InThisTown #Shorts #Comedy #Animation`. Use the same hashtags (lowercase) in Instagram captions.

## Animation quality bar (Steven wants REALLY good animation)
- 25–32 shots, and EVERY shot moves: a camera push, pan or track, plus character motion (gestures, head turns, walking, reactions, props moving). Never a frozen frame, except the scripted 1-second reveal hold.
- Show reactions: cut to a face reacting (shock, flat stare, sweat) after each gag. Use `setExpr` changes on the beat.
- Add secondary motion: debris, papers, sparkles, steam, shake on impacts (the `look()` shake arg), and squash and stretch with `back()` easing.
- Vary shot sizes: wide establishing, medium, close-up (about 3 units from the face), over-the-shoulder, low angle for big things.
- Keep backgrounds alive: a town, room props, background characters.
- In the frame check, reject anything that looks empty, static, cut off or confusing.

## Steps
1. **Setup:** `bash engine/setup.sh` installs three.js, the Kokoro voice model and Python packages.
2. **Write the story:** pick the rule and write 9–12 voice lines with start times. Narrator: `am_michael` at speed 1.08. Kokoro voices to choose from: am_adam, am_eric, am_liam, am_puck, am_fenrir, am_onyx, af_bella, af_nicole, af_sky, af_heart, bf_emma (older women: bf_emma 0.92). Leave gaps so shots can land.
3. **Make a work folder:** `mkdir -p work/SLUG && find engine -maxdepth 1 -type f -exec cp {} work/SLUG/ \; && cd work/SLUG && ln -s ../../engine/node_modules node_modules`. Write `lines.json` (same shape as examples/nose/lines.json) and run `python3 tts.py`. It writes voice.wav and timing.json and prints the real end time of each line. Use those times to set the shot boundaries.
4. **Write shots.js** (start from examples/nose/shots.js). It defines props, a cast, `SHOTS` (each one builds its scene and returns `(lt, d) => {...camera/animation}`), `PLAN` (shot name, start seconds, optional world options such as `{night:true}`, `{noGround:true}` or `{sky:'#ffb38a'}`), `BLACK_AT`, `HL` (words to show in yellow) and `SPK` (speaker labels). Plan 25–32 shots for 60s. Then build the page: `cat lib.js head2.js shots.js tail.js > scene.js`.
5. **Check frames BEFORE the full render** (this step matters most): `python3 render.py stills 0` lists the shots. Pick a frame about 70% into each shot and run `./sheet.sh f1,f2,... sheet.jpg`, then LOOK at it with Read. Fix every shot where:
   - a character is out of frame or cut off, or the camera is inside an object (a black or flat-color screen)
   - colors are blown out (keep room lights around 15–35; never raise hemi/sun)
   - a close-up is closer than about 3 units from the face (faces fill the screen and look wrong)
   - nothing reads at a glance
   Re-check until every shot works. Two rounds are normal.
6. **Render:** `nohup python3 render.py shots > render.log 2>&1 &`, then poll until all shots are done (about 8 minutes).
7. **Sound:** Steven likes a SUBTLE background music bed under the whole video (soft bells or pads, max about -18 dB, ducked under voices with sidechaincompress). See examples/bgmusic_example.py: mix it as a third input next to voice.wav and sfx_music.wav.
   **Sound effects:** write `audio.py` (start from examples/nose/audio.py) with music that stops before the payoff and sound effects timed to the shots, and run it. Then `./mix.sh FINAL.mp4`. Check that the duration is 60s and grab 4–6 frames from the final file to confirm it.
8. **Publish the file:** copy it to `videos/YYYY-MM-DD-slug.mp4` in the repo root, commit (end the message with the attribution lines), and `git -c push.negotiate=true push origin main`. Its public URL is `https://raw.githubusercontent.com/stevensunnyabraham-rgb/town-videos/main/videos/FILE.mp4`. Check it with `curl -sI` (expect 200).
9. **Upload to YouTube** with the Windsor.ai for Social Media connector: `execute_action` with connector `youtube`, account `167434`, action `upload_video`, params: video_url (above), title (≤100 chars, ends with ` #Shorts`), description (2–4 lines with the rule and a teaser, then `#InThisTown #Shorts #Comedy #Animation #Funny`), tags, `category_id: "23"`, `made_for_kids: false` (Steven's choice: NOT made for kids, so comments stay on), `privacy_status: "public"`. Steven asked for automatic public posting.
9b. **Post to Instagram as a Reel** right after YouTube, in the same run, so both go out together with the same connector: `execute_action` with connector `instagram`, account `17841411560196761` (nobodyknowswhytv7), action `create_video_post`, params: video_url (same raw URL), caption (rule + teaser + `#inthistown #comedy #animation #funny #reels #funnyvideos #relatable`, under 2200 chars), `share_to_feed: true`, `thumb_offset: 3500`, `is_ai_generated: true`. If Instagram fails but YouTube worked, keep going and mention it in the notification.
10. **Log it:** add a line to `stories.md` (date | title | rule | YouTube URL | Instagram media id), commit and push.
11. **Notify Steven** with the PushNotification tool, worded exactly like this: `Hey Steven, 1 upload complete ✅ "TITLE" on YouTube + Instagram youtube.com/shorts/VIDEO_ID` (if only one platform worked, name only that one and add `(Instagram failed: REASON)` or the YouTube equivalent). If the upload failed, send `Hey Steven, upload failed: SHORT REASON` instead, and don't retry more than once.

## Known pitfalls
- The camera must not sit inside a character or object: a camera inside a black outline shell renders as solid black.
- Use `look(px,py,pz, tx,ty,tz, shake, lt)`. Characters stand about 3.5 units tall and their heads sit near y≈3.0 (when seated, legs rotate -1.4).
- Long noses, poles and so on: use `makeNose(mat,w,h).setLen(L)`. Never scale an outlined box hugely along one axis, or its outline cap turns into a black slab.
- `room()` walls are boxes, so keep the camera inside the room's bounds.
- Full renders take about 4 frames per second. If a shot needs fixing after the render, re-render only that shot with `python3 render.py shots INDEX`, then run mix.sh again.
- Post only ONE video per day. Windsor.ai's free plan allows 1 YouTube upload a day (resets at midnight Pacific); if it's already used, leave the episode in the queue for the next day's run.
