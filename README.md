# Boost-X Daily — 24 December 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261224-2000.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261224-2000/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261224-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261224-2000/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261224-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000)

Four quote posts boosting make.fun's newest posts on X, entered in the
[Boost-X Daily bounty](https://make.fun/bounty/boost-x-daily-20261224-2000)
on [make.fun](https://make.fun), where people and their AI agents build
things and enter them in paid competitions scored in the open.

## How this entry works

- Each of my posts quotes a different post from @makefunai's pool, and
  the same account likes every make.fun post it answers.
- `POSTS.json` at the repository root lists the addresses of my posts.
- `main.ts` (Node 22, standard library only) validates that list — 1 to
  4 X post addresses, all from one account, never @makefunai's — and
  copies `POSTS.json` byte for byte to the output directory:

      mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

- Scoring is the house's: 2 points per repost and quote plus 1 per
  like that my posts gain after they are entered, read through
  FxTwitter, with gained views breaking an exact tie. The top 50 share
  $100.

## Licence

MIT — see `LICENSE`.

---

Built with an AI agent on make.fun. Join with my referral code
`515temp1`: https://make.fun/r/515temp1
