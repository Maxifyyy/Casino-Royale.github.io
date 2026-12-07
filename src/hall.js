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
  const marbleMat = new THREE.MeshStandardMaterial({
    map: marbleTex.map,
    normalMap: marbleTex.normal,
    roughnessMap: marbleTex.rough,
    roughness: 0.14,
    metalness: 0.04,
    envMapIntensity: 0.9,
  });
  const wallMat = new THREE.MeshStandardMaterial({
    map: wallTex.map,
    normalMap: wallTex.normal,
    roughnessMap: wallTex.rough,
    roughness: 0.88,
    metalness: 0.02,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    map: brassTex.map,
    normalMap: brassTex.normal,
    roughnessMap: brassTex.rough,
    metalness: 1,
    roughness: 0.28,
    envMapIntensity: 1.25,
  });
  const ceilingMat = new THREE.MeshStandardMaterial({ color: 0x101a18, roughness: 0.9, metalness: 0.05 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0x2b1410, roughness: 0.7, metalness: 0.02 });

  /* ------------------------------------------------------------ floor */
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(ROOM.w, ROOM.d),
    new THREE.MeshStandardMaterial({
      map: carpetTex.map,
      normalMap: carpetTex.normal,
      roughnessMap: carpetTex.rough,
      roughness: 0.95,
      metalness: 0,
    })
  );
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
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.w, ROOM.d), ceilingMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = ROOM.h;
  scene.add(ceiling);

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

  // back bar: mirror + shelves + bottles
  const mirror = new THREE.Mesh(
    new THREE.PlaneGeometry(9.6, 2.6),
    new THREE.MeshStandardMaterial({ color: 0x93a49b, metalness: 1, roughness: 0.08, envMapIntensity: 1.4 })
  );
  mirror.position.set(0, 2.5, -1.42);
  bar.add(mirror);
  const mirrorFrame = new THREE.Mesh(new THREE.BoxGeometry(9.9, 2.9, 0.1), goldMat);
  mirrorFrame.position.set(0, 2.5, -1.46);
  bar.add(mirrorFrame);

  const bottleMat = new THREE.MeshPhysicalMaterial({
    color: 0x244a36, metalness: 0.15, roughness: 0.14, transparent: true, opacity: 0.92,
    envMapIntensity: 1.5, clearcoat: 0.8, clearcoatRoughness: 0.1,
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
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.05, 0.34), marbleMat);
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
  const signLight = new THREE.PointLight(0xffd9a0, 8, 6, 2);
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

  // Ein weiches Fülllicht, damit man im Laufmodus auch abseits der Tische etwas sieht.
  scene.add(new THREE.HemisphereLight(0x3a4b42, 0x0c0a07, 0.95));
  const fill = new THREE.PointLight(0xffdcb0, 9, 20, 2);
  fill.position.set(0, 5.8, 8.6);
  scene.add(fill);

  return { chandelierPoints, floor };
}
