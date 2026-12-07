import * as THREE from 'three';

/* ------------------------------------------------------------------
   Procedural surface library.
   Every texture is painted into a 2D canvas at load time, so the game
   ships without a single image file yet still has grain, weave, veins,
   lacquer and print detail. Height/roughness maps are derived from the
   painted canvases so the PBR materials react to the chandeliers.
------------------------------------------------------------------- */

export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function tex(cv, { repeat = [1, 1], srgb = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(cv);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  t.repeat.set(repeat[0], repeat[1]);
  t.needsUpdate = true;
  return t;
}

/** Fine photographic grain, applied in place. */
export function grain(ctx, w, h, amount = 12) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * amount;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}

/** Soft blotches to break up flat colour. */
function mottle(ctx, w, h, count, color, alpha, size) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const r = size * (0.35 + Math.random());
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'transparent');
    ctx.globalAlpha = alpha * (0.4 + Math.random() * 0.6);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** Derive a tangent-space normal map from luminance. */
export function normalFrom(cv, strength = 2.0) {
  const w = cv.width;
  const h = cv.height;
  const src = cv.getContext('2d').getImageData(0, 0, w, h).data;
  // Luminanz einmal vorberechnen: vermeidet Millionen Funktionsaufrufe.
  const L = new Float32Array(w * h);
  for (let i = 0, p = 0; i < src.length; i += 4, p++) {
    L[p] = (src[i] * 0.299 + src[i + 1] * 0.587 + src[i + 2] * 0.114) / 255;
  }
  const out = canvas(w, h);
  const ctx = out.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let y = 0; y < h; y++) {
    const yUp = ((y - 1 + h) % h) * w;
    const yDn = ((y + 1) % h) * w;
    const row = y * w;
    for (let x = 0; x < w; x++) {
      const xL = (x - 1 + w) % w;
      const xR = (x + 1) % w;
      const dx = (L[row + xR] - L[row + xL]) * strength;
      const dy = (L[yDn + x] - L[yUp + x]) * strength;
      let nx = -dx, ny = -dy, nz = 1;
      const len = Math.hypot(nx, ny, nz);
      nx /= len; ny /= len; nz /= len;
      const i = (y * w + x) * 4;
      d[i] = (nx * 0.5 + 0.5) * 255;
      d[i + 1] = (ny * 0.5 + 0.5) * 255;
      d[i + 2] = (nz * 0.5 + 0.5) * 255;
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return out;
}

/* ------------------------------------------------------------------
   Ab hier: PBR-Oberflächen. Jede Funktion liefert Albedo, Normal und
   Rauheit aus derselben Höhenkarte, damit Muster und Relief zueinander
   passen. Teppich, Holz und Filz geben zusätzlich eine Höhenkarte für
   Displacement zurück.
------------------------------------------------------------------- */

const cache = new Map();
const memo = (key, fn) => {
  if (!cache.has(key)) cache.set(key, fn());
  return cache.get(key);
};

/* Auf Tablets wird die Auflösung reduziert, damit der Start schnell bleibt. */
const COARSE =
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(pointer: coarse)').matches
    : false;
const QUALITY = COARSE ? 0.55 : 1;
const SZ = (n) => Math.max(96, Math.round((n * QUALITY) / 8) * 8);

/* ------------------------------------------------------------ Rauschen */

/** Deterministischer Zufall, damit die Texturen bei jedem Start gleich aussehen. */
function prng(seed) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Kachelbares Wertrauschen. */
function vnoise(w, h, freq, seed) {
  const r = prng(seed);
  const g = new Float32Array(freq * freq);
  for (let i = 0; i < g.length; i++) g[i] = r();
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const fy = (y / h) * freq;
    const y0 = Math.floor(fy);
    const ty = fy - y0;
    const sy = ty * ty * (3 - 2 * ty);
    const ya = (y0 % freq) * freq;
    const yb = ((y0 + 1) % freq) * freq;
    for (let x = 0; x < w; x++) {
      const fx = (x / w) * freq;
      const x0 = Math.floor(fx);
      const tx = fx - x0;
      const sx = tx * tx * (3 - 2 * tx);
      const xa = x0 % freq;
      const xb = (x0 + 1) % freq;
      const a = g[ya + xa] + (g[ya + xb] - g[ya + xa]) * sx;
      const b = g[yb + xa] + (g[yb + xb] - g[yb + xa]) * sx;
      out[y * w + x] = a + (b - a) * sy;
    }
  }
  return out;
}

/** Mehrere Oktaven, normiert auf 0..1. */
function fbm(w, h, freq, oct, seed, gain = 0.5) {
  const out = new Float32Array(w * h);
  let amp = 1;
  let total = 0;
  let f = Math.max(2, Math.round(freq));
  for (let o = 0; o < oct; o++) {
    const n = vnoise(w, h, Math.min(f, Math.max(2, Math.round(w / 2))), seed + o * 137);
    for (let i = 0; i < out.length; i++) out[i] += n[i] * amp;
    total += amp;
    amp *= gain;
    f *= 2;
  }
  for (let i = 0; i < out.length; i++) out[i] /= total;
  return out;
}

/** Float-Feld als Graustufenbild, optional mit Kontrastkurve. */
function fieldCanvas(values, w, h, { lo = 0, hi = 255, curve = 1 } = {}) {
  const cv = canvas(w, h);
  const ctx = cv.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let i = 0; i < values.length; i++) {
    let v = Math.pow(Math.min(1, Math.max(0, values[i])), curve);
    v = lo + (hi - lo) * v;
    const o = i * 4;
    d[o] = d[o + 1] = d[o + 2] = v;
    d[o + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return cv;
}

/** Höhenkarte aus dem Albedo ableiten (Muster wird zum Relief). */
function heightFrom(cv, { blur = 0, invert = false } = {}) {
  const w = cv.width;
  const h = cv.height;
  const out = canvas(w, h);
  const ctx = out.getContext('2d');
  if (blur) ctx.filter = `blur(${blur}px)`;
  ctx.drawImage(cv, 0, 0);
  ctx.filter = 'none';
  if (invert) {
    ctx.globalCompositeOperation = 'difference';
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
  }
  return out;
}

/** Feine Linien in die Höhenkarte malen — Fasern, Poren, Kratzer. */
function drawFibers(cv, { count = 900, len = 14, width = 1, light = 0.1, dark = 0.1, angle = null, seed = 7 } = {}) {
  const w = cv.width;
  const h = cv.height;
  const ctx = cv.getContext('2d');
  const r = prng(seed);
  for (let i = 0; i < count; i++) {
    const x = r() * w;
    const y = r() * h;
    const a = angle === null ? r() * Math.PI * 2 : angle + (r() - 0.5) * 0.35;
    const l = len * (0.4 + r() * 1.4);
    ctx.strokeStyle = r() > 0.5 ? `rgba(255,255,255,${light * r()})` : `rgba(0,0,0,${dark * r()})`;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    ctx.stroke();
  }
}

/** Albedo einfärben, ohne die Zeichnung zu verlieren. */
function tint(cv, color, alpha = 0.55) {
  const w = cv.width;
  const h = cv.height;
  const out = canvas(w, h);
  const ctx = out.getContext('2d');
  ctx.drawImage(cv, 0, 0);
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = 'color';
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  return out;
}

/** Rauheit aus der Höhenkarte: hell = rau (Fasern, Poren), dunkel = glatt. */
function roughFromHeight(cv, lo, hi, curve = 1) {
  const w = cv.width;
  const h = cv.height;
  const src = cv.getContext('2d').getImageData(0, 0, w, h).data;
  const out = canvas(w, h);
  const ctx = out.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const l = Math.pow((src[i] * 0.299 + src[i + 1] * 0.587 + src[i + 2] * 0.114) / 255, curve);
    const v = Math.round((lo + (hi - lo) * l) * 255);
    d[i] = d[i + 1] = d[i + 2] = v;
    d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return out;
}

/** Verkleinerte Kopie für Normalen und Rauheit (halbe Kante reicht völlig). */
function downscale(cv, max = 512) {
  const w = Math.min(max, cv.width);
  if (w === cv.width) return cv;
  const out = canvas(w, w);
  const ctx = out.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(cv, 0, 0, w, w);
  return out;
}

/** Packt Albedo + Relief + Rauheit (+ optional Höhe) in Texturen. */
function pack(albedo, height, { repeat, nStr = 1.2, rLo = 0.4, rHi = 0.9, rCurve = 1, displacement = false, aniso = 8 } = {}) {
  const lo = downscale(height, 512);
  const maps = {
    map: tex(albedo, { repeat, aniso }),
    normal: tex(normalFrom(lo, nStr), { repeat, srgb: false, aniso }),
    rough: tex(roughFromHeight(lo, rLo, rHi, rCurve), { repeat, srgb: false, aniso }),
  };
  if (displacement) maps.height = tex(height, { repeat, srgb: false, aniso });
  return maps;
}

/** Alte Schnittstelle: Helligkeit → Rauheit zwischen zwei Werten. */
export function roughFrom(cv, lo, hi) {
  const w = cv.width, h = cv.height;
  const src = cv.getContext('2d').getImageData(0, 0, w, h).data;
  const out = canvas(w, h);
  const ctx = out.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const l = (src[i] * 0.299 + src[i + 1] * 0.587 + src[i + 2] * 0.114) / 255;
    const v = Math.round((lo + (hi - lo) * (1 - l)) * 255);
    d[i] = d[i + 1] = d[i + 2] = v;
    d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return out;
}

/* ---------------------------------------------------------------- Filz */
export function felt(repeat = [4, 4], color = '#0b4433') {
  return memo('felt' + repeat + color, () => {
    const S = SZ(640);
    const base = fbm(S, S, 5, 5, 91);
    const hgt = fieldCanvas(base, S, S, { lo: 132, hi: 210, curve: 1.15 });

    // Flor: dichte, kurze Fasern in Vorzugsrichtung
    drawFibers(hgt, { count: S * 5, len: S * 0.03, width: 1, light: 0.3, dark: 0.16, seed: 3 });
    drawFibers(hgt, { count: S * 3, len: S * 0.05, width: 1, light: 0.22, dark: 0.12, seed: 8, angle: Math.PI / 2 });
    // Walkmuster: breite, weiche Bahnen
    const wctx = hgt.getContext('2d');
    wctx.globalAlpha = 0.1;
    for (let i = 0; i < 26; i++) {
      const y = Math.random() * S;
      wctx.strokeStyle = i % 2 ? '#ffffff' : '#000000';
      wctx.lineWidth = S * (0.008 + Math.random() * 0.02);
      wctx.beginPath();
      wctx.moveTo(0, y);
      wctx.bezierCurveTo(S * 0.3, y + 8, S * 0.6, y - 10, S, y + 3);
      wctx.stroke();
    }
    wctx.globalAlpha = 1;

    const albedo = tint(hgt, color, 0.82);
    const actx = albedo.getContext('2d');
    actx.globalAlpha = 0.22;
    mottle(actx, S, S, 24, '#000000', 0.3, S * 0.22);
    mottle(actx, S, S, 12, '#ffffff', 0.14, S * 0.16);
    actx.globalAlpha = 1;
    grain(actx, S, S, 12);

    return pack(albedo, hgt, {
      repeat,
      nStr: 1.15,
      rLo: 0.82,
      rHi: 0.98,
      displacement: true,
      aniso: 16,
    });
  });
}

/* -------------------------------------------------------------- Teppich */
function carpetMotifs(ctx, S) {
  const step = S / 2;
  ctx.lineCap = 'round';
  for (let y = -step; y <= S + step; y += step) {
    for (let x = -step; x <= S + step; x += step) {
      const ox = x + (Math.round(y / step) % 2) * (step / 2);
      ctx.save();
      ctx.translate(ox, y);
      // grosses Medaillon
      ctx.strokeStyle = 'rgba(196, 156, 88, 0.55)';
      ctx.lineWidth = S * 0.004;
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(Math.cos(a + 0.5) * S * 0.085, Math.sin(a + 0.5) * S * 0.085, Math.cos(a) * S * 0.115, Math.sin(a) * S * 0.115);
        ctx.quadraticCurveTo(Math.cos(a - 0.5) * S * 0.085, Math.sin(a - 0.5) * S * 0.085, 0, 0);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(168, 120, 58, 0.28)';
      ctx.beginPath();
      ctx.arc(0, 0, S * 0.028, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(214, 176, 104, 0.4)';
      ctx.lineWidth = S * 0.0022;
      ctx.beginPath();
      ctx.arc(0, 0, S * 0.056, 0, Math.PI * 2);
      ctx.stroke();
      // kleine Blüten zwischen den Medaillons
      ctx.fillStyle = 'rgba(148, 100, 48, 0.3)';
      for (let b = 0; b < 4; b++) {
        const a = Math.PI / 4 + (b * Math.PI) / 2;
        const bx = Math.cos(a) * S * 0.16;
        const by = Math.sin(a) * S * 0.16;
        ctx.beginPath();
        for (let p = 0; p < 6; p++) {
          const pa = (p / 6) * Math.PI * 2;
          ctx.ellipse(bx + Math.cos(pa) * S * 0.014, by + Math.sin(pa) * S * 0.014, S * 0.012, S * 0.006, pa, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      ctx.restore();
    }
  }
}

export function carpet(repeat = [7, 7]) {
  return memo('carpet' + repeat, () => {
    const S = SZ(1024);
    const albedo = canvas(S, S);
    const ctx = albedo.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, S, S);
    g.addColorStop(0, '#3d1217');
    g.addColorStop(0.45, '#4c171b');
    g.addColorStop(1, '#2b0b10');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);

    carpetMotifs(ctx, S);

    // Webstruktur: Knotenpunkte als Rauschkachel (schneller als 250k Einzelrechtecke)
    const KS = Math.round(S / 2);
    const knot = canvas(KS, KS);
    const kctx = knot.getContext('2d');
    const kimg = kctx.createImageData(KS, KS);
    const kd = kimg.data;
    const kr = prng(41);
    for (let i = 0; i < kd.length; i += 4) {
      const v = kr();
      const a = (v > 0.5 ? 0.09 : 0.12) * 255;
      kd[i] = v > 0.5 ? 255 : 0;
      kd[i + 1] = v > 0.5 ? 220 : 0;
      kd[i + 2] = v > 0.5 ? 180 : 0;
      kd[i + 3] = a;
    }
    kctx.putImageData(kimg, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.globalCompositeOperation = 'overlay';
    ctx.drawImage(knot, 0, 0, S, S);
    ctx.globalCompositeOperation = 'source-over';
    ctx.imageSmoothingEnabled = true;
    // Abnutzung und Laufstrassen
    ctx.globalCompositeOperation = 'overlay';
    mottle(ctx, S, S, 26, '#000000', 0.3, S * 0.16);
    mottle(ctx, S, S, 14, '#8a6a3a', 0.12, S * 0.24);
    ctx.globalCompositeOperation = 'source-over';
    grain(ctx, S, S, 10);

    const hgt = heightFrom(albedo, { blur: 0.6 });
    const hctx = hgt.getContext('2d');
    // Florhöhe unregelmässig, Knoten leicht erhaben
    const pile = fbm(S, S, 12, 4, 77);
    hctx.globalCompositeOperation = 'overlay';
    hctx.globalAlpha = 0.55;
    hctx.drawImage(fieldCanvas(pile, S, S, { lo: 90, hi: 200 }), 0, 0);
    hctx.globalAlpha = 1;
    hctx.globalCompositeOperation = 'source-over';
    drawFibers(hgt, { count: S * 2, len: 6, width: 1, light: 0.14, dark: 0.12, seed: 12 });

    return pack(albedo, hgt, {
      repeat,
      nStr: 2.6,
      rLo: 0.9,
      rHi: 1.0,
      displacement: true,
      aniso: 16,
    });
  });
}

/* ----------------------------------------------------------------- Holz */
export function wood(repeat = [1, 1], dark = false) {
  return memo('wood' + repeat + dark, () => {
    const S = SZ(1024);
    const cv = canvas(S, S);
    const ctx = cv.getContext('2d');
    const base = dark ? ['#40230f', '#241206', '#512c14'] : ['#82502a', '#452611', '#9a6533'];
    const g = ctx.createLinearGradient(0, 0, S, S);
    g.addColorStop(0, base[0]);
    g.addColorStop(0.5, base[1]);
    g.addColorStop(1, base[2]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);

    const r = prng(dark ? 5 : 6);

    // Jahresringe: gestauchte Ellipsen mit wanderndem Zentrum
    const cx = S * (0.2 + r() * 0.6);
    const cy = S * (0.2 + r() * 0.6);
    for (let i = 0; i < 90; i++) {
      const rad = (i / 90) * S * 1.5;
      ctx.strokeStyle = i % 2
        ? `rgba(0,0,0,${0.02 + r() * 0.045})`
        : `rgba(255,214,150,${0.012 + r() * 0.03})`;
      ctx.lineWidth = S * (0.0016 + r() * 0.0035);
      ctx.beginPath();
      ctx.ellipse(cx + Math.sin(i * 0.3) * S * 0.04, cy, rad, rad * 0.55, 0.35, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Langfaserige Maserung
    for (let i = 0; i < 420; i++) {
      const x = r() * S;
      const w = S * (0.0006 + r() * 0.0026);
      const amp = S * (0.004 + r() * 0.014);
      ctx.strokeStyle = r() > 0.5 ? `rgba(0,0,0,${0.04 + r() * 0.14})` : `rgba(255,214,160,${0.02 + r() * 0.07})`;
      ctx.lineWidth = w;
      ctx.beginPath();
      for (let y = 0; y <= S; y += S / 48) {
        const px = x + Math.sin((y / S) * Math.PI * 2 + i * 0.7) * amp;
        if (y === 0) ctx.moveTo(px, y);
        else ctx.lineTo(px, y);
      }
      ctx.stroke();
    }

    // Poren: kurze dunkle Striche in Faserrichtung
    for (let i = 0; i < 2600; i++) {
      const x = r() * S;
      const y = r() * S;
      const l = S * (0.002 + r() * 0.012);
      ctx.strokeStyle = `rgba(0,0,0,${0.06 + r() * 0.18})`;
      ctx.lineWidth = S * 0.0012;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + l * 0.2, y + l);
      ctx.stroke();
    }

    // Risse
    for (let i = 0; i < 5; i++) {
      let x = r() * S;
      let y = r() * S;
      ctx.strokeStyle = `rgba(0,0,0,${0.18 + r() * 0.22})`;
      ctx.lineWidth = S * 0.0016;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let k = 0; k < 24; k++) {
        x += (r() - 0.5) * S * 0.03;
        y += S * 0.012;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Lackglanz: unregelmässige Politur
    ctx.globalCompositeOperation = 'overlay';
    mottle(ctx, S, S, 18, '#ffffff', 0.1, S * 0.2);
    mottle(ctx, S, S, 10, '#000000', 0.14, S * 0.24);
    ctx.globalCompositeOperation = 'source-over';
    grain(ctx, S, S, 6);

    const hgt = heightFrom(cv, { blur: 0.4 });
    drawFibers(hgt, { count: 2600, len: S * 0.014, width: 1, light: 0.12, dark: 0.2, seed: 21, angle: Math.PI / 2 });

    return pack(cv, hgt, {
      repeat,
      nStr: 1.7,
      rLo: 0.22,
      rHi: 0.55,
      rCurve: 1.4,
      displacement: true,
      aniso: 16,
    });
  });
}

/* --------------------------------------------------------------- Marmor */
export function marble(repeat = [1, 1]) {
  return memo('marble' + repeat, () => {
    const S = SZ(1024);
    const cv = canvas(S, S);
    const ctx = cv.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, S, S);
    g.addColorStop(0, '#f3efe5');
    g.addColorStop(0.45, '#ded7c7');
    g.addColorStop(0.75, '#f6f1e6');
    g.addColorStop(1, '#d8d0bf');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);

    const r = prng(13);
    ctx.lineCap = 'round';

    // feine Adern
    for (let i = 0; i < 90; i++) {
      const dark = r() > 0.28;
      ctx.strokeStyle = dark
        ? `rgba(${46 + r() * 40},${44 + r() * 36},${40 + r() * 34},${0.06 + r() * 0.26})`
        : `rgba(255,255,255,${0.1 + r() * 0.3})`;
      ctx.lineWidth = S * (0.0006 + r() * 0.0042);
      ctx.beginPath();
      let x = r() * S;
      let y = -S * 0.05;
      ctx.moveTo(x, y);
      while (y < S * 1.05) {
        x += (r() - 0.5) * S * 0.08;
        y += S * (0.012 + r() * 0.03);
        ctx.quadraticCurveTo(x + (r() - 0.5) * S * 0.06, y - S * 0.012, x, y);
      }
      ctx.stroke();
    }

    // Hauptadern: breiter, weicher, mit Verästelung
    for (let i = 0; i < 8; i++) {
      const startX = r() * S;
      ctx.strokeStyle = `rgba(70,66,60,${0.1 + r() * 0.14})`;
      ctx.lineWidth = S * (0.004 + r() * 0.01);
      ctx.beginPath();
      ctx.moveTo(startX, -20);
      for (let y = 0; y < S + 20; y += S * 0.08) {
        ctx.lineTo(startX + Math.sin(y * 0.004 + i) * S * 0.13 + (r() - 0.5) * S * 0.03, y);
      }
      ctx.stroke();
    }

    // Kristallkörner
    for (let i = 0; i < 5000; i++) {
      const x = r() * S;
      const y = r() * S;
      const a = 0.02 + r() * 0.09;
      ctx.fillStyle = r() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(90,84,74,${a})`;
      ctx.fillRect(x, y, 1 + r() * 2, 1 + r() * 2);
    }

    ctx.globalCompositeOperation = 'overlay';
    mottle(ctx, S, S, 16, '#b9b0a1', 0.16, S * 0.22);
    ctx.globalCompositeOperation = 'source-over';
    grain(ctx, S, S, 4);

    const hgt = heightFrom(cv, { blur: 0.5 });
    const vctx = hgt.getContext('2d');
    vctx.globalAlpha = 0.4;
    vctx.drawImage(fieldCanvas(fbm(S, S, 9, 3, 5), S, S, { lo: 90, hi: 190 }), 0, 0);
    vctx.globalAlpha = 1;

    return pack(cv, hgt, { repeat, nStr: 0.7, rLo: 0.06, rHi: 0.26, aniso: 16 });
  });
}

/* ------------------------------------------------------- Messing & Gold */
export function brass(repeat = [1, 1]) {
  return memo('brass' + repeat, () => {
    const S = SZ(512);
    const cv = canvas(S, S);
    const ctx = cv.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, S, 0);
    g.addColorStop(0, '#8a6828');
    g.addColorStop(0.18, '#e8cc86');
    g.addColorStop(0.42, '#c9a555');
    g.addColorStop(0.62, '#f5e0a8');
    g.addColorStop(0.85, '#b8913f');
    g.addColorStop(1, '#8a6828');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);

    const r = prng(29);

    // gebürstete Struktur
    for (let i = 0; i < 900; i++) {
      const y = r() * S;
      ctx.strokeStyle = r() > 0.5 ? `rgba(255,255,255,${0.05 + r() * 0.1})` : `rgba(0,0,0,${0.04 + r() * 0.09})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(S, y + (r() - 0.5) * 3);
      ctx.stroke();
    }

    // Patina in Vertiefungen (breite dunkle Flecken)
    const patina = fbm(S, S, 4, 4, 61);
    const pctx = canvas(S, S);
    const pimg = pctx.getContext('2d').createImageData(S, S);
    for (let i = 0; i < patina.length; i++) {
      const v = Math.max(0, Math.min(1, (patina[i] - 0.45) * 3));
      const o = i * 4;
      pimg.data[o] = 72;
      pimg.data[o + 1] = 92;
      pimg.data[o + 2] = 62;
      pimg.data[o + 3] = v * 170;
    }
    pctx.getContext('2d').putImageData(pimg, 0, 0);
    ctx.drawImage(pctx, 0, 0);

    // Kratzer
    for (let i = 0; i < 60; i++) {
      const x = r() * S;
      const y = r() * S;
      const l = S * (0.02 + r() * 0.14);
      const a = r() * Math.PI;
      ctx.strokeStyle = `rgba(255,246,220,${0.1 + r() * 0.25})`;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      ctx.stroke();
    }
    grain(ctx, S, S, 5);

    const hgt = heightFrom(cv, { blur: 0.35 });
    drawFibers(hgt, { count: 1200, len: S * 0.12, width: 1, light: 0.08, dark: 0.1, seed: 33, angle: 0 });

    return pack(cv, hgt, { repeat, nStr: 0.85, rLo: 0.1, rHi: 0.46, aniso: 16 });
  });
}

/* -------------------------------------------------------------- Tapete */
export function wallpaper(repeat = [4, 2]) {
  return memo('wallpaper' + repeat, () => {
    const S = SZ(640);
    const cv = canvas(S, S);
    const ctx = cv.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, '#12402f');
    g.addColorStop(0.5, '#0a2a21');
    g.addColorStop(1, '#144634');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);

    // Gewebestruktur der Seide
    const r = prng(17);
    for (let i = 0; i < S; i += 3) {
      ctx.strokeStyle = `rgba(255,255,255,${0.012 + r() * 0.02})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, i + 0.5);
      ctx.lineTo(S, i + 0.5);
      ctx.stroke();
      ctx.strokeStyle = `rgba(0,0,0,${0.02 + r() * 0.03})`;
      ctx.beginPath();
      ctx.moveTo(i + 0.5, 0);
      ctx.lineTo(i + 0.5, S);
      ctx.stroke();
    }

    // Damast
    const step = S / 4;
    ctx.lineCap = 'round';
    for (let y = 0; y <= S; y += step) {
      for (let x = 0; x <= S; x += step) {
        const ox = x + ((y / step) % 2 ? step / 2 : 0);
        ctx.save();
        ctx.translate(ox, y);
        ctx.rotate(Math.PI / 4);
        ctx.strokeStyle = 'rgba(206, 168, 96, 0.26)';
        ctx.lineWidth = S * 0.0035;
        ctx.beginPath();
        ctx.moveTo(0, -S * 0.045);
        ctx.bezierCurveTo(S * 0.036, -S * 0.024, S * 0.036, S * 0.024, 0, S * 0.05);
        ctx.bezierCurveTo(-S * 0.036, S * 0.024, -S * 0.036, -S * 0.024, 0, -S * 0.045);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(226, 190, 118, 0.16)';
        ctx.lineWidth = S * 0.0018;
        ctx.beginPath();
        ctx.moveTo(0, -S * 0.045);
        ctx.lineTo(0, S * 0.05);
        ctx.stroke();
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        ctx.arc(0, 0, S * 0.066, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.restore();
      }
    }

    // sanfte Alterung
    ctx.globalCompositeOperation = 'overlay';
    mottle(ctx, S, S, 12, '#000000', 0.2, S * 0.3);
    ctx.globalCompositeOperation = 'source-over';
    grain(ctx, S, S, 10);

    const hgt = heightFrom(cv, { blur: 0.7 });
    drawFibers(hgt, { count: 1400, len: 4, width: 1, light: 0.06, dark: 0.08, seed: 44, angle: Math.PI / 4 });

    return pack(cv, hgt, { repeat, nStr: 1.0, rLo: 0.78, rHi: 0.95 });
  });
}

/* ---------------------------------------------------------------- Samt */
export function velvet(repeat = [2, 2], color = '#5a0f18') {
  return memo('velvet' + repeat + color, () => {
    const S = SZ(512);
    const pile = fbm(S, S, 28, 4, 71);
    const hgt = fieldCanvas(pile, S, S, { lo: 96, hi: 210, curve: 1.2 });
    drawFibers(hgt, { count: S * 4, len: 8, width: 1, light: 0.16, dark: 0.2, seed: 51, angle: 0 });

    const albedo = tint(hgt, color, 0.86);
    const ctx = albedo.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, S * 0.6, S);
    g.addColorStop(0, 'rgba(255,255,255,0.16)');
    g.addColorStop(0.5, 'rgba(0,0,0,0.05)');
    g.addColorStop(1, 'rgba(255,255,255,0.08)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
    grain(ctx, S, S, 8);

    return pack(albedo, hgt, { repeat, nStr: 1.5, rLo: 0.6, rHi: 0.92, aniso: 16 });
  });
}

/* --------------------------------------------------------- Fliesen */
export function tile(repeat = [3, 3], color = '#e9e4d8') {
  return memo('tile' + repeat + color, () => {
    const S = SZ(512);
    const albedo = canvas(S, S);
    const ctx = albedo.getContext('2d');
    const hgt = canvas(S, S);
    const hctx = hgt.getContext('2d');
    const N = 4;
    const cell = S / N;
    const grout = cell * 0.055;
    const r = prng(9);

    ctx.fillStyle = '#8c8578';
    ctx.fillRect(0, 0, S, S);
    hctx.fillStyle = '#3a3a3a';
    hctx.fillRect(0, 0, S, S);

    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const px = x * cell;
        const py = y * cell;
        const shade = 0.94 + r() * 0.06;
        ctx.fillStyle = color;
        ctx.globalAlpha = shade;
        ctx.fillRect(px + grout, py + grout, cell - grout * 2, cell - grout * 2);
        ctx.globalAlpha = 1;
        // Glasur-Schlieren
        const gx = px + cell * (0.2 + r() * 0.6);
        const gy = py + cell * (0.2 + r() * 0.6);
        const gl = ctx.createRadialGradient(gx, gy, 0, gx, gy, cell * 0.55);
        gl.addColorStop(0, 'rgba(255,255,255,0.35)');
        gl.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gl;
        ctx.fillRect(px + grout, py + grout, cell - grout * 2, cell - grout * 2);

        hctx.fillStyle = '#e6e6e6';
        hctx.fillRect(px + grout, py + grout, cell - grout * 2, cell - grout * 2);
      }
    }
    // feine Fugenkrümel
    for (let i = 0; i < 900; i++) {
      const x = r() * S;
      const y = r() * S;
      ctx.fillStyle = `rgba(0,0,0,${0.02 + r() * 0.05})`;
      ctx.fillRect(x, y, 1, 1);
    }
    grain(ctx, S, S, 4);

    return pack(albedo, hgt, { repeat, nStr: 1.1, rLo: 0.08, rHi: 0.7, aniso: 16 });
  });
}

/* -------------------------------------------------------------- Putz */
export function plaster(repeat = [2, 2], color = '#d8d2c4') {
  return memo('plaster' + repeat + color, () => {
    const S = SZ(512);
    const base = fbm(S, S, 7, 5, 23);
    const hgt = fieldCanvas(base, S, S, { lo: 120, hi: 205 });
    drawFibers(hgt, { count: 1500, len: 5, width: 1, light: 0.12, dark: 0.12, seed: 24 });
    const albedo = tint(hgt, color, 0.7);
    const ctx = albedo.getContext('2d');
    ctx.globalCompositeOperation = 'overlay';
    mottle(ctx, S, S, 10, '#000000', 0.12, S * 0.25);
    ctx.globalCompositeOperation = 'source-over';
    grain(ctx, S, S, 6);
    return pack(albedo, hgt, { repeat, nStr: 1.0, rLo: 0.82, rHi: 0.95 });
  });
}

/* ------------------------------------------------------------- Leder */
export function leather(repeat = [2, 2], color = '#3a1a12') {
  return memo('leather' + repeat + color, () => {
    const S = SZ(512);
    const cells = fbm(S, S, 42, 3, 31, 0.62);
    const hgt = fieldCanvas(cells, S, S, { lo: 110, hi: 215, curve: 1.3 });
    const hctx = hgt.getContext('2d');
    hctx.globalCompositeOperation = 'overlay';
    hctx.globalAlpha = 0.5;
    hctx.drawImage(fieldCanvas(fbm(S, S, 6, 3, 37), S, S, { lo: 80, hi: 190 }), 0, 0);
    hctx.globalAlpha = 1;
    hctx.globalCompositeOperation = 'source-over';
    drawFibers(hgt, { count: 900, len: 6, width: 1, light: 0.08, dark: 0.16, seed: 35 });

    const albedo = tint(hgt, color, 0.78);
    const actx = albedo.getContext('2d');
    actx.globalAlpha = 0.2;
    mottle(actx, S, S, 10, '#000000', 0.24, S * 0.2);
    actx.globalAlpha = 1;
    grain(actx, S, S, 8);

    return pack(albedo, hgt, { repeat, nStr: 1.7, rLo: 0.38, rHi: 0.72, displacement: true, aniso: 16 });
  });
}

/* ------------------------------------------------------ Anzugstoff */
export function fabric(repeat = [3, 3], color = '#171a22') {
  return memo('fabric' + repeat + color, () => {
    const S = SZ(512);
    const hgt = canvas(S, S);
    const hctx = hgt.getContext('2d');
    hctx.fillStyle = '#8a8a8a';
    hctx.fillRect(0, 0, S, S);
    // Köperbindung: schräge Rippen
    hctx.strokeStyle = 'rgba(255,255,255,0.5)';
    hctx.lineWidth = 1.2;
    for (let i = -S; i < S * 2; i += 4) {
      hctx.beginPath();
      hctx.moveTo(i, 0);
      hctx.lineTo(i + S, S);
      hctx.stroke();
    }
    hctx.strokeStyle = 'rgba(0,0,0,0.35)';
    for (let i = -S; i < S * 2; i += 8) {
      hctx.beginPath();
      hctx.moveTo(i + 2, 0);
      hctx.lineTo(i + 2 + S, S);
      hctx.stroke();
    }
    drawFibers(hgt, { count: 1600, len: 4, width: 1, light: 0.12, dark: 0.14, seed: 41 });

    const albedo = tint(hgt, color, 0.8);
    const actx = albedo.getContext('2d');
    actx.globalCompositeOperation = 'overlay';
    mottle(actx, S, S, 8, '#ffffff', 0.08, S * 0.3);
    actx.globalCompositeOperation = 'source-over';
    grain(actx, S, S, 6);

    return pack(albedo, hgt, { repeat, nStr: 1.2, rLo: 0.72, rHi: 0.94, aniso: 16 });
  });
}

/* -------------------------------------------------------------- Haut */
export function skin(repeat = [1, 1], color = '#d9a985') {
  return memo('skin' + repeat + color, () => {
    const S = SZ(512);
    const base = fbm(S, S, 9, 4, 53);
    const hgt = fieldCanvas(base, S, S, { lo: 148, hi: 186 });
    const hctx = hgt.getContext('2d');
    // Poren
    const r = prng(57);
    for (let i = 0; i < S * 6; i++) {
      const x = r() * S;
      const y = r() * S;
      hctx.fillStyle = `rgba(0,0,0,${0.08 + r() * 0.16})`;
      hctx.beginPath();
      hctx.arc(x, y, 0.6 + r() * 0.9, 0, Math.PI * 2);
      hctx.fill();
    }
    // feine Fältchen
    hctx.strokeStyle = 'rgba(0,0,0,0.06)';
    hctx.lineWidth = 1;
    for (let i = 0; i < 40; i++) {
      const x = r() * S;
      const y = r() * S;
      hctx.beginPath();
      hctx.moveTo(x, y);
      hctx.quadraticCurveTo(x + 8, y + 2, x + 16 + r() * 10, y + (r() - 0.5) * 6);
      hctx.stroke();
    }

    const albedo = tint(hgt, color, 0.62);
    const actx = albedo.getContext('2d');
    // Rötung an Wangen/Ohren-ähnlichen Stellen
    actx.globalCompositeOperation = 'soft-light';
    mottle(actx, S, S, 10, '#c0483c', 0.22, S * 0.2);
    actx.globalCompositeOperation = 'source-over';
    grain(actx, S, S, 3);

    return pack(albedo, hgt, { repeat, nStr: 0.6, rLo: 0.44, rHi: 0.66, aniso: 8 });
  });
}

/* ------------------------------------------------------------ chip face */
export function chipFace(hex) {
  return memo('chip' + hex, () => {
    const S = 256;
    const cv = canvas(S, S);
    const ctx = cv.getContext('2d');
    const cx = S / 2;
    ctx.save();
    ctx.translate(cx, cx);
    // printed edge stripes
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 124, (i * Math.PI) / 8, ((i + 1) * Math.PI) / 8);
      ctx.closePath();
      ctx.fillStyle = i % 2 ? '#f4efe2' : hex;
      ctx.fill();
    }
    // recessed centre
    ctx.beginPath();
    ctx.arc(0, 0, 82, 0, Math.PI * 2);
    ctx.fillStyle = hex;
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 66, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fill();
    ctx.restore();
    grain(ctx, S, S, 10);
    return tex(cv, { aniso: 16 });
  });
}

/* -------------------------------------------------------------- card art */
const INK = '#1b1b1d';
const RED = '#b3242b';

function suitPath(ctx, s, size) {
  const k = size / 100;
  ctx.beginPath();
  if (s === 1) {
    ctx.moveTo(0, 46 * k);
    ctx.bezierCurveTo(-52 * k, 6 * k, -38 * k, -46 * k, 0, -20 * k);
    ctx.bezierCurveTo(38 * k, -46 * k, 52 * k, 6 * k, 0, 46 * k);
  } else if (s === 2) {
    ctx.moveTo(0, -48 * k);
    ctx.lineTo(40 * k, 0);
    ctx.lineTo(0, 48 * k);
    ctx.lineTo(-40 * k, 0);
  } else if (s === 0) {
    ctx.moveTo(0, 48 * k);
    ctx.bezierCurveTo(-16 * k, 26 * k, -48 * k, 16 * k, -48 * k, -8 * k);
    ctx.bezierCurveTo(-48 * k, -34 * k, -16 * k, -38 * k, 0, -12 * k);
    ctx.bezierCurveTo(16 * k, -38 * k, 48 * k, -34 * k, 48 * k, -8 * k);
    ctx.bezierCurveTo(48 * k, 16 * k, 16 * k, 26 * k, 0, 48 * k);
  } else {
    const r = 22 * k;
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 3;
      ctx.moveTo(Math.cos(a) * 20 * k + r, Math.sin(a) * 20 * k + 0);
      ctx.arc(Math.cos(a) * 20 * k, Math.sin(a) * 20 * k, r, 0, Math.PI * 2);
    }
    ctx.moveTo(0, 52 * k);
    ctx.bezierCurveTo(-4 * k, 26 * k, -12 * k, 18 * k, -12 * k, 18 * k);
    ctx.lineTo(12 * k, 18 * k);
    ctx.bezierCurveTo(12 * k, 18 * k, 4 * k, 26 * k, 0, 52 * k);
  }
  ctx.closePath();
  ctx.fill();
}

const SUIT_CH = ['♠', '♥', '♦', '♣'];
const RANKS = { 11: 'J', 12: 'Q', 13: 'K', 14: 'A' };
const PIPS = {
  2: [[50, 26], [50, 74]],
  3: [[50, 24], [50, 50], [50, 76]],
  4: [[30, 26], [70, 26], [30, 74], [70, 74]],
  5: [[30, 26], [70, 26], [50, 50], [30, 74], [70, 74]],
  6: [[30, 24], [70, 24], [30, 50], [70, 50], [30, 76], [70, 76]],
  7: [[30, 24], [70, 24], [50, 37], [30, 50], [70, 50], [30, 76], [70, 76]],
  8: [[30, 22], [70, 22], [50, 36], [30, 50], [70, 50], [50, 64], [30, 78], [70, 78]],
  9: [[30, 20], [70, 20], [30, 40], [70, 40], [50, 50], [30, 60], [70, 60], [30, 80], [70, 80]],
  10: [[30, 19], [70, 19], [50, 30], [30, 41], [70, 41], [30, 59], [70, 59], [50, 70], [30, 81], [70, 81]],
};

export function cardFace(rank, suit) {
  return memo(`card${rank}-${suit}`, () => {
    const W = 420, H = 588;
    const cv = canvas(W, H);
    const ctx = cv.getContext('2d');
    const col = suit === 1 || suit === 2 ? RED : INK;

    // paper
    ctx.fillStyle = '#fbf7ec';
    ctx.fillRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, 'rgba(255,255,255,0.75)');
    g.addColorStop(0.45, 'rgba(255,255,255,0)');
    g.addColorStop(1, 'rgba(120,110,90,0.13)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(60,55,45,0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(8, 8, W - 16, H - 16);

    const label = RANKS[rank] || String(rank);
    ctx.fillStyle = col;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 54px "Cormorant Garamond", Georgia, serif';

    // corner indices
    ctx.fillText(label, 44, 52);
    ctx.save();
    ctx.translate(44, 100);
    suitPath(ctx, suit, 30);
    ctx.restore();
    ctx.save();
    ctx.translate(W - 44, H - 52);
    ctx.rotate(Math.PI);
    ctx.fillText(label, 0, 0);
    ctx.restore();
    ctx.save();
    ctx.translate(W - 44, H - 100);
    ctx.rotate(Math.PI);
    suitPath(ctx, suit, 30);
    ctx.restore();

    if (rank >= 11 && rank <= 13) {
      // court card: engraved frame, monogram, crown
      ctx.strokeStyle = 'rgba(160, 120, 45, 0.85)';
      ctx.lineWidth = 3;
      ctx.strokeRect(104, 74, W - 208, H - 148);
      ctx.strokeStyle = 'rgba(160, 120, 45, 0.4)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(114, 84, W - 228, H - 168);
      ctx.fillStyle = 'rgba(198, 160, 88, 0.1)';
      ctx.fillRect(114, 84, W - 228, H - 168);

      // mirrored garment
      const drawCourt = (flip) => {
        ctx.save();
        ctx.translate(W / 2, H / 2);
        if (flip) ctx.rotate(Math.PI);
        ctx.fillStyle = suit === 1 || suit === 2 ? 'rgba(150, 34, 40, 0.85)' : 'rgba(28, 38, 66, 0.85)';
        ctx.beginPath();
        ctx.moveTo(-88, 18);
        ctx.quadraticCurveTo(-70, -92, 0, -100);
        ctx.quadraticCurveTo(70, -92, 88, 18);
        ctx.quadraticCurveTo(0, 44, -88, 18);
        ctx.fill();
        ctx.strokeStyle = 'rgba(205, 168, 92, 0.9)';
        ctx.lineWidth = 3;
        ctx.stroke();
        // crown
        ctx.fillStyle = 'rgba(214, 176, 92, 0.95)';
        ctx.beginPath();
        ctx.moveTo(-44, -108);
        ctx.lineTo(-44, -146);
        ctx.lineTo(-22, -126);
        ctx.lineTo(0, -156);
        ctx.lineTo(22, -126);
        ctx.lineTo(44, -146);
        ctx.lineTo(44, -108);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(120, 88, 30, 0.9)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        // face
        ctx.fillStyle = '#f0d5b6';
        ctx.beginPath();
        ctx.arc(0, -72, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(90, 60, 30, 0.6)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = col;
        ctx.font = '600 22px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(label, 0, 34);
        ctx.restore();
      };
      drawCourt(false);
      drawCourt(true);
      // centre suit
      ctx.save();
      ctx.translate(W / 2, H / 2);
      suitPath(ctx, suit, 46);
      ctx.restore();
    } else if (rank === 14) {
      ctx.save();
      ctx.translate(W / 2, H / 2);
      suitPath(ctx, suit, 190);
      ctx.restore();
    } else {
      const pips = PIPS[rank] || [];
      for (const [px, py] of pips) {
        const x = 120 + (px / 100) * (W - 240);
        const y = 100 + (py / 100) * (H - 200);
        ctx.save();
        ctx.translate(x, y);
        if (py > 55) ctx.rotate(Math.PI);
        suitPath(ctx, suit, 52);
        ctx.restore();
      }
    }

    // engraved hairlines + paper grain
    ctx.strokeStyle = 'rgba(90, 80, 60, 0.12)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 120; i++) {
      const y = Math.random() * H;
      ctx.beginPath();
      ctx.moveTo(Math.random() * W * 0.6, y);
      ctx.lineTo(Math.random() * W * 0.6 + W * 0.3, y + (Math.random() - 0.5) * 6);
      ctx.stroke();
    }
    grain(ctx, W, H, 6);
    return tex(cv, { aniso: 16 });
  });
}

export function cardBack() {
  return memo('cardback', () => {
    const W = 420, H = 588;
    const cv = canvas(W, H);
    const ctx = cv.getContext('2d');
    const g = ctx.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, H * 0.7);
    g.addColorStop(0, '#8e1f25');
    g.addColorStop(1, '#4d0d12');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(230, 200, 140, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(14, 14, W - 28, H - 28);
    ctx.lineWidth = 1;
    ctx.strokeRect(24, 24, W - 48, H - 48);
    // gold lattice
    ctx.save();
    ctx.beginPath();
    ctx.rect(30, 30, W - 60, H - 60);
    ctx.clip();
    ctx.strokeStyle = 'rgba(226, 197, 138, 0.34)';
    ctx.lineWidth = 2;
    for (let i = -H; i < W + H; i += 34) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + H, H);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(i + H, 0);
      ctx.lineTo(i, H);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(246, 226, 180, 0.5)';
    ctx.lineWidth = 6;
    for (let i = -H; i < W + H; i += 34 * 4) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + H, H);
      ctx.stroke();
    }
    ctx.restore();
    // centre medallion
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.strokeStyle = 'rgba(244, 220, 165, 0.75)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 92, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 78, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(244, 220, 165, 0.9)';
    ctx.font = '600 34px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CR', 0, 2);
    ctx.font = '500 13px "Inter", sans-serif';
    ctx.fillText('MONTE CARLO', 0, 34);
    ctx.restore();
    grain(ctx, W, H, 8);
    return tex(cv, { aniso: 16 });
  });
}

/* ------------------------------------------------------------------ dice */
const DIE_PIPS = {
  1: [[0.5, 0.5]],
  2: [[0.28, 0.28], [0.72, 0.72]],
  3: [[0.26, 0.26], [0.5, 0.5], [0.74, 0.74]],
  4: [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]],
  5: [[0.26, 0.26], [0.74, 0.26], [0.5, 0.5], [0.26, 0.74], [0.74, 0.74]],
  6: [[0.28, 0.24], [0.72, 0.24], [0.28, 0.5], [0.72, 0.5], [0.28, 0.76], [0.72, 0.76]],
};

export function dieFace(n) {
  return memo('die' + n, () => {
    const S = 256;
    const cv = canvas(S, S);
    const ctx = cv.getContext('2d');
    const g = ctx.createRadialGradient(S * 0.35, S * 0.3, 10, S / 2, S / 2, S * 0.8);
    g.addColorStop(0, '#fffdf6');
    g.addColorStop(0.7, '#f0e9d8');
    g.addColorStop(1, '#d8cfba');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
    ctx.strokeStyle = 'rgba(120,105,80,0.35)';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, S - 6, S - 6);
    for (const [px, py] of DIE_PIPS[n]) {
      const x = px * S, y = py * S, r = 21;
      const pg = ctx.createRadialGradient(x - 5, y - 6, 2, x, y, r);
      pg.addColorStop(0, '#2b2b2b');
      pg.addColorStop(1, '#08080a');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y + 2, r - 2, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }
    grain(ctx, S, S, 7);
    return tex(cv, { aniso: 8 });
  });
}

/* -------------------------------------------------------- roulette wheel */
/** Ring texture where u runs once around 37/38 pockets. */
export function numberRing(order, redSet, count = 37) {
  return memo('numring' + order.join(',') + count, () => {
    const W = 2048, H = 200;
    const cv = canvas(W, H);
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#0b0b0c';
    ctx.fillRect(0, 0, W, H);
    const cell = W / count;
    for (let i = 0; i < count; i++) {
      const n = order[i];
      const isRed = redSet.has(n);
      ctx.fillStyle = n === 0 ? '#0d6b3d' : isRed ? '#a81f1a' : '#111114';
      ctx.fillRect(i * cell, 0, cell, H);
      ctx.strokeStyle = 'rgba(0,0,0,0.8)';
      ctx.lineWidth = 3;
      ctx.strokeRect(i * cell, 0, cell, H);
      ctx.save();
      ctx.translate(i * cell + cell / 2, H / 2);
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = '#f6efdc';
      ctx.font = '600 74px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(n), 0, 0);
      ctx.restore();
      // gold separator pin
      ctx.fillStyle = 'rgba(224, 190, 118, 0.8)';
      ctx.fillRect(i * cell, H - 10, 4, 10);
    }
    return tex(cv, { aniso: 16 });
  });
}

/* ------------------------------------------------------------ slot reel */
export function slotStrip(symbols) {
  return memo('slot' + symbols.join(''), () => {
    const S = 512;
    const cv = canvas(S, S);
    const ctx = cv.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, '#fdf7e4');
    g.addColorStop(0.5, '#f6eed6');
    g.addColorStop(1, '#efe3c4');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
    drawSymbol(ctx, symbols[0], S / 2, S / 2, S * 0.62);
    grain(ctx, S, S, 6);
    return tex(cv);
  });
}

export function drawSymbol(ctx, kind, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  const k = size / 100;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  switch (kind) {
    case 'seven': {
      const g = ctx.createLinearGradient(-30 * k, -40 * k, 30 * k, 40 * k);
      g.addColorStop(0, '#ffd76b');
      g.addColorStop(0.5, '#c8311f');
      g.addColorStop(1, '#7c1109');
      ctx.fillStyle = g;
      ctx.font = `700 ${92 * k}px "Cormorant Garamond", Georgia, serif`;
      ctx.strokeStyle = '#5a0d07';
      ctx.lineWidth = 4 * k;
      ctx.fillText('7', 0, 0);
      ctx.strokeText('7', 0, 0);
      break;
    }
    case 'bar': {
      ctx.fillStyle = '#141414';
      ctx.fillRect(-44 * k, -20 * k, 88 * k, 40 * k);
      ctx.strokeStyle = '#e5c67d';
      ctx.lineWidth = 3 * k;
      ctx.strokeRect(-44 * k, -20 * k, 88 * k, 40 * k);
      ctx.fillStyle = '#f2d791';
      ctx.font = `700 ${30 * k}px "Inter", sans-serif`;
      ctx.fillText('BAR', 0, 2 * k);
      break;
    }
    case 'bell': {
      ctx.fillStyle = '#d9a628';
      ctx.beginPath();
      ctx.moveTo(-34 * k, 26 * k);
      ctx.quadraticCurveTo(-30 * k, -34 * k, 0, -38 * k);
      ctx.quadraticCurveTo(30 * k, -34 * k, 34 * k, 26 * k);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#a87a14';
      ctx.fillRect(-38 * k, 26 * k, 76 * k, 9 * k);
      ctx.beginPath();
      ctx.arc(0, 44 * k, 9 * k, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath();
      ctx.ellipse(-14 * k, -14 * k, 7 * k, 15 * k, -0.4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'cherry': {
      ctx.strokeStyle = '#2f6b2a';
      ctx.lineWidth = 5 * k;
      ctx.beginPath();
      ctx.moveTo(-16 * k, 6 * k);
      ctx.quadraticCurveTo(0, -34 * k, 24 * k, -40 * k);
      ctx.stroke();
      for (const [cx, cy, r] of [[-16, 22, 20], [18, 16, 19]]) {
        const g = ctx.createRadialGradient(cx * k - 6 * k, cy * k - 6 * k, 2, cx * k, cy * k, r * k);
        g.addColorStop(0, '#ff6b6b');
        g.addColorStop(1, '#a5121b');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx * k, cy * k, r * k, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'diamond': {
      const g = ctx.createLinearGradient(-30 * k, -40 * k, 30 * k, 40 * k);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.45, '#8fd8ef');
      g.addColorStop(1, '#2b7fbe');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, -46 * k);
      ctx.lineTo(38 * k, 0);
      ctx.lineTo(0, 46 * k);
      ctx.lineTo(-38 * k, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.lineWidth = 2 * k;
      ctx.stroke();
      break;
    }
    case 'crown': {
      ctx.fillStyle = '#e7c264';
      ctx.beginPath();
      ctx.moveTo(-46 * k, 28 * k);
      ctx.lineTo(-46 * k, -22 * k);
      ctx.lineTo(-23 * k, 2 * k);
      ctx.lineTo(0, -34 * k);
      ctx.lineTo(23 * k, 2 * k);
      ctx.lineTo(46 * k, -22 * k);
      ctx.lineTo(46 * k, 28 * k);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#8a6414';
      ctx.lineWidth = 2.5 * k;
      ctx.stroke();
      ctx.fillStyle = '#b3242b';
      ctx.beginPath();
      ctx.arc(0, 12 * k, 6 * k, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'star': {
      ctx.fillStyle = '#f0c95a';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? 20 * k : 46 * k;
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      break;
    }
    default: {
      ctx.fillStyle = '#b3242b';
      ctx.font = `700 ${60 * k}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillText(String(kind), 0, 0);
    }
  }
  ctx.restore();
}

export const SUITS = SUIT_CH;
