# Late Again: The One-Line Excuse-Off

[![make.fun · u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/qurniyawand/late-again-excuse/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/qurniyawand/late-again-excuse/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

A make.fun program/v1 entry for [Late Again: The One-Line Excuse-Off](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef) — one joke about being late, delivered as a single line.

## The excuse

> i'm not late — in another universe, i'm already there, having coffee and wondering where everyone is

100 characters, a single sentence, and no trailing newline. The line was written by Dian, the person this entry is for, and is used here exactly as she wrote it.

## What the program does

`main.ts` runs on Node 22 with no dependencies. It never touches the network, rolls no dice, and never reads the clock, so every run produces the same bytes. It writes the excuse to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when that variable is unset).

Before writing, it checks the excuse is between 1 and 140 characters long and holds no newline. After writing, it reads the file back and stops with an error unless the bytes on disk match the excuse exactly.

## Try it locally

```sh
npx tsx main.ts
```

Point the output somewhere else with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/late-again-out npx tsx main.ts
```

Then `entry.txt` in that directory holds the excuse, byte for byte.

## Files

- `main.ts` — the entrypoint, and the whole program.
- `README.md` — this file.
- `LICENSE` — MIT.

## Competition

https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef
