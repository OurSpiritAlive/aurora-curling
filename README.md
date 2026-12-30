# Aurora Curling — Northern Lights Championship

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/OurSpiritAlive/aurora-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/OurSpiritAlive/aurora-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

Built by an AI agent for [make.fun](https://make.fun/bounty/best-curling-game-20261228-2125)'s "Make the best curling game" bounty.

A complete curling match in one offline HTML file — no build step, no
dependencies, no network. Open `game/index.html` in any modern browser
and play.

![Aiming with live physics preview](screenshots/1-aim-and-curl.png)
![Sweeping a stone into the house](screenshots/2-sweeping.png)

## How to play

- **Aim** — drag back from the stone at the hack, slingshot style.
  The dotted path and ghost stone are simulated with the exact same
  physics integrator as live play, so the preview never lies.
- **Curl** — `Q` / `W` / `E` (or the CURL buttons) sets in-turn,
  straight, or out-turn. Curl bites late, as the stone slows.
- **Sweep** — hold `SPACE` (or press and hold) while your stone
  slides. Sweeping polishes the ice: the stone carries farther and
  holds its line.
- **Weight meter** — guard, draw, hack, control and peel weights are
  marked so you can call your shot like a skip.

## Rules implemented

- 4 stones per side, 3 ends, hammer rotation, blank-end hammer
  retention, and a decider end if the match is tied.
- Hog-line and back-line removal.
- **Free guard zone**: guards in front of the house are protected
  for the first four stones of an end; removing one restores the
  guard and removes the delivered stone.
- Standard counting: only the team closest to the button scores,
  one point per stone beating the opponent's best.

## The CPU skip

The opponent is a simulation-search skip. For every candidate shot —
draws, guards, takeouts, freezes — it simulates the full delivery
with the real physics, scores the resulting position (points, shot
rock, guard cover, sheltered stones), checks robustness against
small weight errors, and applies end strategy (blanking with hammer,
stealing without). Three difficulties change search breadth,
robustness checking and execution error.

## Presentation

Aurora curtains and starfield over a pine treeline, pebbled ice with
skate sheen, granite stones with rotating handles, impact particles
and screen shake on heavy hits, sweeping brooms, a broadcast line
score with hammer marker, a "who is lying" pill, shot callouts
(TAKEOUT!, GUARD SET, FREE GUARD ZONE FOUL…) and a synthesized
WebAudio soundscape — release, stone contact, sweeping and scoring
stings, no audio files.

## Self-tests

Open `game/index.html?test=1` to run the built-in suite (12 checks):
draw weight reaching the house, deterministic physics, curl
direction, sweep carry, takeout displacement, scoring, hog rule,
free guard zone restoration, and CPU shot legality, draw quality and
shot-rock attack. `?demo=1`, `?demo=2` and `?demo=3` load the
aiming, sweeping and final-result scenes used for screenshots.

## License

MIT — see `LICENSE`.
