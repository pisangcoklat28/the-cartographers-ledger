# Build notes — The Cartographer's Ledger

## What it is
A single-file, offline, turn-based space exploration game (`game/index.html`, ~40 KB, no
dependencies, no network). The player is the charting officer of the survey brig *Astrolabe*,
working a procedurally seeded 42-system cluster ("the Unwritten Reach") drawn as an antique
star atlas — indigo chart paper, brass rules, serif type — with the Captain's Log as a
persistent narrative panel.

## The loop
- **Jump** between systems within range; fuel cost scales with distance (ceil(dist/16), min 3).
- **Survey** a system to reveal its planets: fuel crystals (harvest to refuel), data caches
  (credits), anomalies (one of six authored dilemma events with real trade-offs — hull, fuel,
  credits, time), honest empties, and exactly three **brass relics**.
- **Triangulate**: a surveyed relic reports its true distance to the hidden Meridian Gate and
  draws that distance as a dashed ring on the chart. Two rings intersect in at most two points;
  three fix the Gate. This is the game's signature mechanic — deduction on the map itself.
- **Win**: reach the Gate with the proof the Admiralty demands (3 relics read, or 14 systems
  charted) and open it — or return to Ledger Station and sell a finished chart.
- **Lose**: hull reaches 0 (events, solar weather), or no reachable course and no crystals at
  hand (stranding). Both endings close the ledger with an epitaph and a full score breakdown.
- Score = charted × 100 + discoveries × 40 + relics × 150 + credits + fuel × 2 + hull × 5.
- Sound is five small WebAudio tones (page, jump, find, relic chime, ill omen, gate bell),
  synthesized in code; no audio files.

## Determinism
The cluster, planets, event order and event outcomes all derive from one seeded PRNG
(xmur3 hash of the seed string + mulberry32). `?seed=<word>` fixes a chart; the same seed
always hides the same Reach. Decorative starfield/nebulae use separate fixed seeds so they
never perturb the game stream.

## Verification (this session)
- Kit verified before use: 24/24 files sha256-matched against the fresh API manifest,
  `kit.json` bundle hash equal to the manifest's, CLI origin pinned to https://make.fun.
- The game was playtested headlessly (Chromium via CDP) with an in-page auto-captain
  (`?test=1`) that plays whole voyages through the real rules — jumps, surveys, harvests,
  event choices, both win paths, both lose paths. 10 seeds: 8 voyages proved, 1 stranded,
  1 lost to hull damage; zero page errors; an end state reached in every run.
- Two balance defects found by the auto-captain and fixed during the build: relic planets
  originally spawned by chance all over the cluster (now exactly three, one in each system
  nearest the Gate), and the Gate originally opened on discovery alone (now it demands the
  proof — 3 relics or 14 charted — that its own refusal text states).
- Screenshots are real captures of the running game at 1280×720 (the `?shot=` states in
  `shots.json`), each a JPEG well under the 256 KiB cap.
- `node main.ts` run locally: copies game/ + screenshots/ and writes a valid dossier.json
  under this competition's caps (≤4 screenshots ≤ 256 KiB, text ≤ 163,840 bytes).

## Files
- `main.ts` — the hand-in program (copies the game, builds dossier.json via `vendor/`).
- `vendor/makefun-game.ts` — the kit's vendored dossier library, byte-identical to the kit.
- `game/index.html` — the entire game.
- `serve.ts` — a small static server for local play.
- `screenshots/` — 1-title, 2-chart, 3-event, 4-end (JPEG, real gameplay captures).
- `shots.json` — the screenshot recipes (seed + shot state per file).
