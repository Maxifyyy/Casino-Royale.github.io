import * as THREE from 'three';
import { canvas, tex, grain, wood, marble, velvet, fabric, plaster, carpet } from '../tex.js';
import { brassMat, darkBrassMat, bulb, glowSprite, textPlate } from '../props.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/* Fasst alle statischen Teile je Material zu einem Mesh zusammen: aus
   ~460 Einzelteilen werden ~15 Draw Calls. Animierte Teile (Kerzen) und
   Sprites bleiben einzeln. */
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
   RESTAURANT · LE CERCLE

   Liegt bewusst weit ausserhalb der Casino-Halle (x 52…70, z −8…8),
   damit keine bestehende Wand geöffnet werden muss. Der Raum ist
   vollständig geschlossen: vier Wände mit einer Türöffnung auf z = +8,
   davor ein kurzer Windfang als „Ausgang zum Casino“.

   Alle Koordinaten sind Weltkoordinaten, Boden bei y = 0.
------------------------------------------------------------------- */

const ROOM = { x0: 52, x1: 70, z0: -8, z1: 8, h: 4.2 };
const DOOR = { x: 59.3, w: 1.8 };
const VEST = { z1: 9.2 };

/* ---------------------------------------------------- Nachtsicht-Fenster */
function skylineTexture() {
  const W = 1024;
  const H = 512;
  const cv = canvas(W, H);
  const c = cv.getContext('2d');

  const sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#04070f');
  sky.addColorStop(0.5, '#0b1526');
  sky.addColorStop(0.78, '#1d2231');
  sky.addColorStop(1, '#3a2a1c');
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);

  // Sterne
  for (let i = 0; i < 220; i++) {
    const x = Math.random() * W;
    const y = Math.random() * H * 0.62;
    c.fillStyle = `rgba(255, 240, 214, ${0.12 + Math.random() * 0.5})`;
    c.fillRect(x, y, 1 + Math.random(), 1 + Math.random());
  }

  // drei Tiefenstaffelungen Skyline
  const layers = [
    { base: H * 0.72, hMin: 90, hMax: 210, col: '#0a1220', lit: 'rgba(240, 198, 120,', win: 26 },
    { base: H * 0.8, hMin: 60, hMax: 150, col: '#0d1729', lit: 'rgba(255, 214, 140,', win: 20 },
    { base: H * 0.9, hMin: 30, hMax: 90, col: '#101b2e', lit: 'rgba(255, 226, 170,', win: 16 },
  ];
  for (const L of layers) {
    let x = -20;
    while (x < W) {
      const w = 26 + Math.random() * 54;
      const h = L.hMin + Math.random() * (L.hMax - L.hMin);
      c.fillStyle = L.col;
      c.fillRect(x, L.base - h, w, h + 40);
      // Dachlinie
      c.fillStyle = 'rgba(255,255,255,0.05)';
      c.fillRect(x, L.base - h, w, 2);
      // Fenster
      const cols = Math.max(1, Math.floor(w / 11));
      const rows = Math.max(1, Math.floor(h / 14));
      for (let cx = 0; cx < cols; cx++) {
        for (let ry = 0; ry < rows; ry++) {
          if (Math.random() > 0.42) continue;
          const px = x + 5 + cx * (w / cols);
          const py = L.base - h + 6 + ry * (h / rows);
          c.fillStyle = `${L.lit}${0.28 + Math.random() * 0.6})`;
          c.fillRect(px, py, L.win / 3, 5);
        }
      }
      x += w + 6 + Math.random() * 10;
    }
  }

  // warmer Horizontschein
  const glow = c.createLinearGradient(0, H * 0.6, 0, H);
  glow.addColorStop(0, 'rgba(255, 170, 90, 0)');
  glow.addColorStop(1, 'rgba(255, 150, 70, 0.28)');
  c.fillStyle = glow;
  c.fillRect(0, H * 0.6, W, H * 0.4);

  return tex(cv, { aniso: 8 });
}

/* ---------------------------------------------------------- Kreidetafel */
function chalkTexture() {
  const W = 768;
  const H = 1024;
  const cv = canvas(W, H);
  const c = cv.getContext('2d');

  c.fillStyle = '#101816';
  c.fillRect(0, 0, W, H);
  const r = () => Math.random();
  for (let i = 0; i < 2600; i++) {
    c.fillStyle = `rgba(255,255,255,${r() * 0.03})`;
    c.fillRect(r() * W, r() * H, 1 + r() * 2, 1);
  }

  c.textAlign = 'center';
  c.fillStyle = '#efe7cf';
  c.font = '600 74px "Cormorant Garamond", Georgia, serif';
  c.fillText('LE CERCLE', W / 2, 118);
  c.font = '400 34px Georgia, serif';
  c.fillStyle = '#cbbe9c';
  c.fillText('CARTE DU SOIR', W / 2, 168);

  c.strokeStyle = 'rgba(239,231,207,0.5)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(90, 200);
  c.lineTo(W - 90, 200);
  c.stroke();

  const items = [
    ['ENTRÉES', null],
    ['TARTAR VON RIND', '18'],
    ['GÄNSELEBER · BRIOCHE', '24'],
    ['HÜHNERCONSOMMÉ', '14'],
    ['PLATS', null],
    ['HOHLRÜCKEN IM SALZ', '42'],
    ['HUMMER · BEURRE BLANC', '58'],
    ['LAMM · AUBERGINE', '46'],
    ['STEINBUTT · ZITRONE', '39'],
    ['DESSERTS', null],
    ['CRÈME BRÛLÉE', '12'],
    ['SCHOKOLADE · KIRSCH', '14'],
  ];
  let y = 262;
  for (const [label, price] of items) {
    if (!price) {
      c.textAlign = 'left';
      c.fillStyle = '#d8b164';
      c.font = '600 27px Georgia, serif';
      c.fillText(label, 90, y + 18);
      c.strokeStyle = 'rgba(216,177,100,0.35)';
      c.beginPath();
      c.moveTo(90, y + 34);
      c.lineTo(W - 90, y + 34);
      c.stroke();
      y += 76;
      continue;
    }
    c.textAlign = 'left';
    c.fillStyle = '#efe7cf';
    c.font = '400 31px Georgia, serif';
    c.fillText(label, 90, y);
    c.textAlign = 'right';
    c.fillStyle = '#e8cd90';
    c.fillText(`${price} €`, W - 90, y);
    y += 52;
  }

  c.textAlign = 'center';
  c.fillStyle = 'rgba(203,190,156,0.7)';
  c.font = 'italic 400 26px Georgia, serif';
  c.fillText('Service inklusive · Küche bis 23:30', W / 2, H - 54);

  grain(c, W, H, 5);
  return tex(cv, { aniso: 8 });
}

/* ------------------------------------------------------------------ Bau */
export function buildRestaurant(scene) {
  const group = new THREE.Group();
  group.name = 'restaurant';
  scene.add(group);

  const colliders = [];
  const spots = [];
  const tables = [];
  const flames = [];
  const steam = [];
  const glows = [];

  /* ------------------------------------------------------- Grundmaterial */
  const floorTex = wood([5, 4], true);
  const wallTex = wood([3, 1], true);
  const ceilTex = plaster([3, 3], '#d9cfba');
  const runnerTex = carpet([4, 6]);
  const clothTex = fabric([2, 2], '#f2ecdd');
  const marbleTex = marble([1, 1]);
  const velvetTex = velvet([2, 2], '#4a0c16');

  const M = {
    floor: new THREE.MeshPhysicalMaterial({
      map: floorTex.map,
      normalMap: floorTex.normal,
      roughnessMap: floorTex.rough,
      roughness: 0.4,
      metalness: 0.02,
      envMapIntensity: 0.55,
    }),
    runner: new THREE.MeshStandardMaterial({
      map: runnerTex.map,
      normalMap: runnerTex.normal,
      color: 0x6d1521,
      roughness: 0.94,
      metalness: 0,
    }),
    panel: new THREE.MeshPhysicalMaterial({
      map: wallTex.map,
      normalMap: wallTex.normal,
      roughnessMap: wallTex.rough,
      color: 0x6b4a2a,
      roughness: 0.48,
      metalness: 0.03,
      envMapIntensity: 0.5,
    }),
    wall: new THREE.MeshStandardMaterial({ color: 0x2d4436, roughness: 0.9, metalness: 0 }),
    ceiling: new THREE.MeshStandardMaterial({
      map: ceilTex.map,
      normalMap: ceilTex.normal,
      color: 0xe6dcc9,
      roughness: 0.92,
      metalness: 0,
    }),
    cloth: new THREE.MeshStandardMaterial({
      map: clothTex.map,
      normalMap: clothTex.normal,
      roughness: 0.86,
      metalness: 0,
    }),
    stone: new THREE.MeshPhysicalMaterial({
      map: marbleTex.map,
      normalMap: marbleTex.normal,
      roughnessMap: marbleTex.rough,
      roughness: 0.24,
      metalness: 0.06,
      envMapIntensity: 0.9,
    }),
    velvet: new THREE.MeshPhysicalMaterial({
      map: velvetTex.map,
      normalMap: velvetTex.normal,
      color: 0x5d1019,
      roughness: 0.86,
      sheen: 0.5,
      sheenColor: new THREE.Color(0x8a2d33),
      sheenRoughness: 0.8,
      metalness: 0,
    }),
    brass: brassMat,
    brassDark: darkBrassMat,
    wood: new THREE.MeshPhysicalMaterial({
      map: floorTex.map,
      normalMap: floorTex.normal,
      color: 0x5e3a1e,
      roughness: 0.42,
      metalness: 0.04,
      envMapIntensity: 0.6,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0xdff0ef,
      transparent: true,
      opacity: 0.22,
      roughness: 0.06,
      metalness: 0.1,
      envMapIntensity: 1.2,
    }),
    flame: new THREE.MeshBasicMaterial({ color: 0xffc98a }),
    paper: new THREE.MeshStandardMaterial({ color: 0xf3ead4, roughness: 0.82 }),
    wax: new THREE.MeshStandardMaterial({ color: 0xf1e3c8, roughness: 0.8 }),
    stem: new THREE.MeshStandardMaterial({ color: 0x3b2a1a, roughness: 0.9 }),
    plant: new THREE.MeshStandardMaterial({ color: 0x23532f, roughness: 0.86 }),
  };

  const BOX = (w, h, d, mat, x, y, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    group.add(m);
    return m;
  };
  const CYL = (rt, rb, h, mat, x, y, z, seg = 18) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
    m.position.set(x, y, z);
    group.add(m);
    return m;
  };
  const PLANE = (w, h, mat, x, y, z, ry = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    group.add(m);
    return m;
  };

  /* --------------------------------------------------------------- Boden */
  const W = ROOM.x1 - ROOM.x0;
  const D = ROOM.z1 - ROOM.z0;
  const cx = (ROOM.x0 + ROOM.x1) / 2;
  const cz = (ROOM.z0 + ROOM.z1) / 2;

  BOX(W, 0.2, D, M.floor, cx, -0.1, cz);
  // Läufer vom Eingang zum Service
  BOX(1.6, 0.012, 9.4, M.runner, DOOR.x, 0.007, 2.2);
  BOX(6.6, 0.012, 1.5, M.runner, 65.2, 0.007, 0.4);

  // Windfang
  BOX(2.4, 0.2, 1.4, M.stone, DOOR.x, -0.1, 8.6);
  BOX(0.22, 3.2, 1.6, M.panel, 58.28, 1.6, 8.6);
  BOX(0.22, 3.2, 1.6, M.panel, 60.32, 1.6, 8.6);
  BOX(2.4, 0.26, 0.24, M.panel, DOOR.x, 3.15, 9.4);
  BOX(2.42, 3.1, 0.22, M.panel, DOOR.x, 1.55, 9.4);
  colliders.push(
    { x0: 58.0, x1: 58.42, z0: 7.9, z1: 9.45, level: 0 },
    { x0: 60.18, x1: 60.6, z0: 7.9, z1: 9.45, level: 0 },
    { x0: 58.0, x1: 60.6, z0: 9.28, z1: 9.6, level: 0 }
  );

  /* --------------------------------------------------------------- Wände */
  const wallH = ROOM.h;
  BOX(0.22, wallH, D + 0.44, M.wall, ROOM.x0 - 0.11, wallH / 2, cz); // links
  BOX(0.22, wallH, D + 0.44, M.wall, ROOM.x1 + 0.11, wallH / 2, cz); // rechts
  BOX(W + 0.44, wallH, 0.22, M.wall, cx, wallH / 2, ROOM.z0 - 0.11); // hinten
  // Vorderwand mit Türlücke
  const leftW = DOOR.x - DOOR.w / 2 - ROOM.x0;
  const rightW = ROOM.x1 - (DOOR.x + DOOR.w / 2);
  BOX(leftW, wallH, 0.22, M.wall, ROOM.x0 + leftW / 2, wallH / 2, ROOM.z1 + 0.11);
  BOX(rightW, wallH, 0.22, M.wall, ROOM.x1 - rightW / 2, wallH / 2, ROOM.z1 + 0.11);
  BOX(DOOR.w, wallH - 2.9, 0.22, M.wall, DOOR.x, 2.9 + (wallH - 2.9) / 2, ROOM.z1 + 0.11);

  colliders.push(
    { x0: ROOM.x0 - 0.4, x1: ROOM.x0, z0: ROOM.z0 - 0.4, z1: ROOM.z1 + 0.4, level: 0 },
    { x0: ROOM.x1, x1: ROOM.x1 + 0.4, z0: ROOM.z0 - 0.4, z1: ROOM.z1 + 0.4, level: 0 },
    { x0: ROOM.x0 - 0.4, x1: ROOM.x1 + 0.4, z0: ROOM.z0 - 0.4, z1: ROOM.z0, level: 0 },
    { x0: ROOM.x0 - 0.4, x1: DOOR.x - DOOR.w / 2, z0: ROOM.z1, z1: ROOM.z1 + 0.4, level: 0 },
    { x0: DOOR.x + DOOR.w / 2, x1: ROOM.x1 + 0.4, z0: ROOM.z1, z1: ROOM.z1 + 0.4, level: 0 }
  );

  // Wandvertäfelung bis 1,1 m
  BOX(0.1, 1.1, D - 0.2, M.panel, ROOM.x0 + 0.05, 0.55, cz);
  BOX(0.1, 1.1, D - 0.2, M.panel, ROOM.x1 - 0.05, 0.55, cz);
  BOX(W - 0.2, 1.1, 0.1, M.panel, cx, 0.55, ROOM.z0 + 0.05);
  BOX(leftW - 0.1, 1.1, 0.1, M.panel, ROOM.x0 + (leftW - 0.1) / 2, 0.55, ROOM.z1 - 0.05);
  BOX(rightW - 0.1, 1.1, 0.1, M.panel, ROOM.x1 - (rightW - 0.1) / 2, 0.55, ROOM.z1 - 0.05);
  // Messingleiste
  for (const y of [1.12, 1.18]) {
    BOX(0.06, 0.03, D - 0.2, M.brass, ROOM.x0 + 0.08, y, cz);
    BOX(0.06, 0.03, D - 0.2, M.brass, ROOM.x1 - 0.08, y, cz);
    BOX(W - 0.2, 0.03, 0.06, M.brass, cx, y, ROOM.z0 + 0.08);
  }

  /* -------------------------------------------------------------- Decke */
  BOX(W + 0.2, 0.16, D + 0.2, M.ceiling, cx, wallH + 0.08, cz);
  for (let i = -4; i <= 4; i++) {
    BOX(W - 0.4, 0.03, 0.05, M.brassDark, cx, wallH - 0.02, cz + i * 1.7);
  }
  for (let i = -5; i <= 5; i++) {
    BOX(0.05, 0.03, D - 0.4, M.brassDark, cx + i * 1.6, wallH - 0.02, cz);
  }

  /* ---------------------------------------------------- Fenster & Vorhänge */
  const skyTex = skylineTexture();
  const skyMat = new THREE.MeshBasicMaterial({ map: skyTex });
  const frameMat = M.brassDark;

  // Rückwand links: grosses Bogenfenster
  const winZ = ROOM.z0 + 0.12;
  PLANE(6.4, 2.7, skyMat, 55.9, 2.5, winZ + 0.01, 0);
  BOX(6.7, 0.1, 0.1, frameMat, 55.9, 3.9, winZ + 0.05);
  BOX(6.7, 0.1, 0.1, frameMat, 55.9, 1.13, winZ + 0.05);
  for (const x of [52.6, 55.9, 59.2]) BOX(0.1, 2.8, 0.1, frameMat, x, 2.5, winZ + 0.05);
  for (const x of [52.5, 59.3]) {
    const curtain = BOX(1.0, 3.5, 0.16, M.velvet, x, 2.2, winZ + 0.22);
    curtain.rotation.z = 0.03;
  }
  BOX(7.4, 0.16, 0.2, M.velvet, 55.9, 4.02, winZ + 0.2);

  // Rechte Wand: hohes Fenster hinter dem Counter
  const winX = ROOM.x1 - 0.12;
  PLANE(5.2, 2.6, skyMat, winX - 0.01, 2.6, -4.6, -Math.PI / 2);
  BOX(0.1, 0.1, 5.5, frameMat, winX - 0.05, 3.92, -4.6);
  BOX(0.1, 0.1, 5.5, frameMat, winX - 0.05, 1.28, -4.6);
  for (const z of [-7.2, -4.6, -2.0]) BOX(0.1, 2.7, 0.1, frameMat, winX - 0.05, 2.6, z);

  /* ---------------------------------------------------------- Küchendurchreiche */
  const passX = 67;
  const passZ = ROOM.z0 + 0.12;
  BOX(2.6, 1.4, 0.12, new THREE.MeshStandardMaterial({ color: 0x0a0b0d, roughness: 0.9 }), passX, 2.1, passZ);
  BOX(2.6, 0.1, 0.5, M.stone, passX, 1.42, passZ + 0.3);
  BOX(2.8, 0.12, 0.16, frameMat, passX, 2.86, passZ + 0.06);
  BOX(0.12, 1.6, 0.16, frameMat, passX - 1.34, 2.1, passZ + 0.06);
  BOX(0.12, 1.6, 0.16, frameMat, passX + 1.34, 2.1, passZ + 0.06);
  const passLight = new THREE.PointLight(0xffb271, 2.4, 4.4, 2);
  passLight.position.set(passX, 2.5, passZ + 0.5);
  group.add(passLight);
  const passGlow = glowSprite(0xffb271, 2.0, 0.3);
  passGlow.position.set(passX, 2.15, passZ + 0.42);
  group.add(passGlow);
  const passSign = textPlate('PASS', { w: 0.7, h: 0.2, color: '#f0d6a2', bg: '#141a18' });
  passSign.position.set(passX, 2.98, passZ + 0.14);
  group.add(passSign);

  // Dampf über der Durchreiche
  const steamMat = new THREE.SpriteMaterial({
    map: glowSprite(0xfff3e0, 1, 0.5).material.map,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  for (let i = 0; i < 7; i++) {
    const s = new THREE.Sprite(steamMat.clone());
    s.scale.set(0.5, 0.5, 1);
    s.position.set(passX - 0.9 + Math.random() * 1.8, 1.6 + Math.random() * 0.5, passZ + 0.55);
    s.userData = { y0: s.position.y, speed: 0.14 + Math.random() * 0.12, phase: Math.random() };
    group.add(s);
    steam.push(s);
  }

  /* --------------------------------------------------------------- Counter */
  const barX = ROOM.x1 - 1.15;
  BOX(0.9, 1.06, 4.4, M.wood, barX, 0.53, 0);
  BOX(1.05, 0.08, 4.55, M.stone, barX, 1.1, 0);
  BOX(0.06, 0.1, 4.4, M.brass, barX - 0.46, 0.98, 0);
  // Fussleiste
  BOX(0.88, 0.1, 4.4, M.brassDark, barX, 0.06, 0);
  // Kühlvitrine mit drei Torten
  BOX(0.66, 0.5, 1.9, M.glass, barX - 0.1, 1.42, -0.9);
  BOX(0.7, 0.05, 1.96, M.brass, barX - 0.1, 1.68, -0.9);
  const cakeCols = [0xf4d9c0, 0x6b3a22, 0xe8d18f];
  for (let i = 0; i < 3; i++) {
    CYL(0.14, 0.14, 0.11, new THREE.MeshStandardMaterial({ color: cakeCols[i], roughness: 0.7 }), barX - 0.1, 1.24, -1.5 + i * 0.6, 18);
  }
  // Kaffeemaschine
  BOX(0.34, 0.5, 0.42, new THREE.MeshStandardMaterial({ color: 0x1d1f22, roughness: 0.35, metalness: 0.7 }), barX + 0.12, 1.39, 0.9);
  CYL(0.06, 0.06, 0.1, new THREE.MeshPhysicalMaterial({ color: 0x2a2d31, roughness: 0.2, metalness: 0.8 }), barX + 0.12, 1.16, 0.9, 12);
  // Gläserregal
  BOX(0.5, 0.05, 2.6, M.wood, ROOM.x1 - 0.35, 2.05, 0.4);
  for (let i = 0; i < 9; i++) {
    CYL(0.032, 0.026, 0.13, M.glass, ROOM.x1 - 0.35, 2.15, -0.75 + i * 0.28, 10);
  }
  const barLight = new THREE.PointLight(0xffcf9a, 2.2, 4.6, 2);
  barLight.position.set(barX - 0.5, 2.4, 0.2);
  group.add(barLight);
  // zwei Hocker
  for (const z of [-0.7, 0.7]) {
    CYL(0.22, 0.24, 0.06, M.velvet, barX - 1.05, 0.74, z, 18);
    CYL(0.03, 0.03, 0.7, M.brass, barX - 1.05, 0.37, z, 10);
    CYL(0.2, 0.2, 0.03, M.brass, barX - 1.05, 0.02, z, 16);
  }
  colliders.push({ x0: barX - 0.5, x1: ROOM.x1, z0: -2.3, z1: 2.3, level: 0 });

  /* --------------------------------------------------------------- Tische */
  const tableSpots = [
    [55.2, -5.5, 2],
    [58.2, -5.5, 2],
    [61.2, -5.5, 2],
    [64.2, -5.5, 2],
    [55.2, 0, 4],
    [58.2, 0, 4],
    [61.2, 0, 4],
    [64.2, 0, 4],
  ];

  const chair = (x, z, rotY) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.4), M.velvet);
    seat.position.y = 0.46;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.5, 0.06), M.velvet);
    back.position.set(0, 0.72, -0.18);
    back.rotation.x = -0.08;
    g.add(back);
    for (const [sx, sz] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.015, 0.44, 8), M.wood);
      leg.position.set(sx * 0.17, 0.22, sz * 0.16);
      g.add(leg);
    }
    group.add(g);
    return g;
  };

  let tableIndex = 0;
  for (const [tx, tz, seats] of tableSpots) {
    tableIndex += 1;
    const id = `resto-${tableIndex}`;
    const size = seats === 2 ? 0.82 : 1.06;

    CYL(0.09, 0.12, 0.68, M.wood, tx, 0.34, tz, 16);
    CYL(0.32, 0.32, 0.04, M.brassDark, tx, 0.02, tz, 20);
    BOX(size, 0.07, size, M.cloth, tx, 0.72, tz);
    // Tischdecke fällt an den Seiten herunter
    BOX(size + 0.02, 0.26, size + 0.02, M.cloth, tx, 0.58, tz);

    // Geschirr
    for (const s of [-1, 1]) {
      CYL(0.13, 0.13, 0.012, M.paper, tx + s * size * 0.24, 0.766, tz, 22);
      CYL(0.035, 0.026, 0.12, M.glass, tx + s * size * 0.3, 0.83, tz - size * 0.26, 12);
      BOX(0.012, 0.006, 0.15, M.brass, tx + s * size * 0.36, 0.77, tz + 0.04);
      BOX(0.012, 0.006, 0.15, M.brass, tx + s * size * 0.4, 0.77, tz + 0.04);
    }
    if (seats === 4) {
      for (const s of [-1, 1]) {
        CYL(0.13, 0.13, 0.012, M.paper, tx, 0.766, tz + s * size * 0.24, 22);
      }
    }

    // Kerzenständer mit Flamme
    CYL(0.012, 0.02, 0.1, M.brass, tx, 0.8, tz, 10);
    CYL(0.018, 0.018, 0.16, M.wax, tx, 0.92, tz, 10);
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), M.flame);
    flame.position.set(tx, 1.02, tz);
    group.add(flame);
    flame.userData.animated = true;
    flames.push({ mesh: flame, y: 1.02, phase: Math.random() * 6.28 });
    const fg = glowSprite(0xffb876, 0.42, 0.4);
    fg.position.set(tx, 1.02, tz);
    group.add(fg);
    glows.push(fg);

    // zwei Menükarten
    const card1 = BOX(0.12, 0.005, 0.18, M.paper, tx + 0.1, 0.768, tz + 0.22);
    card1.rotation.y = 0.3;
    const card2 = BOX(0.12, 0.005, 0.18, M.paper, tx - 0.12, 0.768, tz - 0.2);
    card2.rotation.y = -0.5;

    chair(tx - 0.72, tz, 0);
    chair(tx + 0.72, tz, Math.PI);
    if (seats === 4) {
      chair(tx, tz - 0.78, Math.PI / 2);
      chair(tx, tz + 0.78, -Math.PI / 2);
    }

    tables.push({ id, seats, pos: [tx, tz] });
    spots.push({
      id,
      label: seats === 2 ? 'Tisch für zwei' : 'Tisch für vier',
      pos: [tx, tz + 0.95],
      radius: 1.15,
      kind: 'table',
    });
  }

  /* ------------------------------------------------------------ Pflanzen */
  const plant = (x, z) => {
    CYL(0.26, 0.22, 0.42, M.stone, x, 0.21, z, 18);
    CYL(0.04, 0.04, 0.5, M.stem, x, 0.6, z, 8);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.28 + Math.random() * 0.1, 8, 6), M.plant);
      leaf.position.set(x + Math.cos(a) * 0.28, 1.05 + Math.random() * 0.55, z + Math.sin(a) * 0.28);
      leaf.scale.set(1, 0.55, 1);
      group.add(leaf);
    }
    colliders.push({ x0: x - 0.3, x1: x + 0.3, z0: z - 0.3, z1: z + 0.3, level: 0 });
  };
  plant(53.1, 7.0);
  plant(52.9, -6.8);

  /* -------------------------------------------------------- Garderobe */
  CYL(0.04, 0.06, 1.7, M.brass, 61.1, 0.85, 7.2, 10);
  CYL(0.3, 0.3, 0.03, M.brass, 61.1, 1.72, 7.2, 16);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    CYL(0.012, 0.012, 0.16, M.brass, 61.1 + Math.cos(a) * 0.22, 1.62, 7.2 + Math.sin(a) * 0.22, 6);
  }

  /* -------------------------------------------------------------- Schild */
  const namePlate = textPlate('RESTAURANT · LE CERCLE', { w: 2.6, h: 0.4, size: 74 });
  namePlate.position.set(DOOR.x, 3.28, ROOM.z1 - 0.02);
  namePlate.rotation.y = Math.PI;
  group.add(namePlate);

  // Kreidetafel an der linken Wand
  const menuTex = chalkTexture();
  const menuMat = new THREE.MeshStandardMaterial({ map: menuTex, roughness: 0.9, metalness: 0 });
  BOX(1.32, 1.76, 0.06, M.wood, ROOM.x0 + 0.14, 2.0, 2.0);
  PLANE(1.16, 1.6, menuMat, ROOM.x0 + 0.19, 2.0, 2.0, Math.PI / 2);
  const menuLight = new THREE.PointLight(0xffe0b0, 0.9, 2.6, 2);
  menuLight.position.set(ROOM.x0 + 0.8, 2.9, 2.0);
  group.add(menuLight);

  /* --------------------------------------------------------- Kronleuchter */
  for (const chx of [56, 61, 66]) {
    const chz = 0;
    CYL(0.012, 0.012, 1.0, M.brass, chx, ROOM.h - 0.55, chz, 8);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.02, 8, 30), M.brass);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(chx, 3.1, chz);
    group.add(ring);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bx = chx + Math.cos(a) * 0.34;
      const bz = chz + Math.sin(a) * 0.34;
      CYL(0.012, 0.012, 0.16, M.brass, bx, 3.18, bz, 6);
      const b = bulb(0.032, 0xffe6c0);
      b.position.set(bx, 3.28, bz);
      group.add(b);
    }
    const glow = glowSprite(0xffcf9a, 1.9, 0.3);
    glow.position.set(chx, 3.2, chz);
    group.add(glow);
    glows.push(glow);
    const light = new THREE.PointLight(0xffc78a, 3.0, 8.5, 2);
    light.position.set(chx, 3.15, chz);
    group.add(light);
  }

  /* --------------------------------------------------------- Wandleuchten */
  for (const [lx, lz, ry] of [
    [ROOM.x0 + 0.16, -3.4, Math.PI / 2],
    [ROOM.x0 + 0.16, 5.2, Math.PI / 2],
    [ROOM.x1 - 0.16, 5.2, -Math.PI / 2],
  ]) {
    CYL(0.05, 0.05, 0.16, M.brass, lx, 2.5, lz, 10);
    const b = bulb(0.035, 0xffdcae);
    b.position.set(lx + Math.cos(ry) * 0.1, 2.62, lz);
    group.add(b);
    const g = glowSprite(0xffc98a, 0.8, 0.3);
    g.position.set(lx + Math.cos(ry) * 0.12, 2.62, lz);
    group.add(g);
  }

  /* ------------------------------------------------------------ Ausgang */
  BOX(DOOR.w, 2.9, 0.1, M.glass, DOOR.x, 1.45, ROOM.z1 - 0.02);
  BOX(0.08, 2.9, 0.14, M.brassDark, DOOR.x - DOOR.w / 2 + 0.04, 1.45, ROOM.z1 - 0.02);
  BOX(0.08, 2.9, 0.14, M.brassDark, DOOR.x + DOOR.w / 2 - 0.04, 1.45, ROOM.z1 - 0.02);
  CYL(0.02, 0.02, 0.24, M.brass, DOOR.x - 0.12, 1.05, ROOM.z1 - 0.1, 8);

  spots.push({ id: 'resto-bar', label: 'Service · Theke', pos: [barX - 1.55, 0.2], radius: 1.45, kind: 'bar' });
  spots.push({ id: 'resto-pass', label: 'Küche · Pass', pos: [passX, passZ + 1.2], radius: 1.4, kind: 'pass' });
  spots.push({ id: 'resto-exit', label: 'Zurück ins Casino', pos: [DOOR.x, VEST.z1 - 0.35], radius: 1.3, kind: 'exit' });

  const merged = mergeStatic(group);

  /* -------------------------------------------------------------- Update */
  let time = 0;
  function update(dt, t) {
    time += dt;
    // Kerzenflackern
    for (const f of flames) {
      const k = 0.85 + Math.sin(time * 9 + f.phase) * 0.1 + Math.sin(time * 21 + f.phase * 2) * 0.05;
      f.mesh.scale.set(0.9 + k * 0.2, k, 0.9 + k * 0.2);
      f.mesh.position.y = f.y + Math.sin(time * 6 + f.phase) * 0.006;
    }
    for (const g of glows) {
      g.material.opacity = 0.26 + Math.sin(time * 5 + g.position.x) * 0.05;
    }
    // Dampf
    for (const s of steam) {
      s.position.y += dt * s.userData.speed;
      s.position.x += Math.sin(time * 1.6 + s.userData.phase * 6) * dt * 0.05;
      const up = s.position.y - s.userData.y0;
      s.material.opacity = Math.max(0, 0.32 * (1 - up / 0.9));
      const size = 0.35 + up * 0.7;
      s.scale.set(size, size, 1);
      if (up > 0.9) {
        s.position.y = s.userData.y0;
        s.position.x = passX - 0.9 + Math.random() * 1.8;
      }
    }
    void t;
  }

  return {
    group,
    colliders,
    spots,
    tables,
    bar: [barX - 1.4, 0.0],
    door: [DOOR.x, VEST.z1 - 0.15],
    room: { ...ROOM, doorX: DOOR.x },
    merged,
    update,
  };
}
