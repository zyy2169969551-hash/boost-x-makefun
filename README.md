# boost-x-makefun

[![make.fun · boost-x-daily-20261217-2000](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261217-2000/zyy2169969551-hash/boost-x-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261217-2000/zyy2169969551-hash/boost-x-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)

Entry for the make.fun bounty "Boost make.fun's newest posts on X"
(boost-x-daily-20261217-2000).

`POSTS.json` lists up to four quote posts on X, each quoting a different
recent post by @makefunai, written in its own words and carrying make.fun,
@makefunai and the entrant's play code. Each quoted make.fun post is liked
from the same X account.

Run locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`main.ts` (Node 22, standard library only) copies `POSTS.json` to the
output directory and exits 0. Nothing it writes is scored; the posts
themselves are the entry, ranked by likes + 2 x reposts + 2 x quotes.

MIT licensed.
