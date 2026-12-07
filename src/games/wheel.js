import * as THREE from 'three';
import { wood, marble, canvas, tex, drawSymbol, grain } from '../tex.js';
import { chipMesh, brassMat, darkBrassMat, rnd, eur } from '../props.js';
import { createAnimator } from '../anim.js';

/* ------------------------------------------------------------------
   Das Glücksrad: ein grosses Geldrad mit 24 Feldern, Goldstiften und
   einem Zeiger. Gesetzt wird auf Rot, Schwarz oder Gold.
------------------------------------------------------------------- */

const MIN = 10;
const TAU = Math.PI * 2;
const SEGMENTS = 24;
const SEG = TAU / SEGMENTS;
const WHEEL_Y = 1.66;
const WHEEL_R = 0.95;
const LEDGE_TOP = 0.7;
const LEDGE_Z = 1.02;

const PAY = { red: 1, black: 1, gold: 5 };
const NAMES = { red: 'ROT', black: 'SCHWARZ', gold: 'GOLD' };
const SPOT_X = { red: -0.6, black: 0, gold: 0.6 };

/** 4 gold, 10 red, 10 black — gold every sixth segment. */
function buildLayout() {
  const kinds = new Array(SEGMENTS).fill(null);
  for (let i = 0; i < SEGMENTS; i += 6) kinds[i] = 'gold';
  let alt = 0;
  for (let i = 0; i < SEGMENTS; i++) {
    if (!kinds[i]) kinds[i] = alt++ % 2 === 0 ? 'red' : 'black';
  }
  return kinds;
}

const KINDS = buildLayout();
const SYMBOL_FOR = { gold: 'crown', red: 'seven', black: 'diamond' };
const MEDALLION = new Map();

function medallion(kind) {
  if (MEDALLION.has(kind)) return MEDALLION.get(kind);
  const S = 256;
  const cv = canvas(S, S);
  const c = cv.getContext('2d');
  const g = c.createRadialGradient(S * 0.38, S * 0.32, 6, S / 2, S / 2, S * 0.52);
  g.addColorStop(0, '#fffaf0');
  g.addColorStop(0.72, '#f2e6c8');
  g.addColorStop(1, '#d5c199');
  c.fillStyle = g;
  c.beginPath();
  c.arc(S / 2, S / 2, S * 0.42, 0, TAU);
  c.fill();
  c.strokeStyle = 'rgba(150, 112, 42, 0.85)';
  c.lineWidth = 5;
  c.stroke();
  c.beginPath();
  c.arc(S / 2, S / 2, S * 0.365, 0, TAU);
  c.lineWidth = 1.5;
  c.strokeStyle = 'rgba(150, 112, 42, 0.4)';
  c.stroke();
  drawSymbol(c, SYMBOL_FOR[kind] || 'star', S / 2, S / 2, S * 0.5);
  grain(c, S, S, 4);
  const t = tex(cv, { aniso: 8 });
  MEDALLION.set(kind, t);
  return t;
}

/** Ledge cloth: felt with three printed bet circles. */
function ledgeCloth() {
  const W = 1024;
  const H = 288;
  const cv = canvas(W, H);
  const c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0f4c39');
  g.addColorStop(0.6, '#0a3a2b');
  g.addColorStop(1, '#0c4735');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.globalAlpha = 0.13;
  for (let i = 0; i < W; i += 3) {
    c.strokeStyle = i % 6 ? '#0a3527' : '#167a5a';
    c.beginPath();
    c.moveTo(i, 0);
    c.lineTo(i, H);
    c.stroke();
  }
  for (let i = 0; i < H; i += 3) {
    c.beginPath();
    c.moveTo(0, i);
    c.lineTo(W, i);
    c.stroke();
  }
  c.globalAlpha = 1;

  const spots = [
    { x: 168, label: 'ROT', pay: '1 : 1', color: '#a3231d' },
    { x: 512, label: 'SCHWARZ', pay: '1 : 1', color: '#14151a' },
    { x: 856, label: 'GOLD', pay: '5 : 1', color: '#b8892f' },
  ];
  for (const s of spots) {
    const cy = 150;
    c.beginPath();
    c.arc(s.x, cy, 104, 0, TAU);
    c.fillStyle = s.color;
    c.fill();
    c.lineWidth = 5;
    c.strokeStyle = 'rgba(232, 205, 144, 0.85)';
    c.stroke();
    c.beginPath();
    c.arc(s.x, cy, 88, 0, TAU);
    c.lineWidth = 1.6;
    c.strokeStyle = 'rgba(232, 205, 144, 0.45)';
    c.stroke();
    c.fillStyle = '#f6eeda';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '700 27px "Inter", system-ui, sans-serif';
    c.fillText(s.label, s.x, cy - 8);
    c.font = '600 22px "Cormorant Garamond", Georgia, serif';
    c.fillStyle = 'rgba(246, 238, 218, 0.78)';
    c.fillText(s.pay, s.x, cy + 26);
  }

  c.strokeStyle = 'rgba(226, 198, 132, 0.42)';
  c.lineWidth = 4;
  c.strokeRect(8, 8, W - 16, H - 16);
  return tex(cv, { aniso: 16 });
}

/** Flat annular sector with real thickness. */
function sectorGeo(rIn, rOut, a0, a1, depth) {
  const shape = new THREE.Shape();
  shape.moveTo(Math.cos(a0) * rOut, Math.sin(a0) * rOut);
  shape.absarc(0, 0, rOut, a0, a1, false);
  shape.lineTo(Math.cos(a1) * rIn, Math.sin(a1) * rIn);
  shape.absarc(0, 0, rIn, a1, a0, true);
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: 16,
    steps: 1,
  });
  g.translate(0, 0, -depth / 2);
  g.computeVertexNormals();
  return g;
}

export function createWheel(ctx) {
  const station = new THREE.Group();
  station.position.set(-11.6, 0, -9.6);
  ctx.scene.add(station);

  const woodTex = wood([1, 1], true);
  const marbleTex = marble([1, 1]);

  const anim = createAnimator();
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  /* ------------------------------------------------------------- stand */
  const basePedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.52, 0.14, 48),
    new THREE.MeshStandardMaterial({
      map: marbleTex.map,
      normalMap: marbleTex.normal,
      roughnessMap: marbleTex.rough,
      roughness: 0.2,
      metalness: 0.08,
      envMapIntensity: 0.9,
    })
  );
  basePedestal.position.y = 0.07;
  basePedestal.castShadow = true;
  basePedestal.receiveShadow = true;
  station.add(basePedestal);

  const baseRing = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.018, 10, 64), brassMat);
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = 0.145;
  station.add(baseRing);

  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 1.6, 24), brassMat);
  column.position.set(0, 0.9, -0.34);
  column.castShadow = true;
  station.add(column);

  const yoke = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.44, 16), brassMat);
  yoke.rotation.x = Math.PI / 2;
  yoke.position.set(0, WHEEL_Y, -0.17);
  station.add(yoke);

  const pointerBeam = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.44), brassMat);
  pointerBeam.position.set(0, WHEEL_Y + 0.25, -0.16);
  pointerBeam.castShadow = true;
  station.add(pointerBeam);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.022, 10, 24), darkBrassMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, WHEEL_Y, -0.34);
  station.add(collar);

  /* -------------------------------------------------------- felt ledge */
  const ledgeBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, LEDGE_TOP, 0.56),
    new THREE.MeshStandardMaterial({
      map: woodTex.map,
      normalMap: woodTex.normal,
      roughnessMap: woodTex.rough,
      roughness: 0.36,
      metalness: 0.03,
    })
  );
  ledgeBody.position.set(0, LEDGE_TOP / 2, LEDGE_Z);
  ledgeBody.castShadow = true;
  ledgeBody.receiveShadow = true;
  station.add(ledgeBody);

  const ledgeTop = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 0.56),
    new THREE.MeshStandardMaterial({
      map: ledgeCloth(),
      roughness: 0.94,
      metalness: 0,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    })
  );
  ledgeTop.rotation.x = -Math.PI / 2;
  ledgeTop.position.set(0, LEDGE_TOP + 0.002, LEDGE_Z);
  ledgeTop.receiveShadow = true;
  station.add(ledgeTop);

  const ledgeTrim = new THREE.Mesh(new THREE.BoxGeometry(1.93, 0.02, 0.59), brassMat);
  ledgeTrim.position.set(0, LEDGE_TOP + 0.006, LEDGE_Z);
  station.add(ledgeTrim);
  ledgeTop.position.y = LEDGE_TOP + 0.018;

  /* ------------------------------------------------------------ wheel */
  const root = new THREE.Group();
  root.position.set(0, WHEEL_Y, 0);
  station.add(root);

  const rotor = new THREE.Group();
  root.add(rotor);

  const backPlate = new THREE.Mesh(
    new THREE.CylinderGeometry(WHEEL_R - 0.02, WHEEL_R - 0.02, 0.06, 64),
    new THREE.MeshStandardMaterial({ color: 0x150b08, roughness: 0.6, metalness: 0.25 })
  );
  backPlate.rotation.x = Math.PI / 2;
  backPlate.position.z = -0.045;
  backPlate.castShadow = true;
  rotor.add(backPlate);

  const matRed = new THREE.MeshPhysicalMaterial({
    color: 0x8f1d20, roughness: 0.36, metalness: 0.18, clearcoat: 0.55, clearcoatRoughness: 0.35, envMapIntensity: 0.85,
  });
  const matBlack = new THREE.MeshPhysicalMaterial({
    color: 0x121317, roughness: 0.34, metalness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.3, envMapIntensity: 0.9,
  });
  const matGold = new THREE.MeshPhysicalMaterial({
    color: 0xb8892f, roughness: 0.24, metalness: 0.9, clearcoat: 0.4, clearcoatRoughness: 0.25, envMapIntensity: 1.3,
  });
  const matFor = { red: matRed, black: matBlack, gold: matGold };

  const depth = 0.05;
  for (let i = 0; i < SEGMENTS; i++) {
    const kind = KINDS[i];
    const a0 = (i - 0.5) * SEG;
    const a1 = (i + 0.5) * SEG;
    const wedge = new THREE.Mesh(sectorGeo(0.2, WHEEL_R - 0.035, a0, a1, depth), matFor[kind]);
    wedge.castShadow = true;
    wedge.receiveShadow = true;
    rotor.add(wedge);

    // printed medallion, oriented radially
    const a = i * SEG;
    const sym = new THREE.Mesh(
      new THREE.PlaneGeometry(0.135, 0.135),
      new THREE.MeshStandardMaterial({ map: medallion(kind), transparent: true, roughness: 0.55, metalness: 0.05 })
    );
    sym.position.set(Math.cos(a) * 0.62, Math.sin(a) * 0.62, depth / 2 + 0.004);
    sym.rotation.z = a - Math.PI / 2;
    rotor.add(sym);

    // gold pin on the boundary
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.017, 14, 10), brassMat);
    pin.position.set(Math.cos(a0) * (WHEEL_R - 0.045), Math.sin(a0) * (WHEEL_R - 0.045), depth / 2 + 0.012);
    pin.castShadow = true;
    rotor.add(pin);

    // thin fret between segments
    const fret = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.055, 0.05), darkBrassMat);
    fret.position.set(Math.cos(a0) * 0.56, Math.sin(a0) * 0.56, depth / 2);
    fret.rotation.z = a0 - Math.PI / 2;
    rotor.add(fret);
  }

  const rim = new THREE.Mesh(new THREE.TorusGeometry(WHEEL_R - 0.02, 0.026, 14, 96), brassMat);
  rim.position.z = 0.005;
  rim.castShadow = true;
  rotor.add(rim);

  // hub
  const hubCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.2, 0.13, 40), brassMat);
  hubCyl.rotation.x = Math.PI / 2;
  hubCyl.position.z = 0.055;
  hubCyl.castShadow = true;
  rotor.add(hubCyl);
  for (const [rad, z] of [[0.185, 0.122], [0.13, 0.121], [0.075, 0.12]]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.008, 8, 40), darkBrassMat);
    ring.position.z = z;
    rotor.add(ring);
  }
  const boss = new THREE.Mesh(new THREE.SphereGeometry(0.055, 20, 16), brassMat);
  boss.position.z = 0.135;
  boss.castShadow = true;
  rotor.add(boss);

  /* ------------------------------------------------------------ pointer */
  const pointerGroup = new THREE.Group();
  pointerGroup.position.set(0, WHEEL_R - 0.06, 0.1);
  root.add(pointerGroup);

  const pointerArm = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.24, 0.035), brassMat);
  pointerArm.position.y = 0.13;
  pointerArm.castShadow = true;
  pointerGroup.add(pointerArm);

  const pointerTip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.16, 4), brassMat);
  pointerTip.rotation.z = Math.PI;
  pointerTip.rotation.y = Math.PI / 4;
  pointerTip.position.y = -0.02;
  pointerTip.castShadow = true;
  pointerGroup.add(pointerTip);

  const pointerMount = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.014, 8, 24), darkBrassMat);
  pointerMount.rotation.x = Math.PI / 2;
  pointerMount.position.y = 0.25;
  pointerGroup.add(pointerMount);

  /* --------------------------------------------------------- bet state */
  const bets = new Map();
  const hits = [];
  const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
  let busy = false;
  let generation = 0;

  for (const key of ['red', 'black', 'gold']) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.4), hitMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(SPOT_X[key], LEDGE_TOP + 0.03, LEDGE_Z);
    m.userData.bet = key;
    station.add(m);
    hits.push(m);
  }

  function total() {
    let t = 0;
    for (const b of bets.values()) t += b.amount;
    return t;
  }

  function place(key) {
    if (busy) return;
    const v = ctx.chip();
    if (!v || v <= 0) {
      ctx.toast('Kein Jeton gewählt');
      return;
    }
    if (!ctx.store.can(v)) {
      ctx.toast('Nicht genug Guthaben für diesen Jeton');
      return;
    }
    ctx.spend(v);
    const entry = bets.get(key) || { amount: 0, chips: [] };
    const chip = chipMesh(v);
    chip.position.set(
      SPOT_X[key] + rnd(-0.015, 0.015),
      LEDGE_TOP + 0.03 + entry.chips.length * 0.0085,
      LEDGE_Z + rnd(-0.015, 0.015)
    );
    chip.rotation.y = rnd(0, Math.PI);
    chip.userData.drop = 0;
    chip.userData.baseY = chip.position.y;
    chip.position.y += 0.1;
    entry.chips.push(chip);
    entry.amount += v;
    bets.set(key, entry);
    station.add(chip);
    ctx.audio.chip();
    ctx.setStake(total());
    renderActions(ctx.actions);
  }

  function clearBets(refund = true) {
    if (busy) return;
    if (refund) {
      const back = total();
      if (back > 0) ctx.win(back);
    }
    for (const b of bets.values()) {
      for (const c of b.chips) station.remove(c);
    }
    bets.clear();
    ctx.setStake(0);
    ctx.renderAccount();
    renderActions(ctx.actions);
  }

  /* -------------------------------------------------------------- spin */
  function spin() {
    if (busy) return;
    const stake = total();
    if (stake < MIN) {
      ctx.toast(`Mindesteinsatz ${eur(MIN)} — setzen Sie mehr Jetons.`);
      return;
    }
    busy = true;
    const token = ++generation;
    renderActions(ctx.actions);
    ctx.setHint('Das Rad dreht — nichts geht mehr.');
    ctx.audio.spin(reduced ? 2.4 : 6.0);

    // weighted pick: gold 4/24, red 10/24, black 10/24
    const index = Math.floor(Math.random() * SEGMENTS);
    const kind = KINDS[index];

    const start = rotor.rotation.z;
    const aim = Math.PI / 2 - index * SEG + rnd(-0.3, 0.3) * SEG;
    let delta = ((aim - start) % TAU + TAU) % TAU;
    const sweep = TAU * (4 + Math.floor(Math.random() * 3)) + delta;
    const T = reduced ? 2.4 : 6.0;
    let lastIndex = 0;
    let lastTick = -1;

    anim.run(
      T,
      (u) => {
        const e = 1 - Math.pow(1 - u, 3);
        const a = start + sweep * e;
        rotor.rotation.z = a;
        const passed = Math.floor((a - start) / SEG);
        if (passed !== lastIndex) {
          lastIndex = passed;
          if (anim.time - lastTick > 0.08) {
            lastTick = anim.time;
            ctx.audio.tick();
          }
        }
      },
      (u) => u
    ).then(() => {
      rotor.rotation.z = start + sweep;
      finalize(kind, token);
    });
  }

  function finalize(kind, token) {
    if (token !== generation) return;
    let stake = 0;
    let ret = 0;
    for (const [key, b] of bets) {
      stake += b.amount;
      if (key === kind) ret += b.amount * (PAY[kind] + 1);
    }
    ret = Math.round(ret * 100) / 100;
    if (ret > 0) ctx.win(ret);

    const net = Math.round((ret - stake) * 100) / 100;
    const label = NAMES[kind];
    const odds = `${PAY[kind] + 1}×`;
    if (ret > 0) {
      ctx.audio.win(kind === 'gold');
      ctx.flash(label, `${odds} · ${net >= 0 ? '+' : ''}${eur(net)}`, 'win');
    } else {
      ctx.audio.lose();
      ctx.flash(label, `${odds} · −${eur(stake)}`, 'lose');
    }

    const all = [];
    for (const b of bets.values()) all.push(...b.chips);
    bets.clear();
    ctx.setStake(0);
    ctx.renderAccount();
    all.forEach((c, i) => {
      setTimeout(() => {
        c.userData.sweep = 0;
      }, i * 26);
    });

    busy = false;
    ctx.setHint('Setzen Sie auf Rot, Schwarz oder Gold.');
    renderActions(ctx.actions);
    ctx.afterRound();
  }

  /* -------------------------------------------------------- interaction */
  function pick(raycaster) {
    const hit = raycaster.intersectObjects(hits, false)[0];
    return hit ? hit.object : null;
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

  /* ------------------------------------------------------------- chrome */
  function renderActions(box) {
    if (!box) return;
    box.innerHTML = '';
    box.appendChild(ctx.button('Drehen', spin, { primary: true, disabled: busy || total() < MIN }));
    for (const key of ['red', 'black', 'gold']) {
      box.appendChild(
        ctx.button(NAMES[key], () => place(key), {
          disabled: busy || !ctx.store.can(ctx.chip()),
        })
      );
    }
    box.appendChild(ctx.button('Einsätze löschen', () => clearBets(true), { disabled: busy || total() === 0 }));
  }

  /* --------------------------------------------------------------- loop */
  function update(dt) {
    anim.update(dt);

    for (const c of station.children.slice()) {
      if (c.userData.drop !== undefined && c.userData.drop < 1) {
        c.userData.drop = Math.min(1, c.userData.drop + dt * 7);
        const u = c.userData.drop;
        c.position.y = c.userData.baseY + (1 - u) * (1 - u) * 0.1;
      }
      if (c.userData.sweep !== undefined) {
        c.userData.sweep += dt * 2.2;
        const u = Math.min(1, c.userData.sweep);
        c.position.y = c.userData.baseY + u * 0.06;
        c.scale.setScalar(Math.max(0.001, 1 - u));
        if (u >= 1) {
          station.remove(c);
          c.userData.sweep = undefined;
        }
      }
    }

    // the pointer glints while the wheel is at rest
    if (!busy) {
      pointerTip.material = brassMat;
    }
  }

  return {
    id: 'wheel',
    name: 'Glücksrad',
    blurb: 'Vierundzwanzig Felder, vier davon in Gold. Ein Zeiger, keine Gnade.',
    tagline: 'Das Glücksrad — vier goldene Felder gegen den Rest des Saals.',
    hint: 'Setzen Sie auf Rot, Schwarz oder Gold.',
    meta: ['ab 10 €', '5 : 1'],
    camera: { pos: [-11.6, 2.55, -4.85], look: [-11.6, 1.3, -9.55], fov: 44 },
    station,
    stake: total,
    enter() {
      renderActions(ctx.actions);
      ctx.setStake(total());
      ctx.setHint('Setzen Sie auf Rot, Schwarz oder Gold.');
    },
    leave() {},
    update,
    onPointer,
    hover,
    renderActions,
    reset() {
      generation++;
      anim.clear();
      busy = false;
      for (const b of bets.values()) {
        for (const c of b.chips) station.remove(c);
      }
      bets.clear();
      rotor.rotation.z = Math.PI / 2;
      ctx.setStake(0);
    },
  };
}
