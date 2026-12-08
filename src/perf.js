/* ------------------------------------------------------------------
   Performance-Anzeige und adaptive Auflösung.

   Das Spiel rendert mit voller Gerätepixel-Dichte, was auf Tablets und
   älteren Rechnern schnell unter 30 fps fällt. Dieser Monitor misst die
   echte Frame-Zeit, senkt bei Bedarf die Render-Skalierung in 5-%-Schritten
   und hebt sie wieder an, sobald Luft ist. Das HUD (F3) zeigt FPS,
   Frame-Zeit, Skalierung, Draw Calls und Dreiecke.

   Alles läuft über update(dt, now) – keine eigenen Timer.
------------------------------------------------------------------- */

const STYLE_ID = 'perf-monitor-style';
const MIN_SCALE = 0.55;
const STEP = 0.05;
const SLOW_MS = 22; // unter ~45 fps
const FAST_MS = 13; // über ~77 fps
const WINDOW_S = 0.5; // Messfenster
const COOLDOWN_S = 1; // Sperrzeit nach einer Änderung

function injectStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
.perf-hud {
  position: fixed; top: 78px; right: 18px; z-index: 60;
  min-width: 176px; padding: 10px 12px;
  font: 600 11px/1.5 ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  letter-spacing: 0.04em; color: #e8dfc8;
  background: linear-gradient(180deg, rgba(10, 15, 13, 0.88), rgba(10, 15, 13, 0.7));
  border: 1px solid rgba(216, 178, 100, 0.32); border-radius: 4px;
  backdrop-filter: blur(14px) saturate(120%);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  pointer-events: none; user-select: none;
  opacity: 0; transform: translateY(-4px); transition: opacity 0.18s ease, transform 0.18s ease;
}
.perf-hud.on { opacity: 1; transform: none; }
.perf-hud .perf-row { display: flex; justify-content: space-between; gap: 16px; }
.perf-hud .perf-k { color: rgba(232, 223, 200, 0.55); text-transform: uppercase; font-size: 9px; letter-spacing: 0.16em; }
.perf-hud .perf-v { color: #f3e7c8; font-variant-numeric: tabular-nums; }
.perf-hud .perf-v.warn { color: #e8b45a; }
.perf-hud .perf-v.bad { color: #e2705f; }
.perf-hud .perf-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 6px; padding-bottom: 6px;
  border-bottom: 1px solid rgba(216, 178, 100, 0.2);
  font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; color: #d8b264;
}
.perf-hud .perf-auto {
  pointer-events: auto; cursor: pointer;
  padding: 2px 7px; border-radius: 2px;
  border: 1px solid rgba(216, 178, 100, 0.35);
  background: rgba(216, 178, 100, 0.06);
  color: rgba(232, 223, 200, 0.6);
  font: inherit; font-size: 9px; letter-spacing: 0.14em;
}
.perf-hud .perf-auto.on { color: #12140f; background: #d8b264; border-color: #d8b264; }
.perf-hud .perf-bar { height: 3px; margin-top: 8px; background: rgba(255,255,255,0.08); border-radius: 2px; overflow: hidden; }
.perf-hud .perf-bar i { display: block; height: 100%; width: 100%; background: linear-gradient(90deg, #8a6a2f, #d8b264); transition: width 0.3s ease; }
@media (max-width: 720px) { .perf-hud { top: 66px; right: 10px; min-width: 150px; font-size: 10px; } }
`;
  document.head.appendChild(style);
}

export function createPerfMonitor({ renderer, composer, baseRatio, mount } = {}) {
  if (!renderer) throw new Error('createPerfMonitor braucht einen Renderer');

  injectStyles();

  const host = mount || (typeof document !== 'undefined' ? document.body : null);
  const ceiling = Math.max(MIN_SCALE, baseRatio || renderer.getPixelRatio?.() || 1);
  let scale = Math.min(ceiling, renderer.getPixelRatio?.() || 1);
  let adaptive = true;
  let open = false;

  let viewW = typeof window !== 'undefined' ? window.innerWidth : 1280;
  let viewH = typeof window !== 'undefined' ? window.innerHeight : 720;

  // Messung
  let acc = 0; // Summe der Frame-Zeiten im Fenster (ms)
  let count = 0; // Frames im Fenster
  let windowTime = 0; // Sekunden im aktuellen Fenster
  let lockTime = 0; // Sperrzeit nach einer Änderung
  let hiddenWait = 0;
  let lastNow = 0;
  let fps = 0;
  let ms = 0;
  let hudTime = 0;
  let lastCalls = 0;
  let lastTris = 0;
  if (renderer.info) renderer.info.autoReset = false;

  /* ------------------------------------------------------------- HUD */
  let hud = null;
  let els = null;

  function buildHud() {
    if (!host || hud) return;
    hud = document.createElement('div');
    hud.className = 'perf-hud';
    hud.innerHTML = `
      <div class="perf-head"><span>Performance</span><button type="button" class="perf-auto on">Auto</button></div>
      <div class="perf-row"><span class="perf-k">FPS</span><span class="perf-v" data-f="fps">–</span></div>
      <div class="perf-row"><span class="perf-k">Frame</span><span class="perf-v" data-f="ms">–</span></div>
      <div class="perf-row"><span class="perf-k">Auflösung</span><span class="perf-v" data-f="scale">–</span></div>
      <div class="perf-row"><span class="perf-k">Draw Calls</span><span class="perf-v" data-f="calls">–</span></div>
      <div class="perf-row"><span class="perf-k">Dreiecke</span><span class="perf-v" data-f="tris">–</span></div>
      <div class="perf-bar"><i data-f="bar"></i></div>
    `;
    host.appendChild(hud);
    els = {};
    hud.querySelectorAll('[data-f]').forEach((el) => {
      els[el.dataset.f] = el;
    });
    els.auto = hud.querySelector('.perf-auto');
    els.auto.addEventListener('click', (e) => {
      e.stopPropagation();
      setAdaptive(!adaptive);
    });
  }

  function paint() {
    if (!hud || !els) return;
    const fpsEl = els.fps;
    fpsEl.textContent = fps ? String(Math.round(fps)) : '–';
    fpsEl.classList.toggle('warn', fps > 0 && fps < 45);
    fpsEl.classList.toggle('bad', fps > 0 && fps < 28);

    els.ms.textContent = ms > 0 ? `${ms.toFixed(1)} ms` : '–';
    els.ms.classList.toggle('warn', ms > SLOW_MS);
    els.ms.classList.toggle('bad', ms > 33);

    els.scale.textContent = `${Math.round(scale * 100)} %`;
    els.calls.textContent = String(lastCalls);
    const tris = lastTris;
    els.tris.textContent =
      typeof tris === 'number' ? (tris > 1000 ? `${(tris / 1000).toFixed(1)}k` : String(tris)) : '–';
    els.bar.style.width = `${Math.max(0, Math.min(1, (1 - (ms - 8) / 34))) * 100}%`;
  }

  /* --------------------------------------------------------- Auflösung */
  function applyScale() {
    renderer.setPixelRatio(scale);
    composer?.setPixelRatio?.(scale);
    renderer.setSize?.(viewW, viewH, false);
    composer?.setSize?.(viewW, viewH);
    if (els) els.auto.classList.toggle('on', adaptive);
  }

  function onResize() {
    if (typeof window === 'undefined') return;
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    renderer.setPixelRatio(scale);
    composer?.setPixelRatio?.(scale);
    renderer.setSize?.(viewW, viewH, false);
    composer?.setSize?.(viewW, viewH);
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('resize', onResize, { passive: true });
  }

  /* ------------------------------------------------------------ API */
  function setAdaptive(on) {
    adaptive = !!on;
    if (els) els.auto.classList.toggle('on', adaptive);
    acc = 0;
    count = 0;
    windowTime = 0;
  }

  function toggle(on) {
    open = typeof on === 'boolean' ? on : !open;
    if (open) buildHud();
    hud?.classList.toggle('on', open);
    if (open) {
      acc = 0;
      count = 0;
      windowTime = 0;
      paint();
    }
    return open;
  }

  function update(dt = 0.016, now) {
    const t = typeof now === 'number' ? now : performance.now();

    // Tab im Hintergrund: nicht messen und nach der Rückkehr kurz warten
    if (typeof document !== 'undefined' && document.hidden) {
      hiddenWait = 0.6;
      lastNow = t;
      return;
    }
    if (hiddenWait > 0) {
      hiddenWait -= dt;
      lastNow = t;
      return;
    }

    if (renderer.info) {
      lastCalls = renderer.info.render.calls;
      lastTris = renderer.info.render.triangles;
      renderer.info.reset();
    }

    let frameMs;
    if (lastNow > 0) {
      frameMs = t - lastNow;
      // Ausreißer (Tab-Wechsel, Ladezeiten) verwerfen
      if (frameMs <= 0 || frameMs > 500) frameMs = dt * 1000;
    } else {
      frameMs = dt * 1000;
    }
    lastNow = t;

    if (frameMs > 0 && frameMs < 500) {
      acc += frameMs;
      count += 1;
    }
    windowTime += dt;
    if (lockTime > 0) lockTime -= dt;
    hudTime += dt;

    // Grobe Anzeige, gleitend über ~1 s
    const inst = 1000 / Math.max(1, frameMs);
    fps = fps ? fps + (inst - fps) * Math.min(1, dt * 3) : inst;
    ms = ms ? ms + (frameMs - ms) * Math.min(1, dt * 3) : frameMs;
    if (!(ms > 0) || ms > 600) ms = Math.max(1, frameMs);

    if (hudTime > 0.25) {
      hudTime = 0;
      if (open) paint();
    }

    if (!adaptive || count === 0 || windowTime < WINDOW_S) return;

    const avg = acc / count;
    acc = 0;
    count = 0;
    windowTime = 0;
    if (lockTime > 0) return;

    if (avg > SLOW_MS && scale - STEP >= MIN_SCALE - 1e-6) {
      scale = Math.max(MIN_SCALE, +(scale - STEP).toFixed(2));
      applyScale();
      lockTime = COOLDOWN_S;
    } else if (avg < FAST_MS && scale + STEP <= ceiling + 1e-6) {
      scale = Math.min(ceiling, +(scale + STEP).toFixed(2));
      applyScale();
      lockTime = COOLDOWN_S;
    }
  }

  function stats() {
    return {
      fps: Math.round(fps),
      ms: +ms.toFixed(1),
      scale: +scale.toFixed(2),
      ratio: +(renderer.getPixelRatio?.() ?? scale).toFixed(2),
      ceiling: +ceiling.toFixed(2),
      adaptive,
      calls: lastCalls,
      triangles: lastTris,
    };
  }

  if (typeof window !== 'undefined') {
    window.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'F3') {
          e.preventDefault();
          toggle();
        }
      },
      true
    );
  }

  return {
    update,
    toggle,
    isOpen: () => open,
    setAdaptive,
    get scale() {
      return +scale.toFixed(2);
    },
    get adaptive() {
      return adaptive;
    },
    stats,
    apply: applyScale,
    destroy() {
      if (typeof window !== 'undefined') window.removeEventListener('resize', onResize);
      hud?.remove();
      hud = null;
      els = null;
    },
  };
}
