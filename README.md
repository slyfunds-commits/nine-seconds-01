# Nine Seconds Before the Deadline — @call_me_slyy's entry

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/slyfunds-commits/nine-seconds-01/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/slyfunds-commits/nine-seconds-01/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

Entry for the make.fun bounty [Nine Seconds Before the Deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600) — a 9-second vertical countdown video about the final seconds before a contest closes, posted on X from @call_me_slyy. Score = views + 10 × (likes + reposts + quotes + replies). $100 across the top 50.

## The video

"9": a 9-second countdown, 1080×1920, 30 fps — one giant number per second, 9 → 0, entries landing and the board shifting as the seconds run out, then LOCKED, then make.fun's referral end card on magenta with our referral code. ~11.5 s total, so it loops on X. Sound-off native: giant digits + burned-in text, no audio dependency.

## Run it

mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

main.ts (Node 22, standard library only) copies POST.json into the output directory — that is all the program does.

## Referral

Try make.fun with my referral link: https://make.fun/r/t2zg4r38

## Status

Video rendered in-session with ffmpeg. POST.json holds the post URL once slyy posts the video from @call_me_slyy. The post stays up and public until results (Dec 15).
