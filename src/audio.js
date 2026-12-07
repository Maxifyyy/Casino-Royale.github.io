/* ------------------------------------------------------------------
   Prozeduraler Klang: keine Samples, alles synthetisch.
   Busse (master/music/sfx/ambience/voice), ein einfacher Raumhall über
   einen erzeugten Impuls, Ambiente (Raumton, Jazz-Bett, Brunnen,
   Gesprächsmurmeln) und räumliche Effekte über Distanz und Panorama.
   Alles baut sich erst nach unlock() auf – vorher bleibt es still.
------------------------------------------------------------------- */

const STORE_KEY = 'casino-royale-audio-v1';
const BUS_NAMES = ['master', 'music', 'sfx', 'ambience', 'voice'];
const DEFAULT_BUS = { master: 0.8, music: 0.34, sfx: 0.85, ambience: 0.6, voice: 0.9 };

export function createAudio() {
  let ctx = null;
  let unlocked = false;
  let muted = false;
  let buses = { ...DEFAULT_BUS };
  let nodes = null;
  let room = null; // Raumton
  let music = null; // Jazz-Bett
  let fountain = null; // Brunnen
  let murmurTimer = 0;
  const listener = { x: 0, z: 0, yaw: 0 };

  /* ------------------------------------------------------- Persistenz */
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    if (raw && typeof raw === 'object') {
      for (const k of BUS_NAMES) {
        if (typeof raw[k] === 'number' && isFinite(raw[k])) buses[k] = Math.min(1, Math.max(0, raw[k]));
      }
      if (typeof raw.muted === 'boolean') muted = raw.muted;
    }
  } catch {
    /* erster Start oder privater Modus */
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ ...buses, muted }));
    } catch {
      /* ignorieren */
    }
  }

  /* ------------------------------------------------------- Grundgerüst */
  function ensure() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      build();
    } catch {
      ctx = null;
    }
    return ctx;
  }

  /** Impulsantwort für den Raumhall: abklingendes Rauschen mit Tiefenverlauf. */
  function impulse(seconds = 1.9) {
    const len = Math.max(1, Math.floor(ctx.sampleRate * seconds));
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const decay = Math.pow(1 - t, 2.6);
        // tiefere Frequenzen klingen länger: grobes Tiefpass über Mittelwertbildung
        d[i] = (Math.random() * 2 - 1) * decay * (0.55 + 0.45 * (1 - t));
      }
    }
    return buf;
  }

  function build() {
    if (!ctx || nodes) return;
    const master = ctx.createGain();
    master.gain.value = muted ? 0 : buses.master;
    master.connect(ctx.destination);

    const bus = {};
    for (const name of BUS_NAMES) {
      if (name === 'master') continue;
      const g = ctx.createGain();
      g.gain.value = buses[name];
      g.connect(master);
      bus[name] = g;
    }

    // Raumhall: Convolver, gespeist aus kleinen Sends je Bus
    const conv = ctx.createConvolver();
    conv.buffer = impulse(2.1);
    const wet = ctx.createGain();
    wet.gain.value = 0.5;
    conv.connect(wet);
    wet.connect(master);
    const sends = {};
    for (const name of ['music', 'sfx', 'ambience', 'voice']) {
      const s = ctx.createGain();
      s.gain.value = name === 'sfx' ? 0.16 : name === 'ambience' ? 0.22 : 0.08;
      bus[name].connect(s);
      s.connect(conv);
      sends[name] = s;
    }

    nodes = { master, bus, conv, wet, sends };
  }

  const out = (name = 'sfx') => (nodes ? nodes.bus[name] || nodes.bus.sfx : null);

  function noiseBuffer(seconds = 1) {
    const b = ctx.createBuffer(1, Math.max(1, Math.floor(ctx.sampleRate * seconds)), ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }

  function env(gain, attack, decay, peak, dest, when = 0) {
    const t = ctx.currentTime + when;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    if (dest) gain.connect(dest);
  }

  /* ------------------------------------------------------------ Klänge */
  function tone(freq, dur = 0.12, type = 'sine', peak = 0.14, dest = null, when = 0, detune = 0) {
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    o.detune.value = detune;
    o.connect(g);
    env(g, 0.006, dur, peak, dest || out('sfx'), when);
    const t = ctx.currentTime + when;
    o.start(t);
    o.stop(t + dur + 0.08);
  }

  function noiseHit(freq, q, dur, peak, type = 'bandpass', dest = null, when = 0) {
    if (!ctx) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(Math.max(0.1, dur + 0.05));
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    src.connect(f);
    f.connect(g);
    env(g, 0.002, dur, peak, dest || out('sfx'), when);
    const t = ctx.currentTime + when;
    src.start(t);
    src.stop(t + dur + 0.06);
  }

  function sClick(dest, freq = 1500) {
    noiseHit(freq, 3.4, 0.05, 0.1, 'bandpass', dest);
  }
  function sChip(dest) {
    noiseHit(2400, 3.2, 0.045, 0.12, 'bandpass', dest);
    if (ctx) noiseHit(3100, 3.6, 0.03, 0.06, 'bandpass', dest, 0.022);
  }
  function sCard(dest, when = 0) {
    noiseHit(1700, 1.1, 0.12, 0.09, 'highpass', dest, when);
  }

  /* --------------------------------------------------------- Ambiente */
  function startRoomTone() {
    if (!ctx || room || !nodes) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(4);
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 340;
    const g = ctx.createGain();
    g.gain.value = 0.0001;
    src.connect(lp);
    lp.connect(g);
    g.connect(out('ambience'));
    g.gain.setTargetAtTime(0.045, ctx.currentTime, 2.2);
    src.start();
    room = { src, g };
  }

  function stopRoomTone() {
    if (!room) return;
    try {
      room.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.5);
      room.src.stop(ctx.currentTime + 2);
    } catch {
      /* schon beendet */
    }
    room = null;
  }

  /* Jazz-Bett: ii–V–I in C, langsam, sehr leise, ohne Samples. */
  const CHORDS = [
    { bass: 73.42, notes: [146.83, 174.61, 220.0, 261.63] }, // Dm7
    { bass: 98.0, notes: [196.0, 246.94, 293.66, 349.23] }, // G7
    { bass: 65.41, notes: [130.81, 164.81, 196.0, 246.94] }, // Cmaj7
    { bass: 55.0, notes: [110.0, 130.81, 164.81, 196.0] }, // Am7
  ];

  function startMusic() {
    if (!ctx || music || !nodes) return;
    const beat = 60 / 76; // ruhiger Lounge-Puls
    let step = 0;
    let nextTime = ctx.currentTime + 0.15;
    const dest = out('music');

    const schedule = () => {
      if (!ctx || !music) return;
      while (nextTime < ctx.currentTime + 0.9) {
        const bar = Math.floor(step / 4) % CHORDS.length;
        const beatInBar = step % 4;
        const chord = CHORDS[bar];
        const when = Math.max(0, nextTime - ctx.currentTime);
        if (beatInBar === 0 || beatInBar === 2) {
          // Bass
          tone(chord.bass / 2, 0.9, 'sine', 0.05, dest, when);
        }
        if (beatInBar === 0) {
          // Akkord angeschlagen
          chord.notes.forEach((f, i) => tone(f, 1.1, 'triangle', 0.018, dest, when + i * 0.012));
        }
        if (beatInBar === 2) {
          // kleine Melodie-Antwort
          const pick = chord.notes[(step / 2) % chord.notes.length | 0] * 2;
          tone(pick, 0.6, 'sine', 0.012, dest, when + beat * 0.5);
        }
        nextTime += beat;
        step++;
      }
    };

    music = { timer: setInterval(schedule, 240) };
    schedule();
  }

  function stopMusic() {
    if (!music) return;
    clearInterval(music.timer);
    music = null;
  }

  function startMurmurs() {
    if (murmurTimer || !ctx) return;
    const loop = () => {
      if (!unlocked || muted) {
        murmurTimer = setTimeout(loop, 4000);
        return;
      }
      try {
        const dest = out('ambience');
        if (dest) {
          const pan = ctx.createStereoPanner();
          pan.pan.value = Math.random() * 1.4 - 0.7;
          pan.connect(dest);
          const n = 2 + Math.floor(Math.random() * 3);
          for (let i = 0; i < n; i++) {
            noiseHit(500 + Math.random() * 500, 2.2, 0.16 + Math.random() * 0.2, 0.012, 'bandpass', pan, i * 0.11);
          }
        }
      } catch {
        /* still bleiben */
      }
      murmurTimer = setTimeout(loop, 7000 + Math.random() * 9000);
    };
    murmurTimer = setTimeout(loop, 5000);
  }

  function stopMurmurs() {
    clearTimeout(murmurTimer);
    murmurTimer = 0;
  }

  function startAmbience() {
    if (!ctx) return;
    startRoomTone();
    startMusic();
    startMurmurs();
  }

  function stopAmbience() {
    stopRoomTone();
    stopMusic();
    stopMurmurs();
  }

  /* --------------------------------------------------------- Räumlich */
  function spatial(pos) {
    if (!ctx || !nodes || !pos) return null;
    const px = pos.x ?? pos[0] ?? 0;
    const pz = pos.z ?? pos[2] ?? 0;
    const dx = px - listener.x;
    const dz = pz - listener.z;
    const dist = Math.hypot(dx, dz);
    // Blickrichtung: yaw 0 zeigt nach +z
    const fx = Math.sin(listener.yaw);
    const fz = Math.cos(listener.yaw);
    const rx = Math.cos(listener.yaw);
    const rz = -Math.sin(listener.yaw);
    const dot = dist > 0.001 ? (dx * rx + dz * rz) / dist : 0;
    const pan = Math.max(-1, Math.min(1, dot));
    const gain = 1 / (1 + dist * 0.55);

    const g = ctx.createGain();
    g.gain.value = gain;
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (p) {
      p.pan.value = pan;
      g.connect(p);
      p.connect(out('sfx'));
    } else {
      g.connect(out('sfx'));
    }
    return g;
  }

  /* ------------------------------------------------------------- API */
  const FOOT = {
    carpet: (dest) => noiseHit(620, 0.9, 0.09, 0.05, 'lowpass', dest),
    marble: (dest) => {
      noiseHit(2600, 2.4, 0.045, 0.07, 'bandpass', dest);
      noiseHit(1200, 1.2, 0.06, 0.05, 'lowpass', dest);
    },
    wood: (dest) => noiseHit(1400, 1.6, 0.06, 0.06, 'bandpass', dest),
    stone: (dest) => noiseHit(2100, 2.0, 0.05, 0.065, 'bandpass', dest),
  };

  const api = {
    unlock() {
      unlocked = true;
      if (!ensure() || !nodes) return;
      if (!muted) startAmbience();
    },
    get ready() {
      return !!ctx && !!nodes && unlocked;
    },
    get muted() {
      return muted;
    },
    setMuted(v) {
      muted = !!v;
      if (nodes && ctx) nodes.master.gain.setTargetAtTime(muted ? 0 : buses.master, ctx.currentTime, 0.12);
      save();
    },
    setBus(name, value) {
      if (!BUS_NAMES.includes(name)) return;
      const v = Math.min(1, Math.max(0, Number(value) || 0));
      buses[name] = v;
      if (nodes && ctx) {
        if (name === 'master') nodes.master.gain.setTargetAtTime(muted ? 0 : v, ctx.currentTime, 0.1);
        else if (nodes.bus[name]) nodes.bus[name].gain.setTargetAtTime(v, ctx.currentTime, 0.1);
      }
      save();
    },
    getBus(name) {
      return buses[name] ?? 0;
    },
    getBuses() {
      return { ...buses, muted };
    },

    /* Hörer für räumliche Effekte */
    setListener(pos, yaw = 0) {
      if (!pos) return;
      listener.x = pos.x ?? pos[0] ?? listener.x;
      listener.z = pos.z ?? pos[2] ?? listener.z;
      listener.yaw = yaw;
    },

    /* Räumlich abspielen: Effektname + Weltposition */
    play3D(name, pos) {
      if (!unlocked || !ctx) return;
      const dest = spatial(pos);
      if (!dest) return;
      switch (name) {
        case 'chip':
        case 'chipStack':
          sChip(dest);
          break;
        case 'card':
        case 'cardFlip':
          sCard(dest);
          break;
        case 'click':
          sClick(dest);
          break;
        case 'footstep':
          FOOT.marble(dest);
          break;
        case 'win':
          tone(523.25, 0.3, 'triangle', 0.1, dest);
          break;
        default:
          sClick(dest);
      }
    },

    /* ------------------------------------------------------ Effekte */
    click() {
      if (!unlocked || !ctx) return;
      sClick(out('sfx'), 1500);
    },
    chip() {
      if (!unlocked || !ctx) return;
      sChip(out('sfx'));
    },
    chipStack() {
      if (!unlocked || !ctx) return;
      for (let i = 0; i < 4; i++) {
        setTimeout(() => unlocked && ctx && sChip(out('sfx')), i * 34 + Math.random() * 20);
      }
    },
    card() {
      if (!unlocked || !ctx) return;
      sCard(out('sfx'));
    },
    cardFlip() {
      if (!unlocked || !ctx) return;
      sCard(out('sfx'));
      setTimeout(() => unlocked && ctx && sCard(out('sfx')), 70);
    },
    dice() {
      if (!unlocked || !ctx) return;
      for (let i = 0; i < 5; i++) {
        setTimeout(() => unlocked && ctx && noiseHit(700 + Math.random() * 900, 2.4, 0.05, 0.09), i * 70 + Math.random() * 40);
      }
    },
    spin(seconds = 6) {
      if (!unlocked || !ctx) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer(seconds + 0.4);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 420;
      bp.Q.value = 1.2;
      const g = ctx.createGain();
      src.connect(bp);
      bp.connect(g);
      g.connect(out('sfx'));
      const t = ctx.currentTime;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.25);
      g.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
      bp.frequency.setValueAtTime(680, t);
      bp.frequency.exponentialRampToValueAtTime(240, t + seconds);
      src.start();
      src.stop(t + seconds + 0.2);
    },
    /** Kugel im Kessel: viele kleine Klicks, die langsamer werden. */
    rouletteBall(seconds = 5) {
      if (!unlocked || !ctx) return;
      const dest = out('sfx');
      let t = 0;
      let gap = 0.07;
      while (t < seconds) {
        const at = t;
        setTimeout(() => {
          if (!unlocked || !ctx) return;
          noiseHit(1800 + Math.random() * 900, 4.2, 0.022, 0.05 - Math.min(0.03, at * 0.004), 'bandpass', dest);
        }, at * 1000);
        t += gap;
        gap = Math.min(0.42, gap * 1.055);
      }
    },
    footstep(surface = 'carpet') {
      if (!unlocked || !ctx) return;
      const fn = FOOT[surface] || FOOT.carpet;
      fn(out('sfx'));
    },
    win(big = false) {
      if (!unlocked || !ctx) return;
      const dest = out('sfx');
      const notes = big ? [523.25, 659.25, 783.99, 1046.5] : [523.25, 783.99];
      notes.forEach((f, i) => tone(f, 0.35, 'triangle', big ? 0.16 : 0.1, dest, i * 0.09));
      if (big) tone(1567.98, 0.6, 'sine', 0.07, dest, 0.42);
    },
    lose() {
      if (!unlocked || !ctx) return;
      const dest = out('sfx');
      tone(196, 0.42, 'sine', 0.1, dest);
      tone(146.8, 0.5, 'sine', 0.09, dest, 0.12);
    },
    push() {
      if (!unlocked || !ctx) return;
      tone(392, 0.2, 'sine', 0.07, out('sfx'));
    },
    tick() {
      if (!unlocked || !ctx) return;
      noiseHit(1200, 3, 0.02, 0.045, 'bandpass', out('sfx'));
    },

    /* ----------------------------------------------------- Ambiente */
    fountain(on = true) {
      if (!unlocked || !ctx) return;
      if (on && !fountain) {
        const src = ctx.createBufferSource();
        src.buffer = noiseBuffer(3);
        src.loop = true;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1500;
        bp.Q.value = 0.7;
        const g = ctx.createGain();
        g.gain.value = 0.0001;
        src.connect(bp);
        bp.connect(g);
        g.connect(out('ambience'));
        g.gain.setTargetAtTime(0.03, ctx.currentTime, 1.4);
        src.start();
        fountain = { src, g };
      } else if (!on && fountain) {
        try {
          fountain.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.6);
          fountain.src.stop(ctx.currentTime + 2);
        } catch {
          /* egal */
        }
        fountain = null;
      }
    },
    elevator() {
      if (!unlocked || !ctx) return;
      const dest = out('sfx');
      tone(880, 0.18, 'sine', 0.07, dest);
      tone(659.25, 0.3, 'sine', 0.06, dest, 0.2);
    },
    door() {
      if (!unlocked || !ctx) return;
      const dest = out('sfx');
      noiseHit(320, 1.2, 0.18, 0.09, 'lowpass', dest);
      tone(120, 0.12, 'sine', 0.05, dest, 0.09);
    },
    startRoom() {
      if (!unlocked) return;
      startRoomTone();
    },
    stopRoom() {
      stopRoomTone();
    },
    startAmbience,
    stopAmbience,
    startMusic,
    stopMusic,
  };

  return api;
}
