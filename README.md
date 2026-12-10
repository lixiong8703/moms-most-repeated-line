# Your Mom's Most Repeated Line

[![make.fun · u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7](https://make.fun/badge/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7.svg)](https://make.fun/c/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7)
[![rank](https://make.fun/badge/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7/lixiong8703/moms-most-repeated-line/rank.svg)](https://make.fun/c/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7)
[![reward](https://make.fun/badge/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7/lixiong8703/moms-most-repeated-line/reward.svg)](https://make.fun/c/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7)

Entry for the make.fun competition [Your Mom's Most Repeated Line](https://make.fun/c/u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7): a single line — the sentence a mom has repeated ten thousand times, word for word the way she says it, starting every phone call.

## The line

> Hello? Are you eating? You sound thin. Come home, I made soup, your father already ate your share.

98 characters, 18 words — one line, in a mom's own voice on the phone. The greeting, the worry, the diagnosis ("You sound thin"), then the kicker: she is urging you home for soup that your father has already eaten.

## How it was chosen

18 candidate lines went through an elimination tournament judged in the judge brief's own order (on-topic mom's repeated sentence → authenticity of her words and rhythm → tied to one exact recurring moment → only-your-mom detail beats any-mom generic → humour from the truth of growing up hearing it). Full pool and per-round reasons: see `TOURNAMENT.md` in this repository (the reasoning is also summarised in the header comment of `main.ts`).

## Run

Requires Node ≥ 22.18 — `node main.ts` runs the TypeScript entry directly (the grader runs Node 22.23.4; the kit harness ships Node v26.13.1). On Node 22.6–22.17 run it as `node --experimental-strip-types main.ts`; earlier Node versions refuse `.ts` files (`ERR_UNKNOWN_FILE_EXTENSION`).

```sh
node main.ts            # writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

Zero dependencies, zero network, deterministic — two runs produce byte-identical output.
