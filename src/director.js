import * as THREE from 'three';

/* Camera direction: shot lists with letterboxing and subtitles, plus
   eased transitions between the tables. */

const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);

const smooth = (t) => t * t * t * (t * (t * 6 - 15) + 10);

export function createDirector({ camera, cineEl, subEl, reduced = false }) {
  const cine = cineEl;
  const sub = subEl;

  let base = { pos: V([0, 4.3, 13.2]), look: V([0, 1.5, 0.4]), fov: 42 };
  const cur = { pos: base.pos.clone(), look: base.look.clone(), fov: base.fov };
  let seq = null;
  let sway = 0;
  let textTimer = 0;

  function apply() {
    camera.position.copy(cur.pos);
    camera.lookAt(cur.look);
    // Portrait tablets and phones get a wider lens so the table still fits.
    const aspect = window.innerWidth / window.innerHeight;
    const widen = aspect < 0.8 ? 1.3 : aspect < 1.05 ? 1.16 : 1;
    const fov = cur.fov * widen;
    if (Math.abs(camera.fov - fov) > 0.001) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }

  function setText(text) {
    clearTimeout(textTimer);
    if (!text) {
      sub.classList.remove('on');
      return;
    }
    sub.textContent = text;
    sub.classList.add('on');
  }

  function setLetterbox(on) {
    cine.classList.toggle('on', on);
    cine.classList.toggle('hidden', false);
    if (!on) {
      setTimeout(() => {
        if (!cine.classList.contains('on')) cine.classList.add('hidden');
      }, 700);
    }
  }

  function easeSeg(seg, t) {
    const e = smooth(t);
    cur.pos.lerpVectors(seg.fromPos, seg.toPos, e);
    // a small lift in the middle of the move keeps the camera from clipping tables
    cur.pos.y += Math.sin(Math.PI * e) * (seg.lift || 0);
    cur.look.lerpVectors(seg.fromLook, seg.toLook, e);
    cur.fov = seg.fromFov + (seg.toFov - seg.fromFov) * e;
  }

  const speed = reduced ? 2.6 : 1;

  /** Play a list of camera moves. Each shot: {pos, look, fov, dur, text}. */
  function play(shots, { letterbox = true, lift = 0.35 } = {}) {
    return new Promise((resolve) => {
      const segments = [];
      let prevPos = cur.pos.clone();
      let prevLook = cur.look.clone();
      let prevFov = cur.fov;
      for (const s of shots) {
        const toPos = V(s.pos);
        const toLook = V(s.look);
        segments.push({
          fromPos: prevPos.clone(),
          toPos,
          fromLook: prevLook.clone(),
          toLook,
          fromFov: prevFov,
          toFov: s.fov ?? prevFov,
          dur: Math.max(0.35, (s.dur ?? 3) / speed),
          text: s.text,
          lift: s.lift ?? lift,
        });
        prevPos = toPos;
        prevLook = toLook;
        prevFov = s.fov ?? prevFov;
      }
      seq = { segments, i: 0, t: 0, resolve, letterbox };
      setLetterbox(letterbox);
      startSegment();
    });
  }

  function startSegment() {
    const s = seq.segments[seq.i];
    seq.t = 0;
    if (s.text !== undefined) setText(s.text);
  }

  function finish() {
    if (!seq) return;
    const s = seq;
    seq = null;
    setText('');
    setLetterbox(false);
    base = { pos: cur.pos.clone(), look: cur.look.clone(), fov: cur.fov };
    s.resolve();
  }

  /** Move to a table view outside the cinematic letterbox. */
  function goTo(view, dur = 1.7) {
    return play(
      [{ pos: view.pos, look: view.look, fov: view.fov, dur }],
      { letterbox: false, lift: 0.12 }
    );
  }

  function snap(view) {
    if (view) base = { pos: V(view.pos), look: V(view.look), fov: view.fov ?? base.fov };
    cur.pos.copy(base.pos);
    cur.look.copy(base.look);
    cur.fov = base.fov;
    apply();
  }

  function update(dt) {
    if (!seq) {
      sway += dt;
      cur.pos.copy(base.pos);
      cur.pos.x += Math.sin(sway * 0.27) * 0.014;
      cur.pos.y += Math.sin(sway * 0.41 + 1.2) * 0.008;
      cur.look.x += Math.sin(sway * 0.19 + 0.4) * 0.01;
      apply();
      return;
    }
    const s = seq.segments[seq.i];
    seq.t += dt;
    const t = Math.min(1, seq.t / s.dur);
    easeSeg(s, t);
    apply();
    if (t >= 1) {
      seq.i++;
      if (seq.i >= seq.segments.length) {
        finish();
      } else {
        startSegment();
      }
    }
  }

  /** Adopt the camera that is currently on screen (used when leaving walk mode). */
  function syncFrom() {
    const fwd = new THREE.Vector3();
    camera.getWorldDirection(fwd);
    base = {
      pos: camera.position.clone(),
      look: camera.position.clone().add(fwd.multiplyScalar(3)),
      fov: camera.fov,
    };
    cur.pos.copy(base.pos);
    cur.look.copy(base.look);
    cur.fov = base.fov;
  }

  function skip() {
    if (!seq) return;
    const last = seq.segments[seq.segments.length - 1];
    cur.pos.copy(last.toPos);
    cur.look.copy(last.toLook);
    cur.fov = last.toFov;
    apply();
    finish();
  }

  return {
    play,
    goTo,
    snap,
    update,
    skip,
    syncFrom,
    setText,
    get busy() {
      return !!seq;
    },
  };
}

export const VIEWS = {
  menu: { pos: [0, 4.35, 13.4], look: [0, 1.5, 0.2], fov: 42 },
  intro: [
    { pos: [0, 2.15, 12.4], look: [0, 2.6, -3], fov: 46, dur: 3.4, text: 'Willkommen im Casino Royale.' },
    { pos: [0, 5.1, 8.6], look: [0, 1.1, -1.5], fov: 44, dur: 3.2, text: 'Ein Saal, fünf Tische, eine Nacht.' },
    { pos: [-6.4, 2.0, 3.4], look: [-11.6, 1.2, -9.4], fov: 42, dur: 3.0, text: 'Glücksrad, Slots, Blackjack — jedes Spiel hat seinen Preis.' },
    { pos: [1.1, 1.62, 3.15], look: [-0.15, 1.02, 1.1], fov: 40, dur: 3.2, text: 'Roulette. Eine Null. Kein Erbarmen.' },
    { pos: [0, 4.35, 13.4], look: [0, 1.5, 0.2], fov: 42, dur: 3.0, text: 'Ihr Startkapital: 1.000 €. Wählen Sie Ihren Tisch.' },
  ],
  // Dachterrasse: fünf Einstellungen, vom Aufzug bis zur Skyline.
  roof: [
    { pos: [60, 1.78, 46.8], look: [56.4, 1.4, 50.8], fov: 56, dur: 3.2, text: 'Der Aufzug öffnet sich. 42. Etage, kalte Nachtluft.' },
    { pos: [54.4, 1.8, 53.6], look: [53.6, 1.15, 49.6], fov: 46, dur: 3.4, text: 'Die Bar: ein Bartender, Eis, ein letzter Drink.' },
    { pos: [64.4, 2.0, 52.0], look: [61.4, 0.75, 55.0], fov: 44, dur: 3.2, text: 'Die Feuerschale brennt, obwohl niemand da ist.' },
    { pos: [64.6, 1.98, 55.4], look: [73, 4.5, 86], fov: 56, dur: 3.6, text: 'Darunter liegt die Stadt, vierzig Etagen tiefer.' },
    { pos: [64.8, 2.15, 57.6], look: [54.6, 1.15, 49.6], fov: 50, dur: 3.4, text: 'Willkommen im Skybar 360. Die Nacht ist noch jung.' },
  ],
};
