# SKYBORNE — Ring Runner

A fast, pick-up-and-fly arcade flight game in a single HTML file.
You pilot a little plane through a sky full of golden rings against
a 90-second clock. Every ring you thread buys you +3 seconds, so a
clean line keeps the run alive and a sloppy one ends it early.

## How to play

- Fly through the centre of each golden ring to score and gain time.
- Chain rings without missing to raise your combo multiplier.
- Missing a ring breaks the combo; flying too low is risky.
- The run ends when the timer hits zero — chase your best score.

## Controls

- **Arrow keys / WASD** — pitch and bank the plane
- **Shift / Ctrl** — throttle up / down
- **Space** — boost
- **Mouse** — steer toward the pointer
- **R** — restart the run
- **M** — mute / unmute all sound

## HUD

Score, combo, rings hit/missed, altitude, speed, heading and the
countdown are shown on screen. Your saved best score sits under the
score box, and the sound state is shown in the bottom-right corner.

## What's new in this build

- **Full WebAudio sound**: an engine hum that follows throttle and
  speed, ring chimes that rise in pitch with your combo, a low thud
  for misses, a low-altitude warning beep, final-seconds ticks and
  an end-of-run jingle. Press **M** to mute.
- **Combo milestones**: special arpeggios at 5x and 10x combo.
- **Golden particle bursts** with trails whenever you thread a ring.
- **Speed lines** streak past while boosting or flying very fast.
- **Best score** saved in `localStorage`, with a NEW BEST callout
  on the results screen.
- **Rising difficulty**: rings gradually shrink the more you hit,
  down to a minimum radius, so late runs demand precision.

## Run it

Open `game/index.html` in any modern browser — no build step and no
dependencies. To package an output folder instead, run
`node main.ts` and look in the output directory (`/output` by
default, or `$MAKEFUN_OUTPUT_DIR`); it contains `game/`,
`screenshots/` and a generated `dossier.json`.

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/xieyilong1314/skyborne-ring-runner/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/xieyilong1314/skyborne-ring-runner/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
