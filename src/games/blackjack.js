import * as THREE from 'three';
import { felt, wood, canvas, tex } from '../tex.js';
import { chipMesh, tableBase, cardMesh, revealCard, handValue, deck, brassMat, eur, r2 } from '../props.js';
import { createAnimator } from '../anim.js';

const MIN = 20;

function clothDetails() {
  const W = 1024, H = 512;
  const cv = canvas(W, H);
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, W, H);

  // dealer line
  ctx.strokeStyle = 'rgba(232, 205, 144, 0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(W / 2, H * 0.98, W * 0.42, Math.PI * 1.18, Math.PI * 1.82);
  ctx.stroke();

  // the cloth is seen from the player side, so the print is turned to face them
  ctx.save();
  ctx.translate(W / 2, H * 0.235);
  ctx.rotate(Math.PI);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(232, 205, 144, 0.78)';
  ctx.font = '600 28px "Inter", sans-serif';
  ctx.fillText('BLACKJACK ZAHLT 3 : 2', 0, -18);
  ctx.font = '500 20px "Inter", sans-serif';
  ctx.fillStyle = 'rgba(232, 205, 144, 0.5)';
  ctx.fillText('DEALER ZIEHT BIS 17 UND STEHT AUF SOFT 17', 0, 18);
  ctx.restore();

  // betting circle
  ctx.strokeStyle = 'rgba(232, 205, 144, 0.85)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(W / 2, H * 0.82, 84, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(W / 2, H * 0.82, 70, 0, Math.PI * 2);
  ctx.stroke();

  return tex(cv, { aniso: 16 });
}

export function createBlackjack(ctx) {
  const station = new THREE.Group();
  station.position.set(-6.1, 0, 1.0);
  ctx.scene.add(station);

  const woodTex = wood([1, 1], true);
  const feltTex = felt([3, 3]);
  const base = tableBase({ w: 2.2, d: 1.8, h: 0.82, feltTex, woodTex });
  station.add(base.group);
  const topY = base.topY;

  const details = new THREE.Mesh(
    new THREE.PlaneGeometry(2.05, 1.62),
    new THREE.MeshBasicMaterial({ map: clothDetails(), transparent: true, depthWrite: false })
  );
  details.rotation.x = -Math.PI / 2;
  details.position.set(0, topY + 0.0025, 0.02);
  station.add(details);

  // shoe
  const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.1, 0.14), new THREE.MeshStandardMaterial({ color: 0x2a1208, roughness: 0.5 }));
  shoe.position.set(-0.86, topY + 0.05, -0.55);
  shoe.castShadow = true;
  station.add(shoe);
  const shoeLip = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.012, 0.02), brassMat);
  shoeLip.position.set(-0.86, topY + 0.075, -0.48);
  station.add(shoeLip);

  const anim = createAnimator();
  const shoeLocal = new THREE.Vector3(-0.86, topY + 0.09, -0.5);

  const st = {
    phase: 'bet',
    bet: 0,
    hands: [],
    dealer: [],
    cur: 0,
    split: false,
    busy: false,
    hideHole: true,
  };

  let shoeCards = [];
  function drawCard() {
    if (shoeCards.length < 60) {
      shoeCards = shoeCards.concat(deck());
      shoeCards.sort(() => Math.random() - 0.5);
    }
    return shoeCards.pop();
  }

  /* --------------------------------------------------------- bet chips */
  const betChips = [];
  const betSpot = new THREE.Vector3(0, topY + 0.006, 0.72);

  function paintBet() {
    ctx.setStake(st.bet);
    renderActions(ctx.actions);
  }

  function addBet() {
    if (st.busy || st.phase !== 'bet') return;
    const v = ctx.chip();
    if (!ctx.store.can(v)) {
      ctx.toast('Nicht genug Guthaben');
      return;
    }
    ctx.spend(v);
    st.bet = r2(st.bet + v);
    const c = chipMesh(v);
    const i = betChips.length;
    c.position.set(betSpot.x + (Math.random() - 0.5) * 0.02, betSpot.y + i * 0.0085, betSpot.z + (Math.random() - 0.5) * 0.02);
    c.rotation.y = Math.random() * Math.PI;
    station.add(c);
    betChips.push(c);
    ctx.audio.chip();
    paintBet();
  }

  function clearBet() {
    if (st.busy || st.phase !== 'bet' || st.bet === 0) return;
    ctx.win(st.bet);
    st.bet = 0;
    betChips.forEach((c) => station.remove(c));
    betChips.length = 0;
    paintBet();
  }

  /* ------------------------------------------------------------- hands */
  function makeHand(bet, offsetX) {
    const group = new THREE.Group();
    group.position.set(offsetX, topY + 0.004, 0.16);
    station.add(group);
    return { cards: [], meshes: [], bet, done: false, res: '', group, total: 0 };
  }

  function clearTable() {
    for (const h of st.hands) station.remove(h.group);
    st.hands = [];
    station.remove(dealerGroup);
    dealerGroup = new THREE.Group();
    dealerGroup.position.set(0, topY + 0.004, -0.46);
    station.add(dealerGroup);
    st.dealer = [];
    st.dealerMeshes = [];
  }

  let dealerGroup = new THREE.Group();
  dealerGroup.position.set(0, topY + 0.004, -0.46);
  station.add(dealerGroup);
  st.dealerMeshes = [];

  async function flyCard(mesh, group, index, count, dur = 0.34) {
    const spread = 0.055;
    const target = new THREE.Vector3((index - (count - 1) / 2) * spread, 0.001 + index * 0.0012, 0);
    const from = group.worldToLocal(shoeLocal.clone());
    mesh.position.copy(from);
    mesh.position.y += 0.08;
    mesh.scale.setScalar(0.96);
    const start = from.clone();
    const tilt = (index - (count - 1) / 2) * 0.05;
    mesh.rotation.set(-Math.PI / 2, 0, tilt + 0.25);
    await anim.run(dur, (u) => {
      mesh.position.lerpVectors(start, target, u);
      mesh.position.y += Math.sin(u * Math.PI) * 0.16;
      mesh.rotation.z = tilt + 0.25 * (1 - u);
    });
    mesh.position.copy(target);
    mesh.rotation.z = tilt;
    ctx.audio.card();
  }

  function dealToHand(hand, card, faceUp = true) {
    const mesh = cardMesh(card, faceUp);
    hand.group.add(mesh);
    hand.meshes.push(mesh);
    hand.cards.push(card);
    return flyCard(mesh, hand.group, hand.meshes.length - 1, hand.meshes.length);
  }

  function dealToDealer(card, faceUp = true) {
    const mesh = cardMesh(card, faceUp);
    dealerGroup.add(mesh);
    st.dealerMeshes.push(mesh);
    st.dealer.push(card);
    return flyCard(mesh, dealerGroup, st.dealerMeshes.length - 1, st.dealerMeshes.length);
  }

  /* ------------------------------------------------------------- rules */
  function current() {
    return st.hands[st.cur];
  }

  function val(cards) {
    return handValue(cards);
  }

  async function deal() {
    if (st.busy || st.phase !== 'bet') return;
    if (st.bet < MIN) {
      ctx.toast(`Mindesteinsatz ${eur(MIN)}`);
      return;
    }
    st.busy = true;
    clearTable();
    betChips.forEach((c) => station.remove(c));
    betChips.length = 0;
    st.hands = [makeHand(st.bet, 0)];
    st.dealer = [];
    st.dealerMeshes = [];
    st.split = false;
    st.cur = 0;
    st.hideHole = true;
    st.phase = 'play';
    renderActions(ctx.actions);
    ctx.setStake(st.bet);
    ctx.setHint('Deine Karten …');

    await dealToHand(st.hands[0], drawCard(), true);
    await dealToDealer(drawCard(), true);
    await dealToHand(st.hands[0], drawCard(), true);
    await dealToDealer(drawCard(), false);

    st.busy = false;
    const pt = val(st.hands[0].cards).t;
    const dt = val(st.dealer).t;
    if (pt === 21 || dt === 21) {
      await resolveNaturals();
      return;
    }
    ctx.setHint('Karte, halten oder verdoppeln.');
    renderActions(ctx.actions);
  }

  async function resolveNaturals() {
    st.busy = true;
    st.hideHole = false;
    const hole = st.dealerMeshes[1];
    revealCard(hole, st.dealer[1]);
    st.phase = 'done';
    const h = st.hands[0];
    const player = val(h.cards).t === 21;
    const dealer = val(st.dealer).t === 21;
    let ret = 0;
    let text = '';
    if (player && dealer) {
      ret = h.bet;
      h.res = 'Push';
      text = 'Beide Blackjack — Push.';
      ctx.audio.push();
    } else if (player) {
      ret = h.bet * 2.5;
      h.res = 'Blackjack';
      text = 'Blackjack! Zahlt 3 : 2.';
      ctx.audio.win(true);
    } else {
      h.res = 'Verloren';
      text = 'Dealer hat Blackjack.';
      ctx.audio.lose();
    }
    if (ret > 0) ctx.win(ret);
    ctx.flash(player && dealer ? 'Push' : player ? 'Blackjack' : 'Dealer', text, ret > h.bet ? 'win' : 'lose');
    st.busy = false;
    st.bet = 0;
    ctx.setStake(0);
    renderActions(ctx.actions);
    ctx.afterRound();
  }

  async function hit() {
    if (st.busy || st.phase !== 'play') return;
    const h = current();
    st.busy = true;
    await dealToHand(h, drawCard(), true);
    const t = val(h.cards).t;
    ctx.setHint(`Summe ${t}`);
    if (t > 21) {
      h.done = true;
      h.res = 'Überkauft';
      ctx.setHint('');
      await anim.wait(0.25);
      await next();
    } else if (t === 21) {
      h.done = true;
      await next();
    }
    st.busy = false;
    renderActions(ctx.actions);
  }

  async function double() {
    if (st.busy || st.phase !== 'play') return;
    const h = current();
    if (h.cards.length !== 2 || !ctx.store.can(h.bet)) return;
    st.busy = true;
    ctx.spend(h.bet);
    h.bet = r2(h.bet * 2);
    st.bet = r2(st.bet + h.bet / 2);
    ctx.setStake(st.bet);
    await dealToHand(h, drawCard(), true);
    h.done = true;
    if (val(h.cards).t > 21) h.res = 'Überkauft';
    await anim.wait(0.3);
    await next();
    st.busy = false;
    renderActions(ctx.actions);
  }

  async function split() {
    if (st.busy || st.phase !== 'play' || st.split) return;
    const h = current();
    if (h.cards.length !== 2) return;
    const [a, b] = h.cards;
    if (Math.min(a.r, 10) !== Math.min(b.r, 10) && a.r !== b.r) return;
    if (!ctx.store.can(h.bet)) {
      ctx.toast('Für das Teilen fehlt Guthaben');
      return;
    }
    st.busy = true;
    ctx.spend(h.bet);
    st.split = true;
    const first = makeHand(h.bet, -0.34);
    const second = makeHand(h.bet, 0.34);
    station.remove(h.group);
    st.hands.splice(st.cur, 1, first, second);

    await dealToHand(first, { ...a }, true);
    await dealToHand(second, { ...b }, true);
    await dealToHand(first, drawCard(), true);
    await dealToHand(second, drawCard(), true);

    ctx.setStake(r2(st.hands.reduce((s, x) => s + x.bet, 0)));
    st.cur = 0;
    st.busy = false;
    ctx.setHint('Geteilte Hände — linke Hand zuerst.');
    renderActions(ctx.actions);
  }

  async function next() {
    if (st.busy && st.phase === 'play' && st.cur < st.hands.length) {
      // called internally; keep going
    }
    let i = st.cur;
    while (i < st.hands.length && st.hands[i].done) i++;
    st.cur = i;
    if (i >= st.hands.length) {
      await dealerPlay();
      return;
    }
    renderActions(ctx.actions);
  }

  async function stand() {
    if (st.busy || st.phase !== 'play') return;
    st.busy = true;
    current().done = true;
    await anim.wait(0.15);
    await next();
    st.busy = false;
    renderActions(ctx.actions);
  }

  async function dealerPlay() {
    st.phase = 'dealer';
    st.busy = true;
    st.hideHole = false;
    ctx.setHint('Der Dealer deckt auf …');
    renderActions(ctx.actions);
    await anim.wait(0.55);

    const hole = st.dealerMeshes[1];
    if (hole) {
      await anim.run(0.1, (u) => { hole.scale.x = 1 - u * 0.8; });
      revealCard(hole, st.dealer[1]);
      await anim.run(0.12, (u) => { hole.scale.x = 0.2 + u * 0.8; });
      ctx.audio.card();
    }

    const live = st.hands.some((h) => val(h.cards).t <= 21);
    if (live) {
      while (val(st.dealer).t < 17) {
        await anim.wait(0.35);
        await dealToDealer(drawCard(), true);
      }
    }
    await anim.wait(0.3);

    const dt = val(st.dealer).t;
    let totalBet = 0;
    let ret = 0;
    for (const h of st.hands) {
      const pt = val(h.cards).t;
      totalBet += h.bet;
      if (pt > 21) h.res = 'Überkauft';
      else if (dt > 21 || pt > dt) {
        h.res = 'Gewonnen';
        ret += h.bet * 2;
      } else if (pt === dt) {
        h.res = 'Push';
        ret += h.bet;
      } else h.res = 'Verloren';
    }
    ret = r2(ret);
    if (ret > 0) ctx.win(ret);
    const net = r2(ret - totalBet);
    if (net > 0) ctx.audio.win(net > totalBet * 0.9);
    else ctx.audio.lose();
    ctx.flash(
      dt > 21 ? 'Bust' : String(dt),
      `Dealer ${dt}${dt > 21 ? ' · überkauft' : ''} · ${net >= 0 ? '+' : ''}${eur(net)}`,
      net > 0 ? 'win' : net === 0 ? '' : 'lose'
    );

    st.busy = false;
    st.phase = 'done';
    st.bet = 0;
    ctx.setStake(0);
    ctx.setHint('');
    renderActions(ctx.actions);
    ctx.afterRound();
  }

  function renderActions(box) {
    box.innerHTML = '';
    if (st.phase === 'bet') {
      box.appendChild(
        ctx.button(`+ ${eur(ctx.chip())}`, addBet, { disabled: !ctx.store.can(ctx.chip()) })
      );
      box.appendChild(ctx.button('Einsatz löschen', clearBet, { disabled: st.bet === 0 }));
      box.appendChild(ctx.button('Austeilen', deal, { primary: true, disabled: st.bet < MIN }));
      return;
    }
    if (st.phase === 'play') {
      const h = current();
      const canDouble = !st.busy && h && h.cards.length === 2 && ctx.store.can(h.bet);
      const canSplit = !st.busy && !st.split && h && h.cards.length === 2 &&
        (h.cards[0].r >= 10 ? h.cards[0].r : h.cards[0].r) !== undefined &&
        Math.min(h.cards[0].r, 10) === Math.min(h.cards[1].r, 10) && ctx.store.can(h.bet);
      box.appendChild(ctx.button('Karte', hit, { primary: true, disabled: st.busy }));
      box.appendChild(ctx.button('Halten', stand, { disabled: st.busy }));
      box.appendChild(ctx.button('Verdoppeln', double, { disabled: !canDouble }));
      box.appendChild(ctx.button('Teilen', split, { disabled: !canSplit }));
      return;
    }
    box.appendChild(ctx.button('Neuer Einsatz', () => {
      st.phase = 'bet';
      st.bet = 0;
      st.hands = [];
      st.dealer = [];
      clearTable();
      ctx.setStake(0);
      renderActions(ctx.actions);
    }, { primary: true }));
  }

  function update(dt) {
    anim.update(dt);
  }

  return {
    id: 'blackjack',
    name: 'Blackjack',
    blurb: 'Sechs Decks, Dealer steht auf Soft 17. Verdoppeln und Teilen inklusive.',
    tagline: 'Blackjack — näher an 21 als der Dealer. Nicht einen Punkt mehr.',
    hint: 'Setzen Sie mit dem gewählten Jeton und teilen Sie aus.',
    meta: ['ab 20 €', '3 : 2'],
    camera: { pos: [-6.1, 2.5, 5.15], look: [-6.1, 1.0, 0.85], fov: 40 },
    station,
    stake: () => st.bet,
    enter() {
      st.phase = st.phase === 'done' ? 'bet' : st.phase;
      renderActions(ctx.actions);
      ctx.setStake(st.bet);
      ctx.setHint('Setzen Sie mit dem gewählten Jeton und teilen Sie aus.');
    },
    leave() {},
    update,
    renderActions,
    reset() {
      anim.clear();
      st.phase = 'bet';
      st.bet = 0;
      st.busy = false;
      st.hands = [];
      st.dealer = [];
      betChips.forEach((c) => station.remove(c));
      betChips.length = 0;
      clearTable();
      ctx.setStake(0);
    },
  };
}
