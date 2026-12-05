// Starward Ledger — entry program for make.fun's "Make the best space exploration game" bounty.
//
// The game itself is the static site in game/ (one self-contained index.html a desktop browser
// opens offline; no build step, no network). This program is the hand-in: it copies game/ and
// screenshots/ into the output directory and writes dossier.json — the summary the judge reads —
// with the vendored make.fun library, under this competition's caps. Run it locally the same way
// the grader does:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// With MAKEFUN_OUTPUT_DIR unset it writes to /output, the grader's mount.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// This competition's dossier caps: at most 4 screenshots of at most 256 KiB each, a game tree of
// at most 993 entries / 48 MiB with paths of at most 1000 bytes, and 160 KiB of dossier text.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('main.ts: dossier.json written to', out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('main.ts: the dossier refuses this entry:', err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
