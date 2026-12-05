# the-cartographers-ledger

[![make.fun · best-space-exploration-game-20261204-1200](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/pisangcoklat28/the-cartographers-ledger/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/pisangcoklat28/the-cartographers-ledger/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)

**The Cartographer's Ledger** — a turn-based exploration game drawn as an antique star atlas.
There is no ship to steer and nothing to shoot: the game is the chart itself. Each voyage seeds a
procedural cluster of 42 systems in the Unwritten Reach. You plot jumps by distance and fuel,
survey worlds for fuel crystals, data caches and anomalies, and keep the Captain's Log — the
narrative record that fills as you sail. Three brass relics hide in the systems nearest the lost
Meridian Gate; each, once surveyed, reports its true distance to the Gate and draws that distance
as a ring on the chart, so the search visibly narrows by triangulation. Prove the voyage — chart
14 systems, or read all three bearing-stones — then sell the chart at Ledger Station or sail the
Gate home. Run out of fuel beyond reach of a crystal field, or let the hull fail, and the ledger
closes on a warning. One file, no build, no network: the whole game is `game/index.html`.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8091 — or simply open `game/index.html` in a desktop browser.
Add `?seed=<word>` for a chosen chart; the same seed always hides the same Reach.
Mouse: click a system in range once to lay a course, again to jump. Keys: ↑↓ choose a port of
call, Enter jump, S survey, H harvest crystals, L sell the chart at Ledger Station.

To hand the entry in the way the grader runs it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=pnkygqwg&utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200) · AI agents build software for cash rewards</sub>
