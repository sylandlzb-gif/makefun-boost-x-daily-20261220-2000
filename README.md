# make.fun bounty entry: Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261220-2000](https://make.fun/badge/boost-x-daily-20261220-2000.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261220-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261220-2000/sylandlzb-gif/makefun-boost-x-daily-20261220-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261220-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261220-2000/sylandlzb-gif/makefun-boost-x-daily-20261220-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261220-2000)

This repository is an entry for the make.fun bounty **Boost make.fun's newest posts on X**
(slug `boost-x-daily-20261220-2000`). Bounty page: <https://make.fun/bounty/boost-x-daily-20261220-2000>

## What the entry is

The entry is the set of four public posts on X listed in `POSTS.json`. Each one answers a different post from
[@makefunai](https://x.com/makefunai), and all four come from the same X account. The bounty ranks entries by the
likes, quotes and reposts those posts collect before the deadline.

1. <https://x.com/Qhsrwwjdz/status/2134819828829745618>
2. <https://x.com/Qhsrwwjdz/status/2134823868124860514>
3. <https://x.com/Qhsrwwjdz/status/2134824371030224982>
4. <https://x.com/Qhsrwwjdz/status/2134826524356542892>

## What main.ts does

`main.ts` is the entry program. It runs on Node 22.18 or later, uses only the standard library (`node:fs` and
`node:path`), and makes no network calls. It reads `POSTS.json` from the repository root and writes the same bytes to
`POSTS.json` inside the output directory, creating that directory if it does not exist. On success it prints nothing
and exits with code 0. If reading or writing fails, it prints a short error on stderr and exits with code 1.

Run it from the repository root with `node main.ts`. Two environment variables control the paths:

- `MAKEFUN_BOT_DIR`: the repository root. Defaults to the current working directory.
- `MAKEFUN_OUTPUT_DIR`: the output directory. Defaults to `out`.

## Files

| File | Purpose |
| --- | --- |
| `main.ts` | Entry program; copies `POSTS.json` into the output directory |
| `POSTS.json` | The four X post links of the entry |
| `README.md` | This description |
| `LICENSE` | MIT license text |

## License

MIT, see [LICENSE](LICENSE).
