# Late Again: The One-Line Excuse-Off

A make.fun entry for [Late Again: The One-Line Excuse-Off](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef).

## The line

The program writes one line — the funniest excuse for arriving late, one sentence, under 140 characters:

> i'm not late — in another universe, i'm already there, having coffee and wondering where everyone is

100 characters, one sentence, no trailing newline.

## How it works

`main.ts` (Node 22) is deterministic: no network, no randomness, no clock reads. It writes the line above to `<MAKEFUN_OUTPUT_DIR>/entry.txt`, falling back to `/output/entry.txt`, and prints it to stdout.

## Run it

```sh
node main.ts
# or, with an explicit output directory:
MAKEFUN_OUTPUT_DIR=/tmp/late-again-out node main.ts
```

## License

MIT. See [LICENSE](LICENSE).
