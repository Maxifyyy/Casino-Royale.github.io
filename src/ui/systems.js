import './systems.css';

/* ------------------------------------------------------------------
   Royal Casino — Spieler-UI
   Minimap, große Karte, Profil, Inventar/Charaktereditor, Pause &
   Einstellungen, Fotmodus und Interaktionshinweis. Alles wird hier
   gebaut, die Spiellogik kommt über `opts` herein.
------------------------------------------------------------------- */

const PANELS = ['map', 'profile', 'inventory', 'settings'];

/* Grundriss des Saals (Meter, Ursprung in der Mitte). */
const MAP = {
  walls: [
    { x: 0, z: -14, w: 34, d: 0.32 },
    { x: 0, z: 14, w: 34, d: 0.32 },
    { x: -17, z: 0, w: 0.32, d: 28 },
    { x: 17, z: 0, w: 0.32, d: 28 },
  ],
  rects: [
    { x: 0, z: 1.6, w: 5.2, d: 3.2, kind: 'table', label: 'Roulette' },
    { x: -6.1, z: 1.0, w: 3.4, d: 2.2, kind: 'table', label: 'Blackjack' },
    { x: 6.1, z: 1.0, w: 3.4, d: 2.2, kind: 'table', label: 'Sic Bo' },
    { x: -11.6, z: -9.4, w: 2.6, d: 2.6, kind: 'table', label: 'Glücksrad' },
    { x: -5.2, z: -6.4, w: 3.4, d: 2.0, kind: 'table', label: 'Billard' },
    { x: 0, z: -12.2, w: 10.6, d: 1.2, kind: 'bar', label: 'Bar' },
    { x: 9.6, z: -9.6, w: 1.4, d: 1.2, kind: 'machine', label: '' },
    { x: 11.6, z: -9.6, w: 1.4, d: 1.2, kind: 'machine', label: 'Automaten' },
    { x: 13.6, z: -9.6, w: 1.4, d: 1.2, kind: 'machine', label: '' },
    { x: 15.6, z: -9.6, w: 1.4, d: 1.2, kind: 'machine', label: '' },
    { x: 14.5, z: 8.95, w: 4.6, d: 5.5, kind: 'room', label: 'Damen · Herren' },
    { x: -14.2, z: 8.95, w: 5.2, d: 5.5, kind: 'room', label: 'Staff Only' },
  ],
  circle: { x: -14.0, z: 9.0, r: 1.05, label: 'Poker' },
  door: { x: 0, z: 13.7, w: 2.6, d: 0.5, label: 'Eingang' },
};
MAP.bounds = { x0: -17.3, x1: 17.3, z0: -14.3, z1: 14.3 };
MAP.carpet = { x: 0, z: 0, w: 32.4, d: 26.4 };

/* Grundrisse der weiteren Bereiche. Der Plan zeigt immer den Bereich,
   in dem der Spieler gerade steht. Masse in Metern, Weltkoordinaten. */
const MAPS = {
  halle: MAP,
  restaurant: {
    bounds: { x0: 51.2, x1: 70.8, z0: -8.8, z1: 9.8 },
    carpet: { x: 61, z: -0.2, w: 16.8, d: 14.8 },
    walls: [
      { x: 61, z: -8, w: 18, d: 0.32 },
      { x: 55.1, z: 8, w: 6.2, d: 0.32 },
      { x: 65.1, z: 8, w: 9.8, d: 0.32 },
      { x: 52, z: 0, w: 0.32, d: 16 },
      { x: 70, z: 0, w: 0.32, d: 16 },
    ],
    rects: [
      { x: 55.2, z: -5.5, w: 1.5, d: 1.5, kind: 'table', label: 'Tische' },
      { x: 58.2, z: -5.5, w: 1.5, d: 1.5, kind: 'table', label: '' },
      { x: 61.2, z: -5.5, w: 1.5, d: 1.5, kind: 'table', label: '' },
      { x: 64.2, z: -5.5, w: 1.5, d: 1.5, kind: 'table', label: '' },
      { x: 55.2, z: 0, w: 1.8, d: 1.8, kind: 'table', label: '' },
      { x: 58.2, z: 0, w: 1.8, d: 1.8, kind: 'table', label: '' },
      { x: 61.2, z: 0, w: 1.8, d: 1.8, kind: 'table', label: '' },
      { x: 64.2, z: 0, w: 1.8, d: 1.8, kind: 'table', label: '' },
      { x: 68.5, z: 0, w: 2.6, d: 4.6, kind: 'bar', label: 'Bar' },
      { x: 61.4, z: 6.3, w: 4.6, d: 1.2, kind: 'room', label: 'Küche' },
    ],
    door: { x: 59.3, z: 8.45, w: 1.8, d: 0.6, label: 'Zum Casino' },
    legend: [
      ['table', 'Tische'],
      ['bar', 'Bar'],
      ['room', 'Küche'],
    ],
  },
  hotel: {
    bounds: { x0: 51.2, x1: 70.8, z0: 17.4, z1: 36.8 },
    carpet: { x: 61, z: 20.5, w: 16.8, d: 4.2 },
    walls: [
      { x: 61, z: 18, w: 18.4, d: 0.32 },
      { x: 61, z: 36, w: 18.4, d: 0.32 },
      { x: 52, z: 27, w: 0.32, d: 18.4 },
      { x: 70, z: 27, w: 0.32, d: 18.4 },
      { x: 55, z: 23, w: 6, d: 0.32 },
      { x: 65, z: 23, w: 6, d: 0.32 },
      { x: 58, z: 27, w: 0.32, d: 8 },
      { x: 62, z: 27, w: 0.32, d: 8 },
      { x: 55, z: 31, w: 6, d: 0.32 },
      { x: 65, z: 31, w: 6, d: 0.32 },
      { x: 55, z: 32, w: 6, d: 0.32 },
      { x: 65, z: 32, w: 6, d: 0.32 },
    ],
    rects: [
      { x: 60, z: 20.4, w: 5.2, d: 1.3, kind: 'bar', label: 'Rezeption' },
      { x: 55, z: 28.5, w: 5.4, d: 4.4, kind: 'room', label: '101' },
      { x: 65, z: 28.5, w: 5.4, d: 4.4, kind: 'room', label: '102' },
      { x: 61, z: 34, w: 17.4, d: 3.6, kind: 'room', label: 'Suite 103' },
      { x: 65.4, z: 20.0, w: 1.6, d: 1.6, kind: 'machine', label: 'Lift' },
    ],
    door: { x: 60, z: 18.4, w: 1.8, d: 0.5, label: 'Zum Casino' },
    legend: [
      ['bar', 'Rezeption'],
      ['room', 'Zimmer'],
      ['machine', 'Lift'],
    ],
  },
  roof: {
    bounds: { x0: 51.2, x1: 70.8, z0: 43.4, z1: 60.8 },
    carpet: null,
    walls: [
      { x: 61, z: 44, w: 18.4, d: 0.34 },
      { x: 61, z: 60, w: 18.4, d: 0.34 },
      { x: 52, z: 52, w: 0.34, d: 16.4 },
      { x: 70, z: 52, w: 0.34, d: 16.4 },
    ],
    rects: [
      { x: 53.6, z: 50, w: 2.6, d: 3.6, kind: 'bar', label: 'Skybar' },
      { x: 57.8, z: 49.2, w: 1.0, d: 1.0, kind: 'table', label: 'Stehtische' },
      { x: 57.8, z: 52.4, w: 1.0, d: 1.0, kind: 'table', label: '' },
      { x: 60.6, z: 50.6, w: 1.0, d: 1.0, kind: 'table', label: '' },
      { x: 64.4, z: 52.2, w: 1.0, d: 1.0, kind: 'table', label: '' },
      { x: 66.6, z: 56.2, w: 1.2, d: 2.4, kind: 'room', label: 'Lounge' },
      { x: 66.6, z: 58.1, w: 1.2, d: 2.4, kind: 'room', label: '' },
      { x: 58.6, z: 57.9, w: 1.1, d: 1.1, kind: 'room', label: '' },
      { x: 62.6, z: 58.2, w: 1.1, d: 1.1, kind: 'room', label: '' },
    ],
    circles: [{ x: 61.5, z: 55, r: 1.75, kind: 'fire', label: 'Feuer' }],
    door: { x: 60, z: 44.4, w: 1.8, d: 0.5, label: 'Aufzug' },
    legend: [
      ['bar', 'Skybar'],
      ['table', 'Stehtische'],
      ['room', 'Lounge'],
    ],
  },
};

const DEFAULT_OUTFITS = [
  { id: 'smoking', name: 'Smoking', level: 1, look: { suit: '#15171e' } },
  { id: 'midnight', name: 'Midnight Blue', level: 1, look: { suit: '#131b2c' } },
  { id: 'ivory', name: 'Elfenbein', level: 3, look: { suit: '#d8cdb4' } },
  { id: 'bordeaux', name: 'Bordeaux', level: 5, look: { suit: '#3a1218' } },
  { id: 'emerald', name: 'Smaragd', level: 8, look: { suit: '#0f2b22' } },
];

const DEFAULT_HAIRS = [
  { id: 'short', name: 'Kurz', level: 1, look: { hair: 'short', hairColor: '#241a15' } },
  { id: 'side', name: 'Seitenscheitel', level: 1, look: { hair: 'side', hairColor: '#241a15' } },
  { id: 'silver', name: 'Silbergrau', level: 2, look: { hair: 'short', hairColor: '#a9a7a2' } },
  { id: 'auburn', name: 'Kastanie', level: 4, look: { hair: 'side', hairColor: '#5a2f1c' } },
  { id: 'black', name: 'Schwarz', level: 1, look: { hair: 'short', hairColor: '#0e0c0b' } },
];

const DEFAULT_ACCESSORIES = [
  { id: 'none', name: 'Ohne', level: 1, look: { accessory: 'none' } },
  { id: 'tie', name: 'Krawatte', level: 2, look: { accessory: 'tie' } },
  { id: 'bowtie', name: 'Fliege', level: 1, look: { accessory: 'bowtie' } },
  { id: 'watch', name: 'Goldene Uhr', level: 4, look: { accessory: 'watch' } },
  { id: 'glasses', name: 'Brille', level: 6, look: { accessory: 'glasses' } },
];

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

function fmt(n) {
  return new Intl.NumberFormat('de-DE').format(Math.round(n || 0));
}

export function createSystemsUI(opts = {}) {
  const mount = opts.mount || document.body;
  const actions = opts.actions || {};
  const state = opts.state || {};
  const getProgress = () => (typeof opts.progress === 'function' ? opts.progress() : opts.progress) || {};
  const playerPos = () => (typeof state.getPlayerPos === 'function' ? state.getPlayerPos() : null) || { x: 0, z: 0 };
  const yaw = () => {
    const v = typeof state.getYaw === 'function' ? state.getYaw() : 0;
    return Number.isFinite(v) ? v : 0;
  };

  /* --------------------------------------------------------------- DOM */
  const root = el('div', 'royal-ui');
  mount.appendChild(root);

  const minimap = el('div', 'royal-minimap');
  minimap.innerHTML = `<canvas width="380" height="320"></canvas><div class="royal-mm-head"><span>Salon</span><b id="royal-mm-area">Haupthalle</b></div>`;
  minimap.classList.add('hidden');
  const mmCanvas = minimap.querySelector('canvas');
  const mmCtx = mmCanvas.getContext('2d');
  const mmArea = minimap.querySelector('#royal-mm-area');
  minimap.tabIndex = 0;
  minimap.setAttribute('role', 'button');
  minimap.setAttribute('aria-label', 'Karte öffnen (M)');
  root.appendChild(minimap);

  const prompt = el('div', 'royal-prompt hidden');
  prompt.innerHTML = '<b>E</b><span></span>';
  const promptLabel = prompt.querySelector('span');
  root.appendChild(prompt);

  const toastEl = el('div', 'royal-toast');
  root.appendChild(toastEl);

  const photoLayer = el('div', 'royal-photo hidden');
  photoLayer.innerHTML = `
    <i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>
    <div class="royal-photo-bar"><span id="royal-exif">f/2.0 · 1/125 · ISO 200 · 35 mm</span>
      <span class="royal-photo-hint">H — Foto speichern · ESC — beenden</span></div>`;
  root.appendChild(photoLayer);

  /* ------------------------------------------------------- Grundriss */
  /* Massstab je Bereich: der Plan füllt die Fläche, ohne zu verzerren. */
  function makeProjection(m, w, h) {
    const b = m.bounds;
    const mw = Math.max(0.1, b.x1 - b.x0);
    const mh = Math.max(0.1, b.z1 - b.z0);
    const s = Math.min(w / mw, h / mh);
    return (x, z) => [(w - mw * s) / 2 + (x - b.x0) * s, (h - mh * s) / 2 + (z - b.z0) * s, s];
  }

  let activeMap = MAP;
  function toCanvas(w, h, x, z) {
    return makeProjection(activeMap, w, h)(x, z);
  }

  const zoneId = () => {
    const z = typeof state.getZone === 'function' ? state.getZone() : 'halle';
    return MAPS[z] ? z : 'halle';
  };

  const KIND = {
    table: ['rgba(20, 92, 70, 0.9)', 'rgba(216, 178, 100, 0.75)'],
    bar: ['rgba(92, 60, 24, 0.95)', 'rgba(240, 214, 150, 0.8)'],
    machine: ['rgba(120, 34, 30, 0.9)', 'rgba(216, 178, 100, 0.6)'],
    room: ['rgba(34, 46, 42, 0.95)', 'rgba(216, 178, 100, 0.4)'],
  };

  function drawFloor(ctx, w, h, big, zone = 'halle') {
    activeMap = MAPS[zone] || MAP;
    const m = activeMap;
    const at = makeProjection(m, w, h);
    const unit = at(m.bounds.x0, m.bounds.z0)[2];

    const fillBox = (x, z, bw, bd, radius = 0) => {
      const [ax, ay] = at(x - bw / 2, z - bd / 2);
      const rw = bw * unit;
      const rh = bd * unit;
      ctx.beginPath();
      if (radius > 0 && typeof ctx.roundRect === 'function') {
        ctx.roundRect(ax, ay, rw, rh, Math.min(radius, rw * 0.2, rh * 0.2));
      } else {
        ctx.rect(ax, ay, rw, rh);
      }
      ctx.fill();
      ctx.stroke();
    };

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = big ? 'rgba(18, 27, 24, 0.92)' : 'rgba(14, 21, 19, 0.86)';
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = Math.max(1, w * 0.004);

    // Teppichfläche
    if (m.carpet) {
      ctx.fillStyle = 'rgba(58, 24, 22, 0.5)';
      ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
      fillBox(m.carpet.x, m.carpet.z, m.carpet.w, m.carpet.d);
    }

    // Wände
    ctx.fillStyle = 'rgba(216, 178, 100, 0.55)';
    ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
    for (const r of m.walls) fillBox(r.x, r.z, r.w, r.d);

    // Ausgang
    if (m.door) {
      ctx.fillStyle = 'rgba(216, 178, 100, 0.9)';
      fillBox(m.door.x, m.door.z, m.door.w, m.door.d);
    }

    for (const r of m.rects) {
      const k = KIND[r.kind] || KIND.room;
      ctx.fillStyle = k[0];
      ctx.strokeStyle = k[1];
      fillBox(r.x, r.z, r.w, r.d, 0.25);
    }

    // Runde Möbel: Pokertisch, Feuerschale
    const circles = m.circle ? [m.circle, ...(m.circles || [])] : m.circles || [];
    for (const c of circles) {
      const [cx, cy] = at(c.x, c.z);
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(2, c.r * unit), 0, Math.PI * 2);
      ctx.fillStyle = c.kind === 'fire' ? 'rgba(140, 62, 18, 0.95)' : 'rgba(92, 20, 26, 0.95)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(216, 178, 100, 0.8)';
      ctx.stroke();
    }

    if (big) {
      ctx.font = `500 ${Math.round(w * 0.014)}px Inter, sans-serif`;
      ctx.fillStyle = 'rgba(245, 238, 218, 0.75)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const r of m.rects) {
        if (!r.label) continue;
        // Flache Möbel beschriften wir unten, sonst oben — so bleibt der
        // Text im Plan und überlappt nicht mit dem Ausgang.
        const tall = r.d * unit > w * 0.09;
        const [x, y] = at(r.x, r.z + (tall ? -r.d / 2 : r.d / 2));
        ctx.fillText(r.label.toUpperCase(), x, y + (tall ? -w * 0.012 : w * 0.016));
      }
      for (const c of circles) {
        if (!c.label) continue;
        const [x, y] = at(c.x, c.z + c.r);
        ctx.fillText(c.label.toUpperCase(), x, y + w * 0.016);
      }
      if (m.door) {
        // Ausgangsbeschriftung innen halten: unten liegende Türen oben,
        // oben liegende Türen unten beschriften.
        const below = m.door.z < (m.bounds.z0 + m.bounds.z1) / 2;
        const [ex, ey] = at(m.door.x, m.door.z);
        ctx.fillText(m.door.label.toUpperCase(), ex, ey + (below ? h * 0.05 : -h * 0.04));
      }
      ctx.fillStyle = 'rgba(216, 178, 100, 0.85)';
      ctx.font = `600 ${Math.round(w * 0.012)}px Inter, sans-serif`;
      const b = m.bounds;
      const [nx, ny] = at(b.x0 + (b.x1 - b.x0) / 2, b.z0 + 0.7);
      ctx.fillText('N', nx, ny);
    }
  }

  function drawPlayer(ctx, w, h, scale) {
    const p = playerPos();
    const [x, y] = toCanvas(w, h, p.x, p.z);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI - yaw());
    const s = Math.max(4, w * 0.022) * scale;
    ctx.beginPath();
    ctx.moveTo(0, -s * 1.5);
    ctx.lineTo(s, s);
    ctx.lineTo(0, s * 0.45);
    ctx.lineTo(-s, s);
    ctx.closePath();
    ctx.fillStyle = '#f2dda6';
    ctx.shadowColor = 'rgba(242, 221, 166, 0.9)';
    ctx.shadowBlur = s * 1.6;
    ctx.fill();
    ctx.restore();
  }

  let lastMapDraw = 0;
  function drawMinimap(force) {
    if (minimap.classList.contains('hidden')) return;
    const now = performance.now();
    if (!force && now - lastMapDraw < 66) return;
    lastMapDraw = now;
    drawFloor(mmCtx, mmCanvas.width, mmCanvas.height, false, zoneId());
    drawPlayer(mmCtx, mmCanvas.width, mmCanvas.height, 1);
  }

  /* ------------------------------------------------------------ Panels */
  const sheets = {};

  function makeSheet(id, kicker, title, opts2 = {}) {
    const sheet = el('div', `royal-sheet royal-sheet-${id} hidden`);
    const card = el('div', 'royal-card' + (opts2.wide ? ' wide' : ''));
    const head = el('div', 'royal-head');
    head.innerHTML = `<p class="royal-kicker">${kicker}</p><h2 class="royal-title">${title}</h2>`;
    const close = el('button', 'royal-x', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Schließen');
    close.addEventListener('click', () => closeAll());
    head.appendChild(close);
    const body = el('div', 'royal-body');
    card.append(head, body);
    sheet.appendChild(card);
    sheet.addEventListener('pointerdown', (e) => {
      if (e.target === sheet) closeAll();
    });
    root.appendChild(sheet);
    sheets[id] = { sheet, body };
    return body;
  }

  /* Karte ------------------------------------------------------------- */
  const mapBody = makeSheet('map', 'Orientierung', 'Grundriss', { wide: true });
  mapBody.innerHTML = `<div class="royal-mapwrap"><canvas width="1120" height="900"></canvas></div>
    <div class="royal-legend">
      <span><i class="k table"></i>Tische</span>
      <span><i class="k bar"></i>Bar</span>
      <span><i class="k machine"></i>Automaten</span>
      <span><i class="k room"></i>Räume</span>
      <span><i class="k you"></i>Sie</span>
    </div>
    <div class="royal-foot"><button type="button" class="royal-btn" data-close>Schließen</button></div>`;
  const mapCanvas = mapBody.querySelector('canvas');
  const mapCtx = mapCanvas.getContext('2d');
  const legendEl = mapBody.querySelector('.royal-legend');
  mapBody.querySelector('[data-close]').addEventListener('click', () => closeAll());

  const DEFAULT_LEGEND = [
    ['table', 'Tische'],
    ['bar', 'Bar'],
    ['machine', 'Automaten'],
    ['room', 'Räume'],
  ];

  function drawLegend() {
    if (!legendEl) return;
    const m = MAPS[zoneId()] || MAP;
    const items = m.legend || DEFAULT_LEGEND;
    legendEl.innerHTML =
      items.map(([k, t]) => `<span><i class="k ${k}"></i>${t}</span>`).join('') +
      '<span><i class="k you"></i>Sie</span>';
  }

  function drawBigMap() {
    drawFloor(mapCtx, mapCanvas.width, mapCanvas.height, true, zoneId());
    drawLegend();
    const t = performance.now() / 700;
    const p = playerPos();
    const [x, y] = toCanvas(mapCanvas.width, mapCanvas.height, p.x, p.z);
    mapCtx.beginPath();
    mapCtx.arc(x, y, mapCanvas.width * 0.02 * (1 + Math.sin(t) * 0.18), 0, Math.PI * 2);
    mapCtx.strokeStyle = 'rgba(242, 221, 166, 0.6)';
    mapCtx.lineWidth = mapCanvas.width * 0.004;
    mapCtx.stroke();
    drawPlayer(mapCtx, mapCanvas.width, mapCanvas.height, 1.5);
  }

  /* Profil ------------------------------------------------------------ */
  const profileBody = makeSheet('profile', 'Gastakte', 'Ihr Profil');
  const invBody = makeSheet('inventory', 'Garderobe', 'Inventar', { wide: true });
  const setBody = makeSheet('settings', 'Pause', 'Einstellungen');

  function catalog(kind, p) {
    const src = Array.isArray(p[kind]) && p[kind].length ? p[kind] : { outfits: DEFAULT_OUTFITS, hairs: DEFAULT_HAIRS, accessories: DEFAULT_ACCESSORIES }[kind];
    return src.map((o, i) => ({
      id: o.id || `${kind}-${i}`,
      name: o.name || 'Unbenannt',
      level: o.level || 1,
      look: o.look || {},
      locked: o.locked === true,
    }));
  }

  function renderProfile() {
    const p = getProgress();
    const level = p.level || 1;
    const xp = p.xp || 0;
    const next = p.xpNext || 100;
    const pct = clamp((xp / Math.max(1, next)) * 100, 0, 100);
    const ach = Array.isArray(p.achievements) ? p.achievements : [];
    const stats = p.stats || {};
    const outfits = catalog('outfits', p);
    const unlocked = outfits.filter((o) => !o.locked && level >= o.level).length;

    profileBody.innerHTML = `
      <div class="royal-level">
        <div class="royal-ring" style="--p:${pct.toFixed(1)}"><span>${level}</span></div>
        <div class="royal-xp">
          <div class="royal-row"><b>Level ${level}</b><span>${fmt(xp)} / ${fmt(next)} EP</span></div>
          <div class="royal-bar"><i style="width:${pct.toFixed(1)}%"></i></div>
          <p>${fmt(p.coins || 0)} Jetons · ${unlocked} von ${outfits.length} Outfits freigeschaltet</p>
        </div>
      </div>
      <div class="royal-cols">
        <div>
          <h3>Erfolge</h3>
          <ul class="royal-list">
            ${ach.length
              ? ach.map((a) => `<li class="${a.done ? 'on' : ''}"><i></i><div><b>${a.name || 'Erfolg'}</b><span>${a.desc || ''}</span></div></li>`).join('')
              : '<li class="empty">Noch keine Erfolge — setzen Sie sich an einen Tisch.</li>'}
          </ul>
        </div>
        <div>
          <h3>Statistik</h3>
          <dl class="royal-stats">
            ${[
              ['Runden', fmt(stats.rounds)],
              ['Einsätze', `${fmt(stats.wagered)} €`],
              ['Gewinne', `${fmt(stats.won)} €`],
              ['Gelaufen', `${fmt(stats.distance)} m`],
              ['Bestes Guthaben', `${fmt(stats.peak)} €`],
              ['Getränke', fmt(stats.drinks)],
            ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
          </dl>
        </div>
      </div>
      <div class="royal-foot"><button type="button" class="royal-btn" data-close>Schließen</button></div>`;
    profileBody.querySelector('[data-close]').addEventListener('click', () => closeAll());
  }

  /* Inventar & Charaktereditor ---------------------------------------- */
  const TABS = [
    { id: 'outfits', name: 'Outfits' },
    { id: 'hairs', name: 'Haare' },
    { id: 'accessories', name: 'Accessoires' },
  ];
  let invTab = 'outfits';

  function renderInventory() {
    const p = getProgress();
    const level = p.level || 1;
    const look = p.look || {};
    invBody.innerHTML = `
      <div class="royal-tabs">${TABS.map(
        (t) => `<button type="button" class="royal-tab ${t.id === invTab ? 'on' : ''}" data-tab="${t.id}">${t.name}</button>`
      ).join('')}</div>
      <div class="royal-grid" data-grid></div>
      <div class="royal-foot"><button type="button" class="royal-btn" data-close>Fertig</button></div>`;
    const grid = invBody.querySelector('[data-grid]');
    const items = catalog(invTab, p);
    const activeKey = invTab === 'outfits' ? 'suit' : invTab === 'hairs' ? 'hair' : 'accessory';

    for (const item of items) {
      const locked = item.locked || level < item.level;
      const active = !locked && look[activeKey] && (look[activeKey] === item.id || (item.look[activeKey] && look[activeKey] === item.look[activeKey]));
      const tile = el('button', 'royal-tile' + (locked ? ' locked' : '') + (active ? ' on' : ''));
      tile.type = 'button';
      tile.innerHTML = `
        <span class="sw" style="--c:${item.look.suit || item.look.hairColor || '#242a33'}"></span>
        <b>${item.name}</b>
        <span class="meta">${locked ? `ab Level ${item.level}` : active ? 'getragen' : 'anlegen'}</span>`;
      tile.addEventListener('click', () => {
        if (locked) {
          toast(`Noch gesperrt — ab Level ${item.level}`);
          return;
        }
        if (typeof actions.applyLook === 'function') actions.applyLook({ ...(look || {}), ...item.look });
        invBody.querySelectorAll('.royal-tile').forEach((n) => n.classList.remove('on'));
        tile.classList.add('on');
        tile.querySelector('.meta').textContent = 'getragen';
        toast(`${item.name} angelegt`);
        renderInventory();
      });
      grid.appendChild(tile);
    }

    invBody.querySelectorAll('[data-tab]').forEach((b) =>
      b.addEventListener('click', () => {
        invTab = b.dataset.tab;
        renderInventory();
      })
    );
    invBody.querySelector('[data-close]').addEventListener('click', () => closeAll());
  }

  /* Einstellungen ------------------------------------------------------ */
  const QUALITY = ['Low', 'Medium', 'High', 'Ultra', 'Cinematic'];
  const BUSES = [
    { id: 'master', name: 'Gesamt' },
    { id: 'music', name: 'Musik' },
    { id: 'sfx', name: 'Effekte' },
    { id: 'ambience', name: 'Ambiente' },
  ];
  const uiState = { quality: 'High', volumes: { master: 80, music: 55, sfx: 80, ambience: 65 } };

  function renderSettings() {
    setBody.innerHTML = `
      <h3>Grafik</h3>
      <div class="royal-seg" data-quality>
        ${QUALITY.map((q) => `<button type="button" data-q="${q}" class="${q === uiState.quality ? 'on' : ''}">${q}</button>`).join('')}
      </div>
      <p class="royal-note">Cinematic schaltet weiche Schatten und Bloom auf Maximum, Low spart Akku auf Tablets.</p>
      <h3>Lautstärke</h3>
      <div class="royal-sliders">
        ${BUSES.map(
          (b) => `<label><span>${b.name}</span><input type="range" min="0" max="100" step="1" value="${uiState.volumes[b.id] ?? 70}" data-bus="${b.id}"><b>${uiState.volumes[b.id] ?? 70}</b></label>`
        ).join('')}
      </div>
      <h3>Modus</h3>
      <div class="royal-actions">
        <button type="button" class="royal-btn" data-photo>Fotomodus</button>
        <button type="button" class="royal-btn" data-map>Karte</button>
        <button type="button" class="royal-btn" data-profile>Profil</button>
      </div>
      <div class="royal-foot"><button type="button" class="royal-btn primary" data-close>Weiterspielen</button></div>`;

    setBody.querySelectorAll('[data-quality] button').forEach((b) =>
      b.addEventListener('click', () => {
        uiState.quality = b.dataset.q;
        setBody.querySelectorAll('[data-quality] button').forEach((n) => n.classList.toggle('on', n === b));
        if (typeof actions.setQuality === 'function') actions.setQuality(uiState.quality);
        toast(`Grafikprofil: ${uiState.quality}`);
      })
    );
    setBody.querySelectorAll('input[type=range]').forEach((input) => {
      const out = input.nextElementSibling;
      const apply = () => {
        const v = Number(input.value);
        uiState.volumes[input.dataset.bus] = v;
        out.textContent = String(v);
        if (typeof actions.setVolume === 'function') actions.setVolume(input.dataset.bus, v / 100);
      };
      input.addEventListener('input', apply);
    });
    setBody.querySelector('[data-photo]').addEventListener('click', () => {
      closeAll();
      setPhoto(true);
    });
    setBody.querySelector('[data-map]').addEventListener('click', () => open('map'));
    setBody.querySelector('[data-profile]').addEventListener('click', () => open('profile'));
    setBody.querySelector('[data-close]').addEventListener('click', () => closeAll());
  }

  /* ------------------------------------------------------------ Panels */
  let current = null;

  function paint() {
    for (const id of PANELS) sheets[id].sheet.classList.toggle('hidden', current !== id);
    root.classList.toggle('royal-blocking', !!current);
  }

  function open(name) {
    if (!PANELS.includes(name)) return;
    if (name === 'profile') renderProfile();
    if (name === 'inventory') renderInventory();
    if (name === 'settings') renderSettings();
    if (name === 'map') drawBigMap();
    current = name;
    paint();
  }

  function closeAll() {
    current = null;
    paint();
  }

  function toggle(name) {
    if (current === name) closeAll();
    else open(name);
  }

  /* --------------------------------------------------------- Fotomodus */
  let photo = false;
  function setPhoto(on) {
    photo = !!on;
    photoLayer.classList.toggle('hidden', !photo);
    root.classList.toggle('royal-photo-on', photo);
    if (typeof actions.togglePhoto === 'function') actions.togglePhoto(photo);
  }

  /* -------------------------------------------------------- Minimap/UI */
  function setWalkMode(on) {
    minimap.classList.toggle('hidden', !on);
    if (on) drawMinimap(true);
  }

  function setPrompt(label) {
    if (!label) {
      prompt.classList.add('hidden');
      return;
    }
    promptLabel.textContent = label;
    prompt.classList.remove('hidden');
  }

  let toastT = 0;
  function toast(msg) {
    if (!msg) return;
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('on'), 2400);
  }

  function setArea(name) {
    if (mmArea) mmArea.textContent = name || 'Haupthalle';
  }

  /* ---------------------------------------------------------- Keyboard */
  function isOpen() {
    return !!current || photo;
  }

  function onKey(e) {
    if (e.key === 'Escape') {
      if (photo) {
        setPhoto(false);
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (current) {
        closeAll();
        e.preventDefault();
        e.stopPropagation();
      }
      return;
    }
    if (photo) {
      if (e.key === 'h' || e.key === 'H') {
        toast('Foto gespeichert — im Fotomodus bleibt die Welt stehen.');
        e.preventDefault();
        e.stopPropagation();
      }
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'm' || k === 'p' || k === 'i') {
      const name = k === 'm' ? 'map' : k === 'p' ? 'profile' : 'inventory';
      toggle(name);
      e.preventDefault();
      e.stopPropagation();
    }
  }
  window.addEventListener('keydown', onKey, true);

  minimap.addEventListener('click', () => open('map'));
  minimap.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') open('map');
  });

  /* -------------------------------------------------------------- Reset */
  function refresh() {
    if (current === 'profile') renderProfile();
    if (current === 'inventory') renderInventory();
    if (current === 'map') drawBigMap();
    if (current === 'settings') renderSettings();
  }

  function update() {
    if (current === 'map') drawBigMap();
    else drawMinimap(false);
  }

  function destroy() {
    window.removeEventListener('keydown', onKey, true);
    root.remove();
  }

  return {
    open,
    close: closeAll,
    toggle,
    refresh,
    isOpen,
    update,
    setArea,
    toast,
    setPrompt,
    setWalkMode,
    setPhoto,
    destroy,
  };
}
