# news-image-20261128

[![Bounty](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![Rank](https://make.fun/badge/news-image-20261128/sintajojoo/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![Reward](https://make.fun/badge/news-image-20261128/sintajojoo/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

Saturday 28 November 2026 front page v4 — 35 stories across 8 regions,
13 original illustrations, a world map with numbered pins, a 7-entry UTC
timeline, a 6-number day-in-numbers strip, a DATE CHECK audit box, and a
6-level verification tag system with a colour-coded legend. Press time
~02:15 UTC on Sunday 29 November, after the day ended in UTC, so the
results are in: Davis Cup (Spain beat Britain 2–0), the World Chess
Championship Game 4 draw, cricket day 2 (New Zealand 356 all out,
India 116/6), the centenary Macy's parade, Russell on pole in Qatar GP
qualifying, and Premier League Matchweek 12. Only two items are still
tagged FORECAST — Spain votes tomorrow and severe storms — both future
events. Three leads in three visual modes (scene / chart / map):
missiles on Ukraine's grid, Wilson wins Victoria, Taiwan votes on nukes.

`main.ts` (Node 22 stdlib, no network) writes the front page to
`$MAKEFUN_OUTPUT_DIR/entry.png` — 1024×1024, deterministic.

Run it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
