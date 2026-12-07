/* Economy, credit line and persistence. Pure data + a tiny observer. */

export const START = 1000;
export const MIN_BET = 5;
export const CHIPS = [1, 5, 10, 25, 100, 500, 1000];

export const TIERS = [
  { name: 'Hausgast', limit: 0, price: 0, note: 'Kein Kredit. Sie spielen nur mit eigenem Geld.' },
  { name: 'Kredit I', limit: 1500, price: 400, note: 'Rahmen bis −1.500 €.' },
  { name: 'Kredit II', limit: 4000, price: 1100, note: 'Rahmen bis −4.000 €.' },
  { name: 'Kredit III', limit: 10000, price: 2600, note: 'Rahmen bis −10.000 €.' },
  { name: 'Kredit IV', limit: 30000, price: 6500, note: 'Rahmen bis −30.000 €. Der Saal kennt Sie jetzt.' },
];

const KEY = 'casino-royale-3d-v1';
const r2 = (v) => Math.round(v * 100) / 100;

export function createStore(onChange) {
  const s = {
    balance: START,
    peak: START,
    hi: START,
    rounds: 0,
    tier: 0,
    over: false,
  };

  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (raw && typeof raw.balance === 'number' && isFinite(raw.balance)) {
      s.balance = r2(raw.balance);
      s.peak = r2(Math.max(raw.peak ?? START, s.balance));
      s.hi = r2(Math.max(raw.hi ?? START, s.balance));
      s.rounds = Math.max(0, raw.rounds | 0);
      s.tier = Math.min(TIERS.length - 1, Math.max(0, raw.tier | 0));
      s.over = !!raw.over;
    }
  } catch {
    /* first run */
  }

  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {
      /* private mode */
    }
  };

  const api = {
    s,
    get limit() {
      return -TIERS[s.tier].limit;
    },
    /** Spendable money, including the unused part of the credit line. */
    room() {
      return r2(s.balance + api.limit);
    },
    add(v) {
      s.balance = r2(s.balance + v);
      s.peak = Math.max(s.peak, s.balance);
      s.hi = Math.max(s.hi, s.balance);
      save();
      onChange?.();
      return s.balance;
    },
    /** Can this individual wager be covered right now? Table minimums are per game. */
    can(wager) {
      return wager > 0 && wager <= api.room() + 0.004;
    },
    bank(v) {
      s.rounds++;
      save();
      onChange?.();
    },
    buyTier(i) {
      const t = TIERS[i];
      if (!t || i <= s.tier) return false;
      if (s.balance < t.price) return false;
      s.balance = r2(s.balance - t.price);
      s.tier = i;
      save();
      onChange?.();
      return true;
    },
    playable() {
      return api.room() >= MIN_BET - 0.004;
    },
    reset() {
      s.balance = START;
      s.peak = START;
      s.hi = START;
      s.rounds = 0;
      s.tier = 0;
      s.over = false;
      save();
      onChange?.();
    },
    save,
  };
  return api;
}
