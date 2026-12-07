/* Small procedural audio layer: no samples, everything synthesised.
   A quiet room tone, chip clicks, card flicks, wheel rumble and win chimes. */

export function createAudio() {
  let ctx = null;
  let master = null;
  let muted = false;
  let room = null;

  function ensure() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.5;
      master.connect(ctx.destination);
    } catch {
      ctx = null;
    }
    return ctx;
  }

  function noiseBuffer(seconds = 1) {
    const b = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }

  function env(gain, attack, decay, peak) {
    const t = ctx.currentTime;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  }

  function tone(freq, dur = 0.12, type = 'sine', peak = 0.14, detune = 0) {
    if (!ensure()) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    o.detune.value = detune;
    o.connect(g);
    g.connect(master);
    env(g, 0.005, dur, peak);
    o.start();
    o.stop(ctx.currentTime + dur + 0.06);
  }

  function click(freq = 1800, dur = 0.05, peak = 0.16) {
    if (!ensure()) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(0.08);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = freq;
    bp.Q.value = 3.4;
    const g = ctx.createGain();
    src.connect(bp);
    bp.connect(g);
    g.connect(master);
    env(g, 0.002, dur, peak);
    src.start();
    src.stop(ctx.currentTime + dur + 0.05);
  }

  const api = {
    unlock() {
      ensure();
      if (ctx && !room && !muted) api.startRoom();
    },
    setMuted(v) {
      muted = v;
      if (master && ctx) master.gain.setTargetAtTime(v ? 0 : 0.5, ctx.currentTime, 0.1);
      if (v) api.stopRoom();
      else if (ctx) api.startRoom();
    },
    get muted() {
      return muted;
    },
    click() {
      click(1500, 0.05, 0.1);
    },
    chip() {
      click(2400, 0.045, 0.13);
      setTimeout(() => click(3100, 0.03, 0.07), 22);
    },
    card() {
      if (!ensure()) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer(0.2);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1400;
      const g = ctx.createGain();
      src.connect(hp);
      hp.connect(g);
      g.connect(master);
      env(g, 0.01, 0.13, 0.1);
      src.start();
      src.stop(ctx.currentTime + 0.2);
    },
    dice() {
      for (let i = 0; i < 5; i++) setTimeout(() => click(700 + Math.random() * 900, 0.05, 0.1), i * 70 + Math.random() * 40);
    },
    spin(seconds = 6) {
      if (!ensure()) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer(seconds + 0.4);
      src.loop = false;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 420;
      bp.Q.value = 1.2;
      const g = ctx.createGain();
      src.connect(bp);
      bp.connect(g);
      g.connect(master);
      const t = ctx.currentTime;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.25);
      g.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
      bp.frequency.setValueAtTime(680, t);
      bp.frequency.exponentialRampToValueAtTime(240, t + seconds);
      src.start();
      src.stop(t + seconds + 0.2);
    },
    win(big = false) {
      const notes = big ? [523.25, 659.25, 783.99, 1046.5] : [523.25, 783.99];
      notes.forEach((f, i) => setTimeout(() => tone(f, 0.35, 'triangle', big ? 0.16 : 0.1), i * 90));
      if (big) setTimeout(() => tone(1567.98, 0.6, 'sine', 0.07), 420);
    },
    lose() {
      tone(196, 0.42, 'sine', 0.1);
      setTimeout(() => tone(146.8, 0.5, 'sine', 0.09), 120);
    },
    push() {
      tone(392, 0.2, 'sine', 0.07);
    },
    tick() {
      click(1200, 0.02, 0.05);
    },
    startRoom() {
      if (!ensure() || room) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer(2);
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 320;
      const g = ctx.createGain();
      g.gain.value = 0.0001;
      src.connect(lp);
      lp.connect(g);
      g.connect(master);
      g.gain.setTargetAtTime(0.022, ctx.currentTime, 2.5);
      src.start();
      room = { src, g };
    },
    stopRoom() {
      if (!room) return;
      try {
        room.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4);
        room.src.stop(ctx.currentTime + 1.5);
      } catch {
        /* already stopped */
      }
      room = null;
    },
  };
  return api;
}
