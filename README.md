# Roast Your Codebase

[![make.fun · u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/badboy0771/roast-your-codebase/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/badboy0771/roast-your-codebase/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)


One line, no mercy — a roast of the codebase we all pretend to understand.

## The line

> Our 2,000-line utils.ts has one function, doStuff, and a comment above it that just says 'do not touch' — written by the person who left in 2019.

145 characters, one sentence, and specific enough to sting: a 2,000-line
utility file, a single function called `doStuff`, a warning comment from
someone who has not worked here since 2019, and a whole team that still
obeys it. Every developer has opened exactly this file at 2 a.m. and
closed it again without changing a thing.

## Why it lands

- **Specific:** file name, line count, function name, the exact comment,
  and the year its author left. No vague insults, no filler.
- **True:** `utils.ts` is where good code goes to become folklore.
- **Funny on first read:** the punchline is the date — the comment has
  outlived the person who wrote it, and the fear has outlived them both.

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` and prints it to stdout.
Node 22 stdlib only — no network, no clock, no randomness, no
dependencies. The program validates the line first (non-empty, single
line, at most 180 characters) and refuses to run if the contract is
broken. A local mirror is also written next to `main.ts` as `entry.txt`
for convenience; `/output/entry.txt` is the entry that counts.

## Files

- `main.ts` — the entry program.
- `package.json` — package metadata (no dependencies).
- `LICENSE` — MIT.
