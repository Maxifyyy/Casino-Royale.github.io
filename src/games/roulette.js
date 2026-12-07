import * as THREE from 'three';
import { felt, wood, marble, canvas, tex, normalFrom, numberRing } from '../tex.js';
import { chipMesh, tableBase, brassMat, darkBrassMat, rnd, eur } from '../props.js';
import { RED, ORDER, SEG, multiplier } from './roulette-rules.js';

/* ------------------------------------------------------------------
   European roulette: 37 pockets, a real ball track, a felt cloth you
   place chips on, and a wheel that decelerates into the winning number.
------------------------------------------------------------------- */

const MIN = 10;

const CW = 2.9;
const CD = 1.02;
const CLOTH_Z = 0.6;
const PX = 2048;
const PY = 742;
const GRID = { x0: 88, x1: PX - 18, y0: 16, y1: 468 };
const COL_W = (GRID.x1 - GRID.x0) / 12;
const ROW_H = (GRID.y1 - GRID.y0) / 3;

function feltCloth() {
  const cv = canvas(PX, PY);
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, PY);
  g.addColorStop(0, '#0e4c39');
  g.addColorStop(0.6, '#0b3d2e');
  g.addColorStop(1, '#0d4735');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PX, PY);
  // felt weave
  ctx.globalAlpha = 0.14;
  for (let i = 0; i < PX; i += 3) {
    ctx.strokeStyle = i % 6 ? '#0a3527' : '#16795a';
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, PY);
    ctx.stroke();
  }
  for (let i = 0; i < PY; i += 3) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(PX, i);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const gold = 'rgba(226, 198, 132, 0.62)';
  const label = '#f4ecd6';

  function cell(x, y, w, h, fill) {
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fillRect(x, y, w, h);
    }
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  }
  function text(t, x, y, size, color = label, weight = 600) {
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px "Inter", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t, x, y);
  }
  function serif(t, x, y, size, color = label) {
    ctx.fillStyle = color;
    ctx.font = `600 ${size}px "Cormorant Garamond", Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t, x, y);
  }

  // zero
  cell(18, GRID.y0, 66, GRID.y1 - GRID.y0, '#0a6b40');
  serif('0', 51, (GRID.y0 + GRID.y1) / 2, 54);

  // numbers 1..36: column = (n-1)/3, row = (n-1)%3
  for (let n = 1; n <= 36; n++) {
    const c = Math.floor((n - 1) / 3);
    const r = (n - 1) % 3;
    const x = GRID.x0 + c * COL_W;
    const y = GRID.y0 + r * ROW_H;
    cell(x, y, COL_W, ROW_H, RED.has(n) ? '#a3231d' : '#14151a');
    serif(String(n), x + COL_W / 2, y + ROW_H / 2 + 2, 46);
  }

  // dozens
  const dz = [['1. DUTZEND', 1, 12], ['2. DUTZEND', 13, 24], ['3. DUTZEND', 25, 36]];
  dz.forEach(([t, a, b], i) => {
    const x = GRID.x0 + i * COL_W * 4;
    cell(x, 480, COL_W * 4, 92, 'rgba(255,255,255,0.03)');
    text(t, x + COL_W * 2, 526, 26);
    ctx.globalAlpha = 0.5;
    text(`${a}–${b}`, x + COL_W * 2, 554, 15, '#cbbf9f', 500);
    ctx.globalAlpha = 1;
  });

  // even money
  const out = [
    ['1–18', 'low'], ['GERADE', 'even'], ['ROT', 'red'],
    ['SCHWARZ', 'black'], ['UNGERADE', 'odd'], ['19–36', 'high'],
  ];
  out.forEach(([t, k], i) => {
    const x = GRID.x0 + i * (COL_W * 2);
    const w = COL_W * 2;
    if (k === 'red') cell(x, 586, w, 100, '#a3231d');
    else if (k === 'black') cell(x, 586, w, 100, '#14151a');
    else cell(x, 586, w, 100, 'rgba(255,255,255,0.03)');
    text(t, x + w / 2, 636, k === 'red' || k === 'black' ? 24 : 22);
  });

  // border
  ctx.strokeStyle = 'rgba(226, 198, 132, 0.5)';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, PX - 16, PY - 16);

  return tex(cv, { aniso: 16 });
}

/** Ring geometry in the XZ plane with u running once around. */
function ringGeo(rIn, rOut, segments, vIn = 0, vOut = 1) {
  const g = new THREE.BufferGeometry();
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    pos.push(rIn * c, 0, rIn * s);
    uv.push(i / segments, vIn);
    pos.push(rOut * c, 0, rOut * s);
    uv.push(i / segments, vOut);
  }
  for (let i = 0; i < segments; i++) {
    const a = i * 2, b = i * 2 + 1, c = i * 2 + 2, d = i * 2 + 3;
    idx.push(a, c, b, b, c, d);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function buildWheel(wheelTex) {
  const group = new THREE.Group();
  const stat = new THREE.Group();
  group.add(stat);

  const bowlMat = new THREE.MeshPhysicalMaterial({
    color: 0x3a1a12,
    roughness: 0.28,
    metalness: 0.08,
    clearcoat: 0.7,
    clearcoatRoughness: 0.25,
    envMapIntensity: 0.8,
  });

  // outer plinth and bowl profile
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.665, 0.685, 0.07, 64), bowlMat);
  plinth.position.y = -0.035;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  stat.add(plinth);

  const profile = [
    [0.155, 0.03], [0.335, 0.028], [0.415, 0.022], [0.565, 0.022],
    [0.59, 0.045], [0.612, 0.095], [0.638, 0.15], [0.658, 0.178], [0.668, 0.188],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(profile, 72), bowlMat);
  bowl.material.side = THREE.DoubleSide;
  bowl.receiveShadow = true;
  stat.add(bowl);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.664, 0.016, 12, 84), brassMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.188;
  stat.add(rim);

  // ball track: polished inner band
  const track = new THREE.Mesh(
    ringGeo(0.598, 0.622, 96),
    new THREE.MeshStandardMaterial({ color: 0x7a4529, roughness: 0.22, metalness: 0.35, envMapIntensity: 0.9 })
  );
  track.position.y = 0.148;
  stat.add(track);

  /* ----- rotating head: number ring, frets, cone and turret ----- */
  const head = new THREE.Group();
  group.add(head);

  const numbers = new THREE.Mesh(
    ringGeo(0.42, 0.565, 148),
    new THREE.MeshStandardMaterial({
      map: wheelTex, roughness: 0.4, metalness: 0.16, envMapIntensity: 0.8,
      emissive: 0x241a10, emissiveIntensity: 0.7, side: THREE.DoubleSide,
    })
  );
  numbers.position.y = 0.026;
  head.add(numbers);

  const fretMat = new THREE.MeshStandardMaterial({ color: 0xd9b164, metalness: 1, roughness: 0.3, envMapIntensity: 1.2 });
  for (let i = 0; i < 37; i++) {
    const a = i * SEG;
    const fret = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.034, 0.146), fretMat);
    fret.position.set(Math.cos(a) * 0.493, 0.044, Math.sin(a) * 0.493);
    fret.rotation.y = Math.PI / 2 - a;
    fret.castShadow = true;
    head.add(fret);
  }

  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.42, 0.09, 48, 1, true), bowlMat);
  cone.material = new THREE.MeshPhysicalMaterial({
    color: 0x4a2418,
    roughness: 0.3,
    metalness: 0.1,
    clearcoat: 0.8,
    envMapIntensity: 0.8,
    side: THREE.DoubleSide,
  });
  cone.position.y = 0.068;
  cone.receiveShadow = true;
  head.add(cone);

  const coneCap = new THREE.Mesh(ringGeo(0.42, 0.425, 64), fretMat);
  coneCap.position.y = 0.112;
  head.add(coneCap);

  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.075, 0.08, 20), brassMat);
  turret.position.y = 0.15;
  head.add(turret);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.3), brassMat);
    arm.position.set(Math.cos(a) * 0.15, 0.13, Math.sin(a) * 0.15);
    arm.rotation.y = Math.PI / 2 - a;
    head.add(arm);
  }
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.032, 20, 16), brassMat);
  knob.position.y = 0.205;
  head.add(knob);

  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.027, 22, 16),
    new THREE.MeshStandardMaterial({ color: 0xf7f4ec, metalness: 0.35, roughness: 0.14, envMapIntensity: 1.6 })
  );
  ball.castShadow = true;
  group.add(ball);

  return { group, head, ball, stat };
}

export function createRoulette(ctx) {
  const station = new THREE.Group();
  station.position.set(0, 0, 1.6);
  ctx.scene.add(station);

  const woodTex = wood([1, 1], true);
  const feltTex = felt([3, 3]);
  const marbleTex = marble([1, 1]);

  const clothTexture = feltCloth();
  const wheelTex = numberRing(ORDER, RED, 37);

  const base = tableBase({ w: 3.3, d: 2.35, h: 0.84, feltTex, woodTex });
  station.add(base.group);
  const topY = base.topY;

  // betting cloth
  const cloth = new THREE.Mesh(
    new THREE.PlaneGeometry(CW, CD),
    new THREE.MeshStandardMaterial({
      map: clothTexture,
      roughness: 0.92,
      metalness: 0,
      normalMap: tex(normalFrom(clothTexture.image, 0.7), { srgb: false }),
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    })
  );
  cloth.rotation.x = -Math.PI / 2;
  cloth.position.set(0, topY + 0.002, CLOTH_Z);
  cloth.receiveShadow = true;
  station.add(cloth);

  // gold frame around the cloth
  const frameW = CW + 0.06;
  const frameD = CD + 0.06;
  for (const [w, d, x, z] of [
    [frameW, 0.012, 0, CLOTH_Z - frameD / 2],
    [frameW, 0.012, 0, CLOTH_Z + frameD / 2],
    [0.012, frameD, -frameW / 2, CLOTH_Z],
    [0.012, frameD, frameW / 2, CLOTH_Z],
  ]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.008, d), brassMat);
    bar.position.set(x, topY + 0.004, z);
    station.add(bar);
  }

  // wheel
  const wheel = buildWheel(wheelTex);
  wheel.group.scale.setScalar(0.9);
  wheel.group.position.set(0, topY + 0.004, -0.55);
  station.add(wheel.group);

  // dark leather inlay ring under the wheel
  const inlay = new THREE.Mesh(
    new THREE.CylinderGeometry(0.72, 0.72, 0.012, 64),
    new THREE.MeshStandardMaterial({ color: 0x1a1512, roughness: 0.72, metalness: 0.06 })
  );
  inlay.position.set(0, topY + 0.001, -0.55);
  inlay.receiveShadow = true;
  station.add(inlay);

  // a small dedicated lamp over the wheel so the pockets stay readable
  const wheelLight = new THREE.PointLight(0xffd9a8, 3.4, 2.4, 2);
  wheelLight.position.set(0, topY + 1.12, -0.55);
  station.add(wheelLight);

  // the ball rests in a pocket before the first spin
  {
    const a = (ORDER.indexOf(11) + 0.5) * SEG;
    wheel.ball.position.set(Math.cos(a) * 0.493, 0.05, Math.sin(a) * 0.493);
  }

  // decorative chip tray with a couple of stacks
  const tray = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.02, 0.13), darkBrassMat);
  tray.position.set(-1.42, topY + 0.012, -0.95);
  station.add(tray);
  for (let i = 0; i < 8; i++) {
    const c = chipMesh([5, 25, 100, 500][i % 4]);
    c.position.set(-1.62 + (i % 4) * 0.13, topY + 0.03 + Math.floor(i / 4) * 0.009, -0.95);
    station.add(c);
  }

  // plaque
  const plaqueCv = canvas(512, 128);
  const pctx = plaqueCv.getContext('2d');
  pctx.fillStyle = '#0b1712';
  pctx.fillRect(0, 0, 512, 128);
  pctx.strokeStyle = 'rgba(216,178,100,0.7)';
  pctx.lineWidth = 5;
  pctx.strokeRect(8, 8, 496, 112);
  pctx.fillStyle = '#e8cd90';
  pctx.font = '600 46px "Cormorant Garamond", Georgia, serif';
  pctx.textAlign = 'center';
  pctx.textBaseline = 'middle';
  pctx.fillText('ROULETTE', 256, 54);
  pctx.font = '500 22px "Inter", sans-serif';
  pctx.fillStyle = 'rgba(232,205,144,0.7)';
  pctx.fillText('EINZELNULL · 37 FÄCHER', 256, 92);
  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(0.86, 0.215),
    new THREE.MeshStandardMaterial({ map: tex(plaqueCv, { aniso: 16 }), roughness: 0.5, metalness: 0.25 })
  );
  plaque.rotation.x = -Math.PI / 2;
  plaque.position.set(0.95, topY + 0.003, 1.42);
  station.add(plaque);

  /* ------------------------------------------------------------ betting */
  const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
  const hits = [];
  const bets = new Map();
  let lastBets = null;
  let busy = false;
  let spin = null;
  let highlight = null;
  let highlightT = 0;

  const toLocal = (pxPx, pyPx) => ({
    x: ((pxPx / PX) - 0.5) * CW,
    z: ((pyPx / PY) - 0.5) * CD + CLOTH_Z,
  });

  function hitMesh(px, py, w, h, key) {
    const c = toLocal(px + w / 2, py + h / 2);
    const m = new THREE.Mesh(new THREE.PlaneGeometry((w / PX) * CW, (h / PY) * CD), hitMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(c.x, topY + 0.012, c.z);
    m.userData = { bet: key, cx: c.x, cz: c.z };
    station.add(m);
    hits.push(m);
    return m;
  }

  hitMesh(18, GRID.y0, 66, GRID.y1 - GRID.y0, 'n0');
  for (let n = 1; n <= 36; n++) {
    const c = Math.floor((n - 1) / 3);
    const r = (n - 1) % 3;
    hitMesh(GRID.x0 + c * COL_W, GRID.y0 + r * ROW_H, COL_W, ROW_H, 'n' + n);
  }
  [['d1', 1, 12], ['d2', 13, 24], ['d3', 25, 36]].forEach(([k, a, b], i) => {
    hitMesh(GRID.x0 + i * COL_W * 4, 480, COL_W * 4, 92, k);
  });
  ['low', 'even', 'red', 'black', 'odd', 'high'].forEach((k, i) => {
    hitMesh(GRID.x0 + i * COL_W * 2, 586, COL_W * 2, 100, k);
  });

  const chipGeoPlace = (key) => hits.find((h) => h.userData.bet === key);

  function total() {
    let t = 0;
    for (const b of bets.values()) t += b.amount;
    return t;
  }

  function chipsFor(key, amount) {
    const entry = bets.get(key) || { amount: 0, chips: [] };
    const hit = chipGeoPlace(key);
    if (!hit) return;
    const idx = entry.chips.length;
    const m = chipMesh(amount);
    m.position.set(
      hit.userData.cx + rnd(-0.012, 0.012),
      topY + 0.016 + idx * 0.0085,
      hit.userData.cz + rnd(-0.012, 0.012)
    );
    m.rotation.y = rnd(0, Math.PI);
    m.userData.appear = 0;
    m.userData.baseY = m.position.y;
    m.position.y += 0.12;
    entry.chips.push(m);
    entry.amount += amount;
    bets.set(key, entry);
    station.add(m);
  }

  function place(key) {
    if (busy) return;
    if (!ctx.store.can(ctx.chip())) {
      ctx.toast('Nicht genug Guthaben für diesen Jeton');
      return;
    }
    const amount = ctx.chip();
    ctx.spend(amount);
    chipsFor(key, amount);
    ctx.audio.chip();
    ctx.setStake(total());
    paintControls();
  }

  function clearBets(silent = false) {
    if (busy) return;
    const refund = total();
    if (refund > 0) ctx.win(refund);
    for (const entry of bets.values()) {
      for (const c of entry.chips) station.remove(c);
    }
    bets.clear();
    ctx.setStake(0);
    if (!silent) paintControls();
    ctx.renderAccount();
  }

  function repeat() {
    if (busy || !lastBets) return;
    const wanted = lastBets.reduce((a, b) => a + b.amount, 0);
    if (!ctx.store.can(wanted)) {
      ctx.toast(`Für die Wiederholung fehlen ${eur(wanted - ctx.store.room())}`);
      return;
    }
    clearBets(true);
    for (const b of lastBets) {
      const amount = b.amount;
      const steps = Math.min(4, Math.ceil(amount / Math.max(ctx.chip(), 1)));
      for (let i = 0; i < steps; i++) {
        ctx.spend(amount / steps);
        chipsFor(b.key, amount / steps);
      }
    }
    ctx.audio.chip();
    ctx.setStake(total());
    ctx.renderAccount();
    paintControls();
  }


  /* ------------------------------------------------------------- spin */
  function makePlan(n) {
    const T = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 2.4 : 7.2;
    const T1 = T * 0.5;
    const TL = T * 0.78;
    const AW = (170 + Math.random() * 120) * (Math.PI / 180);
    const W0 = Math.random() * Math.PI * 2;
    const pocket = (ORDER.indexOf(n) + 0.5) * SEG;
    const B0 = Math.random() * Math.PI * 2;
    const om = 13.5;
    const tau = 1.15;

    const wheelAt = (t) => W0 + AW * (1 - Math.pow(1 - Math.min(1, t / T), 4));
    const freeBallAt = (t) => B0 + om * tau * (1 - Math.exp(-t / tau));

    const A1 = freeBallAt(T1);
    const target = pocket - wheelAt(TL);
    let delta = target - A1;
    delta = Math.atan2(Math.sin(delta), Math.cos(delta));
    const dir = delta < 0 ? -1 : 1;
    delta = Math.abs(delta) + Math.PI * 2 * (1.1 + Math.random() * 0.5);
    delta *= dir;

    return {
      T, T1, TL, n, pocket,
      wheelAt,
      at(t) {
        const W = wheelAt(t);
        let beta, rho, y;
        if (t < T1) {
          beta = freeBallAt(t);
          rho = 0.606 - 0.004 * (t / T1);
          y = 0.176;
        } else if (t < TL) {
          const u = (t - T1) / (TL - T1);
          const e = u * u * (3 - 2 * u);
          beta = A1 + delta * e;
          rho = 0.606 + (0.493 - 0.606) * e;
          const hop = Math.abs(Math.sin(u * Math.PI * 3.1)) * (1 - u) * 0.062;
          y = 0.176 + (0.05 - 0.176) * e + hop;
        } else {
          beta = pocket - W;
          const rattle = Math.max(0, 1 - (t - TL) / 0.5);
          beta += Math.sin((t - TL) * 34) * 0.004 * rattle;
          rho = 0.493;
          y = 0.05;
        }
        return { W, beta, rho, y };
      },
    };
  }

  function updateSpin(dt) {
    if (!spin) return;
    spin.t += dt;
    const s = spin;
    const t = Math.min(s.plan.T, s.t);
    const o = s.plan.at(t);
    wheel.head.rotation.y = o.W;
    wheel.ball.position.set(Math.cos(o.beta) * o.rho, o.y, Math.sin(o.beta) * o.rho);
    if (s.t >= s.plan.T && !s.done) {
      s.done = true;
      const head = s.plan.n;
      wheel.head.rotation.y = s.plan.wheelAt(s.plan.T);
      const settle = s.plan.at(s.plan.T);
      wheel.ball.position.set(Math.cos(settle.beta) * 0.493, 0.05, Math.sin(settle.beta) * 0.493);
      finishSpin(head);
    }
  }

  async function finishSpin(n) {
    let ret = 0;
    let stake = 0;
    const winning = [];
    for (const [key, b] of bets) {
      stake += b.amount;
      const m = multiplier(key, n);
      if (m > 0) {
        ret += b.amount * m;
        winning.push(key);
      }
    }
    ret = Math.round(ret * 100) / 100;
    if (ret > 0) ctx.win(ret);

    const color = n === 0 ? 'Grün' : RED.has(n) ? 'Rot' : 'Schwarz';
    const net = Math.round((ret - stake) * 100) / 100;
    if (ret > 0) {
      ctx.audio.win(ret > stake * 3);
      ctx.flash(String(n), `${color} · ${net >= 0 ? '+' : ''}${eur(net)}`, net >= 0 ? 'win' : 'lose');
    } else {
      ctx.audio.lose();
      ctx.flash(String(n), `${color} · ${eur(-stake)}`, 'lose');
    }

    // mark the winning pocket
    const winHit = hits.find((h) => h.userData.bet === 'n' + n);
    if (winHit) {
      highlight = winHit;
      highlightT = 0;
      winHit.material = winHit.material.clone();
    }

    // sweep the losing chips away
    const doomed = [];
    for (const [key, b] of bets) {
      const won = multiplier(key, n) > 0;
      for (const c of b.chips) doomed.push({ mesh: c, won });
    }
    bets.clear();
    ctx.setStake(0);
    ctx.renderAccount();
    doomed.forEach(({ mesh, won }, i) => {
      setTimeout(() => {
        mesh.userData.sweep = 0;
        mesh.userData.won = won;
      }, i * 30);
    });

    busy = false;
    spin = null;
    ctx.afterRound();
    paintControls();
  }

  function doSpin() {
    if (busy) return;
    const stake = total();
    if (stake < MIN) {
      ctx.toast(`Mindesteinsatz ${eur(MIN)} — setzen Sie mehr Jetons.`);
      return;
    }
    busy = true;
    lastBets = Array.from(bets.entries()).map(([key, b]) => ({ key, amount: b.amount }));
    paintControls();
    ctx.audio.spin(6.8);
    ctx.setHint('Nichts geht mehr — die Kugel rollt.');
    const n = Math.floor(Math.random() * 37);
    spin = { plan: makePlan(n), t: 0, done: false };
    setTimeout(() => {
      if (busy) ctx.setHint('');
    }, 7200);
  }

  /* -------------------------------------------------------- interaction */
  function pick(raycaster) {
    const hit = raycaster.intersectObjects(hits, false)[0];
    if (!hit) return null;
    return hit.object;
  }

  function onPointer(raycaster) {
    if (busy) return;
    const hit = pick(raycaster);
    if (!hit) return;
    place(hit.userData.bet);
  }

  function hover(raycaster) {
    if (busy) return false;
    return !!pick(raycaster);
  }

  /* ----------------------------------------------------------- visuals */
  function renderActions(box) {
    box.innerHTML = '';
    box.appendChild(
      ctx.button('Drehen', doSpin, { primary: true, disabled: busy || total() < MIN })
    );
    box.appendChild(ctx.button('Einsätze löschen', () => clearBets(), { disabled: busy || total() === 0 }));
    box.appendChild(ctx.button('Letzte Einsätze', repeat, { disabled: busy || !lastBets }));
  }
  const paintControls = () => renderActions(ctx.actions);

  function update(dt) {
    updateSpin(dt);

    // chips falling into place
    station.children.forEach((c) => {
      if (c.userData.appear !== undefined && c.userData.appear < 1) {
        c.userData.appear = Math.min(1, c.userData.appear + dt * 7);
        const u = c.userData.appear;
        c.position.y = c.userData.baseY + (1 - u) * (1 - u) * 0.12;
      }
      if (c.userData.sweep !== undefined) {
        c.userData.sweep += dt * 2.4;
        const u = Math.min(1, c.userData.sweep);
        c.position.y = c.userData.baseY - u * 0.35;
        c.scale.setScalar(Math.max(0.001, 1 - u));
        if (u >= 1) {
          station.remove(c);
        }
      }
    });

    if (highlight) {
      highlightT += dt;
      const pulse = 0.5 + 0.5 * Math.sin(highlightT * 9);
      highlight.material.opacity = 0.16 + pulse * 0.2;
      highlight.material.color.setHex(0xffd98a);
      if (highlightT > 2.4) {
        highlight.material.opacity = 0;
        highlight = null;
      }
    }

    // turret glints slowly when idle
    if (!spin) {
      wheel.head.rotation.y += dt * 0.004;
    }
  }

  return {
    id: 'roulette',
    name: 'Roulette',
    blurb: 'Ein Kessel, 37 Fächer, eine Null. Setzen Sie direkt auf den Filz.',
    tagline: 'Roulette — der Kessel dreht sich, bis nur eine Zahl übrig bleibt.',
    hint: 'Klicken Sie auf den Filz, um Jetons zu setzen.',
    meta: ['ab 10 €', '35 : 1'],
    camera: { pos: [0, 3.12, 5.45], look: [0, 1.02, 1.42], fov: 40 },
    station,
    stake: total,
    enter() {
      renderActions(ctx.actions);
      ctx.setStake(total());
      ctx.setHint('Klicken Sie auf den Filz, um Jetons zu setzen.');
    },
    leave() {},
    update,
    onPointer,
    hover,
    renderActions,
    reset() {
      clearBets(true);
      lastBets = null;
      busy = false;
      spin = null;
    },
  };
}
