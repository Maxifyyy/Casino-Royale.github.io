import * as THREE from 'three';
import { canvas, tex } from '../tex.js';

/* ------------------------------------------------------------------
   Saalgäste: sechs Figuren aus Primitiven, mit ruhiger Atmung,
   Gewichtsverlagerung, wanderndem Blick und zwei kleinen Patrouillen.
   Keine Bilddateien, keine zusätzlichen Lichter, keine echten Schatten
   (ein gemalter Bodenschatten genügt und kostet fast nichts).
------------------------------------------------------------------- */

const TAU = Math.PI * 2;

/* --------------------------------------------------------------- utils */
let shadowMaterial = null;
function shadowMat() {
  if (shadowMaterial) return shadowMaterial;
  const S = 128;
  const cv = canvas(S, S);
  const c = cv.getContext('2d');
  const g = c.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(0,0,0,0.62)');
  g.addColorStop(0.45, 'rgba(0,0,0,0.34)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, S, S);
  shadowMaterial = new THREE.MeshBasicMaterial({
    map: tex(cv),
    transparent: true,
    depthWrite: false,
    opacity: 0.85,
  });
  return shadowMaterial;
}

/** One material per colour/option combination, shared by all figures. */
function materialPool() {
  const cache = new Map();
  return (color, opts = {}) => {
    const key = `${color}|${JSON.stringify(opts)}`;
    const hit = cache.get(key);
    if (hit) return hit;
    const m = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.74,
      metalness: 0.03,
      envMapIntensity: 0.5,
      ...opts,
    });
    cache.set(key, m);
    return m;
  };
}

const capsule = (r, len, mat) => new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 3, 10), mat);

/* ------------------------------------------------------------- person */
/**
 * Builds a standing figure about 1.75 m tall, facing +Z.
 * Returns the group plus the pivots the animation needs.
 */
function buildPerson(cfg, mat) {
  const {
    skin = 0xe0b493,
    hair = 0x1a1410,
    suit = 0x14100f,
    shirt = 0xe8e2d2,
    accent = 0x8d1f2c,
    dress = null,
    hat = false,
    apron = false,
    bowTie = true,
    pearls = false,
    lapels = true,
    haarStyle = 'short',
  } = cfg;

  const skinMat = mat(skin, { roughness: 0.62 });
  const hairMat = mat(hair, { roughness: 0.55, metalness: 0.05 });
  const suitMat = mat(suit, { roughness: 0.54, metalness: 0.1, envMapIntensity: 0.95 });
  const shirtMat = mat(shirt, { roughness: 0.68 });
  const accentMat = mat(accent, { roughness: 0.5, metalness: 0.15 });
  const dressMat = dress ? mat(dress, { roughness: 0.48, metalness: 0.12 }) : suitMat;
  const shoeMat = mat(0x0b0a09, { roughness: 0.42, metalness: 0.18 });

  const group = new THREE.Group();

  /* the painted contact shadow keeps the figure on the floor */
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.92), shadowMat());
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.014;
  group.add(shadow);

  /* ---------------------------------------------------------- lower */
  const lower = new THREE.Group();
  group.add(lower);

  const legL = new THREE.Group();
  const legR = new THREE.Group();
  const legLen = 0.42;
  for (const [pivot, side] of [[legL, -1], [legR, 1]]) {
    pivot.position.set(side * 0.085, 0.9, 0);
    const leg = capsule(0.068, legLen, dress ? mat(skin, { roughness: 0.62 }) : suitMat);
    leg.position.y = -legLen / 2 - 0.06;
    pivot.add(leg);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.24), shoeMat);
    shoe.position.set(0, -0.98, 0.035);
    pivot.add(shoe);
    lower.add(pivot);
  }
  if (dress) {
    // evening gown: skirt replaces the legs, only the shoes peek out
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 0.92, 16, 1, true), dressMat);
    skirt.position.y = 0.56;
    lower.add(skirt);
    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.012, 6, 28), accentMat);
    hem.rotation.x = Math.PI / 2;
    hem.position.y = 0.1;
    lower.add(hem);
    for (const [pivot, side] of [[legL, -1], [legR, 1]]) {
      pivot.visible = false;
      const heel = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.16), shoeMat);
      heel.position.set(side * 0.08, 0.03, 0.03);
      lower.add(heel);
    }
  }

  /* ---------------------------------------------------------- upper */
  const upper = new THREE.Group();
  upper.position.y = 0.0;
  group.add(upper);

  const hips = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.18, 0.21), dress ? dressMat : suitMat);
  hips.position.y = 0.94;
  upper.add(hips);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.165, 0.34, 3, 12), dress ? dressMat : suitMat);
  torso.position.y = 1.24;
  torso.scale.z = 0.72;
  upper.add(torso);

  if (!dress) {
    // shirt front and jacket lapels
    const front = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.4, 0.02), shirtMat);
    front.position.set(0, 1.26, 0.135);
    upper.add(front);
    if (lapels) {
      for (const s of [-1, 1]) {
        const lap = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.34, 0.02), suitMat);
        lap.position.set(s * 0.088, 1.25, 0.148);
        lap.rotation.z = s * 0.16;
        upper.add(lap);
      }
    }
    if (apron) {
      const ap = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.62, 0.03), shirtMat);
      ap.position.set(0, 1.0, 0.128);
      upper.add(ap);
    }
    if (bowTie) {
      const knot = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.05, 0.03), accentMat);
      knot.position.set(0, 1.44, 0.145);
      upper.add(knot);
      for (const s of [-1, 1]) {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.045, 0.02), accentMat);
        wing.position.set(s * 0.055, 1.44, 0.145);
        wing.rotation.z = s * 0.2;
        upper.add(wing);
      }
    }
  }

  /* ----------------------------------------------------------- head */
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.058, 0.11, 10), skinMat);
  neck.position.y = 1.5;
  upper.add(neck);

  const headPivot = new THREE.Group();
  headPivot.position.y = 1.565;
  upper.add(headPivot);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 14), skinMat);
  head.position.y = 0.1;
  head.scale.set(0.92, 1.06, 0.98);
  headPivot.add(head);

  // eyes, brows and a mouth line — enough to read as a face at table distance
  const eyeMat = mat(0x14100c, { roughness: 0.35 });
  for (const s of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.0125, 8, 6), eyeMat);
    eye.position.set(s * 0.042, 0.115, 0.098);
    headPivot.add(eye);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.009, 0.012), hairMat);
    brow.position.set(s * 0.045, 0.146, 0.1);
    brow.rotation.z = s * 0.08;
    headPivot.add(brow);
  }
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.007, 0.01), mat(0x8a4a44, { roughness: 0.6 }));
  mouth.position.set(0, 0.058, 0.105);
  headPivot.add(mouth);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.019, 0.045, 8), skinMat);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 0.095, 0.11);
  headPivot.add(nose);

  if (haarStyle === 'bun') {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.118, 16, 12, 0, TAU, 0, Math.PI * 0.62), hairMat);
    cap.position.y = 0.112;
    cap.rotation.x = -0.08;
    headPivot.add(cap);
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 10), hairMat);
    bun.position.set(0, 0.15, -0.095);
    headPivot.add(bun);
  } else if (haarStyle === 'long') {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12, 0, TAU, 0, Math.PI * 0.6), hairMat);
    cap.position.y = 0.11;
    headPivot.add(cap);
    const back = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.14, 3, 10), hairMat);
    back.position.set(0, 0.02, -0.065);
    back.scale.z = 0.75;
    headPivot.add(back);
  } else {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.118, 16, 12, 0, TAU, 0, Math.PI * 0.55), hairMat);
    cap.position.y = 0.108;
    headPivot.add(cap);
  }

  if (pearls) {
    const chain = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.008, 6, 22), mat(0xf2e6c8, { metalness: 0.6, roughness: 0.28 }));
    chain.rotation.x = Math.PI / 2;
    chain.position.y = 1.46;
    upper.add(chain);
  }

  if (hat) {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.012, 20), suitMat);
    brim.position.y = 0.2;
    headPivot.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.115, 0.13, 18), suitMat);
    crown.position.y = 0.27;
    headPivot.add(crown);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.107, 0.117, 0.025, 18), accentMat);
    band.position.y = 0.218;
    headPivot.add(band);
  }

  /* ----------------------------------------------------------- arms */
  const armLen = 0.3;
  const sleeveMat = dress ? skinMat : suitMat;
  const armL = new THREE.Group();
  const armR = new THREE.Group();
  for (const [pivot, side] of [[armL, -1], [armR, 1]]) {
    pivot.position.set(side * 0.198, 1.395, 0);
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 8), sleeveMat);
    shoulder.scale.set(1, 0.9, 0.9);
    shoulder.position.y = -0.02;
    pivot.add(shoulder);
    const upperArm = capsule(0.052, armLen, sleeveMat);
    upperArm.position.y = -armLen / 2 - 0.055;
    pivot.add(upperArm);
    const fore = capsule(0.046, 0.24, dress ? skinMat : sleeveMat);
    fore.position.y = -armLen - 0.17;
    pivot.add(fore);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), skinMat);
    hand.position.y = -armLen - 0.33;
    hand.scale.set(0.9, 1.1, 0.7);
    pivot.add(hand);
    pivot.rotation.x = 0.06;
    upper.add(pivot);
  }

  return { group, upper, headPivot, armL, armR, legL, legR, torso, hips, skinMat };
}

/* ------------------------------------------------------------ figures */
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
      apron: true,
      haarStyle: 'short',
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

/* ------------------------------------------------------------- props */
function addProp(kind, person, mat) {
  const { armR, armL, group } = person;
  const gold = mat(0xd9b164, { metalness: 1, roughness: 0.24 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdfe8e2,
    metalness: 0,
    roughness: 0.08,
    transparent: true,
    opacity: 0.35,
    envMapIntensity: 1.4,
    depthWrite: false,
  });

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
      mat(0x8a4a12, { transparent: true, opacity: 0.85, roughness: 0.2 })
    );
    whisky.position.set(0, -0.66, 0.02);
    armR.add(whisky);
    armR.rotation.x = -0.75;
  } else if (kind === 'chips') {
    for (let i = 0; i < 3; i++) {
      const chip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.009, 16),
        mat(i === 1 ? 0x1f4f8a : 0x8d1f2c, { roughness: 0.55 })
      );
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
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.05), mat(0x1b1512, { metalness: 0.3, roughness: 0.35 }));
    bag.position.set(0, -0.62, 0.06);
    armR.add(bag);
    armR.rotation.x = -0.35;
  } else if (kind === 'cane') {
    const cane = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.95, 8), mat(0x120e0b, { roughness: 0.4 }));
    cane.position.set(0.02, -0.5, 0.12);
    armR.add(cane);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 8), gold);
    knob.position.set(0.02, -0.02, 0.12);
    armR.add(knob);
    armR.rotation.x = -0.12;
  }
  return group;
}

/* ------------------------------------------------------------- build */
export function buildNpcs(scene) {
  const mat = materialPool();
  const list = [];
  const root = new THREE.Group();
  root.name = 'npcs';
  scene.add(root);

  for (const cfg of PEOPLE) {
    const person = buildPerson(cfg.look, mat);
    addProp(cfg.prop, person, mat);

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
    };

    const npc = {
      id: cfg.id,
      name: cfg.name,
      group: g,
      pos: g.position,
      radius: 1.7,
      /** idle animation, called by the return value's update */
      update(dt, t) {
        const s = state;

        /* ------- walking along the patrol points */
        let moving = false;
        if (cfg.patrol) {
          if (s.pause > 0) {
            s.pause -= dt;
          } else {
            const wp = cfg.patrol[s.waypoint];
            const dx = wp[0] - g.position.x;
            const dz = wp[1] - g.position.z;
            const dist = Math.hypot(dx, dz);
            if (dist < 0.12) {
              s.pause = 1.6 + Math.random() * 3.2;
              s.waypoint = (s.waypoint + 1) % cfg.patrol.length;
            } else {
              const step = Math.min(dist, (cfg.speed ?? 0.5) * dt);
              g.position.x += (dx / dist) * step;
              g.position.z += (dz / dist) * step;
              const want = Math.atan2(dx, dz);
              let d = want - g.rotation.y;
              while (d > Math.PI) d -= TAU;
              while (d < -Math.PI) d += TAU;
              g.rotation.y += d * Math.min(1, dt * 3.2);
              moving = true;
            }
          }
        }
        s.walking = moving;

        /* ------- breathing, sway, arm swing */
        const breath = Math.sin(t * 1.15 + s.seed) * 0.5 + 0.5;
            person.upper.position.y = Math.sin(t * 1.15 + s.seed) * 0.006;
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

        /* ------- wandering gaze */
        s.nextHead -= dt;
        if (s.nextHead <= 0) {
          s.nextHead = 2.5 + Math.random() * 5;
          s.headTarget = (Math.random() - 0.5) * (moving ? 0.3 : 1.0);
        }
        s.headNow += (s.headTarget - s.headNow) * Math.min(1, dt * 2.2);
        person.headPivot.rotation.y = s.headNow;
        person.headPivot.rotation.x = Math.sin(t * 0.6 + s.seed) * 0.03 + (breath - 0.5) * 0.02;
      },
      line() {
        const l = cfg.lines[state.lineIndex % cfg.lines.length];
        state.lineIndex++;
        return l;
      },
      react() {
        return cfg.react;
      },
    };

    list.push(npc);
  }

  return {
    list,
    update(dt, t) {
      for (const n of list) n.update(dt, t);
    },
  };
}
