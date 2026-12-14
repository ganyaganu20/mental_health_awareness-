/**
 * ELEVATE Web Audio & Speech Engine
 * Synthesizes relaxing soundscapes, completion bells, and optional spoken guidance
 * without autoplaying audio or relying on external audio files.
 */
const ElevateAudio = (() => {
  let ctx = null;
  let activeNodes = [];
  let masterGain = null;
  let activeSoundType = null;
  let birdsTimer = null;
  let chimeTimer = null;
  let volume = 0.45;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function stopAmbient() {
    if (birdsTimer) {
      clearInterval(birdsTimer);
      birdsTimer = null;
    }
    if (chimeTimer) {
      clearInterval(chimeTimer);
      chimeTimer = null;
    }
    activeNodes.forEach((node) => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch {}
    });
    activeNodes = [];
    if (masterGain) {
      try {
        masterGain.disconnect();
      } catch {}
      masterGain = null;
    }
    activeSoundType = null;
  }

  function createNoiseBuffer(audioCtx, pink = false) {
    const bufferSize = audioCtx.sampleRate * 3;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (pink) {
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.07;
        b6 = white * 0.115926;
      } else {
        data[i] = white * 0.25;
      }
    }
    return buffer;
  }

  function startAmbient(type) {
    stopAmbient();
    const audioCtx = ensureContext();
    if (!audioCtx) return false;

    masterGain = audioCtx.createGain();
    masterGain.gain.value = volume;
    masterGain.connect(audioCtx.destination);
    activeSoundType = type;

    if (type === 'rain' || type === 'forest') {
      const src = audioCtx.createBufferSource();
      src.buffer = createNoiseBuffer(audioCtx, true);
      src.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = type === 'rain' ? 'bandpass' : 'lowpass';
      filter.frequency.value = type === 'rain' ? 1100 : 650;
      filter.Q.value = type === 'rain' ? 0.5 : 0.8;

      src.connect(filter);
      filter.connect(masterGain);
      src.start();
      activeNodes.push(src, filter);
    }

    if (type === 'ocean') {
      const src = audioCtx.createBufferSource();
      src.buffer = createNoiseBuffer(audioCtx, true);
      src.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 480;

      const waveGain = audioCtx.createGain();
      waveGain.gain.value = 0.55;

      const lfo = audioCtx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.11;
      const lfoGain = audioCtx.createGain();
      lfoGain.gain.value = 0.38;

      lfo.connect(lfoGain);
      lfoGain.connect(waveGain.gain);
      src.connect(filter);
      filter.connect(waveGain);
      waveGain.connect(masterGain);

      src.start();
      lfo.start();
      activeNodes.push(src, filter, waveGain, lfo, lfoGain);
    }

    if (type === 'birds' || type === 'forest') {
      const triggerChirp = () => {
        if (!ctx || !masterGain) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const baseFreq = 1900 + Math.random() * 1400;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.35, now + 0.08);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.9, now + 0.18);

        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.14, now + 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

        osc.connect(g);
        g.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.24);
      };
      triggerChirp();
      birdsTimer = setInterval(triggerChirp, type === 'birds' ? 1400 : 2600);
    }

    if (type === 'instrumental') {
      const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
      let idx = 0;
      const playNote = () => {
        if (!ctx || !masterGain) return;
        const now = ctx.currentTime;
        const freq = notes[idx % notes.length];
        idx = (idx + 2) % notes.length;

        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.22, now + 0.35);
        g.gain.exponentialRampToValueAtTime(0.001, now + 3.2);

        osc.connect(g);
        g.connect(masterGain);
        osc.start(now);
        osc.stop(now + 3.3);
      };
      playNote();
      chimeTimer = setInterval(playNote, 2400);
    }

    return true;
  }

  function setVolume(val) {
    volume = Math.min(1, Math.max(0, Number(val)));
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.05);
    }
  }

  function playCompletionBell() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const freqs = [528, 792, 1056];
    freqs.forEach((f, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18 / (idx + 1), now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 2.5);
    });
  }

  function speak(text, force = false) {
    if (!('speechSynthesis' in window)) return;
    if (!force && window.ElevateA11y && !window.ElevateA11y.isVoiceEnabled()) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.94;
      utter.pitch = 1.0;
      const lang = localStorage.getItem('elevate_lang') || 'en';
      const langMap = { en: 'en-IN', kn: 'kn-IN', hi: 'hi-IN', te: 'te-IN', ta: 'ta-IN', ml: 'ml-IN' };
      utter.lang = langMap[lang] || 'en-IN';
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
  }

  function getActiveSound() {
    return activeSoundType;
  }

  return {
    startAmbient,
    stopAmbient,
    setVolume,
    playCompletionBell,
    speak,
    stopSpeech,
    getActiveSound
  };
})();

window.ElevateAudio = ElevateAudio;
