// main.ts — SKYBORNE — Ring Runner packaging entry (Node 22, zero deps).
// Copies game/ and screenshots/ into the output directory, then builds
// dossier.json with the vendored make.fun game helper.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const baseDir = dirname(fileURLToPath(import.meta.url));
const gameDir = join(baseDir, 'game');
const screenshotsDir = join(baseDir, 'screenshots');
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
};

// Screenshot self-check: warn (never abort) when the output screenshots/
// folder does not hold 3-4 images of at most 262144 bytes each.
function checkScreenshots(outScreenshots: string): void {
  const maxBytes = caps.screenshots.max_bytes; // 262144
  let images: string[] = [];
  try {
    images = readdirSync(outScreenshots).filter((name) =>
      /\.(png|jpe?g|webp)$/i.test(name)
    );
  } catch {
    console.log('WARNING: could not read output screenshots/ for self-check.');
    return;
  }
  if (images.length < 3 || images.length > 4) {
    console.log(
      'WARNING: screenshots/ holds ' + images.length +
      ' image(s); expected 3-4. Dossier generation continues.'
    );
  }
  for (const name of images) {
    const size = statSync(join(outScreenshots, name)).size;
    if (size > maxBytes) {
      console.log(
        'WARNING: screenshots/' + name + ' is ' + size +
        ' bytes, over the ' + maxBytes + '-byte limit. ' +
        'Dossier generation continues.'
      );
    }
  }
  if (images.length >= 3 && images.length <= 4) {
    console.log('Screenshot self-check: ' + images.length + ' image(s) in range.');
  }
}

async function main(): Promise<void> {
  const indexHtml = join(gameDir, 'index.html');
  if (!existsSync(indexHtml)) {
    throw new Error(
      'game/index.html is missing (looked in ' + gameDir + '). ' +
      'Build or restore the game before packaging.'
    );
  }

  mkdirSync(outDir, { recursive: true });

  // Copy the playable game as-is.
  cpSync(gameDir, join(outDir, 'game'), { recursive: true });

  // Screenshots are optional on disk, but the output layout is not:
  // always leave a screenshots/ directory in the output.
  const outScreenshots = join(outDir, 'screenshots');
  if (existsSync(screenshotsDir)) {
    cpSync(screenshotsDir, outScreenshots, { recursive: true });
  } else {
    mkdirSync(outScreenshots, { recursive: true });
    console.log('Note: no screenshots/ folder found; created an empty one.');
  }

  checkScreenshots(outScreenshots);

  const dossier: Uint8Array = await buildDossier(outDir, caps);
  const dossierPath = join(outDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);

  console.log('SKYBORNE — Ring Runner is ready.');
  console.log('Output directory: ' + outDir);
  console.log('Dossier written:  ' + dossierPath + ' (' + dossier.byteLength + ' bytes)');
  console.log('game/index.html:  ' + statSync(indexHtml).size + ' bytes');
  console.log('');
  console.log('How to play:');
  console.log('  Open game/index.html in a browser (or serve the output folder).');
  console.log('  Arrow keys / WASD steer, Shift / Ctrl adjust throttle,');
  console.log('  Space boosts, mouse also steers, R restarts, M mutes sound.');
  console.log('  Thread the golden rings: each one adds +3 seconds.');
}

main().catch((err: unknown) => {
  console.error('Packaging failed:', err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
