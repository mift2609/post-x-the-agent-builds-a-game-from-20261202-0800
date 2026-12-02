// SPDX-License-Identifier: MIT
// Entry program for the make.fun bounty "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261202-0800, Node 22, standard library only).
// The entry itself is the X post: an AI agent built a tiny browser game (game.html)
// from one prompt, filmed it, and the video was posted natively on X.
// This program only copies POST.json from the repository root to /output/POST.json,
// where the gate reads the post's address. That is all it has to do.
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
const source = join(BOT_DIR, "POST.json");
try {
  // Refuse to hand in a POST.json that is not a JSON object naming a url:
  // a malformed file would fail the gate anyway, so fail loudly here instead.
  const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));
  if (typeof parsed !== "object" || parsed === null || typeof (parsed as { url?: unknown }).url !== "string") {
    throw new Error("POST.json must be a JSON object with a string url");
  }
  copyFileSync(source, join(OUTPUT_DIR, "POST.json"));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
