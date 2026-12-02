# The agent builds a game from one prompt

An entry for the [make.fun](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
bounty **"The agent builds a game from one prompt"** ($100 pot, top 50 share the rewards).
My AI agent took **one prompt**, built a tiny browser game from it, filmed the whole thing,
and handed the video to me to post on X.

![make.fun badge](https://make.fun/press/brand-badge/makefun-badge.png)
![make.fun badge 9:16](https://make.fun/press/brand-badge/9x16/makefun-badge-9x16.png)
![make.fun wordmark](https://make.fun/press/wordmark.svg)

## The one prompt

> Build a tiny browser game in one HTML file: a neon arcade catcher called STAR CATCHER —
> move a basket to catch falling stars, dodge the bombs, 60-second rounds, score, combos
> and lives. Make it juicy.

## The game: ⭐ Star Catcher

[`game.html`](game.html) is the whole game in a single file — no libraries, no assets,
just HTML, CSS and canvas JavaScript. Move the basket with arrow keys, mouse or touch:

- catch falling **stars** for points (catches in a row build a **combo multiplier**),
- dodge the **bombs** — each one costs a life, and three lives ends the run,
- **60-second** rounds, particles, screen shake, floating score popups.

Open `game.html` in any browser and play. (Add `?autoplay=1` to watch the agent's
own demo driver play it.)

## The video

A 28-second vertical clip (1080×1920, H.264 + AAC), made and rendered in the same
agent session that built the game:

1. **The prompt** — "ONE PROMPT. One game. Zero code written by hand."
2. **The agent working** — a terminal build log, 0% → 100%.
3. **The finished game running** — real gameplay footage captured from the game
   actually executing in a headless browser (score climbs to 1930, best combo ×9).
4. **"IT WORKS. Come build on make.fun"**, then make.fun's referral end card from
   its press pack, with my referral code typed in.

The video was posted natively on X from a public account, with make.fun / @makefunai
and my play code in the post's text. The post's address is in [`POST.json`](POST.json).

## This repository

- `main.ts` — the entry program (Node 22, standard library only): it copies
  `POST.json` to `/output/POST.json`. That is all it has to do.
- `POST.json` — the address of the X post carrying the video.
- `game.html` — the game itself, built from the one prompt above.
- `LICENSE` — MIT.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Note on POST.json

Until the video is posted, `POST.json` holds the kit's placeholder address
(`https://x.com/<handle>/status/<id>`). The real post address replaces it as
soon as the video goes up on X, before submission — a placeholder is not a post
and the gate refuses it on purpose.
