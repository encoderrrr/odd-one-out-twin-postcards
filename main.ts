// Odd One Out — The Twin Postcards: hand-in program.
// Copies game/ and screenshots/ from beside this file into the output
// folder (/output in the grader, $MAKEFUN_OUTPUT_DIR elsewhere) and
// writes dossier.json with the kit's buildDossier, byte for byte.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The gate's caps: 4 screenshots of at most 256 KiB, dossier text 160 KiB.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
};

function handIn(): void {
  // Start from an empty output folder so a stale file from an earlier
  // run can never ride along into the dossier.
  for (const part of ['game', 'screenshots', 'dossier.json']) {
    rmSync(join(out, part), { recursive: true, force: true });
  }
  mkdirSync(out, { recursive: true });
  for (const part of ['game', 'screenshots']) {
    const from = join(here, part);
    if (!existsSync(from)) throw new Error(`missing ${part}/ beside main.ts`);
    cpSync(from, join(out, part), { recursive: true });
  }
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`handed in game/, screenshots/ and dossier.json (${dossier.length} bytes)`);
}

handIn();
