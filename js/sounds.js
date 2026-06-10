/* === SOUNDS ===
 * Procedural via Web Audio API. No external files.
 * Toggle: muteSounds en localStorage. */

const SoundEngine = (() => {
  let ctx = null;
  let muted = false;

  function init() {
    if (ctx) return;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.warn('Web Audio API unavailable');
    }
    muted = localStorage.getItem('death_spiral_muted') === '1';
  }

  function setMuted(m) {
    muted = m;
    localStorage.setItem('death_spiral_muted', m ? '1' : '0');
  }

  function isMuted() { return muted; }

  function tone(freq, dur, type = 'sine', vol = 0.2, attack = 0.01, release = 0.05) {
    if (!ctx || muted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.connect(gain);
    gain.connect(ctx.destination);
    const t = ctx.currentTime;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.start(t);
    osc.stop(t + dur + release);
  }

  function noise(dur, vol = 0.15, filterFreq = 1000) {
    if (!ctx || muted) return;
    const bufferSize = ctx.sampleRate * dur;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = filterFreq;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
    src.stop(ctx.currentTime + dur);
  }

  /* === PRESET SOUNDS === */

  function click() {
    tone(800, 0.04, 'square', 0.08);
  }

  function hover() {
    tone(1200, 0.02, 'sine', 0.04);
  }

  function choose() {
    tone(220, 0.08, 'sawtooth', 0.12);
    setTimeout(() => tone(180, 0.1, 'sawtooth', 0.1), 40);
  }

  function hit() {
    noise(0.15, 0.25, 600);
    tone(80, 0.12, 'square', 0.18);
  }

  function trauma() {
    noise(0.25, 0.3, 400);
    tone(50, 0.3, 'sawtooth', 0.2);
    setTimeout(() => tone(120, 0.15, 'sawtooth', 0.15), 80);
  }

  function moneyUp() {
    tone(880, 0.06, 'square', 0.08);
    setTimeout(() => tone(1320, 0.08, 'square', 0.1), 50);
  }

  function moneyDown() {
    tone(440, 0.08, 'sawtooth', 0.1);
    setTimeout(() => tone(220, 0.12, 'sawtooth', 0.1), 60);
  }

  function newCharacter() {
    tone(440, 0.08, 'triangle', 0.1);
    setTimeout(() => tone(550, 0.08, 'triangle', 0.1), 70);
    setTimeout(() => tone(660, 0.12, 'triangle', 0.12), 140);
  }

  function death() {
    // Gong oscuro
    tone(60, 1.2, 'sawtooth', 0.3);
    tone(45, 1.5, 'sawtooth', 0.25);
    setTimeout(() => tone(80, 0.8, 'square', 0.15), 200);
    setTimeout(() => noise(0.6, 0.15, 300), 100);
    // Tono final fúnebre
    setTimeout(() => tone(110, 0.6, 'sine', 0.12), 700);
    setTimeout(() => tone(82, 1.0, 'sine', 0.15), 900);
  }

  function suicide() {
    tone(40, 2.0, 'sine', 0.3);
    setTimeout(() => noise(0.3, 0.2, 200), 300);
  }

  function nextScene() {
    tone(330, 0.06, 'triangle', 0.08);
    setTimeout(() => tone(440, 0.08, 'triangle', 0.08), 50);
  }

  // Ambient background drone (super low, ominous)
  let droneNodes = null;
  function startDrone() {
    if (!ctx || muted || droneNodes) return;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc1.frequency.value = 55;
    osc2.frequency.value = 55.7;
    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    gain.gain.value = 0.025;
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    osc1.start();
    osc2.start();
    droneNodes = { osc1, osc2, gain };
  }
  function stopDrone() {
    if (!droneNodes) return;
    droneNodes.gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    setTimeout(() => {
      try { droneNodes.osc1.stop(); droneNodes.osc2.stop(); } catch (e) {}
      droneNodes = null;
    }, 600);
  }

  return {
    init, setMuted, isMuted,
    click, hover, choose, hit, trauma,
    moneyUp, moneyDown, newCharacter,
    death, suicide, nextScene,
    startDrone, stopDrone
  };
})();
