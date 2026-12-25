# Whitespace Squeezer

Fastest Node 22 whitespace normalizer for the make.fun bounty
`u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36`.

Squeezes and trims blanks (space `0x20` and tab `0x09` only) per line, preserves
LFs byte-for-byte, written as a single-pass `main.ts` (Node 22, stdlib only).

[![make.fun · u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/hushmonkey/makefun-u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/hushmonkey/makefun-u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

## Run

```
node main.ts
```

Reads the single file in `/input` and writes the normalized file to `/output`
with the same id (falls back to stdin/stdout when `/input` is absent).
