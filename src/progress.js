/* Fortschritt: Level, Erfahrung, Erfolge, Statistiken und freischaltbare
   Ausstattung. Alles lokal gespeichert, nichts davon kostet echtes Geld. */

const KEY = 'casino-royale-progress-v1';

export const OUTFITS = [
  { id: 'smoking', name: 'Smoking', level: 1, look: { suit: '#151a22', hair: '#241a15', accessory: 'bowtie' } },
  { id: 'mitternacht', name: 'Mitternachtsblau', level: 2, look: { suit: '#16233c', hair: '#241a15', accessory: 'bowtie' } },
  { id: 'bordeaux', name: 'Bordeaux', level: 4, look: { suit: '#3a1219', hair: '#1b1210', accessory: 'watch' } },
  { id: 'elfenbein', name: 'Elfenbein', level: 6, look: { suit: '#d8cdb6', hair: '#3b2a1c', accessory: 'watch' } },
  { id: 'obsidian', name: 'Obsidian', level: 9, look: { suit: '#0b0d10', hair: '#0e0b09', accessory: 'glasses' } },
];

export const HAIRS = [
  { id: 'dunkel', name: 'Dunkelbraun', level: 1, look: { hair: '#241a15' } },
  { id: 'schwarz', name: 'Schwarz', level: 1, look: { hair: '#0e0c0b' } },
  { id: 'blond', name: 'Blond', level: 3, look: { hair: '#b98b46' } },
  { id: 'silber', name: 'Silber', level: 5, look: { hair: '#b8b3aa' } },
  { id: 'rot', name: 'Kastanie', level: 7, look: { hair: '#6b2f1c' } },
];

export const ACCESSORIES = [
  { id: 'bowtie', name: 'Fliege', level: 1, look: { accessory: 'bowtie' } },
  { id: 'none', name: 'Ohne', level: 1, look: { accessory: 'none' } },
  { id: 'watch', name: 'Goldene Uhr', level: 2, look: { accessory: 'watch' } },
  { id: 'glasses', name: 'Sonnenbrille', level: 5, look: { accessory: 'glasses' } },
];

const ACHIEVEMENTS = [
  { id: 'firstBet', name: 'Erster Einsatz', desc: 'Setze zum ersten Mal einen Chip.' },
  { id: 'highRoller', name: 'High Roller', desc: 'Gewinne eine Runde mit mindestens 200 €.' },
  { id: 'explorer', name: 'Flaneur', desc: 'Besuche Bar, Toiletten, Staff-Raum, Billard und alle Tische.' },
  { id: 'taste', name: 'Guter Geschmack', desc: 'Bestelle etwas an der Bar.' },
  { id: 'poolShark', name: 'Billardhai', desc: 'Loche eine Kugel am Billardtisch.' },
  { id: 'bluff', name: 'Bluff', desc: 'Setze dich an den geheimen Pokertisch.' },
  { id: 'streak', name: 'Serie', desc: 'Gewinne drei Runden in Folge.' },
  { id: 'diner', name: 'Gedeckt', desc: 'Ein Menü im Restaurant Le Cercle.' },
  { id: 'suite', name: 'Suite Life', desc: 'Ein Zimmer im Hotel buchen.' },
  { id: 'skybar', name: 'Über den Dächern', desc: 'Ein Drink an der Skybar.' },
];

const AREAS = ['roulette', 'blackjack', 'dice', 'slots', 'wheel', 'billiards', 'poker', 'bar', 'damen', 'herren', 'staff'];

export function createProgress() {
  const s = {
    level: 1,
    xp: 0,
    coins: 1000,
    stats: { rounds: 0, bets: 0, wins: 0, distance: 0, drinks: 0, best: 1000, streak: 0, bestStreak: 0 },
    areas: [],
    look: { suit: '#151a22', hair: '#241a15', accessory: 'bowtie' },
    quality: 'High',
    photo: false,
  };

  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (raw && typeof raw.level === 'number') {
      s.level = Math.max(1, raw.level | 0);
      s.xp = Math.max(0, raw.xp | 0);
      s.stats = { ...s.stats, ...(raw.stats || {}) };
      s.areas = Array.isArray(raw.areas) ? raw.areas : [];
      s.look = { ...s.look, ...(raw.look || {}) };
      s.quality = raw.quality || s.quality;
      s.coins = raw.coins ?? s.coins;
    }
  } catch {
    /* erster Start */
  }

  const listeners = new Set();
  const xpNext = () => Math.round(140 * Math.pow(1.32, s.level - 1));
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify({
        level: s.level, xp: s.xp, coins: s.coins, stats: s.stats,
        areas: s.areas, look: s.look, quality: s.quality,
      }));
    } catch {
      /* privater Modus */
    }
  };
  const emit = () => {
    save();
    for (const fn of listeners) fn(api.data);
  };

  const unlockedOutfits = () => OUTFITS.map((o) => ({ ...o, locked: s.level < o.level }));
  const unlockedHairs = () => HAIRS.map((o) => ({ ...o, locked: s.level < o.level }));
  const unlockedAcc = () => ACCESSORIES.map((o) => ({ ...o, locked: s.level < o.level }));

  const achievementList = () => {
    const st = s.stats;
    const done = {
      firstBet: st.bets > 0,
      highRoller: (st.biggestWin || 0) >= 200,
      explorer: AREAS.every((a) => s.areas.includes(a)),
      taste: st.drinks > 0,
      poolShark: (st.potted || 0) > 0,
      bluff: s.areas.includes('poker'),
      streak: (st.bestStreak || 0) >= 3,
      diner: (st.dinner || 0) > 0,
      suite: (st.hotel || 0) > 0,
      skybar: (st.roof || 0) > 0,
    };
    return ACHIEVEMENTS.map((a) => ({ ...a, done: !!done[a.id] }));
  };

  const api = {
    get level() {
      return s.level;
    },
    get xp() {
      return s.xp;
    },
    get xpNext() {
      return xpNext();
    },
    get look() {
      return s.look;
    },
    get outfits() {
      return unlockedOutfits();
    },
    get hairs() {
      return unlockedHairs();
    },
    get accessories() {
      return unlockedAcc();
    },
    get achievements() {
      return achievementList();
    },
    get stats() {
      return s.stats;
    },
    get data() {
      return {
        level: s.level,
        xp: s.xp,
        xpNext: xpNext(),
        coins: s.coins,
        achievements: achievementList(),
        stats: s.stats,
        outfits: unlockedOutfits(),
        hairs: unlockedHairs(),
        accessories: unlockedAcc(),
        look: s.look,
      };
    },
    on(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    addXp(n, why = '') {
      s.xp += Math.max(0, Math.round(n));
      let leveled = false;
      while (s.xp >= xpNext()) {
        s.xp -= xpNext();
        s.level += 1;
        leveled = true;
      }
      emit();
      return { leveled, level: s.level, why };
    },
    stat(key, add = 1) {
      s.stats[key] = (s.stats[key] || 0) + add;
      if (key === 'wins') {
        s.stats.streak = (s.stats.streak || 0) + 1;
        s.stats.bestStreak = Math.max(s.stats.bestStreak || 0, s.stats.streak);
      }
      emit();
    },
    resetStreak() {
      s.stats.streak = 0;
      emit();
    },
    bigWin(amount) {
      s.stats.biggestWin = Math.max(s.stats.biggestWin || 0, amount);
      emit();
    },
    visitArea(id) {
      if (!id || s.areas.includes(id)) return false;
      s.areas.push(id);
      emit();
      return true;
    },
    setLook(look) {
      s.look = { ...s.look, ...look };
      emit();
    },
    setQuality(q) {
      s.quality = q;
      emit();
    },
    get quality() {
      return s.quality;
    },
    save,
  };

  return api;
}
