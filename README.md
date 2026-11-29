# news-image-20261129 — The World in One Day

[![make.fun](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![Rank](https://make.fun/badge/news-image-20261129/Gendon1/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![Reward](https://make.fun/badge/news-image-20261129/Gendon1/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

https://make.fun/bounty/news-image-20261129

One image summing up the world's news of **Sunday 29 November 2026** —
49 stories across 9 regions, drawn as a newspaper front page.

## The image

`entry.png` (1024×1024, ~190 KB) is rendered from `page.html`:
masthead **THE WORLD IN ONE DAY** with the date **SUNDAY 29 NOVEMBER 2026**,
three lead stories (Spain votes, Hormuz mine claim, Taiwan final count),
a dotted world map, a UTC timeline, one block per region, and a
**REPORTED SUNDAY** strip.

## What's in it — 49 stories, 9 regions

**Main grid — 33 stories that happened on 29 Nov 2026:**
North America (3), Europe (4), Middle East (4), Africa (6),
South Asia (6), East Asia (7), Southeast Asia (2), Oceania (1).

**REPORTED SUNDAY strip — 16 stories first reported on 29 Nov 2026
whose events happened earlier** (28 Nov or before), labelled as such
in the image and in the date-check footer: Palmeiras lift a fourth
Libertadores, Taiwan final count (KMT 11, DPP 10), Victoria Coalition
landslide, Myanmar airstrikes, Afghanistan school blast, Tbilisi EU
rally, Macy's 100th parade, Falklands oil ruling, Uganda mRNA Ebola
trial, Pakistan troops to Saudi Arabia, Duterte trial preview,
Beach Boys' Mike Love dies at 85, Bondi hero Cross of Valour,
Japan births rise, Bellingham banned, South America $18B energy plan.

No story is invented and none is dated wrong: every headline comes
from the verified research file, and the footer states the date check
(all 49 stories first reported 29 November 2026, checked against
sources dated 29 Nov 2026).

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png` (`$MAKEFUN_OUTPUT_DIR` overrides the output
directory for local runs). A plain byte copy, so two runs are
byte-identical.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
