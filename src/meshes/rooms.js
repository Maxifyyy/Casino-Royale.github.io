import * as THREE from 'three';
import { canvas, tex, wood, marble, wallpaper, grain } from '../tex.js';
import { brassMat, textPlate } from '../props.js';

/* ------------------------------------------------------------------
   Two free-standing blocks at the entrance end of the salon:

     right (x 12.2…16.8, z 6.2…11.7)  the toilets: Damen | Herren
     left  (x -16.8…-11.6, z 6.2…11.7) the staff room

   Outside they are clad like the rest of the hall (walnut wainscot,
   green silk above, gold cornice), inside they get their own tiles,
   velvet and light. The staff room keeps a free circle of 1.6 m around
   (-14.0, 9.0) for the poker table.
------------------------------------------------------------------- */

const HALL_H = 7.6; // the blocks reach the salon ceiling
const CEIL = 3.2; // interior ceiling
const DOOR_H = 2.5; // opening height
const T = 0.2; // structural wall thickness

export function buildRooms(scene) {
  const colliders = [];
  const doorways = [];
  const root = new THREE.Group();
  root.name = 'rooms';
  scene.add(root);

  /* ---------------------------------------------------------- materials */
  const woodTex = wood([3, 1], true);
  const marbleTex = marble([2, 2]);
  const silkTex = wallpaper([4, 2]);

  const wainscot = new THREE.MeshStandardMaterial({
    map: woodTex.map,
    normalMap: woodTex.normal,
    roughnessMap: woodTex.rough,
    roughness: 0.34,
    metalness: 0.04,
  });
  const silk = new THREE.MeshStandardMaterial({
    map: silkTex.map,
    normalMap: silkTex.normal,
    roughnessMap: silkTex.rough,
    roughness: 0.9,
    metalness: 0.02,
  });
  const stoneTop = new THREE.MeshStandardMaterial({
    map: marbleTex.map,
    normalMap: marbleTex.normal,
    roughnessMap: marbleTex.rough,
    roughness: 0.16,
    metalness: 0.05,
    envMapIntensity: 0.9,
  });
  const darkWood = new THREE.MeshStandardMaterial({ color: 0x2a1710, roughness: 0.4, metalness: 0.05 });
  const plaster = new THREE.MeshStandardMaterial({ color: 0x121a17, roughness: 0.95 });
  // Chrom: fast spiegelnd, damit die Armaturen klare Kantenreflexe bekommen.
  const chrome = new THREE.MeshStandardMaterial({
    color: 0xdfe6e2,
    metalness: 1,
    roughness: 0.07,
    envMapIntensity: 1.9,
  });
  const porcelain = new THREE.MeshPhysicalMaterial({
    color: 0xf1f2ee,
    roughness: 0.08,
    metalness: 0.02,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.05,
  });
  // Spiegel: minimal rau, damit die Reflektion leicht verschwimmt wie echtes Silber.
  const mirrorGlass = new THREE.MeshPhysicalMaterial({
    color: 0xa8bab4,
    metalness: 1,
    roughness: 0.16,
    envMapIntensity: 1.7,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
  });
  // Lackiertes Holz für Kabinentüren: Klarlack statt matter Fläche.
  const lacquer = new THREE.MeshPhysicalMaterial({
    map: woodTex.map,
    normalMap: woodTex.normal,
    roughnessMap: woodTex.rough,
    color: 0x6a4326,
    roughness: 0.24,
    metalness: 0.04,
    clearcoat: 0.9,
    clearcoatRoughness: 0.16,
    envMapIntensity: 1.1,
  });
  const parquetTex = wood([4, 4], true);
  const parquet = new THREE.MeshStandardMaterial({
    map: parquetTex.map,
    normalMap: parquetTex.normal,
    roughnessMap: parquetTex.rough,
    color: 0x8a5c38,
    roughness: 0.28,
    metalness: 0.05,
    envMapIntensity: 1.1,
  });
  const velvet = new THREE.MeshStandardMaterial({ color: 0x4a0f18, roughness: 0.94, metalness: 0.01 });
  // Samttapete: Sheen lässt den Flor an den Kanten aufleuchten, die
  // Damast-Normalenkarte gibt ihm Struktur.
  const velvetWall = new THREE.MeshPhysicalMaterial({
    color: 0x330c14,
    normalMap: silkTex.normal,
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughness: 0.88,
    metalness: 0.02,
    sheen: 1,
    sheenColor: new THREE.Color(0x8a2b34),
    sheenRoughness: 0.62,
    envMapIntensity: 0.5,
  });

  /** Encaustic-ish tiles for the washrooms. */
  function tileMat(base, joint, n, rep, veins) {
    const S = 512;
    const cv = canvas(S, S);
    const c = cv.getContext('2d');
    c.fillStyle = joint;
    c.fillRect(0, 0, S, S);
    const cell = S / n;
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const px = x * cell + 2;
        const py = y * cell + 2;
        c.fillStyle = base;
        c.fillRect(px, py, cell - 4, cell - 4);
        c.globalAlpha = 0.14;
        c.fillStyle = '#ffffff';
        c.fillRect(px, py, cell - 4, (cell - 4) * 0.34);
        c.globalAlpha = 1;
        if (veins) {
          c.strokeStyle = 'rgba(105, 120, 112, 0.28)';
          c.lineWidth = 1.3;
          c.beginPath();
          c.moveTo(px + 5, py + cell * 0.62);
          c.bezierCurveTo(
            px + cell * 0.35,
            py + cell * 0.4,
            px + cell * 0.6,
            py + cell * 0.8,
            px + cell - 6,
            py + cell * 0.5
          );
          c.stroke();
        }
      }
    }
    grain(c, S, S, 7);

    // Fugen als Höhenkarte: dieselbe Rasterteilung, nur als dunkle Linien.
    const G = 256;
    const gcv = canvas(G, G);
    const gc = gcv.getContext('2d');
    gc.fillStyle = '#ffffff';
    gc.fillRect(0, 0, G, G);
    gc.strokeStyle = '#141414';
    gc.lineWidth = 3;
    const gcell = G / n;
    for (let i = 0; i <= n; i++) {
      gc.beginPath();
      gc.moveTo(i * gcell, 0);
      gc.lineTo(i * gcell, G);
      gc.stroke();
      gc.beginPath();
      gc.moveTo(0, i * gcell);
      gc.lineTo(G, i * gcell);
      gc.stroke();
    }
    const grout = tex(gcv, { srgb: false, repeat: rep });

    // Glasierte Fliesen: Klarlack, enge Reflektion, Fugen als Bump.
    return new THREE.MeshPhysicalMaterial({
      map: tex(cv, { repeat: rep }),
      bumpMap: grout,
      bumpScale: 0.25,
      roughness: 0.16,
      metalness: 0.03,
      clearcoat: 0.85,
      clearcoatRoughness: 0.08,
      envMapIntensity: 0.9,
    });
  }

  const damenTile = tileMat('#e8e0cf', '#b9ae97', 6, [2, 4], true);
  const damenFloor = tileMat('#d9cdb4', '#8d8271', 4, [2, 5], true);
  const herrenTile = tileMat('#8f9b96', '#4e5a56', 6, [2, 4], false);
  const herrenFloor = tileMat('#5a635f', '#323a37', 4, [2, 5], false);

  /* ----------------------------------------------------------- geometry */
  function box(w, h, d, mat, x, y, z, cast = false) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = true;
    root.add(m);
    return m;
  }

  function solid(x0, x1, z0, z1) {
    colliders.push({ x0, x1, z0, z1 });
  }

  /** Clad structural wall, floor to salon ceiling. */
  function clad(x0, x1, z0, z1) {
    const w = x1 - x0;
    const d = z1 - z0;
    const cx = (x0 + x1) / 2;
    const cz = (z0 + z1) / 2;
    box(w, 1.5, d, wainscot, cx, 0.75, cz);
    box(w, HALL_H - 1.64, d, silk, cx, 1.5 + (HALL_H - 1.64) / 2, cz);
    box(w + 0.03, 0.12, d + 0.03, brassMat, cx, 1.5, cz);
    box(w + 0.03, 0.16, d + 0.03, brassMat, cx, HALL_H - 0.09, cz);
    box(w + 0.01, 0.24, d + 0.01, darkWood, cx, 0.12, cz);
    solid(x0, x1, z0, z1);
  }

  /** Front wall with door openings; the lintel above each gap stays closed. */
  function frontWall(x0, x1, z0, z1, gaps) {
    let cursor = x0;
    for (const g of gaps) {
      if (g.x0 > cursor) clad(cursor, g.x0, z0, z1);
      box(g.x1 - g.x0, HALL_H - DOOR_H, z1 - z0, silk, (g.x0 + g.x1) / 2, DOOR_H + (HALL_H - DOOR_H) / 2, (z0 + z1) / 2);
      cursor = g.x1;
    }
    if (cursor < x1) clad(cursor, x1, z0, z1);
  }

  /** Thin interior lining (tiles / velvet) laid on the inside of a wall. */
  function lining(w, h, mat, x, y, z, rotY) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.rotation.y = rotY;
    m.receiveShadow = true;
    root.add(m);
    return m;
  }

  function ceiling(x0, x1, z0, z1) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), plaster);
    m.rotation.x = Math.PI / 2;
    m.position.set((x0 + x1) / 2, CEIL, (z0 + z1) / 2);
    root.add(m);
  }

  function floorPanel(x0, x1, z0, z1, mat) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set((x0 + x1) / 2, 0.014, (z0 + z1) / 2);
    m.receiveShadow = true;
    root.add(m);
    return m;
  }

  function doorFrame(gapX0, gapX1, z) {
    const post = 0.1;
    box(post, DOOR_H, 0.26, brassMat, gapX0 - post / 2, DOOR_H / 2, z);
    box(post, DOOR_H, 0.26, brassMat, gapX1 + post / 2, DOOR_H / 2, z);
    box(gapX1 - gapX0 + post * 2, 0.12, 0.26, brassMat, (gapX0 + gapX1) / 2, DOOR_H + 0.06, z);
    // threshold
    box(gapX1 - gapX0, 0.02, 0.34, darkWood, (gapX0 + gapX1) / 2, 0.011, z);
  }

  /** Door leaf swung open into the room. */
  function doorLeaf(hingeX, z, width, dir) {
    const g = new THREE.Group();
    g.position.set(hingeX, 0, z);
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(width, DOOR_H - 0.16, 0.06), darkWood);
    leaf.position.set((dir * width) / 2, (DOOR_H - 0.16) / 2, 0);
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    g.add(leaf);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(width * 0.72, 1.0, 0.075), wainscot);
    panel.position.set((dir * width) / 2, 1.15, 0);
    g.add(panel);
    const handle = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 10), brassMat);
    handle.position.set(dir * (width - 0.13), 1.08, 0.07);
    g.add(handle);
    g.rotation.y = dir > 0 ? -1.4 : 1.4;
    root.add(g);
    // keep the player out of the door leaf
    const span = 0.18;
    if (dir > 0) solid(hingeX - 0.02, hingeX + span, z, z + 1.2);
    else solid(hingeX - span, hingeX + 0.02, z, z + 1.2);
    return g;
  }

  function doorSign(text, x, z, { color = '#f6dfa8', bg = '#0c1512', w = 1.05, glow = 0x6a4a12 } = {}) {
    const plate = textPlate(text, { w, h: 0.24, size: 92, color, bg });
    plate.position.set(x, 2.68, z);
    plate.rotation.y = Math.PI;
    plate.material.emissive = new THREE.Color(glow);
    plate.material.emissiveMap = plate.material.map;
    plate.material.emissiveIntensity = 0.85;
    root.add(plate);
    return plate;
  }

  function ceilingLamp(x, z, color, intensity, dist) {
    const light = new THREE.PointLight(color, intensity, dist, 2);
    light.position.set(x, CEIL - 0.25, z);
    light.castShadow = false;
    root.add(light);
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.17, 0.2, 0.05, 18),
      new THREE.MeshStandardMaterial({
        color: 0xf6e7c8,
        emissive: new THREE.Color(color),
        emissiveIntensity: 1.4,
        roughness: 0.5,
      })
    );
    disc.position.set(x, CEIL - 0.04, z);
    root.add(disc);
    return light;
  }

  /* ================================================================
     1. TOILET BLOCK (right)
     ================================================================ */
  const TX0 = 12.2;
  const TX1 = 16.8;
  const TZ0 = 6.2;
  const TZ1 = 11.7;
  const MID = 14.5; // partition centre line
  const damenDoor = [12.72, 13.94];
  const herrenDoor = [15.12, 16.34];

  // shell
  clad(TX0, TX0 + T, TZ0, TZ1); // left
  clad(TX1 - T, TX1, TZ0, TZ1); // right
  clad(TX0, TX1, TZ1 - T, TZ1); // back
  frontWall(TX0, TX1, TZ0, TZ0 + T, [{ x0: damenDoor[0], x1: damenDoor[1] }, { x0: herrenDoor[0], x1: herrenDoor[1] }]);
  clad(MID - 0.1, MID + 0.1, TZ0 + T, TZ1 - T); // partition

  // door furniture
  doorFrame(damenDoor[0], damenDoor[1], TZ0 + 0.1);
  doorFrame(herrenDoor[0], herrenDoor[1], TZ0 + 0.1);
  doorLeaf(damenDoor[1], TZ0 + 0.16, damenDoor[1] - damenDoor[0] - 0.06, -1);
  doorLeaf(herrenDoor[0], TZ0 + 0.16, herrenDoor[1] - herrenDoor[0] - 0.06, 1);
  doorSign('Damen', (damenDoor[0] + damenDoor[1]) / 2, TZ0 - 0.03);
  doorSign('Herren', (herrenDoor[0] + herrenDoor[1]) / 2, TZ0 - 0.03);

  // ---- Damen: x 12.4…14.4 ----
  const DX0 = TX0 + T;
  const DX1 = MID - 0.1;
  floorPanel(DX0, DX1, TZ0 + T, TZ1 - T, damenFloor);
  lining(DX1 - DX0, CEIL, damenTile, DX0 + 0.01, CEIL / 2, (TZ0 + TZ1) / 2, Math.PI / 2);
  lining(DX1 - DX0, CEIL, damenTile, DX1 - 0.01, CEIL / 2, (TZ0 + TZ1) / 2, -Math.PI / 2);
  lining(DX1 - DX0, CEIL, damenTile, (DX0 + DX1) / 2, CEIL / 2, TZ1 - T - 0.01, Math.PI);
  lining(DX1 - DX0, CEIL, damenTile, (DX0 + DX1) / 2, CEIL / 2, TZ0 + T + 0.01, 0);
  ceiling(DX0, DX1, TZ0 + T, TZ1 - T);
  ceilingLamp((DX0 + DX1) / 2, TZ0 + 2.3, 0xffcf9a, 7, 6.5);

  // vanity along the left wall
  box(0.56, 0.86, 1.9, darkWood, DX0 + 0.29, 0.43, 8.05, true);
  box(0.6, 0.06, 1.96, stoneTop, DX0 + 0.3, 0.9, 8.05, true);
  solid(DX0, DX0 + 0.6, 7.06, 9.04);
  for (const zz of [7.55, 8.55]) {
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.11, 20, 1, true), porcelain);
    basin.position.set(DX0 + 0.32, 0.95, zz);
    root.add(basin);
    const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.2, 8), chrome);
    tap.position.set(DX0 + 0.12, 1.03, zz);
    tap.rotation.z = -0.35;
    root.add(tap);
  }
  lining(1.7, 0.85, mirrorGlass, DX0 + 0.02, 1.62, 8.05, Math.PI / 2);
  box(1.78, 0.06, 0.06, brassMat, DX0 + 0.05, 1.19, 8.05);
  box(1.78, 0.06, 0.06, brassMat, DX0 + 0.05, 2.06, 8.05);
  // towel dispenser
  box(0.3, 0.34, 0.12, chrome, DX1 - 0.08, 1.35, 7.1, true);

  // two stalls at the back
  for (let i = 0; i < 2; i++) {
    const sx0 = DX0 + i * (DX1 - DX0) / 2;
    const sx1 = DX0 + (i + 1) * (DX1 - DX0) / 2;
    const cx = (sx0 + sx1) / 2;
    // side partition
    box(0.05, 2.2, 1.56, darkWood, sx0 + 0.03, 1.1, 10.72);
    // front post + open door
    box(0.06, 2.2, 0.06, chrome, sx1 - 0.06, 1.1, 9.96);
    const d = new THREE.Mesh(new THREE.BoxGeometry(0.62, 2.1, 0.04), lacquer);
    d.position.set(cx + 0.32, 1.05, 9.96);
    d.rotation.y = -1.35;
    root.add(d);
    // wc pan
    const pan = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.4, 0.52), porcelain);
    pan.position.set(cx, 0.22, 11.1);
    pan.castShadow = true;
    root.add(pan);
    const tank = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.16), porcelain);
    tank.position.set(cx, 0.62, 11.32);
    root.add(tank);
    const seatRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.035, 8, 18), porcelain);
    seatRing.rotation.x = Math.PI / 2;
    seatRing.position.set(cx, 0.43, 11.05);
    root.add(seatRing);
  }
  solid(DX0, DX0 + 0.06, 9.95, 11.5);
  solid(DX0 + (DX1 - DX0) / 2 - 0.03, DX0 + (DX1 - DX0) / 2 + 0.03, 9.95, 11.5);

  // ---- Herren: x 14.6…16.6 ----
  const HX0 = MID + 0.1;
  const HX1 = TX1 - T;
  floorPanel(HX0, HX1, TZ0 + T, TZ1 - T, herrenFloor);
  lining(HX1 - HX0, CEIL, herrenTile, HX0 + 0.01, CEIL / 2, (TZ0 + TZ1) / 2, Math.PI / 2);
  lining(HX1 - HX0, CEIL, herrenTile, HX1 - 0.01, CEIL / 2, (TZ0 + TZ1) / 2, -Math.PI / 2);
  lining(HX1 - HX0, CEIL, herrenTile, (HX0 + HX1) / 2, CEIL / 2, TZ1 - T - 0.01, Math.PI);
  lining(HX1 - HX0, CEIL, herrenTile, (HX0 + HX1) / 2, CEIL / 2, TZ0 + T + 0.01, 0);
  ceiling(HX0, HX1, TZ0 + T, TZ1 - T);
  ceilingLamp((HX0 + HX1) / 2, TZ0 + 2.3, 0xdfeaff, 5.5, 6.2);

  // sinks along the right wall
  box(0.56, 0.84, 1.5, darkWood, HX1 - 0.29, 0.42, 7.75, true);
  box(0.6, 0.06, 1.56, stoneTop, HX1 - 0.3, 0.88, 7.75, true);
  solid(HX1 - 0.6, HX1, 6.98, 8.52);
  for (const zz of [7.35, 8.15]) {
    const basin = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 0.34), porcelain);
    basin.position.set(HX1 - 0.3, 0.92, zz);
    root.add(basin);
    const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.2, 8), chrome);
    tap.position.set(HX1 - 0.11, 1.02, zz);
    tap.rotation.z = 0.35;
    root.add(tap);
  }
  lining(1.5, 0.8, mirrorGlass, HX1 - 0.02, 1.6, 7.75, -Math.PI / 2);

  // urinals on the partition side
  for (const zz of [7.05, 7.95]) {
    const u = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.24, 4, 12), porcelain);
    u.position.set(HX0 + 0.2, 1.02, zz);
    u.castShadow = true;
    root.add(u);
    const lip = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 14), chrome);
    lip.position.set(HX0 + 0.2, 1.24, zz);
    root.add(lip);
  }
  solid(HX0, HX0 + 0.35, 6.8, 8.25);

  // stalls at the back
  box(0.05, 2.2, 1.56, darkWood, HX0 + (HX1 - HX0) / 2, 1.1, 10.72);
  box(0.05, 2.2, 1.56, darkWood, HX1 - 0.06, 1.1, 10.72);
  for (let i = 0; i < 2; i++) {
    const sx0 = HX0 + i * (HX1 - HX0) / 2;
    const sx1 = HX0 + (i + 1) * (HX1 - HX0) / 2;
    const cx = (sx0 + sx1) / 2;
    const d = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.1, 0.04), lacquer);
    d.position.set(cx - 0.3, 1.05, 9.96);
    d.rotation.y = 1.35;
    root.add(d);
    const pan = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.4, 0.52), porcelain);
    pan.position.set(cx, 0.22, 11.1);
    pan.castShadow = true;
    root.add(pan);
    const tank = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.42, 0.16), porcelain);
    tank.position.set(cx, 0.62, 11.32);
    root.add(tank);
  }
  solid(HX0 + (HX1 - HX0) / 2 - 0.03, HX0 + (HX1 - HX0) / 2 + 0.03, 9.95, 11.5);

  /* ================================================================
     2. STAFF ROOM (left)
     ================================================================ */
  const SX0 = -16.8;
  const SX1 = -11.6;
  const SZ0 = 6.2;
  const SZ1 = 11.7;
  const staffDoor = [-14.86, -13.64];

  clad(SX0, SX0 + T, SZ0, SZ1);
  clad(SX1 - T, SX1, SZ0, SZ1);
  clad(SX0, SX1, SZ1 - T, SZ1);
  frontWall(SX0, SX1, SZ0, SZ0 + T, [{ x0: staffDoor[0], x1: staffDoor[1] }]);

  doorFrame(staffDoor[0], staffDoor[1], SZ0 + 0.1);
  doorLeaf(staffDoor[1], SZ0 + 0.16, staffDoor[1] - staffDoor[0] - 0.06, -1);
  doorSign('Staff only', (staffDoor[0] + staffDoor[1]) / 2, SZ0 - 0.03, {
    color: '#f0c9a2',
    bg: '#170a0a',
    w: 1.25,
    glow: 0x7a2a10,
  });

  const IX0 = SX0 + T;
  const IX1 = SX1 - T;
  const IZ0 = SZ0 + T;
  const IZ1 = SZ1 - T;
  const icx = (IX0 + IX1) / 2;
  const icz = (IZ0 + IZ1) / 2;

  floorPanel(IX0, IX1, IZ0, IZ1, parquet);
  lining(IZ1 - IZ0, CEIL, velvetWall, IX0 + 0.01, CEIL / 2, icz, Math.PI / 2);
  lining(IZ1 - IZ0, CEIL, velvetWall, IX1 - 0.01, CEIL / 2, icz, -Math.PI / 2);
  lining(IX1 - IX0, CEIL, velvetWall, icx, CEIL / 2, IZ1 - 0.01, Math.PI);
  lining(IX1 - IX0, CEIL, velvetWall, icx, CEIL / 2, IZ0 + 0.01, 0);
  ceiling(IX0, IX1, IZ0, IZ1);
  ceilingLamp(icx, icz, 0xff7a45, 6, 7);

  // wainscot around the inside
  for (const [w, d, x, z] of [
    [IX1 - IX0, 0.05, icx, IZ0 + 0.05],
    [IX1 - IX0, 0.05, icx, IZ1 - 0.05],
    [0.05, IZ1 - IZ0, IX0 + 0.05, icz],
    [0.05, IZ1 - IZ0, IX1 - 0.05, icz],
  ]) {
    box(w, 1.15, d, wainscot, x, 0.575, z);
  }
  // gold picture rail
  box(IX1 - IX0, 0.05, 0.05, brassMat, icx, 1.16, IZ1 - 0.06);
  box(IX1 - IX0, 0.05, 0.05, brassMat, icx, 1.16, IZ0 + 0.06);

  // rug
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), velvet);
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(-14.0, 0.02, 9.0);
  rug.receiveShadow = true;
  root.add(rug);

  // safe on the back wall
  box(0.9, 1.0, 0.42, new THREE.MeshStandardMaterial({ color: 0x1c2320, metalness: 0.85, roughness: 0.34 }), -14.0, 0.55, IZ1 - 0.24, true);
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 20), brassMat);
  dial.rotation.x = Math.PI / 2;
  dial.position.set(-14.0, 0.62, IZ1 - 0.47);
  root.add(dial);
  // gravierte Messingplakette auf der Safetür
  const safePlate = textPlate('Privé', { w: 0.36, h: 0.1, size: 46, color: '#e6c98a', bg: '#1a211d' });
  safePlate.position.set(-14.0, 0.94, IZ1 - 0.472);
  safePlate.rotation.y = Math.PI;
  root.add(safePlate);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.018, 8, 20), brassMat);
  handle.position.set(-13.78, 0.62, IZ1 - 0.47);
  root.add(handle);
  solid(-14.5, -13.5, IZ1 - 0.5, IZ1);

  // coat rack
  const rackX = -16.2;
  const rackZ = 7.15;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.9, 10), darkWood);
  pole.position.set(rackX, 0.95, rackZ);
  pole.castShadow = true;
  root.add(pole);
  const rackFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.05, 14), darkWood);
  rackFoot.position.set(rackX, 0.03, rackZ);
  root.add(rackFoot);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const hook = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.26, 6), brassMat);
    hook.position.set(rackX + Math.cos(a) * 0.1, 1.86, rackZ + Math.sin(a) * 0.1);
    hook.rotation.z = Math.cos(a) * 0.7;
    hook.rotation.x = Math.sin(a) * 0.7;
    root.add(hook);
  }
  solid(rackX - 0.3, rackX + 0.3, rackZ - 0.3, rackZ + 0.3);

  // side table with a decanter and three glasses
  box(0.7, 0.78, 0.7, darkWood, -16.15, 0.39, 10.15, true);
  box(0.74, 0.05, 0.74, stoneTop, -16.15, 0.8, 10.15, true);
  solid(-16.52, -15.78, 9.78, 10.52);
  const decanter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.12, 0.26, 14),
    new THREE.MeshPhysicalMaterial({
      color: 0x6b3a12,
      metalness: 0.1,
      roughness: 0.08,
      transparent: true,
      opacity: 0.82,
      envMapIntensity: 1.6,
      clearcoat: 1,
    })
  );
  decanter.position.set(-16.15, 0.95, 10.15);
  root.add(decanter);
  const stopper = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), brassMat);
  stopper.position.set(-16.15, 1.11, 10.15);
  root.add(stopper);
  for (let i = 0; i < 3; i++) {
    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.028, 0.09, 12, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: 0xdfe9e4,
        metalness: 0,
        roughness: 0.05,
        transparent: true,
        opacity: 0.35,
        envMapIntensity: 1.8,
        side: THREE.DoubleSide,
      })
    );
    glass.position.set(-16.34 + i * 0.13, 0.87, 9.98);
    root.add(glass);
  }

  // two red wall lamps
  for (const [lx, lz, ry] of [
    [IX0 + 0.09, 7.6, Math.PI / 2],
    [IX1 - 0.09, 7.6, -Math.PI / 2],
  ]) {
    const shade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.09, 0.22, 16, 1, true),
      new THREE.MeshStandardMaterial({
        color: 0x7a1a12,
        emissive: 0xff6a35,
        emissiveIntensity: 0.75,
        roughness: 0.7,
        side: THREE.DoubleSide,
      })
    );
    shade.position.set(lx, 2.25, lz);
    root.add(shade);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 6), brassMat);
    arm.position.set(lx + (ry > 0 ? 0.1 : -0.1), 2.36, lz);
    arm.rotation.z = Math.PI / 2;
    root.add(arm);
  }

  // a discreet plate on the wall, close to the door
  const plaque = textPlate('Privé', { w: 0.7, h: 0.2, size: 76, color: '#c9a86a', bg: '#1a0c0c' });
  plaque.position.set(icx, 1.72, IZ0 + 0.07);
  root.add(plaque);

  /* ------------------------------------------------------------ doors */
  doorways.push({ id: 'damen', label: 'Damen', pos: [13.33, 0, 5.95] });
  doorways.push({ id: 'herren', label: 'Herren', pos: [15.73, 0, 5.95] });
  doorways.push({ id: 'staff', label: 'Staff only', pos: [-14.25, 0, 5.95] });

  return { colliders, doorways };
}
