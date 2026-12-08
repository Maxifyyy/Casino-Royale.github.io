/* ==================================================================
   Royal Casino — Charaktereditor

   Eigenständiges Overlay mit Reglern für Körper und Gesicht, Farben für
   Haut, Haar und Anzug sowie Accessoire- und Bartauswahl. Das Modul
   kennt die Spielfigur nicht: es hält nur den Look und meldet jede
   Änderung über onChange nach außen.

   API:
     createCharacterEditor({ mount, look, onChange, onClose })
       → { open(nextLook?), close(), toggle(), isOpen(), getLook(), destroy() }
================================================================== */

import './editor.css';

export const CHARACTER_DEFAULTS = {
  height: 1.0,
  build: 1.0,
  shoulders: 1.0,
  headW: 1.0,
  jaw: 1.0,
  nose: 1.0,
  skin: '#d9a789',
  hairColor: '#1a1210',
  outfit: '#101725',
  accessory: 'brille',
  beard: 'keiner',
  beardColor: '#1a1210',
};

const SKINS = ['#f2d3b6', '#e6bd9a', '#d9a789', '#b9825e', '#8e5c3c', '#5f3a25'];
const HAIRS = ['#1a1210', '#2b1d14', '#4a2f1c', '#7a4a24', '#b0793c', '#d9c29a', '#8c8c8c', '#5b2a3a'];
const OUTFITS = ['#101725', '#0f1f2c', '#1c2233', '#241a2e', '#2a0f12', '#101410', '#3b2f22', '#1b1b1b'];
const ACCESSORIES = [
  ['keiner', 'Keiner'],
  ['brille', 'Brille'],
  ['uhr', 'Uhr'],
];
const BEARDS = [
  ['keiner', 'Keiner'],
  ['dreitagebart', 'Dreitagebart'],
  ['vollbart', 'Vollbart'],
];

const SLIDERS = [
  { key: 'height', label: 'Körpergröße', min: 0.92, max: 1.1, step: 0.01, sec: 'body' },
  { key: 'build', label: 'Statur', min: 0.85, max: 1.25, step: 0.01, sec: 'body' },
  { key: 'shoulders', label: 'Schulterbreite', min: 0.88, max: 1.22, step: 0.01, sec: 'body' },
  { key: 'headW', label: 'Kopfbreite', min: 0.9, max: 1.1, step: 0.005, sec: 'face' },
  { key: 'jaw', label: 'Kiefer', min: 0.8, max: 1.25, step: 0.01, sec: 'face' },
  { key: 'nose', label: 'Nase', min: 0.75, max: 1.35, step: 0.01, sec: 'face' },
];

const FOCUSABLE = 'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const skeleton = () => `
  <div class="rc-backdrop" data-close></div>
  <section class="rc-panel" role="document" tabindex="-1">
    <header class="rc-head">
      <div>
        <p class="rc-kicker">Erscheinungsbild</p>
        <h2 id="rc-title">Charakter</h2>
      </div>
      <button class="rc-x" type="button" data-close aria-label="Editor schließen">✕</button>
    </header>
    <div class="rc-body">
      <section class="rc-sec" data-sec="body" aria-labelledby="rc-body-h">
        <h3 id="rc-body-h">Körper</h3>
        <div data-slots="body"></div>
      </section>
      <section class="rc-sec" data-sec="face" aria-labelledby="rc-face-h">
        <h3 id="rc-face-h">Gesicht</h3>
        <div data-slots="face"></div>
      </section>
      <section class="rc-sec" aria-labelledby="rc-skin-h">
        <h3 id="rc-skin-h">Haut &amp; Haar</h3>
        <p class="rc-field-head" style="margin:0 0 8px"><label id="rc-skin-l">Hautton</label></p>
        <div class="rc-swatches" data-colors="skin" role="group" aria-labelledby="rc-skin-l"></div>
        <p class="rc-field-head" style="margin:14px 0 8px"><label id="rc-hair-l">Haarfarbe</label></p>
        <div class="rc-swatches" data-colors="hairColor" role="group" aria-labelledby="rc-hair-l"></div>
        <p class="rc-field-head" style="margin:16px 0 8px"><label id="rc-beard-l">Bart</label></p>
        <div class="rc-seg" data-seg="beard" role="group" aria-labelledby="rc-beard-l"></div>
        <p class="rc-field-head" style="margin:12px 0 8px"><label id="rc-beardc-l">Bartfarbe</label></p>
        <div class="rc-swatches" data-colors="beardColor" role="group" aria-labelledby="rc-beardc-l"></div>
      </section>
      <section class="rc-sec" aria-labelledby="rc-suit-h">
        <h3 id="rc-suit-h">Anzug</h3>
        <p class="rc-field-head" style="margin:0 0 8px"><label id="rc-outfit-l">Stoff</label></p>
        <div class="rc-swatches" data-colors="outfit" role="group" aria-labelledby="rc-outfit-l"></div>
        <p class="rc-field-head" style="margin:14px 0 8px"><label id="rc-acc-l">Accessoire</label></p>
        <div class="rc-seg" data-seg="accessory" role="group" aria-labelledby="rc-acc-l"></div>
      </section>
      <p class="rc-hint">Alles wirkt sofort auf die Figur und wird gespeichert.</p>
    </div>
    <footer class="rc-foot">
      <button class="rc-btn" type="button" data-act="random">Zufällig</button>
      <button class="rc-btn" type="button" data-act="reset">Zurücksetzen</button>
      <button class="rc-btn primary" type="button" data-act="done">Fertig</button>
    </footer>
  </section>
`;

export function createCharacterEditor({ mount, look, onChange, onClose } = {}) {
  const host = mount ?? document.body;
  const state = { ...CHARACTER_DEFAULTS, ...(look ?? {}) };

  const root = document.createElement('div');
  root.className = 'royal-char hidden';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-labelledby', 'rc-title');
  root.hidden = true;
  root.innerHTML = skeleton();
  host.appendChild(root);

  const panel = root.querySelector('.rc-panel');
  const sliders = new Map();
  const swatches = new Map();
  const segments = new Map();

  /* ------------------------------------------------------- Aufbau */
  const fmt = (v) => `${v.toFixed(2).replace('.', ',')} ×`;

  for (const def of SLIDERS) {
    const slot = root.querySelector(`[data-slots="${def.sec}"]`);
    const wrap = document.createElement('div');
    wrap.className = 'rc-field';

    const head = document.createElement('div');
    head.className = 'rc-field-head';

    const label = document.createElement('label');
    label.htmlFor = `rc-${def.key}`;
    label.textContent = def.label;

    const out = document.createElement('output');
    out.htmlFor = `rc-${def.key}`;
    out.textContent = fmt(state[def.key]);

    head.append(label, out);

    const input = document.createElement('input');
    input.type = 'range';
    input.id = `rc-${def.key}`;
    input.min = String(def.min);
    input.max = String(def.max);
    input.step = String(def.step);
    input.value = String(state[def.key]);
    input.setAttribute('aria-label', def.label);
    input.addEventListener('input', () => {
      state[def.key] = Number(input.value);
      out.textContent = fmt(state[def.key]);
      emit();
    });

    wrap.append(head, input);
    slot.appendChild(wrap);
    sliders.set(def.key, { input, out });
  }

  function buildSwatches(key, list) {
    const box = root.querySelector(`[data-colors="${key}"]`);
    if (!box) return;
    const buttons = [];
    for (const hex of list) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'rc-swatch';
      b.style.background = hex;
      b.dataset.hex = hex;
      b.setAttribute('aria-label', `Farbe ${hex}`);
      b.addEventListener('click', () => setValue(key, hex));
      box.appendChild(b);
      buttons.push(b);
    }
    const custom = document.createElement('input');
    custom.type = 'color';
    custom.className = 'rc-color';
    custom.value = state[key];
    custom.setAttribute('aria-label', 'Eigene Farbe wählen');
    custom.addEventListener('input', () => setValue(key, custom.value));
    box.appendChild(custom);
    swatches.set(key, { buttons, custom });
  }

  buildSwatches('skin', SKINS);
  buildSwatches('hairColor', HAIRS);
  buildSwatches('outfit', OUTFITS);
  buildSwatches('beardColor', HAIRS);

  function buildSegments(key, options) {
    const box = root.querySelector(`[data-seg="${key}"]`);
    if (!box) return;
    const buttons = [];
    for (const [value, text] of options) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.dataset.value = value;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => setValue(key, value));
      box.appendChild(b);
      buttons.push(b);
    }
    segments.set(key, buttons);
  }

  buildSegments('accessory', ACCESSORIES);
  buildSegments('beard', BEARDS);

  /* ------------------------------------------------------- Zustand */
  function emit() {
    onChange?.({ ...state });
  }

  function setValue(key, value) {
    if (state[key] === value) return;
    state[key] = value;
    sync();
    emit();
  }

  function sync() {
    for (const [key, ref] of sliders) {
      ref.input.value = String(state[key]);
      ref.out.textContent = fmt(state[key]);
    }
    for (const [key, ref] of swatches) {
      const active = String(state[key]).toLowerCase();
      for (const b of ref.buttons) b.setAttribute('aria-pressed', b.dataset.hex.toLowerCase() === active ? 'true' : 'false');
      ref.custom.value = state[key];
    }
    for (const [key, buttons] of segments) {
      for (const b of buttons) b.setAttribute('aria-pressed', b.dataset.value === state[key] ? 'true' : 'false');
    }
  }

  function randomBetween(min, max, step) {
    const steps = Math.round((max - min) / step);
    return Number((min + Math.round(Math.random() * steps) * step).toFixed(3));
  }

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  /* ------------------------------------------------------- Öffnen */
  let open = false;
  let hideTimer = 0;
  let lastFocus = null;

  function openEditor(nextLook) {
    if (nextLook) Object.assign(state, nextLook);
    sync();
    lastFocus = document.activeElement;
    open = true;
    clearTimeout(hideTimer);
    root.hidden = false;
    root.classList.remove('hidden');
    // Reflow erzwingen, damit die Einblendung wirklich läuft.
    void root.offsetWidth;
    root.classList.add('on');
    const first = panel.querySelector(FOCUSABLE);
    (first ?? panel).focus({ preventScroll: true });
  }

  function closeEditor() {
    if (!open) return;
    open = false;
    root.classList.remove('on');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      if (open) return;
      root.classList.add('hidden');
      root.hidden = true;
    }, 180);
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus({ preventScroll: true });
    }
    onClose?.();
  }

  /* ------------------------------------------------------- Tastatur */
  function focusables() {
    return [...panel.querySelectorAll(FOCUSABLE)].filter((n) => n.offsetParent !== null || n === document.activeElement);
  }

  function onKeyDown(e) {
    if (!open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeEditor();
      return;
    }
    if (e.key !== 'Tab') return;
    const list = focusables();
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  // Capture-Phase auf window: das Spiel pausiert nicht gleichzeitig.
  window.addEventListener('keydown', onKeyDown, true);

  // Tasten in den Reglern sollen nicht die Spielfigur bewegen.
  const stopKeys = (e) => {
    if (open) e.stopPropagation();
  };
  root.addEventListener('keydown', stopKeys, false);
  root.addEventListener('keyup', stopKeys, false);

  /* ------------------------------------------------------- Klicks */
  const onClick = (e) => {
    const closeEl = e.target.closest('[data-close]');
    if (closeEl) {
      closeEditor();
      return;
    }
    const act = e.target.closest('[data-act]');
    if (!act) return;
    const kind = act.dataset.act;
    if (kind === 'done') {
      closeEditor();
    } else if (kind === 'reset') {
      Object.assign(state, CHARACTER_DEFAULTS);
      sync();
      emit();
    } else if (kind === 'random') {
      Object.assign(state, {
        height: randomBetween(0.94, 1.08, 0.01),
        build: randomBetween(0.9, 1.18, 0.01),
        shoulders: randomBetween(0.92, 1.16, 0.01),
        headW: randomBetween(0.94, 1.06, 0.005),
        jaw: randomBetween(0.86, 1.16, 0.01),
        nose: randomBetween(0.85, 1.2, 0.01),
        skin: pick(SKINS),
        hairColor: pick(HAIRS),
        outfit: pick(OUTFITS),
        beardColor: state.hairColor,
        accessory: pick(['keiner', 'brille', 'uhr']),
        beard: pick(['keiner', 'dreitagebart', 'vollbart']),
      });
      sync();
      emit();
    }
  };

  root.addEventListener('click', onClick);

  sync();

  return {
    open: openEditor,
    close: closeEditor,
    toggle(nextLook) {
      if (open) closeEditor();
      else openEditor(nextLook);
    },
    isOpen: () => open,
    getLook: () => ({ ...state }),
    destroy() {
      clearTimeout(hideTimer);
      window.removeEventListener('keydown', onKeyDown, true);
      root.removeEventListener('keydown', stopKeys, false);
      root.removeEventListener('keyup', stopKeys, false);
      root.removeEventListener('click', onClick);
      root.remove();
      open = false;
    },
  };
}
