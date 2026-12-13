[![make.fun · u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd) [![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/syarifuddin14okt-svg/make-fun-wallet-yelp-01/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/leaderboard) [![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/syarifuddin14okt-svg/make-fun-wallet-yelp-01/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

# Your Wallet's One-Line Yelp Review of Your Spending

> ★★☆☆☆ Arrived fat on payday, left holding lint, loyalty cards, and one sad coin; owner orders tap-to-pay like a tasting menu, then asks why I'm empty. Would not be sat on again.

## Why it works

The wallet is the reviewer, and it reviews like a burned Yelp regular: a blunt two-star verdict up front, then the evidence. The before-and-after arc (fat on payday, down to lint, loyalty cards, and one sad coin) tells the whole spending story in a single breath, and the tap-to-pay "tasting menu" gag pins the blame on the owner's habits, not bad luck. The closing line — "Would not be sat on again" — is the wallet-specific twist on Yelp's classic "would not return," landing the joke from the one perspective only a wallet could have.

## Run

Requires Node 22 (standard library only, no dependencies):

```sh
node main.ts
```

This validates the line (single line, trimmed, 1–199 characters, opens with a five-character ★/☆ rating, single spaces), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), and prints the line with its character count.

To write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT
