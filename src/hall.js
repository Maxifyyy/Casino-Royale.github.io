import * as THREE from 'three';
import { carpet, wood, marble, brass, wallpaper, canvas, tex } from './tex.js';
import { bulb, glowSprite, tableLamp, brassMat } from './props.js';

/* The salon: a long room with a coffered ceiling, chandeliers, panelled
   walls, a marble bar and pools of light over five gaming tables. */

export const ROOM = { w: 34, d: 28, h: 7.6 };

function panelTexture() {
  const cv = canvas(64, 256);
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#0d3327';
  ctx.fillRect(0, 0, 64, 256);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 4;
  ctx.strokeRect(3, 3, 58, 250);
  return tex(cv, { repeat: [1, 1] });
}

export function buildHall(scene) {
  const woodTex = wood([2, 2], true);
  const carpetTex = carpet([8, 7]);
  const marbleTex = marble([2, 2]);
  const wallTex = wallpaper([5, 2]);
  const brassTex = brass([3, 3]);

  const woodMat = new THREE.MeshStandardMaterial({
    map: woodTex.map,
    normalMap: woodTex.normal,
    roughnessMap: woodTex.rough,
    roughness: 0.4,
    metalness: 0.03,
  });
  // Politur statt matter Fläche: der Klarlack lässt das Licht an den Adern entlanglaufen.
  const marbleMat = new THREE.MeshPhysicalMaterial({
    map: marbleTex.map,
    normalMap: marbleTex.normal,
    roughnessMap: marbleTex.rough,
    color: 0xcfc8ba,
    roughness: 0.3,
    metalness: 0.05,
    clearcoat: 0.28,
    clearcoatRoughness: 0.3,
    envMapIntensity: 0.5,
  });
  const wallMat = new THREE.MeshStandardMaterial({
    map: wallTex.map,
    normalMap: wallTex.normal,
    normalScale: new THREE.Vector2(1.25, 1.25),
    roughnessMap: wallTex.rough,
    roughness: 0.92,
    metalness: 0.02,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    map: brassTex.map,
    normalMap: brassTex.normal,
    normalScale: new THREE.Vector2(0.9, 0.9),
    roughnessMap: brassTex.rough,
    metalness: 1,
    roughness: 0.24,
    envMapIntensity: 1.4,
  });
  // Patina: dieselben Maps, dunkler und rauer — für Ecken, Sockel und Fugen.
  const patinaMat = new THREE.MeshStandardMaterial({
    map: brassTex.map,
    normalMap: brassTex.normal,
    roughnessMap: brassTex.rough,
    color: 0x8e9a74,
    metalness: 1,
    roughness: 0.62,
    envMapIntensity: 0.85,
  });
  const frameMat = new THREE.MeshStandardMaterial({
    map: woodTex.map,
    normalMap: woodTex.normal,
    roughnessMap: woodTex.rough,
    roughness: 0.42,
    metalness: 0.04,
  });
  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x080605 });
  const ceilingMat = new THREE.MeshStandardMaterial({ color: 0x0f1916, roughness: 0.92, metalness: 0.04 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0x2b1410, roughness: 0.7, metalness: 0.02 });

  /* Kontaktdunkelheit: ein weicher Radialverlauf, der unter Möbeln dunkelt. */
  const aoTex = (() => {
    const S = 128;
    const cv = canvas(S, S);
    const c = cv.getContext('2d');
    const g = c.createRadialGradient(S / 2, S / 2, S * 0.04, S / 2, S / 2, S * 0.5);
    g.addColorStop(0, 'rgba(0,0,0,0.9)');
    g.addColorStop(0.52, 'rgba(0,0,0,0.44)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, S, S);
    return tex(cv, { srgb: false, aniso: 2 });
  })();
  const aoMat = new THREE.MeshBasicMaterial({
    map: aoTex,
    color: 0x000000,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    toneMapped: false,
  });

  /* Staub im Licht: ein weicher Punkt, viele davon, additiv und sehr dezent. */
  const dustTex = (() => {
    const S = 32;
    const cv = canvas(S, S);
    const c = cv.getContext('2d');
    const g = c.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    g.addColorStop(0, 'rgba(255,246,224,1)');
    g.addColorStop(0.45, 'rgba(255,236,196,0.5)');
    g.addColorStop(1, 'rgba(255,230,180,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, S, S);
    return tex(cv, { srgb: false, aniso: 1 });
  })();

  /* ------------------------------------------------------------ floor */
  // Unterteilt, damit die Höhenkarte den Flor als echte Wölbung zeigt.
  const floorMat = new THREE.MeshStandardMaterial({
    map: carpetTex.map,
    color: 0x8b7a68,
    normalMap: carpetTex.normal,
    normalScale: new THREE.Vector2(1.35, 1.35),
    roughnessMap: carpetTex.rough,
    roughness: 0.97,
    metalness: 0,
  });
  // tex.js liefert je nach Fassung eine Höhenkarte — nur verwenden, wenn es
  // wirklich eine Textur ist (der Kollege baut tex.js parallel um).
  const carpetHeight = carpetTex.height && carpetTex.height.isTexture ? carpetTex.height : null;
  if (carpetHeight) {
    floorMat.displacementMap = carpetHeight;
    floorMat.displacementScale = 0.035;
    floorMat.displacementBias = -0.0175;
  } else {
    // ohne Höhenkarte tut es die Normalenkarte als Bump für Naht und Flor
    floorMat.bumpMap = carpetTex.normal;
    floorMat.bumpScale = 0.12;
  }
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.w, ROOM.d, 160, 130), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // polished stone border strip around the carpet
  const borderMat = new THREE.MeshStandardMaterial({ color: 0x1b1a18, roughness: 0.28, metalness: 0.1 });
  for (const [w, d, x, z] of [
    [ROOM.w, 1.6, 0, ROOM.d / 2 - 0.8],
    [ROOM.w, 1.6, 0, -ROOM.d / 2 + 0.8],
    [1.6, ROOM.d, ROOM.w / 2 - 0.8, 0],
    [1.6, ROOM.d, -ROOM.w / 2 + 0.8, 0],
  ]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, d), borderMat);
    strip.position.set(x, 0.011, z);
    strip.receiveShadow = true;
    scene.add(strip);
  }

  /* ------------------------------------------------------------ ceiling */
  // Kassettendecke: die Deckenfläche liegt höher, dazwischen laufen Stege —
  // dadurch bekommen die Fächer echte Tiefe statt einer flachen Platte.
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.w, ROOM.d), ceilingMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = ROOM.h + 0.22;
  scene.add(ceiling);

  const cofferMat = new THREE.MeshStandardMaterial({ color: 0x0b1411, roughness: 0.84, metalness: 0.08 });
  const XCUT = [-17, -12, -6, 0, 6, 12, 17];
  const ZCUT = [-14, -10, -6.6, -3.3, 0, 3.3, 6.6, 10, 14];
  const ribs = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    cofferMat,
    XCUT.length + ZCUT.length
  );
  {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    let i = 0;
    for (const x of XCUT) {
      m.compose(new THREE.Vector3(x, ROOM.h + 0.11, 0), q, new THREE.Vector3(0.1, 0.22, ROOM.d));
      ribs.setMatrixAt(i++, m);
    }
    for (const z of ZCUT) {
      m.compose(new THREE.Vector3(0, ROOM.h + 0.11, z), q, new THREE.Vector3(ROOM.w, 0.22, 0.1));
      ribs.setMatrixAt(i++, m);
    }
    ribs.instanceMatrix.needsUpdate = true;
  }
  scene.add(ribs);

  const beamMat = new THREE.MeshStandardMaterial({ color: 0x0a1411, roughness: 0.75, metalness: 0.14 });
  for (let x = -12; x <= 12; x += 6) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, ROOM.d), beamMat);
    beam.position.set(x, ROOM.h - 0.26, 0);
    beam.castShadow = true;
    scene.add(beam);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.03, ROOM.d), goldMat);
    trim.position.set(x, ROOM.h - 0.52, 0);
    scene.add(trim);
  }
  for (let z = -10; z <= 10; z += 6.6) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(ROOM.w, 0.4, 0.34), beamMat);
    beam.position.set(0, ROOM.h - 0.22, z);
    scene.add(beam);
  }

  /* ------------------------------------------------------------- walls */
  const wallGroup = new THREE.Group();
  scene.add(wallGroup);

  function wall(width, x, z, rotY) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;

    const upper = new THREE.Mesh(new THREE.PlaneGeometry(width, ROOM.h - 1.5), wallMat);
    upper.position.set(0, 1.5 + (ROOM.h - 1.5) / 2, 0);
    upper.receiveShadow = true;
    g.add(upper);

    // wainscot
    const lowerTex = wood([8, 1], true);
    const lower = new THREE.Mesh(
      new THREE.BoxGeometry(width, 1.5, 0.18),
      new THREE.MeshStandardMaterial({
        map: lowerTex.map,
        normalMap: lowerTex.normal,
        roughnessMap: lowerTex.rough,
        roughness: 0.38,
        metalness: 0.04,
      })
    );
    lower.position.set(0, 0.75, 0.09);
    lower.receiveShadow = true;
    g.add(lower);

    // rails and mouldings
    const rail = new THREE.Mesh(new THREE.BoxGeometry(width, 0.09, 0.26), goldMat);
    rail.position.set(0, 1.5, 0.11);
    g.add(rail);
    const base = new THREE.Mesh(new THREE.BoxGeometry(width, 0.24, 0.24), woodMat);
    base.position.set(0, 0.12, 0.11);
    g.add(base);
    const crown = new THREE.Mesh(new THREE.BoxGeometry(width, 0.22, 0.3), goldMat);
    crown.position.set(0, ROOM.h - 0.12, 0.12);
    g.add(crown);

    // Gefelderte Täfelung: Rahmen mit Fase vor der Fläche, darunter eine
    // schmale Schattenkante — erst die macht die Felder plastisch.
    const bays = Math.max(2, Math.round(width / 2.8));
    const bayW = width / bays;
    const frames = [];
    const shadowLines = [];
    for (let i = 0; i < bays; i++) {
      const cx = -width / 2 + bayW * (i + 0.5);
      const pw = Math.min(bayW - 0.46, 1.9);
      const ph = 0.66;
      const cy = 0.62;
      frames.push([cx, cy + ph / 2 + 0.05, pw + 0.14, 0.1, 0.035]);
      frames.push([cx, cy - ph / 2 - 0.05, pw + 0.14, 0.1, 0.035]);
      frames.push([cx - pw / 2 - 0.05, cy, 0.1, ph, 0.035]);
      frames.push([cx + pw / 2 + 0.05, cy, 0.1, ph, 0.035]);
      shadowLines.push([cx, cy + ph / 2 + 0.108, pw + 0.16, 0.022, 0.012]);
      shadowLines.push([cx, cy - ph / 2 - 0.108, pw + 0.16, 0.022, 0.012]);
    }
    const fMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), frameMat, frames.length);
    const sMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), shadowMat, shadowLines.length);
    {
      const m = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      frames.forEach(([fx, fy, fw, fh, fd], i) => {
        m.compose(new THREE.Vector3(fx, fy, 0.19), q, new THREE.Vector3(fw, fh, fd));
        fMesh.setMatrixAt(i, m);
      });
      shadowLines.forEach(([sx, sy, sw, sh, sd], i) => {
        m.compose(new THREE.Vector3(sx, sy, 0.196), q, new THREE.Vector3(sw, sh, sd));
        sMesh.setMatrixAt(i, m);
      });
      fMesh.instanceMatrix.needsUpdate = true;
      sMesh.instanceMatrix.needsUpdate = true;
    }
    g.add(fMesh, sMesh);

    // panelled pilasters
    const n = Math.max(2, Math.round(width / 4.2));
    for (let i = 0; i <= n; i++) {
      const px = -width / 2 + (i * width) / n;
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.5, ROOM.h, 0.34), marbleMat);
      p.position.set(px, ROOM.h / 2, 0.17);
      p.castShadow = true;
      p.receiveShadow = true;
      g.add(p);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 0.42), goldMat);
      cap.position.set(px, ROOM.h - 0.55, 0.19);
      g.add(cap);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.12, 0.42), goldMat);
      foot.position.set(px, 0.32, 0.19);
      g.add(foot);
      // angesetzte Patina an Sockel und Kapitell
      const tarnish = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.035, 0.44), patinaMat);
      tarnish.position.set(px, 0.27, 0.19);
      g.add(tarnish);
      const tarnishTop = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.03, 0.44), patinaMat);
      tarnishTop.position.set(px, ROOM.h - 0.61, 0.19);
      g.add(tarnishTop);
    }
    wallGroup.add(g);
  }

  wall(ROOM.w, 0, -ROOM.d / 2, 0);
  wall(ROOM.w, 0, ROOM.d / 2, Math.PI);
  wall(ROOM.d, -ROOM.w / 2, 0, Math.PI / 2);
  wall(ROOM.d, ROOM.w / 2, 0, -Math.PI / 2);

  /* ---------------------------------------------------------- chandelier */
  const crystalGeo = new THREE.OctahedronGeometry(0.055, 0);
  // Fresnel-ish glass: bright probe reflections, no costly transmission pass.
  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: 0xfff4dd,
    metalness: 0.1,
    roughness: 0.05,
    envMapIntensity: 2.4,
    transparent: true,
    opacity: 0.55,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    depthWrite: false,
    flatShading: true, // Facetten sollen brechen, nicht weichzeichnen
  });
  const chandelierPoints = [];

  function chandelier(x, z, scale = 1) {
    const g = new THREE.Group();
    g.position.set(x, ROOM.h - 0.4, z);
    g.scale.setScalar(scale);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.5, 10), goldMat);
    stem.position.y = -0.75;
    g.add(stem);
    const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.12, 16), goldMat);
    canopy.position.y = -0.02;
    g.add(canopy);

    const rings = [
      { r: 0.95, y: -1.5, bulbs: 10 },
      { r: 0.6, y: -2.05, bulbs: 7 },
    ];
    let first = true;
    for (const ring of rings) {
      const torus = new THREE.Mesh(new THREE.TorusGeometry(ring.r, 0.035, 8, 60), goldMat);
      torus.rotation.x = Math.PI / 2;
      torus.position.y = ring.y;
      g.add(torus);

      for (let i = 0; i < ring.bulbs; i++) {
        const a = (i / ring.bulbs) * Math.PI * 2;
        const bx = Math.cos(a) * ring.r;
        const bz = Math.sin(a) * ring.r;
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.3, 6), goldMat);
        arm.position.set(bx * 0.9, ring.y + 0.14, bz * 0.9);
        g.add(arm);
        const b = bulb(0.055);
        b.position.set(bx, ring.y + 0.32, bz);
        g.add(b);
        const glow = glowSprite(0xffd9a0, 0.36, 0.22);
        glow.position.copy(b.position);
        g.add(glow);
      }
      if (first) {
        first = false;
      }
    }

    // crystal drops
    const crystals = new THREE.InstancedMesh(crystalGeo, crystalMat, 64);
    const m = new THREE.Matrix4();
    for (let i = 0; i < 64; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.35 + Math.random() * 0.75;
      const y = -1.65 - Math.random() * 0.7;
      m.makeTranslation(Math.cos(a) * r, y, Math.sin(a) * r);
      crystals.setMatrixAt(i, m);
    }
    crystals.instanceMatrix.needsUpdate = true;
    g.add(crystals);

    // geschliffene Tropfen zwischen den Octaedern: kleinere, spitzere Facetten
    const dropGeo = new THREE.ConeGeometry(0.032, 0.13, 5);
    const drops = new THREE.InstancedMesh(dropGeo, crystalMat, 34);
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * Math.PI * 2 + 0.4;
      const r = 0.5 + (i % 3) * 0.26;
      const y = -1.55 - (i % 5) * 0.16;
      m.compose(
        new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r),
        new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI),
        new THREE.Vector3(1, 1, 1)
      );
      drops.setMatrixAt(i, m);
    }
    drops.instanceMatrix.needsUpdate = true;
    g.add(drops);

    const light = new THREE.PointLight(0xffc98a, 9, 18, 2);
    light.position.y = -1.7;
    light.castShadow = false;
    g.add(light);
    chandelierPoints.push(light);

    scene.add(g);
    return g;
  }

  chandelier(0, 0.5, 1);
  chandelier(-10.5, -4, 0.82);
  chandelier(10.5, -4, 0.82);

  /* ----------------------------------------------------------- table lamps */
  const tableSpots = [
    { x: 0, z: 1.6, y: 5.2, shadow: true },
    { x: -6.1, z: 1.0, y: 4.9, shadow: true },
    { x: 6.1, z: 1.0, y: 4.9, shadow: true },
    { x: 11.6, z: -9.4, y: 4.6, shadow: false },
    { x: -11.6, z: -9.4, y: 4.6, shadow: false },
  ];
  for (const t of tableSpots) {
    tableLamp(scene, {
      x: t.x, y: t.y, z: t.z, target: [t.x, 0.95, t.z],
      intensity: t.shadow ? 52 : 40, angle: 0.52, penumbra: 0.75, shadow: t.shadow,
    });
    const fixture = new THREE.Group();
    const shade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.2, 0.26, 20, 1, true),
      new THREE.MeshStandardMaterial({
        color: 0x1d5c46, roughness: 0.6, metalness: 0.2, side: THREE.DoubleSide,
      })
    );
    shade.position.set(t.x, t.y - 0.3, t.z);
    fixture.add(shade);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.014, 6, 32), goldMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(t.x, t.y - 0.43, t.z);
    fixture.add(rim);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 2.2, 5), new THREE.MeshStandardMaterial({ color: 0x0a0a0a }));
    cord.position.set(t.x, t.y + 0.85, t.z);
    fixture.add(cord);
    scene.add(fixture);
  }

  /* ---------------------------------------------------------------- bar */
  const bar = new THREE.Group();
  bar.position.set(0, 0, -12.2);
  scene.add(bar);

  const counter = new THREE.Mesh(new THREE.BoxGeometry(10, 1.12, 0.9), woodMat);
  counter.position.set(0, 0.56, 0);
  counter.castShadow = true;
  counter.receiveShadow = true;
  bar.add(counter);

  const top = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.09, 1.12), marbleMat);
  top.position.set(0, 1.16, 0);
  top.castShadow = true;
  top.receiveShadow = true;
  bar.add(top);

  const barRail = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 10.4, 12), goldMat);
  barRail.rotation.z = Math.PI / 2;
  barRail.position.set(0, 1.36, -0.44);
  bar.add(barRail);

  // Dunkle Rückwand hinter der Bar: die Tapete der Saalwand würde aus der Nähe blitzen.
  const backPanel = new THREE.Mesh(
    new THREE.BoxGeometry(10.8, 2.4, 0.14),
    new THREE.MeshStandardMaterial({
      color: 0x0f1815,
      roughness: 0.92,
      metalness: 0.03,
      envMapIntensity: 0.18,
    })
  );
  backPanel.position.set(0, 1.95, -1.3);
  backPanel.receiveShadow = true;
  bar.add(backPanel);

  // back bar: mirror + shelves + bottles
  const mirror = new THREE.Mesh(
    new THREE.PlaneGeometry(9.6, 2.6),
    // dunkles Rauchglas: ein voller Metallspiegel würde das Studio-Env grell zurückwerfen
    new THREE.MeshStandardMaterial({ color: 0x111917, metalness: 0.55, roughness: 0.62, envMapIntensity: 0.12 })
  );
  mirror.position.set(0, 2.5, -1.42);
  bar.add(mirror);
  const mirrorFrame = new THREE.Mesh(new THREE.BoxGeometry(9.9, 2.9, 0.1), goldMat);
  mirrorFrame.position.set(0, 2.5, -1.46);
  bar.add(mirrorFrame);

  const bottleMat = new THREE.MeshPhysicalMaterial({
    color: 0x1c3a2b, metalness: 0.1, roughness: 0.3, transparent: true, opacity: 0.94,
    envMapIntensity: 0.45, clearcoat: 0.25, clearcoatRoughness: 0.28,
  });
  const bottleGeo = new THREE.CylinderGeometry(0.055, 0.07, 0.34, 10);
  const neckGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.16, 8);
  const bottles = new THREE.InstancedMesh(bottleGeo, bottleMat, 34);
  const necks = new THREE.InstancedMesh(neckGeo, bottleMat, 34);
  const mm = new THREE.Matrix4();
  for (let i = 0; i < 34; i++) {
    const x = -4.2 + (i % 17) * 0.5;
    const y = 1.95 + Math.floor(i / 17) * 0.62;
    mm.makeTranslation(x, y, -1.2);
    bottles.setMatrixAt(i, mm);
    mm.makeTranslation(x, y + 0.24, -1.2);
    necks.setMatrixAt(i, mm);
  }
  bottles.instanceMatrix.needsUpdate = true;
  necks.instanceMatrix.needsUpdate = true;
  bar.add(bottles, necks);

  for (let s = 0; s < 2; s++) {
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.05, 0.34), woodMat);
    shelf.position.set(0, 1.74 + s * 0.62, -1.2);
    bar.add(shelf);
  }

  // bar stools
  const stoolSeat = new THREE.CylinderGeometry(0.22, 0.2, 0.12, 20);
  for (let i = 0; i < 5; i++) {
    const x = -3.6 + i * 1.8;
    const seat = new THREE.Mesh(stoolSeat, leatherMat);
    seat.position.set(x, 0.78, 1.0);
    seat.castShadow = true;
    bar.add(seat);
    const stem2 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.72, 10), goldMat);
    stem2.position.set(x, 0.38, 1.0);
    bar.add(stem2);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.03, 16), goldMat);
    foot.position.set(x, 0.03, 1.0);
    bar.add(foot);
  }

  /* --------------------------------------------------------- entrance */
  const door = new THREE.Group();
  door.position.set(0, 0, ROOM.d / 2 - 0.12);
  for (const s of [-1, 1]) {
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.15, 3.1, 0.12), woodMat);
    leaf.position.set(s * 0.6, 1.55, 0);
    door.add(leaf);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), goldMat);
    knob.position.set(s * 0.14, 1.5, -0.1);
    door.add(knob);
  }
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.16, 0.26), goldMat);
  frame.position.set(0, 3.2, 0);
  door.add(frame);
  scene.add(door);

  /* ------------------------------------------------------ side signage */
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.62),
    new THREE.MeshStandardMaterial({
      color: 0x0c1a15,
      emissive: 0x1a1206,
      roughness: 0.5,
      metalness: 0.3,
      map: (() => {
        const cv = canvas(1024, 200);
        const ctx = cv.getContext('2d');
        ctx.fillStyle = '#0b1712';
        ctx.fillRect(0, 0, 1024, 200);
        ctx.strokeStyle = 'rgba(216,178,100,0.6)';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, 996, 172);
        ctx.fillStyle = '#e8cd90';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '600 78px "Cormorant Garamond", Georgia, serif';
        ctx.fillText('CASINO ROYALE', 512, 104);
        return tex(cv, { aniso: 16 });
      })(),
    })
  );
  sign.position.set(0, 4.4, -ROOM.d / 2 + 0.24);
  scene.add(sign);
  const signLight = new THREE.PointLight(0xffd9a0, 2.2, 7.5, 2);
  signLight.position.set(0, 3.9, -12.6);
  scene.add(signLight);

  /* -------------------------------------------------------- velvet ropes */
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0x5c0f18, roughness: 0.85 });
  const postMat = new THREE.MeshStandardMaterial({ color: 0xb08d47, metalness: 1, roughness: 0.3 });
  for (const x of [-3.6, 3.6]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.1, 12), postMat);
    post.position.set(x, 0.55, 9.2);
    post.castShadow = true;
    scene.add(post);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), postMat);
    cap.position.set(x, 1.12, 9.2);
    scene.add(cap);
  }
  const rope = new THREE.Mesh(new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.6, 1.02, 9.2),
      new THREE.Vector3(0, 0.82, 9.2),
      new THREE.Vector3(3.6, 1.02, 9.2),
    ]), 24, 0.028, 8, false
  ), ropeMat);
  rope.castShadow = true;
  scene.add(rope);

  /* --------------------------------------------- Kontaktschatten */
  // Unter jedem Möbelstück eine weiche, schwarze Fläche: ohne sie schweben
  // Tische im Saal, weil das Licht den Boden darunter kaum abdunkelt.
  const AO_SPOTS = [
    [0, 1.6, 5.4, 4.2],
    [-6.1, 1.0, 4.6, 3.6],
    [6.1, 1.0, 4.6, 3.6],
    [9.6, -9.6, 2.3, 2.3],
    [11.6, -9.6, 2.3, 2.3],
    [13.6, -9.6, 2.3, 2.3],
    [15.6, -9.6, 2.3, 2.3],
    [-11.6, -9.4, 4.4, 4.4],
    [-5.2, -6.4, 4.8, 3.4],
    [0, -12.2, 9.4, 3.4],
  ];
  for (const [x, z, w, d] of AO_SPOTS) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), aoMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.026, z);
    scene.add(m);
  }

  /* ------------------------------------------------------- Staub im Licht */
  const DUST = 260;
  const dpos = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i++) {
    dpos[i * 3] = (Math.random() - 0.5) * 30;
    dpos[i * 3 + 1] = 0.5 + Math.random() * 5.6;
    dpos[i * 3 + 2] = (Math.random() - 0.5) * 24;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      map: dustTex,
      color: 0xffe3b8,
      size: 0.045,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    })
  );
  dust.frustumCulled = false;
  const dustStart = performance.now();
  dust.onBeforeRender = () => {
    const t = (performance.now() - dustStart) * 0.00002;
    dust.rotation.y = t;
    dust.position.y = Math.sin(t * 7) * 0.06;
  };
  scene.add(dust);

  // Ein weiches Fülllicht, damit man im Laufmodus auch abseits der Tische etwas sieht.
  scene.add(new THREE.HemisphereLight(0x3a4b42, 0x0c0a07, 0.95));
  const fill = new THREE.PointLight(0xffdcb0, 9, 20, 2);
  fill.position.set(0, 5.8, 8.6);
  scene.add(fill);

  return { chandelierPoints, floor };
}
