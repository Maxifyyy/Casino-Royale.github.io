import * as THREE from 'three';
import { chipFace, cardFace, cardBack, tex, canvas, grain, drawSymbol } from './tex.js';

export const CHIP_COLORS = {
  1: { c: '#efe9dc', s: '#2f6fb3', ct: '#1b1b1b' },
  5: { c: '#bf2f27', s: '#f7f2e4', ct: '#fff8ea' },
  10: { c: '#1f5fae', s: '#f7f2e4', ct: '#fff8ea' },
  25: { c: '#1c7f4c', s: '#f7f2e4', ct: '#fff8ea' },
  100: { c: '#22222a', s: '#f7f2e4', ct: '#fff8ea' },
  500: { c: '#6d3a8d', s: '#f7f2e4', ct: '#fff8ea' },
  1000: { c: '#d9772a', s: '#2b1a0a', ct: '#2b1608' },
};

const chipGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.008, 40);
const chipMats = new Map();

function chipMaterial(value) {
  if (!chipMats.has(value)) {
    const col = CHIP_COLORS[value] || CHIP_COLORS[10];
    const top = new THREE.MeshStandardMaterial({
      map: chipFace(col.c),
      roughness: 0.52,
      metalness: 0.04,
      envMapIntensity: 0.55,
    });
    const side = new THREE.MeshStandardMaterial({ color: new THREE.Color(col.c), roughness: 0.6, metalness: 0.05 });
    side.color.multiplyScalar(0.8);
    chipMats.set(value, [side, top, top]);
  }
  return chipMats.get(value);
}

/** A single casino chip, lying flat by default. */
export function chipMesh(value) {
  const m = new THREE.Mesh(chipGeo, chipMaterial(value));
  m.castShadow = true;
  m.receiveShadow = true;
  m.userData.value = value;
  return m;
}

/** Deterministic little helper. */
export const rnd = (a, b) => a + Math.random() * (b - a);
export const pick = (arr) => arr[(Math.random() * arr.length) | 0];
export const r2 = (v) => Math.round(v * 100) / 100;
export const eur = (v) =>
  (Math.round(v * 100) / 100).toLocaleString('de-DE', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + ' €';

/* ------------------------------------------------------------- cards */
let sharedCardGeo = null;
export function cardGeometry() {
  // x = width, y = height, z = thickness. A card lies flat with rotation.x = -PI/2.
  if (!sharedCardGeo) sharedCardGeo = new THREE.BoxGeometry(0.092, 0.129, 0.006);
  return sharedCardGeo;
}

const edgeMat = new THREE.MeshStandardMaterial({ color: 0xfdf9ef, roughness: 0.72 });
const backMat = new THREE.MeshStandardMaterial({ map: cardBack(), roughness: 0.55, metalness: 0.02 });
const faceMats = new Map();

export function cardFaceMat(card) {
  const key = card.r + '-' + card.s;
  if (!faceMats.has(key)) {
    faceMats.set(
      key,
      new THREE.MeshStandardMaterial({ map: cardFace(card.r, card.s), roughness: 0.62, metalness: 0.0 })
    );
  }
  return faceMats.get(key);
}

/**
 * Card mesh lying face-up in local space. The top face (+Y) is the face when
 * `faceUp` is true, otherwise the printed back is on top.
 */
export function cardMesh(card, faceUp = true) {
  const m = new THREE.Mesh(cardGeometry(), [
    edgeMat, edgeMat, edgeMat, edgeMat,
    faceUp ? cardFaceMat(card) : backMat,
    faceUp ? backMat : cardFaceMat(card),
  ]);
  m.castShadow = true;
  m.receiveShadow = true;
  m.rotation.x = -Math.PI / 2;
  return m;
}

/** Swap a face-down card to its printed face without rebuilding geometry. */
export function revealCard(mesh, card) {
  mesh.material[4] = cardFaceMat(card);
  mesh.material[5] = backMat;
}

/* --------------------------------------------------------- gold trims */
export const brassMat = new THREE.MeshStandardMaterial({
  color: 0xd9b164,
  metalness: 1,
  roughness: 0.24,
  envMapIntensity: 1.1,
});
export const darkBrassMat = new THREE.MeshStandardMaterial({
  color: 0x8a6a34,
  metalness: 1,
  roughness: 0.42,
  envMapIntensity: 0.9,
});

/** Thin gold rail between two radii, for table edges. */
export function ringRail(radius, thickness = 0.012, height = 0.014, mat = brassMat) {
  const g = new THREE.CylinderGeometry(radius, radius, height, 64, 1, false);
  const m = new THREE.Mesh(g, mat);
  const wrap = new THREE.Mesh(new THREE.TorusGeometry(radius, thickness, 8, 72), mat);
  wrap.rotation.x = Math.PI / 2;
  wrap.position.y = height / 2;
  const group = new THREE.Group();
  group.add(m, wrap);
  return group;
}

/** A brass plate with engraved text, used for signage. */
export function textPlate(text, { w = 1, h = 0.25, size = 110, color = '#e8cd90', bg = '#0b1a15', font = '500 AQ' } = {}) {
  const W = 1024;
  const H = Math.max(64, Math.round((W * h) / w));
  const cv = canvas(W, H);
  const ctx = cv.getContext('2d');
  if (bg) {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
  }
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `500 ${size * (W / 1024)}px "Cormorant Garamond", Georgia, serif`;
  ctx.letterSpacing = '10px';
  ctx.fillText(text.toUpperCase(), W / 2, H / 2 + 2);
  grain(ctx, W, H, 6);
  const t = tex(cv, { aniso: 16 });
  const mat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.44, metalness: 0.3 });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
}

/** Felt-covered table top with brass edging. */
export function tableBase({ w = 2.2, d = 1.4, h = 0.86, feltTex, woodTex }) {
  const g = new THREE.Group();
  const grainMap = woodTex.map.clone();
  grainMap.repeat.set(3, 2);
  grainMap.needsUpdate = true;
  const grainNormal = woodTex.normal.clone();
  grainNormal.repeat.set(3, 2);
  grainNormal.needsUpdate = true;
  const grainRough = woodTex.rough.clone();
  grainRough.repeat.set(3, 2);
  grainRough.needsUpdate = true;
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({
      map: grainMap,
      normalMap: grainNormal,
      roughnessMap: grainRough,
      roughness: 0.34,
      metalness: 0.02,
      envMapIntensity: 0.5,
    })
  );
  body.position.y = h / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  const top = new THREE.Mesh(
    new THREE.PlaneGeometry(w - 0.04, d - 0.04),
    new THREE.MeshStandardMaterial({
      map: feltTex.map,
      normalMap: feltTex.normal,
      roughnessMap: feltTex.rough,
      roughness: 0.94,
      metalness: 0.0,
    })
  );
  top.rotation.x = -Math.PI / 2;
  top.position.y = h + 0.001;
  top.receiveShadow = true;
  g.add(top);

  // padded leather rail around the edge
  const railMat = new THREE.MeshStandardMaterial({ color: 0x3a1a12, roughness: 0.62, metalness: 0.03 });
  const railH = 0.05;
  const railW = 0.09;
  const rails = [
    [w + 0.12, railH, railW, 0, h + 0.018, d / 2 + 0.02],
    [w + 0.12, railH, railW, 0, h + 0.018, -d / 2 - 0.02],
    [railW, railH, d + 0.14, -w / 2 - 0.02, h + 0.018, 0],
    [railW, railH, d + 0.14, w / 2 + 0.02, h + 0.018, 0],
  ];
  for (const [rw, rh, rd, x, y, z] of rails) {
    const r = new THREE.Mesh(new THREE.BoxGeometry(rw, rh, rd), railMat);
    r.position.set(x, y, z);
    r.castShadow = true;
    r.receiveShadow = true;
    g.add(r);
  }
  // gold inlay strips around the rim (never across the felt)
  for (const [bw, bd, bx, bz] of [
    [w + 0.03, 0.018, 0, (d + 0.03) / 2],
    [w + 0.03, 0.018, 0, -(d + 0.03) / 2],
    [0.018, d + 0.03, (w + 0.03) / 2, 0],
    [0.018, d + 0.03, -(w + 0.03) / 2, 0],
  ]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.007, bd), brassMat);
    bar.position.set(bx, h + 0.008, bz);
    g.add(bar);
  }
  return { group: g, topY: h + 0.002, body };
}

/** A warm pool of light over a gaming table. */
export function tableLamp(scene, { x, y, z, target, intensity = 55, angle = 0.62, color = 0xffd8a8, shadow = true, penumbra = 0.6 }) {
  const s = new THREE.SpotLight(color, intensity, 16, angle, penumbra, 1.6);
  s.position.set(x, y, z);
  s.target.position.set(target[0], target[1], target[2]);
  s.castShadow = shadow;
  if (shadow) {
    s.shadow.mapSize.set(1024, 1024);
    s.shadow.bias = -0.0016;
    s.shadow.normalBias = 0.02;
    s.shadow.camera.near = 0.6;
    s.shadow.camera.far = 16;
  }
  scene.add(s, s.target);
  return s;
}

/** Small emissive bulb with a warm halo, used in chandeliers. */
export function bulb(radius = 0.05, color = 0xffe4b0) {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 14, 10),
    new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 2.2,
      roughness: 0.3,
      metalness: 0,
    })
  );
  return m;
}

/** Build a sprite-free slot symbol plate for the 3D reel. */
export function symbolTexture(kind) {
  const S = 256;
  const cv = canvas(S, S);
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, S);
  g.addColorStop(0, '#fffaf0');
  g.addColorStop(0.55, '#f7edd6');
  g.addColorStop(1, '#e9d9b6');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  drawSymbol(ctx, kind, S / 2, S / 2, S * 0.7);
  grain(ctx, S, S, 5);
  return tex(cv);
}

/** Radial gradient disc used for glows under lamps. */
export function glowSprite(color = 0xffcf94, size = 1.4, opacity = 0.35) {
  const S = 128;
  const cv = canvas(S, S);
  const ctx = cv.getContext('2d');
  const css = typeof color === 'number' ? '#' + color.toString(16).padStart(6, '0') : color;
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, css);
  g.addColorStop(0.35, css);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = opacity;
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const t = tex(cv);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.scale.set(size, size, 1);
  return s;
}

export function deck() {
  const d = [];
  for (let s = 0; s < 4; s++) for (let r = 2; r <= 14; r++) d.push({ r, s });
  for (let i = d.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d;
}

export const cardValue = (c) => (c.r === 14 ? 11 : c.r >= 10 ? 10 : c.r);

export function handValue(cards) {
  let t = 0, a = 0;
  for (const c of cards) {
    t += cardValue(c);
    if (c.r === 14) a++;
  }
  while (t > 21 && a > 0) {
    t -= 10;
    a--;
  }
  return { t, soft: a > 0 };
}
