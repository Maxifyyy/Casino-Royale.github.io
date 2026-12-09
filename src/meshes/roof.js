import * as THREE from 'three';
import { canvas, tex, grain, tile, marble, wood, velvet, leather, carpet, plaster } from '../tex.js';
import { brassMat, darkBrassMat, textPlate } from '../props.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/* Fasst statische Teile je Material zusammen — aus einigen hundert Teilen
   werden ein paar Dutzend Draw Calls. Alles, was sich im Update bewegt,
   trägt userData.animated und bleibt einzeln. */
function mergeStatic(root) {
  root.updateMatrixWorld(true);
  const buckets = new Map();
  const victims = [];
  root.traverse((o) => {
    if (!o.isMesh || o.isSprite || !o.geometry || Array.isArray(o.material)) return;
    if (o.userData && o.userData.animated) return;
    const g = o.geometry.clone();
    for (const name of Object.keys(g.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
    }
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) return;
    g.applyMatrix4(o.matrixWorld);
    const key = o.material.uuid;
    let b = buckets.get(key);
    if (!b) buckets.set(key, (b = { mat: o.material, geos: [] }));
    b.geos.push(g);
    victims.push(o);
  });
  if (victims.length < 4) return 0;
  for (const v of victims) v.parent?.remove(v);
  for (const { mat, geos } of buckets.values()) {
    const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
    if (!merged) {
      for (const g of geos) root.add(new THREE.Mesh(g, mat));
      continue;
    }
    const mesh = new THREE.Mesh(merged, mat);
    mesh.receiveShadow = true;
    root.add(mesh);
  }
  return buckets.size;
}

/* ------------------------------------------------------------------
   TERRASSE · SKYBAR 360

   Liegt weit ausserhalb der Casino-Halle im selben Szenengraph
   (x 52…70, z 44…60) und ist oben offen: über der Brüstung steht die
   Skyline, darunter liegen die Dächer der Stadt. Boden bei y = 0,
   damit der Spieler ohne Ebenenlogik läuft — der Höhenunterschied
   steckt in der Kulisse, nicht im Boden.

     Terrasse    x 52…70, z 44…60
     Skybar      an der Wand x ≈ 52.4, z 47.4…52.6, Pergola darüber
     Lounge      Feuerschale (61.5, 55) mit Ringbank
     Ausgang     Treppenhaus x 58…62 an z = 44, Tür auf z = 44.9

   Alle Koordinaten sind Weltkoordinaten.
------------------------------------------------------------------- */

const ROOM = { x0: 52, x1: 70, z0: 44, z1: 60 };
const CX = (ROOM.x0 + ROOM.x1) / 2;
const CZ = (ROOM.z0 + ROOM.z1) / 2;

const BAR = { x: 53.3, z0: 48.2, z1: 51.8 };
const FIRE = { x: 61.5, z: 55, r: 1.75 };
const DOOR = { x: 60, w: 1.7 };
const STAIR = { x0: 58, x1: 62, z1: 44.9 };

/* ------------------------------------------------------- Flammen-Sprite */
function flameTexture() {
  const S = 128;
  const cv = canvas(S, S);
  const c = cv.getContext('2d');
  c.clearRect(0, 0, S, S);
  const g = c.createRadialGradient(S / 2, S * 0.66, 2, S / 2, S * 0.6, S * 0.5);
  g.addColorStop(0, 'rgba(255,250,226,0.98)');
  g.addColorStop(0.24, 'rgba(255,214,130,0.9)');
  g.addColorStop(0.55, 'rgba(255,138,42,0.5)');
  g.addColorStop(1, 'rgba(180,50,10,0)');
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(S / 2, S * 0.02);
  c.bezierCurveTo(S * 0.86, S * 0.4, S * 0.8, S * 0.9, S / 2, S * 0.98);
  c.bezierCurveTo(S * 0.2, S * 0.9, S * 0.14, S * 0.4, S / 2, S * 0.02);
  c.fill();
  return tex(cv, { aniso: 4 });
}

/* --------------------------------------------------- Fensterpunkt-Textur */
function dotTexture() {
  const S = 64;
  const cv = canvas(S, S);
  const c = cv.getContext('2d');
  const g = c.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,238,206,1)');
  g.addColorStop(0.4, 'rgba(255,206,138,0.75)');
  g.addColorStop(1, 'rgba(255,180,90,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, S, S);
  return tex(cv, { aniso: 4 });
}

/* ------------------------------------------------------------ Skyline */
const CITY_BASE = -20; // die Stadt liegt unter der Terrasse

function buildCity(group) {
  const geos = [];
  const steady = [];
  const flicker = [];

  const addBuilding = (cx, cz, w, d, h, face) => {
    const g = new THREE.BoxGeometry(w, h + 0.4, d);
    g.translate(cx, CITY_BASE + h / 2, cz);
    geos.push(g);

    // Dachkante
    const cap = new THREE.BoxGeometry(w + 0.5, 0.5, d + 0.5);
    cap.translate(cx, CITY_BASE + h + 0.2, cz);
    geos.push(cap);

    // Fenster auf der zur Terrasse zeigenden Fassade
    const cols = Math.max(2, Math.round(w / 1.5));
    const rows = Math.max(3, Math.round(h / 2.4));
    const lit = 0.34 + Math.random() * 0.22;
    for (let ix = 0; ix < cols; ix++) {
      for (let iy = 0; iy < rows; iy++) {
        if (Math.random() > lit) continue;
        const u = (ix + 0.5) / cols - 0.5;
        const y = CITY_BASE + 1.6 + ((iy + 0.5) / rows) * (h - 2.6);
        let x = cx;
        let z = cz;
        if (face === 'n') {
          x = cx + u * (w - 0.8);
          z = cz - d / 2 - 0.06;
        } else if (face === 's') {
          x = cx + u * (w - 0.8);
          z = cz + d / 2 + 0.06;
        } else if (face === 'w') {
          x = cx - w / 2 - 0.06;
          z = cz + u * (d - 0.8);
        } else {
          x = cx + w / 2 + 0.06;
          z = cz + u * (d - 0.8);
        }
        (Math.random() < 0.14 ? flicker : steady).push(x, y, z);
      }
    }
  };

  // Stadtrand in drei Bändern. Die Bänder liegen weit genug weg, damit
  // die Skyline wie ein Panorama wirkt und nicht wie eine Wand.
  for (let x = 2; x < 130; x += 7 + Math.random() * 6) {
    const w = 5 + Math.random() * 6;
    const d = 6 + Math.random() * 8;
    const h = 16 + Math.random() * 40;
    addBuilding(x, 100 + Math.random() * 24, w, d, h, 'n');
  }
  for (let z = 30; z < 134; z += 7 + Math.random() * 6) {
    addBuilding(26 - Math.random() * 12, z, 5 + Math.random() * 6, 5 + Math.random() * 7, 14 + Math.random() * 36, 'e');
    addBuilding(96 + Math.random() * 12, z, 5 + Math.random() * 6, 5 + Math.random() * 7, 14 + Math.random() * 36, 'w');
  }

  // Nachtfassaden: ohne Eigenlicht verschwinden die Blöcke im Schwarz.
  const cityMat = new THREE.MeshStandardMaterial({
    color: 0x33455f,
    emissive: 0x121d31,
    emissiveIntensity: 1,
    roughness: 0.9,
    metalness: 0.08,
  });
  const merged = mergeGeometries(geos, false);
  const city = new THREE.Mesh(merged, cityMat);
  city.name = 'roof-city';
  group.add(city);

  const dot = dotTexture();
  const makePoints = (arr, opacity, size) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
    const m = new THREE.PointsMaterial({
      map: dot,
      color: 0xffd9a4,
      size,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const p = new THREE.Points(g, m);
    p.frustumCulled = false;
    group.add(p);
    return p;
  };
  makePoints(steady, 0.95, 1.15);
  const flick = makePoints(flicker, 0.8, 1.15);

  // Drei Scheinwerferkegel am Himmel
  const beams = [];
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xbfd8ff,
    transparent: true,
    opacity: 0.055,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  for (const [bx, bz, tilt, phase] of [
    [42, 72, 0.26, 0],
    [61, 78, -0.18, 2.1],
    [82, 70, 0.12, 4.2],
  ]) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(4.2, 44, 20, 1, true), beamMat);
    cone.position.set(bx, CITY_BASE + 22, bz);
    cone.rotation.z = tilt;
    cone.userData.animated = true;
    cone.userData.base = tilt;
    cone.userData.phase = phase;
    group.add(cone);
    beams.push(cone);
  }

  return { city, beams, flicker: flick };
}

/* ------------------------------------------------------------ Bau */
export function buildRoof(scene) {
  const group = new THREE.Group();
  group.name = 'roof';
  scene.add(group);

  const colliders = [];
  const spots = [];
  const flames = [];
  const glows = [];

  /* ------------------------------------------------------- Materialien */
  const paveTex = tile([4, 4], '#8d877a');
  const wallTex = plaster([2, 2], '#4a423a');
  const marbleTex = marble([1, 1]);
  const woodTex = wood([1, 1], true);
  const velvetTex = velvet([2, 2], '#2c3f5e');
  const leatherTex = leather([2, 2], '#3b2a1c');
  const rugTex = carpet([3, 3]);

  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffe7c0,
    emissive: 0xffcf92,
    emissiveIntensity: 2.0,
    roughness: 0.32,
    metalness: 0,
  });

  const M = {
    pave: new THREE.MeshPhysicalMaterial({
      map: paveTex.map,
      normalMap: paveTex.normal,
      roughnessMap: paveTex.rough,
      roughness: 0.72,
      metalness: 0.04,
      envMapIntensity: 0.4,
    }),
    wall: new THREE.MeshStandardMaterial({
      map: wallTex.map,
      normalMap: wallTex.normal,
      color: 0x6c6257,
      roughness: 0.88,
      metalness: 0.02,
    }),
    stone: new THREE.MeshPhysicalMaterial({
      map: marbleTex.map,
      normalMap: marbleTex.normal,
      roughnessMap: marbleTex.rough,
      color: 0x8f8a80,
      roughness: 0.44,
      metalness: 0.05,
      envMapIntensity: 0.7,
    }),
    marble: new THREE.MeshPhysicalMaterial({
      map: marbleTex.map,
      normalMap: marbleTex.normal,
      roughnessMap: marbleTex.rough,
      roughness: 0.22,
      metalness: 0.06,
      envMapIntensity: 1.0,
    }),
    wood: new THREE.MeshPhysicalMaterial({
      map: woodTex.map,
      normalMap: woodTex.normal,
      roughnessMap: woodTex.rough,
      color: 0x8a5a30,
      roughness: 0.4,
      metalness: 0.04,
      envMapIntensity: 0.6,
    }),
    velvet: new THREE.MeshPhysicalMaterial({
      map: velvetTex.map,
      normalMap: velvetTex.normal,
      color: 0x36506f,
      roughness: 0.86,
      sheen: 0.5,
      sheenColor: new THREE.Color(0x8ba6c4),
      sheenRoughness: 0.8,
      metalness: 0,
    }),
    leather: new THREE.MeshPhysicalMaterial({
      map: leatherTex.map,
      normalMap: leatherTex.normal,
      color: 0xb08a5c,
      roughness: 0.62,
      metalness: 0.02,
    }),
    rug: new THREE.MeshStandardMaterial({
      map: rugTex.map,
      normalMap: rugTex.normal,
      color: 0x6d6a62,
      roughness: 0.96,
      metalness: 0,
    }),
    brass: brassMat,
    brassDark: darkBrassMat,
    metal: new THREE.MeshStandardMaterial({ color: 0x2b2b2e, roughness: 0.44, metalness: 0.9 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0xcfe4ec,
      transparent: true,
      opacity: 0.14,
      roughness: 0.05,
      metalness: 0.1,
      envMapIntensity: 1.3,
      depthWrite: false,
    }),
    bottle: new THREE.MeshPhysicalMaterial({
      color: 0x1f3d2a,
      roughness: 0.12,
      metalness: 0.05,
      transparent: true,
      opacity: 0.82,
      envMapIntensity: 1.2,
    }),
    plant: new THREE.MeshStandardMaterial({ color: 0x1e3d28, roughness: 0.88, metalness: 0 }),
    bulb: bulbMat,
    ash: new THREE.MeshStandardMaterial({ color: 0x1a1512, roughness: 0.98, metalness: 0 }),
  };

  const BOX = (w, h, d, mat, x, y, z, parent = group) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const CYL = (rt, rb, h, mat, x, y, z, seg = 20) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
    m.position.set(x, y, z);
    group.add(m);
    return m;
  };
  const PLANE = (w, h, mat, x, y, z, rx = 0, ry = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, 0);
    group.add(m);
    return m;
  };

  /* --------------------------------------------------------------- Boden */
  const W = ROOM.x1 - ROOM.x0;
  const D = ROOM.z1 - ROOM.z0;
  BOX(W, 0.24, D, M.pave, CX, -0.12, CZ);
  // Fugenlinien als schmale vertiefte Streifen
  for (let i = 1; i < 6; i++) BOX(W - 0.2, 0.01, 0.035, M.ash, CX, 0.004, ROOM.z0 + i * 2.6);
  for (let i = 1; i < 7; i++) BOX(0.035, 0.01, D - 0.2, M.ash, ROOM.x0 + i * 2.5, 0.004, CZ);

  // Zwei Aussenläufer
  BOX(4.2, 0.016, 3.0, M.rug, 61.5, 0.012, 55.0);
  BOX(2.4, 0.016, 5.4, M.rug, 57.6, 0.012, 50.8);

  /* --------------------------------------------------- Fassade & Wand */
  // Rückwand des Gebäudes, an dem die Terrasse hängt
  BOX(W + 0.6, 9.5, 0.5, M.wall, CX, 4.75, ROOM.z0 - 0.35);
  // Sockelzone in Stein
  BOX(W + 0.6, 1.0, 0.62, M.stone, CX, 0.5, ROOM.z0 - 0.32);
  // Fensterreihen der Fassade (dunkel, mit wenigen warmen Punkten)
  const facadeWin = new THREE.MeshStandardMaterial({
    color: 0x141a22,
    emissive: 0x3a2a12,
    emissiveIntensity: 0.45,
    roughness: 0.3,
    metalness: 0.2,
  });
  for (let i = 0; i < 9; i++) {
    BOX(1.15, 1.5, 0.08, facadeWin, 53.6 + i * 1.78, 5.6, ROOM.z0 - 0.08);
    BOX(1.35, 0.1, 0.16, M.stone, 53.6 + i * 1.78, 4.8, ROOM.z0 - 0.02);
  }
  for (let i = 0; i < 9; i++) {
    if (i % 3 === 1) continue;
    BOX(1.15, 1.5, 0.08, facadeWin, 53.6 + i * 1.78, 8.0, ROOM.z0 - 0.08);
  }

  /* ------------------------------------------------------- Treppenhaus */
  BOX(STAIR.x1 - STAIR.x0, 3.3, 1.6, M.wall, (STAIR.x0 + STAIR.x1) / 2, 1.65, ROOM.z0 - 0.5);
  BOX(STAIR.x1 - STAIR.x0 + 0.3, 0.22, 1.9, M.stone, (STAIR.x0 + STAIR.x1) / 2, 3.4, ROOM.z0 - 0.5);
  // Türrahmen aus Messing
  BOX(0.12, 2.5, 0.16, M.brass, DOOR.x - DOOR.w / 2, 1.25, STAIR.z1 - 0.04);
  BOX(0.12, 2.5, 0.16, M.brass, DOOR.x + DOOR.w / 2, 1.25, STAIR.z1 - 0.04);
  BOX(DOOR.w + 0.24, 0.14, 0.18, M.brass, DOOR.x, 2.52, STAIR.z1 - 0.04);
  // Glastür mit Messinggriff
  BOX(DOOR.w, 2.4, 0.06, M.glass, DOOR.x, 1.2, STAIR.z1 - 0.06);
  CYL(0.022, 0.022, 0.5, M.brass, DOOR.x - 0.42, 1.05, STAIR.z1 + 0.02, 8).rotation.z = Math.PI / 2;
  PLANE(DOOR.w, 2.4, M.glass, DOOR.x, 1.2, STAIR.z1 - 0.02, 0, 0);
  // Schild über der Tür
  const liftSign = textPlate('AUFZUG · LIFT LOBBY', { w: 2.2, h: 0.34, size: 78 });
  liftSign.position.set(DOOR.x, 2.92, STAIR.z1 + 0.02);
  group.add(liftSign);
  // Leuchte über dem Eingang
  const doorGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: dotTexture(),
      color: 0xffc98a,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  doorGlow.scale.set(2.6, 2.6, 1);
  doorGlow.position.set(DOOR.x, 3.3, STAIR.z1 + 0.1);
  group.add(doorGlow);
  glows.push(doorGlow);

  /* ------------------------------------------------------------ Brüstung */
  const RAIL_H = 1.1;
  const rail = (x, z, len, axis) => {
    // Steinsockel
    if (axis === 'x') {
      BOX(len, 0.28, 0.34, M.stone, x, 0.14, z);
      BOX(len, RAIL_H - 0.3, 0.05, M.glass, x, 0.28 + (RAIL_H - 0.3) / 2, z);
      BOX(len, 0.05, 0.12, M.brass, x, RAIL_H, z);
    } else {
      BOX(0.34, 0.28, len, M.stone, x, 0.14, z);
      BOX(0.05, RAIL_H - 0.3, len, M.glass, x, 0.28 + (RAIL_H - 0.3) / 2, z);
      BOX(0.12, 0.05, len, M.brass, x, RAIL_H, z);
    }
  };

  // Nordseite (z = 44): Mauer an der Fassade, damit niemand hindurchläuft
  BOX(W, 1.15, 0.34, M.stone, CX, 0.57, ROOM.z0 + 0.17);
  // West (x = 52), Ost (x = 70), Süd (z = 60, Glas)
  rail(ROOM.x0 + 0.17, CZ, D, 'z');
  rail(ROOM.x1 - 0.17, CZ, D, 'z');
  rail(CX, ROOM.z1 - 0.17, W, 'x');

  // Brüstungspfähle
  for (let z = ROOM.z0 + 2; z < ROOM.z1; z += 3) {
    BOX(0.1, 0.86, 0.1, M.brassDark, ROOM.x0 + 0.2, 0.75, z);
    BOX(0.1, 0.86, 0.1, M.brassDark, ROOM.x1 - 0.2, 0.75, z);
  }
  for (let x = ROOM.x0 + 2; x < ROOM.x1; x += 3) {
    BOX(0.1, 0.86, 0.1, M.brassDark, x, 0.75, ROOM.z1 - 0.2);
  }

  colliders.push(
    { x0: ROOM.x0, x1: ROOM.x0 + 0.3, z0: ROOM.z0, z1: ROOM.z1, level: 0 },
    { x0: ROOM.x1 - 0.3, x1: ROOM.x1, z0: ROOM.z0, z1: ROOM.z1, level: 0 },
    { x0: ROOM.x0, x1: ROOM.x1, z0: ROOM.z1 - 0.3, z1: ROOM.z1, level: 0 },
    { x0: ROOM.x0, x1: ROOM.x1, z0: ROOM.z0 - 0.2, z1: ROOM.z0 + 0.9, level: 0 }
  );

  /* ------------------------------------------------------------ Skyline */
  const { beams, flicker } = buildCity(group);

  /* ------------------------------------------------- Servicewand & Bar */
  // Wand hinter der Bar (ersetzt ein Stück Brüstung)
  BOX(0.42, 3.0, 5.6, M.wall, ROOM.x0 + 0.42, 1.5, 50.0);
  BOX(0.5, 0.16, 5.7, M.brass, ROOM.x0 + 0.42, 3.02, 50.0);

  // Flaschenregal mit indirekter Beleuchtung
  for (const y of [1.42, 1.9, 2.38]) {
    BOX(0.34, 0.05, 4.6, M.wood, ROOM.x0 + 0.62, y, 50.0);
    BOX(0.06, 0.022, 4.4, M.brass, ROOM.x0 + 0.78, y + 0.032, 50.0);
  }
  // hinterleuchtete Nische
  const nicheMat = new THREE.MeshStandardMaterial({
    color: 0xffd7a0,
    emissive: 0xffb769,
    emissiveIntensity: 1.35,
    roughness: 0.5,
    metalness: 0,
  });
  PLANE(4.4, 1.55, nicheMat, ROOM.x0 + 0.66, 1.95, 50.0, 0, Math.PI / 2);
  // Flaschen
  const bottleSeed = [0.16, 0.13, 0.19, 0.14, 0.11, 0.17, 0.12, 0.18, 0.15, 0.1, 0.2, 0.13, 0.16, 0.12, 0.18, 0.14, 0.11, 0.17];
  bottleSeed.forEach((h, i) => {
    const z = 47.9 + i * 0.245;
    const shelf = i % 3;
    const y = [1.42, 1.9, 2.38][shelf] + 0.025;
    CYL(0.038, 0.042, h, M.bottle, ROOM.x0 + 0.62, y + h / 2, z, 10);
    CYL(0.014, 0.02, 0.16, M.bottle, ROOM.x0 + 0.62, y + h + 0.08, z, 8);
  });

  // Theke
  BOX(0.62, 0.95, 3.6, M.wood, BAR.x, 0.475, (BAR.z0 + BAR.z1) / 2);
  BOX(0.74, 0.09, 3.7, M.marble, BAR.x, 0.995, (BAR.z0 + BAR.z1) / 2);
  BOX(0.78, 0.03, 3.74, M.brass, BAR.x, 0.94, (BAR.z0 + BAR.z1) / 2);
  // Fußleiste
  BOX(0.5, 0.14, 3.4, M.brassDark, BAR.x, 0.07, (BAR.z0 + BAR.z1) / 2);
  colliders.push({ x0: BAR.x - 0.4, x1: BAR.x + 0.4, z0: BAR.z0 - 0.05, z1: BAR.z1 + 0.05, level: 0 });

  // Barhocker
  const stool = (z) => {
    CYL(0.2, 0.2, 0.09, M.velvet, BAR.x + 0.78, 0.76, z, 18);
    CYL(0.28, 0.32, 0.02, M.brassDark, BAR.x + 0.78, 0.72, z, 18);
    CYL(0.035, 0.035, 0.7, M.brass, BAR.x + 0.78, 0.36, z, 10);
    CYL(0.22, 0.25, 0.03, M.brassDark, BAR.x + 0.78, 0.02, z, 16);
  };
  stool(48.9);
  stool(51.1);

  // Schild über der Bar
  const barSign = textPlate('SKYBAR 360', { w: 2.0, h: 0.38, size: 96 });
  barSign.position.set(ROOM.x0 + 0.66, 2.72, 50.0);
  barSign.rotation.y = Math.PI / 2;
  group.add(barSign);

  /* ---------------------------------------------------------- Pergola */
  const PERG = { x0: ROOM.x0 + 0.6, x1: 56.4, z0: 47.0, z1: 53.0, h: 3.2 };
  for (const [px, pz] of [
    [PERG.x1, PERG.z0],
    [PERG.x1, PERG.z1],
  ]) {
    BOX(0.22, PERG.h, 0.22, M.metal, px, PERG.h / 2, pz);
    colliders.push({ x0: px - 0.2, x1: px + 0.2, z0: pz - 0.2, z1: pz + 0.2, level: 0 });
  }
  // Träger zur Wand
  BOX(PERG.x1 - PERG.x0, 0.18, 0.2, M.metal, (PERG.x0 + PERG.x1) / 2, PERG.h, PERG.z0);
  BOX(PERG.x1 - PERG.x0, 0.18, 0.2, M.metal, (PERG.x0 + PERG.x1) / 2, PERG.h, PERG.z1);
  // Lamellen
  for (let x = PERG.x0 + 0.4; x < PERG.x1; x += 0.62) {
    BOX(0.07, 0.1, PERG.z1 - PERG.z0, M.metal, x, PERG.h + 0.08, (PERG.z0 + PERG.z1) / 2);
  }

  /* ------------------------------------------------------ Lichterkette */
  const bulbGeo = new THREE.SphereGeometry(0.045, 8, 6);
  const stringLight = (x0, z0, x1, z1, y, sag) => {
    const N = 18;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const x = x0 + (x1 - x0) * t;
      const z = z0 + (z1 - z0) * t;
      const sagY = y - Math.sin(Math.PI * t) * sag;
      const b = new THREE.Mesh(bulbGeo, bulbMat);
      b.position.set(x, sagY, z);
      group.add(b);
      if (i > 0) {
        const t2 = (i - 1) / N;
        const ax = x0 + (x1 - x0) * t2;
        const az = z0 + (z1 - z0) * t2;
        const ay = y - Math.sin(Math.PI * t2) * sag;
        const len = Math.hypot(x - ax, sagY - ay, z - az);
        const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, len, 5), M.metal);
        wire.position.set((x + ax) / 2, (sagY + ay) / 2, (z + az) / 2);
        wire.lookAt(x, sagY, z);
        wire.rotateX(Math.PI / 2);
        group.add(wire);
      }
    }
  };
  stringLight(ROOM.x0 + 0.5, 46.4, ROOM.x1 - 0.6, 46.4, 3.5, 0.5);
  stringLight(PERG.x1, PERG.z0, PERG.x1, PERG.z1, PERG.h, 0.22);
  stringLight(ROOM.x0 + 0.5, 57.4, 66.0, 58.6, 3.3, 0.55);

  /* -------------------------------------------------------------- Barlicht */
  const barLight = new THREE.PointLight(0xffc98a, 2.6, 9, 2);
  barLight.position.set(ROOM.x0 + 1.6, 2.5, 50.0);
  group.add(barLight);
  const barGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: dotTexture(),
      color: 0xffbe80,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  barGlow.scale.set(4.4, 3.0, 1);
  barGlow.position.set(ROOM.x0 + 0.9, 1.95, 50.0);
  group.add(barGlow);
  glows.push(barGlow);

  /* --------------------------------------------------- Lounge & Feuer */
  // Ringbank: acht Segmente, Öffnung auf der +z-Seite
  const seatMat = M.velvet;
  const segs = [];
  for (let i = 0; i < 12; i++) {
    // Drei Segmente frei: die 120°-Öffnung zeigt nach +z, sonst wäre der
    // Durchgang zum Feuerkorb mit Körperradius 0,3 zu eng.
    if (i >= 2 && i <= 4) continue;
    segs.push((i / 12) * Math.PI * 2);
  }
  for (const a of segs) {
    const px = FIRE.x + Math.cos(a) * FIRE.r;
    const pz = FIRE.z + Math.sin(a) * FIRE.r;
    const bx = BOX(0.95, 0.42, 0.86, seatMat, px, 0.21, pz);
    bx.rotation.y = -a + Math.PI / 2;
    const back = BOX(0.95, 0.5, 0.2, seatMat, FIRE.x + Math.cos(a) * (FIRE.r + 0.33), 0.62, FIRE.z + Math.sin(a) * (FIRE.r + 0.33));
    back.rotation.y = -a + Math.PI / 2;
    // Füsse
    BOX(0.06, 0.1, 0.06, M.brassDark, px, 0.05, pz);
    // jeder Sitz blockiert für sich — die Öffnung bleibt begehbar
    colliders.push({ x0: px - 0.48, x1: px + 0.48, z0: pz - 0.46, z1: pz + 0.46, level: 0 });
  }
  // Rückenkissen
  for (const a of segs) {
    if (segs.indexOf(a) % 2) continue;
    const px = FIRE.x + Math.cos(a) * (FIRE.r + 0.18);
    const pz = FIRE.z + Math.sin(a) * (FIRE.r + 0.18);
    const p = BOX(0.34, 0.3, 0.16, M.leather, px, 0.62, pz);
    p.rotation.y = -a + Math.PI / 2;
  }

  // Feuerschale
  CYL(0.62, 0.5, 0.4, M.metal, FIRE.x, 0.22, FIRE.z, 24);
  CYL(0.66, 0.66, 0.06, M.brassDark, FIRE.x, 0.44, FIRE.z, 24);
  CYL(0.52, 0.52, 0.05, M.ash, FIRE.x, 0.42, FIRE.z, 24);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    CYL(0.05, 0.05, 0.24, M.ash, FIRE.x + Math.cos(a) * 0.3, 0.48, FIRE.z + Math.sin(a) * 0.3, 6);
  }
  colliders.push({ x0: FIRE.x - 0.75, x1: FIRE.x + 0.75, z0: FIRE.z - 0.75, z1: FIRE.z + 0.75, level: 0 });

  // Flammen als Sprites
  const flameTex = flameTexture();
  for (let i = 0; i < 9; i++) {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: flameTex,
        color: i % 3 === 0 ? 0xffe0a0 : 0xff9a44,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    const a = Math.random() * Math.PI * 2;
    const rad = Math.random() * 0.32;
    s.position.set(FIRE.x + Math.cos(a) * rad, 0.5 + Math.random() * 0.32, FIRE.z + Math.sin(a) * rad);
    const size = 0.42 + Math.random() * 0.36;
    s.scale.set(size, size * 1.6, 1);
    s.userData.y0 = s.position.y;
    s.userData.phase = Math.random() * 6.28;
    s.userData.size = size;
    group.add(s);
    flames.push(s);
  }
  const fireLight = new THREE.PointLight(0xff8a3c, 4.2, 12, 2);
  fireLight.position.set(FIRE.x, 1.1, FIRE.z);
  group.add(fireLight);

  /* -------------------------------------------------------- Stehtische */
  const standingTable = (x, z) => {
    CYL(0.42, 0.42, 0.05, M.marble, x, 1.06, z, 22);
    CYL(0.06, 0.06, 1.03, M.brass, x, 0.53, z, 10);
    CYL(0.3, 0.34, 0.04, M.brassDark, x, 0.02, z, 18);
    // Kerze im Glas
    CYL(0.07, 0.07, 0.1, M.glass, x + 0.12, 1.14, z - 0.08, 12);
    CYL(0.032, 0.032, 0.13, M.bulb, x + 0.12, 1.16, z - 0.08, 8);
    const fl = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: flameTex,
        color: 0xffd9a0,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    fl.position.set(x + 0.12, 1.27, z - 0.08);
    fl.scale.set(0.13, 0.22, 1);
    fl.userData.y0 = fl.position.y;
    fl.userData.phase = Math.random() * 6.28;
    fl.userData.size = 0.13;
    group.add(fl);
    flames.push(fl);
    // zwei Gläser
    for (const [dx, dz] of [
      [-0.14, 0.1],
      [-0.02, -0.2],
    ]) {
      CYL(0.035, 0.028, 0.09, M.glass, x + dx, 1.13, z + dz, 10);
      CYL(0.008, 0.008, 0.05, M.glass, x + dx, 1.06, z + dz, 6);
    }
  };
  for (const [x, z] of [
    [57.8, 49.2],
    [57.8, 52.4],
    [60.6, 50.6],
    [64.4, 52.2],
  ]) {
    standingTable(x, z);
  }

  /* ---------------------------------------------------------- Liegen */
  const lounger = (x, z) => {
    BOX(0.78, 0.12, 1.9, M.leather, x, 0.42, z);
    BOX(0.78, 0.5, 0.14, M.leather, x, 0.66, z - 0.88).rotation.x = -0.42;
    for (const [dx, dz] of [
      [-0.3, -0.8],
      [0.3, -0.8],
      [-0.3, 0.8],
      [0.3, 0.8],
    ]) {
      BOX(0.07, 0.36, 0.07, M.brassDark, x + dx, 0.18, z + dz);
    }
    BOX(0.62, 0.06, 0.34, M.velvet, x, 0.52, z + 0.68);
    colliders.push({ x0: x - 0.45, x1: x + 0.45, z0: z - 1.0, z1: z + 1.0, level: 0 });
  };
  lounger(66.6, 56.2);
  lounger(66.6, 58.1);

  /* -------------------------------------------------------- Pflanzen */
  const planter = (x, z) => {
    CYL(0.46, 0.4, 0.62, M.stone, x, 0.31, z, 20);
    CYL(0.4, 0.4, 0.05, M.ash, x, 0.6, z, 20);
    CYL(0.06, 0.07, 0.7, M.plant, x, 0.95, z, 8);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.24 + Math.random() * 0.12, 8, 6), M.plant);
      leaf.position.set(x + Math.cos(a) * 0.26, 1.25 + Math.random() * 0.62, z + Math.sin(a) * 0.26);
      leaf.scale.set(1, 0.5, 1);
      group.add(leaf);
    }
    colliders.push({ x0: x - 0.5, x1: x + 0.5, z0: z - 0.5, z1: z + 0.5, level: 0 });
  };
  planter(53.6, 45.9);
  planter(68.1, 45.9);
  planter(68.1, 51.0);
  planter(55.0, 58.2);

  /* ------------------------------------------------------------ Stühle */
  // Zwei Sessel an der Ostseite mit Blick auf die Stadt
  for (const [sx, sz] of [
    [58.6, 57.9],
    [62.6, 58.2],
  ]) {
    BOX(0.8, 0.4, 0.8, M.velvet, sx, 0.2, sz);
    BOX(0.8, 0.55, 0.16, M.velvet, sx, 0.62, sz + 0.3);
    BOX(0.14, 0.3, 0.8, M.velvet, sx - 0.36, 0.5, sz);
    BOX(0.14, 0.3, 0.8, M.velvet, sx + 0.36, 0.5, sz);
    colliders.push({ x0: sx - 0.45, x1: sx + 0.45, z0: sz - 0.45, z1: sz + 0.45, level: 0 });
  }

  /* ------------------------------------------------------------ Lichter */
  const pergolaLight = new THREE.PointLight(0xffcf9c, 2.2, 10, 2);
  pergolaLight.position.set(55.4, 2.9, 50.0);
  group.add(pergolaLight);

  const loungeLight = new THREE.PointLight(0xffbf8a, 1.6, 9, 2);
  loungeLight.position.set(60.0, 2.6, 57.4);
  group.add(loungeLight);

  const viewLight = new THREE.PointLight(0xbcd4ff, 0.7, 12, 2);
  viewLight.position.set(63.0, 2.2, 59.2);
  group.add(viewLight);

  /* --------------------------------------------------------------- Spots */
  spots.push({ id: 'roof-bar', label: 'Skybar · Theke', pos: [BAR.x + 1.0, 50.0], radius: 1.45, kind: 'bar' });
  spots.push({ id: 'roof-fire', label: 'Feuerschale', pos: [FIRE.x, FIRE.z + 1.55], radius: 1.25, kind: 'fire' });
  spots.push({ id: 'roof-view', label: 'Panorama über die Stadt', pos: [60.0, 58.4], radius: 1.5, kind: 'view' });
  spots.push({ id: 'roof-exit', label: 'Zum Aufzug', pos: [DOOR.x, STAIR.z1 + 0.35], radius: 1.35, kind: 'exit' });

  const merged = mergeStatic(group);

  /* -------------------------------------------------------------- Update */
  let time = 0;
  function update(dt, t) {
    time += dt;
    // Feuer: Flammen skalieren und wandern
    for (const f of flames) {
      const k = 0.82 + Math.sin(time * 8.5 + f.userData.phase) * 0.12 + Math.sin(time * 19 + f.userData.phase * 2) * 0.06;
      f.scale.set(f.userData.size * (0.9 + k * 0.2), f.userData.size * 1.6 * k, 1);
      f.position.y = f.userData.y0 + Math.sin(time * 5.5 + f.userData.phase) * 0.02;
      f.material.opacity = 0.6 + k * 0.25;
    }
    fireLight.intensity = 3.6 + Math.sin(time * 9.3) * 0.5 + Math.sin(time * 23.1) * 0.22;
    // Scheinwerfer schwenken
    for (const b of beams) {
      b.rotation.z = b.userData.base + Math.sin(time * 0.23 + b.userData.phase) * 0.13;
      b.rotation.x = Math.cos(time * 0.17 + b.userData.phase) * 0.1;
    }
    // Skyline: wenige Fenster flackern
    flicker.material.opacity = 0.6 + Math.sin(time * 2.7) * 0.18 + Math.sin(time * 8.3) * 0.07;
    // Lichterkette atmet
    bulbMat.emissiveIntensity = 1.85 + Math.sin(time * 1.35) * 0.22;
    // Glows
    for (const g of glows) g.material.opacity = 0.26 + Math.sin(time * 2.1 + g.position.x * 0.1) * 0.06;
    void t;
  }

  return {
    group,
    colliders,
    spots,
    bar: [BAR.x + 1.0, 50.0],
    view: [60.0, 58.4],
    fire: [FIRE.x, FIRE.z],
    door: [DOOR.x, STAIR.z1 + 0.5],
    room: { ...ROOM },
    merged,
    update,
  };
}
