import * as THREE from 'three';
import { felt, wood, canvas, tex, normalFrom, dieFace } from '../tex.js';
import { tableBase, chipMesh, brassMat, darkBrassMat, rnd, r2, eur } from '../props.js';
import { createAnimator } from '../anim.js';

/* ------------------------------------------------------------------
   Sic Bo: three ivory dice in a shallow tray, and a felt cloth with
   Klein / Groß / Gerade / Ungerade / Dreifach and the totals 4–17.
   Chips are placed by clicking the cloth itself.
------------------------------------------------------------------- */

const MIN = 10;
const CW = 2.25;
const CD = 0.98;
const CLOTH_Z = 0.5;
const PX = 2048;
const PY = 892;

const TOTAL_PAY = { 4: 60, 5: 30, 6: 17, 7: 12, 8: 8, 9: 6, 10: 6, 11: 6, 12: 6, 13: 8, 14: 12, 15: 17, 16: 30, 17: 60 };

/* Cell geometry in canvas pixels — one source of truth for the artwork
   and for the invisible hit planes laid over the felt. */
const GAP = 8;
const M = 24;
const ROW_A = { y: 104, h: 186 };
const ROW_B = { y: 300, h: 142 };
const ROW_C = { y: 452, h: 184 };
const ROW_D = { y: 646, h: 184 };
const W3 = (2024 - M - GAP * 2) / 3;
const W2 = (2024 - M - GAP) / 2;
const W7 = (2024 - M - GAP * 6) / 7;

const CELLS = [];
function pushCells() {
  CELLS.push({ key: 'small', x: M, y: ROW_A.y, w: W3, h: ROW_A.h, label: 'KLEIN', sub: '4 – 10 · 1 : 1' });
  CELLS.push({ key: 'big', x: M + W3 + GAP, y: ROW_A.y, w: W3, h: ROW_A.h, label: 'GROSS', sub: '11 – 17 · 1 : 1' });
  CELLS.push({ key: 'triple', x: M + (W3 + GAP) * 2, y: ROW_A.y, w: W3, h: ROW_A.h, label: 'DREIFACH', sub: '30 : 1' });
  CELLS.push({ key: 'even', x: M, y: ROW_B.y, w: W2, h: ROW_B.h, label: 'GERADE', sub: '1 : 1' });
  CELLS.push({ key: 'odd', x: M + W2 + GAP, y: ROW_B.y, w: W2, h: ROW_B.h, label: 'UNGERADE', sub: '1 : 1' });
  for (let n = 4; n <= 17; n++) {
    const i = (n - 4) % 7;
    const row = n <= 10 ? ROW_C : ROW_D;
    CELLS.push({
      key: 't' + n,
      x: M + i * (W7 + GAP),
      y: row.y,
      w: W7,
      h: row.h,
      label: String(n),
      sub: `${TOTAL_PAY[n]} : 1`,
      total: true,
    });
  }
}
pushCells();

function clothTexture() {
  const cv = canvas(PX, PY);
  const c = cv.getContext('2d');

  const g = c.createLinearGradient(0, 0, 0, PY);
  g.addColorStop(0, '#0f5140');
  g.addColorStop(0.55, '#0b3f30');
  g.addColorStop(1, '#0d4936');
  c.fillStyle = g;
  c.fillRect(0, 0, PX, PY);

  // woven felt
  c.globalAlpha = 0.13;
  for (let i = 0; i < PX; i += 3) {
    c.strokeStyle = i % 6 ? '#0a3527' : '#177d5d';
    c.beginPath();
    c.moveTo(i, 0);
    c.lineTo(i, PY);
    c.stroke();
  }
  for (let i = 0; i < PY; i += 3) {
    c.strokeStyle = i % 6 ? '#0a3527' : '#177d5d';
    c.beginPath();
    c.moveTo(0, i);
    c.lineTo(PX, i);
    c.stroke();
  }
  c.globalAlpha = 1;

  // soft vignette
  const vg = c.createRadialGradient(PX / 2, PY / 2, PY * 0.2, PX / 2, PY / 2, PY * 1.1);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.32)');
  c.fillStyle = vg;
  c.fillRect(0, 0, PX, PY);

  const gold = 'rgba(226, 198, 132, 0.6)';
  const cream = '#f4ecd6';
  const muted = 'rgba(226, 205, 164, 0.55)';

  // header
  c.fillStyle = cream;
  c.font = '600 46px "Cormorant Garamond", Georgia, serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText('S I C   B O', PX / 2, 50);
  c.fillStyle = muted;
  c.font = '500 17px "Inter", system-ui, sans-serif';
  c.fillText('DREI WÜRFEL · ZAHLEN 1 BIS 6', PX / 2, 84);

  // three little dice in the header corners
  function pip(x, y) {
    c.beginPath();
    c.arc(x, y, 3.4, 0, Math.PI * 2);
    c.fill();
  }
  c.save();
  c.globalAlpha = 0.55;
  for (const [dx, n] of [[M + 34, 5], [PX - M - 34, 4]]) {
    c.strokeStyle = gold;
    c.lineWidth = 1.6;
    c.strokeRect(dx - 16, 42 - 16, 32, 32);
    c.fillStyle = 'rgba(232, 205, 144, 0.7)';
    const layout = {
      4: [[-8, -8], [8, -8], [-8, 8], [8, 8]],
      5: [[-8, -8], [8, -8], [0, 0], [-8, 8], [8, 8]],
    }[n];
    for (const [ox, oy] of layout) pip(dx + ox, 42 + oy);
  }
  c.restore();

  const cell = (x, y, w, h, { fill = 'rgba(255,255,255,0.028)', strong = false } = {}) => {
    c.fillStyle = fill;
    c.fillRect(x, y, w, h);
    c.strokeStyle = strong ? 'rgba(232, 205, 144, 0.75)' : gold;
    c.lineWidth = strong ? 3 : 2;
    c.strokeRect(x + 1, y + 1, w - 2, h - 2);
  };

  for (const cl of CELLS) {
    const strong = cl.key === 'triple';
    cell(cl.x, cl.y, cl.w, cl.h, {
      fill: strong ? 'rgba(163, 35, 29, 0.28)' : 'rgba(255,255,255,0.028)',
      strong,
    });
    const cx = cl.x + cl.w / 2;
    const cy = cl.y + cl.h / 2;
    if (cl.total) {
      c.fillStyle = cream;
      c.font = '600 76px "Cormorant Garamond", Georgia, serif';
      c.fillText(cl.label, cx, cy - 22);
      c.fillStyle = muted;
      c.font = '500 19px "Inter", system-ui, sans-serif';
      c.fillText(cl.sub, cx, cy + 42);
    } else {
      c.fillStyle = cream;
      c.font = '600 38px "Inter", system-ui, sans-serif';
      c.fillText(cl.label, cx, cy - 16);
      c.fillStyle = muted;
      c.font = '500 20px "Inter", system-ui, sans-serif';
      c.fillText(cl.sub, cx, cy + 30);
    }
  }

  // footnote
  c.fillStyle = 'rgba(226, 205, 164, 0.42)';
  c.font = '500 17px "Inter", system-ui, sans-serif';
  c.textAlign = 'center';
  c.fillText('KLEIN, GROSS, GERADE UND UNGERADE VERLIEREN BEI EINEM DREIFACH', PX / 2, PY - 34);

  // engraved border
  c.strokeStyle = 'rgba(226, 198, 132, 0.55)';
  c.lineWidth = 4;
  c.strokeRect(8, 8, PX - 16, PY - 16);
  c.strokeStyle = 'rgba(226, 198, 132, 0.2)';
  c.lineWidth = 1.5;
  c.strokeRect(18, 18, PX - 36, PY - 36);

  return tex(cv, { aniso: 16 });
}

/** Which face shows on +Y for a given rolled value. */
const BASE_EULER = {
  1: [0, 0, 0],
  6: [Math.PI, 0, 0],
  2: [-Math.PI / 2, 0, 0],
  5: [Math.PI / 2, 0, 0],
  3: [0, 0, Math.PI / 2],
  4: [0, 0, -Math.PI / 2],
};
const UP = new THREE.Vector3(0, 1, 0);

function faceUp(value) {
  const base = new THREE.Quaternion().setFromEuler(new THREE.Euler(...BASE_EULER[value]));
  const spin = new THREE.Quaternion().setFromAxisAngle(UP, rnd(0, Math.PI * 2));
  return spin.multiply(base);
}

export function createDice(ctx) {
  const station = new THREE.Group();
  station.position.set(6.1, 0, 1.0);
  ctx.scene.add(station);

  const woodTex = wood([1, 1], true);
  const feltTex = felt([3, 3]);
  const base = tableBase({ w: 2.4, d: 2.0, h: 0.82, feltTex, woodTex });
  station.add(base.group);

  // surfaceY sits just above the table's brass inlay so our felt always reads clean.
  const topY = base.topY;
  const surfaceY = topY + 0.018;

  // full playing surface (hides the brass inlay under the artwork)
  const playing = new THREE.Mesh(
    new THREE.PlaneGeometry(2.34, 1.94),
    new THREE.MeshStandardMaterial({
      map: feltTex.map,
      normalMap: feltTex.normal,
      roughnessMap: feltTex.rough,
      roughness: 0.94,
      metalness: 0,
    })
  );
  playing.rotation.x = -Math.PI / 2;
  playing.position.set(0, surfaceY - 0.001, 0);
  playing.receiveShadow = true;
  station.add(playing);

  // betting cloth
  const clothTex = clothTexture();
  const cloth = new THREE.Mesh(
    new THREE.PlaneGeometry(CW, CD),
    new THREE.MeshStandardMaterial({
      map: clothTex,
      normalMap: tex(normalFrom(clothTex.image, 0.65), { srgb: false }),
      roughness: 0.93,
      metalness: 0,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    })
  );
  cloth.rotation.x = -Math.PI / 2;
  cloth.position.set(0, surfaceY + 0.001, CLOTH_Z);
  cloth.receiveShadow = true;
  station.add(cloth);

  // brass frame around the cloth
  for (const [w, d, x, z] of [
    [CW + 0.05, 0.01, 0, CLOTH_Z - CD / 2],
    [CW + 0.05, 0.01, 0, CLOTH_Z + CD / 2],
    [0.01, CD, -CW / 2, CLOTH_Z],
    [0.01, CD, CW / 2, CLOTH_Z],
  ]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.007, d), brassMat);
    bar.position.set(x, surfaceY + 0.002, z);
    station.add(bar);
  }

  /* ------------------------------------------------------- dice tray */
  const trayZ = -0.5;
  const trayW = 1.84;
  const trayD = 0.92;
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x33150f, roughness: 0.62, metalness: 0.06 });
  const rimH = 0.028;
  for (const [w, d, x, z] of [
    [trayW, 0.035, 0, trayZ - trayD / 2],
    [trayW, 0.035, 0, trayZ + trayD / 2],
    [0.035, trayD, -trayW / 2, trayZ],
    [0.035, trayD, trayW / 2, trayZ],
  ]) {
    const rim = new THREE.Mesh(new THREE.BoxGeometry(w, rimH, d), rimMat);
    rim.position.set(x, surfaceY + rimH / 2, z);
    rim.castShadow = true;
    rim.receiveShadow = true;
    station.add(rim);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.006, d), brassMat);
    rail.position.set(x, surfaceY + rimH + 0.002, z);
    station.add(rail);
  }
  // corner posts
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.05, 12), brassMat);
      post.position.set(sx * trayW * 0.5, surfaceY + 0.022, trayZ + sz * trayD * 0.5);
      post.castShadow = true;
      station.add(post);
    }
  }

  /* ------------------------------------------------------------ dice */
  const DIE = 0.13;
  const dieGeo = new THREE.BoxGeometry(DIE, DIE, DIE);
  const faceMats = {
    1: new THREE.MeshStandardMaterial({ map: dieFace(1), roughness: 0.34, metalness: 0.02, envMapIntensity: 0.7 }),
    2: new THREE.MeshStandardMaterial({ map: dieFace(2), roughness: 0.34, metalness: 0.02, envMapIntensity: 0.7 }),
    3: new THREE.MeshStandardMaterial({ map: dieFace(3), roughness: 0.34, metalness: 0.02, envMapIntensity: 0.7 }),
    4: new THREE.MeshStandardMaterial({ map: dieFace(4), roughness: 0.34, metalness: 0.02, envMapIntensity: 0.7 }),
    5: new THREE.MeshStandardMaterial({ map: dieFace(5), roughness: 0.34, metalness: 0.02, envMapIntensity: 0.7 }),
    6: new THREE.MeshStandardMaterial({ map: dieFace(6), roughness: 0.34, metalness: 0.02, envMapIntensity: 0.7 }),
  };
  // +x, -x, +y, -y, +z, -z  →  3, 4, 1, 6, 2, 5
  const dieMats = [faceMats[3], faceMats[4], faceMats[1], faceMats[6], faceMats[2], faceMats[5]];

  const HOME = [
    new THREE.Vector3(-0.26, 0, -0.4),
    new THREE.Vector3(0.03, 0, -0.55),
    new THREE.Vector3(0.27, 0, -0.37),
  ];
  const rests = HOME.map((p) => p.clone());

  const dice = HOME.map((p, i) => {
    const m = new THREE.Mesh(dieGeo, dieMats);
    m.castShadow = true;
    m.receiveShadow = true;
    m.position.set(p.x, surfaceY + DIE / 2, p.z);
    m.quaternion.copy(faceUp(i + 1));
    station.add(m);
    return m;
  });

  // dice cup (leather, resting at the right corner)
  const cup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.068, 0.17, 20, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x3a120d, roughness: 0.72, metalness: 0.03, side: THREE.DoubleSide })
  );
  cup.rotation.z = Math.PI / 2;
  cup.position.set(1.03, surfaceY + 0.076, -0.72);
  cup.castShadow = true;
  station.add(cup);
  const cupRim = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.007, 8, 24), brassMat);
  cupRim.rotation.y = Math.PI / 2;
  cupRim.position.set(1.115, surfaceY + 0.076, -0.72);
  station.add(cupRim);

  // house chip float, tucked behind the dice tray so it never hides a bet
  const float = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.014, 0.1), darkBrassMat);
  float.position.set(-1.04, surfaceY + 0.007, -0.55);
  station.add(float);
  for (let i = 0; i < 2; i++) {
    const chip = chipMesh([25, 100][i]);
    chip.position.set(-1.1 + i * 0.11, surfaceY + 0.02, -0.55);
    station.add(chip);
  }

  /* --------------------------------------------------------- betting */
  const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
  const hits = [];
  const bets = new Map();
  const chipMeshes = [];
  let lastBets = null;
  let busy = false;
  let runId = 0;

  const toLocal = (px, py) => ({
    x: (px / PX - 0.5) * CW,
    z: (py / PY - 0.5) * CD + CLOTH_Z,
  });

  for (const cl of CELLS) {
    const c = toLocal(cl.x + cl.w / 2, cl.y + cl.h / 2);
    const m = new THREE.Mesh(new THREE.PlaneGeometry((cl.w / PX) * CW, (cl.h / PY) * CD), hitMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(c.x, surfaceY + 0.008, c.z);
    m.userData = { bet: cl.key, cx: c.x, cz: c.z };
    station.add(m);
    hits.push(m);
  }

  function total() {
    let t = 0;
    for (const b of bets.values()) t += b.amount;
    return t;
  }

  function placeChip(key, amount) {
    const hit = hits.find((h) => h.userData.bet === key);
    if (!hit) return;
    const entry = bets.get(key) || { amount: 0, chips: [] };
    const idx = entry.chips.length;
    const m = chipMesh(amount);
    m.position.set(
      hit.userData.cx + rnd(-0.014, 0.014),
      surfaceY + 0.014 + idx * 0.0085,
      hit.userData.cz + rnd(-0.014, 0.014)
    );
    m.rotation.y = rnd(0, Math.PI);
    m.userData.appear = 0;
    m.userData.baseY = m.position.y;
    m.position.y += 0.13;
    entry.chips.push(m);
    entry.amount = r2(entry.amount + amount);
    bets.set(key, entry);
    chipMeshes.push(m);
    station.add(m);
  }

  function place(key) {
    if (busy) return;
    const amount = ctx.chip();
    if (!ctx.store.can(amount)) {
      ctx.toast('Nicht genug Guthaben für diesen Jeton');
      return;
    }
    ctx.spend(amount);
    placeChip(key, amount);
    ctx.audio.chip();
    ctx.setStake(total());
    renderActions(ctx.actions);
  }

  function clearBets(silent = false) {
    if (busy) return;
    const refund = total();
    if (refund > 0) ctx.win(refund);
    for (const entry of bets.values()) for (const c of entry.chips) station.remove(c);
    for (let i = chipMeshes.length - 1; i >= 0; i--) {
      if (!station.children.includes(chipMeshes[i])) chipMeshes.splice(i, 1);
    }
    bets.clear();
    ctx.setStake(0);
    ctx.renderAccount();
    if (!silent) renderActions(ctx.actions);
  }

  function repeat() {
    if (busy || !lastBets) return;
    const wanted = r2(lastBets.reduce((a, b) => a + b.amount, 0));
    if (!ctx.store.can(wanted)) {
      ctx.toast(`Für die Wiederholung fehlen ${eur(wanted - ctx.store.room())}`);
      return;
    }
    clearBets(true);
    for (const b of lastBets) placeChip(b.key, b.amount);
    ctx.audio.chip();
    ctx.setStake(total());
    ctx.renderAccount();
    renderActions(ctx.actions);
  }

  /* --------------------------------------------------------- payouts */
  function multiplier(key, sum, triple) {
    if (key === 'small') return !triple && sum >= 4 && sum <= 10 ? 2 : 0;
    if (key === 'big') return !triple && sum >= 11 && sum <= 17 ? 2 : 0;
    if (key === 'even') return !triple && sum % 2 === 0 ? 2 : 0;
    if (key === 'odd') return !triple && sum % 2 === 1 ? 2 : 0;
    if (key === 'triple') return triple ? 31 : 0;
    if (key.charAt(0) === 't') {
      const n = Number(key.slice(1));
      return n === sum ? TOTAL_PAY[n] + 1 : 0;
    }
    return 0;
  }

  /* ------------------------------------------------------------ roll */
  const anim = createAnimator();

  function animateDie(die, value, index) {
    const end = new THREE.Vector3(
      rests[index].x + rnd(-0.04, 0.04),
      surfaceY + DIE / 2,
      rests[index].z + rnd(-0.04, 0.04)
    );
    const start = new THREE.Vector3(end.x * 0.25 + rnd(-0.05, 0.05), surfaceY + 0.62, 0.06);
    die.position.copy(start);

    const q0 = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(rnd(0, Math.PI * 2), rnd(0, Math.PI * 2), rnd(0, Math.PI * 2))
    );
    const qEnd = faceUp(value);
    const axis = new THREE.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize();

    const mix = new THREE.Quaternion();
    const spinQ = new THREE.Quaternion();
    const dur = 1.45 + index * 0.09;

    return anim.run(dur, (u) => {
      const fall = Math.min(1, u / 0.66);
      const bounce = u < 0.66
        ? Math.abs(Math.sin(fall * Math.PI * 2.6)) * (1 - fall) * 0.09
        : Math.abs(Math.sin(((u - 0.66) / 0.34) * Math.PI * 2)) * 0.035 * (1 - u);
      die.position.set(
        start.x + (end.x - start.x) * fall + Math.sin(u * 8 + index) * 0.018 * (1 - fall),
        surfaceY + DIE / 2 + (1 - fall) * (1 - fall) * 0.6 + bounce,
        start.z + (end.z - start.z) * fall
      );
      const k = Math.min(1, Math.max(0, (u - 0.08) / 0.92));
      mix.copy(q0).slerp(qEnd, k * k * (3 - 2 * k));
      spinQ.setFromAxisAngle(axis, (1 - u) * (1 - u) * 15);
      die.quaternion.copy(mix).multiply(spinQ);
    }).then(() => {
      die.position.copy(end);
      die.quaternion.copy(qEnd);
      rests[index].set(end.x, 0, end.z);
    });
  }

  async function settle(values) {
    const sum = values[0] + values[1] + values[2];
    const triple = values[0] === values[1] && values[1] === values[2];

    let ret = 0;
    let stake = 0;
    for (const [key, b] of bets) {
      stake += b.amount;
      const m = multiplier(key, sum, triple);
      if (m > 0) ret += b.amount * m;
    }
    ret = r2(ret);
    stake = r2(stake);
    if (ret > 0) ctx.win(ret);

    const net = r2(ret - stake);
    if (ret > 0) ctx.audio.win(ret > stake * 3);
    else ctx.audio.lose();

    ctx.flash(
      String(sum),
      `${values.join(' · ')}${triple ? ' · Dreifach' : ''} · ${net >= 0 ? '+' : ''}${eur(net)}`,
      net > 0 ? 'win' : net === 0 ? '' : 'lose'
    );

    // sweep the chips off the cloth
    for (const b of bets.values()) {
      for (const c of b.chips) {
        c.userData.sweep = 0;
        c.userData.baseY = c.position.y;
      }
    }
    bets.clear();
    ctx.setStake(0);
    ctx.renderAccount();

    await anim.wait(0.5);
    ctx.afterRound();
  }

  async function roll() {
    if (busy) return;
    const stake = total();
    if (stake < MIN) {
      ctx.toast(`Mindesteinsatz ${eur(MIN)} — setzen Sie mehr Jetons.`);
      return;
    }
    busy = true;
    const token = ++runId;
    lastBets = Array.from(bets.entries()).map(([key, b]) => ({ key, amount: b.amount }));
    renderActions(ctx.actions);
    ctx.setHint('Die Würfel sind unterwegs …');
    ctx.audio.dice();

    const values = [0, 1, 2].map(() => 1 + Math.floor(Math.random() * 6));
    await Promise.all(dice.map((d, i) => animateDie(d, values[i], i)));
    if (token !== runId) return;

    await settle(values);
    if (token !== runId) return;

    busy = false;
    ctx.setHint('Klicken Sie auf den Filz, um Jetons zu setzen.');
    renderActions(ctx.actions);
  }

  /* ----------------------------------------------------- interaction */
  function pick(raycaster) {
    const hit = raycaster.intersectObjects(hits, false)[0];
    return hit ? hit.object : null;
  }
  function onPointer(raycaster) {
    if (busy) return;
    const hit = pick(raycaster);
    if (hit) place(hit.userData.bet);
  }
  function hover(raycaster) {
    if (busy) return false;
    return !!pick(raycaster);
  }

  function renderActions(box) {
    box.innerHTML = '';
    box.appendChild(ctx.button('Würfeln', roll, { primary: true, disabled: busy || total() < MIN }));
    box.appendChild(ctx.button('Einsätze löschen', () => clearBets(), { disabled: busy || total() === 0 }));
    box.appendChild(ctx.button('Letzte Einsätze', repeat, { disabled: busy || !lastBets }));
  }

  function update(dt) {
    anim.update(dt);
    for (const c of chipMeshes) {
      if (c.userData.appear !== undefined && c.userData.appear < 1) {
        c.userData.appear = Math.min(1, c.userData.appear + dt * 7);
        const u = c.userData.appear;
        c.position.y = c.userData.baseY + (1 - u) * (1 - u) * 0.13;
      }
      if (c.userData.sweep !== undefined) {
        c.userData.sweep += dt * 2.2;
        const u = Math.min(1, c.userData.sweep);
        c.position.y = c.userData.baseY - u * 0.32;
        c.scale.setScalar(Math.max(0.001, 1 - u));
        if (u >= 1 && station.children.includes(c)) station.remove(c);
      }
    }
  }

  return {
    id: 'dice',
    name: 'Sic Bo',
    blurb: 'Drei Würfel, ein Wurf. Klein, Groß, Dreifach oder eine exakte Summe.',
    tagline: 'Sic Bo — drei Würfel fallen, und mit ihnen jede Wette auf dem Filz.',
    hint: 'Klicken Sie auf den Filz, um Jetons zu setzen.',
    meta: ['ab 10 €', '180 : 1'],
    camera: { pos: [6.1, 2.6, 5.25], look: [6.1, 1.0, 0.95], fov: 40 },
    station,
    stake: total,
    enter() {
      renderActions(ctx.actions);
      ctx.setStake(total());
      ctx.setHint('Klicken Sie auf den Filz, um Jetons zu setzen.');
    },
    leave() {},
    update,
    onPointer,
    hover,
    renderActions,
    reset() {
      runId++;
      busy = false;
      anim.clear();
      clearBets(true);
      lastBets = null;
      dice.forEach((d, i) => {
        d.position.set(HOME[i].x, surfaceY + DIE / 2, HOME[i].z);
        d.quaternion.copy(faceUp(i + 1));
        rests[i].set(HOME[i].x, 0, HOME[i].z);
      });
    },
  };
}
