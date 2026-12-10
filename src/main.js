import * as THREE from 'three';
import { createEngine, ndc } from './engine.js';
import { buildHall } from './hall.js';
import { createDirector, VIEWS } from './director.js';
import { createStore, START, MIN_BET, CHIPS, TIERS } from './state.js';
import { CHIP_COLORS, eur } from './props.js';
import { createAudio } from './audio.js';
import { createRoulette } from './games/roulette.js';
import { createBlackjack } from './games/blackjack.js';
import { createDice } from './games/dice.js';
import { createSlots } from './games/slots.js';
import { createWheel } from './games/wheel.js';
import { createBilliards } from './games/billiards.js';
import { createPoker } from './games/poker.js';
import { buildRooms } from './meshes/rooms.js';
import { buildNpcs } from './meshes/npcs.js';
import { buildUpper } from './meshes/upper.js';
import { buildStaff } from './meshes/staff.js';
import { buildRestaurant } from './meshes/restaurant.js';
import { buildHotel } from './meshes/hotel.js';
import { buildRoof } from './meshes/roof.js';
import { createAvatar } from './avatar.js';
import { createBarUI } from './bar.js';
import { createProgress } from './progress.js';
import { createSystemsUI } from './ui/systems.js';
import { createCharacterEditor } from './ui/editor.js';
import { createPerfMonitor } from './perf.js';

const HALL_BOUNDS = { x: 16.4, z: 13.4 };
const WING_BOUNDS = { x: 78, z: 62 };

function fadeTo(fn) {
  const f = el('fade');
  f.classList.add('on');
  setTimeout(() => {
    fn();
    setTimeout(() => f.classList.remove('on'), 150);
  }, 360);
}

const el = (id) => document.getElementById(id);
const stage = el('stage');

const engine = createEngine(stage);
const hall = buildHall(engine.scene);
const rooms = buildRooms(engine.scene);
const npcs = buildNpcs(engine.scene);
const upper = buildUpper(engine.scene);
const staff = buildStaff(engine.scene);
// Restaurant und Hotel liegen als eigene Räume weit ausserhalb der Halle in
// derselben Szene — so muss keine bestehende Wand geöffnet werden.
const resto = buildRestaurant(engine.scene);
const hotel = buildHotel(engine.scene);
const roof = buildRoof(engine.scene);

// Die Belichtung ist auf die grosse Halle ausgelegt: in den kleinen Räumen
// würden die vielen Punktlichter ausbrennen.
for (const wing of [resto.group, hotel.group, roof.group]) {
  wing?.traverse?.((o) => {
    if (o.isLight) o.intensity *= 0.55;
  });
}
const store = createStore(renderAccount);
const audio = createAudio();
const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
const director = createDirector({
  camera: engine.camera,
  cineEl: el('cine'),
  subEl: el('cine-sub'),
  reduced,
});

let chip = 25;
let active = null;
let sheetOpen = null;

/* ------------------------------------------------------------------ UI */
function renderAccount() {
  const s = store.s;
  const bal = el('balance');
  bal.textContent = eur(s.balance);
  bal.classList.toggle('neg', s.balance < 0);
  const delta = s.balance + stakeNow() - START;
  el('delta').textContent =
    delta === 0 ? 'Startkapital' : `${delta > 0 ? '+' : ''}${eur(delta)} seit Start`;
  el('delta').style.color = delta < 0 ? 'var(--bad)' : delta > 0 ? 'var(--good)' : '';
  const debt = el('debt');
  if (s.balance < 0 && store.limit > 0) {
    debt.hidden = false;
    debt.querySelector('i').style.width = `${Math.min(1, -s.balance / store.limit) * 100}%`;
    el('debt-t').textContent = `Im Minus: ${eur(-s.balance)} von ${eur(store.limit)}`;
  } else {
    debt.hidden = true;
  }
}

function stakeNow() {
  return active && active.stake ? active.stake() : 0;
}

let toastT = 0;
function toast(msg) {
  const t = el('toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 2200);
}

function setHint(text) {
  el('hint').textContent = text || '';
}

function setStake(v) {
  el('stake').textContent = eur(v);
  renderAccount();
}

let flashEl = null;
let flashT = 0;
/** Big win/lose card that rises over the table for a moment. */
function flash(big, small, kind = '') {
  if (!flashEl) {
    flashEl = document.createElement('div');
    flashEl.className = 'table-message';
    el('app').appendChild(flashEl);
  }
  flashEl.innerHTML = `<b>${big}</b><span>${small}</span>`;
  flashEl.dataset.kind = kind;
  flashEl.classList.add('on');
  clearTimeout(flashT);
  flashT = setTimeout(() => flashEl.classList.remove('on'), 2800);
}

function button(label, onClick, { primary = false, disabled = false, wide = false } = {}) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'btn' + (primary ? ' primary' : '');
  b.textContent = label;
  b.disabled = disabled;
  if (wide) b.style.minWidth = '124px';
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    audio.unlock();
    if (b.disabled) return;
    onClick(e);
  });
  return b;
}

/* chips ---------------------------------------------------------------- */
function buildChips() {
  const box = el('chips');
  box.innerHTML = '';
  for (const v of CHIPS) {
    const c = CHIP_COLORS[v];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.style.setProperty('--c', c.c);
    b.style.setProperty('--s', c.s);
    b.style.setProperty('--ct', c.ct);
    b.setAttribute('aria-label', `Jeton ${v} €`);
    b.dataset.v = v;
    const span = document.createElement('span');
    span.textContent = v >= 1000 ? '1k' : String(v);
    b.appendChild(span);
    b.setAttribute('aria-pressed', String(v === chip));
    b.addEventListener('click', () => selectChip(v));
    box.appendChild(b);
  }
  const all = document.createElement('button');
  all.type = 'button';
  all.className = 'chip allin';
  all.textContent = 'All in';
  all.addEventListener('click', () => {
    const room = store.room();
    if (room < MIN_BET) {
      toast('Kein Geld mehr für einen Einsatz');
      return;
    }
    chip = Math.max(MIN_BET, Math.floor(room));
    paintChips();
    audio.chip();
    toast(`All in: ${eur(chip)}`);
  });
  box.appendChild(all);
}

function selectChip(v) {
  chip = v;
  paintChips();
  audio.chip();
  active?.onChip?.(v);
}

function paintChips() {
  document.querySelectorAll('#chips .chip').forEach((b) => {
    if (b.dataset.v) b.setAttribute('aria-pressed', String(Number(b.dataset.v) === chip));
  });
}

/* --------------------------------------------------------------- tables */
const games = [];
const ctx = {
  scene: engine.scene,
  camera: engine.camera,
  renderer: engine.renderer,
  audio,
  store,
  actions: el('actions'),
  chip: () => chip,
  button,
  toast,
  flash,
  setHint,
  setStake,
  renderAccount,
  spend(v) {
    store.add(-v);
    progress.stat('bets');
  },
  win(v) {
    store.add(v);
    progress.stat('wins');
    progress.bigWin(v);
    progress.addXp(Math.max(2, Math.round(v / 20)));
  },
  afterRound() {
    store.bank(0);
    progress.stat('rounds');
    progress.addXp(4);
    if (!store.playable()) {
      setTimeout(showOver, 1600);
      return true;
    }
    return false;
  },
};

[createRoulette, createBlackjack, createDice, createSlots, createWheel].forEach((factory) => {
  games.push(factory(ctx));
});

// Billard und das geheime Pokerspiel stehen im Saal, nicht im Menü.
games.push(createBilliards(ctx), createPoker(ctx));

// Privé-Poker oben in der VIP-Lounge: gleicher Texas-Hold'em-Kern, eigener Tisch.
const VIP_ROOM = upper.vip;
const pokerVip = createPoker(ctx, {
  x: VIP_ROOM.table[0],
  z: VIP_ROOM.table[1] - 1.5,
  y: VIP_ROOM.room.y,
  topY: 0.745,
  bare: true,
  id: 'poker-vip',
  name: 'Privé-Poker · VIP',
  blurb: 'Texas Hold’em über den Dächern, drei Gegner, kein Limit. Nur für Mitglieder.',
  tagline: 'Oben, wo die Stadt durchs Glas schaut: eine Hand, die niemand sieht.',
});
// Die Lounge ist nur 3 m hoch — die Standardkamera des Pokers säße über der Decke.
pokerVip.camera.pos = [VIP_ROOM.table[0], VIP_ROOM.room.y + 2.02, VIP_ROOM.table[1] + 1.72];
pokerVip.camera.look = [VIP_ROOM.table[0], VIP_ROOM.room.y + 0.82, VIP_ROOM.table[1] - 0.25];
games.push(pokerVip);

// Die Automatenwand: neben dem Hauptgerät stehen drei weitere Maschinen.
const MACHINE_X = [9.6, 11.6, 13.6, 15.6];
['II', 'III', 'IV'].forEach((suffix, i) => {
  games.push(createSlots(ctx, { id: `slots${i + 2}`, name: `Spielautomat ${suffix}`, x: MACHINE_X[i + 1], z: -9.6, hidden: true }));
});

/* ---------------------------------------------------------------- menu */
function buildMenu() {
  const grid = el('table-grid');
  grid.innerHTML = '';
  games
    .filter((g) => !g.hidden)
    .forEach((g, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'table-card';
    card.innerHTML = `
      <span class="idx">${String(i + 1).padStart(2, '0')}</span>
      <h3>${g.name}</h3>
      <p>${g.blurb}</p>
      <span class="meta"><span>${g.meta?.[0] ?? ''}</span><span>${g.meta?.[1] ?? ''}</span></span>`;
    card.addEventListener('click', () => selectTable(g));
    grid.appendChild(card);
  });
}

function openSheet(node) {
  if (sheetOpen && sheetOpen !== node) sheetOpen.classList.add('hidden');
  sheetOpen = node;
  node.classList.remove('hidden');
  node.scrollTop = 0;
}

function closeSheets() {
  ['menu', 'shop', 'over', 'drinks', 'choice'].forEach((id) => el(id).classList.add('hidden'));
  sheetOpen = null;
}

/* --------------------------------------------------------- Servicekarte */
function openChoice({ kicker, title, sub, items }) {
  el('choice-kicker').textContent = kicker;
  el('choice-title').textContent = title;
  el('choice-sub').textContent = sub || '';
  const list = el('choice-list');
  list.textContent = '';
  for (const it of items) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'choice-row';
    const left = document.createElement('span');
    const name = document.createElement('b');
    name.textContent = it.label;
    left.appendChild(name);
    if (it.note) {
      const note = document.createElement('small');
      note.textContent = it.note;
      left.appendChild(note);
    }
    b.appendChild(left);
    if (it.price != null) {
      const p = document.createElement('span');
      p.className = 'choice-price';
      p.textContent = eur(it.price);
      b.appendChild(p);
    }
    b.disabled = !!it.disabled;
    b.addEventListener('click', () => {
      closeSheets();
      it.action?.();
    });
    list.appendChild(b);
  }
  openSheet(el('choice'));
  audio.click?.();
}

let selectedId = null;

let introToken = 0;

async function selectTable(game, opts = {}) {
  introToken++;
  returnWalk = !!opts.fromWalk;
  if (walking) {
    setWalking(false);
    director.syncFrom();
  }
  closeSheets();
  audio.unlock();
  selectedId = game.id;
  paintActions();
  await director.play(
    [{ pos: game.camera.pos, look: game.camera.look, fov: game.camera.fov, dur: 2.1, text: game.tagline }],
    { letterbox: false, lift: 0.08 }
  );
  active = game;
  game.enter?.();
  if (game.id) {
    if (progress.visitArea(game.id)) progress.addXp(20);
  }
  const betting = game.id !== 'billiards' && game.id !== 'poker';
  el('chips').hidden = !betting;
  const stakeBox = document.querySelector('.stake');
  if (stakeBox) stakeBox.hidden = !betting;
  el('hud').classList.remove('hidden');
  setHint(game.hint ?? '');
  setStake(0);
  renderActions();
}

function renderActions() {
  if (!active) return;
  active.renderActions?.(el('actions'));
  paintActions();
}

function paintActions() {
  if (active) active.stake && setStake(active.stake());
}

function goMenu() {
  if (director.busy) return;
  active?.leave?.();
  active = null;
  returnWalk = false;
  setWalking(false);
  el('actions').innerHTML = '';
  setHint('');
  setStake(0);
  openSheet(el('menu'));
  director.goTo(VIEWS.menu, 1.5);
  audio.click?.();
}

/* ----------------------------------------------------------- credit shop */
function buildShop() {
  const list = el('credit-list');
  list.innerHTML = '';
  TIERS.forEach((t, i) => {
    const row = document.createElement('div');
    row.className = 'credit-row' + (i === store.s.tier ? ' on' : '');
    const owned = i <= store.s.tier;
    row.innerHTML = `
      <div>
        <div class="lvl">${t.name}</div>
        <div class="lim">${t.note}</div>
      </div>
      <div class="price">${i === 0 ? '—' : eur(t.price)}</div>`;
    if (owned) {
      const s = document.createElement('span');
      s.className = 'state';
      s.textContent = i === store.s.tier ? 'Aktiv' : 'Gekauft';
      row.appendChild(s);
    } else {
      const b = button(i === store.s.tier + 1 ? 'Kaufen' : 'Gesperrt', () => {
        if (store.buyTier(i)) {
          audio.win(true);
          toast(`${t.name} freigeschaltet — Rahmen ${eur(t.limit)}`);
          buildShop();
          renderAccount();
        } else {
          toast('Nicht genug Guthaben für diese Stufe');
        }
      }, { primary: i === store.s.tier + 1, disabled: i !== store.s.tier + 1 || store.s.balance < t.price });
      row.appendChild(b);
    }
    list.appendChild(row);
  });
}

/* ------------------------------------------------------------- game over */
function showOver() {
  if (store.s.over) return;
  store.s.over = true;
  store.save();
  audio.lose();
  const s = store.s;
  el('over-sub').textContent =
    `Ihr Kreditrahmen ist erschöpft. Sie können sich den kleinsten Einsatz (${eur(MIN_BET)}) nicht mehr leisten.`;
  el('over-stats').innerHTML = `
    <div><dt>Kontostand</dt><dd>${eur(s.balance)}</dd></div>
    <div><dt>Runden</dt><dd>${s.rounds}</dd></div>
    <div><dt>Höchststand</dt><dd>${eur(s.hi)}</dd></div>
    <div><dt>Verlust</dt><dd>${eur(Math.max(0, START - s.balance))}</dd></div>`;
  openSheet(el('over'));
  director.goTo(VIEWS.menu, 2.4);
}

/* ------------------------------------------------------------- walking */
const avatar = createAvatar({
  scene: engine.scene,
  camera: engine.camera,
  host: stage,
  bounds: { x: 16.4, z: 13.4 },
});

avatar.setFloors({ zones: upper.zones, ramps: upper.ramps });

const ALL_COLLIDERS = [
  ...rooms.colliders,
  ...upper.colliders,
  ...resto.colliders,
  ...hotel.colliders,
  ...roof.colliders,
  { x0: -2.7, x1: 2.7, z0: -1.0, z1: 4.2 }, // Roulette
  { x0: -8.3, x1: -3.9, z0: -0.7, z1: 2.7 }, // Blackjack
  { x0: 3.9, x1: 8.3, z0: -0.7, z1: 2.7 }, // Sic Bo
  { x0: -13.5, x1: -9.7, z0: -11.3, z1: -7.5 }, // Glücksrad
  { x0: -5.3, x1: 5.3, z0: -13.0, z1: -11.5 }, // Bar
  { x0: -7.1, x1: -3.3, z0: -7.8, z1: -5.0 }, // Billard
  { x0: -15.3, x1: -12.7, z0: 7.7, z1: 10.3 }, // Pokertisch
  ...MACHINE_X.map((x) => ({ x0: x - 0.72, x1: x + 0.72, z0: -10.3, z1: -8.9 })),
];

avatar.setColliders(ALL_COLLIDERS);

// Das Samtseil vor der VIP-Lounge fällt ab Level 3.
let gateOpen = null;
function refreshGate() {
  if (typeof progress === 'undefined') return;
  const open = progress.level >= 3;
  if (open === gateOpen) return;
  gateOpen = open;
  avatar.setColliders(open ? ALL_COLLIDERS.filter((c) => !c.vipGate) : ALL_COLLIDERS);
}

let walking = false;
let walkedOnce = false;
let returnWalk = false;
let spot = null;

const interactables = [];
function addSpot(pos, radius, label, action, level = 0) {
  interactables.push({ pos: new THREE.Vector3(pos[0], 0, pos[1]), radius, label, action, level });
}
// Für Figuren, die laufen: der Punkt wandert mit.
function addDynamicSpot(actor, label, action, level = 0) {
  interactables.push({ pos: new THREE.Vector3(actor.pos.x, 0, actor.pos.z), dynamic: actor, radius: actor.radius, label, action, level });
}

// Wo man vor welchem Tisch steht (x/z). Ohne Eintrag wird der Kamerastandort genutzt.
const STAND = {
  poker: [-14.0, 7.25],
  billiards: [-5.2, -4.2],
  roulette: [0, 4.35],
  blackjack: [-6.1, 3.5],
  dice: [6.1, 3.5],
  slots: [11.6, -7.2],
  slots2: [9.6, -7.2],
  slots3: [13.6, -7.2],
  slots4: [15.6, -7.2],
  wheel: [-11.6, -6.6],
};

for (const g of games) {
  if (!g.camera || g.id === 'poker-vip') continue;
  let at = STAND[g.id];
  if (!at) {
    const [cx, , cz] = g.camera.pos;
    at = [cx, cz + 0.6];
  }
  addSpot(at, 2.0, g.name, () => selectTable(g, { fromWalk: true }));
}
addSpot([0, -10.2], 2.4, 'Zur Bar', openDrinks);
addSpot([15.6, 0.0], 1.9, 'Aufzug', () => {
  const up = avatar.floor > 2;
  avatar.teleport(15.6, 0.4, up ? 0 : 4.1);
  audio.elevator?.();
  toast(up ? 'Erdgeschoss' : 'Galerie · VIP-Lounge');
});
for (const n of npcs.list) {
  addSpot([n.pos.x, n.pos.z], n.radius, n.name, () => talk(n));
}
for (const s of staff.list) {
  addDynamicSpot(s, s.name, () => talk(s));
}

/* ------------------------------------------------ Restaurant & Hotel */
function goRestaurant() {
  fadeTo(() => {
    avatar.teleport(59.3, 8.2);
    avatar.setBounds(WING_BOUNDS);
    ui.setArea('Restaurant · Le Cercle');
    audio.door?.();
  });
}
function goHotel() {
  fadeTo(() => {
    avatar.teleport(60, 18.9);
    avatar.setBounds(WING_BOUNDS);
    ui.setArea('Hotel · Réception');
    audio.door?.();
  });
}
function goHall(x = 7.2, z = -10.2) {
  fadeTo(() => {
    avatar.teleport(x, z);
    avatar.setBounds(HALL_BOUNDS);
    ui.setArea('Haupthalle');
    audio.door?.();
  });
}

addSpot([7.2, -10.6], 1.9, 'Restaurant · Le Cercle', goRestaurant);
addSpot([-3.2, 11.2], 1.9, 'Hotel · Réception', goHotel);

function dineIn(label, price, xp, note) {
  if (!store.can(price)) {
    toast('Dafür reicht das Guthaben nicht.');
    return;
  }
  store.add(-price);
  progress.addXp(xp);
  progress.stat('dinner');
  progress.visitArea('restaurant');
  avatar.giveGlass('wine', 0x6d0f1c);
  audio.chipStack?.();
  toast(note);
  renderAccount();
}

for (const s of resto.spots) {
  if (s.kind === 'exit') addSpot(s.pos, 1.5, 'Zum Casino', () => goHall(7.2, -10.2));
  else if (s.kind === 'table') addSpot(s.pos, 1.25, `${s.label} · Menü 65 €`, () => dineIn(s.label, 65, 10, 'Drei Gänge, eine Flasche, ein guter Abend.'));
  else if (s.kind === 'bar') addSpot(s.pos, 1.6, 'Bar · Apéritif 18 €', () => dineIn('Apéritif', 18, 4, 'Ein Negroni, eiskalt gerührt.'));
  else if (s.kind === 'pass') addSpot(s.pos, 1.5, 'Küche · Degustation 34 €', () => dineIn('Degustation', 34, 6, 'Vom Pass, noch heiss.'));
}

const bookedRooms = new Set();
function bookRoom(r) {
  if (bookedRooms.has(r.id)) return;
  if (!store.can(r.price)) {
    toast('Dieses Zimmer liegt über Ihrem Rahmen.');
    return;
  }
  store.add(-r.price);
  bookedRooms.add(r.id);
  progress.addXp(30);
  progress.stat('hotel');
  progress.visitArea(r.id === '103' ? 'suite' : 'hotel');
  audio.win?.();
  renderAccount();
  toast(`Zimmer ${r.id} gebucht — ${r.name}.`);
}

function openRooms() {
  openChoice({
    kicker: 'Réception',
    title: 'Zimmer wählen',
    sub: 'Die Rechnung läuft über Ihr Spielkonto. Der Schlüssel liegt danach an der Rezeption.',
    items: hotel.rooms.map((r) => ({
      label: `Zimmer ${r.id} · ${r.name}`,
      note: bookedRooms.has(r.id) ? 'Gebucht — der Schlüssel ist da' : 'Noch frei',
      price: bookedRooms.has(r.id) ? null : r.price,
      disabled: bookedRooms.has(r.id) || !store.can(r.price),
      action: () => bookRoom(r),
    })),
  });
}

addSpot(hotel.reception, 2.2, 'Rezeption · Zimmer buchen', openRooms);
for (const spot of hotel.spots) {
  if (spot.kind === 'room') {
    addSpot(spot.pos, 1.5, `Zimmer ${spot.id}`, () => {
      if (!bookedRooms.has(spot.id)) {
        openRooms();
        return;
      }
      progress.addXp(6);
      progress.stat('nacht');
      toast(`Zimmer ${spot.id} — der Schlüssel passt.`);
    });
  } else if (spot.kind === 'exit') {
    addSpot(spot.pos, 1.5, 'Zum Casino', () => goHall(-3.2, 11.2));
  }
}

/* ------------------------------------------------ Dachterrasse */
// Die Einführung läuft nur beim ersten Besuch, danach steht der Aufzug still.
const ROOF_SEEN_KEY = 'casino-roof-intro-v1';
let roofIntroSeen = false;
try {
  roofIntroSeen = localStorage.getItem(ROOF_SEEN_KEY) === '1';
} catch {
  /* privater Modus */
}

function roofIntro() {
  setWalking(false);
  el('hud').classList.add('hidden'); // Jetonleiste stört die Kamerafahrt
  director.snap({ pos: [60, 1.7, 45.6], look: [60, 1.5, 50.4], fov: 58 });
  return director.play(VIEWS.roof, { letterbox: true }).then(() => {
    try {
      localStorage.setItem(ROOF_SEEN_KEY, '1');
    } catch {
      /* privater Modus */
    }
    roofIntroSeen = true;
    setWalking(true);
    avatar.setYaw(0.16);
    progress.addXp(25);
    toast('Skybar 360 — 42. Etage. Die Nacht gehört Ihnen.');
  });
}

function goRoof() {
  fadeTo(() => {
    avatar.teleport(60, 45.9);
    avatar.setBounds(WING_BOUNDS);
    ui.setArea('Skybar · Dachterrasse');
    audio.door?.();
    if (!roofIntroSeen) roofIntro();
  });
}
function leaveRoof() {
  fadeTo(() => {
    avatar.teleport(64.4, 19.6);
    avatar.setBounds(WING_BOUNDS);
    ui.setArea('Hotel · Réception');
    audio.door?.();
  });
}

addSpot([65.4, 19.6], 1.7, 'Aufzug · Skybar 360', goRoof);

function skyDrink() {
  if (!store.can(22)) {
    toast('Dafür reicht das Guthaben nicht.');
    return;
  }
  store.add(-22);
  progress.addXp(6);
  progress.stat('drinks');
  avatar.giveGlass('cocktail', 0xd88b3a);
  toast('Ein Signature-Cocktail, 42. Etage.');
  renderAccount();
}

for (const s of roof.spots) {
  if (s.kind === 'bar') addSpot(s.pos, 1.5, 'Skybar · Cocktail 22 €', skyDrink);
  else if (s.kind === 'fire') {
    addSpot(s.pos, 1.35, 'Am Feuer wärmen', () => {
      progress.addXp(8);
      progress.stat('fire');
      toast('Das Feuer knistert. Der Abend wird lang.');
    });
  } else if (s.kind === 'view') {
    addSpot(s.pos, 1.55, 'Auf die Stadt anstoßen', () => {
      avatar.giveGlass('champagne', 0xf0e0b0);
      progress.addXp(20);
      progress.stat('roof');
      progress.visitArea('roof');
      toast('Champagner, 42. Etage, die halbe Stadt unter Ihnen.');
    });
  } else if (s.kind === 'exit') addSpot(s.pos, 1.45, 'Zum Hotel', leaveRoof);
}

/* ------------------------------------------------ Aufträge */
const MISSION_KEY = 'casino-missions-v1';
const MISSIONS = [
  {
    id: 'abend',
    title: 'Der erste Abend',
    reward: 300,
    xp: 150,
    steps: [
      { label: 'Spielen Sie eine Runde an einem Tisch', check: () => (progress.stats.bets || 0) >= 1 },
      { label: 'Trinken Sie etwas an der Bar', check: () => (progress.stats.drinks || 0) >= 1 },
      { label: 'Essen Sie im Restaurant zu Abend', check: () => (progress.stats.dinner || 0) >= 1 },
      { label: 'Buchen Sie ein Zimmer an der Réception', check: () => (progress.stats.hotel || 0) >= 1 },
      { label: 'Stoßen Sie auf der Dachterrasse an', check: () => (progress.stats.roof || 0) >= 1 },
    ],
  },
  {
    id: 'serie',
    title: 'Die Serie',
    reward: 500,
    xp: 220,
    steps: [{ label: 'Gewinnen Sie drei Runden in Folge', check: () => (progress.stats.bestStreak || 0) >= 3 }],
  },
  {
    id: 'gross',
    title: 'Der große Abend',
    reward: 700,
    xp: 260,
    steps: [{ label: 'Gewinnen Sie 500 € in einer Runde', check: () => (progress.stats.biggestWin || 0) >= 500 }],
  },
  {
    id: 'hoch',
    title: 'Der hohe Tisch',
    reward: 900,
    xp: 320,
    steps: [{ label: 'Erreichen Sie Level 5', check: () => progress.level >= 5 }],
  },
];

const missionState = { i: 0, s: 0 };
try {
  const raw = localStorage.getItem(MISSION_KEY);
  if (raw) {
    const v = JSON.parse(raw);
    missionState.i = Math.min(MISSIONS.length, Math.max(0, v.i | 0));
    missionState.s = Math.max(0, v.s | 0);
  }
} catch {
  /* frischer Start */
}
function saveMissions() {
  try {
    localStorage.setItem(MISSION_KEY, JSON.stringify(missionState));
  } catch {
    /* Speicher voll — der Auftrag läuft trotzdem weiter */
  }
}

function renderMission() {
  const card = el('mission');
  const m = MISSIONS[missionState.i];
  if (!m) {
    card.classList.add('empty');
    return;
  }
  card.classList.remove('empty');
  const step = m.steps[missionState.s];
  el('mission-title').textContent = `Auftrag ${missionState.i + 1}/${MISSIONS.length} · ${m.title}`;
  el('mission-step').textContent = step ? step.label : 'Belohnung wird ausgezahlt';
  el('mission-count').textContent = `${missionState.s}/${m.steps.length}`;
  el('mission-bar').style.width = `${Math.round((missionState.s / m.steps.length) * 100)}%`;
}

let checkingMissions = false;
function tickMissions() {
  if (checkingMissions) return;
  checkingMissions = true;
  try {
    for (let guard = 0; guard < 16; guard += 1) {
      const m = MISSIONS[missionState.i];
      if (!m) break;
      const step = m.steps[missionState.s];
      if (!step || !step.check()) break;
      missionState.s += 1;
      if (missionState.s < m.steps.length) {
        toast(`Erledigt: ${step.label}`);
        progress.addXp(40);
      } else {
        store.add(m.reward);
        progress.addXp(m.xp);
        toast(`Auftrag erfüllt: ${m.title} · +${m.reward} €`);
        audio.win?.();
        renderAccount();
        missionState.i += 1;
        missionState.s = 0;
      }
      saveMissions();
    }
  } finally {
    checkingMissions = false;
  }
  renderMission();
}

const missions = {
  get state() {
    return { ...missionState };
  },
  get list() {
    return MISSIONS;
  },
  tick: tickMissions,
  render: renderMission,
};
// Der Fortschritt existiert erst weiter unten in dieser Datei — hier darf noch
// nichts abonniert werden. Verdrahtung passiert kurz vor boot().

el('choice-close').addEventListener('click', () => closeSheets());

// VIP-Lounge: Privé-Poker und Champagner, nur oben erreichbar.
const VIP = upper.vip;
addSpot([VIP.table[0], VIP.table[1]], 1.8, 'Privé-Poker', () => selectTable(pokerVip, { fromWalk: true }), 1);
addSpot([VIP.service[0], VIP.service[1]], 1.8, 'Champagner · 50 €', () => {
  if (!store.can(50)) {
    toast('Für den Champagner fehlt das Guthaben.');
    return;
  }
  store.add(-50);
  avatar.giveGlass('flute', 0xf7e6bb);
  progress.addXp(12);
  progress.stat('champagner');
  toast('Dom Pérignon, gekühlt auf 8 °C — serviert.');
  audio.chipStack?.();
  renderAccount();
}, 1);

const progress = createProgress();

const ui = createSystemsUI({
  mount: el('app'),
  progress,
  actions: {
    setQuality(q) {
      engine.setQuality(q);
      progress.setQuality(q);
    },
    setVolume(bus, v) {
      audio.setBus?.(bus, v);
    },
    applyLook(look) {
      avatar.applyLook(look);
      progress.setLook(look);
    },
    togglePhoto(on) {
      setPhoto(on);
    },
    teleport(id) {
      goMenu();
      const g = games.find((x) => x.id === id);
      if (g) selectTable(g);
    },
  },
  state: {
    getPlayerPos: () => avatar.pos,
    getYaw: () => avatar.yaw,
    getZone: () => zoneAt(avatar.pos.x, avatar.pos.z).id,
  },
});

engine.setQuality(progress.quality);

/* ------------------------------------------------------- Charakterbild */
const LOOK_KEY = 'casino-look-v2';
function loadLook() {
  try {
    return JSON.parse(localStorage.getItem(LOOK_KEY) || '{}') || {};
  } catch {
    return {};
  }
}
const savedLook = loadLook();
const look = {
  height: 1,
  build: 1,
  shoulders: 1,
  headW: 1,
  jaw: 1,
  nose: 1,
  skin: '#d9a789',
  hairColor: '#1a1210',
  outfit: '#101725',
  accessory: 'keiner',
  beard: 'keiner',
  beardColor: '#1a1210',
  ...progress.look,
  ...savedLook,
};
if (look.suit && !look.outfit) look.outfit = look.suit;

const editor = createCharacterEditor({
  mount: el('app'),
  look,
  onChange(next) {
    Object.assign(look, next);
    avatar.applyLook(look);
    try {
      localStorage.setItem(LOOK_KEY, JSON.stringify(look));
    } catch {
      /* privater Modus */
    }
  },
});

avatar.applyLook(look);

// K öffnet den Charaktereditor (nur im Laufmodus, sonst gibt es nichts zu sehen).
window.addEventListener('keydown', (e) => {
  if (!walking || sheetOpen || director.busy) return;
  if (e.key === 'k' || e.key === 'K') {
    e.preventDefault();
    editor.toggle();
  }
});

const perf = createPerfMonitor({
  renderer: engine.renderer,
  composer: engine.composer,
  baseRatio: engine.renderer.getPixelRatio(),
  mount: el('app'),
});
avatar.onStep = () => audio.footstep?.('carpet');

/* Welcher Bereich des Casinos gerade betreten ist. */
function zoneAt(x, z) {
  if (x > 45) {
    if (z > 43) return { id: 'roof', label: 'Skybar · Dachterrasse' };
    return z > 12 ? { id: 'hotel', label: 'Hotel · Réception' } : { id: 'restaurant', label: 'Restaurant · Le Cercle' };
  }
  if (avatar.floor > 2) {
    if (x < -12.8 && z > -6.2 && z < 2) return { id: 'vip', label: 'VIP · Privé' };
    return { id: 'galerie', label: 'Galerie' };
  }
  if (x > 12.2 && x < 16.8 && z > 6.2) return x < 14.5 ? { id: 'damen', label: 'Damen' } : { id: 'herren', label: 'Herren' };
  if (x < -11.6 && x > -16.8 && z > 6.2) return { id: 'staff', label: 'Staff Only' };
  if (z < -10.4) return { id: 'bar', label: 'Bar' };
  if (x > 8.4 && z < -8) return { id: 'slots', label: 'Automaten' };
  if (x < -9.2 && z < -7.4) return { id: 'wheel', label: 'Glücksrad' };
  if (x > -7.6 && x < -2.8 && z > -8.2 && z < -4.8) return { id: 'billiards', label: 'Billard' };
  if (Math.abs(x) < 3.2 && z > -1.2 && z < 4.6) return { id: 'roulette', label: 'Roulette' };
  if (x > -8.4 && x < -3.8 && z > -1.2 && z < 3) return { id: 'blackjack', label: 'Blackjack' };
  if (x > 3.8 && x < 8.4 && z > -1.2 && z < 3) return { id: 'dice', label: 'Sic Bo' };
  return { id: 'halle', label: 'Haupthalle' };
}

let zone = 'halle';
function trackZone() {
  const z = zoneAt(avatar.pos.x, avatar.pos.z);
  if (z.id === zone) return;
  zone = z.id;
  if (progress.visitArea(z.id)) progress.addXp(15);
  ui.setArea(z.label);
}

function setPhoto(on) {
  el('app').classList.toggle('photo', on);
  if (on) el('walk-hud').classList.add('hidden');
  else if (walking) el('walk-hud').classList.remove('hidden');
}

const barUI = createBarUI({
  listEl: el('drink-list'),
  store,
  audio,
  toast,
  onDrink(d) {
    avatar.giveGlass(d.glass, d.color);
    toast(`${d.name} · ${eur(d.price)} — ${d.fizz}`);
    progress.stat('drinks');
    progress.addXp(5);
    progress.visitArea('bar');
    renderAccount();
  },
});

function openDrinks() {
  barUI.render();
  openSheet(el('drinks'));
  audio.click?.();
}

let bubbleT = 0;
const talked = new Map();
function talk(npc) {
  const count = (talked.get(npc.id) || 0) + 1;
  talked.set(npc.id, count);
  npc.say?.();
  const line = count > 1 && npc.react ? npc.react() : npc.line();
  const b = el('bubble');
  b.innerHTML = `<b>${npc.name}</b>${line}`;
  b.classList.add('on');
  clearTimeout(bubbleT);
  bubbleT = setTimeout(() => b.classList.remove('on'), 6500);
  audio.click?.();
}

function updatePrompt() {
  let best = null;
  let bd = Infinity;
  const lvl = avatar.floor > 2 ? 1 : 0;
  for (const it of interactables) {
    if ((it.level ?? 0) !== lvl) continue;
    if (it.dynamic) {
      it.pos.x = it.dynamic.pos.x;
      it.pos.z = it.dynamic.pos.z;
    }
    const d = (it.pos.x - avatar.pos.x) ** 2 + (it.pos.z - avatar.pos.z) ** 2;
    if (d < it.radius * it.radius && d < bd) {
      bd = d;
      best = it;
    }
  }
  if (best === spot) return;
  spot = best;
  const p = el('prompt');
  if (best) {
    el('prompt-label').textContent = best.label;
    p.classList.remove('hidden');
    requestAnimationFrame(() => p.classList.add('on'));
  } else {
    p.classList.remove('on');
    p.classList.add('hidden');
  }
}

function useNearest() {
  if (!walking || !spot) return;
  audio.click?.();
  spot.action();
}

function setWalking(on) {
  if (walking === on) return;
  walking = on;
  el('app').classList.toggle('walking', on);
  el('walk-hud').classList.toggle('hidden', !on);
  el('btn-walk').setAttribute('aria-pressed', String(on));
  if (on) {
    closeSheets();
    active = null;
    returnWalk = false;
    el('actions').innerHTML = '';
    el('hud').classList.remove('hidden');
    setHint('');
    setStake(0);
    avatar.enable(walkedOnce ? [avatar.pos.x, avatar.pos.z] : [0, 9.2]);
    walkedOnce = true;
    spot = null;
    zone = 'halle';
    ui.setWalkMode(true);
    trackZone();
    audio.click?.();
  } else {
    avatar.disable();
    avatar.stand();
    ui.setWalkMode(false);
    el('prompt').classList.remove('on');
    el('prompt').classList.add('hidden');
    el('bubble').classList.remove('on');
    spot = null;
  }
}

function backToWalk() {
  active?.leave?.();
  active = null;
  el('actions').innerHTML = '';
  setStake(0);
  setWalking(true);
}

/* --------------------------------------------------------------- wiring */
function boot() {
  buildChips();
  buildMenu();
  renderAccount();
  director.snap(VIEWS.menu);

  el('btn-menu').addEventListener('click', () => {
    audio.click?.();
    goMenu();
  });
  el('menu-shop').addEventListener('click', () => {
    buildShop();
    openSheet(el('shop'));
  });
  el('shop-close').addEventListener('click', () => {
    openSheet(el('menu'));
  });
  el('menu-replay').addEventListener('click', () => {
    closeSheets();
    playIntro();
  });
  el('menu-reset').addEventListener('click', () => {
    const b = el('menu-reset');
    if (b.dataset.arm === '1') {
      store.reset();
      games.forEach((g) => g.reset?.());
      b.dataset.arm = '';
      b.textContent = 'Spiel zurücksetzen';
      audio.win();
      renderAccount();
      toast(`Neu gestartet mit ${eur(START)}`);
      openSheet(el('menu'));
    } else {
      b.dataset.arm = '1';
      b.textContent = 'Wirklich? Nochmal klicken';
      setTimeout(() => {
        b.dataset.arm = '';
        b.textContent = 'Spiel zurücksetzen';
      }, 3500);
    }
  });
  el('btn-walk').addEventListener('click', () => setWalking(!walking));
  el('menu-walk').addEventListener('click', () => {
    closeSheets();
    setWalking(true);
  });
  el('prompt').addEventListener('click', (e) => {
    e.stopPropagation();
    useNearest();
  });
  el('drinks-close').addEventListener('click', () => closeSheets());

  el('over-btn').addEventListener('click', () => {
    store.reset();
    games.forEach((g) => g.reset?.());
    closeSheets();
    renderAccount();
    active = null;
    director.goTo(VIEWS.menu, 1.2);
    openSheet(el('menu'));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (director.busy) director.skip();
      else if (sheetOpen && sheetOpen.id !== 'over') {
        if (walking) closeSheets();
        else goMenu();
      } else if (active && returnWalk) backToWalk();
      else if (walking) ui.open('settings');
    }
    if (e.key === ' ' && director.busy) {
      e.preventDefault();
      director.skip();
    }
    if ((e.key === 'e' || e.key === 'E') && walking) {
      e.preventDefault();
      useNearest();
    }
    if ((e.key === 'c' || e.key === 'C') && walking) {
      const v = avatar.toggleView();
      toast(v === 'first' ? 'Erste Person' : 'Dritte Person');
    }
    if ((e.key === 'f' || e.key === 'F') && walking && !sheetOpen) {
      if (avatar.sitting) avatar.stand();
      else avatar.sit();
    }
    if (e.key === ' ' && walking && !director.busy) {
      e.preventDefault();
      avatar.jump();
    }
    if ((e.key === 'f' || e.key === 'F') && !walking && !sheetOpen && !director.busy) setWalking(true);
    // M, P und I gehören der UI (Karte, Profil, Inventar).
  });

  stage.addEventListener('pointerdown', onPointerDown);
  stage.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerdown', (e) => {
    audio.unlock();
    if (director.busy && !e.target.closest('button')) director.skip();
  }, { capture: true });

  const loader = el('loader');
  el('loader-bar').style.width = '100%';
  el('loader-text').textContent = 'Tische werden gedeckt …';
  setTimeout(() => {
    loader.classList.add('gone');
    setTimeout(() => loader.remove(), 1100);
    if (store.s.over) {
      showOver();
      openSheet(el('menu'));
    } else {
      playIntro();
    }
  }, 420);

  requestAnimationFrame(frame);
}

async function playIntro() {
  if (active) return;
  const token = ++introToken;
  closeSheets();
  el('hud').classList.add('hidden');
  await director.play(VIEWS.intro, { letterbox: true });
  if (token === introToken) openSheet(el('menu'));
}

function onPointerDown(e) {
  if (walking) return; // im Laufmodus steuert der Avatar Kamera und Figur
  if (director.busy) {
    director.skip();
    return;
  }
  if (sheetOpen || !active?.onPointer) return;
  engine.pointer.copy(ndc(e));
  engine.raycaster.setFromCamera(engine.pointer, engine.camera);
  active.onPointer(engine.raycaster, e);
}

let lastHover = 0;
function onPointerMove(e) {
  if (!active?.hover || director.busy || sheetOpen) return;
  const now = performance.now();
  if (now - lastHover < 60) return;
  lastHover = now;
  engine.pointer.copy(ndc(e));
  engine.raycaster.setFromCamera(engine.pointer, engine.camera);
  stage.style.cursor = active.hover(engine.raycaster) ? 'pointer' : 'default';
}

/* ----------------------------------------------------------------- loop */
let last = performance.now();
let acc = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  acc += dt;

  if (walking) {
    avatar.update(dt, acc);
    updatePrompt();
    trackZone();
    audio.setListener?.(engine.camera.position, avatar.yaw);
  } else {
    director.update(dt);
  }
  npcs.update(dt, acc, avatar.pos);
  staff.update?.(dt, acc, avatar.pos);
  perf.update?.(dt, performance.now());
  refreshGate();
  upper.update?.(dt);
  resto.update?.(dt, acc);
  hotel.update?.(dt, acc);
  roof.update?.(dt, acc);
  ui.update?.(dt);
  for (const g of games) g.update?.(dt, acc);

  engine.render();
  requestAnimationFrame(frame);
}

progress.on(() => tickMissions());
renderMission();
tickMissions();

boot();

// expose a couple of handles for debugging in the console
window.__casino = { store, games, director, engine, selectTable, avatar, npcs, rooms, setWalking, upper, missions, roof };
