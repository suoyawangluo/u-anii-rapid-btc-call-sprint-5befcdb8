// Rapid BTC Call Sprint — one-line Bitcoin call.
//
// Anchor price: BTC $44,385, measured from CoinGecko at build time
// (2026-12-05 08:58 Beijing time). Bitcoin is down ~13% in a day and
// ~19% in a week, after dropping below $46,000.
//
// The program is deterministic and needs no network at grade time: the
// call below is fixed at build time from the measured anchor price.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin bounces to $47,000 within 48 hours: the 13% flush liquidated leveraged longs and $44,385 is holding above the $44,000 weekly support.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outDir}/entry.txt`);
console.log(ENTRY);
