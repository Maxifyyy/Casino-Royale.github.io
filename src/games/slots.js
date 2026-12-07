import * as THREE from 'three';
import { canvas, tex, drawSymbol, grain } from '../tex.js';
import { chipMesh, brassMat, darkBrassMat, eur, r2 } from '../props.js';
import { createAnimator, easeOut } from '../anim.js';

/* ------------------------------------------------------------------
   Spielautomat: a lacquered cabinet with three reel strips behind glass,
   five paylines, a lever and a blinking marquee. The reels are texture
   windows that scroll and decelerate onto the chosen stop.
------------------------------------------------------------------- */

const MIN = 5;
const N = 8; // symbols per strip
const SYMBOLS = ['seven', 'crown', 'diamond', 'bell', 'cherry', 'bar'];
const WEIGHT = { seven: 2, crown: 4, diamond: 6, bell: 8, cherry: 10, bar: 10 };
const PAY = { seven: 500, crown: 100, diamond: 40, bell: 18, cherry: 12, bar: 8 };
const NAMES = { seven: 'Sieben', crown: 'Krone', diamond: 'Diamant', bell: 'Glocke', cherry: 'Kirsche', bar: 'Bar' };

const LINES = [
  [[0, 0], [1, 0], [2, 0]],
  [[0, 1], [1, 1], [2, 1]],
  [[0, 2], [1, 2], [2, 2]],
  [[0, 0], [1, 1], [2, 2]],
  [[0, 2], [1, 1], [2, 0]],
];

const REEL_Y = 1.12;
const REEL_X = [-0.27, 0, 0.27];
const REEL_W = 0.24;
const REEL_H = 0.56;
const ROW_H = REEL_H / 3;

function weightedSymbol() {
  let total = 0;
  for (const s of SYMBOLS) total += WEIGHT[s];
  let x = Math.random() * total;
  for (const s of SYMBOLS) {
    x -= WEIGHT[s];
    if (x <= 0) return s;
  }
  return 'bar';
}

function reelStrip(symbols) {
  const W = 256;
  const cv = canvas(W, W * symbols.length);
  const ctx = cv.getContext('2d');
  symbols.forEach((kind, i) => {
    const y = i * W;
    const g = ctx.createLinearGradient(0, y, 0, y + W);
    g.addColorStop(0, '#e6d6b0');
    g.addColorStop(0.16, '#fffaf0');
    g.addColorStop(0.5, '#fffdf6');
    g.addColorStop(0.84, '#f6ecd6');
    g.addColorStop(1, '#ddcba4');
    ctx.fillStyle = g;
    ctx.fillRect(0, y, W, W);
    drawSymbol(ctx, kind, W / 2, y + W / 2, W * 0.64);
    ctx.strokeStyle = 'rgba(120, 95, 50, 0.32)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, y + 1, W - 2, W - 2);
  });
  grain(ctx, W, W * symbols.length, 5);
  const t = tex(cv, { aniso: 16 });
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1, 3 / symbols.length);
  return t;
}

function marqueeTexture() {
  const W = 1024, H = 256;
  const cv = canvas(W, H);
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2a0f0c');
  g.addColorStop(0.55, '#12090b');
  g.addColorStop(1, '#2a0f0c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(232, 196, 120, 0.85)';
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, W - 24, H - 24);
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, W - 60, H - 60);
  ctx.fillStyle = '#f6dda2';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 118px "Cormorant Garamond", Georgia, serif';
  ctx.shadowColor = 'rgba(255, 190, 90, 0.95)';
  ctx.shadowBlur = 34;
  ctx.fillText('ROYALE', W / 2, H * 0.46);
  ctx.shadowBlur = 0;
  ctx.font = '600 30px "Inter", sans-serif';
  ctx.fillStyle = 'rgba(246, 221, 162, 0.75)';
  ctx.letterSpacing = '12px';
  ctx.fillText('FÜNF LINIEN', W / 2, H * 0.76);
  return tex(cv, { aniso: 16 });
}

export function createSlots(ctx, opts = {}) {
  const SX = opts.x ?? 11.6;
  const SZ = opts.z ?? -9.6;
  const station = new THREE.Group();
  station.position.set(SX, 0, SZ);
  ctx.scene.add(station);

  const anim = createAnimator();

  const lacquer = new THREE.MeshPhysicalMaterial({
    color: 0x1a100c,
    roughness: 0.22,
    metalness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.14,
    envMapIntensity: 0.9,
  });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xd8d8d8, metalness: 1, roughness: 0.18, envMapIntensity: 1.2 });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffd79a,
    emissive: 0xffb45e,
    emissiveIntensity: 1.5,
    roughness: 0.35,
  });

  /* ---------------------------------------------------------- cabinet */
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.16, 0.74), lacquer);
  plinth.position.y = 0.08;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  station.add(plinth);

  const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(1.19, 0.03, 0.77), darkBrassMat);
  plinthTrim.position.y = 0.165;
  station.add(plinthTrim);

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.44, 0.6), lacquer);
  body.position.y = 0.16 + 0.72;
  body.castShadow = true;
  body.receiveShadow = true;
  station.add(body);

  // brass corner posts on the front
  for (const sx of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.44, 0.035), brassMat);
    post.position.set(sx * 0.483, 0.88, 0.29);
    post.castShadow = true;
    station.add(post);
  }

  /* -------------------------------------------------------- marquee */
  const marquee = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.34, 0.62), lacquer);
  marquee.position.y = 1.77;
  marquee.castShadow = true;
  station.add(marquee);

  const mqTex = marqueeTexture();
  const marqueeFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.92, 0.27),
    new THREE.MeshStandardMaterial({
      map: mqTex,
      emissiveMap: mqTex,
      emissive: 0xffbf7a,
      emissiveIntensity: 0.85,
      roughness: 0.42,
      metalness: 0.2,
    })
  );
  marqueeFace.position.set(0, 1.77, 0.312);
  station.add(marqueeFace);

  const marqueeGlow = new THREE.PointLight(0xffb765, 1.6, 2.4, 2);
  marqueeGlow.position.set(0, 1.72, 0.55);
  station.add(marqueeGlow);

  const crown = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.035, 0.66), brassMat);
  crown.position.y = 1.955;
  station.add(crown);

  // blinking bulbs around the marquee
  const bulbs = [];
  const bulbGeo = new THREE.SphereGeometry(0.022, 10, 8);
  const bulbRow = [];
  for (let i = 0; i < 11; i++) bulbRow.push(-0.46 + i * 0.092);
  for (const x of bulbRow) {
    for (const y of [1.61, 1.945]) {
      const b = new THREE.Mesh(bulbGeo, bulbMat.clone());
      b.position.set(x, y, 0.315);
      station.add(b);
      bulbs.push(b);
    }
  }

  /* ----------------------------------------------------------- reels */
  const strips = [];
  const stripTextures = [];
  const reelWindows = [];
  const stops = [0, 1, 2];

  const reelBack = new THREE.Mesh(
    new THREE.BoxGeometry(0.82, 0.64, 0.02),
    new THREE.MeshStandardMaterial({ color: 0x08070a, roughness: 0.85 })
  );
  reelBack.position.set(0, REEL_Y, 0.298);
  station.add(reelBack);

  for (let r = 0; r < 3; r++) {
    const symbols = [];
    for (let i = 0; i < N; i++) symbols.push(weightedSymbol());
    strips.push(symbols);
    const t = reelStrip(symbols);
    stripTextures.push(t);

    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(REEL_W, REEL_H),
      new THREE.MeshStandardMaterial({
        map: t,
        emissiveMap: t,
        emissive: 0xffffff,
        emissiveIntensity: 0.55,
        roughness: 0.62,
        metalness: 0.04,
        envMapIntensity: 0.4,
      })
    );
    plane.position.set(REEL_X[r], REEL_Y, 0.306);
    station.add(plane);
    reelWindows.push(plane);

    // side shading so the flat strip reads as a curved drum
    const shadeCv = canvas(64, 256);
    const sctx = shadeCv.getContext('2d');
    const sg = sctx.createLinearGradient(0, 0, 0, 256);
    sg.addColorStop(0, 'rgba(0,0,0,0.55)');
    sg.addColorStop(0.28, 'rgba(0,0,0,0)');
    sg.addColorStop(0.72, 'rgba(0,0,0,0)');
    sg.addColorStop(1, 'rgba(0,0,0,0.55)');
    sctx.fillStyle = sg;
    sctx.fillRect(0, 0, 64, 256);
    const shade = new THREE.Mesh(
      new THREE.PlaneGeometry(REEL_W, REEL_H),
      new THREE.MeshBasicMaterial({ map: tex(shadeCv), transparent: true, depthWrite: false })
    );
    shade.position.set(REEL_X[r], REEL_Y, 0.308);
    station.add(shade);
  }

  // dividers between the reels
  for (const x of [-0.135, 0.135]) {
    const div = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.62, 0.028), brassMat);
    div.position.set(x, REEL_Y, 0.318);
    station.add(div);
  }

  // window frame
  const frameParts = [
    [0.84, 0.03, 0, REEL_Y + 0.325],
    [0.84, 0.03, 0, REEL_Y - 0.325],
  ];
  for (const [w, h, x, y] of frameParts) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), brassMat);
    m.position.set(x, y, 0.32);
    station.add(m);
  }
  for (const sx of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.68, 0.05), brassMat);
    m.position.set(sx * 0.417, REEL_Y, 0.32);
    station.add(m);
  }

  // glass
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(0.82, 0.64),
    new THREE.MeshPhysicalMaterial({
      color: 0xcfe4dd,
      metalness: 0.1,
      roughness: 0.06,
      transparent: true,
      opacity: 0.1,
      envMapIntensity: 1.4,
      side: THREE.DoubleSide,
    })
  );
  glass.position.set(0, REEL_Y, 0.334);
  station.add(glass);

  /* ------------------------------------------------------- paylines */
  const rowY = (row) => REEL_Y + (1 - row) * ROW_H;
  const lineMeshes = LINES.map((line) => {
    const [a, b] = [line[0], line[2]];
    const x0 = REEL_X[a[0]];
    const x1 = REEL_X[b[0]];
    const y0 = rowY(a[1]);
    const y1 = rowY(b[1]);
    const len = Math.hypot(x1 - x0, y1 - y0);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(len, 0.014),
      new THREE.MeshBasicMaterial({
        color: 0xffd27a,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0.338);
    mesh.rotation.z = Math.atan2(y1 - y0, x1 - x0);
    station.add(mesh);
    return mesh;
  });
  let lineGlow = 0;
  let activeLines = [];

  /* ---------------------------------------------------------- lever */
  const leverPivot = new THREE.Group();
  leverPivot.position.set(0.56, 0.82, 0.02);
  station.add(leverPivot);
  const leverBase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.1, 14), chrome);
  leverBase.rotation.z = Math.PI / 2;
  leverBase.position.set(0.03, 0, 0);
  station.add(leverBase);
  const leverArm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.52, 10), chrome);
  leverArm.position.y = 0.26;
  leverPivot.add(leverArm);
  const leverKnob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 18, 14), brassMat);
  leverKnob.position.y = 0.53;
  leverPivot.add(leverKnob);
  leverPivot.rotation.z = -0.12;

  /* ------------------------------------------------------- coin tray */
  const tray = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.13, 0.2), lacquer);
  tray.position.set(0, 0.5, 0.36);
  tray.castShadow = true;
  station.add(tray);
  const trayLip = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.02, 0.22), brassMat);
  trayLip.position.set(0, 0.565, 0.36);
  station.add(trayLip);
  const trayInner = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.02, 0.13),
    new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.9 })
  );
  trayInner.position.set(0, 0.578, 0.36);
  station.add(trayInner);

  // decorative button strip under the window
  for (let i = 0; i < 3; i++) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.02, 14), i === 1 ? brassMat : chrome);
    b.rotation.x = Math.PI / 2;
    b.position.set(-0.14 + i * 0.14, 0.7, 0.305);
    station.add(b);
  }

  /* ------------------------------------------------------ bet chips */
  const betChips = [];
  const betSpot = new THREE.Vector3(0, 0.59, 0.36);

  function clearBetChips() {
    betChips.forEach((c) => station.remove(c));
    betChips.length = 0;
  }

  function paintBetChips() {
    clearBetChips();
    const list = [];
    let left = bet;
    const denoms = [1000, 500, 100, 25, 10, 5, 1];
    for (const d of denoms) {
      while (left >= d - 0.001 && list.length < 14) {
        list.push(d);
        left = r2(left - d);
      }
    }
    list.forEach((v, i) => {
      const c = chipMesh(v);
      c.position.set(betSpot.x + (i % 3) * 0.006, betSpot.y + i * 0.0085, betSpot.z + (i % 2) * 0.004);
      c.rotation.y = Math.random() * Math.PI;
      station.add(c);
      betChips.push(c);
    });
  }

  /* ----------------------------------------------------------- state */
  let bet = 0;
  let busy = false;
  let lastWin = 0;

  function symbolAt(reel, row) {
    const s = strips[reel];
    return s[(stops[reel] - 1 + row + N) % N];
  }

  function offsetFor(stop) {
    // The window is 3/8 of the strip tall: centre symbol `stop` in it.
    const v = (6 - stop) / N;
    return ((v % 1) + 1) % 1;
  }

  function setReelOffset(reel, stop) {
    const target = offsetFor(stop);
    stripTextures[reel].offset.y = target;
    return target;
  }

  for (let r = 0; r < 3; r++) {
    stops[r] = Math.floor(Math.random() * N);
    setReelOffset(r, stops[r]);
  }

  /* --------------------------------------------------------- payout */
  function evaluate(stake) {
    const lineBet = stake / LINES.length;
    let total = 0;
    const wins = [];
    LINES.forEach((line, idx) => {
      const syms = line.map(([reel, row]) => symbolAt(reel, row));
      if (syms[0] === syms[1] && syms[1] === syms[2]) {
        const mult = PAY[syms[0]] || 0;
        if (mult > 0) {
          total += mult * lineBet;
          wins.push({ idx, sym: syms[0], mult, three: true });
        }
      } else {
        const counts = {};
        for (const s of syms) counts[s] = (counts[s] || 0) + 1;
        for (const key in counts) {
          if (counts[key] === 2 && (key === 'cherry' || key === 'bar')) {
            total += 0.5 * lineBet;
            wins.push({ idx, sym: key, mult: 0.5, three: false });
            break;
          }
        }
      }
    });
    return { total: r2(total), wins };
  }

  /* ----------------------------------------------------------- spin */
  function renderActions(box) {
    box.innerHTML = '';
    const room = ctx.store.room();
    box.appendChild(
      ctx.button(`+ ${eur(ctx.chip())}`, addBet, { disabled: busy || ctx.chip() > room - bet + 0.004 })
    );
    box.appendChild(
      ctx.button('Drehen', spin, { primary: true, disabled: busy || bet < MIN || bet > room + 0.004 })
    );
    box.appendChild(ctx.button('Einsatz löschen', clearBet, { disabled: busy || bet === 0 }));
  }

  function addBet() {
    if (busy) return;
    const v = ctx.chip();
    if (bet + v > ctx.store.room() + 0.004) {
      ctx.toast('Nicht genug Guthaben für diesen Jeton');
      return;
    }
    bet = r2(bet + v);
    paintBetChips();
    ctx.audio.chip();
    ctx.setStake(bet);
    renderActions(ctx.actions);
  }

  function clearBet() {
    if (busy || bet === 0) return;
    bet = 0;
    clearBetChips();
    ctx.setStake(0);
    renderActions(ctx.actions);
  }

  async function spin() {
    if (busy) return;
    if (bet < MIN) {
      ctx.toast(`Mindesteinsatz ${eur(MIN)}`);
      return;
    }
    if (!ctx.store.can(bet)) {
      ctx.toast('Nicht genug Guthaben');
      return;
    }
    const stake = bet;
    busy = true;
    ctx.spend(stake);
    bet = 0;
    clearBetChips();
    ctx.setStake(0);
    ctx.renderAccount();
    ctx.setHint('Walzen laufen …');
    renderActions(ctx.actions);

    stops[0] = Math.floor(Math.random() * N);
    stops[1] = Math.floor(Math.random() * N);
    stops[2] = Math.floor(Math.random() * N);
    activeLines = [];
    lineGlow = 0;
    lineMeshes.forEach((m) => (m.material.opacity = 0));

    // lever throw
    anim.run(0.28, (u) => {
      leverPivot.rotation.z = -0.12 - 0.55 * Math.sin(u * Math.PI * 0.5);
    }).then(() => {
      anim.run(0.5, (u) => {
        leverPivot.rotation.z = -0.67 + 0.55 * u;
      }, (u) => u * u);
    });

    const durs = [1.55, 2.05, 2.55];
    const runs = [];
    for (let r = 0; r < 3; r++) {
      const t = stripTextures[r];
      const cur = t.offset.y;
      const target = offsetFor(stops[r]);
      // always scroll forward, then add full turns for weight
      let delta = ((target - (cur % 1)) + 1) % 1;
      delta += 3 + r * 0.7;
      const end = cur + delta;
      runs.push(
        anim.run(durs[r], (u) => {
          t.offset.y = cur + delta * u;
        }, easeOut).then(() => {
          t.offset.y = end;
          ctx.audio.tick();
        })
      );
    }
    await Promise.all(runs);

    const result = evaluate(stake);
    lastWin = result.total;
    ctx.setHint('');
    if (result.total > 0) {
      ctx.win(result.total);
      ctx.audio.win(result.total > stake * 4);
      const best = result.wins.reduce((a, b) => (b.mult > a.mult ? b : a), result.wins[0]);
      ctx.flash(
        eur(result.total),
        `${result.wins.length} Linie${result.wins.length > 1 ? 'n' : ''} · ${NAMES[best.sym]} · Einsatz ${eur(stake)}`,
        'win'
      );
      activeLines = result.wins.map((w) => w.idx);
      lineGlow = 2.6;
    } else {
      ctx.audio.lose();
      ctx.flash('Kein Gewinn', `Einsatz ${eur(stake)} verloren`, 'lose');
    }
    ctx.renderAccount();
    busy = false;
    renderActions(ctx.actions);
    ctx.afterRound();
  }

  /* ---------------------------------------------------------- update */
  function update(dt) {
    anim.update(dt);

    // marquee and bulbs breathe
    const t = anim.time;
    marqueeFace.material.emissiveIntensity = 1.15 + Math.sin(t * 2.1) * 0.25;
    bulbs.forEach((b, i) => {
      b.material.emissiveIntensity = 1.1 + Math.max(0, Math.sin(t * 3.2 - i * 0.55)) * 2.6;
    });
    marqueeGlow.intensity = 2.6 + Math.sin(t * 2.1) * 0.5;

    // winning lines pulse, then fade
    if (lineGlow > 0) {
      lineGlow -= dt;
      const p = 0.55 + 0.45 * Math.sin(t * 10);
      lineMeshes.forEach((m) => {
        m.material.opacity = 0;
      });
      activeLines.forEach((idx) => {
        const m = lineMeshes[idx];
        if (m) m.material.opacity = 0.25 + p * 0.55;
      });
      if (lineGlow <= 0) {
        lineMeshes.forEach((m) => (m.material.opacity = 0));
        activeLines = [];
      }
    }
  }

  return {
    id: opts.id ?? 'slots',
    name: opts.name ?? 'Spielautomat',
    hidden: opts.hidden ?? false,
    blurb: 'Drei Walzen, fünf Gewinnlinien und ein Hebel, der nie lange stillsteht.',
    tagline: 'Der Automat — fünf Linien, drei Walzen, kein Erbarmen.',
    hint: 'Einsatz mit den Jetons aufbauen, dann den Hebel ziehen.',
    meta: ['ab 5 €', '500 : 1'],
    camera: { pos: [SX, 2.05, SZ + 3.35], look: [SX, 1.3, SZ + 0.1], fov: 42 },
    station,
    stake: () => bet,
    enter() {
      renderActions(ctx.actions);
      ctx.setStake(bet);
      ctx.setHint('Einsatz mit den Jetons aufbauen, dann den Hebel ziehen.');
    },
    leave() {},
    update,
    renderActions,
    reset() {
      anim.clear();
      busy = false;
      bet = 0;
      clearBetChips();
      stops[0] = Math.floor(Math.random() * N);
      stops[1] = Math.floor(Math.random() * N);
      stops[2] = Math.floor(Math.random() * N);
      for (let r = 0; r < 3; r++) setReelOffset(r, stops[r]);
      lineGlow = 0;
      activeLines = [];
      lineMeshes.forEach((m) => (m.material.opacity = 0));
      ctx.setStake(0);
    },
  };
}
