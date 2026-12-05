import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Bitcoin Price Tomorrow: One Number, One Reason
// Call for the Binance BTC/USDT daily close at 00:00 UTC Monday 7 December 2026.
// Live market check at build time (CoinGecko, Sat 2026-12-05 ~17:11 Lagos):
// BTC $42,113, -17.7% in 24h, after a four-day crash from ~$59,600 to a
// $41,334 low. The $42,000 round-number defence held and the leverage flush
// is done, so the call is an oversold bounce: a partial retracement of the
// $59,600 -> $42,100 drop, landing in the mid-$44,000s.
const CALL =
  "BTC/USD $44,500 at 00:00 UTC Monday 7 December. " +
  "The $42,000 round-number defence held after the leverage flush to $41,334, " +
  "so an oversold bounce retraces part of the $59,600 to $42,100 crash toward $44,500.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");

// Round-trip check: what the grader reads must be exactly what we wrote.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== CALL) {
  throw new Error("entry.txt round-trip mismatch");
}
// Gate check: the call names one exact price; the reasoning names its levels.
// Dollar figures: $44,500 (the call, named twice) plus the four levels in
// the reasoning — $42,000, $41,334, $59,600, $42,100 — six in total.
const prices = CALL.match(/\$\d[\d,]*/g) ?? [];
if (prices.length !== 6) {
  throw new Error(`expected 6 dollar figures, found ${prices.length}`);
}
if (!CALL.includes("$44,500")) {
  throw new Error("call price $44,500 missing from entry");
}
if (CALL.length < 1 || CALL.length > 280) {
  throw new Error(`entry length ${CALL.length} outside the 1-280 gate`);
}
console.log(`wrote ${CALL.length} chars to /output/entry.txt`);
console.log(CALL);
