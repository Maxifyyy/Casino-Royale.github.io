import * as THREE from 'three';
import { canvas, tex, grain, wood, felt, brass } from '../tex.js';
import { brassMat, tableLamp, textPlate } from '../props.js';

/* ------------------------------------------------------------------
   Billard: ein echter Pool-Tisch mit Kugelphysik in der Tischebene.
   Gezielt wird mit der Maus (Raycast auf das Tuch), gestoßen per Klick.
   Vereinfachte 8-Ball-Regel: alle Kugeln nach Wahl, die 8 zuletzt.
------------------------------------------------------------------- */

const TX = -5.2; // Tischmitte in der Welt
const TZ = -6.4;

const R = 0.028; // Kugelradius
const LX = 1.4; // halbe Spielfläche (x, Länge)
const LZ = 0.775; // halbe Spielfläche (z, Breite)
const SURFACE = 0.8; // Oberkante Tuch
const POCKET_R = 0.066;
const FRICTION = 0.72; // m/s²
const CUSHION = 0.82;
const BALL_REST = 0.95;
const MAX_V = 4.2;

const HEAD_X = -0.86; // Anspielpunkt
const FOOT_X = 0.72; // Fußpunkt des Dreiecks

const BALL_COLORS = {
  1: '#f4c11b',
  2: '#1b4fa3',
  3: '#bf2026',
  4: '#5d2f86',
  5: '#e0781f',
  6: '#13703c',
  7: '#701f28',
  8: '#141414',
  9: '#f4c11b',
  10: '#1b4fa3',
  11: '#bf2026',
  12: '#5d2f86',
  13: '#e0781f',
  14: '#13703c',
  15: '#701f28',
};

const POCKETS = [
  [-LX, -LZ],
  [-LX, LZ],
  [0, -LZ],
  [0, LZ],
  [LX, -LZ],
  [LX, LZ],
];

/* ------------------------------------------------------------- Texturen */
function ballTexture(num) {
  const S = 256;
  const cv = canvas(S, S);
  const c = cv.getContext('2d');
  const base = BALL_COLORS[num] || '#f6f0e2';

  c.fillStyle = '#f8f3e6';
  c.fillRect(0, 0, S, S);

  if (num >= 9) {
    // Halbe: farbiges Band um den Äquator
    c.fillStyle = base;
    c.fillRect(0, S * 0.29, S, S * 0.42);
  } else {
    c.fillStyle = base;
    c.fillRect(0, 0, S, S);
  }

  // Nummernkreis auf beiden Polen sichtbar
  for (const cy of [S * 0.5]) {
    c.beginPath();
    c.arc(S * 0.5, cy, S * 0.155, 0, Math.PI * 2);
    c.fillStyle = '#fbf7ec';
    c.fill();
    c.strokeStyle = 'rgba(40,32,20,0.18)';
    c.lineWidth = 2;
    c.stroke();
    c.fillStyle = '#161310';
    c.font = `700 ${Math.round(S * 0.2)}px "Inter", Arial, sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(String(num), S * 0.5, cy + S * 0.006);
  }

  grain(c, S, S, 10);
  return tex(cv, { aniso: 8 });
}

function cueTexture() {
  const S = 128;
  const cv = canvas(S, S);
  const c = cv.getContext('2d');
  c.fillStyle = '#faf5e8';
  c.fillRect(0, 0, S, S);
  c.fillStyle = '#b8231f';
  c.beginPath();
  c.arc(S * 0.5, S * 0.5, S * 0.09, 0, Math.PI * 2);
  c.fill();
  grain(c, S, S, 8);
  return tex(cv, { aniso: 8 });
}

/* ------------------------------------------------------------------ Modul */
export function createBilliards(ctx) {
  const station = new THREE.Group();
  station.position.set(TX, 0, TZ);
  ctx.scene.add(station);

  const woodTex = wood([2, 1], true);
  const cloth = felt([3, 2], '#0a5a3c');
  const brassTex = brass([2, 2]);

  const woodMat = new THREE.MeshStandardMaterial({
    map: woodTex.map,
    normalMap: woodTex.normal,
    roughnessMap: woodTex.rough,
    roughness: 0.34,
    metalness: 0.04,
    envMapIntensity: 0.5,
  });
  const clothMat = new THREE.MeshStandardMaterial({
    map: cloth.map,
    normalMap: cloth.normal,
    roughnessMap: cloth.rough,
    roughness: 0.96,
    metalness: 0,
  });
  const frameMat = new THREE.MeshStandardMaterial({
    map: brassTex.map,
    normalMap: brassTex.normal,
    roughnessMap: brassTex.rough,
    metalness: 1,
    roughness: 0.3,
    envMapIntensity: 1.2,
  });

  /* ------------------------------------------------------------- Tisch */
  const bed = new THREE.Mesh(new THREE.BoxGeometry(LX * 2 + 0.02, 0.05, LZ * 2 + 0.02), clothMat);
  bed.position.y = SURFACE - 0.025;
  bed.receiveShadow = true;
  station.add(bed);

  // Auflage unter dem Tuch
  const slab = new THREE.Mesh(new THREE.BoxGeometry(LX * 2 + 0.3, 0.18, LZ * 2 + 0.3), woodMat);
  slab.position.y = SURFACE - 0.15;
  slab.castShadow = true;
  slab.receiveShadow = true;
  station.add(slab);

  // Banden (Tuch) + Holzauflage
  const railW = 0.11;
  const railH = 0.085;
  const railMat = new THREE.MeshStandardMaterial({
    map: cloth.map,
    normalMap: cloth.normal,
    roughness: 0.95,
    metalness: 0,
  });
  for (const [w, d, x, z] of [
    [LX * 2 + 0.24, railW, 0, LZ + railW / 2],
    [LX * 2 + 0.24, railW, 0, -LZ - railW / 2],
    [railW, LZ * 2 + 0.24, LX + railW / 2, 0],
    [railW, LZ * 2 + 0.24, -LX - railW / 2, 0],
  ]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(w, railH, d), railMat);
    rail.position.set(x, SURFACE + railH / 2 - 0.005, z);
    rail.castShadow = true;
    rail.receiveShadow = true;
    station.add(rail);
  }
  // Holzrahmen oben drauf
  for (const [w, d, x, z] of [
    [LX * 2 + 0.44, 0.17, 0, LZ + 0.16],
    [LX * 2 + 0.44, 0.17, 0, -LZ - 0.16],
    [0.17, LZ * 2 + 0.5, LX + 0.16, 0],
    [0.17, LZ * 2 + 0.5, -LX - 0.16, 0],
  ]) {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w, 0.045, d), woodMat);
    cap.position.set(x, SURFACE + railH + 0.022, z);
    cap.castShadow = true;
    cap.receiveShadow = true;
    station.add(cap);
  }
  // Goldkante entlang des Rahmens
  for (const [w, d, x, z] of [
    [LX * 2 + 0.46, 0.012, 0, LZ + 0.245],
    [LX * 2 + 0.46, 0.012, 0, -LZ - 0.245],
    [0.012, LZ * 2 + 0.52, LX + 0.245, 0],
    [0.012, LZ * 2 + 0.52, -LX - 0.245, 0],
  ]) {
    const edge = new THREE.Mesh(new THREE.BoxGeometry(w, 0.012, d), frameMat);
    edge.position.set(x, SURFACE + railH + 0.044, z);
    station.add(edge);
  }

  // Taschen
  const pocketMat = new THREE.MeshStandardMaterial({ color: 0x07090a, roughness: 0.9, metalness: 0.1 });
  const pocketLipMat = new THREE.MeshStandardMaterial({
    color: 0x241611,
    roughness: 0.55,
    metalness: 0.15,
  });
  for (const [px, pz] of POCKETS) {
    const hole = new THREE.Mesh(new THREE.CylinderGeometry(POCKET_R, POCKET_R, 0.06, 18, 1, true), pocketMat);
    hole.position.set(px, SURFACE - 0.028, pz);
    station.add(hole);
    const floorDisc = new THREE.Mesh(new THREE.CircleGeometry(POCKET_R, 18), pocketMat);
    floorDisc.rotation.x = -Math.PI / 2;
    floorDisc.position.set(px, SURFACE - 0.055, pz);
    station.add(floorDisc);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(POCKET_R * 0.98, 0.012, 6, 20), brassMat);
    lip.rotation.x = Math.PI / 2;
    lip.position.set(px, SURFACE + 0.002, pz);
    station.add(lip);
    const leather = new THREE.Mesh(new THREE.TorusGeometry(POCKET_R * 1.06, 0.015, 6, 20), pocketLipMat);
    leather.rotation.x = Math.PI / 2;
    leather.position.set(px, SURFACE + 0.006, pz);
    station.add(leather);
  }

  // Beine und Zarge
  const legGeo = new THREE.BoxGeometry(0.15, SURFACE - 0.24, 0.15);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(legGeo, woodMat);
      leg.position.set(sx * (LX - 0.05), (SURFACE - 0.24) / 2 + 0.01, sz * (LZ - 0.02));
      leg.castShadow = true;
      station.add(leg);
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.05, 12), frameMat);
      foot.position.set(sx * (LX - 0.05), 0.025, sz * (LZ - 0.02));
      station.add(foot);
    }
  }
  const apron = new THREE.Mesh(new THREE.BoxGeometry(LX * 2 - 0.1, 0.14, LZ * 2 - 0.1), woodMat);
  apron.position.y = SURFACE - 0.32;
  station.add(apron);

  // Schild am Kopfende
  const plate = textPlate('Billard', { w: 0.9, h: 0.16, size: 120 });
  plate.position.set(0, SURFACE - 0.2, LZ + 0.3);
  station.add(plate);

  /* -------------------------------------------------------------- Licht */
  tableLamp(ctx.scene, {
    x: TX,
    y: 3.0,
    z: TZ,
    target: [TX, SURFACE + 0.1, TZ],
    intensity: 46,
    angle: 0.78,
    penumbra: 0.8,
    shadow: false,
  });

  const pendant = new THREE.Group();
  const shadeMat = new THREE.MeshStandardMaterial({
    color: 0x14513b,
    roughness: 0.45,
    metalness: 0.35,
    side: THREE.DoubleSide,
  });
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.62, 0.22, 4, 1, true), shadeMat);
  shade.rotation.y = Math.PI / 4;
  shade.position.set(TX, 2.96, TZ);
  pendant.add(shade);
  const shadeRim = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.012, 6, 4), brassMat);
  shadeRim.rotation.x = Math.PI / 2;
  shadeRim.rotation.z = Math.PI / 4;
  shadeRim.position.set(TX, 2.85, TZ);
  pendant.add(shadeRim);
  const cord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 4.4, 5),
    new THREE.MeshStandardMaterial({ color: 0x0a0a0a })
  );
  cord.position.set(TX, 5.1, TZ);
  pendant.add(cord);
  ctx.scene.add(pendant);

  /* ------------------------------------------------------------ Kugeln */
  const ballGeo = new THREE.SphereGeometry(R, 20, 14);
  const matCache = new Map();
  function ballMaterial(num) {
    if (!matCache.has(num)) {
      matCache.set(
        num,
        new THREE.MeshPhysicalMaterial({
          map: num === 0 ? cueTexture() : ballTexture(num),
          roughness: 0.18,
          metalness: 0,
          clearcoat: 1,
          clearcoatRoughness: 0.06,
          envMapIntensity: 1.15,
        })
      );
    }
    return matCache.get(num);
  }

  const balls = [];
  for (let n = 0; n <= 15; n++) {
    const mesh = new THREE.Mesh(ballGeo, ballMaterial(n));
    mesh.castShadow = true;
    mesh.receiveShadow = false;
    station.add(mesh);
    balls.push({ num: n, mesh, x: 0, z: 0, vx: 0, vz: 0, potted: false });
  }
  const cue = balls[0];

  /* ---------------------------------------------------------- Queue */
  const stickMat = new THREE.MeshStandardMaterial({
    map: woodTex.map,
    roughness: 0.32,
    metalness: 0.05,
  });
  const stickGeo = new THREE.CylinderGeometry(0.0075, 0.0115, 1.32, 10);
  stickGeo.rotateZ(Math.PI / 2); // Achse entlang +x
  const stick = new THREE.Mesh(stickGeo, stickMat);
  stick.castShadow = true;
  const stickGroup = new THREE.Group();
  stickGroup.add(stick);
  const tip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0085, 0.0085, 0.03, 10),
    new THREE.MeshStandardMaterial({ color: 0x2f6b8f, roughness: 0.6 })
  );
  tip.rotation.z = Math.PI / 2;
  tip.position.x = -0.675;
  stickGroup.add(tip);
  stick.position.x = 0.675;
  stickGroup.position.y = SURFACE + R;
  station.add(stickGroup);

  // Zielhilfe auf dem Tuch
  const guideMat = new THREE.MeshBasicMaterial({
    color: 0xf6e8c4,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
  });
  const guideGroup = new THREE.Group();
  guideGroup.position.y = SURFACE + 0.004;
  station.add(guideGroup);
  const guide = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.012), guideMat);
  guide.rotation.x = -Math.PI / 2;
  guideGroup.add(guide);

  const cueRing = new THREE.Mesh(
    new THREE.RingGeometry(R * 1.5, R * 1.75, 28),
    new THREE.MeshBasicMaterial({ color: 0xf6e8c4, transparent: true, opacity: 0.28, depthWrite: false })
  );
  cueRing.rotation.x = -Math.PI / 2;
  cueRing.position.y = SURFACE + 0.004;
  station.add(cueRing);

  /* ------------------------------------------------------------ Zustand */
  let aim = { x: 1, z: 0 };
  let power = 0.6;
  let rolling = false;
  let racking = false;
  let active = false;
  let strike = 0;
  let pottedCount = 0;
  let shots = 0;
  let hintT = 0;

  const plan = new THREE.Plane(new THREE.Vector3(0, 1, 0), -SURFACE);
  const hitPoint = new THREE.Vector3();
  const tmp = new THREE.Vector3();

  function placeBall(b, x, z) {
    b.x = x;
    b.z = z;
    b.vx = 0;
    b.vz = 0;
    b.potted = false;
    b.mesh.visible = true;
    b.mesh.position.set(x, SURFACE + R, z);
    b.mesh.rotation.set(0, 0, 0);
  }

  function rack() {
    racking = true;
    rolling = false;
    pottedCount = 0;
    shots = 0;
    aim = { x: 1, z: 0 };
    placeBall(cue, HEAD_X, 0);

    // Dreieck: Spitze am Fußpunkt, Reihen in +x
    const order = [1, 9, 2, 10, 8, 3, 11, 4, 12, 5, 13, 6, 14, 7, 15];
    let k = 0;
    for (let row = 0; row < 5; row++) {
      for (let j = 0; j <= row; j++) {
        const num = order[k++];
        const b = balls[num];
        const x = FOOT_X + row * (R * 1.78);
        const z = (j - row / 2) * (R * 2.03);
        placeBall(b, x, z);
      }
    }
    for (const b of balls) if (b.potted) b.mesh.visible = false;
    racking = false;
    updateHint();
  }

  function updateHint() {
    const left = balls.filter((b) => b.num !== 0 && b.num !== 8 && !b.potted).length;
    const eight = balls[8].potted;
    const msg = eight
      ? 'Die 8 ist gefallen.'
      : `Noch ${left} Kugeln · die 8 zuletzt · ${shots} ${shots === 1 ? 'Stoß' : 'Stöße'}`;
    ctx.setHint(msg);
  }

  function cueFreeSpot() {
    const spots = [
      [HEAD_X, 0],
      [HEAD_X, 0.18],
      [HEAD_X, -0.18],
      [HEAD_X - 0.16, 0],
      [HEAD_X + 0.16, 0],
      [-0.4, 0],
    ];
    for (const [x, z] of spots) {
      let free = true;
      for (const b of balls) {
        if (b === cue || b.potted) continue;
        if (Math.hypot(b.x - x, b.z - z) < R * 2.6) {
          free = false;
          break;
        }
      }
      if (free) return [x, z];
    }
    return [HEAD_X, 0];
  }

  /* ------------------------------------------------------------ Physik */
  function pocketBall(b) {
    b.potted = true;
    b.mesh.visible = false;
    b.vx = 0;
    b.vz = 0;
    pottedCount++;
  }

  function step(h) {
    for (const b of balls) {
      if (b.potted) continue;
      const sp = Math.hypot(b.vx, b.vz);
      if (sp > 0) {
        const ns = Math.max(0, sp - FRICTION * h);
        if (ns < 0.01) {
          b.vx = 0;
          b.vz = 0;
        } else {
          const k = ns / sp;
          b.vx *= k;
          b.vz *= k;
        }
        b.x += b.vx * h;
        b.z += b.vz * h;
      }
    }

    // Kugel gegen Kugel
    for (let i = 0; i < balls.length; i++) {
      const a = balls[i];
      if (a.potted) continue;
      for (let j = i + 1; j < balls.length; j++) {
        const b = balls[j];
        if (b.potted) continue;
        let dx = b.x - a.x;
        let dz = b.z - a.z;
        let d2 = dx * dx + dz * dz;
        const min = R * 2;
        if (d2 >= min * min) continue;
        let d = Math.sqrt(d2);
        if (d < 1e-6) {
          dx = 1e-3;
          dz = 0;
          d = 1e-3;
        }
        const nx = dx / d;
        const nz = dz / d;
        const push = (min - d) / 2;
        a.x -= nx * push;
        a.z -= nz * push;
        b.x += nx * push;
        b.z += nz * push;

        const vn = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz;
        if (vn > 0) {
          const imp = ((1 + BALL_REST) * vn) / 2;
          a.vx -= imp * nx;
          a.vz -= imp * nz;
          b.vx += imp * nx;
          b.vz += imp * nz;
        }
      }
    }

    // Banden und Taschen
    for (const b of balls) {
      if (b.potted) continue;

      let nearPocket = false;
      for (const [px, pz] of POCKETS) {
        const d = Math.hypot(b.x - px, b.z - pz);
        if (d < POCKET_R * 0.92) {
          pocketBall(b);
          nearPocket = true;
          break;
        }
        if (d < POCKET_R * 1.5) nearPocket = true;
      }
      if (b.potted) continue;

      if (!nearPocket) {
        if (b.x > LX - R) {
          b.x = LX - R;
          if (b.vx > 0) b.vx = -b.vx * CUSHION;
        } else if (b.x < -LX + R) {
          b.x = -LX + R;
          if (b.vx < 0) b.vx = -b.vx * CUSHION;
        }
        if (b.z > LZ - R) {
          b.z = LZ - R;
          if (b.vz > 0) b.vz = -b.vz * CUSHION;
        } else if (b.z < -LZ + R) {
          b.z = -LZ + R;
          if (b.vz < 0) b.vz = -b.vz * CUSHION;
        }
      } else {
        // in der Tasche darf die Kugel weiterlaufen, aber nicht aus dem Tisch fallen
        b.x = Math.max(-LX + R * 0.4, Math.min(LX - R * 0.4, b.x));
        b.z = Math.max(-LZ + R * 0.4, Math.min(LZ - R * 0.4, b.z));
      }
    }
  }

  function moving() {
    for (const b of balls) {
      if (!b.potted && (b.vx !== 0 || b.vz !== 0)) return true;
    }
    return false;
  }

  function settle() {
    rolling = false;
    const eight = balls[8];

    if (cue.potted) {
      cue.potted = false;
      cue.mesh.visible = true;
      const [x, z] = cueFreeSpot();
      placeBall(cue, x, z);
      ctx.toast('Weiß im Loch — neu aufgelegt.');
    }

    if (eight.potted) {
      const left = balls.filter((b) => b.num !== 0 && b.num !== 8 && !b.potted).length;
      if (left === 0) {
        ctx.audio?.win?.(true);
        ctx.flash?.('Sauber!', 'Alle Kugeln versenkt — die 8 zuletzt.', 'good');
        setTimeout(() => rack(), 3200);
      } else {
        ctx.audio?.lose?.();
        ctx.toast('Die 8 fiel zu früh — neuer Tisch.');
        ctx.flash?.('Foul', 'Die 8 muss zuletzt fallen.', 'bad');
        setTimeout(() => rack(), 2600);
      }
      updateHint();
      return;
    }

    if (pottedCount > 0) {
      ctx.audio?.chip?.();
    }
    updateHint();
  }

  /* ----------------------------------------------------------- Steuerung */
  function updateAim(point) {
    const dx = point.x - (TX + cue.x);
    const dz = point.z - (TZ + cue.z);
    const len = Math.hypot(dx, dz);
    if (len < 0.02) return;
    aim = { x: dx / len, z: dz / len };
    layoutCue();
  }

  function layoutCue() {
    const px = cue.x;
    const pz = cue.z;
    cueRing.position.set(px, SURFACE + 0.004, pz);

    stickGroup.position.set(px, SURFACE + R * 0.9, pz);
    stickGroup.rotation.y = Math.atan2(aim.z, -aim.x);
    // leicht angehobenes Queue
    stickGroup.rotation.z = 0.055;
    const pull = rolling ? 0.02 : 0.09 + power * 0.12;
    stick.position.x = 0.675 + pull;
    tip.position.x = pull;

    const len = 0.35 + power * 0.55;
    guideGroup.position.set(px, SURFACE + 0.004, pz);
    guideGroup.rotation.y = Math.atan2(-aim.z, aim.x);
    guide.scale.set(len, 1, 1);
    guide.position.x = len / 2 + R;
    guideGroup.visible = !rolling && active;
    cueRing.visible = !rolling && active;
    stickGroup.visible = !rolling && active;
  }

  function shoot() {
    if (rolling || !active) return;
    const speed = Math.min(MAX_V, 0.9 + power * 3.3);
    cue.vx = aim.x * speed;
    cue.vz = aim.z * speed;
    rolling = true;
    shots++;
    pottedCount = 0;
    strike = 0.18;
    ctx.audio?.click?.();
    layoutCue();
    updateHint();
  }

  function update(dt, t) {
    if (strike > 0) {
      strike = Math.max(0, strike - dt);
      if (strike === 0) layoutCue();
    }

    if (rolling) {
      const sub = 4;
      const h = Math.min(dt, 0.05) / sub;
      for (let i = 0; i < sub; i++) step(h);
      if (!moving()) settle();
    }

    for (const b of balls) {
      if (b.potted) continue;
      b.mesh.position.set(b.x, SURFACE + R, b.z);
      if (rolling) {
        const sp = Math.hypot(b.vx, b.vz);
        if (sp > 0.001) {
          b.mesh.rotation.x += (b.vz / R) * dt;
          b.mesh.rotation.z -= (b.vx / R) * dt;
        }
      }
    }

    if (!rolling && active) {
      // Queue atmet minimal, damit die Szene lebt
      stickGroup.position.y = SURFACE + R * 0.9 + Math.sin(t * 1.4) * 0.0015;
    }
    if (hintT > 0) hintT -= dt;
  }

  function hover(raycaster) {
    if (!active || rolling) return false;
    raycaster.ray.intersectPlane(plan, hitPoint);
    if (!hitPoint) return false;
    updateAim(hitPoint);
    return true;
  }

  function onPointer(raycaster, event) {
    if (!active) return;
    if (rolling) return;
    raycaster.ray.intersectPlane(plan, hitPoint);
    if (hitPoint) updateAim(hitPoint);
    shoot();
  }

  /* --------------------------------------------------------------- HUD */
  function powerButton(p, label) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn' + (Math.abs(power - p) < 0.01 ? ' primary' : '');
    b.textContent = label;
    b.style.minWidth = '58px';
    b.style.padding = '0 10px';
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (rolling) return;
      power = p;
      ctx.audio?.chip?.();
      layoutCue();
      renderActions(ctx.actions);
    });
    return b;
  }

  function renderActions(box) {
    box.innerHTML = '';

    const row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:6px';
    const label = document.createElement('span');
    label.textContent = 'Kraft';
    label.style.cssText =
      'font:600 10px/1 Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#9db3a8;margin-right:2px';
    row.appendChild(label);
    for (const [p, l] of [
      [0.25, '25'],
      [0.5, '50'],
      [0.75, '75'],
      [1, '100'],
    ]) {
      row.appendChild(powerButton(p, l));
    }
    box.appendChild(row);

    box.appendChild(
      ctx.button('Neue Aufstellung', () => {
        rack();
        ctx.toast('Neu aufgesetzt');
      })
    );
    box.appendChild(
      ctx.button('Stoßen', () => shoot(), { primary: true, disabled: rolling })
    );
  }

  /* -------------------------------------------------------------- Start */
  rack();
  layoutCue();

  return {
    id: 'billiards',
    name: 'Billard',
    blurb: 'Ein echter Pool-Tisch: zielen, Kraft wählen, stoßen — die 8 zuletzt.',
    tagline: 'Der Billardtisch — ruhige Hand, harte Banden.',
    hint: 'Mit der Maus zielen, Kraft unten wählen, dann klicken.',
    meta: ['kein Einsatz', '8-Ball'],
    camera: { pos: [TX, 2.5, TZ + 2.95], look: [TX, 0.82, TZ - 0.05], fov: 48 },
    station,
    hidden: false,
    stake: () => 0,
    enter() {
      active = true;
      rolling = false;
      layoutCue();
      renderActions(ctx.actions);
      ctx.setStake(0);
      updateHint();
    },
    leave() {
      active = false;
      guideGroup.visible = false;
      cueRing.visible = false;
      stickGroup.visible = false;
    },
    update,
    hover,
    onPointer,
    renderActions,
    reset() {
      rack();
      layoutCue();
    },
  };
}
