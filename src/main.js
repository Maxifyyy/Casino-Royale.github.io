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

const el = (id) => document.getElementById(id);
const stage = el('stage');

const engine = createEngine(stage);
const hall = buildHall(engine.scene);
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
  },
  win(v) {
    store.add(v);
  },
  afterRound() {
    store.bank(0);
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

/* ---------------------------------------------------------------- menu */
function buildMenu() {
  const grid = el('table-grid');
  grid.innerHTML = '';
  games.forEach((g, i) => {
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
  ['menu', 'shop', 'over'].forEach((id) => el(id).classList.add('hidden'));
  sheetOpen = null;
}

let selectedId = null;

let introToken = 0;

async function selectTable(game) {
  introToken++;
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
  active = null;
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
      else if (sheetOpen && sheetOpen.id !== 'over') goMenu();
    }
    if (e.key === ' ' && director.busy) {
      e.preventDefault();
      director.skip();
    }
    if ((e.key === 'm' || e.key === 'M') && !sheetOpen) goMenu();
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

  director.update(dt);
  for (const g of games) g.update?.(dt, acc);

  engine.render();
  requestAnimationFrame(frame);
}

boot();

// expose a couple of handles for debugging in the console
window.__casino = { store, games, director, engine, selectTable };
