import { eur } from './props.js';

/* ------------------------------------------------------------------
   Die Bar: eine kurze Karte, gepfefferte Preise. Jedes Getränk wird
   bezahlt, landet als Glas in der Hand der Spielfigur und hinterlässt
   eine kleine Bemerkung.
------------------------------------------------------------------- */

export const DRINKS = [
  {
    id: 'champagne', name: 'Champagner', note: 'Dom Pérignon, Brut · im Kelch',
    price: 45, glass: 'flute', color: 0xf6dd9c,
    fizz: 'Der Korken knallt. Zwei Gäste drehen sich um — einer neidisch.',
  },
  {
    id: 'rose', name: 'Champagner Rosé', note: 'Laurent-Perrier · gut gekühlt',
    price: 58, glass: 'flute', color: 0xf2a8a4,
    fizz: 'Rosé im Kelch. Der Abend hat gerade offiziell begonnen.',
  },
  {
    id: 'white', name: 'Weißwein', note: 'Riesling, trocken · 0,15 l',
    price: 12, glass: 'wine', color: 0xe9e3ac,
    fizz: 'Säure, Kälte, ein Hauch von Pfirsich. Sehr vernünftig.',
  },
  {
    id: 'red', name: 'Rotwein', note: 'Bordeaux, Jahrgang 2016',
    price: 15, glass: 'wine', color: 0x5e101c,
    fizz: 'Schwer, dunkel, teuer im Nachgeschmack.',
  },
  {
    id: 'beer', name: 'Bier', note: 'Pils, vom Fass · 0,4 l',
    price: 8, glass: 'beer', color: 0xdca644,
    fizz: 'Schaumkrone bis zum Rand. Kein Kommentar nötig.',
  },
  {
    id: 'whisky', name: 'Whisky', note: 'Single Malt, 12 Jahre · pur',
    price: 16, glass: 'tumbler', color: 0xb3762a,
    fizz: 'Torfig, warm, ein bisschen zu gut.',
  },
  {
    id: 'whisky-ice', name: 'Whisky mit Eis', note: 'Single Malt, zwei große Würfel',
    price: 17, glass: 'tumbler', color: 0xc48f42,
    fizz: 'Die Würfel knacken. Luca nickt anerkennend.',
  },
  {
    id: 'rum', name: 'Rum', note: 'Jamaika, 8 Jahre · pur',
    price: 14, glass: 'tumbler', color: 0x7c3f12,
    fizz: 'Melasse und Karibik in einem Glas, mitten im Winter.',
  },
  {
    id: 'rum-cola', name: 'Rum mit Cola', note: 'Cuba Libre, mit Limette',
    price: 15, glass: 'tumbler', color: 0x36180a,
    fizz: 'Zucker, Kohlensäure, gefährlich trinkbar.',
  },
  {
    id: 'water', name: 'Wasser', note: 'Still, mit Eis und Zitrone',
    price: 5, glass: 'tumbler', color: 0xc3dbe0,
    fizz: 'Der Barkeeper sieht Sie an, als hätten Sie ihn beleidigt.',
  },
];

export function createBarUI({ listEl, store, audio, toast, onDrink }) {
  let ordered = 0;

  function render() {
    listEl.innerHTML = '';
    for (const d of DRINKS) {
      const row = document.createElement('div');
      row.className = 'drink-row';
      const info = document.createElement('div');
      info.className = 'drink-info';
      info.innerHTML = `<div class="lvl">${d.name}</div><div class="lim">${d.note}</div>`;
      const price = document.createElement('div');
      price.className = 'price';
      price.textContent = eur(d.price);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.textContent = 'Bestellen';
      b.disabled = store.s.balance < d.price;
      b.addEventListener('click', () => buy(d));
      row.append(info, price, b);
      listEl.appendChild(row);
    }
  }

  function buy(d) {
    if (store.s.balance < d.price) {
      toast('Dafür reicht das Guthaben nicht — die Bar kennt keine Kredite.');
      return;
    }
    store.add(-d.price);
    ordered++;
    audio?.chip?.();
    audio?.click?.();
    onDrink?.(d, ordered);
    render();
  }

  return {
    render,
    reset() {
      ordered = 0;
    },
  };
}
