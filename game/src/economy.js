// The fair economy: stake, forecast, priced tools, the gull race and
// the three pier moods. Blind guessing is negative-EV by construction.
export const STAKES = [0, 80, 200];
export const FIND_PAY = 62;          // shells per find, x streak x chain
export const WRONG_COST = 48;        // shells lost per wrong click
export const WRONG_SECONDS = 8;      // seconds lost per wrong click
export const TOOLS = [
  { key: "1", id: "lens",  name: "TIDE LENS",   price: 70,
    note: "circles one row" },
  { key: "2", id: "crew",  name: "PIER CREW",   price: 32,
    note: "names a kind +25s" },
  { key: "3", id: "bell",  name: "CLOCK BELL",  price: 138,
    note: "freezes Gull 40s" },
  { key: "4", id: "guess", name: "GUESS FREE",  price: 0,
    note: "wrong -48, -8s" },
];
export const MOODS = [
  { id: "morning", name: "Morning Pier", gullEvery: 30,
    findBonus: 0, toolMarkup: 0, note: "calm tide, honest prices" },
  { id: "noon", name: "Noon Rush", gullEvery: 20,
    findBonus: 0.35, toolMarkup: 0.25, note: "finds +35%, tools +25%" },
  { id: "gullhour", name: "Gull Hour", gullEvery: 14,
    findBonus: 0.7, toolMarkup: 0.6, note: "finds +70%, tools +60%" },
];
export const CHART_PRIZE = 990; // shells for proving all 154 kinds
export function toolPrice(tool, mood) {
  return Math.round(tool.price * (1 + mood.toolMarkup));
}
export function findPay(mood, streak, chain, meddleId, lensUsed) {
  let pay = FIND_PAY * (1 + mood.findBonus) * streak * chain;
  if (meddleId === "mirrored" && !lensUsed) pay *= 0.5;
  return Math.round(pay);
}
// A clean plate (no wrong click, Gull snatches at most one) refunds
// the stake doubled and grows the chain; sloppy forfeits both.
export function settleStake(stake, wrongClicks, snatched, chain) {
  const clean = wrongClicks === 0 && snatched <= 1;
  return clean
    ? { clean, refund: stake * 2, chain: Math.min(4, chain + 1) }
    : { clean, refund: 0, chain: 1 };
}
export function wrongClickCost(meddleId) {
  // Repainted kinds punish a cold guess at double price.
  return meddleId === "repainted" ? WRONG_COST * 2 : WRONG_COST;
}
