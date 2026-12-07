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
  function toCanvas(w, h, x, z) {
    return [((x + 17) / 34) * w, ((z + 14) / 28) * h];
  }

  function drawFloor(ctx, w, h, big) {
    ctx.clearRect(0, 0, w, h);
    // Boden
    ctx.fillStyle = big ? 'rgba(18, 27, 24, 0.92)' : 'rgba(14, 21, 19, 0.86)';
    ctx.fillRect(0, 0, w, h);
    // Teppichfläche
    const [c0x, c0y] = toCanvas(w, h, -16.2, -13.2);
    ctx.fillStyle = 'rgba(58, 24, 22, 0.5)';
    ctx.fillRect(c0x, c0y, w * (32.4 / 34), h * (26.4 / 28));

    // Wände
    ctx.fillStyle = 'rgba(216, 178, 100, 0.55)';
    for (const r of MAP.walls) {
      const [x, y] = toCanvas(w, h, r.x - r.w / 2, r.z - r.d / 2);
      ctx.fillRect(x, y, (r.w / 34) * w, (r.d / 28) * h);
    }

    // Eingang
    const [dx, dy] = toCanvas(w, h, MAP.door.x - MAP.door.w / 2, MAP.door.z - MAP.door.d / 2);
    ctx.fillStyle = 'rgba(216, 178, 100, 0.9)';
    ctx.fillRect(dx, dy, (MAP.door.w / 34) * w, (MAP.door.d / 28) * h);

    for (const r of MAP.rects) {
      const [x, y] = toCanvas(w, h, r.x - r.w / 2, r.z - r.d / 2);
      const rw = (r.w / 34) * w;
      const rh = (r.d / 28) * h;
      if (r.kind === 'table') {
        ctx.fillStyle = 'rgba(20, 92, 70, 0.9)';
        ctx.strokeStyle = 'rgba(216, 178, 100, 0.75)';
      } else if (r.kind === 'bar') {
        ctx.fillStyle = 'rgba(92, 60, 24, 0.95)';
        ctx.strokeStyle = 'rgba(240, 214, 150, 0.8)';
      } else if (r.kind === 'machine') {
        ctx.fillStyle = 'rgba(120, 34, 30, 0.9)';
        ctx.strokeStyle = 'rgba(216, 178, 100, 0.6)';
      } else {
        ctx.fillStyle = 'rgba(34, 46, 42, 0.95)';
        ctx.strokeStyle = 'rgba(216, 178, 100, 0.4)';
      }
      ctx.lineWidth = Math.max(1, w * 0.004);
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') ctx.roundRect(x, y, rw, rh, Math.min(4, rw * 0.18));
      else ctx.rect(x, y, rw, rh);
      ctx.fill();
      ctx.stroke();
    }

    // Pokertisch
    {
      const [cx, cy] = toCanvas(w, h, MAP.circle.x, MAP.circle.z);
      ctx.beginPath();
      ctx.arc(cx, cy, (MAP.circle.r / 34) * w, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(92, 20, 26, 0.95)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(216, 178, 100, 0.8)';
      ctx.stroke();
    }

    if (big) {
      ctx.font = `500 ${Math.round(w * 0.014)}px Inter, sans-serif`;
      ctx.fillStyle = 'rgba(245, 238, 218, 0.75)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const r of MAP.rects) {
        if (!r.label) continue;
        const [x, y] = toCanvas(w, h, r.x, r.z);
        ctx.fillText(r.label.toUpperCase(), x, y - (r.kind === 'room' ? 0 : (r.d / 28) * h * 0.72));
      }
      const [px, py] = toCanvas(w, h, MAP.circle.x, MAP.circle.z);
      ctx.fillText('POKER', px, py + (MAP.circle.r / 34) * w + w * 0.016);
      const [ex, ey] = toCanvas(w, h, 0, 13.7);
      ctx.fillText('EINGANG', ex, ey + h * 0.05);
      ctx.fillStyle = 'rgba(216, 178, 100, 0.85)';
      ctx.font = `600 ${Math.round(w * 0.012)}px Inter, sans-serif`;
      const [nx, ny] = toCanvas(w, h, 0, -14);
      ctx.fillText('N', nx, ny + h * 0.026);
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
    drawFloor(mmCtx, mmCanvas.width, mmCanvas.height, false);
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
  mapBody.querySelector('[data-close]').addEventListener('click', () => closeAll());

  function drawBigMap() {
    drawFloor(mapCtx, mapCanvas.width, mapCanvas.height, true);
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
