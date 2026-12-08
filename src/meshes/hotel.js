import * as THREE from 'three';
import { canvas, tex, wood, marble, carpet, wallpaper, plaster, velvet, fabric } from '../tex.js';
import { brassMat, textPlate, bulb } from '../props.js';

/* ------------------------------------------------------------------
   Das Hotel als eigener Flügel, weit ausserhalb der Casino-Halle im
   selben Szenengraph (x 52…70, z 18…36). Der Spieler erreicht es über
   einen Übergang; hier steht nur die Geometrie.

     Lobby       x 52…70, z 18…23   Rezeption, Schlüsselfach, Sitzgruppe
     Flur        x 58…62, z 23…32   Läufer, Wandlampen, drei Türen
     101 Standard x 52…58, z 26…31
     102 Deluxe   x 62…68, z 26…31
     103 Suite    x 52…70, z 32…36

   Alle Koordinaten sind Weltkoordinaten, Fussboden y = 0.
------------------------------------------------------------------- */

const LOBBY = { x0: 52, x1: 70, z0: 18, z1: 23, h: 3.1 };
const CORR = { x0: 58, x1: 62, z0: 23, z1: 32, h: 3.1 };
const R101 = { x0: 52, x1: 58, z0: 26, z1: 31, h: 3.0 };
const R102 = { x0: 62, x1: 68, z0: 26, z1: 31, h: 3.0 };
const SUITE = { x0: 52, x1: 70, z0: 32, z1: 36, h: 3.0 };
const T = 0.18; // Wandstärke
const DOOR = 1.1; // Türbreite
const DOOR_H = 2.3; // lichte Höhe der Durchgänge

/* ------------------------------------------------------- Nachtsicht */
function nightView() {
  const W = 512;
  const H = 256;
  const cv = canvas(W, H);
  const c = cv.getContext('2d');

  const sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#050a16');
  sky.addColorStop(0.5, '#0b1730');
  sky.addColorStop(0.92, '#22304a');
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);

  for (let i = 0; i < 180; i++) {
    c.fillStyle = `rgba(255,246,224,${0.12 + Math.random() * 0.55})`;
    c.fillRect(Math.random() * W, Math.random() * H * 0.55, 1, 1);
  }

  // Mond mit Hof
  const mx = 402;
  const my = 54;
  const halo = c.createRadialGradient(mx, my, 3, mx, my, 48);
  halo.addColorStop(0, 'rgba(255,240,214,0.85)');
  halo.addColorStop(1, 'rgba(255,240,214,0)');
  c.fillStyle = halo;
  c.beginPath();
  c.arc(mx, my, 48, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#f7edd4';
  c.beginPath();
  c.arc(mx, my, 12, 0, Math.PI * 2);
  c.fill();

  // Skyline in drei Tiefen
  const layers = [
    { base: H * 0.72, lo: 26, hi: 74, col: '#0e1a2c', win: 'rgba(255,206,138,0.35)', w: [18, 44] },
    { base: H * 0.82, lo: 40, hi: 118, col: '#0a1220', win: 'rgba(255,214,150,0.55)', w: [26, 62] },
    { base: H * 0.94, lo: 60, hi: 168, col: '#060c16', win: 'rgba(255,226,170,0.8)', w: [34, 78] },
  ];

  layers.forEach((L, li) => {
    let x = -30;
    while (x < W + 30) {
      const bw = L.w[0] + Math.random() * (L.w[1] - L.w[0]);
      const bh = L.lo + Math.random() * (L.hi - L.lo);
      const top = L.base - bh;
      c.fillStyle = L.col;
      c.fillRect(x, top, bw, bh + 8);

      // Turmspitze
      if (Math.random() > 0.72) {
        c.beginPath();
        c.moveTo(x + bw * 0.5, top - 14);
        c.lineTo(x + bw * 0.5 - 4, top);
        c.lineTo(x + bw * 0.5 + 4, top);
        c.closePath();
        c.fill();
      }

      // erleuchtete Fenster
      const cols = Math.max(2, Math.floor(bw / 9));
      const rows = Math.max(2, Math.floor(bh / 11));
      for (let cx = 0; cx < cols; cx++) {
        for (let cy = 0; cy < rows; cy++) {
          if (Math.random() > 0.42) continue;
          c.fillStyle = L.win;
          c.fillRect(x + 4 + cx * 9, top + 5 + cy * 11, 3.5, 5);
        }
      }

      // horizontale Krone auf dem höchsten Band
      if (li === 2 && Math.random() > 0.5) {
        c.fillStyle = 'rgba(255,190,120,0.16)';
        c.fillRect(x, top, bw, 2);
      }

      x += bw + 6 + Math.random() * 14;
    }
  });

  // warmer Horizontdunst
  const dust = c.createLinearGradient(0, H * 0.6, 0, H);
  dust.addColorStop(0, 'rgba(255,150,80,0)');
  dust.addColorStop(1, 'rgba(255,150,80,0.18)');
  c.fillStyle = dust;
  c.fillRect(0, H * 0.6, W, H * 0.4);

  return tex(cv, { aniso: 4 });
}

/* ------------------------------------------------------- Fernseher */
function tvPicture() {
  const W = 256;
  const H = 144;
  const cv = canvas(W, H);
  const c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#0a2a4a');
  g.addColorStop(0.55, '#12406b');
  g.addColorStop(1, '#08101c');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(150,210,255,0.22)';
  for (let i = 0; i < 26; i++) c.fillRect(Math.random() * W, Math.random() * H, 20 + Math.random() * 60, 2 + Math.random() * 6);
  c.fillStyle = 'rgba(255,220,150,0.35)';
  c.beginPath();
  c.arc(W * 0.7, H * 0.45, 26, 0, Math.PI * 2);
  c.fill();
  return tex(cv, { aniso: 4 });
}

export function buildHotel(scene) {
  const group = new THREE.Group();
  group.name = 'hotel';
  scene.add(group);

  const colliders = [];
  const spots = [];
  const lights = [];
  const lampMats = [];

  /* ------------------------------------------------------- Materialien */
  const woodTex = wood([2, 1], true);
  const darkWood = new THREE.MeshStandardMaterial({
    map: woodTex.map,
    normalMap: woodTex.normal,
    roughnessMap: woodTex.rough,
    roughness: 0.32,
    metalness: 0.05,
    envMapIntensity: 0.5,
  });
  const marbleTex = marble([2, 2]);
  const marbleMat = new THREE.MeshStandardMaterial({
    map: marbleTex.map,
    normalMap: marbleTex.normal,
    roughnessMap: marbleTex.rough,
    roughness: 0.22,
    metalness: 0.06,
    envMapIntensity: 0.7,
  });
  const wallTex = wallpaper([3, 2]);
  const wallMat = new THREE.MeshStandardMaterial({
    map: wallTex.map,
    normalMap: wallTex.normal,
    roughnessMap: wallTex.rough,
    color: 0x9d8f7c,
    roughness: 0.86,
    metalness: 0.02,
  });
  const carpetTex = carpet([3, 3]);
  const carpetMat = new THREE.MeshStandardMaterial({
    map: carpetTex.map,
    normalMap: carpetTex.normal,
    roughnessMap: carpetTex.rough,
    color: 0x6f5a52,
    roughness: 0.98,
    metalness: 0,
  });
  const runnerMat = new THREE.MeshStandardMaterial({
    map: carpetTex.map,
    normalMap: carpetTex.normal,
    roughnessMap: carpetTex.rough,
    color: 0x5b2630,
    roughness: 0.98,
    metalness: 0,
  });
  const ceilingMat = new THREE.MeshStandardMaterial({
    map: plaster([2, 2]).map,
    color: 0xbdb4a5,
    roughness: 0.95,
    metalness: 0,
  });
  const velvetTex = velvet([2, 2], '#4d1220');
  const velvetMat = new THREE.MeshStandardMaterial({
    map: velvetTex.map,
    normalMap: velvetTex.normal,
    roughnessMap: velvetTex.rough,
    color: 0x5a1420,
    roughness: 0.9,
    metalness: 0.02,
  });
  const fabricTex = fabric([2, 2], '#1c2333');
  const fabricMat = new THREE.MeshStandardMaterial({
    map: fabricTex.map,
    normalMap: fabricTex.normal,
    roughnessMap: fabricTex.rough,
    roughness: 0.92,
    metalness: 0.02,
  });
  const linenMat = new THREE.MeshStandardMaterial({ color: 0xe8e2d6, roughness: 0.86, metalness: 0 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xa8c8dd,
    transparent: true,
    opacity: 0.2,
    roughness: 0.06,
    metalness: 0,
    side: THREE.DoubleSide,
  });
  const nightTex = nightView();
  const windowMat = new THREE.MeshStandardMaterial({
    map: nightTex,
    emissive: 0xffffff,
    emissiveMap: nightTex,
    emissiveIntensity: 0.7,
    roughness: 0.9,
    metalness: 0,
  });
  const tvTex = tvPicture();
  const tvMat = new THREE.MeshStandardMaterial({
    map: tvTex,
    emissive: 0xffffff,
    emissiveMap: tvTex,
    emissiveIntensity: 1,
    roughness: 0.35,
    metalness: 0.1,
  });

  /* ------------------------------------------------------------ Helfer */
  const box = (w, h, d, mat, x, y, z, opts = {}) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.receiveShadow = opts.receive !== false;
    if (opts.cast) m.castShadow = true;
    group.add(m);
    return m;
  };
  const cyl = (rTop, rBot, h, mat, x, y, z, seg = 18) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, seg), mat);
    m.position.set(x, y, z);
    group.add(m);
    return m;
  };
  const plane = (w, h, mat, x, y, z, ry = 0, rx = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, 0);
    group.add(m);
    return m;
  };

  // Wand in z (verläuft in x), optional mit Türlücke
  const wallZ = (x0, x1, z, h, gap) => {
    const segs = gap ? [[x0, gap[0]], [gap[1], x1]] : [[x0, x1]];
    for (const [a, b] of segs) {
      if (b - a < 0.02) continue;
      box(b - a, h, T, wallMat, (a + b) / 2, h / 2, z, { cast: true });
      colliders.push({ x0: a, x1: b, z0: z - T / 2, z1: z + T / 2, level: 0 });
    }
    if (gap) {
      // Sturz über der Türlücke
      box(gap[1] - gap[0], Math.max(0.02, h - DOOR_H), T, wallMat, (gap[0] + gap[1]) / 2, (h + DOOR_H) / 2, z, { cast: true });
    }
  };
  // Wand in x (verläuft in z)
  const wallX = (z0, z1, x, h, gap) => {
    const segs = gap ? [[z0, gap[0]], [gap[1], z1]] : [[z0, z1]];
    for (const [a, b] of segs) {
      if (b - a < 0.02) continue;
      box(T, h, b - a, wallMat, x, h / 2, (a + b) / 2, { cast: true });
      colliders.push({ x0: x - T / 2, x1: x + T / 2, z0: a, z1: b, level: 0 });
    }
    if (gap) {
      box(T, Math.max(0.02, h - DOOR_H), gap[1] - gap[0], wallMat, x, (h + DOOR_H) / 2, (gap[0] + gap[1]) / 2, { cast: true });
    }
  };
  const floorSlab = (x0, x1, z0, z1, mat) => {
    const m = box(x1 - x0, 0.05, z1 - z0, mat, (x0 + x1) / 2, -0.025, (z0 + z1) / 2);
    m.receiveShadow = true;
    return m;
  };
  const ceiling = (x0, x1, z0, z1, y) => {
    box(x1 - x0, 0.06, z1 - z0, ceilingMat, (x0 + x1) / 2, y + 0.03, (z0 + z1) / 2);
    // Unterzugsleiste
    box(x1 - x0, 0.05, 0.1, brassMat, (x0 + x1) / 2, y - 0.02, z1 - 0.06, { receive: false });
  };
  const light = (x, y, z, intensity, color = 0xffd9a8, dist = 7) => {
    const l = new THREE.PointLight(color, intensity, dist, 2);
    l.position.set(x, y, z);
    l.userData.base = intensity;
    l.userData.ph = Math.random() * Math.PI * 2;
    group.add(l);
    lights.push(l);
    return l;
  };

  /* ================================================== LOBBY (z 18…23) */
  floorSlab(LOBBY.x0, LOBBY.x1, LOBBY.z0, LOBBY.z1, marbleMat);
  ceiling(LOBBY.x0, LOBBY.x1, LOBBY.z0, LOBBY.z1, LOBBY.h);

  // Aussenwände mit Ausgang (Tür bei x 58.6…61.4)
  wallZ(LOBBY.x0, LOBBY.x1, LOBBY.z0, LOBBY.h, [58.6, 61.4]);
  wallZ(LOBBY.x0, LOBBY.x1, LOBBY.z1, LOBBY.h, [CORR.x0 + 0.2, CORR.x1 - 0.2]);
  wallX(LOBBY.z0, LOBBY.z1, LOBBY.x0, LOBBY.h);
  wallX(LOBBY.z0, LOBBY.z1, LOBBY.x1, LOBBY.h);

  // Windfang am Ausgang: zwei Glasschirme
  for (const sx of [58.35, 61.65]) {
    box(0.07, 2.3, 1.1, glassMat, sx, 1.15, LOBBY.z0 + 0.75, { receive: false });
    box(0.09, 2.35, 0.09, brassMat, sx, 1.17, LOBBY.z0 + 1.3, { receive: false });
    colliders.push({ x0: sx - 0.05, x1: sx + 0.05, z0: LOBBY.z0 + 0.2, z1: LOBBY.z0 + 1.3, level: 0 });
  }
  // Türrahmen Ausgang
  box(3.2, 0.16, 0.2, brassMat, 60, 2.38, LOBBY.z0 + 0.02, { receive: false });
  const exitSign = textPlate('ZUM CASINO', { w: 1.9, h: 0.26, size: 96 });
  exitSign.position.set(60, 2.66, LOBBY.z0 + 0.12);
  group.add(exitSign);

  /* ------------------------------------------------------- Rezeption */
  const RDESK = { x0: 56.8, x1: 60.4, z: 21.2 };
  box(3.6, 1.02, 0.26, darkWood, 58.6, 0.51, RDESK.z, { cast: true });
  box(3.8, 0.08, 0.42, marbleMat, 58.6, 1.06, RDESK.z, { cast: true });
  box(3.8, 0.05, 0.34, brassMat, 58.6, 0.14, RDESK.z + 0.02, { receive: false });
  // Lisenen
  for (const dx of [-1.7, -0.85, 0, 0.85, 1.7]) {
    box(0.06, 0.92, 0.28, brassMat, 58.6 + dx, 0.5, RDESK.z + 0.02, { receive: false });
  }
  colliders.push({ x0: 56.6, x1: 60.6, z0: RDESK.z - 0.22, z1: RDESK.z + 0.24, level: 0 });

  // Schlüsselfach an der Rückwand
  const rackZ = LOBBY.z1 - 0.14;
  box(3.4, 1.5, 0.16, darkWood, 54.4, 1.95, rackZ, { cast: true });
  for (let r = 0; r < 2; r++) {
    for (let cIdx = 0; cIdx < 4; cIdx++) {
      const kx = 53.1 + cIdx * 0.86;
      const ky = 2.4 - r * 0.72;
      box(0.7, 0.6, 0.04, new THREE.MeshStandardMaterial({ color: 0x120e0b, roughness: 0.9 }), kx, ky, rackZ - 0.1);
      box(0.74, 0.03, 0.12, brassMat, kx, ky + 0.32, rackZ - 0.14, { receive: false });
      const num = textPlate(String(101 + r * 4 + cIdx), { w: 0.16, h: 0.08, size: 150, bg: '#0b0f14' });
      num.position.set(kx, ky + 0.36, rackZ - 0.21);
      group.add(num);
    }
  }
  const reSign = textPlate('RÉCEPTION', { w: 2.2, h: 0.34, size: 104 });
  reSign.position.set(54.4, 2.96, rackZ - 0.12);
  group.add(reSign);

  // Stehlampe hinter dem Tresen
  cyl(0.03, 0.05, 1.5, brassMat, 60.9, 0.75, 22.35, 10);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.28, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0xf0dcb4, emissive: 0xffcf94, emissiveIntensity: 1.1, roughness: 0.7, side: THREE.DoubleSide }));
  shade.position.set(60.9, 1.62, 22.35);
  group.add(shade);
  lampMats.push(shade.material);

  // Sitzgruppe links
  const armchair = (x, z, ry) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.36, 0.82), fabricMat);
    seat.position.y = 0.44;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.62, 0.18), fabricMat);
    back.position.set(0, 0.7, -0.32);
    g.add(back);
    for (const dx of [-0.36, 0.36]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 0.78), fabricMat);
      arm.position.set(dx, 0.62, 0);
      g.add(arm);
    }
    group.add(g);
    colliders.push({ x0: x - 0.5, x1: x + 0.5, z0: z - 0.5, z1: z + 0.5, level: 0 });
    return g;
  };
  armchair(53.6, 19.9, 0.4);
  armchair(55.6, 19.9, -0.4);
  cyl(0.34, 0.3, 0.42, marbleMat, 54.6, 0.21, 20.9, 22);
  cyl(0.035, 0.05, 0.3, brassMat, 54.6, 0.6, 20.9, 10);
  const tableLamp = bulb(0.075, 0xffdcae);
  tableLamp.position.set(54.6, 0.82, 20.9);
  group.add(tableLamp);
  lampMats.push(tableLamp.material);

  // Teppich, Pflanze, Bild
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3), runnerMat);
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(54.8, 0.012, 20.2);
  group.add(rug);

  const pot = cyl(0.3, 0.24, 0.46, darkWood, 68.6, 0.23, 18.7, 18);
  pot.castShadow = true;
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 6), new THREE.MeshStandardMaterial({ color: 0x2f5238, roughness: 0.9 }));
    leaf.position.set(68.6 + Math.cos(i) * 0.2, 0.7 + (i % 3) * 0.22, 18.7 + Math.sin(i) * 0.2);
    leaf.scale.set(1, 1.5, 1);
    group.add(leaf);
  }

  const art = plane(1.5, 1.0, windowMat, 69.88, 1.85, 20.6, -Math.PI / 2);
  art.material = new THREE.MeshStandardMaterial({ map: nightTex, color: 0x8a7a68, roughness: 0.85 });
  box(1.62, 1.12, 0.06, brassMat, 69.92, 1.85, 20.6, { receive: false });

  /* ---------------------------------------------------------- Licht */
  light(60, 2.86, 20.4, 26, 0xffd8a4, 9);
  light(54.4, 2.2, 22.2, 12, 0xffc98a, 6);

  /* =============================================== FLUR (z 23…32) */
  floorSlab(CORR.x0, CORR.x1, CORR.z0, CORR.z1, carpetMat);
  ceiling(CORR.x0, CORR.x1, CORR.z0, CORR.z1, CORR.h);

  // Läufer
  const runner = new THREE.Mesh(new THREE.PlaneGeometry(1.9, CORR.z1 - CORR.z0 - 0.6), runnerMat);
  runner.rotation.x = -Math.PI / 2;
  runner.position.set(60, 0.014, (CORR.z0 + CORR.z1) / 2);
  group.add(runner);
  box(2.06, 0.01, CORR.z1 - CORR.z0 - 0.6, brassMat, 60, 0.006, (CORR.z0 + CORR.z1) / 2, { receive: false });

  const doorGap = [28.1, 29.2];
  wallX(CORR.z0, CORR.z1, CORR.x0, CORR.h, doorGap);
  wallX(CORR.z0, CORR.z1, CORR.x1, CORR.h, doorGap);

  // Wandlampen + Zierleiste
  for (const z of [24.6, 27.1, 30.0]) {
    for (const x of [CORR.x0 + 0.1, CORR.x1 - 0.1]) {
      const sconce = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0xf2ddb6, emissive: 0xffcf94, emissiveIntensity: 1.3, roughness: 0.7, side: THREE.DoubleSide }));
      sconce.position.set(x, 2.15, z);
      sconce.rotation.x = Math.PI;
      group.add(sconce);
      lampMats.push(sconce.material);
    }
  }
  light(60, 2.9, 25.4, 9, 0xffd8a8, 6);
  light(60, 2.9, 30.4, 9, 0xffd8a8, 6);

  // Zimmertüren 101 (links) und 102 (rechts)
  // Türblatt am Scharnier (Gruppe sitzt am Angelpunkt, Blatt läuft in +x).
  // Offen stehend, damit der Durchgang wirklich frei ist.
  const doorLeaf = (hingeX, hingeZ, ry, label) => {
    const g = new THREE.Group();
    g.position.set(hingeX, 0, hingeZ);
    g.rotation.y = ry;
    const half = DOOR / 2;
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(DOOR, 2.18, 0.07), darkWood);
    leaf.position.set(half, 1.09, 0);
    g.add(leaf);
    for (const yy of [0.72, 1.52]) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(DOOR - 0.26, 0.56, 0.02), darkWood);
      panel.position.set(half, yy, 0.045);
      g.add(panel);
      const rim = new THREE.Mesh(new THREE.BoxGeometry(DOOR - 0.2, 0.62, 0.012), brassMat);
      rim.position.set(half, yy, 0.038);
      g.add(rim);
    }
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), brassMat);
    knob.position.set(DOOR - 0.14, 1.04, 0.07);
    g.add(knob);
    const plate = textPlate(label, { w: 0.3, h: 0.14, size: 170, bg: '#0b0f14' });
    plate.position.set(half, 2.05, 0.05);
    g.add(plate);
    group.add(g);
    return g;
  };
  // Rahmen um die Öffnungen
  for (const x of [CORR.x0, CORR.x1]) {
    box(0.1, 2.32, 0.1, brassMat, x, 1.16, doorGap[0] - 0.05, { receive: false });
    box(0.1, 2.32, 0.1, brassMat, x, 1.16, doorGap[1] + 0.05, { receive: false });
    box(0.1, 0.12, 1.4, brassMat, x, 2.3, (doorGap[0] + doorGap[1]) / 2, { receive: false });
  }
  // 101 steht in den Raum hinein offen (Blatt zeigt nach -x), 102 nach +x
  doorLeaf(CORR.x0 - 0.02, doorGap[0] + 0.02, Math.PI, '101');
  doorLeaf(CORR.x1 + 0.02, doorGap[0] + 0.02, 0, '102');

  /* ============================================ ZIMMER 101 Standard */
  floorSlab(R101.x0, R101.x1, R101.z0, R101.z1, carpetMat);
  ceiling(R101.x0, R101.x1, R101.z0, R101.z1, R101.h);
  wallZ(R101.x0, R101.x1, R101.z0, R101.h);
  wallZ(R101.x0, R101.x1, R101.z1, R101.h);
  wallX(R101.z0, R101.z1, R101.x0, R101.h);

  // Fenster nach draussen
  plane(2.2, 1.4, windowMat, R101.x0 + 0.13, 1.5, 29.4, Math.PI / 2);
  box(2.4, 0.12, 0.16, brassMat, R101.x0 + 0.16, 2.24, 29.4, { receive: false });
  box(2.4, 0.16, 0.28, marbleMat, R101.x0 + 0.2, 0.78, 29.4, { receive: false });
  box(0.16, 1.4, 0.08, brassMat, R101.x0 + 0.16, 1.5, 29.4, { receive: false });

  // Bett 101
  const bed = (cx, cz, w, d, mat = linenMat, headZ = 1) => {
    box(w + 0.16, 0.34, d + 0.14, darkWood, cx, 0.17, cz, { cast: true });
    box(w, 0.24, d, linenMat, cx, 0.46, cz, { cast: true });
    box(w - 0.1, 0.12, d * 0.42, mat, cx, 0.62, cz + d * 0.26, { receive: false });
    // Kissen
    box(w * 0.42, 0.14, 0.42, linenMat, cx - w * 0.22, 0.64, cz - d * 0.32, { receive: false });
    box(w * 0.42, 0.14, 0.42, linenMat, cx + w * 0.22, 0.64, cz - d * 0.32, { receive: false });
    // Kopfteil
    box(w + 0.2, 1.0, 0.12, mat, cx, 0.62, cz + (d / 2 + 0.06) * headZ, { cast: true });
    colliders.push({ x0: cx - w / 2 - 0.1, x1: cx + w / 2 + 0.1, z0: cz - d / 2 - 0.1, z1: cz + d / 2 + 0.12, level: 0 });
  };
  bed(55.2, 29.4, 1.8, 2.1, velvetMat);

  // Nachttische mit Lampen
  for (const nx of [53.9, 56.5]) {
    box(0.52, 0.5, 0.42, darkWood, nx, 0.25, 30.3, { cast: true });
    box(0.56, 0.04, 0.46, marbleMat, nx, 0.52, 30.3, { receive: false });
    cyl(0.02, 0.03, 0.3, brassMat, nx, 0.68, 30.3, 8);
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.18, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xf3e2c2, emissive: 0xffcf94, emissiveIntensity: 1.6, roughness: 0.7, side: THREE.DoubleSide }));
    lamp.position.set(nx, 0.9, 30.3);
    group.add(lamp);
    lampMats.push(lamp.material);
  }
  light(55.2, 1.35, 30.0, 7, 0xffcf99, 5);

  // Kleiderschrank, Schreibtisch, TV
  box(1.2, 2.1, 0.6, darkWood, 57.1, 1.05, 30.5, { cast: true });
  box(1.26, 0.06, 0.64, brassMat, 57.1, 2.12, 30.5, { receive: false });
  for (const dz of [-0.2, 0.2]) {
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 8), brassMat);
    handle.position.set(57.1 + dz, 1.2, 30.82);
    group.add(handle);
  }
  colliders.push({ x0: 56.45, x1: 57.75, z0: 30.14, z1: 30.86, level: 0 });

  box(1.3, 0.06, 0.6, darkWood, 56.9, 0.76, 26.6, { cast: true });
  for (const [dx, dz] of [[-0.55, -0.24], [0.55, -0.24], [-0.55, 0.24], [0.55, 0.24]]) {
    box(0.06, 0.74, 0.06, brassMat, 56.9 + dx, 0.37, 26.6 + dz, { receive: false });
  }
  const tv101 = plane(0.96, 0.56, tvMat, 56.9, 1.5, R101.z0 + 0.14, 0);
  box(1.02, 0.62, 0.05, new THREE.MeshStandardMaterial({ color: 0x0a0c10, roughness: 0.5, metalness: 0.4 }), 56.9, 1.5, R101.z0 + 0.1, { receive: false });

  // Badecke: Vorhang + Dusche
  plane(1.8, 2.2, new THREE.MeshStandardMaterial({ color: 0x6f5a52, roughness: 0.95, side: THREE.DoubleSide, transparent: true, opacity: 0.95 }), 53.1, 1.1, 27.1, 0);
  cyl(0.12, 0.12, 0.05, brassMat, 52.6, 2.15, 26.6, 12);
  box(0.06, 0.06, 1.6, brassMat, 52.35, 2.3, 27.0, { receive: false });
  colliders.push({ x0: 52.1, x1: 54.1, z0: 26.9, z1: 27.35, level: 0 });

  /* ============================================== ZIMMER 102 Deluxe */
  floorSlab(R102.x0, R102.x1, R102.z0, R102.z1, carpetMat);
  ceiling(R102.x0, R102.x1, R102.z0, R102.z1, R102.h);
  wallZ(R102.x0, R102.x1, R102.z0, R102.h);
  wallZ(R102.x0, R102.x1, R102.z1, R102.h);
  wallX(R102.z0, R102.z1, R102.x1, R102.h);

  plane(2.4, 1.5, windowMat, R102.x1 - 0.13, 1.55, 29.4, -Math.PI / 2);
  box(2.6, 0.12, 0.16, brassMat, R102.x1 - 0.16, 2.34, 29.4, { receive: false });
  box(2.6, 0.1, 0.3, marbleMat, R102.x1 - 0.2, 0.78, 29.4, { receive: false });

  bed(64.6, 29.4, 2.0, 2.2, velvetMat);
  for (const nx of [63.4, 65.8]) {
    box(0.54, 0.5, 0.44, darkWood, nx, 0.25, 30.4, { cast: true });
    box(0.58, 0.04, 0.48, marbleMat, nx, 0.52, 30.4, { receive: false });
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.18, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0xf3e2c2, emissive: 0xffcf94, emissiveIntensity: 1.7, roughness: 0.7, side: THREE.DoubleSide }));
    lamp.position.set(nx, 0.86, 30.4);
    group.add(lamp);
    lampMats.push(lamp.material);
  }
  light(64.6, 1.35, 30.0, 8, 0xffcf99, 5);

  // Sitzgruppe
  armchair(66.9, 27.0, -2.2);
  cyl(0.28, 0.24, 0.4, marbleMat, 66.2, 0.2, 27.9, 20);
  const minibar = box(1.0, 0.92, 0.5, darkWood, 62.7, 0.46, 26.7, { cast: true });
  box(1.06, 0.05, 0.54, marbleMat, 62.7, 0.94, 26.7, { receive: false });
  for (let i = 0; i < 3; i++) {
    cyl(0.035, 0.045, 0.22, new THREE.MeshPhysicalMaterial({ color: 0x1d3a2a, roughness: 0.15, clearcoat: 0.8 }), 62.45 + i * 0.24, 1.07, 26.7, 10);
  }
  colliders.push({ x0: 62.15, x1: 63.25, z0: 26.4, z1: 27.0, level: 0 });
  minibar.receiveShadow = true;

  // Regendusche angedeutet
  box(0.06, 2.2, 1.2, glassMat, 62.35, 1.1, 30.6, { receive: false });
  box(0.06, 2.2, 0.06, brassMat, 62.35, 1.1, 31.2, { receive: false });
  cyl(0.16, 0.16, 0.04, brassMat, 62.75, 2.25, 30.6, 16);
  colliders.push({ x0: 62.1, x1: 62.5, z0: 30.0, z1: 31.2, level: 0 });

  /* =============================================== SUITE 103 (z 32…36) */
  floorSlab(SUITE.x0, SUITE.x1, SUITE.z0, SUITE.z1, carpetMat);
  ceiling(SUITE.x0, SUITE.x1, SUITE.z0, SUITE.z1, SUITE.h);
  wallZ(SUITE.x0, SUITE.x1, SUITE.z1, SUITE.h);
  wallX(SUITE.z0, SUITE.z1, SUITE.x0, SUITE.h);
  wallX(SUITE.z0, SUITE.z1, SUITE.x1, SUITE.h);
  // Frontwand der Suite ausserhalb des Flurs
  wallZ(SUITE.x0, CORR.x0, SUITE.z0, SUITE.h);
  wallZ(CORR.x1, SUITE.x1, SUITE.z0, SUITE.h);
  wallZ(CORR.x0, CORR.x1, SUITE.z0, SUITE.h, [59.4, 60.6]);

  // Panoramafenster
  plane(15.6, 1.6, windowMat, 61, 1.6, SUITE.z1 - 0.14, Math.PI);
  box(15.8, 0.14, 0.18, brassMat, 61, 2.44, SUITE.z1 - 0.16, { receive: false });
  box(15.8, 0.18, 0.34, marbleMat, 61, 0.8, SUITE.z1 - 0.18, { receive: false });
  for (const sx of [55, 58, 61, 64, 67]) {
    box(0.08, 1.6, 0.1, brassMat, sx, 1.6, SUITE.z1 - 0.16, { receive: false });
  }

  // Bettnische links (Kopfteil an der Aussenwand)
  box(2.1, 0.34, 1.7, darkWood, 54.0, 0.17, 34.4, { cast: true });
  box(2.0, 0.24, 1.6, linenMat, 54.0, 0.46, 34.4, { cast: true });
  box(0.8, 0.14, 1.5, velvetMat, 54.0, 0.6, 34.4, { receive: false });
  box(0.14, 1.1, 1.9, velvetMat, 52.95, 0.66, 34.4, { cast: true });
  colliders.push({ x0: 52.9, x1: 55.1, z0: 33.5, z1: 35.3, level: 0 });

  // Sofa
  box(2.0, 0.42, 0.9, velvetMat, 58.0, 0.21, 35.2, { cast: true });
  box(2.0, 0.6, 0.2, velvetMat, 58.0, 0.5, 35.6, { cast: true });
  for (const dx of [-0.9, 0.9]) box(0.18, 0.34, 0.9, velvetMat, 58.0 + dx, 0.6, 35.2, { receive: false });
  colliders.push({ x0: 56.9, x1: 59.1, z0: 34.7, z1: 35.8, level: 0 });

  // Esstisch für zwei
  cyl(0.55, 0.55, 0.05, marbleMat, 63.2, 0.75, 34.5, 28);
  cyl(0.08, 0.1, 0.72, brassMat, 63.2, 0.38, 34.5, 12);
  cyl(0.34, 0.34, 0.04, brassMat, 63.2, 0.02, 34.5, 20);
  for (const [cx, cz] of [[62.4, 34.0], [64.0, 35.0]]) {
    box(0.42, 0.06, 0.42, velvetMat, cx, 0.46, cz, { receive: false });
    box(0.42, 0.5, 0.1, velvetMat, cx + (cx < 63.2 ? -0.16 : 0.16), 0.72, cz + (cz < 34.5 ? -0.16 : 0.16), { receive: false });
    for (const [lx, lz] of [[-0.16, -0.16], [0.16, -0.16], [-0.16, 0.16], [0.16, 0.16]]) {
      box(0.05, 0.46, 0.05, brassMat, cx + lx, 0.23, cz + lz, { receive: false });
    }
  }
  colliders.push({ x0: 62.55, x1: 63.85, z0: 33.85, z1: 35.15, level: 0 });

  // Whirlpool
  cyl(0.92, 0.86, 0.56, marbleMat, 67.4, 0.28, 34.3, 28);
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x2e7f8d,
    emissive: 0x1d5f6b,
    emissiveIntensity: 0.25,
    roughness: 0.1,
    metalness: 0.25,
    transparent: true,
    opacity: 0.9,
  });
  const water = new THREE.Mesh(new THREE.CircleGeometry(0.84, 32), waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.set(67.4, 0.5, 34.3);
  group.add(water);
  for (let i = 0; i < 3; i++) {
    const jet = new THREE.Mesh(new THREE.RingGeometry(0.12 + i * 0.2, 0.14 + i * 0.2, 24), new THREE.MeshBasicMaterial({ color: 0xa9e6f2, transparent: true, opacity: 0.16, side: THREE.DoubleSide }));
    jet.rotation.x = -Math.PI / 2;
    jet.position.set(67.4, 0.512, 34.3);
    group.add(jet);
  }
  colliders.push({ x0: 66.4, x1: 68.4, z0: 33.3, z1: 35.3, level: 0 });

  // Kronleuchter
  cyl(0.02, 0.02, 0.6, brassMat, 61.2, 2.72, 34.4, 6);
  const crown = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.03, 8, 28), brassMat);
  crown.rotation.x = Math.PI / 2;
  crown.position.set(61.2, 2.4, 34.4);
  group.add(crown);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const candle = bulb(0.045, 0xffe2b4);
    candle.position.set(61.2 + Math.cos(a) * 0.42, 2.46, 34.4 + Math.sin(a) * 0.42);
    group.add(candle);
  }
  light(61.2, 2.3, 34.4, 16, 0xffd7a4, 7);
  light(67.4, 1.0, 34.3, 8, 0x8fd8e4, 4.5);

  // Tür zur Suite
  box(0.1, 2.34, 0.1, brassMat, 59.4, 1.17, SUITE.z0, { receive: false });
  box(0.1, 2.34, 0.1, brassMat, 60.6, 1.17, SUITE.z0, { receive: false });
  box(1.4, 0.12, 0.1, brassMat, 60, 2.34, SUITE.z0, { receive: false });
  const suitePlate = textPlate('103 · SUITE', { w: 0.8, h: 0.16, size: 150, bg: '#0b0f14' });
  suitePlate.position.set(60, 2.55, SUITE.z0 - 0.06);
  group.add(suitePlate);

  /* ---------------------------------------------------------- Spots */
  spots.push(
    { id: 'reception', label: 'Rezeption', pos: [60, 20.6], radius: 2.2, kind: 'reception' },
    { id: 'room-101', label: 'Zimmer 101 · Standard', pos: [59.1, 28.6], radius: 1.5, kind: 'room' },
    { id: 'room-102', label: 'Zimmer 102 · Deluxe', pos: [60.9, 28.6], radius: 1.5, kind: 'room' },
    { id: 'room-103', label: 'Suite 103', pos: [60, 31.5], radius: 1.7, kind: 'room' },
    { id: 'exit', label: 'Zum Casino', pos: [60, 18.5], radius: 1.8, kind: 'exit' }
  );

  const rooms = [
    { id: '101', name: 'Standard', price: 120, bed: [55.2, 29.4], window: [R101.x0 + 0.2, 29.4] },
    { id: '102', name: 'Deluxe', price: 240, bed: [64.6, 29.4], window: [R102.x1 - 0.2, 29.4] },
    { id: '103', name: 'Suite', price: 480, bed: [54.0, 34.4], window: [61, SUITE.z1 - 0.2] },
  ];

  /* --------------------------------------------------------- Update */
  let warm = 0;
  function update(dt, t = 0) {
    warm += dt;
    // Fernseher flackert dezent
    tvMat.emissiveIntensity = 1.05 + Math.sin(t * 7.3) * 0.16 + Math.sin(t * 13.7) * 0.08;
    // Lampen atmen leicht
    for (let i = 0; i < lampMats.length; i++) {
      const m = lampMats[i];
      m.emissiveIntensity = (m.userData.base ?? (m.userData.base = m.emissiveIntensity)) * (0.93 + Math.sin(t * 1.5 + i * 1.9) * 0.07);
    }
    for (const l of lights) l.intensity = l.userData.base * (0.95 + Math.sin(t * 1.1 + l.userData.ph) * 0.05);
    // Whirlpool
    water.rotation.y += dt * 0.32;
    water.position.y = 0.5 + Math.sin(t * 1.6) * 0.007;
    waterMat.emissiveIntensity = 0.22 + Math.sin(t * 2.3) * 0.07;
  }

  return { group, colliders, spots, rooms, door: [60, 18.6], reception: [60, 20.4], update };
}
