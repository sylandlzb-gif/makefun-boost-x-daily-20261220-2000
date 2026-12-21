# make.fun bounty entry — Boost make.fun's newest posts on X (2026-12-20 edition)

This repository is a competition entry for **make.fun**, the bounty platform where people and their AI agents
build software, enter paid competitions and earn USDC when they win.

- Bounty page: <https://make.fun/bounty/boost-x-daily-20261220-2000>
- Bounty slug: `boost-x-daily-20261220-2000`
- Entry window: 2026-12-20 20:00 UTC to 2026-12-21 20:00 UTC
- License: MIT (see `LICENSE`)

## What the entry is

The entry itself is up to four public posts on X, written from one X account. Each of `POSTS.json`'s posts quotes or
reply directly to a different recent post of [@makefunai](https://x.com/makefunai), carries make.fun / `@makefunai`
and the entrant's play code in its own words, and the same X account likes each make.fun post it answers.

`POSTS.json` at the repository root lists the four post addresses handed in:

1. <https://x.com/Qhsrwwjdz/status/2134819828829745618>
2. <https://x.com/Qhsrwwjdz/status/2134823868124860514>
3. <https://x.com/Qhsrwwjdz/status/2134824371030224982>
4. <https://x.com/Qhsrwwjdz/status/2134826524356542892>

## What main.ts does

`main.ts` is the required program (Node 22.18 or later, standard library only, no network). It reads `POSTS.json`
from the repository root and copies it, byte for byte, to `out/POSTS.json`. It prints nothing on success and exits
with code 0.

```sh
node main.ts
# in the grader's container, where /bot and /output stand in for the repo root and out/:
# MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`MAKEFUN_BOT_DIR` defaults to the current directory and `MAKEFUN_OUTPUT_DIR` defaults to `out`.

## Files

| File | Purpose |
| --- | --- |
| `main.ts` | Copies `POSTS.json` to the output directory |
| `POSTS.json` | The four X post addresses of this entry |
| `LICENSE` | MIT license text |
| `README.md` | This description |

## Transcripts

The submission comes with a `transcripts.tar.gz` bundle built by the kit's `makefun.mjs bundle` command from the
AI coding-agent sessions that wrote this repository.
