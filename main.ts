// SKYBORNE — Ring Runner entry point (Node 22, no dependencies).
// Copies the static game into out/ and prints how to play.
// Run: node main.ts   (Node 22.6+ strips types natively; or: npx tsx main.ts)
import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "out");
mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), out, { recursive: true });
console.log("SKYBORNE — Ring Runner");
console.log("Game written to:", join(out, "index.html"));
console.log("Open that file in any desktop browser. No network needed.");
console.log("Controls: Arrow keys / WASD fly, Shift/Ctrl throttle, Space boost, mouse steers.");
