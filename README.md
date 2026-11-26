[![Bounty](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)
[![Rank](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/toirant/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)
[![Reward](https://make.fun/badge/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/toirant/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6)

# The Self-Checkout Is Judging You

Entry for the [The Self-Checkout Is Judging You](https://make.fun/bounty/u-motasimfuad-the-self-checkout-is-judging-you-b71130d6) bounty on make.fun: a single funny remark in the voice of a judgmental self-checkout machine, written by `main.ts` to `/output/entry.txt`.

> Twelve yoghurts and nothing else — no spoon, no shame, no plan. Please place your life choices in the bagging area.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

This writes the remark (115 characters, one line) to `entry.txt` inside the output directory, after validating it is 1–200 characters, a single line, and non-blank. The program creates the output directory if it is missing and never deletes it.
