// SKYBORNE Ring Runner: static flight game entry (Node 22, zero dependencies).
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = dirname(fileURLToPath(import.meta.url));
const gameDir = join(rootDir, "game");
const outDir = join(rootDir, "out");

if (!existsSync(join(gameDir, "index.html"))) {
  throw new Error("game/index.html is missing");
}

mkdirSync(outDir, { recursive: true });
cpSync(gameDir, outDir, { recursive: true });

const lines = [
  "SKYBORNE Ring Runner is ready.",
  `Open ${join(outDir, "index.html")} in a desktop browser.`,
  "Fly with Arrow keys or WASD, throttle with Shift/Ctrl, boost with Space, steer with the mouse.",
  "Thread the golden rings before the 90 second timer runs out.",
];
lines.forEach((line) => console.log(line));
