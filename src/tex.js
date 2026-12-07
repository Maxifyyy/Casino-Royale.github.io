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
  const out = canvas(w, h);
  const ctx = out.getContext('2d');
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const lum = (x, y) => {
    x = (x + w) % w;
    y = (y + h) % h;
    const i = (y * w + x) * 4;
    return (src[i] * 0.299 + src[i + 1] * 0.587 + src[i + 2] * 0.114) / 255;
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (lum(x + 1, y) - lum(x - 1, y)) * strength;
      const dy = (lum(x, y + 1) - lum(x, y - 1)) * strength;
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

const cache = new Map();
const memo = (key, fn) => {
  if (!cache.has(key)) cache.set(key, fn());
  return cache.get(key);
};

/* ---------------------------------------------------------------- felt */
export function felt(repeat = [4, 4], color = '#0b4433') {
  return memo('felt' + repeat + color, () => {
    const S = 512;
    const cv = canvas(S, S);
    const ctx = cv.getContext('2d');
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, S, S);
    ctx.globalAlpha = 0.16;
    for (let i = 0; i < S; i += 3) {
      ctx.strokeStyle = i % 6 === 0 ? '#0a3325' : '#146b4f';
      ctx.beginPath();
      ctx.moveTo(i + 0.5, 0);
      ctx.lineTo(i + 0.5, S);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i + 0.5);
      ctx.lineTo(S, i + 0.5);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    mottle(ctx, S, S, 26, '#04241b', 0.3, 90);
    mottle(ctx, S, S, 14, '#1d7a58', 0.16, 70);
    grain(ctx, S, S, 26);
    return {
      map: tex(cv, { repeat }),
      normal: tex(normalFrom(cv, 0.9), { repeat, srgb: false }),
      rough: tex(roughFrom(cv, 0.86, 0.98), { repeat, srgb: false }),
    };
  });
}

/** Convert luminance into a roughness map between two values. */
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

/* --------------------------------------------------------------- carpet */
export function carpet(repeat = [7, 7]) {
  return memo('carpet' + repeat, () => {
    const S = 640;
    const cv = canvas(S, S);
    const ctx = cv.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, S, S);
    g.addColorStop(0, '#3a1116');
    g.addColorStop(0.5, '#4a161a');
    g.addColorStop(1, '#2c0c11');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);

    // damask medallions on a diamond lattice
    const step = S / 2;
    ctx.strokeStyle = 'rgba(185, 142, 70, 0.5)';
    ctx.fillStyle = 'rgba(150, 108, 52, 0.22)';
    for (let y = -step; y <= S + step; y += step) {
      for (let x = -step; x <= S + step; x += step) {
        const ox = x + (Math.round(y / step) % 2) * (step / 2);
        ctx.save();
        ctx.translate(ox, y);
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let k = 0; k < 4; k++) {
          const a = (k * Math.PI) / 2;
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(Math.cos(a + 0.5) * 46, Math.sin(a + 0.5) * 46, Math.cos(a) * 62, Math.sin(a) * 62);
          ctx.quadraticCurveTo(Math.cos(a - 0.5) * 46, Math.sin(a - 0.5) * 46, 0, 0);
        }
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(110, 78, 40, 0.65)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, 30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
    // border ribbons
    ctx.strokeStyle = 'rgba(196, 152, 76, 0.28)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(0, (i * S) / 5 + 0.5);
      ctx.lineTo(S, (i * S) / 5 + 0.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo((i * S) / 5 + 0.5, 0);
      ctx.lineTo((i * S) / 5 + 0.5, S);
      ctx.stroke();
    }
    grain(ctx, S, S, 30);
    mottle(ctx, S, S, 24, '#1a0609', 0.35, 120);
    return {
      map: tex(cv, { repeat }),
      normal: tex(normalFrom(cv, 2.4), { repeat, srgb: false }),
      rough: tex(roughFrom(cv, 0.92, 1.0), { repeat, srgb: false }),
    };
  });
}

/* ----------------------------------------------------------------- wood */
export function wood(repeat = [1, 1], dark = false) {
  return memo('wood' + repeat + dark, () => {
    const S = 512;
    const cv = canvas(S, S);
    const ctx = cv.getContext('2d');
    const base = dark ? ['#3a1f0e', '#251207'] : ['#7a4a22', '#4a2a12'];
    const g = ctx.createLinearGradient(0, 0, S, S);
    g.addColorStop(0, base[0]);
    g.addColorStop(0.55, base[1]);
    g.addColorStop(1, base[0]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);

    // grain: wavering longitudinal fibres
    for (let i = 0; i < 340; i++) {
      const x = Math.random() * S;
      const w = 0.6 + Math.random() * 2.6;
      const amp = 2 + Math.random() * 9;
      ctx.strokeStyle = Math.random() > 0.5
        ? `rgba(0,0,0,${0.05 + Math.random() * 0.16})`
        : `rgba(255,210,150,${0.03 + Math.random() * 0.09})`;
      ctx.lineWidth = w;
      ctx.beginPath();
      for (let y = 0; y <= S; y += 16) {
        const px = x + Math.sin((y / S) * Math.PI * 2 + i) * amp;
        if (y === 0) ctx.moveTo(px, y);
        else ctx.lineTo(px, y);
      }
      ctx.stroke();
    }
    // knots
    for (let i = 0; i < 3; i++) {
      const x = Math.random() * S, y = Math.random() * S;
      for (let r = 2; r < 26; r += 3) {
        ctx.strokeStyle = `rgba(0,0,0,${0.11 - r * 0.002})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(x, y, r, r * 0.55, 0.6, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    grain(ctx, S, S, 14);
    return {
      map: tex(cv, { repeat }),
      normal: tex(normalFrom(cv, 1.5), { repeat, srgb: false }),
      rough: tex(roughFrom(cv, 0.24, 0.52), { repeat, srgb: false }),
    };
  });
}

/* --------------------------------------------------------------- marble */
export function marble(repeat = [1, 1]) {
  return memo('marble' + repeat, () => {
    const S = 512;
    const cv = canvas(S, S);
    const ctx = cv.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, S, S);
    g.addColorStop(0, '#efe9dc');
    g.addColorStop(0.5, '#d9d2c2');
    g.addColorStop(1, '#f2ecdf');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);

    ctx.lineCap = 'round';
    for (let i = 0; i < 44; i++) {
      ctx.strokeStyle = `rgba(${40 + Math.random() * 50},${38 + Math.random() * 40},${34 + Math.random() * 40},${0.1 + Math.random() * 0.3})`;
      ctx.lineWidth = 0.5 + Math.random() * 3.4;
      ctx.beginPath();
      let x = Math.random() * S, y = -20;
      ctx.moveTo(x, y);
      while (y < S + 20) {
        x += (Math.random() - 0.5) * 50;
        y += 14 + Math.random() * 26;
        ctx.quadraticCurveTo(x + (Math.random() - 0.5) * 40, y - 12, x, y);
      }
      ctx.stroke();
    }
    mottle(ctx, S, S, 18, '#b9b0a1', 0.14, 120);
    grain(ctx, S, S, 8);
    return {
      map: tex(cv, { repeat }),
      normal: tex(normalFrom(cv, 0.6), { repeat, srgb: false }),
      rough: tex(roughFrom(cv, 0.06, 0.24), { repeat, srgb: false }),
    };
  });
}

/* ------------------------------------------------------- brass & gold */
export function brass(repeat = [1, 1]) {
  return memo('brass' + repeat, () => {
    const S = 256;
    const cv = canvas(S, S);
    const ctx = cv.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, S, 0);
    g.addColorStop(0, '#8b6a2b');
    g.addColorStop(0.25, '#e6c883');
    g.addColorStop(0.5, '#c9a555');
    g.addColorStop(0.75, '#f3dda3');
    g.addColorStop(1, '#8b6a2b');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
    // fine brushing
    for (let i = 0; i < 260; i++) {
      const y = Math.random() * S;
      ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.08)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(S, y + (Math.random() - 0.5) * 2);
      ctx.stroke();
    }
    grain(ctx, S, S, 10);
    return {
      map: tex(cv, { repeat }),
      normal: tex(normalFrom(cv, 0.8), { repeat, srgb: false }),
      rough: tex(roughFrom(cv, 0.12, 0.34), { repeat, srgb: false }),
    };
  });
}

/* ------------------------------------------------------------ wallpaper */
export function wallpaper(repeat = [4, 2]) {
  return memo('wallpaper' + repeat, () => {
    const S = 512;
    const cv = canvas(S, S);
    const ctx = cv.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, '#10382d');
    g.addColorStop(0.5, '#0a2a21');
    g.addColorStop(1, '#123c30');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);

    ctx.strokeStyle = 'rgba(198, 160, 88, 0.17)';
    ctx.lineWidth = 1.3;
    const step = S / 4;
    for (let y = 0; y <= S; y += step) {
      for (let x = 0; x <= S; x += step) {
        const ox = x + ((y / step) % 2 ? step / 2 : 0);
        ctx.save();
        ctx.translate(ox, y);
        ctx.rotate(Math.PI / 4);
        // damask leaf
        ctx.beginPath();
        ctx.moveTo(0, -22);
        ctx.bezierCurveTo(18, -12, 18, 12, 0, 24);
        ctx.bezierCurveTo(-18, 12, -18, -12, 0, -22);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -22);
        ctx.lineTo(0, 24);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 33, 0, Math.PI * 2);
        ctx.globalAlpha = 0.4;
        ctx.stroke();
        ctx.restore();
      }
    }
    grain(ctx, S, S, 16);
    return {
      map: tex(cv, { repeat }),
      normal: tex(normalFrom(cv, 1.1), { repeat, srgb: false }),
      rough: tex(roughFrom(cv, 0.82, 0.96), { repeat, srgb: false }),
    };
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
