import * as THREE from 'three';
import { skin as skinTex, fabric as fabricTex } from './tex.js';

/* ------------------------------------------------------------------
   Die Spielfigur: ein Gast im Smoking, den man mit WASD durch den Saal
   steuert. Die Kamera läuft in der dritten Person hinterher, die Figur
   stößt nicht durch Wände oder Tische (Kreis gegen Rechtecke).
------------------------------------------------------------------- */

const R = 0.3; // Körperradius für die Kollision

const SUIT_TEX = fabricTex([2, 2], '#15171e');
const SKIN_TEX = skinTex([1, 1], '#d7a883');

const MAT = {
  suit: new THREE.MeshPhysicalMaterial({
    map: SUIT_TEX.map,
    normalMap: SUIT_TEX.normal,
    roughnessMap: SUIT_TEX.rough,
    color: 0x1b1f27,
    roughness: 0.74,
    metalness: 0.08,
    sheen: 0.18,
    sheenColor: new THREE.Color(0x2a3340),
    sheenRoughness: 0.7,
  }),
  lapel: new THREE.MeshPhysicalMaterial({
    map: SUIT_TEX.map,
    normalMap: SUIT_TEX.normal,
    color: 0x0b0d12,
    roughness: 0.6,
    metalness: 0.16,
    sheen: 0.3,
    sheenColor: new THREE.Color(0x1b2230),
  }),
  shirt: new THREE.MeshStandardMaterial({ color: 0xefe9dc, roughness: 0.82 }),
  skin: new THREE.MeshPhysicalMaterial({
    map: SKIN_TEX.map,
    normalMap: SKIN_TEX.normal,
    roughnessMap: SKIN_TEX.rough,
    roughness: 0.6,
    metalness: 0,
    clearcoat: 0.14,
    clearcoatRoughness: 0.55,
    sheen: 0.25,
    sheenColor: new THREE.Color(0xffb894),
  }),
  hair: new THREE.MeshStandardMaterial({ color: 0x241a15, roughness: 0.88 }),
  shoe: new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.35, metalness: 0.25 }),
  gold: new THREE.MeshStandardMaterial({ color: 0xc9a457, metalness: 1, roughness: 0.28 }),
};

function limb(len, r, mat) {
  const g = new THREE.CapsuleGeometry(r, len, 4, 8);
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true;
  return m;
}

export function createAvatar({ scene, camera, host, bounds = { x: 16.6, z: 13.6 } }) {
  const group = new THREE.Group();
  group.visible = false;
  scene.add(group);

  const root = new THREE.Group();
  group.add(root);

  /* ------------------------------------------------------------- Körper */
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.42, 6, 12), MAT.suit);
  torso.position.y = 1.16;
  torso.castShadow = true;
  root.add(torso);

  // Hemdbrust + Frackrevers
  const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.4, 0.03), MAT.shirt);
  shirt.position.set(0, 1.21, 0.17);
  root.add(shirt);
  for (const s of [-1, 1]) {
    const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.42, 0.04), MAT.lapel);
    lapel.position.set(s * 0.12, 1.22, 0.16);
    lapel.rotation.z = s * 0.12;
    root.add(lapel);
  }
  const bow = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.035, 0.03), MAT.lapel);
  bow.position.set(0, 1.42, 0.18);
  root.add(bow);
  const stud = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), MAT.gold);
  stud.position.set(0, 1.42, 0.2);
  root.add(stud);

  /* --------------------------------------------------------------- Kopf */
  const head = new THREE.Group();
  head.position.y = 1.62;
  root.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 16), MAT.skin);
  skull.scale.set(0.94, 1.06, 0.96);
  skull.castShadow = true;
  head.add(skull);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.118, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), MAT.hair);
  hair.position.y = 0.012;
  head.add(hair);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.05, 8), MAT.skin);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, -0.005, 0.112);
  head.add(nose);

  // Sonnenbrille (Accessoire, standardmäßig aus)
  const glasses = new THREE.Group();
  glasses.visible = false;
  head.add(glasses);
  for (const side of [-1, 1]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.005, 6, 14), MAT.lapel);
    rim.position.set(side * 0.038, 0.022, 0.104);
    glasses.add(rim);
    const lens = new THREE.Mesh(
      new THREE.CircleGeometry(0.026, 14),
      new THREE.MeshPhysicalMaterial({ color: 0x0a0d12, roughness: 0.05, metalness: 0.4, transparent: true, opacity: 0.6 })
    );
    lens.position.set(side * 0.038, 0.022, 0.102);
    glasses.add(lens);
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.004, 0.004), MAT.lapel);
  bridge.position.set(0, 0.024, 0.106);
  glasses.add(bridge);

  // Bart (Dreitagebart oder Vollbart), standardmäßig aus
  const beardMat = new THREE.MeshStandardMaterial({ color: 0x1a1210, roughness: 0.88, metalness: 0 });
  const beard = new THREE.Group();
  beard.visible = false;
  head.add(beard);
  const stache = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.013, 0.02), beardMat);
  stache.position.set(0, -0.031, 0.103);
  beard.add(stache);
  for (const side of [-1, 1]) {
    const burn = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.055, 0.03), beardMat);
    burn.position.set(side * 0.088, -0.028, 0.058);
    burn.rotation.y = side * 0.35;
    beard.add(burn);
  }
  const chinBeard = new THREE.Mesh(new THREE.SphereGeometry(0.072, 14, 10, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.5), beardMat);
  chinBeard.position.set(0, -0.052, 0.03);
  chinBeard.scale.set(1.05, 1, 1.12);
  beard.add(chinBeard);
  for (const s of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), MAT.lapel);
    eye.position.set(s * 0.038, 0.022, 0.1);
    head.add(eye);
  }

  /* ------------------------------------------------------------ Arme */
  const armL = new THREE.Group();
  const armR = new THREE.Group();
  armL.position.set(-0.235, 1.38, 0);
  armR.position.set(0.235, 1.38, 0);
  for (const [arm, side] of [[armL, -1], [armR, 1]]) {
    const upper = limb(0.36, 0.062, MAT.suit);
    upper.position.y = -0.2;
    arm.add(upper);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), MAT.skin);
    hand.position.y = -0.41;
    arm.add(hand);
    arm.rotation.z = side * 0.06;
    root.add(arm);
  }

  // goldene Armbanduhr (Accessoire, standardmäßig aus)
  const watch = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.008, 6, 18), MAT.gold);
  watch.rotation.x = Math.PI / 2;
  watch.position.set(0, -0.36, 0);
  watch.visible = false;
  armL.add(watch);

  /* ------------------------------------------------------------ Beine */
  const legL = new THREE.Group();
  const legR = new THREE.Group();
  legL.position.set(-0.088, 0.92, 0);
  legR.position.set(0.088, 0.92, 0);
  for (const leg of [legL, legR]) {
    const thigh = limb(0.7, 0.078, MAT.suit);
    thigh.position.y = -0.38;
    leg.add(thigh);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.24), MAT.shoe);
    foot.position.set(0, -0.79, 0.05);
    foot.castShadow = true;
    leg.add(foot);
    root.add(leg);
  }

  /* ------------------------------------------------- Getränk in der Hand */
  const glassGroup = new THREE.Group();
  glassGroup.position.set(0, -0.46, 0.06);
  armR.add(glassGroup);
  let glassMesh = null;
  let hasGlass = false;

  const GLASS_SHAPE = {
    flute: () => new THREE.CylinderGeometry(0.032, 0.016, 0.17, 12, 1, true),
    wine: () => new THREE.CylinderGeometry(0.045, 0.03, 0.12, 12, 1, true),
    beer: () => new THREE.CylinderGeometry(0.043, 0.038, 0.16, 12),
    tumbler: () => new THREE.CylinderGeometry(0.045, 0.04, 0.1, 12),
    bottle: () => new THREE.CylinderGeometry(0.035, 0.05, 0.24, 12),
  };

  function giveGlass(kind, color) {
    if (glassMesh) {
      glassGroup.remove(glassMesh);
      glassMesh.geometry.dispose();
      glassMesh.material.dispose();
    }
    const shape = GLASS_SHAPE[kind] || GLASS_SHAPE.tumbler;
    glassMesh = new THREE.Mesh(
      shape(),
      new THREE.MeshPhysicalMaterial({
        color,
        transparent: true,
        opacity: 0.86,
        roughness: 0.08,
        metalness: 0.05,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.6,
        side: THREE.DoubleSide,
      })
    );
    glassMesh.position.y = 0.02;
    glassGroup.add(glassMesh);
    hasGlass = true;
    // Arm leicht anwinkeln, damit das Glas nicht im Körper steckt
    armR.rotation.x = -0.55;
  }

  function clearGlass() {
    if (glassMesh) {
      glassGroup.remove(glassMesh);
      glassMesh.geometry.dispose();
      glassMesh.material.dispose();
      glassMesh = null;
    }
    hasGlass = false;
    armR.rotation.x = 0;
  }

  /* ---------------------------------------------------------- Steuerung */
  const keys = new Set();
  const pos = new THREE.Vector3(0, 0, 11.2);
  let yaw = Math.PI; // Blickrichtung in die Halle
  let pitch = 0.14;
  let speed = 0;
  let phase = 0;
  let enabled = false;
  let colliders = [];
  let touchMove = { x: 0, y: 0 };
  const pointers = new Map();
  let view = 'third';
  let vy = 0;
  let height = 0;
  let grounded = true;
  let sitting = false;
  let stepAcc = 0;
  let onStep = null;
  let floorY = 0;
  let upperZones = [];
  let ramps = [];

  function onKey(e, down) {
    if (!enabled) return;
    const k = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift'].includes(k)) {
      e.preventDefault();
      if (down) keys.add(k);
      else keys.delete(k);
    }
  }
  const kd = (e) => onKey(e, true);
  const ku = (e) => onKey(e, false);
  window.addEventListener('keydown', kd);
  window.addEventListener('keyup', ku);

  const stickEl = document.getElementById('stick');
  const knobEl = document.getElementById('stick-knob');
  const STICK_R = 58;
  let stickId = null;
  let stickOrigin = { x: 0, y: 0 };
  let camDist = 3.5;
  let yawTarget = yaw;
  let pitchTarget = pitch;
  let pinch = null;

  function applyLook(dx, dy) {
    yawTarget -= dx * 0.0034;
    pitchTarget = Math.min(0.85, Math.max(-0.32, pitchTarget + dy * 0.0026));
  }

  function lookBy(dx, dy) {
    applyLook(dx, dy);
    yaw = yawTarget;
    pitch = pitchTarget;
  }

  function showStick(on, x = 0, y = 0) {
    if (!stickEl) return;
    stickEl.classList.toggle('hidden', !on);
    stickEl.classList.toggle('on', on);
    if (on) stickEl.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    if (knobEl) knobEl.style.transform = '';
  }

  function onPointerDown(e) {
    if (!enabled) return;
    // Linke Hälfte: virtueller Joystick mit dynamischem Ursprung
    if (e.pointerType === 'touch' && e.clientX < innerWidth * 0.5 && stickId === null) {
      stickId = e.pointerId;
      stickOrigin = { x: e.clientX, y: e.clientY };
      pointers.set(e.pointerId, { role: 'move' });
      showStick(true, e.clientX, e.clientY);
      return;
    }
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, role: 'look' });
  }

  function onPointerMove(e) {
    if (!enabled) return;
    if (e.pointerId === stickId) {
      const dx = e.clientX - stickOrigin.x;
      const dy = e.clientY - stickOrigin.y;
      const len = Math.hypot(dx, dy) || 1;
      const k = len > STICK_R ? STICK_R / len : 1;
      const kx = dx * k;
      const ky = dy * k;
      touchMove.x = kx / STICK_R;
      touchMove.y = ky / STICK_R;
      if (knobEl) knobEl.style.transform = `translate(${kx}px, ${ky}px)`;
      return;
    }
    const p = pointers.get(e.pointerId);
    if (!p || p.role !== 'look') return;
    const lookers = [...pointers.entries()].filter(([, q]) => q.role === 'look');
    if (lookers.length >= 2) {
      // Zwei Finger: Abstand ändert den Kameraabstand (Zoom)
      const other = lookers.find(([id]) => id !== e.pointerId);
      if (other) {
        const d = Math.hypot(e.clientX - other[1].x, e.clientY - other[1].y);
        if (pinch !== null) camDist = Math.min(5.4, Math.max(2.3, camDist - (d - pinch) * 0.012));
        pinch = d;
      }
      p.x = e.clientX;
      p.y = e.clientY;
      return;
    }
    applyLook(e.clientX - p.x, e.clientY - p.y);
    p.x = e.clientX;
    p.y = e.clientY;
  }

  function onPointerUp(e) {
    if (e.pointerId === stickId) {
      stickId = null;
      touchMove.x = 0;
      touchMove.y = 0;
      showStick(false);
    }
    pointers.delete(e.pointerId);
    if (![...pointers.values()].some((q) => q.role === 'look')) pinch = null;
  }
  host.addEventListener('pointerdown', onPointerDown);
  host.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);

  /** Höhe des Bodens an dieser Stelle (Treppe interpoliert, Galerie ist oben). */
  function sampleFloor(x, z) {
    let y = 0;
    for (const r of ramps) {
      if (x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1) {
        const t = Math.min(1, Math.max(0, (z - r.z0) / (r.z1 - r.z0)));
        y = Math.max(y, r.y0 + (r.y1 - r.y0) * t);
      }
    }
    for (const zo of upperZones) {
      if (x > zo.x0 && x < zo.x1 && z > zo.z0 && z < zo.z1) y = Math.max(y, zo.y);
    }
    return y;
  }

  function onUpper(x, z) {
    for (const zo of upperZones) {
      if (x > zo.x0 && x < zo.x1 && z > zo.z0 && z < zo.z1) return true;
    }
    for (const r of ramps) {
      if (x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1) return true;
    }
    return false;
  }

  function blocked(x, z) {
    const level = floorY > 2 ? 1 : 0;
    // Auf der Galerie darf man nicht ins Leere treten
    if (level === 1 && !onUpper(x, z)) return true;
    for (const c of colliders) {
      if ((c.level ?? 0) !== level) continue;
      if (x > c.x0 - R && x < c.x1 + R && z > c.z0 - R && z < c.z1 + R) return true;
    }
    return false;
  }

  function update(dt, now) {
    if (!enabled) return;

    // weiche Kameranachführung, damit Gesten flüssig wirken
    const lerp = Math.min(1, dt * 16);
    yaw += (yawTarget - yaw) * lerp;
    pitch += (pitchTarget - pitch) * lerp;

    // Bodenhöhe: Treppe und Galerie
    const targetFloor = sampleFloor(pos.x, pos.z);
    if (Math.abs(targetFloor - floorY) > 0.002) floorY += (targetFloor - floorY) * Math.min(1, dt * 12);
    else floorY = targetFloor;

    // Schwerkraft für den Sprung
    if (!sitting) {
      vy -= 12 * dt;
      height = Math.max(0, height + vy * dt);
      grounded = height <= 0.0001 && vy <= 0;
      if (grounded) vy = 0;
    }

    const f = (keys.has('w') || keys.has('arrowup') ? 1 : 0) - (keys.has('s') || keys.has('arrowdown') ? 1 : 0);
    const s = (keys.has('d') || keys.has('arrowright') ? 1 : 0) - (keys.has('a') || keys.has('arrowleft') ? 1 : 0);
    let ix = s - touchMove.x;
    let iz = f - touchMove.y;
    if (sitting && (Math.abs(ix) > 0.05 || Math.abs(iz) > 0.05)) stand();
    const len = Math.hypot(ix, iz);
    if (len > 1) {
      ix /= len;
      iz /= len;
    }

    const run = keys.has('shift') ? 1.75 : 1;
    const target = Math.min(1, Math.hypot(ix, iz)) * 2.5 * run;
    speed += (target - speed) * Math.min(1, dt * 9);

    if (Math.abs(ix) > 0.02 || Math.abs(iz) > 0.02) {
      // Bewegung relativ zur Blickrichtung der Kamera
      const fx = Math.sin(yaw);
      const fz = Math.cos(yaw);
      const rx = Math.cos(yaw);
      const rz = -Math.sin(yaw);
      const dx = (fx * iz + rx * ix) * speed * dt;
      const dz = (fz * iz + rz * ix) * speed * dt;

      let nx = pos.x + dx;
      if (!blocked(nx, pos.z) && Math.abs(nx) < bounds.x) pos.x = nx;
      let nz = pos.z + dz;
      if (!blocked(pos.x, nz) && Math.abs(nz) < bounds.z) pos.z = nz;

      // Figur dreht sich in Laufrichtung
      const want = Math.atan2(fx * iz + rx * ix, fz * iz + rz * ix);
      let d = ((want - yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      yaw += d * Math.min(1, dt * 10);
      phase += dt * (4 + speed * 2.4);
      stepAcc += speed * dt;
      if (stepAcc > 0.9) {
        stepAcc = 0;
        onStep?.();
      }
    } else {
      phase += dt * 1.2;
    }

    group.position.set(pos.x, floorY + height - (sitting ? 0.36 : 0), pos.z);
    root.rotation.y = yaw;

    // Lauf- und Atemanimation
    const walk = Math.min(1, speed / 2.4);
    const swing = Math.sin(phase) * 0.5 * walk;
    legL.rotation.x = swing;
    legR.rotation.x = -swing;
    if (!hasGlass) armL.rotation.x = -swing * 0.8;
    else armL.rotation.x = -0.15 + Math.sin(phase * 0.7) * 0.05;
    armR.rotation.x = hasGlass ? -0.55 : swing * 0.8;
    root.position.y = Math.abs(Math.sin(phase)) * 0.028 * walk;
    if (sitting) {
      legL.rotation.x = -1.35;
      legR.rotation.x = -1.3;
      armL.rotation.x = -0.45;
      armR.rotation.x = hasGlass ? -0.85 : -0.45;
      root.position.y = 0;
    }
    head.rotation.y = Math.sin(phase * 0.31) * 0.16 * (1 - walk);
    torso.scale.y = 1 + Math.sin(now * 1.7) * 0.008;

    // Kamera
    const eyeY = 1.62 + height + floorY - (sitting ? 0.44 : 0);
    if (view === 'first') {
      // Erste Person: Modell ausblenden, Kamera auf Augenhöhe
      group.visible = false;
      camera.position.set(pos.x, eyeY, pos.z);
      const cp = Math.cos(pitch);
      camera.lookAt(
        pos.x + Math.sin(yaw) * cp * 2,
        eyeY - Math.sin(pitch) * 2,
        pos.z + Math.cos(yaw) * cp * 2
      );
      if (Math.abs(camera.fov - 68) > 0.01) {
        camera.fov = 68;
        camera.updateProjectionMatrix();
      }
    } else {
      group.visible = true;
      const dist = camDist;
      const horiz = Math.cos(pitch) * dist;
      const cx = pos.x - Math.sin(yaw) * horiz;
      const cz = pos.z - Math.cos(yaw) * horiz;
      const cy = (sitting ? 1.18 : 1.52) + Math.sin(pitch) * dist + height + floorY;
      camera.position.set(
        Math.max(-bounds.x + 0.2, Math.min(bounds.x - 0.2, cx)),
        Math.max(0.5, cy),
        Math.max(-bounds.z + 0.2, Math.min(bounds.z - 0.2, cz))
      );
      camera.lookAt(pos.x + Math.sin(yaw) * 1.8, (sitting ? 1.0 : 1.32) + height + floorY, pos.z + Math.cos(yaw) * 1.8);
      if (Math.abs(camera.fov - 52) > 0.01) {
        camera.fov = 52;
        camera.updateProjectionMatrix();
      }
    }
  }

  return {
    group,
    get pos() {
      return pos;
    },
    get yaw() {
      return yaw;
    },
    get enabled() {
      return enabled;
    },
    setColliders(list) {
      colliders = list;
    },
    setBounds(b = {}) {
      if (b.x) bounds.x = b.x;
      if (b.z) bounds.z = b.z;
    },
    setYaw(v) {
      if (!Number.isFinite(v)) return;
      yaw = v;
      yawTarget = v;
    },
    setFloors({ zones = [], ramps: r = [] } = {}) {
      upperZones = zones;
      ramps = r;
    },
    get floor() {
      return floorY;
    },
    teleport(x, z, y = 0) {
      pos.x = x;
      pos.z = z;
      floorY = y;
      height = 0;
      vy = 0;
      speed = 0;
    },
    enable(at) {
      if (at) pos.set(at[0], 0, at[1]);
      enabled = true;
      group.visible = true;
      keys.clear();
      touchMove = { x: 0, y: 0 };
      // Blick zur Saalmitte
      yaw = Math.atan2(-pos.x, -pos.z + 0.001);
      pitch = 0.14;
      yawTarget = yaw;
      pitchTarget = pitch;
      camDist = 3.5;
      speed = 0;
    },
    disable() {
      enabled = false;
      group.visible = false;
      keys.clear();
      pointers.clear();
      stickId = null;
      showStick(false);
      touchMove = { x: 0, y: 0 };
    },
    lookBy,
    giveGlass,
    clearGlass,
    update,
    get view() {
      return view;
    },
    get sitting() {
      return sitting;
    },
    setView(v) {
      view = v === 'first' ? 'first' : 'third';
      if (!group) return;
      group.visible = view === 'third';
    },
    toggleView() {
      this.setView(view === 'third' ? 'first' : 'third');
      return view;
    },
    jump() {
      if (sitting) return;
      if (grounded) {
        vy = 4.6;
        grounded = false;
      }
    },
    sit(down = true) {
      sitting = down;
      speed = 0;
      if (down) vy = 0;
    },
    stand() {
      sitting = false;
    },
    applyLook(look = {}) {
      const suit = look.outfit || look.suit;
      if (suit) {
        MAT.suit.color.set(suit);
        MAT.lapel.color.set(suit).multiplyScalar(0.55);
      }
      const hairCol = look.hairColor || look.hair;
      if (hairCol) MAT.hair.color.set(hairCol);
      if (look.skin) MAT.skin.color.set(look.skin);

      const acc = look.accessory;
      if (acc) {
        glasses.visible = acc === 'brille' || acc === 'glasses';
        watch.visible = acc === 'uhr' || acc === 'watch';
      }

      // Körperbau: Höhe streckt die Figur, Statur die Gliedmaßen, Schultern den Torso
      const h = look.height ?? 1;
      const b = look.build ?? 1;
      const sh = look.shoulders ?? 1;
      root.scale.y = h;
      torso.scale.set(sh, 1, b * 0.92);
      for (const arm of [armL, armR]) arm.scale.set(b, 1, b * 0.92);
      for (const leg of [legL, legR]) leg.scale.set(b, 1, b * 0.92);

      // Gesicht
      const headW = look.headW ?? 1;
      const jaw = look.jaw ?? 1;
      head.scale.set(headW * (0.86 + 0.14 * jaw), 1, headW);
      nose.scale.setScalar(look.nose ?? 1);
      hair.scale.set(headW, 1, headW);
      if (look.beard) {
        beard.visible = look.beard !== 'keiner';
        if (look.beard === 'dreitagebart') chinBeard.visible = false;
        else chinBeard.visible = true;
        if (look.beardColor) beardMat.color.set(look.beardColor);
      }
    },
    set onStep(fn) {
      onStep = fn;
    },
  };
}
