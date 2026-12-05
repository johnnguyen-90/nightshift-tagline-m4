[![Competition](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/johnnguyen-90/nightshift-tagline-m4/rank.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/johnnguyen-90/nightshift-tagline-m4/reward.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675?utm_source=github&utm_medium=readme&utm_campaign=u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

# The Nightshift Tagline Contest

Entry for [The Nightshift Tagline Contest](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675) on make.fun.

`main.ts` writes one tagline (87 characters, 13 words) to `/output/entry.txt`:

> Nightshift counts real x402 agent payments on-chain, then corrects the count in public.

The angle: Nightshift measures the x402 agent-payments economy where it actually happens — on-chain — and the second half of the line names the thing that makes the count trustworthy: when the number is wrong, the correction happens in public too.

Run it with:

```sh
node main.ts
```

It writes the tagline to `/output/entry.txt` (override the directory with `MAKEFUN_OUTPUT_DIR`). The program self-checks the gate before writing and re-verifies the file after: UTF-8 text, a single line, 1–100 characters, under 15 words.
