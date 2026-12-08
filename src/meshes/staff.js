import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { fabric, skin as skinTexture, canvas, tex } from '../tex.js';

/* ------------------------------------------------------------------
   Laufendes Personal: Croupiers am Tisch, zwei Kellner auf Runden,
   Security auf Patrouille und eine Hostess am Eingang.

   Aufbau wie in npcs.js, aber bewusst schlanker: pro Figur werden die
   statischen Teile je Material zu einer Geometrie verschmolzen, die
   Gesichter haben nur das Nötigste (Augen, Brauen, Mund), und es gibt
   keine zusätzlichen Lichter oder Echtzeitschatten. Sieben Figuren
   ergeben zusammen rund 15 000 Dreiecke (etwa 2 100 pro Figur), ein
   einzelnes Kopfteil bleibt jeweils unter 150.

   Bewegung läuft über Wegpunkte mit Haltenzeiten. Die Wege sind so
   gelegt, dass sie keinen Tisch, keine Bar und keinen Automaten
   schneiden (siehe TABLES-Kommentar bei den Wegen).
------------------------------------------------------------------- */

const TAU = Math.PI * 2;
const DEG = Math.PI / 180;

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

function angleDelta(from, to) {
  let d = (to - from) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
}

const HEX = (n) => '#' + (n >>> 0).toString(16).padStart(6, '0');

/* ---------------------------------------------------------- Materialien */
const MATS = new Map();

function cached(key, build) {
  let m = MATS.get(key);
  if (!m) {
    m = build();
    m.name = key;
    MATS.set(key, m);
  }
  return m;
}

/** Anzugstoff: prozedurale Köperbindung aus tex.js, Farbe im Albedo. */
function cloth(hex) {
  return cached('cloth:' + hex, () => {
    const f = fabric([3, 3], HEX(hex));
    return new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: f.map,
      normalMap: f.normal ?? null,
      normalScale: new THREE.Vector2(0.6, 0.6),
      roughness: 0.74,
      metalness: 0.03,
      sheen: 0.34,
      sheenColor: new THREE.Color(0x8f97a4),
      sheenRoughness: 0.78,
      clearcoat: 0.06,
      clearcoatRoughness: 0.8,
      envMapIntensity: 0.7,
    });
  });
}

/** Haut mit Poren und warmem Sheen — gleiche Anmutung wie die Gäste. */
function skinMat(hex) {
  return cached('skin:' + hex, () => {
    const s = skinTexture([1, 1], HEX(hex));
    return new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: s.map,
      normalMap: s.normal ?? null,
      normalScale: new THREE.Vector2(0.3, 0.3),
      roughness: 0.56,
      metalness: 0,
      clearcoat: 0.14,
      clearcoatRoughness: 0.62,
      sheen: 0.5,
      sheenColor: new THREE.Color(0xff9478),
      sheenRoughness: 0.9,
      envMapIntensity: 0.55,
    });
  });
}

function plain(hex, rough = 0.5, metal = 0) {
  return cached(`plain:${hex}:${rough}:${metal}`, () =>
    new THREE.MeshStandardMaterial({
      color: hex,
      roughness: rough,
      metalness: metal,
      envMapIntensity: 0.8,
    })
  );
}

function hair(hex) {
  return cached('hair:' + hex, () =>
    new THREE.MeshPhysicalMaterial({
      color: hex,
      roughness: 0.44,
      metalness: 0.05,
      sheen: 0.85,
      sheenColor: new THREE.Color(0x9a8b74),
      sheenRoughness: 0.5,
      clearcoat: 0.18,
      clearcoatRoughness: 0.42,
      envMapIntensity: 0.8,
    })
  );
}

function glassMat() {
  return cached('glass', () =>
    new THREE.MeshPhysicalMaterial({
      color: 0xe4ece6,
      roughness: 0.06,
      metalness: 0,
      transparent: true,
      opacity: 0.4,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      depthWrite: false,
    })
  );
}

function goldMat() {
  return cached('gold', () =>
    new THREE.MeshStandardMaterial({ color: 0xd9b164, metalness: 1, roughness: 0.26, envMapIntensity: 1.2 })
  );
}

let SHADOW = null;
function shadowMat() {
  if (SHADOW) return SHADOW;
  const S = 128;
  const cv = canvas(S, S);
  const c = cv.getContext('2d');
  const g = c.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(0,0,0,0.62)');
  g.addColorStop(0.48, 'rgba(0,0,0,0.32)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, S, S);
  SHADOW = new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, depthWrite: false, opacity: 0.85 });
  return SHADOW;
}

/* ------------------------------------------------ Geometrie-Sammler */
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
    for (const name of Object.keys(g.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
    }
    let entry = this.map.get(material.uuid);
    if (!entry) {
      entry = { material, geos: [] };
      this.map.set(material.uuid, entry);
    }
    entry.geos.push(g);
  }

  flush(parent) {
    for (const { material, geos } of this.map.values()) {
      let geometry = geos[0];
      if (geos.length > 1) {
        geometry = mergeGeometries(geos, false) || geos[0];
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

const capsule = (r, len) => new THREE.CapsuleGeometry(r, len, 3, 8);
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

/* ---------------------------------------------------------------- Figur */
/**
 * Baut eine Figur im Stil der Saalgäste.
 * Gibt die beweglichen Teile zurück, damit die Rollenanimation sie führt.
 */
function buildFigure(cfg) {
  const c = cfg.colors ?? {};
  const suitMat = cloth(c.suit ?? 0x16171b);
  const shirtMat = cloth(c.shirt ?? 0xf0ebdd);
  const accentMat = cloth(c.accent ?? 0x141414);
  const skinM = skinMat(c.skin ?? 0xe0b493);
  const hairM = hair(c.hair ?? 0x1a1410);
  const shoeMat = plain(0x0b0a09, 0.34, 0.12);

  const group = new THREE.Group();
  if (cfg.broad) group.scale.x = 1.1;

  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.95), shadowMat());
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.014;
  group.add(shadow);

  /* ------------------------------------------------------------ Beine */
  const lower = new THREE.Group();
  group.add(lower);

  const legL = new THREE.Group();
  const legR = new THREE.Group();
  for (const [pivot, side] of [
    [legL, -1],
    [legR, 1],
  ]) {
    pivot.position.set(side * 0.086, 0.9, 0);
    const bag = new PartBag();
    bag.add(capsule(0.068, 0.7), suitMat, [0, -0.44, 0]);
    bag.add(box(0.108, 0.058, 0.235), shoeMat, [0, -0.87, 0.036]);
    bag.flush(pivot);
    lower.add(pivot);
  }

  if (cfg.skirt) {
    const skirtMat = cloth(cfg.skirt);
    const skirt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.155, 0.3, 0.86, 16, 1, true),
      skirtMat
    );
    skirt.position.y = 0.62;
    lower.add(skirt);
    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.011, 6, 24), accentMat);
    hem.rotation.x = Math.PI / 2;
    hem.position.y = 0.19;
    lower.add(hem);
  }

  /* ------------------------------------------------------- Oberkörper */
  const upper = new THREE.Group();
  group.add(upper);

  const body = new PartBag();
  body.add(box(0.3, 0.18, 0.21), suitMat, [0, 0.94, 0]);
  body.add(capsule(0.163, 0.34), suitMat, [0, 1.24, 0], [0, 0, 0], [1, 1, 0.72]);
  body.add(new THREE.CylinderGeometry(0.049, 0.057, 0.11, 10), skinM, [0, 1.5, 0]);
  // Hemdbrust, Knopfleiste, Kragen
  body.add(box(0.134, 0.39, 0.022), shirtMat, [0, 1.26, 0.134]);
  body.add(box(0.015, 0.35, 0.011), shirtMat, [0, 1.26, 0.148]);
  body.add(box(0.088, 0.03, 0.088), shirtMat, [0, 1.452, 0.05]);

  if (cfg.vest) {
    const vestMat = cloth(cfg.vest === true ? 0xece7db : cfg.vest);
    body.add(box(0.168, 0.42, 0.03), vestMat, [0, 1.19, 0.146]);
    for (let i = 0; i < 3; i++) {
      body.add(new THREE.SphereGeometry(0.0075, 6, 5), goldMat(), [0, 1.33 - i * 0.075, 0.166]);
    }
  }

  if (cfg.bowTie) {
    body.add(box(0.05, 0.044, 0.03), accentMat, [0, 1.437, 0.145]);
    for (const s of [-1, 1]) {
      body.add(box(0.055, 0.04, 0.022), accentMat, [s * 0.05, 1.437, 0.145], [0, 0, s * 0.2]);
    }
  }

  if (cfg.lapels) {
    for (const s of [-1, 1]) {
      body.add(box(0.076, 0.32, 0.024), suitMat, [s * 0.088, 1.25, 0.144], [0, 0, s * 0.16]);
    }
  }

  if (cfg.badge) {
    // Namensschild am Revers
    body.add(box(0.045, 0.016, 0.006), goldMat(), [0.06, 1.33, 0.152]);
  }

  body.flush(upper);

  /* ------------------------------------------------------------ Arme */
  const armLen = 0.29;
  const armL = new THREE.Group();
  const armR = new THREE.Group();
  for (const [pivot, side] of [
    [armL, -1],
    [armR, 1],
  ]) {
    pivot.position.set(side * 0.198, 1.392, 0);
    const bag = new PartBag();
    bag.add(new THREE.SphereGeometry(0.06, 8, 6), suitMat, [0, -0.018, 0], [0, 0, 0], [1, 0.9, 0.9]);
    bag.add(capsule(0.05, armLen), suitMat, [0, -armLen / 2 - 0.05, 0]);
    bag.add(new THREE.CylinderGeometry(0.049, 0.049, 0.024, 8), shirtMat, [0, -armLen - 0.27, 0]);
    bag.add(new THREE.SphereGeometry(0.046, 8, 6), skinM, [0, -armLen - 0.325, 0], [0, 0, 0], [0.9, 1.1, 0.7]);
    bag.flush(pivot);
    upper.add(pivot);
  }

  /* -------------------------------------------------------- Requisiten */
  if (cfg.prop === 'tray') {
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.011, 18), goldMat());
    tray.position.set(0, -0.6, 0.1);
    armL.add(tray);
    for (const dx of [-0.05, 0.06]) {
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.026, 0.095, 10), glassMat());
      glass.position.set(dx, -0.547, 0.11);
      armL.add(glass);
      const drink = new THREE.Mesh(
        new THREE.CylinderGeometry(0.026, 0.023, 0.05, 10),
        plain(0xc9762a, 0.12, 0.05)
      );
      drink.position.set(dx, -0.565, 0.11);
      armL.add(drink);
    }
  } else if (cfg.prop === 'cards') {
    const cards = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.02, 0.129), plain(0xf7f1e2, 0.6, 0));
    cards.position.set(0, -0.6, 0.06);
    armR.add(cards);
  } else if (cfg.prop === 'cup') {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.048, 0.095, 12), plain(0x2a1a12, 0.5, 0.02));
    cup.position.set(0, -0.62, 0.07);
    armR.add(cup);
    const lid = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 6, 0, TAU, 0, Math.PI / 2), goldMat());
    lid.position.set(0, -0.573, 0.07);
    armR.add(lid);
  } else if (cfg.prop === 'earpiece') {
    const ear = new THREE.Mesh(new THREE.TorusGeometry(0.021, 0.0045, 5, 10), plain(0x1b1b1b, 0.4, 0.3));
    ear.position.set(-0.1, 1.63, 0.02);
    ear.rotation.y = Math.PI / 2;
    upper.add(ear);
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.12, 5), plain(0x111111, 0.6, 0));
    cable.position.set(-0.098, 1.56, -0.01);
    upper.add(cable);
  }

  /* ------------------------------------------------------------ Kopf */
  const headPivot = new THREE.Group();
  headPivot.position.y = 1.565;
  upper.add(headPivot);

  const headBag = new PartBag();
  headBag.add(new THREE.SphereGeometry(0.115, 10, 8), skinM, [0, 0.1, 0], [0, 0, 0], [0.93, 1.06, 0.99]);
  headBag.add(new THREE.SphereGeometry(0.06, 8, 6), skinM, [0, 0.045, 0.05], [0, 0, 0], [1.05, 0.85, 0.95]);
  headBag.add(new THREE.ConeGeometry(0.018, 0.045, 6), skinM, [0, 0.092, 0.11], [Math.PI / 2, 0, 0]);
  for (const s of [-1, 1]) {
    headBag.add(new THREE.SphereGeometry(0.025, 6, 5), skinM, [s * 0.103, 0.095, -0.005], [0, 0, s * 0.2], [0.45, 1, 0.7]);
  }
  // Haarkappe (Teilkugel) — je nach Rolle kurz oder zurückgekämmt
  headBag.add(
    new THREE.SphereGeometry(0.118, 10, 6, 0, TAU, 0, Math.PI * 0.56),
    hairM,
    [0, 0.108, 0],
    [-0.06, 0, 0],
    [0.99, 1.02, 1]
  );
  if (cfg.hairStyle === 'bun') {
    headBag.add(new THREE.SphereGeometry(0.058, 8, 6), hairM, [0, 0.132, -0.1], [0, 0, 0], [1, 0.85, 0.9]);
  } else if (cfg.hairStyle === 'tied') {
    headBag.add(capsule(0.055, 0.16), hairM, [0, 0.02, -0.1], [0.12, 0, 0], [1, 1, 0.6]);
  }
  // Brauen
  for (const s of [-1, 1]) {
    headBag.add(box(0.048, 0.008, 0.012), hairM, [s * 0.046, 0.147, 0.098], [0, 0, s * 0.1]);
  }
  headBag.flush(headPivot);

  // Augen: Weiß + Iris, als Gruppe, damit Blinzeln nur skalieren muss
  const eyes = [];
  const whiteMat = plain(0xf4efe6, 0.18, 0);
  const irisMat = plain(0x2b2118, 0.12, 0.05);
  for (const side of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(side * 0.044, 0.113, 0.101);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.0155, 8, 6), whiteMat);
    ball.scale.set(1, 0.95, 0.8);
    eye.add(ball);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.0072, 7, 5), irisMat);
    iris.position.z = 0.0105;
    iris.scale.set(1, 1, 0.55);
    eye.add(iris);
    headPivot.add(eye);
    eyes.push(eye);
  }

  // Mund (nur ein dunkler Streifen, sprechen skaliert ihn)
  const mouth = new THREE.Mesh(box(0.036, 0.0075, 0.01), plain(0x32161a, 0.7, 0));
  mouth.position.set(0, 0.056, 0.106);
  headPivot.add(mouth);

  return { group, upper, headPivot, armL, armR, legL, legR, eyes, mouth };
}

/* --------------------------------------------------------------- Personal */
/*
  Tische und Hindernisse (Kollisionsflächen aus main.js):
    Roulette  x −2.7…2.7    z −1.0…4.2
    Blackjack x −8.3…−3.9   z −0.7…2.7
    Sic Bo    x  3.9…8.3    z −0.7…2.7
    Billard   x −7.1…−3.3   z −7.8…−5.0
    Bar       x −5.3…5.3    z −13.0…−11.5
    Automaten x  8.4…16.4   z −10.3…−8.9
  Alle Wege laufen mit mindestens 0,1 m Abstand um diese Flächen herum.
*/
const STAFF = [
  {
    id: 'croupier-roulette',
    name: 'Croupier am Kessel',
    role: 'croupier',
    task: 'wheel',
    at: [0, -0.62],
    facing: 0,
    radius: 2.2,
    colors: { suit: 0x14151a, shirt: 0xf2eee2, accent: 0x121212, hair: 0x1b1510, skin: 0xdcae8c },
    vest: true,
    bowTie: true,
    lapels: true,
    badge: true,
    hairStyle: 'short',
    lines: [
      'Meine Damen und Herren, die Einsätze bitte — das Rad wartet auf niemanden.',
      'Rien ne va plus. Ab jetzt gehört die Kugel nicht mehr Ihnen.',
      'Siebenunddreißig Fächer. Eines davon ist ehrlicher als der Rest.',
      'Der Kessel hat kein Gedächtnis. Das ist sein einziger Vorteil.',
    ],
  },
  {
    id: 'croupier-blackjack',
    name: 'Croupier am Blackjack',
    role: 'croupier',
    task: 'cards',
    at: [-6.1, -0.62],
    facing: 0,
    radius: 2.2,
    colors: { suit: 0x131419, shirt: 0xf0ece0, accent: 0x101010, hair: 0x241a12, skin: 0xc99772 },
    vest: true,
    bowTie: true,
    lapels: true,
    badge: true,
    hairStyle: 'short',
    prop: 'cards',
    lines: [
      'Karten, meine Damen und Herren. Sechzehn gegen eine Zehn — viel Glück.',
      'Der Dealer zieht bis siebzehn. Das ist keine Regel, das ist ein Versprechen.',
      'Split, Doppel, Versicherung — am Ende entscheidet eine Karte.',
      'Ich mische ehrlich. Das ist der langweiligste Teil meines Berufs.',
    ],
  },
  {
    id: 'croupier-dice',
    name: 'Croupier am Sic Bo',
    role: 'croupier',
    task: 'dice',
    at: [6.1, -0.62],
    facing: 0,
    radius: 2.2,
    colors: { suit: 0x12161a, shirt: 0xeee9dc, accent: 0x111111, hair: 0x191410, skin: 0xd7a684 },
    vest: true,
    bowTie: true,
    lapels: true,
    badge: true,
    hairStyle: 'short',
    prop: 'cup',
    lines: [
      'Drei Würfel, ein Wurf. Kleine Wette, große Entscheidung.',
      'Der Becher ist leer, das Feld ist voll — setzen Sie, bevor ich schüttle.',
      'Groß oder klein? Der Unterschied sind drei Augen und ein Herzinfarkt.',
      'Sic Bo heißt „sichere Würfel". Die Namensgebung war ein Werbetrick.',
    ],
  },
  {
    id: 'kellnerin',
    name: 'Kellnerin Mara',
    role: 'waiter',
    task: 'serve',
    at: [1.8, -10.4],
    facing: Math.PI,
    radius: 1.8,
    speed: 1.0,
    skirt: 0x15161c,
    colors: { suit: 0x1a1b22, shirt: 0xf3eee2, accent: 0x6a1420, hair: 0x3a2216, skin: 0xe9c3a2 },
    bowTie: false,
    lapels: true,
    hairStyle: 'tied',
    prop: 'tray',
    // Enger Gang zwischen Roulette (x ≤ 2,7) und Sic Bo (x ≥ 3,9) bei x = 3,3
    path: [
      [1.8, -10.4],
      [3.3, -2.2],
      [3.3, 4.3],
      [-4.4, 4.3],
      [7.2, 4.3],
      [9.6, 3.0],
      [9.6, -6.2],
      [1.8, -8.0],
    ],
    dwell: [2.8, 0, 2.6, 2.4, 2.4, 0, 0, 0],
    lines: [
      'Champagner, Whisky oder etwas, das nach einer guten Entscheidung aussieht?',
      'Am Roulette gehen die Gläser schnell leer. Ich habe aufgehört, das zu hinterfragen.',
      'Wenn Sie gewinnen, komme ich wieder. Wenn nicht, kenne ich den Weg zur Bar.',
      'Vorsicht, das Tablett ist schwerer als Ihre Verluste heute Abend.',
      'Die Bar schließt nie. Sie sollten sich trotzdem einen Zeitpunkt setzen.',
    ],
  },
  {
    id: 'kellner',
    name: 'Kellner Jonas',
    role: 'waiter',
    task: 'serve',
    at: [1.8, -10.4],
    facing: 0,
    radius: 1.8,
    speed: 0.92,
    colors: { suit: 0x191a20, shirt: 0xf1ece0, accent: 0x1d3a52, hair: 0x1a1511, skin: 0xcf9c74 },
    vest: true,
    bowTie: true,
    lapels: false,
    hairStyle: 'short',
    prop: 'tray',
    path: [
      [1.8, -10.4],
      [1.8, -6.4],
      [9.6, -6.2],
      [11.6, -7.8],
      [-2.4, -4.3],
      [-5.2, -4.4],
      [-3.0, -4.3],
      [1.8, -6.4],
    ],
    dwell: [2.4, 0, 0, 2.6, 0, 2.4, 0, 0],
    lines: [
      'An den Automaten wird nicht bedient — aber ich sehe, dass Sie es trotzdem versuchen.',
      'Am Billard trinkt man langsam. Am Roulette schnell. Ich passe mich an.',
      'Ein Wasser? Mutig. Die meisten bestellen erst nach dem dritten Verlust etwas Stärkeres.',
      'Ich laufe diese Runde seit vier Stunden. Sie ist immer noch die schönste im Saal.',
    ],
  },
  {
    id: 'security',
    name: 'Sicherheitsdienst · Herr Kroll',
    role: 'security',
    task: 'patrol',
    at: [-8, 11.2],
    facing: Math.PI / 2,
    radius: 2.1,
    broad: true,
    speed: 0.72,
    colors: { suit: 0x101520, shirt: 0x1b2028, accent: 0x0a0d12, hair: 0x120e0a, skin: 0xb9855f },
    vest: false,
    bowTie: false,
    lapels: false,
    hairStyle: 'short',
    prop: 'earpiece',
    path: [
      [-8, 11.2],
      [8, 11.2],
    ],
    dwell: [3.2, 3.2],
    lines: [
      'Der Saal ist ruhig. Das ändert sich meistens kurz nach Mitternacht.',
      'Wenn jemand zu oft gewinnt, ist das kein Glück. Das ist ein Gespräch.',
      'Ich stehe hier seit acht Jahren. Ich habe mehr Verluste gesehen als Ihre Bank.',
      'Bitte bleiben Sie hinter der Linie. Auch wenn Sie gerade gewinnen.',
      'Die Kameras sehen alles. Ich sehe den Rest.',
    ],
  },
  {
    id: 'hostess',
    name: 'Empfang · Claire',
    role: 'hostess',
    task: 'host',
    at: [6.8, 9.2],
    facing: Math.PI,
    radius: 1.9,
    colors: { suit: 0x3a1220, shirt: 0xf2ecdf, accent: 0xd8b164, hair: 0x2a1a12, skin: 0xf0cdb0 },
    vest: false,
    bowTie: false,
    lapels: true,
    badge: true,
    hairStyle: 'bun',
    lines: [
      'Willkommen im Royal. Darf ich Ihnen einen Tisch empfehlen?',
      'Die Bar ist links, das Glück ist überall und die Rechnung am Ende.',
      'Für die obere Galerie brauchen Sie nur die Treppe und ein wenig Geduld.',
      'Wenn Sie etwas brauchen: Ich bin hier. Fast immer.',
      'Ein guter Abend beginnt mit einem Platz, den man sich leisten kann.',
    ],
  },
];

/* ------------------------------------------------------------------ Build */
export function buildStaff(scene) {
  const root = new THREE.Group();
  root.name = 'staff';
  scene.add(root);

  const list = [];

  for (const cfg of STAFF) {
    const fig = buildFigure(cfg);
    const g = fig.group;
    g.position.set(cfg.at[0], 0, cfg.at[1]);
    g.rotation.y = cfg.facing ?? 0;
    root.add(g);

    const s = {
      seed: Math.random() * 10,
      wp: cfg.path ? 1 % cfg.path.length : 0,
      pause: 0,
      moving: false,
      stride: 0,
      blink: 0,
      nextBlink: 1.4 + Math.random() * 4,
      talk: 0,
      action: 0,
      nextAction: 2.5 + Math.random() * 4,
      headY: 0,
      headTY: 0,
      nextHead: 1 + Math.random() * 3,
      scan: 0,
      scanDir: 1,
      lineIndex: Math.floor(Math.random() * cfg.lines.length),
      baseArmL: fig.armL.rotation.x,
      baseArmR: fig.armR.rotation.x,
    };

    /** Sprechen: Kopf nicken, Mund öffnen, kurze Pause der Arme. */
    function say() {
      s.talk = 2.6;
    }

    function update(dt, t, playerPos) {
      const d = Math.min(dt, 0.06);

      /* ------------------------------------------------- Bewegung */
      let moving = false;
      if (cfg.path) {
        if (s.pause > 0) {
          s.pause -= d;
        } else {
          const target = cfg.path[s.wp];
          const dx = target[0] - g.position.x;
          const dz = target[1] - g.position.z;
          const dist = Math.hypot(dx, dz);
          if (dist < 0.12) {
            s.pause = (cfg.dwell && cfg.dwell[s.wp]) ?? 1.8;
            s.wp = (s.wp + 1) % cfg.path.length;
          } else {
            const step = Math.min(dist, (cfg.speed ?? 0.95) * d);
            g.position.x += (dx / dist) * step;
            g.position.z += (dz / dist) * step;
            g.rotation.y += angleDelta(g.rotation.y, Math.atan2(dx, dz)) * Math.min(1, d * 3.4);
            s.stride += d * (cfg.speed ?? 0.95) * 6.6;
            moving = true;
          }
        }
      }
      s.moving = moving;

      /* -------------------------------------------------- Grundpose */
      const breath = Math.sin(t * 1.12 + s.seed);
      const bob = moving ? Math.abs(Math.sin(s.stride)) * 0.022 : 0;
      fig.upper.position.y = breath * 0.006 + bob;
      fig.upper.rotation.z = Math.sin(t * 0.4 + s.seed) * 0.01;

      const swing = moving ? Math.sin(s.stride) * 0.4 : 0;
      fig.legL.rotation.x = swing;
      fig.legR.rotation.x = -swing;

      /* ----------------------------------------------------- Arme */
      const armL = fig.armL;
      const armR = fig.armR;

      switch (cfg.task) {
        case 'serve': {
          // Tablett vor dem Körper, leichte Schwankung beim Gehen
          armL.rotation.x = -1.16 + (moving ? Math.sin(s.stride) * 0.05 : Math.sin(t * 1.2 + s.seed) * 0.02);
          armL.rotation.z = 0.08;
          armR.rotation.x = s.baseArmR + (moving ? Math.sin(s.stride + Math.PI) * 0.26 : Math.sin(t * 1.1 + s.seed) * 0.03);
          break;
        }
        case 'patrol': {
          // Arme verschränkt, nur minimales Atmen
          armL.rotation.set(-1.18, 0, 0.92 + Math.sin(t * 0.9) * 0.012);
          armR.rotation.set(-1.18, 0, -0.92 - Math.sin(t * 0.9) * 0.012);
          break;
        }
        case 'host': {
          // Hände vor dem Bauch gefaltet
          armL.rotation.set(-0.42, 0, 0.3 + Math.sin(t * 0.8 + s.seed) * 0.01);
          armR.rotation.set(-0.42, 0, -0.3 - Math.sin(t * 0.8 + s.seed) * 0.01);
          break;
        }
        case 'wheel': {
          // Kugel werfen: alle paar Sekunden ein Schwung
          s.nextAction -= d;
          if (s.nextAction <= 0) {
            s.nextAction = 5.5 + Math.random() * 5;
            s.action = 1.1;
          }
          let throwArc = 0;
          if (s.action > 0) {
            s.action = Math.max(0, s.action - d);
            throwArc = Math.sin((1 - s.action / 1.1) * Math.PI);
          }
          armR.rotation.x = s.baseArmR - 0.2 - throwArc * 1.35;
          armR.rotation.z = -throwArc * 0.5;
          armL.rotation.x = s.baseArmL + Math.sin(t * 0.9 + s.seed) * 0.03;
          break;
        }
        case 'cards': {
          // Mischen: Hände heben sich abwechselnd
          const m = Math.sin(t * 2.3 + s.seed);
          armL.rotation.x = -0.72 + m * 0.14;
          armR.rotation.x = -0.72 - m * 0.14;
          break;
        }
        case 'dice': {
          // Becher schütteln
          const shake = Math.sin(t * 8.5);
          armR.rotation.x = -1.05 + shake * 0.16;
          armR.rotation.z = Math.sin(t * 8.5 + 1.1) * 0.18;
          armL.rotation.x = s.baseArmL + Math.sin(t * 0.7) * 0.02;
          break;
        }
        default: {
          armL.rotation.x = s.baseArmL + (moving ? -swing * 0.3 : Math.sin(t * 0.8 + s.seed) * 0.03);
          armR.rotation.x = s.baseArmR + (moving ? swing * 0.3 : Math.sin(t * 0.8 + s.seed + 1.4) * 0.03);
        }
      }

      /* ----------------------------------------------------- Blick */
      let headWant = 0;
      if (cfg.task === 'patrol' || cfg.task === 'host') {
        // Security scannt den Saal, die Hostess schaut zur Tür
        s.nextHead -= d;
        if (s.nextHead <= 0) {
          s.nextHead = 2.6 + Math.random() * 3.4;
          s.headTY = (Math.random() - 0.5) * 0.95;
        }
        s.headY += (s.headTY - s.headY) * Math.min(1, d * 1.8);
        headWant = s.headY;
      }

      if (playerPos) {
        const dx = playerPos.x - g.position.x;
        const dz = playerPos.z - g.position.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 4.4 && dist > 0.01) {
          let want = angleDelta(g.rotation.y, Math.atan2(dx, dz));
          want = clamp(want, -70 * DEG, 70 * DEG);
          headWant = want * 0.8;
        }
      }

      fig.headPivot.rotation.y += (headWant - fig.headPivot.rotation.y) * Math.min(1, d * 4);

      /* --------------------------------------------------- Sprechen */
      if (s.talk > 0) {
        s.talk = Math.max(0, s.talk - d);
        const env = Math.min(1, s.talk * 2) * Math.min(1, (2.6 - s.talk) * 4);
        const open = (0.5 + 0.5 * Math.sin(t * 16.5 + s.seed * 2)) * env;
        fig.mouth.scale.y = 1 + open * 3.4;
        fig.headPivot.rotation.x =
          Math.sin(t * 0.55 + s.seed) * 0.02 + Math.sin(t * 5.2 + s.seed) * 0.03 * env;
        fig.headPivot.rotation.z = Math.sin(t * 6 + s.seed) * 0.01 * env;
      } else {
        fig.mouth.scale.y += (1 - fig.mouth.scale.y) * Math.min(1, d * 10);
        fig.headPivot.rotation.x +=
          (Math.sin(t * 0.55 + s.seed) * 0.02 - fig.headPivot.rotation.x) * Math.min(1, d * 4);
        fig.headPivot.rotation.z += (0 - fig.headPivot.rotation.z) * Math.min(1, d * 5);
      }

      /* ------------------------------------------------- Blinzeln */
      s.nextBlink -= d;
      if (s.nextBlink <= 0) {
        s.nextBlink = 2.2 + Math.random() * 4.5;
        s.blink = 0.13;
      }
      let lid = 0;
      if (s.blink > 0) {
        s.blink = Math.max(0, s.blink - d);
        const p = 1 - s.blink / 0.13;
        lid = p < 0.45 ? p / 0.45 : 1 - (p - 0.45) / 0.55;
      }
      for (const eye of fig.eyes) eye.scale.y = 1 - lid * 0.92;
    }

    list.push({
      id: cfg.id,
      name: cfg.name,
      role: cfg.role,
      group: g,
      pos: g.position,
      radius: cfg.radius ?? 1.8,
      /** Wegpunkte der Runde (null bei festen Positionen). */
      path: cfg.path ?? null,
      say,
      update,
      line() {
        const line = cfg.lines[s.lineIndex % cfg.lines.length];
        s.lineIndex += 1;
        say();
        return line;
      },
    });
  }

  return {
    list,
    /** playerPos ist optional: dann schauen die Figuren den Spieler an. */
    update(dt, t, playerPos) {
      for (const n of list) n.update(dt, t, playerPos);
    },
  };
}
