# SKYBORNE — Ring Runner

A golden-hour arcade flight game in a single HTML file. Chase-camera view over
mountains, fields, a winding river and a lit runway. Fly through the golden
rings before the clock runs out — every ring scores points, builds your combo,
and adds 3 seconds.

## Play

Open `game/index.html` in any desktop browser (or run `node main.ts` to copy
the game into `out/` first). No network, no build step, no dependencies.

## Controls

- **Arrow keys / WASD** — roll and pitch
- **Mouse** — steer toward the cursor
- **Shift / Ctrl** (or `+` / `-`) — throttle up / down
- **Space / mouse button** — boost
- **R** — fly again after the timer ends

## HUD

Compass tape, speed and altitude tapes, lit instrument gauges (altitude,
knots, heading), throttle bar, score/combo, countdown, and a guide arrow
pointing to the next ring when it leaves the frame.

Watch your airspeed: fly too slow and the nose drops; skim the ground and
you'll get a TERRAIN warning. Consecutive rings multiply your combo bonus.
