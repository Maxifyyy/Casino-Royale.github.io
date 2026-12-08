import * as THREE from 'three';
import { felt, canvas, tex } from '../tex.js';
import { brassMat, chipMesh, cardMesh, textPlate, bulb, glowSprite } from '../props.js';

/* ------------------------------------------------------------------
   Die VIP-Lounge als echter Raum: ein Privat-Pokertisch mit sechs
   Sitzen, ein Champagner-Service an der Wand, ein Samtseil vor der Tür
   (Sperre über einen Kollider mit vipGate: true) und Wandschmuck.

   Alle Koordinaten sind Weltkoordinaten; der Raum liegt auf der
   Galerie-Ebene (y = LEVEL). Der Raum ist schmal (2,8 m), deshalb steht
   der Tisch längs, mit je drei Stühlen an den Längsseiten.
------------------------------------------------------------------- */

const TABLE = { x: -15.55, z: -4.05, w: 1.05, d: 1.78 };
// Der Wagen steht an der niedrigen Innenwand: an der linken Wand sitzt die
// Sitzecke, dort wäre zwischen Sofa und Tür kein Platz zum Bedienen.
const CART = { x: -14.62, z: 0.95 };

/* ------------------------------------------------------- Wandbild */
function abstractArt() {
  const W = 640;
  const H = 400;
  const cv = canvas(W, H);
  const c = cv.getContext('2d');

  const bg = c.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#0c1018');
  bg.addColorStop(0.55, '#141019');
  bg.addColorStop(1, '#0a0c12');
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  // breite, halbtransparente Pinselbahnen in Gold, Bernstein und Weinrot
  const palette = ['rgba(212,168,98,', 'rgba(255,196,120,', 'rgba(120,26,36,', 'rgba(240,228,200,'];
  for (let i = 0; i < 46; i++) {
    const x = Math.random() * W;
    const y = Math.random() * H;
    const len = 60 + Math.random() * 260;
    const a = Math.random() * Math.PI * 1.4 - 0.4;
    c.strokeStyle = palette[(Math.random() * palette.length) | 0] + (0.12 + Math.random() * 0.5) + ')';
    c.lineWidth = 3 + Math.random() * 26;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x, y);
    c.bezierCurveTo(x + Math.cos(a) * len * 0.4, y + Math.sin(a) * len * 0.4 + 40, x + Math.cos(a) * len * 0.7, y + Math.sin(a) * len * 0.7 - 30, x + Math.cos(a) * len, y + Math.sin(a) * len);
    c.stroke();
  }

  // ein paar harte Goldspritzer als Akzent
  for (let i = 0; i < 90; i++) {
    c.fillStyle = `rgba(255, 214, 150, ${0.1 + Math.random() * 0.6})`;
    c.fillRect(Math.random() * W, Math.random() * H, 1 + Math.random() * 3, 1 + Math.random() * 3);
  }

  // Vignette
  const vg = c.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.85);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.55)');
  c.fillStyle = vg;
  c.fillRect(0, 0, W, H);

  return tex(cv, { aniso: 4 });
}

export function buildVip(root, { LEVEL = 4.1, room, M, colliders = [] }) {
  const R = room || { x0: -17, x1: -14.2, z0: -6, z1: 1.8 };
  const group = new THREE.Group();
  group.name = 'vip-lounge';
  root.add(group);

  const box = (w, h, d, mat, x, y, z, opts = {}) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    if (opts.receive !== false) m.receiveShadow = true;
    if (opts.cast) m.castShadow = true;
    group.add(m);
    return m;
  };
  const cyl = (rTop, rBottom, h, mat, x, y, z, seg = 16) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, h, seg), mat);
    m.position.set(x, y, z);
    group.add(m);
    return m;
  };

  /* ------------------------------------------------ Privat-Pokertisch */
  const feltTex = felt([2, 2], '#0a3d2c');
  const feltMat = new THREE.MeshStandardMaterial({
    map: feltTex.map,
    normalMap: feltTex.normal,
    roughnessMap: feltTex.rough,
    color: 0x1d6a4f,
    roughness: 0.95,
    metalness: 0,
  });
  const ovalScale = TABLE.d / TABLE.w; // ~1.7

  // Podest und Tischplatte (Zylinder, in z gestreckt → Oval)
  cyl(0.34, 0.42, 0.1, M.brass, TABLE.x, LEVEL + 0.05, TABLE.z, 28);
  cyl(0.15, 0.2, 0.62, M.wood, TABLE.x, LEVEL + 0.35, TABLE.z, 20);
  const apron = cyl(0.5, 0.5, 0.14, M.wood, TABLE.x, LEVEL + 0.66, TABLE.z, 44);
  apron.scale.z = ovalScale;
  const feltTop = cyl(0.46, 0.46, 0.02, feltMat, TABLE.x, LEVEL + 0.745, TABLE.z, 44);
  feltTop.scale.z = ovalScale;
  feltTop.receiveShadow = true;

  // gepolsterte Kante
  const rail = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.052, 10, 52), M.velvet);
  rail.rotation.x = Math.PI / 2;
  rail.scale.z = ovalScale;
  rail.position.set(TABLE.x, LEVEL + 0.77, TABLE.z);
  group.add(rail);

  // Chips und Karten
  const chipSpots = [
    [-0.3, -0.5, [1000, 500, 500]],
    [0.32, -0.55, [100, 100, 500]],
    [-0.28, 0.52, [5000, 1000]],
    [0.3, 0.48, [25, 100, 100, 500]],
    [0.0, -0.72, [100]],
    [-0.02, 0.75, [1000, 5000]],
  ];
  for (const [dx, dz, values] of chipSpots) {
    values.forEach((v, i) => {
      const chip = chipMesh(v);
      chip.position.set(TABLE.x + dx, LEVEL + 0.765 + i * 0.021, TABLE.z + dz);
      chip.rotation.y = Math.random() * Math.PI;
      group.add(chip);
    });
  }
  const deckA = cardMesh({ r: 14, s: 0 }, false);
  deckA.position.set(TABLE.x + 0.12, LEVEL + 0.768, TABLE.z - 0.02);
  group.add(deckA);
  const deckB = cardMesh({ r: 13, s: 1 }, false);
  deckB.position.set(TABLE.x + 0.14, LEVEL + 0.772, TABLE.z + 0.02);
  deckB.rotation.z = 0.08;
  group.add(deckB);
  for (const s of [-1, 1]) {
    const hole = cardMesh({ r: 2 + (s + 1) * 4, s: s > 0 ? 2 : 0 }, s > 0);
    hole.position.set(TABLE.x + s * 0.2, LEVEL + 0.768, TABLE.z + 0.42 * s);
    group.add(hole);
  }

  // Aschenbecher und zwei Gläser
  cyl(0.06, 0.055, 0.035, new THREE.MeshPhysicalMaterial({ color: 0x14181c, roughness: 0.1, metalness: 0.3, clearcoat: 1 }), TABLE.x - 0.16, LEVEL + 0.775, TABLE.z + 0.06, 18);
  for (const s of [-1, 1]) {
    cyl(0.032, 0.022, 0.13, new THREE.MeshPhysicalMaterial({ color: 0xf4dcae, transparent: true, opacity: 0.62, roughness: 0.06, metalness: 0.05 }), TABLE.x + s * 0.34, LEVEL + 0.83, TABLE.z + 0.16 * s, 12);
  }

  // Pendelleuchte über dem Tisch (ohne Schatten)
  cyl(0.012, 0.012, 0.62, M.brass, TABLE.x, LEVEL + 2.42, TABLE.z, 8);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.16, 0.2, 22, 1, true), M.brass);
  shade.position.set(TABLE.x, LEVEL + 2.06, TABLE.z);
  group.add(shade);
  const lampBulb = bulb(0.055, 0xffe0b4);
  lampBulb.position.set(TABLE.x, LEVEL + 1.98, TABLE.z);
  group.add(lampBulb);
  const lampGlow = glowSprite(0xffcf94, 1.5, 0.28);
  lampGlow.position.set(TABLE.x, LEVEL + 1.98, TABLE.z);
  group.add(lampGlow);
  const tableLight = new THREE.PointLight(0xffc384, 4.2, 4.2, 2);
  tableLight.position.set(TABLE.x, LEVEL + 1.94, TABLE.z);
  group.add(tableLight);

  // sechs Samtstühle, drei je Längsseite
  const chair = (x, z, dir) => {
    const g = new THREE.Group();
    g.position.set(x, LEVEL, z);
    g.rotation.y = dir * Math.PI / 2;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.09, 0.44), M.velvet);
    seat.position.y = 0.46;
    seat.castShadow = true;
    g.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.56, 0.07), M.velvet);
    back.position.set(-0.2, 0.72, 0);
    back.rotation.z = -0.08;
    g.add(back);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.014, 0.45, 8), brassMat);
        leg.position.set(sx * 0.18, 0.225, sz * 0.16);
        g.add(leg);
      }
    }
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.02, 0.45), M.brass);
    trim.position.y = 0.415;
    g.add(trim);
    group.add(g);
  };
  for (const dz of [-0.62, 0, 0.62]) {
    chair(TABLE.x - 0.72, TABLE.z + dz, 1);
    chair(TABLE.x + 0.72, TABLE.z + dz, -1);
  }

  // Teppich mit Goldborte unter dem Tisch
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 2.75), M.carpet);
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(TABLE.x, LEVEL + 0.017, TABLE.z);
  group.add(rug);
  const border = (w, d, x, z) => box(w, 0.004, d, M.brass, x, LEVEL + 0.019, z, { receive: false });
  border(2.15, 0.03, TABLE.x, TABLE.z - 1.36);
  border(2.15, 0.03, TABLE.x, TABLE.z + 1.36);
  border(0.03, 2.75, TABLE.x - 1.06, TABLE.z);
  border(0.03, 2.75, TABLE.x + 1.06, TABLE.z);

  /* ----------------------------------------------- Champagner-Service */
  // Servierwagen aus Messing und dunklem Holz
  for (const y of [0.24, 0.82]) {
    box(0.62, 0.035, 0.36, M.wood, CART.x, LEVEL + y, CART.z);
    box(0.64, 0.012, 0.38, M.brass, CART.x, LEVEL + y - 0.024, CART.z, { receive: false });
  }
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      cyl(0.011, 0.011, 0.58, M.brass, CART.x + sx * 0.27, LEVEL + 0.53, CART.z + sz * 0.14, 8);
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.011, 6, 12), brassMat);
      wheel.position.set(CART.x + sx * 0.27, LEVEL + 0.04, CART.z + sz * 0.14);
      wheel.rotation.y = Math.PI / 2;
      group.add(wheel);
    }
  }
  // Griff
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.012, 6, 14, Math.PI), M.brass);
  handle.position.set(CART.x, LEVEL + 0.94, CART.z + 0.17);
  handle.rotation.y = Math.PI / 2;
  group.add(handle);

  // Eiskübel mit Flasche, zwei weitere Flaschen, Gläserstapel
  cyl(0.1, 0.08, 0.2, M.brass, CART.x - 0.1, LEVEL + 0.94, CART.z - 0.04, 18);
  const bottleMat = new THREE.MeshPhysicalMaterial({ color: 0x1a3327, roughness: 0.14, metalness: 0.08, clearcoat: 0.9, envMapIntensity: 0.9 });
  const bottle = (x, z, h = 0.3) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, h, 12), bottleMat);
    b.position.set(x, LEVEL + 0.9 + h / 2, z);
    group.add(b);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.032, 0.1, 10), bottleMat);
    neck.position.set(x, LEVEL + 0.9 + h + 0.03, z);
    group.add(neck);
    const foil = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.05, 10), M.brass);
    foil.position.set(x, LEVEL + 0.9 + h + 0.075, z);
    group.add(foil);
  };
  bottle(CART.x - 0.1, CART.z - 0.04, 0.26);
  bottle(CART.x + 0.12, CART.z + 0.06, 0.3);
  bottle(CART.x + 0.02, CART.z - 0.12, 0.28);

  for (let i = 0; i < 3; i++) {
    cyl(0.036, 0.028, 0.012, new THREE.MeshPhysicalMaterial({ color: 0xf6e6c2, transparent: true, opacity: 0.55, roughness: 0.06 }), CART.x + 0.2, LEVEL + 0.9 + i * 0.014, CART.z - 0.02, 12);
  }
  box(0.3, 0.02, 0.22, M.velvet, CART.x + 0.05, LEVEL + 0.84, CART.z - 0.02);

  // Schild
  // Karte schräg auf dem Wagen, damit sie aus der Raummitte lesbar ist
  const sign = textPlate('CHAMPAGNER · 50 €', { w: 0.72, h: 0.16, size: 108 });
  sign.position.set(CART.x - 0.02, LEVEL + 1.02, CART.z + 0.02);
  sign.rotation.x = -1.2;
  group.add(sign);
  const signGlow = glowSprite(0xffd9a0, 0.6, 0.16);
  signGlow.position.set(CART.x - 0.02, LEVEL + 1.04, CART.z - 0.04);
  group.add(signGlow);

  /* ------------------------------------------------- Absperrung (Seil) */
  const GATE = { x0: -16.5, x1: -14.8, z0: 1.5, z1: 1.72 };
  // Pfosten stehen gerade noch in der Türöffnung (Wangen bei −16,4 / −14,9)
  const postX = [-16.33, -14.97];
  for (const px of postX) {
    cyl(0.012, 0.055, 1.0, M.brass, px, LEVEL + 0.5, 1.62, 14);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.048, 14, 10), M.brass);
    knob.position.set(px, LEVEL + 1.03, 1.62);
    group.add(knob);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.03, 20), M.brass);
    base.position.set(px, LEVEL + 0.015, 1.62);
    group.add(base);
  }
  // durchhängendes Samtseil
  const sag = [];
  const a = postX[0];
  const b = postX[1];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const x = a + (b - a) * t;
    const dip = Math.sin(Math.PI * t) * 0.19;
    sag.push(new THREE.Vector3(x, LEVEL + 0.95 - dip, 1.62));
  }
  const rope = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sag), 26, 0.024, 8, false), M.velvet);
  group.add(rope);

  const gate = { ...GATE, level: 1, vipGate: true };
  colliders.push(gate);

  /* ------------------------------------------------------- Wandbild */
  const artTex = abstractArt();
  const art = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.94),
    new THREE.MeshStandardMaterial({ map: artTex, roughness: 0.72, metalness: 0.04, envMapIntensity: 0.4 })
  );
  art.position.set(-15.75, LEVEL + 1.78, R.z0 + 0.061);
  group.add(art);
  // Goldrahmen
  const frameY = LEVEL + 1.78;
  box(1.6, 0.05, 0.06, M.brass, -15.75, frameY + 0.5, R.z0 + 0.07, { receive: false });
  box(1.6, 0.05, 0.06, M.brass, -15.75, frameY - 0.5, R.z0 + 0.07, { receive: false });
  box(0.05, 1.05, 0.06, M.brass, -16.57, frameY, R.z0 + 0.07, { receive: false });
  box(0.05, 1.05, 0.06, M.brass, -14.93, frameY, R.z0 + 0.07, { receive: false });
  // Bildlicht
  const pictureLight = new THREE.PointLight(0xffd2a0, 1.1, 1.9, 2);
  pictureLight.position.set(-15.75, LEVEL + 2.35, R.z0 + 0.4);
  group.add(pictureLight);

  /* ---------------------------------------------------------- Sideboard */
  box(0.84, 0.68, 0.34, M.wood, -14.78, LEVEL + 0.34, -5.55);
  box(0.88, 0.04, 0.38, M.stone, -14.78, LEVEL + 0.7, -5.55);
  for (const sx of [-1, 1]) {
    box(0.02, 0.3, 0.02, M.brass, -14.78 + sx * 0.2, LEVEL + 0.35, -5.55 + 0.16, { receive: false });
  }
  // Zigarrenkiste
  box(0.24, 0.07, 0.15, M.wood, -14.86, LEVEL + 0.76, -5.58);
  box(0.25, 0.012, 0.16, M.brass, -14.86, LEVEL + 0.8, -5.58, { receive: false });
  // zwei Gläser
  for (const s of [-1, 1]) {
    cyl(0.032, 0.024, 0.12, new THREE.MeshPhysicalMaterial({ color: 0xf6e2b8, transparent: true, opacity: 0.6, roughness: 0.07, metalness: 0.04 }), -14.66 + s * 0.06, LEVEL + 0.78, -5.5, 12);
  }

  /* ------------------------------------------------- Kleiner Leuchter */
  const chX = -15.6;
  const chZ = -2.3;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.018, 8, 28), M.brass);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(chX, LEVEL + 2.42, chZ);
  group.add(ring);
  cyl(0.01, 0.01, 0.42, M.brass, chX, LEVEL + 2.65, chZ, 8);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const x = chX + Math.cos(ang) * 0.3;
    const z = chZ + Math.sin(ang) * 0.3;
    cyl(0.012, 0.012, 0.16, M.brass, x, LEVEL + 2.52, z, 8);
    const candle = cyl(0.018, 0.018, 0.12, new THREE.MeshStandardMaterial({ color: 0xf3e6cc, roughness: 0.8 }), x, LEVEL + 2.44, z, 8);
    void candle;
    const flame = bulb(0.026, 0xffd9a0);
    flame.position.set(x, LEVEL + 2.52, z);
    group.add(flame);
  }
  const chGlow = glowSprite(0xffc98a, 1.7, 0.26);
  chGlow.position.set(chX, LEVEL + 2.4, chZ);
  group.add(chGlow);
  const chLight = new THREE.PointLight(0xffc07a, 3.0, 3.6, 2);
  chLight.position.set(chX, LEVEL + 2.34, chZ);
  group.add(chLight);

  /* ------------------------------------------------------ Kollisionen */
  colliders.push({
    x0: TABLE.x - TABLE.w / 2 - 0.06,
    x1: TABLE.x + TABLE.w / 2 + 0.06,
    z0: TABLE.z - TABLE.d / 2 - 0.06,
    z1: TABLE.z + TABLE.d / 2 + 0.06,
    level: 1,
  });
  colliders.push({ x0: CART.x - 0.34, x1: CART.x + 0.34, z0: CART.z - 0.2, z1: CART.z + 0.22, level: 1 });
  colliders.push({ x0: -15.24, x1: -14.3, z0: -5.76, z1: -5.34, level: 1 });

  return {
    group,
    table: [TABLE.x, TABLE.z + 1.5],
    stake: 100,
    service: [-15.15, 0.95],
    chairSeats: [
      [TABLE.x - 0.72, TABLE.z - 0.62],
      [TABLE.x - 0.72, TABLE.z],
      [TABLE.x - 0.72, TABLE.z + 0.62],
      [TABLE.x + 0.72, TABLE.z - 0.62],
      [TABLE.x + 0.72, TABLE.z],
      [TABLE.x + 0.72, TABLE.z + 0.62],
    ],
    gate,
  };
}
