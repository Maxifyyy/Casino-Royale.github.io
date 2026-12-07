import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvas, tex, normalFrom } from '../tex.js';

/* ------------------------------------------------------------------
   Saalgäste: sechs Figuren mit echtem Kopf-Rig (Augen, Lider, Brauen,
   Kiefer), physikalischen Materialien für Haut, Stoff, Leder und Haar
   und ruhiger Idle-Animation. Alles aus Primitiven und prozeduralen
   Canvas-Maps — keine Bilddateien, keine zusätzlichen Lichter, keine
   Echtzeitschatten.

   Statische Teile werden pro Material zu einer Geometrie verschmolzen,
   damit sechs Figuren zusammen deutlich unter 300 Draw-Calls bleiben.
------------------------------------------------------------------- */

const TAU = Math.PI * 2;
const DEG = Math.PI / 180;

/* --------------------------------------------------------------- utils */
function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function angleDelta(from, to) {
  let d = (to - from) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
}

/* --------------------------------------------------------- Oberflächen */
let SURF = null;

/** Prozedurale Maps: Stoff-Köper, Leder-Narbung, Hautporen, Haarsträhnen. */
function surfaces() {
  if (SURF) return SURF;

  /* --- Wollköper: 2/2-Twill, dazu feine Faserstörung --------------- */
  const F = 256;
  const fab = canvas(F, F);
  const fc = fab.getContext('2d');
  fc.fillStyle = '#d8d8d8';
  fc.fillRect(0, 0, F, F);
  for (let y = 0; y < F; y += 4) {
    for (let x = 0; x < F; x += 4) {
      const on = ((x + y) >> 2) % 2 === 0;
      fc.fillStyle = on ? '#e4e4e4' : '#c9c9c9';
      fc.fillRect(x, y, 4, 4);
      fc.fillStyle = on ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)';
      fc.fillRect(x, y, 4, 2);
    }
  }
  for (let i = 0; i < 9000; i++) {
    const x = Math.random() * F;
    const y = Math.random() * F;
    fc.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)';
    fc.fillRect(x, y, 1, 1 + Math.random() * 2);
  }
  const fabricMap = tex(fab, { repeat: [3, 3], aniso: 8 });
  const fabricN = tex(normalFrom(fab, 1.5), { srgb: false, repeat: [3, 3] });

  /* --- Hemd: feineres Gewebe, heller ------------------------------- */
  const S2 = 128;
  const sh = canvas(S2, S2);
  const sc = sh.getContext('2d');
  sc.fillStyle = '#ececec';
  sc.fillRect(0, 0, S2, S2);
  for (let i = 0; i < S2; i += 2) {
    sc.fillStyle = i % 4 ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.09)';
    sc.fillRect(i, 0, 1, S2);
    sc.fillRect(0, i, S2, 1);
  }
  const shirtN = tex(normalFrom(sh, 1.1), { srgb: false, repeat: [4, 4] });

  /* --- Leder: genarbte Zellen ------------------------------------- */
  const L = 256;
  const lea = canvas(L, L);
  const lc = lea.getContext('2d');
  lc.fillStyle = '#808080';
  lc.fillRect(0, 0, L, L);
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * L;
    const y = Math.random() * L;
    const r = 3 + Math.random() * 6;
    const g = lc.createRadialGradient(x, y, 0.5, x, y, r);
    g.addColorStop(0, 'rgba(235,235,235,0.9)');
    g.addColorStop(0.65, 'rgba(120,120,120,0.5)');
    g.addColorStop(1, 'rgba(70,70,70,0)');
    lc.fillStyle = g;
    lc.beginPath();
    lc.ellipse(x, y, r, r * (0.7 + Math.random() * 0.5), Math.random() * Math.PI, 0, TAU);
    lc.fill();
  }
  const leatherN = tex(normalFrom(lea, 1.9), { srgb: false, repeat: [2, 2] });

  /* --- Haut: feine Poren, sehr flach ------------------------------- */
  const H = 256;
  const sk = canvas(H, H);
  const skc = sk.getContext('2d');
  skc.fillStyle = '#8a8a8a';
  skc.fillRect(0, 0, H, H);
  for (let i = 0; i < 14000; i++) {
    const x = Math.random() * H;
    const y = Math.random() * H;
    skc.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.16)';
    skc.fillRect(x, y, 1, 1);
  }
  // ein paar weiche Unregelmäßigkeiten, damit die Haut nicht plastikgleich wirkt
  for (let i = 0; i < 120; i++) {
    const x = Math.random() * H;
    const y = Math.random() * H;
    const r = 6 + Math.random() * 18;
    const g = skc.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.05)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    skc.fillStyle = g;
    skc.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const skinN = tex(normalFrom(sk, 0.7), { srgb: false, repeat: [2, 2] });

  /* --- Haar: senkrechte Strähnen ---------------------------------- */
  const HR = 128;
  const hr = canvas(HR, HR);
  const hc = hr.getContext('2d');
  hc.fillStyle = '#787878';
  hc.fillRect(0, 0, HR, HR);
  for (let i = 0; i < 220; i++) {
    const x = Math.random() * HR;
    hc.strokeStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.45)';
    hc.lineWidth = Math.random() * 1.6 + 0.4;
    hc.beginPath();
    hc.moveTo(x, -4);
    hc.bezierCurveTo(x + 6, HR * 0.35, x - 6, HR * 0.7, x + 2, HR + 4);
    hc.stroke();
  }
  const hairN = tex(normalFrom(hr, 1.6), { srgb: false, repeat: [2, 2] });

  /* --- Bodenschatten ---------------------------------------------- */
  const S = 128;
  const cv = canvas(S, S);
  const c = cv.getContext('2d');
  const g = c.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(0,0,0,0.62)');
  g.addColorStop(0.45, 'rgba(0,0,0,0.34)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, S, S);

  SURF = {
    fabricMap,
    fabricN,
    shirtN,
    leatherN,
    skinN,
    hairN,
    shadow: new THREE.MeshBasicMaterial({
      map: tex(cv),
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    }),
  };
  return SURF;
}

/* ---------------------------------------------------------- Materialien */
let POOL = null;

function materials() {
  if (POOL) return POOL;
  const T = surfaces();
  const cache = new Map();

  const key = (kind, color, extra) => `${kind}|${color}|${extra || ''}`;

  const pool = (kind, color, build) => {
    const k = key(kind, color);
    let m = cache.get(k);
    if (!m) {
      m = build(color);
      m.name = k;
      cache.set(k, m);
    }
    return m;
  };

  const api = {
    /** Haut: weich, leicht durchscheinend, mit Poren und warmem Sheen. */
    skin(color) {
      return pool('skin', color, (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          roughness: 0.56,
          metalness: 0,
          normalMap: T.skinN,
          normalScale: new THREE.Vector2(0.32, 0.32),
          clearcoat: 0.16,
          clearcoatRoughness: 0.62,
          sheen: 0.55,
          sheenColor: new THREE.Color(0xff9478),
          sheenRoughness: 0.9,
          envMapIntensity: 0.55,
        })
      );
    },
    /** Wangen/Nasenröte: dieselbe Haut, nur wärmer andächtig. */
    blush(color) {
      return pool('blush', color, (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          roughness: 0.6,
          metalness: 0,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
          clearcoat: 0.1,
          clearcoatRoughness: 0.7,
          envMapIntensity: 0.4,
        })
      );
    },
    /** Anzugstoff: Wolle mit Köperbindung. */
    suit(color) {
      return pool('suit', color, (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          map: T.fabricMap,
          normalMap: T.fabricN,
          normalScale: new THREE.Vector2(0.85, 0.85),
          roughness: 0.72,
          metalness: 0.04,
          sheen: 0.35,
          sheenColor: new THREE.Color(0x8a8f9a),
          sheenRoughness: 0.75,
          clearcoat: 0.08,
          clearcoatRoughness: 0.8,
          envMapIntensity: 0.7,
        })
      );
    },
    /** Abendkleid: Seide, glatter und glänzender als Wolle. */
    silk(color) {
      return pool('silk', color, (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          map: T.fabricMap,
          normalMap: T.fabricN,
          normalScale: new THREE.Vector2(0.4, 0.4),
          roughness: 0.34,
          metalness: 0.08,
          sheen: 1,
          sheenColor: new THREE.Color(0xffd9c2),
          sheenRoughness: 0.45,
          clearcoat: 0.35,
          clearcoatRoughness: 0.35,
          envMapIntensity: 1.05,
        })
      );
    },
    shirt(color) {
      return pool('shirt', color, (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          normalMap: T.shirtN,
          normalScale: new THREE.Vector2(0.5, 0.5),
          roughness: 0.62,
          metalness: 0,
          clearcoat: 0.06,
          clearcoatRoughness: 0.7,
          envMapIntensity: 0.6,
        })
      );
    },
    accent(color) {
      return pool('accent', color, (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          map: T.fabricMap,
          normalMap: T.fabricN,
          normalScale: new THREE.Vector2(0.5, 0.5),
          roughness: 0.4,
          metalness: 0.18,
          sheen: 0.6,
          sheenColor: new THREE.Color(0xffe6c0),
          sheenRoughness: 0.5,
          clearcoat: 0.3,
          clearcoatRoughness: 0.4,
          envMapIntensity: 1,
        })
      );
    },
    hair(color) {
      return pool('hair', color, (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          normalMap: T.hairN,
          normalScale: new THREE.Vector2(1.3, 1.3),
          roughness: 0.42,
          metalness: 0.06,
          sheen: 0.9,
          sheenColor: new THREE.Color(0x9a8b74),
          sheenRoughness: 0.5,
          clearcoat: 0.2,
          clearcoatRoughness: 0.4,
          envMapIntensity: 0.8,
        })
      );
    },
    leather(color) {
      return pool('leather', color, (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          normalMap: T.leatherN,
          normalScale: new THREE.Vector2(0.7, 0.7),
          roughness: 0.34,
          metalness: 0.12,
          clearcoat: 0.55,
          clearcoatRoughness: 0.32,
          envMapIntensity: 1,
        })
      );
    },
    sclera(color = 0xf6f3ee) {
      return pool('sclera', color, (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          roughness: 0.06,
          metalness: 0,
          clearcoat: 1,
          clearcoatRoughness: 0.03,
          envMapIntensity: 1.8,
        })
      );
    },
    iris(color) {
      return pool('iris', color, (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          roughness: 0.08,
          metalness: 0.05,
          clearcoat: 1,
          clearcoatRoughness: 0.02,
          envMapIntensity: 2,
        })
      );
    },
    pupil() {
      return pool('pupil', 0x050505, (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          roughness: 0.04,
          clearcoat: 1,
          clearcoatRoughness: 0.02,
          envMapIntensity: 1.6,
        })
      );
    },
    lips(color) {
      return pool('lips', color, (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          roughness: 0.34,
          clearcoat: 0.5,
          clearcoatRoughness: 0.3,
          sheen: 0.4,
          sheenColor: new THREE.Color(0xff8f86),
          envMapIntensity: 0.6,
        })
      );
    },
    mouth() {
      return pool('mouth', 0x2a0f10, (col) =>
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.85 })
      );
    },
    gold(color = 0xd9b164) {
      return pool('gold', color, (col) =>
        new THREE.MeshStandardMaterial({ color: col, metalness: 1, roughness: 0.26, envMapIntensity: 1.3 })
      );
    },
    glass() {
      return pool('glass', 0xdfe8e2, (col) =>
        new THREE.MeshPhysicalMaterial({
          color: col,
          metalness: 0,
          roughness: 0.06,
          transparent: true,
          opacity: 0.32,
          envMapIntensity: 1.5,
          clearcoat: 1,
          depthWrite: false,
        })
      );
    },
  };
  POOL = api;
  return api;
}

/* --------------------------------------------- Geometrie-Sammler (merge) */
/**
 * Sammelt statische Bauteile pro Material und verschmilzt sie am Ende zu
 * einem Mesh. Spart pro Figur ein paar Dutzend Draw-Calls.
 */
class PartBag {
  constructor() {
    this.map = new Map();
  }

  add(geo, material, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(pos[0], pos[1], pos[2]),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0], rot[1], rot[2], 'XYZ')),
      new THREE.Vector3(scale[0], scale[1], scale[2])
    );
    const g = geo.clone().applyMatrix4(m);
    // Nur die Attribute behalten, die alle Primitiven teilen.
    for (const name of Object.keys(g.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
    }
    let entry = this.map.get(material.uuid);
    if (!entry) {
      entry = { material, geos: [] };
      this.map.set(material.uuid, entry);
    }
    entry.geos.push(g);
    return g;
  }

  flush(parent) {
    for (const { material, geos } of this.map.values()) {
      let geometry;
      if (geos.length === 1) {
        geometry = geos[0];
      } else {
        geometry = mergeGeometries(geos, false);
        if (!geometry) {
          // Notfall: lieber getrennt zeichnen als Teile verlieren.
          console.warn('[npcs] merge failed for', material.name);
          geometry = geos[0];
        }
      }
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      parent.add(mesh);
    }
    this.map.clear();
    return parent;
  }
}

const capsuleGeo = (r, len) => new THREE.CapsuleGeometry(r, len, 3, 10);
const boxGeo = (w, h, d) => new THREE.BoxGeometry(w, h, d);

/* ------------------------------------------------------------------ Haar */
function buildHair(bag, style, mat, accent) {
  const strands = 7;
  for (let i = 0; i < strands; i++) {
    const a = -1.15 + (i / (strands - 1)) * 2.3;
    const len = 0.075 + Math.random() * 0.03;
    bag.add(
      capsuleGeo(0.012, len),
      mat,
      [Math.sin(a) * 0.075, 0.145 - Math.abs(a) * 0.02, Math.cos(a) * 0.062 - 0.01],
      [0.35, a * 0.8, Math.sin(a) * 0.4],
      [1, 1, 0.7]
    );
  }
  const cap = new THREE.SphereGeometry(0.118, 18, 12, 0, TAU, 0, Math.PI * 0.58);
  bag.add(cap, mat, [0, 0.108, 0], [-0.06, 0, 0], [0.98, 1.02, 1]);

  if (style === 'bun') {
    bag.add(new THREE.SphereGeometry(0.062, 12, 10), mat, [0, 0.135, -0.105], [0, 0, 0], [1, 0.85, 0.9]);
    bag.add(new THREE.TorusGeometry(0.05, 0.008, 6, 18), accent, [0, 0.115, -0.09], [Math.PI / 2, 0, 0]);
  } else if (style === 'long') {
    bag.add(capsuleGeo(0.082, 0.2), mat, [0, 0.0, -0.07], [0.1, 0, 0], [1, 1, 0.72]);
    bag.add(capsuleGeo(0.05, 0.16), mat, [-0.075, 0.02, 0.02], [0, 0, 0.2], [0.8, 1, 0.8]);
    bag.add(capsuleGeo(0.05, 0.16), mat, [0.075, 0.02, 0.02], [0, 0, -0.2], [0.8, 1, 0.8]);
  }
}

/* ------------------------------------------------------------- Gesicht */
/**
 * Kopf-Rig: Kopfknoten, Augen mit Iris/Pupille, Lider, Brauen und ein
 * Unterkiefer mit Lippen. Gibt die animierten Teile zurück.
 */
function buildHead(parent, cfg, M) {
  const headPivot = new THREE.Group();
  headPivot.position.y = 1.565;
  parent.add(headPivot);

  const skinMat = M.skin(cfg.skin ?? 0xe0b493);
  const hairMat = M.hair(cfg.hair ?? 0x1a1410);
  const browMat = M.hair(cfg.hair ?? 0x1a1410);
  const blushMat = M.blush(0xc9705a);
  const lipMat = M.lips(cfg.lips ?? 0x9c4a44);

  const bag = new PartBag();

  /* Schädel, Nase, Ohren, Augenbrauenwülste */
  const skull = new THREE.SphereGeometry(0.115, 20, 16);
  bag.add(skull, skinMat, [0, 0.1, 0], [0, 0, 0], [0.93, 1.06, 0.99]);

  // Kinn andeuten
  bag.add(new THREE.SphereGeometry(0.062, 14, 12), skinMat, [0, 0.042, 0.05], [0, 0, 0], [1.05, 0.85, 0.95]);

  const nose = new THREE.ConeGeometry(0.019, 0.048, 8);
  bag.add(nose, skinMat, [0, 0.093, 0.112], [Math.PI / 2, 0, 0], [1, 1, 1]);

  // Ohren
  for (const s of [-1, 1]) {
    bag.add(new THREE.SphereGeometry(0.026, 10, 8), skinMat, [s * 0.104, 0.095, -0.005], [0, 0, s * 0.2], [0.45, 1, 0.7]);
  }

  // Wangenröte: sitzt leicht vor der Haut, damit nichts zittert
  for (const s of [-1, 1]) {
    bag.add(new THREE.SphereGeometry(0.03, 10, 8), blushMat, [s * 0.058, 0.072, 0.106], [0, 0, s * 0.12], [1.05, 0.72, 0.2]);
  }

  // Nasenspitze leicht röter
  bag.add(new THREE.SphereGeometry(0.015, 10, 8), blushMat, [0, 0.088, 0.127], [0, 0, 0], [1, 0.9, 0.55]);

  buildHair(bag, cfg.haarStyle || 'short', hairMat, M.gold(0xc9a457));

  if (cfg.hat) {
    const suitMat = M.suit(cfg.suit ?? 0x14100f);
    const accentMat = M.accent(cfg.accent ?? 0x33302a);
    bag.add(new THREE.CylinderGeometry(0.19, 0.19, 0.012, 22), suitMat, [0, 0.2, 0]);
    bag.add(new THREE.CylinderGeometry(0.105, 0.118, 0.13, 20), suitMat, [0, 0.268, 0]);
    bag.add(new THREE.CylinderGeometry(0.107, 0.119, 0.026, 20), accentMat, [0, 0.216, 0]);
  }

  bag.flush(headPivot);

  /* ---------------------------------------------------------- Augen */
  const eyeY = 0.113;
  const eyeZ = 0.101;
  const eyeX = 0.044;
  const irisColor = cfg.eyes ?? 0x4a3a28;

  const eyes = [];
  const scleraMat = M.sclera();
  const irisMat = M.iris(irisColor);
  const pupilMat = M.pupil();
  const lidMat = M.skin(cfg.skin ?? 0xe0b493);

  for (const side of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(side * eyeX, eyeY, eyeZ);
    headPivot.add(eye);

    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.0165, 14, 12), scleraMat);
    ball.scale.set(1, 0.95, 0.85);
    eye.add(ball);

    const gaze = new THREE.Group();
    eye.add(gaze);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.0092, 12, 10), irisMat);
    iris.position.z = 0.0126;
    iris.scale.set(1, 1, 0.5);
    gaze.add(iris);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.0046, 10, 8), pupilMat);
    pupil.position.z = 0.0156;
    pupil.scale.set(1, 1, 0.5);
    gaze.add(pupil);

    // Lid: Kugelkappe über dem Auge, dreht beim Blinzeln nach vorn
    const lid = new THREE.Mesh(
      new THREE.SphereGeometry(0.0182, 14, 8, 0, TAU, 0, Math.PI * 0.55),
      lidMat
    );
    lid.scale.set(1.02, 0.98, 0.9);
    const lidPivot = new THREE.Group();
    lidPivot.position.copy(eye.position);
    lidPivot.add(lid);
    lid.position.set(0, 0, 0);
    headPivot.add(lidPivot);

    eyes.push({ eye, gaze, lidPivot, side });
  }

  /* --------------------------------------------------------- Brauen */
  const browBag = new PartBag();
  for (const s of [-1, 1]) {
    browBag.add(boxGeo(0.05, 0.0085, 0.012), browMat, [s * 0.047, 0.148, 0.1], [0, 0, s * 0.1]);
  }
  const brows = new THREE.Group();
  headPivot.add(brows);
  browBag.flush(brows);

  /* ----------------------------------------------------- Unterkiefer */
  const jaw = new THREE.Group();
  jaw.position.set(0, 0.048, 0.03);
  headPivot.add(jaw);

  // Mundhöhle und Unterlippe hängen am Kiefer
  const cavity = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.014, 0.012), M.mouth());
  cavity.position.set(0, 0.008, 0.074);
  jaw.add(cavity);
  const lowerLip = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.009, 0.012), lipMat);
  lowerLip.position.set(0, 0.006, 0.078);
  jaw.add(lowerLip);

  // Oberlippe bleibt am Kopf
  const lipMesh = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.008, 0.012), lipMat);
  lipMesh.position.set(0, 0.064, 0.107);
  headPivot.add(lipMesh);

  return { headPivot, eyes, brows, jaw, lowerLip, lipMesh, skinMat };
}

/* ------------------------------------------------------------- Figur */
function buildPerson(cfg, M) {
  const {
    skin = 0xe0b493,
    hair = 0x1a1410,
    suit = 0x14100f,
    shirt = 0xe8e2d2,
    accent = 0x8d1f2c,
    dress = null,
    hat = false,
    vest = false,
    bowTie = true,
    pearls = false,
    lapels = true,
    haarStyle = 'short',
  } = cfg;

  const suitMat = M.suit(suit);
  const shirtMat = M.shirt(shirt);
  const accentMat = M.accent(accent);
  const dressMat = dress ? M.silk(dress) : suitMat;
  const shoeMat = M.leather(0x0b0a09);
  const skinMat = M.skin(skin);

  const group = new THREE.Group();

  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.92), surfaces().shadow);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.014;
  group.add(shadow);

  /* ---------------------------------------------------------- Beine */
  const lower = new THREE.Group();
  group.add(lower);

  const legL = new THREE.Group();
  const legR = new THREE.Group();
  const legLen = 0.42;
  for (const [pivot, side] of [[legL, -1], [legR, 1]]) {
    pivot.position.set(side * 0.085, 0.9, 0);
    lower.add(pivot);
    const bag = new PartBag();
    bag.add(capsuleGeo(0.068, legLen), dress ? skinMat : suitMat, [0, -legLen / 2 - 0.06, 0]);
    bag.add(boxGeo(0.11, 0.06, 0.24), shoeMat, [0, -0.98, 0.035]);
    bag.flush(pivot);
  }

  if (dress) {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 0.92, 18, 1, true), dressMat);
    skirt.position.y = 0.56;
    lower.add(skirt);
    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.012, 6, 28), accentMat);
    hem.rotation.x = Math.PI / 2;
    hem.position.y = 0.1;
    lower.add(hem);
    for (const [pivot, side] of [[legL, -1], [legR, 1]]) {
      pivot.visible = false;
      const heel = new THREE.Mesh(boxGeo(0.07, 0.05, 0.16), shoeMat);
      heel.position.set(side * 0.08, 0.03, 0.03);
      lower.add(heel);
    }
  }
  /* -------------------------------------------------------- Oberkörper */
  const upper = new THREE.Group();
  group.add(upper);

  const upperBag = new PartBag();
  upperBag.add(boxGeo(0.3, 0.18, 0.21), dress ? dressMat : suitMat, [0, 0.94, 0]);
  upperBag.add(new THREE.CapsuleGeometry(0.165, 0.34, 3, 12), dress ? dressMat : suitMat, [0, 1.24, 0], [0, 0, 0], [1, 1, 0.72]);
  upperBag.add(new THREE.CylinderGeometry(0.05, 0.058, 0.11, 10), skinMat, [0, 1.5, 0]);

  if (!dress) {
    // Hemdbrust
    upperBag.add(boxGeo(0.135, 0.4, 0.022), shirtMat, [0, 1.26, 0.136]);
    // Knopfleiste und Kragen
    upperBag.add(boxGeo(0.016, 0.36, 0.012), shirtMat, [0.0, 1.26, 0.15]);
    upperBag.add(boxGeo(0.09, 0.03, 0.09), shirtMat, [0, 1.455, 0.05]);
    if (lapels) {
      for (const s of [-1, 1]) {
        upperBag.add(boxGeo(0.078, 0.34, 0.024), suitMat, [s * 0.09, 1.25, 0.146], [0, 0, s * 0.16]);
      }
    }
    if (vest) {
      // Weste über dem Hemd, mit Knopfreihe
      upperBag.add(boxGeo(0.17, 0.42, 0.03), suitMat, [0, 1.19, 0.148]);
      for (let i = 0; i < 4; i++) {
        upperBag.add(new THREE.SphereGeometry(0.0075, 8, 6), M.gold(0xd9b164), [0, 1.35 - i * 0.075, 0.168]);
      }
      upperBag.add(boxGeo(0.2, 0.06, 0.02), accentMat, [0, 1.085, 0.152]);
    }
    if (bowTie) {
      const knot = boxGeo(0.052, 0.046, 0.03);
      upperBag.add(knot, accentMat, [0, 1.44, 0.147]);
      for (const s of [-1, 1]) {
        upperBag.add(boxGeo(0.058, 0.042, 0.022), accentMat, [s * 0.052, 1.44, 0.147], [0, 0, s * 0.2]);
      }
    }
  }

  if (pearls) {
    upperBag.add(new THREE.TorusGeometry(0.062, 0.008, 6, 22), M.accent(0xf2e6c8), [0, 1.46, 0], [Math.PI / 2, 0, 0]);
  }
  upperBag.flush(upper);

  /* ---------------------------------------------------------- Kopf */
  const head = buildHead(upper, { ...cfg, skin, hair }, M);

  /* ---------------------------------------------------------- Arme */
  const armLen = 0.3;
  const sleeveMat = dress ? skinMat : suitMat;
  const armL = new THREE.Group();
  const armR = new THREE.Group();
  for (const [pivot, side] of [[armL, -1], [armR, 1]]) {
    pivot.position.set(side * 0.198, 1.395, 0);
    const bag = new PartBag();
    bag.add(new THREE.SphereGeometry(0.062, 10, 8), sleeveMat, [0, -0.02, 0], [0, 0, 0], [1, 0.9, 0.9]);
    bag.add(capsuleGeo(0.052, armLen), sleeveMat, [0, -armLen / 2 - 0.055, 0]);
    bag.add(capsuleGeo(0.046, 0.24), dress ? skinMat : sleeveMat, [0, -armLen - 0.17, 0]);
    // Manschette
    if (!dress) bag.add(new THREE.CylinderGeometry(0.05, 0.05, 0.026, 10), shirtMat, [0, -armLen - 0.29, 0]);
    bag.add(new THREE.SphereGeometry(0.048, 10, 8), skinMat, [0, -armLen - 0.345, 0], [0, 0, 0], [0.9, 1.1, 0.7]);
    bag.flush(pivot);
    pivot.rotation.x = 0.06;
    upper.add(pivot);
  }

  return {
    group,
    upper,
    headPivot: head.headPivot,
    eyes: head.eyes,
    brows: head.brows,
    jaw: head.jaw,
    lowerLip: head.lowerLip,
    lipMesh: head.lipMesh,
    armL,
    armR,
    legL,
    legR,
    skinMat,
  };
}

/* ------------------------------------------------------------ Requisiten */
function addProp(kind, person, M) {
  const { armR, armL } = person;
  const gold = M.gold();
  const glassMat = M.glass();

  if (kind === 'tray') {
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.012, 22), gold);
    tray.position.set(0, -0.62, 0.09);
    armL.add(tray);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.026, 0.1, 12), glassMat);
    glass.position.set(0.02, -0.55, 0.12);
    armL.add(glass);
    armL.rotation.x = -0.5;
  } else if (kind === 'glass') {
    const tumbler = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.032, 0.11, 12), glassMat);
    tumbler.position.set(0, -0.63, 0.02);
    armR.add(tumbler);
    const whisky = new THREE.Mesh(
      new THREE.CylinderGeometry(0.031, 0.029, 0.045, 12),
      new THREE.MeshPhysicalMaterial({ color: 0x8a4a12, transparent: true, opacity: 0.85, roughness: 0.2, clearcoat: 1 })
    );
    whisky.position.set(0, -0.66, 0.02);
    armR.add(whisky);
    armR.rotation.x = -0.75;
  } else if (kind === 'chips') {
    const chipMatA = M.accent(0x1f4f8a);
    const chipMatB = M.accent(0x8d1f2c);
    for (let i = 0; i < 3; i++) {
      const chip = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.009, 16), i === 1 ? chipMatA : chipMatB);
      chip.position.set(0, -0.6 - i * 0.011, 0.05);
      armR.add(chip);
    }
    armR.rotation.x = -0.55;
  } else if (kind === 'coin') {
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.006, 16), gold);
    coin.rotation.x = Math.PI / 2;
    coin.position.set(0, -0.64, 0.06);
    armR.add(coin);
    armR.rotation.x = -0.9;
  } else if (kind === 'clutch') {
    const bag = new THREE.Mesh(boxGeo(0.16, 0.1, 0.05), M.leather(0x1b1512));
    bag.position.set(0, -0.62, 0.06);
    armR.add(bag);
    armR.rotation.x = -0.35;
  } else if (kind === 'cane') {
    const cane = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.95, 8), M.leather(0x120e0b));
    cane.position.set(0.02, -0.5, 0.12);
    armR.add(cane);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 8), gold);
    knob.position.set(0.02, -0.02, 0.12);
    armR.add(knob);
    armR.rotation.x = -0.12;
  }
  return person.group;
}

/* ------------------------------------------------------------ Figuren */
const PEOPLE = [
  {
    id: 'barkeeper',
    name: 'Luca',
    at: [0, -13.05],
    facing: 0,
    look: {
      skin: 0xc98f6a,
      hair: 0x120d0a,
      suit: 0x171413,
      shirt: 0xf2eee2,
      accent: 0x5d1420,
      vest: true,
      lapels: false,
      haarStyle: 'short',
      eyes: 0x3a2a1a,
    },
    prop: 'tray',
    lines: [
      'Was darf ich Ihnen bringen? Der Champagner ist kalt, alles andere ist Verhandlungssache.',
      'Die Bar ist der einzige Ort hier, an dem man mit klarem Kopf verliert.',
      'Ein Drink beruhigt die Nerven — und leert die Brieftasche langsamer als der Roulettetisch.',
    ],
    react: 'Zweimal derselbe Wunsch? Sie haben entweder Durst oder einen Plan. Beides zahlt sich hier aus.',
  },
  {
    id: 'roulette-gast',
    name: 'Herr Brandner',
    at: [3.05, 3.95],
    facing: -2.4,
    look: {
      skin: 0xe6bfa0,
      hair: 0x2b2119,
      suit: 0x10100f,
      shirt: 0xefe9d8,
      accent: 0x2d4f6b,
      haarStyle: 'short',
      eyes: 0x3d4b52,
    },
    prop: 'chips',
    lines: [
      'Rot ist eine Farbe, mein Freund. Rot ist ein Versprechen. Rot ist meistens falsch.',
      'Ich setze nie auf Zahlen. Zahlen haben mich nie gemocht.',
      'Der Kessel hat kein Gedächtnis. Ich leider schon.',
    ],
    react: 'Sie stehen noch hier? Dann setzen Sie doch endlich — das Warten kostet mehr als das Verlieren.',
  },
  {
    id: 'smoking',
    name: 'Viktor',
    at: [-2.2, 10.8],
    facing: 2.8,
    look: {
      skin: 0xd8ab8b,
      hair: 0x3a2d22,
      suit: 0x0d0c0b,
      shirt: 0xeae4d4,
      accent: 0x7d1a24,
      haarStyle: 'short',
      eyes: 0x2e3b31,
    },
    prop: 'glass',
    patrol: [
      [-2.2, 10.8],
      [-3.9, 8.6],
      [-2.1, 7.1],
      [-0.4, 8.9],
    ],
    speed: 0.52,
    lines: [
      'Der Saal hat zwei Sorten Gäste: die, die gehen, wenn sie gewinnen, und die, die bleiben.',
      'Ich kenne den Barkeeper, den Croupier und den Portier. Das ist teurer, als es klingt.',
      'Man verliert hier nicht gegen das Haus. Man verliert gegen die Uhr.',
    ],
    react: 'Wenn Sie etwas wissen wollen, fragen Sie nicht mich. Fragen Sie die Tür hinten links.',
  },
  {
    id: 'graefin',
    name: 'Gräfin Ilse',
    at: [-8.8, -8.0],
    facing: 0.9,
    look: {
      skin: 0xf0cdb4,
      hair: 0x4a1f18,
      suit: 0x2b0f16,
      shirt: 0xe9dcc4,
      accent: 0xd8b164,
      dress: 0x123a2d,
      pearls: true,
      bowTie: false,
      lapels: false,
      haarStyle: 'bun',
      lips: 0xa8303a,
      eyes: 0x4b6b3a,
    },
    prop: 'clutch',
    lines: [
      'Gold ist keine Farbe, Schätzchen. Gold ist eine Temperatur.',
      'Ich spiele hier seit dreißig Jahren. Das Rad dreht sich, ich nicht.',
      'Mein Mann sagt, ich sei abergläubisch. Mein Mann setzt auf Schwarz.',
    ],
    react: 'Kommen Sie nach Mitternacht wieder. Dann ist das Rad ehrlicher — oder ich bin es.',
  },
  {
    id: 'automat',
    name: 'Toni',
    at: [12.9, -6.7],
    facing: 3.0,
    look: {
      skin: 0xa9704b,
      hair: 0x14100c,
      suit: 0x232a30,
      shirt: 0xdcd3bd,
      accent: 0x3f6b53,
      bowTie: false,
      haarStyle: 'short',
      eyes: 0x2b1c12,
    },
    prop: 'coin',
    lines: [
      'Dieser Automat hat mir letzte Woche dreihundert Euro gegeben. Ich nenne ihn „Chef".',
      'Fünf Linien. Ich sehe immer nur die, die ich nicht getroffen habe.',
      'Ein Hebel, ein Klick, ein Moment Hoffnung. Das ist billiger als jeder Therapeut.',
    ],
    react: 'Psst. Wenn er kalt ist, kommt gleich was. Das ist keine Statistik, das ist Gefühl.',
  },
  {
    id: 'konsul',
    name: 'Der Konsul',
    at: [-10.75, 7.15],
    facing: 1.4,
    look: {
      skin: 0xd3a583,
      hair: 0x1b1611,
      suit: 0x0f1113,
      shirt: 0xcfc7b4,
      accent: 0x33302a,
      hat: true,
      bowTie: false,
      lapels: false,
      haarStyle: 'short',
      eyes: 0x4a4a44,
    },
    prop: 'cane',
    patrol: [
      [-10.75, 7.15],
      [-9.2, 8.5],
      [-7.9, 9.8],
      [-9.6, 10.6],
    ],
    speed: 0.4,
    lines: [
      'Die Tür dort ist für Personal. Und für Gäste, die Personal bezahlen können.',
      'Ich bin nur ein Gast. Ein Gast mit einem sehr guten Gedächtnis.',
      'Man sagt, hinten links wird nicht Roulette gespielt, sondern Zukunft.',
    ],
    react: 'Fragen Sie nicht nach dem Einsatz. Fragen Sie, ob Sie ihn sich leisten können.',
  },
];

/* --------------------------------------------------------------- Build */
export function buildNpcs(scene) {
  const M = materials();
  const list = [];
  const root = new THREE.Group();
  root.name = 'npcs';
  scene.add(root);

  for (const cfg of PEOPLE) {
    const person = buildPerson(cfg.look, M);
    addProp(cfg.prop, person, M);

    const g = person.group;
    const baseArmL = person.armL.rotation.x;
    const baseArmR = person.armR.rotation.x;
    g.position.set(cfg.at[0], 0, cfg.at[1]);
    g.rotation.y = cfg.facing ?? 0;
    root.add(g);

    const state = {
      seed: Math.random() * 10,
      headTarget: 0,
      headNow: 0,
      nextHead: 1 + Math.random() * 3,
      waypoint: 0,
      pause: 0,
      walking: false,
      lineIndex: Math.floor(Math.random() * cfg.lines.length),
      /* Gesicht */
      blink: 0,
      nextBlink: 1.5 + Math.random() * 4,
      gazeX: 0,
      gazeY: 0,
      gazeTX: 0,
      gazeTY: 0,
      nextSaccade: 0.6 + Math.random() * 2,
      browLift: 0,
      nextBrow: 3 + Math.random() * 6,
      talk: 0,
      nod: 0,
      nextNod: 5 + Math.random() * 9,
      lookAtPoint: null,
    };

    const npc = {
      id: cfg.id,
      name: cfg.name,
      group: g,
      pos: g.position,
      radius: 1.7,

      /** Sprechanimation für ~2,5 s starten. */
      say() {
        state.talk = 2.5;
        state.nod = 0.9;
      },

      /** Dauerhaft auf einen Punkt schauen (z. B. die Spielfigur). */
      lookAt(point) {
        state.lookAtPoint = point ? new THREE.Vector3(point.x, point.y ?? 1.5, point.z) : null;
      },

      update(dt, t, playerPos) {
        const s = state;
        const dts = Math.min(dt, 0.06);

        /* ------- Patrouille */
        let moving = false;
        if (cfg.patrol) {
          if (s.pause > 0) {
            s.pause -= dts;
          } else {
            const wp = cfg.patrol[s.waypoint];
            const dx = wp[0] - g.position.x;
            const dz = wp[1] - g.position.z;
            const dist = Math.hypot(dx, dz);
            if (dist < 0.12) {
              s.pause = 1.6 + Math.random() * 3.2;
              s.waypoint = (s.waypoint + 1) % cfg.patrol.length;
            } else {
              const step = Math.min(dist, (cfg.speed ?? 0.5) * dts);
              g.position.x += (dx / dist) * step;
              g.position.z += (dz / dist) * step;
              const want = Math.atan2(dx, dz);
              g.rotation.y += angleDelta(g.rotation.y, want) * Math.min(1, dts * 3.2);
              moving = true;
            }
          }
        }
        s.walking = moving;

        /* ------- Atmung, Stand, Arme */
        const breath = Math.sin(t * 1.15 + s.seed);
        person.upper.position.y = breath * 0.006;
        person.upper.rotation.z = Math.sin(t * 0.42 + s.seed) * 0.012;

        const stride = moving ? Math.sin(t * 5.2 + s.seed) : 0;
        if (person.legL && person.legL.visible) {
          person.legL.rotation.x = stride * 0.42;
          person.legR.rotation.x = -stride * 0.42;
        }
        if (!cfg.prop || cfg.prop === 'clutch') {
          person.armL.rotation.x = baseArmL + (moving ? -stride * 0.3 : Math.sin(t * 0.8 + s.seed) * 0.03);
        } else {
          person.armL.rotation.x = baseArmL + Math.sin(t * 0.8 + s.seed) * 0.02;
        }
        if (cfg.prop !== 'glass' && cfg.prop !== 'chips' && cfg.prop !== 'coin' && cfg.prop !== 'cane') {
          person.armR.rotation.x = baseArmR + (moving ? stride * 0.26 : Math.sin(t * 0.8 + s.seed + 1.5) * 0.025);
        }

        /* ------- Blick: Spieler oder Wanderblick */
        let headWant = 0;
        let bodyWant = 0;
        const target = playerPos || s.lookAtPoint;
        let watching = false;
        if (target) {
          const dx = target.x - g.position.x;
          const dz = target.z - g.position.z;
          const d = Math.hypot(dx, dz);
          if (d < 4.2 && d > 0.001) {
            watching = true;
            let want = angleDelta(g.rotation.y, Math.atan2(dx, dz));
            want = clamp(want, -70 * DEG, 70 * DEG);
            headWant = want * 0.78;
            bodyWant = want * 0.22;
          }
        }
        if (!watching) {
          s.nextHead -= dts;
          if (s.nextHead <= 0) {
            s.nextHead = 2.5 + Math.random() * 5;
            s.headTarget = (Math.random() - 0.5) * (moving ? 0.3 : 0.9);
          }
          s.headNow += (s.headTarget - s.headNow) * Math.min(1, dts * 2.2);
          headWant = s.headNow;
        }
        person.headPivot.rotation.y += (headWant - person.headPivot.rotation.y) * Math.min(1, dts * 4.2);
        person.upper.rotation.y += (bodyWant - person.upper.rotation.y) * Math.min(1, dts * 2.4);

        /* ------- Nicken */
        s.nextNod -= dts;
        if (s.nextNod <= 0) {
          s.nextNod = 7 + Math.random() * 12;
          s.nod = 0.8;
        }
        let nod = 0;
        if (s.nod > 0) {
          s.nod = Math.max(0, s.nod - dts);
          nod = Math.sin((0.8 - s.nod) * Math.PI * 2.6) * 0.06 * Math.min(1, s.nod * 3);
        }
        person.headPivot.rotation.x =
          Math.sin(t * 0.6 + s.seed) * 0.025 + (breath * 0.5) * 0.02 + nod;

        /* ------- Blinzeln */
        s.nextBlink -= dts;
        if (s.nextBlink <= 0) {
          s.nextBlink = 2 + Math.random() * 4;
          s.blink = 0.12;
        }
        let lid = 0;
        if (s.blink > 0) {
          s.blink = Math.max(0, s.blink - dts);
          // 0 → zu → 0 in 120 ms, mit kurzem Halten
          const p = 1 - s.blink / 0.12;
          lid = p < 0.45 ? p / 0.45 : 1 - (p - 0.45) / 0.55;
        }
        for (const e of person.eyes) {
          e.lidPivot.rotation.x = -0.78 + lid * 2.55;
        }

        /* ------- Sakkaden */
        s.nextSaccade -= dts;
        if (s.nextSaccade <= 0) {
          s.nextSaccade = 1 + Math.random() * 2.2;
          s.gazeTX = (Math.random() - 0.5) * 0.006;
          s.gazeTY = (Math.random() - 0.5) * 0.004;
        }
        s.gazeX += (s.gazeTX - s.gazeX) * Math.min(1, dts * 14);
        s.gazeY += (s.gazeTY - s.gazeY) * Math.min(1, dts * 14);
        for (const e of person.eyes) {
          e.gaze.position.x = s.gazeX;
          e.gaze.position.y = s.gazeY;
        }

        /* ------- Brauen */
        s.nextBrow -= dts;
        if (s.nextBrow <= 0) {
          s.nextBrow = 3 + Math.random() * 7;
          s.browLift = (Math.random() - 0.45) * 0.05;
        }
        const browTarget = s.browLift + (s.talk > 0 ? 0.045 : 0) + Math.sin(t * 0.7 + s.seed) * 0.008;
        person.brows.position.y += (browTarget - person.brows.position.y) * Math.min(1, dts * 8);

        /* ------- Sprechen */
        if (s.talk > 0) {
          s.talk = Math.max(0, s.talk - dts);
          const env = Math.min(1, s.talk * 2.2) * Math.min(1, (2.5 - s.talk) * 4);
          const open = (0.5 + 0.5 * Math.sin(t * 17.5 + s.seed * 3)) * env;
          person.jaw.rotation.x = open * 0.22;
          person.jaw.position.y = 0.048 - open * 0.004;
          person.lowerLip.scale.y = 1 + open * 0.4;
          person.headPivot.rotation.z = Math.sin(t * 6.5 + s.seed) * 0.012 * env;
        } else {
          person.jaw.rotation.x += (0 - person.jaw.rotation.x) * Math.min(1, dts * 10);
          person.jaw.position.y += (0.048 - person.jaw.position.y) * Math.min(1, dts * 10);
          person.lowerLip.scale.y += (1 - person.lowerLip.scale.y) * Math.min(1, dts * 10);
          person.headPivot.rotation.z += (0 - person.headPivot.rotation.z) * Math.min(1, dts * 6);
        }
      },

      line() {
        const l = cfg.lines[state.lineIndex % cfg.lines.length];
        state.lineIndex++;
        npc.say();
        return l;
      },
      react() {
        npc.say();
        return cfg.react;
      },
    };

    list.push(npc);
  }

  return {
    list,
    update(dt, t, playerPos) {
      for (const n of list) n.update(dt, t, playerPos);
    },
  };
}
