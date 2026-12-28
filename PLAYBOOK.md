# How to make one Oddly Told video

1. **Set up.** `git pull`, then `bash video-maker/setup.sh`. Read `STORIES.md`, and list the channel's videos (YouTube connector) so a story is never made twice.
2. **Pick a story** that is strange, true and safe for a general audience: a person, a problem, escalation, a twist. Vary period, country and tone from the last few. No real private people, no living person shown doing something unproven, no recent tragedies, no gore.
3. **Check facts** with several web searches. Every claim in the script needs a source; if sources disagree, word it loosely or cut it. The title must be true too.
4. **Copy** the closest `video-maker/<old>` folder to `video-maker/<new-name>`. Never reuse old scenes as they are: new script, new sets, new characters, new score each time. Look-alike videos hurt the channel.
5. **Script** (`voice.py`, list `L`): 210-260 words, final length 70-90 s, never under 60 s. **Tell it like a teacher holding a class's attention:** talk to the listener ("See this man?", "Okay, picture this.", "Guess what he does."), ask a question just before each reveal, slow down for suspense and speed up for chaos, and leave the answer hanging for a beat. Don't use the same hooks in every video. Sign off with "Class dismissed!". Open mid-action with the strangest true moment. Short sentences, quoted jokes, a "Wait..." beat near the end, a punchline last. Gap after each scene about .4 s, about .65 s after big jokes and turns. Write numbers as spoken. Run `../tts/venv/bin/python voice.py` and fix lines the speech check mishears.
6. **Scenes** (`main.js`, object `D`, one function per line of script; `art.js` for characters): a new camera angle about every 2 s, something always moving, captions kept clear of faces and signs, signs not cut off, nothing walking in front of a joke.
7. **Sound** (`sound.py`): new score, effects locked to words, effects placed after punchline words so they don't cover them.
8. **Look before rendering:** `bash video-maker/stills.sh <video> a shot+.2,shot+.8,...` for the start, middle and end of every scene. Check that no table, tree, wall or arm hides a face or a sign. Fix, repeat.
9. **Render:** `bash video-maker/make.sh <video>` in the background (add `resume` if cut off). Look at `final.png` and read the checks. Don't upload a video that fails one.
10. **Host and upload:** `bash video-maker/host.sh <video>` prints the link. Upload with the YouTube connector as **private**, category 27, not made for kids. Title under 100 characters ending in `#shorts #history`. Caption under 100 words, with a question and the line "Animation and narration made with AI tools."
11. **Record it:** update `STORIES.md`, commit the source to `main`, push. Then send the owner the link, title, caption, a comment to pin, the sources, and anything unconfirmed.

12. **When the owner says to post it:** make the YouTube video public AND post the same file to the Oddly Told TikTok account (TikTok connector, `create_video_post`, `is_ai_generated` true, same `uploads` link: check it still serves this video first, and re-run `host.sh` if not). TikTok posts go live at once and have no private mode, so never post there before the owner's OK. TikTok caption: the YouTube caption without `#shorts`. Record both links in `STORIES.md`.

**Never** make a video public, change or delete an existing one, or reply to comments unless the owner has said so for that video or has turned on automatic publishing in chat.
Never put the owner's name or email in the repo, a video or a caption.
