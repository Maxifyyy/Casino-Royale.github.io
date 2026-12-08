import * as THREE from 'three';
import { marble, wood, brass, velvet, tile, carpet, canvas, tex } from '../tex.js';
import { brassMat, darkBrassMat, textPlate, glowSprite } from '../props.js';
import { buildVip } from './vip.js';

/* ------------------------------------------------------------------
   Die obere Ebene: ein Galerieumlauf über der Haupthalle, erreichbar
   über eine Glastreppe, mit VIP-Lounge, Aufzug und Panoramafenster.
   Die Ebene liegt auf y = 4.10; alles was nur dort zählt, meldet der
   Kollider mit level: 1, damit die Spielfigur unten frei laufen kann.
------------------------------------------------------------------- */

const LEVEL = 4.1;
const SLAB = 0.22;
const RAIL_H = 1.05;

/* ---------------------------------------------------------- Skyline */
function skylineTexture() {
  const W = 1024;
  const H = 512;
  const cv = canvas(W, H);
  const c = cv.getContext('2d');

  const sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#050a16');
  sky.addColorStop(0.45, '#0b1730');
  sky.addColorStop(0.72, '#1d2b46');
  sky.addColorStop(1, '#5b4230');
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);

  // Sterne
  for (let i = 0; i < 260; i++) {
    const x = Math.random() * W;
    const y = Math.random() * H * 0.55;
    const a = Math.random() * 0.5 + 0.1;
    c.fillStyle = `rgba(220, 232, 255, ${a})`;
    c.fillRect(x, y, 1.2, 1.2);
  }

  // warmer Horizontschein
  const glow = c.createRadialGradient(W * 0.5, H * 0.86, 10, W * 0.5, H * 0.86, W * 0.6);
  glow.addColorStop(0, 'rgba(255, 176, 96, 0.30)');
  glow.addColorStop(1, 'rgba(255, 150, 70, 0)');
  c.fillStyle = glow;
  c.fillRect(0, 0, W, H);

  // Skyline in drei Tiefenstaffelungen
  const layers = [
    { y: H * 0.78, hMin: 90, hMax: 210, col: '#0a1120', lit: 0.25 },
    { y: H * 0.86, hMin: 70, hMax: 170, col: '#101a2c', lit: 0.4 },
    { y: H * 0.95, hMin: 50, hMax: 130, col: '#161f31', lit: 0.55 },
  ];
  for (const layer of layers) {
    let x = -20;
    while (x < W + 20) {
      const w = 26 + Math.random() * 54;
      const h = layer.hMin + Math.random() * (layer.hMax - layer.hMin);
      c.fillStyle = layer.col;
      c.fillRect(x, layer.y - h, w, h + (H - layer.y));
      // Fenster
      const cols = Math.max(1, Math.floor(w / 9));
      const rows = Math.max(2, Math.floor(h / 12));
      for (let cx = 0; cx < cols; cx++) {
        for (let cy = 0; cy < rows; cy++) {
          if (Math.random() > layer.lit) continue;
          const warm = Math.random();
          c.fillStyle = warm > 0.7 ? 'rgba(255, 214, 150, 0.9)' : 'rgba(180, 210, 255, 0.55)';
          c.fillRect(x + 4 + cx * 9, layer.y - h + 5 + cy * 12, 4, 5);
        }
      }
      // Turmspitze
      if (Math.random() > 0.82) {
        c.fillStyle = layer.col;
        c.beginPath();
        c.moveTo(x + w / 2 - 5, layer.y - h);
        c.lineTo(x + w / 2, layer.y - h - 26);
        c.lineTo(x + w / 2 + 5, layer.y - h);
        c.closePath();
        c.fill();
        c.fillStyle = 'rgba(255, 120, 80, 0.9)';
        c.fillRect(x + w / 2 - 1, layer.y - h - 30, 2, 2);
      }
      x += w + 6 + Math.random() * 10;
    }
  }

  // Horizontdunst über der Stadt
  const haze = c.createLinearGradient(0, H * 0.55, 0, H);
  haze.addColorStop(0, 'rgba(255, 150, 90, 0)');
  haze.addColorStop(1, 'rgba(120, 80, 60, 0.35)');
  c.fillStyle = haze;
  c.fillRect(0, H * 0.55, W, H * 0.45);

  return tex(cv, { aniso: 8 });
}

/* --------------------------------------------------------- Materialien */
function materials() {
  const marbleTex = marble([3, 3]);
  const woodTex = wood([2, 2], true);
  const brassTex = brass([2, 2]);
  const velvetTex = velvet([3, 3], '#3d0d16');
  const carpetTex = carpet([4, 3]);
  const tileTex = tile([4, 4], '#ded6c4');

  return {
    stone: new THREE.MeshPhysicalMaterial({
      map: marbleTex.map,
      normalMap: marbleTex.normal,
      roughnessMap: marbleTex.rough,
      color: 0xcfc8bb,
      roughness: 0.28,
      metalness: 0.04,
      clearcoat: 0.35,
      clearcoatRoughness: 0.32,
      envMapIntensity: 0.55,
    }),
    soffit: new THREE.MeshStandardMaterial({ color: 0x2b241d, roughness: 0.92, metalness: 0.02 }),
    wood: new THREE.MeshPhysicalMaterial({
      map: woodTex.map,
      normalMap: woodTex.normal,
      roughnessMap: woodTex.rough,
      color: 0x9a8a78,
      roughness: 0.42,
      metalness: 0.05,
      clearcoat: 0.3,
      clearcoatRoughness: 0.4,
    }),
    brass: new THREE.MeshStandardMaterial({
      map: brassTex.map,
      normalMap: brassTex.normal,
      roughnessMap: brassTex.rough,
      color: 0xd8b264,
      metalness: 0.95,
      roughness: 0.28,
      envMapIntensity: 1.1,
    }),
    velvet: new THREE.MeshPhysicalMaterial({
      map: velvetTex.map,
      normalMap: velvetTex.normal,
      color: 0x6a1420,
      roughness: 0.85,
      metalness: 0.02,
      sheen: 1,
      sheenColor: new THREE.Color(0xff8f7a),
      sheenRoughness: 0.5,
    }),
    carpet: new THREE.MeshStandardMaterial({
      map: carpetTex.map,
      normalMap: carpetTex.normal,
      color: 0x8b7a68,
      roughness: 0.98,
      metalness: 0,
    }),
    tile: new THREE.MeshPhysicalMaterial({
      map: tileTex.map,
      normalMap: tileTex.normal,
      color: 0xe6ded0,
      roughness: 0.22,
      metalness: 0.04,
      clearcoat: 0.7,
      clearcoatRoughness: 0.2,
      envMapIntensity: 0.6,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0xbcd2d2,
      metalness: 0.1,
      roughness: 0.06,
      transparent: true,
      opacity: 0.16,
      envMapIntensity: 1.6,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    led: new THREE.MeshStandardMaterial({
      color: 0xffd79a,
      emissive: 0xffb45e,
      emissiveIntensity: 1.4,
      roughness: 0.4,
      metalness: 0.2,
      toneMapped: false,
    }),
  };
}

export function buildUpper(scene) {
  const root = new THREE.Group();
  root.name = 'galerie';
  scene.add(root);

  const M = materials();
  const colliders = [];
  const zones = [];
  const ramps = [];

  const box = (w, h, d, mat, x, y, z, opts = {}) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (opts.receive !== false) m.receiveShadow = true;
    if (opts.cast) m.castShadow = true;
    root.add(m);
    return m;
  };

  /* --------------------------------------------------- Galerie-Böden */
  // 2.8 m breiter Umlauf an drei Seiten; die Rückwand bleibt frei
  const SLABS = [
    { x0: -17, x1: -14.2, z0: -11.2, z1: 11.2 }, // links
    { x0: 14.2, x1: 17, z0: -11.2, z1: 11.2 }, // rechts
    { x0: -17, x1: 17, z0: 11.2, z1: 14 }, // über dem Eingang
  ];
  for (const s of SLABS) {
    const w = s.x1 - s.x0;
    const d = s.z1 - s.z0;
    box(w, SLAB, d, M.stone, (s.x0 + s.x1) / 2, LEVEL - SLAB / 2, (s.z0 + s.z1) / 2);
    // warme Untersicht, damit die Halle darunter nicht schwarz wird
    box(w - 0.06, 0.02, d - 0.06, M.soffit, (s.x0 + s.x1) / 2, LEVEL - SLAB - 0.012, (s.z0 + s.z1) / 2, { receive: false });
    // Messingkante an der Innenkante
    zones.push({ ...s, y: LEVEL });
  }

  // Zonen mit sprechenden Namen
  zones.length = 0;
  zones.push(
    { id: 'galerie-links', label: 'Galerie West', x0: -17, x1: -14.2, z0: -11.2, z1: 11.2, y: LEVEL },
    { id: 'galerie-rechts', label: 'Galerie Ost', x0: 14.2, x1: 17, z0: -11.2, z1: 11.2, y: LEVEL },
    { id: 'galerie-front', label: 'Galerie', x0: -17, x1: 17, z0: 11.2, z1: 14, y: LEVEL },
    { id: 'vip', label: 'VIP · Privé', x0: -17, x1: -14.2, z0: -6, z1: 1.8, y: LEVEL }
  );

  /* --------------------------------------------------------- Treppe */
  const ST = { x0: -11.2, x1: -8.6, z0: 7.2, z1: 11.2 };
  const STEPS = 18;
  const stepGeo = new THREE.BoxGeometry(ST.x1 - ST.x0, 0.13, (ST.z1 - ST.z0) / STEPS + 0.02);
  const steps = new THREE.InstancedMesh(stepGeo, M.glass, STEPS);
  const noseGeo = new THREE.BoxGeometry(ST.x1 - ST.x0 + 0.04, 0.03, 0.07);
  const noses = new THREE.InstancedMesh(noseGeo, M.brass, STEPS);
  const tmp = new THREE.Object3D();
  const run = (ST.z1 - ST.z0) / STEPS;
  for (let i = 0; i < STEPS; i++) {
    const y = (i + 1) * (LEVEL / STEPS);
    const z = ST.z0 + i * run + run / 2;
    tmp.position.set((ST.x0 + ST.x1) / 2, y - 0.065, z);
    tmp.rotation.set(0, 0, 0);
    tmp.updateMatrix();
    steps.setMatrixAt(i, tmp.matrix);
    tmp.position.set((ST.x0 + ST.x1) / 2, y - 0.01, z + run / 2);
    tmp.updateMatrix();
    noses.setMatrixAt(i, tmp.matrix);
  }
  steps.instanceMatrix.needsUpdate = true;
  noses.instanceMatrix.needsUpdate = true;
  steps.receiveShadow = true;
  root.add(steps, noses);

  // Wangen und Handläufe der Treppe
  for (const sx of [ST.x0 - 0.06, ST.x1 + 0.06]) {
    const rail = box(0.07, RAIL_H, 4.6, M.brass, sx, LEVEL / 2 + 0.9, (ST.z0 + ST.z1) / 2);
    rail.rotation.x = Math.atan2(LEVEL, ST.z1 - ST.z0) * 0; // Handlauf bleibt waagerecht optisch
    for (let i = 0; i <= 6; i++) {
      const y = (i / 6) * LEVEL;
      box(0.05, 0.9, 0.05, M.brass, sx, y + 0.45, ST.z0 + (i / 6) * (ST.z1 - ST.z0), { receive: false });
    }
  }
  ramps.push({ x0: ST.x0, x1: ST.x1, z0: ST.z0, z1: ST.z1, y0: 0, y1: LEVEL, axis: 'z' });

  /* ------------------------------------------------------ Balustrade */
  function railRun(x0, x1, z0, z1) {
    const alongX = x1 - x0 > z1 - z0;
    const len = alongX ? x1 - x0 : z1 - z0;
    const cx = (x0 + x1) / 2;
    const cz = (z0 + z1) / 2;
    // Glas
    box(alongX ? len : 0.06, RAIL_H - 0.1, alongX ? 0.06 : len, M.glass, cx, LEVEL + (RAIL_H - 0.1) / 2, cz, { receive: false });
    // Handlauf
    box(alongX ? len : 0.1, 0.07, alongX ? 0.1 : len, M.brass, cx, LEVEL + RAIL_H, cz, { receive: false });
    // Pfosten
    const n = Math.max(2, Math.round(len / 1.4));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      box(0.05, RAIL_H, 0.05, M.brass, alongX ? x0 + t * len : cx, LEVEL + RAIL_H / 2, alongX ? cz : z0 + t * len, { receive: false });
    }
    colliders.push({ x0: Math.min(x0, x1) - 0.06, x1: Math.max(x0, x1) + 0.06, z0: Math.min(z0, z1) - 0.06, z1: Math.max(z0, z1) + 0.06, level: 1 });
  }

  // Innenkanten (mit Lücke für die Treppe und die VIP-Wand)
  railRun(-14.2, -14.2, -11.2, -6.05);
  railRun(-14.2, -14.2, 1.85, 11.2);
  railRun(14.2, 14.2, -11.2, 11.2);
  railRun(-14.2, ST.x0, 11.2, 11.2);
  railRun(ST.x1, 14.2, 11.2, 11.2);
  // Stirnseiten
  railRun(-17, -14.2, -11.2, -11.2);
  railRun(14.2, 17, -11.2, -11.2);

  /* ----------------------------------------------------------- VIP */
  const V = { x0: -17, x1: -14.2, z0: -6, z1: 1.8, wall: 0.12, h: 2.9 };
  const vcx = (V.x0 + V.x1) / 2;

  // Rückwand und Stirnwand (Eingang mit Türöffnung)
  box(V.x1 - V.x0, V.h, V.wall, M.velvet, vcx, LEVEL + V.h / 2, V.z0, { cast: true });
  colliders.push({ x0: V.x0, x1: V.x1, z0: V.z0 - V.wall / 2, z1: V.z0 + V.wall / 2, level: 1 });

  const doorA = -16.4;
  const doorB = -14.9;
  box(doorA - V.x0, V.h, V.wall, M.velvet, (V.x0 + doorA) / 2, LEVEL + V.h / 2, V.z1, { cast: true });
  box(V.x1 - doorB, V.h, V.wall, M.velvet, (doorB + V.x1) / 2, LEVEL + V.h / 2, V.z1, { cast: true });
  colliders.push({ x0: V.x0, x1: doorA, z0: V.z1 - V.wall / 2, z1: V.z1 + V.wall / 2, level: 1 });
  colliders.push({ x0: doorB, x1: V.x1, z0: V.z1 - V.wall / 2, z1: V.z1 + V.wall / 2, level: 1 });

  // Innenseite zur Halle: nur bis 1.0 m hoch, darüber offen zum Saal
  box(0.1, 1.0, V.z1 - V.z0, M.wood, V.x1 - 0.05, LEVEL + 0.5, (V.z0 + V.z1) / 2);
  box(0.16, 0.09, V.z1 - V.z0, M.brass, V.x1 - 0.05, LEVEL + 1.02, (V.z0 + V.z1) / 2, { receive: false });
  colliders.push({ x0: V.x1 - 0.12, x1: V.x1, z0: V.z0, z1: V.z1, level: 1 });

  // Decke
  box(V.x1 - V.x0, 0.18, V.z1 - V.z0, M.wood, vcx, LEVEL + V.h, (V.z0 + V.z1) / 2);

  // Teppich, Sofas, Tisch, Kübel
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 5.6), M.carpet);
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(vcx, LEVEL + 0.012, (V.z0 + V.z1) / 2);
  root.add(rug);

  const sofa = (x, z, rotY) => {
    const g = new THREE.Group();
    g.position.set(x, LEVEL, z);
    g.rotation.y = rotY;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.34, 2.0), M.velvet);
    seat.position.y = 0.26;
    seat.castShadow = true;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.6, 2.0), M.velvet);
    back.position.set(-0.34, 0.62, 0);
    g.add(back);
    for (const s of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.22, 0.16), M.velvet);
      arm.position.set(0, 0.5, s * 0.92);
      g.add(arm);
      for (const s2 of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.025, 0.16, 8), brassMat);
        leg.position.set(s2 * 0.35, 0.08, s * 0.85);
        g.add(leg);
      }
    }
    root.add(g);
  };
  // Die Sitzecke am hinteren Ende bleibt frei für den Privat-Pokertisch
  sofa(V.x0 + 0.75, 0.0, 0);

  const table = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.06, 28), M.stone);
  table.position.set(vcx + 0.55, LEVEL + 0.46, -1.6);
  table.castShadow = true;
  root.add(table);
  const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.44, 12), brassMat);
  tableLeg.position.set(vcx + 0.55, LEVEL + 0.22, -1.6);
  root.add(tableLeg);

  // Champagnerkübel + Flasche + Gläser
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.26, 20, 1, true), M.brass);
  bucket.position.set(vcx + 0.55, LEVEL + 0.62, -1.6);
  root.add(bucket);
  const bottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.06, 0.3, 12),
    new THREE.MeshPhysicalMaterial({ color: 0x1d3a2a, roughness: 0.16, metalness: 0.1, clearcoat: 0.8, envMapIntensity: 0.8 })
  );
  bottle.position.set(vcx + 0.55, LEVEL + 0.78, -1.6);
  root.add(bottle);
  for (const s of [-1, 1]) {
    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.02, 0.16, 12, 1, true),
      new THREE.MeshPhysicalMaterial({ color: 0xf3d79a, transparent: true, opacity: 0.7, roughness: 0.08, metalness: 0.05 })
    );
    glass.position.set(vcx + 0.55 + s * 0.22, LEVEL + 0.56, -1.6 + s * 0.12);
    root.add(glass);
  }

  // Stehlampe
  const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.5, 10), brassMat);
  lampPole.position.set(V.x1 - 0.55, LEVEL + 0.75, V.z0 + 0.75);
  root.add(lampPole);
  const lampShade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.18, 0.28, 18, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x3a1a12, roughness: 0.7, side: THREE.DoubleSide, emissive: 0x2a0d05, emissiveIntensity: 0.6 })
  );
  lampShade.position.set(V.x1 - 0.55, LEVEL + 1.56, V.z0 + 0.75);
  root.add(lampShade);

  const vipLight = new THREE.PointLight(0xffb27a, 5.5, 7, 2);
  vipLight.position.set(vcx, LEVEL + 2.3, -2.2);
  root.add(vipLight);

  // Schild über dem Eingang
  const sign = textPlate('VIP · PRIVÉ', { w: 1.5, h: 0.28, size: 120 });
  sign.position.set(vcx, LEVEL + 2.55, V.z1 + 0.02);
  sign.rotation.y = Math.PI;
  root.add(sign);
  const signGlow = glowSprite(0xffd9a0, 0.9, 0.18);
  signGlow.position.set(vcx, LEVEL + 2.55, V.z1 - 0.1);
  root.add(signGlow);

  // Der eigentliche Raum: Pokertisch, Champagner-Service, Samtseil, Wandbild
  const vip = buildVip(root, { LEVEL, room: V, M, colliders });

  /* -------------------------------------------------------- Aufzug */
  const E = { x: 15.6, z: 0, w: 1.5, d: 2.0, h: 2.6 };
  // Rahmen in der rechten Wand
  box(0.16, E.h + 0.3, E.d + 0.34, M.brass, 16.85, LEVEL + E.h / 2, E.z, { receive: false });
  box(0.1, E.h, E.d, new THREE.MeshStandardMaterial({ color: 0x0b0d10, roughness: 0.5, metalness: 0.4 }), 16.9, LEVEL + E.h / 2, E.z, { receive: false });
  // zwei Schiebetüren, leicht geöffnet
  for (const s of [-1, 1]) {
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.06, E.h - 0.1, 0.86), M.brass);
    door.position.set(16.8, LEVEL + E.h / 2, E.z + s * 0.55);
    root.add(door);
  }
  // Kabine (angedeutet) mit warmem Licht
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.6, E.h, 1.9), new THREE.MeshStandardMaterial({ color: 0x1a1712, roughness: 0.6, metalness: 0.3 }));
  cab.position.set(15.95, LEVEL + E.h / 2 - 0.02, E.z);
  cab.material.transparent = true;
  cab.material.opacity = 0.18;
  root.add(cab);
  const cabLight = new THREE.PointLight(0xffd0a0, 3.2, 3.2, 2);
  cabLight.position.set(15.9, LEVEL + 2.2, E.z);
  root.add(cabLight);

  const display = textPlate('▲  02  ▼', { w: 0.6, h: 0.2, size: 130 });
  display.position.set(16.78, LEVEL + E.h + 0.25, E.z);
  display.rotation.y = -Math.PI / 2;
  root.add(display);

  colliders.push({ x0: 16.7, x1: 17, z0: E.z - E.d / 2, z1: E.z + E.d / 2, level: 1 });

  /* -------------------------------------------- Panoramafenster */
  const winTex = skylineTexture();
  const winMat = new THREE.MeshStandardMaterial({
    map: winTex,
    emissiveMap: winTex,
    emissive: 0xffffff,
    emissiveIntensity: 0.55,
    roughness: 0.12,
    metalness: 0.2,
    envMapIntensity: 0.5,
  });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(24, 2.8), winMat);
  win.position.set(0, 5.8, -13.92);
  root.add(win);
  // Rahmen: Sprossen + Messingleisten
  for (let i = -2; i <= 2; i++) {
    box(0.07, 2.8, 0.08, M.brass, i * 5.9, 5.8, -13.88, { receive: false });
  }
  box(24.3, 0.12, 0.12, M.brass, 0, 7.22, -13.88, { receive: false });
  box(24.3, 0.12, 0.12, M.brass, 0, 4.38, -13.88, { receive: false });
  // sanfter Glanz der Scheibe
  const sheen = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 2.8),
    new THREE.MeshPhysicalMaterial({ color: 0x9fb6c8, transparent: true, opacity: 0.07, roughness: 0.04, metalness: 0.6, envMapIntensity: 1.2, depthWrite: false })
  );
  sheen.position.set(0, 5.8, -13.86);
  root.add(sheen);

  /* ------------------------------------------------------- LED-Band */
  const ledGeo = new THREE.BoxGeometry(0.09, 0.035, 0.34);
  const ledRuns = [
    { x: -14.16, z0: -11.0, z1: 11.0, axis: 'z' },
    { x: 14.16, z0: -11.0, z1: 11.0, axis: 'z' },
    { z: 11.16, x0: -14.0, x1: 14.0, axis: 'x' },
  ];
  let ledCount = 0;
  for (const r of ledRuns) ledCount += Math.floor(((r.axis === 'z' ? r.z1 - r.z0 : r.x1 - r.x0) / 0.34));
  const leds = new THREE.InstancedMesh(ledGeo, M.led, ledCount);
  let li = 0;
  const ledBase = [];
  for (const r of ledRuns) {
    const span = r.axis === 'z' ? r.z1 - r.z0 : r.x1 - r.x0;
    const n = Math.floor(span / 0.34);
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      tmp.position.set(
        r.axis === 'z' ? r.x : r.x0 + t * span,
        LEVEL + 0.02,
        r.axis === 'z' ? r.z0 + t * span : r.z
      );
      tmp.rotation.set(0, 0, 0);
      tmp.updateMatrix();
      leds.setMatrixAt(li, tmp.matrix);
      ledBase.push(li);
      li++;
    }
  }
  leds.instanceMatrix.needsUpdate = true;
  leds.frustumCulled = false;
  root.add(leds);

  /* -------------------------------------------------- Animation */
  let clock = 0;
  function update(dt) {
    clock += dt;
    // sanftes Wandern von Gold nach Bernstein
    const pulse = 1.05 + Math.sin(clock * 1.35) * 0.35;
    M.led.emissiveIntensity = pulse;
    const hue = 0.1 + Math.sin(clock * 0.22) * 0.018;
    M.led.emissive.setHSL(hue, 0.82, 0.56);
    M.led.color.setHSL(hue, 0.7, 0.72);

    // Lauflicht: jede vierte LED etwas heller
    const phase = Math.floor(clock * 6) % 12;
    for (let i = 0; i < ledBase.length; i += 12) {
      leds.setColorAt?.(i, new THREE.Color(1, 1, 1));
    }
    if (leds.instanceColor) leds.instanceColor.needsUpdate = true;
    void phase;
  }

  // Startfarben der LEDs
  const c1 = new THREE.Color(0xffcf8a);
  for (let i = 0; i < ledBase.length; i++) leds.setColorAt?.(i, c1);
  if (leds.instanceColor) leds.instanceColor.needsUpdate = true;

  return {
    colliders,
    ramps,
    zones,
    elevator: { ground: [E.x, 0], upper: [E.x, LEVEL], x: E.x, z: E.z },
    vip: {
      room: { x0: V.x0, x1: V.x1, z0: V.z0, z1: V.z1, y: LEVEL },
      table: vip.table,
      stake: vip.stake,
      service: vip.service,
      gate: vip.gate,
      chairs: vip.chairSeats,
    },
    update,
  };
}
