/* Pure European-roulette rules: pocket order, colours and the payout
   multiplier for every bet on the cloth. Kept free of three.js so the
   payout table can be checked on its own. */

export const RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);

export const ORDER = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5,
  24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26,
];

export const SEG = (Math.PI * 2) / 37;

/** Total return per unit staked, or 0 when the bet loses. */
export function multiplier(key, n) {
  if (key.startsWith('n')) return Number(key.slice(1)) === n ? 36 : 0;
  if (n === 0) return 0;
  switch (key) {
    case 'red': return RED.has(n) ? 2 : 0;
    case 'black': return RED.has(n) ? 0 : 2;
    case 'even': return n % 2 === 0 ? 2 : 0;
    case 'odd': return n % 2 === 1 ? 2 : 0;
    case 'low': return n <= 18 ? 2 : 0;
    case 'high': return n >= 19 ? 2 : 0;
    case 'd1': return n <= 12 ? 3 : 0;
    case 'd2': return n >= 13 && n <= 24 ? 3 : 0;
    case 'd3': return n >= 25 ? 3 : 0;
    default: return 0;
  }
}
