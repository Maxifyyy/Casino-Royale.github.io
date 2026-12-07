/* Frame-based tween runner. Games queue animations and await them; the
   main loop calls update(dt) once per frame. */

export function createAnimator() {
  const items = [];
  let time = 0;

  /** Run a tween for `dur` seconds. `fn(u)` gets an eased 0..1. */
  function run(dur, fn, ease = (u) => u * u * (3 - 2 * u)) {
    return new Promise((resolve) => {
      items.push({ t: 0, dur: Math.max(0.0001, dur), fn, ease, resolve });
    });
  }

  function wait(dur) {
    return run(dur, null, (u) => u);
  }

  function update(dt) {
    time += dt;
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.t += dt;
      const u = Math.min(1, it.t / it.dur);
      it.fn?.(it.ease(u), u);
      if (u >= 1) {
        items.splice(i, 1);
        it.resolve();
      }
    }
  }

  function clear() {
    for (const it of items) it.resolve();
    items.length = 0;
  }

  return { run, wait, update, clear, get busy() { return items.length > 0; }, get time() { return time; } };
}

/** Shortest signed angular difference between two angles. */
export function angleDelta(from, to) {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

export const easeOut = (u) => 1 - Math.pow(1 - u, 3);
export const easeIn = (u) => u * u * u;
export const easeInOut = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
