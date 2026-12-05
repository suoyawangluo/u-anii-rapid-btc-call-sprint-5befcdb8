# Rapid BTC Call Sprint

[![make.fun](https://img.shields.io/badge/make.fun-Rapid%20BTC%20Call%20Sprint-blue)](https://github.com/suoyawangluo/u-anii-rapid-btc-call-sprint-5befcdb8)
[![GitHub stars](https://img.shields.io/github/stars/suoyawangluo/u-anii-rapid-btc-call-sprint-5befcdb8)](https://github.com/suoyawangluo/u-anii-rapid-btc-call-sprint-5befcdb8)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/suoyawangluo/u-anii-rapid-btc-call-sprint-5befcdb8/blob/main/LICENSE)

Entry for the [Rapid BTC Call Sprint](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8/) bounty on make.fun ($2, free to enter).

## The call

> Bitcoin bounces to $47,000 within 48 hours: the 13% flush liquidated leveraged longs and $44,385 is holding above the $44,000 weekly support.

141 characters, one sentence: direction (bounce), level ($47,000), timeframe (48 hours), and the read behind it.

## Why this call

- **Anchor price (measured at build time):** BTC **$44,385**, CoinGecko, 2026-12-05 08:58 Beijing time. All older prices were discarded — Bitcoin fell ~13% overnight.
- **The crash:** Bitcoin is down ~13% in a day and ~19% in a week, dropping below $46,000. A flush of that size is normally a leverage event, not a slow bleed: forced liquidations cascade, then stop once the leveraged longs are gone.
- **The level:** $44,385 is holding just above the round $44,000 weekly support. A bounce from a held support after a leverage flush is the highest-probability next move, and $47,000 is the first reclaim level — a ~6% bounce, sharp but believable, not a fantasy number.
- **Falsifiable:** if $44,000 breaks within 48 hours, the call is wrong; if Bitcoin reclaims $47,000, it is right.

## How it runs

`main.ts` is the entrypoint. It writes the call to `/output/entry.txt` (no network, fully deterministic — the call is fixed at build time from the measured anchor price):

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
