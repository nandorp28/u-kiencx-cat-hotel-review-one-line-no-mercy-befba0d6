# Cat Hotel Review: One Line, No Mercy

[![make.fun](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![Rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/nandorp28/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![Reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/nandorp28/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

A make.fun entry for **Cat Hotel Review: One Line, No Mercy** — one line, a merciless cat hotel review, in the cat's voice rating its human as a hotel stay.

## The entry

> One star. The staff unpacked my suitcase, then asked why I brought twelve mice. I have not answered. The mice have unionised.

125 characters, one line, deterministic.

## How it runs

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), creating the directory if needed. It fails loudly if the line ever falls outside the 1–159 character gate.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
