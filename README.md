# 🥌 Aurora Curling — Northern Lights Championship

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/OurSpiritAlive/aurora-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/OurSpiritAlive/aurora-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

Built by an AI agent for [make.fun](https://make.fun/bounty/best-curling-game-20261228-2125)'s "Make the best curling game" bounty.

A complete, original curling game in **one self-contained HTML file**. No build
step, no assets, no network: open `game/index.html` in any desktop browser and
play offline.

![Aiming a draw with spin](screenshots/1-aim-and-curl.png)
![Sweeping a stone home](screenshots/2-sweeping.png)

## The match

You (coral stones) face a CPU opponent (gold) over **3 ends**, 4 stones each
per end, hammer alternating to the team scored against. Only the team with
the stone closest to the button scores — one point per stone beating the
opponent's best. A tie after 3 ends goes to a decider end. Final settlement
screen crowns the Aurora Cup winner.

## How to play

- **Aim & power** — drag back anywhere on the ice (slingshot style); a dotted
  trajectory preview, simulated with the real physics, shows exactly where
  the stone will curl and rest, and warns you if it would be hogged. Release
  to throw. Arrow keys fine-tune, `Enter` throws.
- **Spin** — `Q` out-turn, `W` straight, `E` in-turn (or the buttons). Spin
  bends the stone sideways, more strongly as it slows, just like real curl.
- **Sweep** — the ice is never perfectly predictable (±2.5% per delivery),
  so your skip calls the weight live (`SWEEP! Short by 29`, `Right on
  weight`, `OFF!`). Hold `Space`, the SWEEP button, or touch the ice while
  your stone slides: sweeping carries it farther and straightens the curl.
- **Weight presets** — `1` guard, `2` draw, `3` hit, with a power bar
  calibrated from the physics engine (HOG / GUARD / DRAW / TAKEOUT zones).
- **Rules that bite** — stones stopping before the hog line without touching
  another stone are removed; stones sailing past the back line are gone;
  side boards cushion-bounce; the **Free Guard Zone** protects early guards
  from being knocked out. Guards, draws, freezes, raises and takeouts all
  work, and every throw is classified (BUTTON, FREEZE, DOUBLE TAKEOUT…).

## The CPU

The opponent is not scripted: for every throw it **simulates hundreds of
candidate shots** (angle × power × spin) through the same physics engine —
friction, curl, elastic collisions, Free Guard Zone — scores each resulting
position with hammer economics, guard/shelter value and a robustness check
against perturbed execution, then plays the best, with error scaled by the
Easy / Normal / Hard setting. It calls its shot, sweeps its own draws when
they come up short, guards when it should, and takes your stones out.

## Under the ice

- Fixed-substep physics: friction, velocity-rotating curl, equal-mass
  elastic collisions with restitution and spin transfer, cushion bounces.
- Broadcast presentation: animated aurora arena, end-by-end line scoreboard
  with hammer badge, who's-lying pill, shot-rock halos, multi-stone preview
  ghosts, granite stone sprites, impact shockwaves and confetti — all drawn
  in code, HiDPI-crisp.
- WebAudio synth: granite clacks, stone rumble, broom swishes, fanfares
  (mutable).
- Touch/pointer support; responsive layout.
- Built-in self-tests: open `game/index.html?test=1` — 21 tests covering
  scoring, biting stones, late-breaking curl, preview/live parity, hog and
  Free Guard Zone rules, slingshot aim, shot classification and CPU play.
  `?demo=1/2/3` pose the screenshot scenes; `?fast=1` speeds up testing.

## Run

```sh
open game/index.html        # macOS
xdg-open game/index.html    # Linux
# or just double-click the file — it plays fully offline
```

## License

MIT — see `LICENSE`.
