// WordForge v2.0 audio: wooden click, press stamp, combo chime, fever fanfare, buzzer + auto English TTS.
(() => {
  let ctx = null;
  let contactBuf = null;
  const A = { muted: false, voiceOn: true };

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    fetch('assets/style-paper-cut-theatre/contact.ogg')
      .then((r) => r.arrayBuffer())
      .then((ab) => ctx.decodeAudioData(ab))
      .then((buf) => { contactBuf = buf; })
      .catch(() => {});
    return ctx;
  }

  A.unlock = () => {
    const c = ensure();
    if (c && c.state === 'suspended') c.resume().catch(() => {});
  };

  function tone(freq, dur, type = 'triangle', gain = 0.13, delay = 0) {
    if (A.muted) return;
    const c = ensure();
    if (!c) return;
    const t0 = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(g).connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function playSample(rate = 1, gainVal = 0.45) {
    if (A.muted || !contactBuf || !ctx) return false;
    const src = ctx.createBufferSource();
    const g = ctx.createGain();
    src.buffer = contactBuf;
    src.playbackRate.value = rate;
    g.gain.value = gainVal;
    src.connect(g).connect(ctx.destination);
    src.start();
    return true;
  }

  A.play = (kind, combo = 1) => {
    if (A.muted) return;
    ensure();
    if (kind === 'pick') {
      if (!playSample(1.12, 0.42)) tone(440, 0.06, 'triangle', 0.11);
    } else if (kind === 'stamp') {
      playSample(0.78, 0.55);
      const lift = Math.min(6, Math.max(0, combo - 1)) * 35;
      tone(523.25 + lift, 0.12, 'triangle', 0.13, 0.01);
      tone(659.25 + lift, 0.16, 'triangle', 0.13, 0.07);
      tone(783.99 + lift, 0.22, 'sine', 0.12, 0.13);
    } else if (kind === 'fever') {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
        tone(f, 0.24, 'triangle', 0.14, i * 0.065)
      );
    } else if (kind === 'hint') {
      tone(660, 0.12, 'sine', 0.11, 0);
      tone(880, 0.18, 'sine', 0.11, 0.08);
    } else if (kind === 'wrong') {
      tone(290, 0.13, 'sawtooth', 0.07, 0);
      tone(220, 0.2, 'sawtooth', 0.07, 0.1);
    } else if (kind === 'fake') {
      tone(165, 0.11, 'square', 0.06, 0);
      tone(125, 0.18, 'square', 0.06, 0.08);
    } else if (kind === 'clear') {
      tone(340, 0.07, 'sine', 0.08, 0);
      tone(250, 0.07, 'sine', 0.06, 0.04);
    } else if (kind === 'timeout') {
      tone(260, 0.16, 'triangle', 0.1, 0);
      tone(190, 0.25, 'triangle', 0.1, 0.13);
    } else if (kind === 'stageClear') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        tone(f, 0.26, 'triangle', 0.14, i * 0.09)
      );
    } else if (kind === 'gameOver') {
      [392, 349.23, 311.13, 261.63].forEach((f, i) =>
        tone(f, 0.26, 'triangle', 0.11, i * 0.12)
      );
    }
  };

  A.speak = (word) => {
    if (A.muted || !A.voiceOn || !word || typeof window.speechSynthesis === 'undefined') return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(word);
      u.lang = 'en-US';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch {}
  };

  window.GAAudio = A;
})();
