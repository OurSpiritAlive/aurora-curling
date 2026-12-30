// Aurora Curling — entry point.
//
// The game itself is a single self-contained file, game/index.html,
// with no build step and no dependencies: open it in any browser to play.
// This module exists as the repository entry for tooling that expects a
// root main.ts; it simply points at the game file and describes the entry.

export const gameEntry = "game/index.html";

export const title = "Aurora Curling — Northern Lights Championship";

export const description =
  "Single-file curling game: slingshot aim with a physics-true trajectory " +
  "preview, Q/W/E curl selection, hold-Space sweeping, Free Guard Zone " +
  "rules, and a simulation-search CPU skip across three difficulties.";

export default function main(): string {
  return gameEntry;
}
