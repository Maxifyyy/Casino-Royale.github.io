import * as THREE from 'three';
import { felt, wood, canvas, tex } from '../tex.js';
import { chipMesh, cardMesh, revealCard, deck, brassMat, darkBrassMat, eur, r2, tableLamp } from '../props.js';
import { createAnimator } from '../anim.js';

/* ------------------------------------------------------------------
   Poker · Staff Only — Texas Hold'em at a round table behind the
   unmarked door. One hand per round: buy in for 500 €, blinds 25/50,
   three opponents, best five of seven at showdown.
------------------------------------------------------------------- */

const BUYIN = 500;
const SB = 25;
const BB = 50;
const SEATS = 4;
const SEAT_NAMES = ['Du', 'Viktor', 'Contessa', 'M. Duval'];
const SEAT_STYLE = [
  { suit: 0x1c2430, skin: 0xb98e6a, hair: 0x120f0c },
  { suit: 0x1a1a20, skin: 0xc9a184, hair: 0x2a2018 },
  { suit: 0x2a1420, skin: 0xa9785c, hair: 0x1b1210 },
  { suit: 0x14202a, skin: 0xcbab8e, hair: 0x3a332c },
];

export const HAND_NAMES = [
  'Höchste Karte',
  'Paar',
  'Zwei Paare',
  'Drilling',
  'Straße',
  'Flush',
  'Full House',
  'Vierling',
  'Straight Flush',
];

/* ---------------------------------------------------- hand evaluation */

/** Score exactly five cards as [category, ...tiebreakers], high is better. */
export function evaluate5(cards) {
  const ranks = cards.map((c) => c.r).sort((a, b) => b - a);
  const suits = cards.map((c) => c.s);
  const flush = suits.every((s) => s === suits[0]);

  const counts = new Map();
  for (const r of ranks) counts.set(r, (counts.get(r) || 0) + 1);
  const groups = [...counts.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0]);

  const uniq = [...new Set(ranks)];
  let straightHigh = 0;
  if (uniq.length === 5) {
    if (uniq[0] - uniq[4] === 4) straightHigh = uniq[0];
    // wheel: A-2-3-4-5 counts as a five-high straight
    else if (uniq[0] === 14 && uniq[1] === 5 && uniq[4] === 2) straightHigh = 5;
  }

  if (flush && straightHigh) return [8, straightHigh];
  if (groups[0][1] === 4) return [7, groups[0][0], groups[1][0]];
  if (groups[0][1] === 3 && groups[1][1] === 2) return [6, groups[0][0], groups[1][0]];
  if (flush) return [5, ...ranks];
  if (straightHigh) return [4, straightHigh];
  if (groups[0][1] === 3) return [3, groups[0][0], groups[1][0], groups[2][0]];
  if (groups[0][1] === 2 && groups[1][1] === 2) {
    return [2, groups[0][0], groups[1][0], groups[2][0]];
  }
  if (groups[0][1] === 2) return [1, groups[0][0], groups[1][0], groups[2][0], groups[3][0]];
  return [0, ...ranks];
}

/** Best five of up to seven cards (21 combinations). */
export function evaluate7(cards) {
  if (cards.length < 5) return [-1];
  let best = null;
  for (let a = 0; a < cards.length - 4; a++) {
    for (let b = a + 1; b < cards.length - 3; b++) {
      for (let c = b + 1; c < cards.length - 2; c++) {
        for (let d = c + 1; d < cards.length - 1; d++) {
          for (let e = d + 1; e < cards.length; e++) {
            const score = evaluate5([cards[a], cards[b], cards[c], cards[d], cards[e]]);
            if (!best || compareHands(score, best) > 0) best = score;
          }
        }
      }
    }
  }
  return best || [-1];
}

/** Positive when a beats b. */
export function compareHands(a, b) {
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) {
    const x = a[i] ?? -1;
    const y = b[i] ?? -1;
    if (x !== y) return x - y;
  }
  return 0;
}

export const handName = (score) => HAND_NAMES[Math.max(0, Math.min(8, score?.[0] ?? 0))];

const ord = (r) => ({ 11: 'B', 12: 'D', 13: 'K', 14: 'A' })[r] || String(r);
const cardLabel = (c) => ord(c.r) + ['♠', '♥', '♦', '♣'][c.s];

/* ------------------------------------------------------------- table */

function clothMedallion() {
  const S = 512;
  const cv = canvas(S, S);
  const c = cv.getContext('2d');
  c.clearRect(0, 0, S, S);
  const ring = (r, w, alpha) => {
    c.beginPath();
    c.arc(S / 2, S / 2, r, 0, Math.PI * 2);
    c.strokeStyle = `rgba(232, 205, 144, ${alpha})`;
    c.lineWidth = w;
    c.stroke();
  };
  ring(S * 0.46, 3, 0.35);
  ring(S * 0.31, 6, 0.5);
  ring(S * 0.27, 1.5, 0.3);
  c.save();
  c.translate(S / 2, S / 2);
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = 'rgba(232, 205, 144, 0.42)';
  c.font = '600 44px "Cormorant Garamond", Georgia, serif';
  c.fillText('STAFF', 0, -18);
  c.font = '500 26px "Inter", sans-serif';
  c.fillStyle = 'rgba(232, 205, 144, 0.28)';
  c.fillText('NO LIMIT', 0, 24);
  c.restore();
  return tex(cv, { aniso: 16 });
}

/** A seated guest: shoulders, head, arms resting on the rail. */
function seatedFigure(style, { facing = 0 } = {}) {
  const g = new THREE.Group();
  const suit = new THREE.MeshStandardMaterial({ color: style.suit, roughness: 0.68, metalness: 0.04 });
  const shirt = new THREE.MeshStandardMaterial({ color: 0xded6c4, roughness: 0.8 });
  const skin = new THREE.MeshStandardMaterial({ color: style.skin, roughness: 0.62, metalness: 0.02 });
  const hairMat = new THREE.MeshStandardMaterial({ color: style.hair, roughness: 0.9 });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.52, 0.28), suit);
  torso.position.y = 0.86;
  torso.castShadow = true;
  g.add(torso);

  const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.02), shirt);
  lapel.position.set(0, 0.9, 0.145);
  g.add(lapel);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.09, 10), skin);
  neck.position.y = 1.16;
  g.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 16), skin);
  head.position.y = 1.28;
  head.scale.set(0.92, 1.06, 0.94);
  head.castShadow = true;
  g.add(head);

  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.118, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
  hair.position.y = 1.295;
  g.add(hair);

  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.042, 0.46, 10), suit);
    arm.position.set(s * 0.24, 0.78, 0.1);
    arm.rotation.set(0.42, 0, s * 0.16);
    arm.castShadow = true;
    g.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), skin);
    hand.position.set(s * 0.21, 0.62, 0.24);
    g.add(hand);
  }
  g.rotation.y = facing;
  return g;
}

function roundChair(leatherMat) {
  const g = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.26, 0.13, 24), leatherMat);
  seat.position.y = 0.47;
  seat.castShadow = true;
  g.add(seat);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 0.42, 12), darkBrassMat);
  stem.position.y = 0.22;
  g.add(stem);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.03, 20), darkBrassMat);
  foot.position.y = 0.015;
  g.add(foot);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.42, 0.09), leatherMat);
  back.position.set(0, 0.78, -0.24);
  back.rotation.x = -0.12;
  back.castShadow = true;
  g.add(back);
  return g;
}

export function createPoker(ctx, opts = {}) {
  const PX = opts.x ?? -14.0;
  const PZ = opts.z ?? 9.0;
  const PY = opts.y ?? 0;
  const station = new THREE.Group();
  station.position.set(PX, PY, PZ);
  ctx.scene.add(station);

  const anim = createAnimator();
  const feltTex = felt([3, 3], '#0a2b3d');
  const woodTex = wood([1, 1], true);
  const tableR = 1.0;
  const topY = opts.topY ?? 0.94;
  const showTable = opts.bare !== true;

  /* ------------------------------------------------------- table body */
  const woodMat = new THREE.MeshStandardMaterial({
    map: woodTex.map,
    normalMap: woodTex.normal,
    roughnessMap: woodTex.rough,
    roughness: 0.32,
    metalness: 0.03,
    envMapIntensity: 0.6,
  });
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0x2a0f12, roughness: 0.6, metalness: 0.05 });

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.5, 0.82, 28), woodMat);
  pedestal.position.y = 0.41;
  pedestal.castShadow = true;
  pedestal.receiveShadow = true;
  if (showTable) station.add(pedestal);

  const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.06, 32), darkBrassMat);
  baseRing.position.y = 0.03;
  if (showTable) station.add(baseRing);

  const top = new THREE.Mesh(new THREE.CylinderGeometry(tableR, tableR, 0.1, 48), woodMat);
  top.position.y = topY - 0.05;
  top.castShadow = true;
  top.receiveShadow = true;
  if (showTable) station.add(top);

  const cloth = new THREE.Mesh(
    new THREE.CircleGeometry(tableR - 0.02, 48),
    new THREE.MeshStandardMaterial({
      map: feltTex.map,
      normalMap: feltTex.normal,
      roughnessMap: feltTex.rough,
      roughness: 0.95,
      metalness: 0,
    })
  );
  cloth.rotation.x = -Math.PI / 2;
  cloth.position.y = topY + 0.001;
  cloth.receiveShadow = true;
  if (showTable) station.add(cloth);

  const medallion = new THREE.Mesh(
    new THREE.CircleGeometry(tableR * 0.98, 48),
    new THREE.MeshBasicMaterial({ map: clothMedallion(), transparent: true, depthWrite: false })
  );
  medallion.rotation.x = -Math.PI / 2;
  medallion.position.y = topY + 0.0025;
  if (showTable) station.add(medallion);

  const rail = new THREE.Mesh(new THREE.TorusGeometry(tableR + 0.02, 0.085, 12, 64), leatherMat);
  rail.rotation.x = Math.PI / 2;
  rail.position.y = topY + 0.03;
  rail.castShadow = true;
  if (showTable) station.add(rail);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(tableR + 0.02, 0.012, 8, 72), brassMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = topY + 0.098;
  if (showTable) station.add(rim);

  /* ---------------------------------------------------------- seating */
  const seatPos = (i, r) => new THREE.Vector3(Math.sin((i * Math.PI) / 2) * r, 0, Math.cos((i * Math.PI) / 2) * r);

  const figures = [];
  for (let i = 1; i < SEATS; i++) {
    const p = seatPos(i, 1.52);
    const chair = roundChair(leatherMat);
    chair.position.copy(seatPos(i, 1.78));
    chair.rotation.y = (i * Math.PI) / 2 + Math.PI;
    station.add(chair);

    const fig = seatedFigure(SEAT_STYLE[i], { facing: (i * Math.PI) / 2 + Math.PI });
    fig.position.copy(p);
    station.add(fig);
    figures[i] = fig;
  }
  const playerChair = roundChair(leatherMat);
  playerChair.position.copy(seatPos(0, 1.78));
  playerChair.rotation.y = Math.PI;
  station.add(playerChair);

  /* ---------------------------------------------------------- lighting */
  const pendant = new THREE.Group();
  pendant.position.set(0, 2.55, 0);
  const shade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.3, 0.24, 24, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x103020, roughness: 0.55, metalness: 0.25, side: THREE.DoubleSide })
  );
  shade.position.y = -0.1;
  pendant.add(shade);
  const shadeRim = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.014, 6, 40), brassMat);
  shadeRim.rotation.x = Math.PI / 2;
  shadeRim.position.y = 0.02;
  pendant.add(shadeRim);
  const cord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, 1.4, 5),
    new THREE.MeshStandardMaterial({ color: 0x0a0a0a })
  );
  cord.position.y = 0.72;
  pendant.add(cord);
  const lamp = new THREE.PointLight(0xffcf94, 7.5, 7.5, 2);
  lamp.position.y = -0.22;
  pendant.add(lamp);
  station.add(pendant);

  tableLamp(ctx.scene, {
    x: -14.0,
    y: 3.55,
    z: 9.0,
    target: [-14.0, 0.95, 9.0],
    intensity: 26,
    angle: 0.62,
    penumbra: 0.8,
    shadow: false,
  });

  /* ------------------------------------------------------------ state */
  const st = {
    phase: 'idle', // idle | deal | bet | show | done
    pot: 0,
    stacks: [BUYIN, BUYIN, BUYIN, BUYIN],
    betThis: [0, 0, 0, 0],
    currentBet: 0,
    inHand: [false, false, false, false],
    folded: [false, false, false, false],
    allIn: [false, false, false, false],
    community: [],
    hands: [[], [], [], []],
    holeMeshes: [[], [], [], []],
    communityMeshes: [],
    actor: -1,
    dealer: 0,
    street: -1,
    log: '',
    busy: false,
  };

  let potStack = new THREE.Group();
  station.add(potStack);
  const communityGroup = new THREE.Group();
  communityGroup.position.set(0, topY + 0.006, -0.16);
  station.add(communityGroup);
  const holeGroups = [];
  for (let i = 0; i < SEATS; i++) {
    const g = new THREE.Group();
    const p = seatPos(i, 0.66);
    g.position.set(p.x, topY + 0.006, p.z);
    g.rotation.y = (i * Math.PI) / 2;
    station.add(g);
    holeGroups[i] = g;
  }
  const shoe = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.09, 0.13),
    new THREE.MeshStandardMaterial({ color: 0x241009, roughness: 0.45 })
  );
  shoe.position.set(0.52, topY + 0.045, -0.62);
  shoe.castShadow = true;
  station.add(shoe);
  const shoeLocal = new THREE.Vector3(0.52, topY + 0.1, -0.62);

  let shoeCards = [];
  function drawCard() {
    if (shoeCards.length < 12) {
      shoeCards = shoeCards.concat(deck());
    }
    return shoeCards.pop();
  }

  /* --------------------------------------------------------- pot chips */
  function paintPot() {
    station.remove(potStack);
    potStack = new THREE.Group();
    station.add(potStack);
    const values = [1000, 500, 100, 25];
    let left = Math.round(st.pot);
    const chips = [];
    for (const v of values) {
      while (left >= v) {
        chips.push(v);
        left -= v;
      }
    }
    const stack = chips.slice(0, 14);
    stack.forEach((v, i) => {
      const c = chipMesh(v);
      c.position.set(
        (Math.random() - 0.5) * 0.03,
        topY + 0.006 + i * 0.0088,
        -0.16 + (Math.random() - 0.5) * 0.03
      );
      c.rotation.y = Math.random() * Math.PI;
      potStack.add(c);
    });
    ctx.setStake(st.pot);
    updateHint();
  }

  function updateHint() {
    if (st.phase === 'idle') {
      ctx.setHint(`Buy-in ${eur(BUYIN)} · Blinds ${EUR_SB}/${EUR_BB} · kein Limit`);
      return;
    }
    if (st.phase === 'done') {
      const net = st.net ?? 0;
      ctx.setHint(
        `${st.log} · Ergebnis ${net > 0 ? '+' : ''}${eur(net)} · nächste Hand mit ${eur(BUYIN)} Buy-in`
      );
      return;
    }
    const you = `Du ${eur(st.stacks[0])}`;
    const turn =
      st.actor === 0 ? ' · dein Zug' : st.actor > 0 ? ` · ${SEAT_NAMES[st.actor]} am Zug` : '';
    let hand = '';
    if (st.hands[0].length === 2 && st.community.length >= 3) {
      const score = evaluate7([...st.hands[0], ...st.community]);
      hand = ` · ${handName(score)}`;
    } else if (st.hands[0].length === 2) {
      hand = ` · ${st.hands[0].map(cardLabel).join(' ')}`;
    }
    const others = st.inHand
      .map((v, i) => (v && !st.folded[i] && i > 0 ? SEAT_NAMES[i] : null))
      .filter(Boolean)
      .join(', ');
    ctx.setHint(`Pot ${eur(st.pot)} · ${you}${hand}${turn}${others ? ` · im Spiel: ${others}` : ''}`);
  }
  const EUR_SB = eur(SB);
  const EUR_BB = eur(BB);

  /* -------------------------------------------------------- card moves */
  function flyCard(mesh, group, target, dur = 0.24) {
    const from = group.worldToLocal(shoeLocal.clone());
    mesh.position.copy(from);
    mesh.position.y += 0.08;
    const start = from.clone();
    return anim.run(dur, (u) => {
      mesh.position.lerpVectors(start, target, u);
      mesh.position.y += Math.sin(u * Math.PI) * 0.12;
    });
  }

  function clearTable() {
    for (let i = 0; i < SEATS; i++) {
      for (const m of st.holeMeshes[i]) holeGroups[i].remove(m);
      st.holeMeshes[i] = [];
      st.hands[i] = [];
    }
    for (const m of st.communityMeshes) communityGroup.remove(m);
    st.communityMeshes = [];
    st.community = [];
    for (const f of figures) {
      if (!f) continue;
      f.userData.hidden = false;
    }
  }

  async function dealCard(seat, faceUp) {
    const hand = st.hands[seat];
    const card = drawCard();
    const mesh = cardMesh(card, faceUp);
    holeGroups[seat].add(mesh);
    const n = hand.length;
    const target = new THREE.Vector3((n - 0.5) * 0.052, 0.001 + n * 0.0015, 0);
    await flyCard(mesh, holeGroups[seat], target);
    st.holeMeshes[seat].push(mesh);
    hand.push(card);
    ctx.audio.card?.();
  }

  async function dealCommunity(n) {
    for (let k = 0; k < n; k++) {
      const card = drawCard();
      const mesh = cardMesh(card, true);
      communityGroup.add(mesh);
      const idx = st.communityMeshes.length;
      const target = new THREE.Vector3((idx - 2) * 0.115, 0.001, 0);
      await flyCard(mesh, communityGroup, target);
      st.communityMeshes.push(mesh);
      st.community.push(card);
      ctx.audio.card?.();
    }
  }

  /* -------------------------------------------------------- bet helpers */
  const canAct = (s) => st.inHand[s] && !st.folded[s] && !st.allIn[s] && st.stacks[s] > 0.004;
  const callAmount = (s) => Math.max(0, r2(st.currentBet - st.betThis[s]));
  const liveSeats = () => st.inHand.filter((v, i) => v && !st.folded[i]).length;

  function pay(seat, amount) {
    const v = Math.min(r2(amount), st.stacks[seat]);
    st.stacks[seat] = r2(st.stacks[seat] - v);
    st.betThis[seat] = r2(st.betThis[seat] + v);
    st.pot = r2(st.pot + v);
    if (st.stacks[seat] <= 0.004) st.allIn[seat] = true;
    paintPot();
    return v;
  }

  function raiseSize() {
    return Math.max(BB, Math.round((st.pot || BB * 2) * 0.5 / 25) * 25);
  }

  function applyAction(seat, action) {
    const toCall = Math.min(callAmount(seat), st.stacks[seat]);
    if (action.type === 'fold') {
      st.folded[seat] = true;
      return 'passt';
    }
    if (action.type === 'call') {
      const v = pay(seat, toCall);
      return v > 0 ? `geht mit ${eur(v)}` : 'checkt';
    }
    if (action.type === 'raise') {
      const extra = Math.min(raiseSize(), Math.max(0, st.stacks[seat] - toCall));
      const v = pay(seat, toCall + extra);
      st.currentBet = Math.max(st.currentBet, st.betThis[seat]);
      return `erhöht auf ${eur(st.currentBet)} (${eur(v)})`;
    }
    if (action.type === 'allin') {
      const v = pay(seat, st.stacks[seat]);
      st.currentBet = Math.max(st.currentBet, st.betThis[seat]);
      return `geht All-in mit ${eur(v)}`;
    }
    return 'checkt';
  }

  /* ---------------------------------------------------------- opponents */
  function npcStrength(seat) {
    const hole = st.hands[seat];
    if (hole.length < 2) return 0;
    if (st.street === 0) {
      const [a, b] = hole;
      if (a.r === b.r) return Math.min(1, 0.62 + (a.r - 2) / 30);
      let s = (a.r + b.r) / 28 * 0.62;
      if (a.s === b.s) s += 0.1;
      if (Math.max(a.r, b.r) >= 12) s += 0.12;
      if (a.r - b.r <= 2) s += 0.08;
      return Math.min(1, s);
    }
    const best = evaluate7([...hole, ...st.community]);
    const cat = best[0] / 8;
    const kicker = (best[1] ?? 2) / 14;
    return Math.min(1, cat * 0.86 + kicker * 0.14);
  }

  function npcDecide(seat) {
    const toCall = Math.min(callAmount(seat), st.stacks[seat]);
    const strength = npcStrength(seat) + (Math.random() - 0.5) * 0.16;
    const potOdds = st.pot > 0 ? toCall / (st.pot + toCall) : 0;

    if (toCall <= 0.004) {
      // nothing to call: check or take the initiative
      if (strength > 0.68 && st.stacks[seat] > raiseSize() * 2) return { type: 'raise' };
      return { type: 'call' };
    }
    if (strength < Math.max(0.28, potOdds * 0.9)) return { type: 'fold' };
    if (strength > 0.8 && st.stacks[seat] > toCall + raiseSize()) return { type: 'raise' };
    if (st.stacks[seat] <= toCall + 0.004) return { type: 'allin' };
    return { type: 'call' };
  }

  /* ------------------------------------------------------- human input */
  let resolveAction = null;
  function askPlayer() {
    return new Promise((resolve) => {
      resolveAction = resolve;
      st.phase = 'bet';
      updateHint();
      renderActions(ctx.actions);
    });
  }
  function choose(action) {
    if (!resolveAction) return;
    const r = resolveAction;
    resolveAction = null;
    r(action);
  }

  /* --------------------------------------------------------- the hand */
  async function bettingRound(startSeat) {
    const owes = new Set();
    for (let s = 0; s < SEATS; s++) if (canAct(s)) owes.add(s);
    let idx = startSeat;
    let guard = 0;

    while (owes.size > 0 && guard++ < 64) {
      if (liveSeats() <= 1) return;
      if (!owes.has(idx)) {
        idx = (idx + 1) % SEATS;
        continue;
      }
      const seat = idx;
      if (!canAct(seat)) {
        owes.delete(seat);
        idx = (seat + 1) % SEATS;
        continue;
      }
      st.actor = seat;
      updateHint();
      let action;
      if (seat === 0) {
        action = await askPlayer();
      } else {
        await anim.wait(0.42 + Math.random() * 0.35);
        action = npcDecide(seat);
      }
      const verb = applyAction(seat, action);
      st.log = `${SEAT_NAMES[seat]} ${verb}`;
      if (seat === 0) ctx.toast(st.log);
      owes.delete(seat);
      if (action.type === 'raise' || action.type === 'allin') {
        for (let s = 0; s < SEATS; s++) if (s !== seat && canAct(s)) owes.add(s);
      }
      idx = (seat + 1) % SEATS;
    }
  }

  function nextStreet() {
    st.street++;
    st.betThis = [0, 0, 0, 0];
    st.currentBet = 0;
    st.actor = -1;
    paintPot();
  }

  async function showdown() {
    st.phase = 'show';
    st.actor = -1;
    updateHint();
    renderActions(ctx.actions);
    await anim.wait(0.4);

    const contenders = [];
    for (let s = 0; s < SEATS; s++) {
      if (!st.inHand[s] || st.folded[s]) continue;
      // turn the guests' hole cards face up
      if (s > 0) {
        const meshes = st.holeMeshes[s];
        meshes.forEach((m, i) => revealCard(m, st.hands[s][i]));
      }
      const score = evaluate7([...st.hands[s], ...st.community]);
      contenders.push({ seat: s, score, name: handName(score) });
      ctx.audio.card?.();
    }
    if (!contenders.length) return settle([]);

    contenders.sort((a, b) => compareHands(b.score, a.score));
    const best = contenders[0].score;
    const winners = contenders.filter((c) => compareHands(c.score, best) === 0);
    const share = r2(st.pot / winners.length);
    for (const w of winners) st.stacks[w.seat] = r2(st.stacks[w.seat] + share);

    const youWon = winners.some((w) => w.seat === 0);
    const you = contenders.find((c) => c.seat === 0);
    ctx.flash(
      youWon ? 'Gewonnen' : winners[0].name,
      youWon
        ? `${you.name} · +${eur(share - 0)} · Pot ${eur(st.pot)}`
        : `${SEAT_NAMES[winners[0].seat]} gewinnt ${eur(share)} · ${winners[0].name}`,
      youWon ? 'win' : 'lose'
    );
    if (youWon) ctx.audio.win(true);
    else ctx.audio.lose();
    settle(winners, true);
  }

  function settle(winners, quiet = false) {
    st.pot = 0;
    paintPot();
    st.phase = 'done';
    st.actor = -1;
    ctx.setStake(0);
    const back = st.stacks[0];
    if (back > 0) ctx.win(back);
    const net = r2(back - BUYIN);
    st.stacks[0] = 0;
    st.log =
      winners && winners.length
        ? `${winners.map((w) => SEAT_NAMES[w.seat]).join(' & ')} gewinnen`
        : 'Hand beendet';
    st.net = net;
    updateHint();
    renderActions(ctx.actions);
    if (!quiet) {
      ctx.flash(
        net > 0 ? `+${eur(net)}` : net < 0 ? eur(net) : 'Patt',
        `Auszahlung ${eur(back)} von ${eur(BUYIN)} Buy-in`,
        net > 0 ? 'win' : net < 0 ? 'lose' : ''
      );
    }
    ctx.afterRound();
  }

  async function startHand() {
    if (st.busy) return;
    if (!ctx.store.can(BUYIN)) {
      ctx.toast(`Buy-in ${eur(BUYIN)} — so viel liegt nicht mehr im Rahmen`);
      return;
    }
    st.busy = true;
    st.phase = 'deal';
    resolveAction = null;
    clearTable();
    ctx.spend(BUYIN);

    st.stacks = [BUYIN, BUYIN, BUYIN, BUYIN];
    st.betThis = [0, 0, 0, 0];
    st.currentBet = 0;
    st.pot = 0;
    st.inHand = [true, true, true, true];
    st.folded = [false, false, false, false];
    st.allIn = [false, false, false, false];
    st.street = -1;
    st.actor = -1;
    st.log = '';
    paintPot();
    renderActions(ctx.actions);

    st.dealer = (st.dealer + 1) % SEATS;
    const sbSeat = (st.dealer + 1) % SEATS;
    const bbSeat = (st.dealer + 2) % SEATS;

    // blinds
    pay(sbSeat, Math.min(SB, st.stacks[sbSeat]));
    pay(bbSeat, Math.min(BB, st.stacks[bbSeat]));
    st.currentBet = BB;
    st.street = 0;
    updateHint();

    // two cards each, one at a time like a real dealer
    for (let round = 0; round < 2; round++) {
      for (let s = 0; s < SEATS; s++) {
        const seat = (sbSeat + s) % SEATS;
        await dealCard(seat, seat === 0);
      }
    }
    await anim.wait(0.2);

    st.phase = 'bet';
    await bettingRound((bbSeat + 1) % SEATS);

    const streets = [
      { n: 3, wait: 0.35 },
      { n: 1, wait: 0.35 },
      { n: 1, wait: 0.35 },
    ];
    for (const s of streets) {
      if (liveSeats() <= 1) break;
      nextStreet();
      await anim.wait(s.wait);
      await dealCommunity(s.n);
      await anim.wait(0.15);
      await bettingRound((st.dealer + 1) % SEATS);
    }

    if (liveSeats() <= 1) {
      // everyone folded: the last player takes it without showing
      const winner = st.inHand.findIndex((v, i) => v && !st.folded[i]);
      if (winner >= 0) {
        st.stacks[winner] = r2(st.stacks[winner] + st.pot);
        ctx.flash('Pot', `${SEAT_NAMES[winner]} nimmt ${eur(st.pot)} — alle anderen passen`, winner === 0 ? 'win' : 'lose');
      }
      settle([{ seat: winner }], true);
    } else {
      await showdown();
    }

    st.busy = false;
    st.phase = st.phase === 'done' ? 'done' : st.phase;
    renderActions(ctx.actions);
  }

  /* -------------------------------------------------------------- UI */
  function renderActions(box) {
    box.innerHTML = '';
    if (st.phase === 'idle' || st.phase === 'done') {
      box.appendChild(
        ctx.button(
          st.phase === 'idle' ? `Buy-in ${eur(BUYIN)} & geben` : 'Nächste Hand',
          startHand,
          { primary: true, disabled: st.busy || !ctx.store.can(BUYIN) }
        )
      );
      return;
    }
    if (st.phase === 'bet' && resolveAction && st.actor === 0) {
      const toCall = Math.min(callAmount(0), st.stacks[0]);
      const canRaise = st.stacks[0] > toCall + BB * 0.5;
      box.appendChild(ctx.button('Passen', () => choose({ type: 'fold' })));
      box.appendChild(
        ctx.button(toCall > 0 ? `Mitgehen ${eur(toCall)}` : 'Check', () => choose({ type: 'call' }), {
          primary: true,
        })
      );
      box.appendChild(
        ctx.button(`Erhöhen +${eur(raiseSize())}`, () => choose({ type: 'raise' }), {
          disabled: !canRaise,
        })
      );
      box.appendChild(
        ctx.button(`All-in ${eur(st.stacks[0])}`, () => choose({ type: 'allin' }), {
          disabled: st.stacks[0] <= 0,
        })
      );
      return;
    }
    if (st.phase === 'deal' || st.phase === 'bet' || st.phase === 'show') {
      box.appendChild(ctx.button('…', () => {}, { disabled: true }));
    }
  }

  function update(dt, t) {
    anim.update(dt);
    lamp.intensity = 7.2 + Math.sin(t * 1.7) * 0.35;
  }

  return {
    id: opts.id ?? 'poker',
    name: opts.name ?? 'Poker · Staff Only',
    blurb: opts.blurb ?? 'Texas Hold’em, drei Gegner, kein Limit. Eintritt nur mit Einladung.',
    tagline: opts.tagline ?? 'Hinter der Tür ohne Schild: eine Hand, die mehr kostet als der Abend.',
    hint: `Buy-in ${eur(BUYIN)} · Blinds ${EUR_SB}/${EUR_BB} · kein Limit`,
    meta: opts.meta ?? ['ab 500 €', 'No Limit'],
    camera: { pos: [PX, PY + 2.95, PZ + 1.9], look: [PX, PY + 0.92, PZ - 0.25], fov: 52 },
    station,
    hidden: opts.hidden ?? true,
    stake: () => st.pot,
    enter() {
      if (st.phase === 'done') st.phase = 'idle';
      paintPot();
      renderActions(ctx.actions);
      updateHint();
    },
    leave() {},
    update,
    renderActions,
    reset() {
      anim.clear();
      resolveAction = null;
      st.busy = false;
      st.phase = 'idle';
      st.pot = 0;
      st.stacks = [BUYIN, BUYIN, BUYIN, BUYIN];
      st.betThis = [0, 0, 0, 0];
      st.currentBet = 0;
      st.inHand = [false, false, false, false];
      st.folded = [false, false, false, false];
      st.allIn = [false, false, false, false];
      st.street = -1;
      st.actor = -1;
      clearTable();
      paintPot();
      ctx.setStake(0);
      renderActions(ctx.actions);
    },
  };
}
