/* ==========================================================================
   js/audio.js
   Procedural Web Audio API Shinobi Sound Effects Engine
   Zero external audio URLs — 100% synthesized chakra & blade acoustics
   ========================================================================== */

const ShinobiAudio = {
  ctx: null,
  enabled: true,
  lastHoverTime: 0,

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  },

  toggle() {
    this.init();
    this.enabled = !this.enabled;
    const btn = document.getElementById('sfx-toggle-btn');
    const label = document.getElementById('sfx-label');
    if (this.enabled) {
      if (btn) btn.classList.remove('sfx-muted');
      if (label) label.textContent = 'SFX: ON';
      this.playSealClick();
      if (typeof showToast === 'function') {
        showToast('Chakra SFX Engaged', 'Procedural Web Audio shinobi sound effects active.');
      }
    } else {
      if (btn) btn.classList.add('sfx-muted');
      if (label) label.textContent = 'SFX: MUTE';
      if (typeof showToast === 'function') {
        showToast('Chakra SFX Muted', 'Stealth mode engaged — audio muted.');
      }
    }
  },

  // Subtle metallic kunai / cyber-scroll tick on hover (throttled)
  playKunaiHover() {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const nowMs = performance.now();
    if (nowMs - this.lastHoverTime < 65) return;
    this.lastHoverTime = nowMs;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1450, t);
    osc.frequency.exponentialRampToValueAtTime(2600, t + 0.032);

    gain.gain.setValueAtTime(0.022, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.038);
  },

  // Sharp percussive shinobi hand-seal / kunai snap on clicks
  playSealClick() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, t);
    osc.frequency.exponentialRampToValueAtTime(115, t + 0.075);

    gain.gain.setValueAtTime(0.11, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.085);

    const ping = this.ctx.createOscillator();
    const pingGain = this.ctx.createGain();
    ping.type = 'triangle';
    ping.frequency.setValueAtTime(1880, t);
    ping.frequency.exponentialRampToValueAtTime(940, t + 0.055);
    pingGain.gain.setValueAtTime(0.04, t);
    pingGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    ping.connect(pingGain);
    pingGain.connect(this.ctx.destination);
    ping.start(t);
    ping.stop(t + 0.065);
  },

  // Dramatic rising harmonic sweep + Sharingan eye-spin resonance
  playSharinganToggle(isSharingan) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const baseStart = isSharingan ? 190 : 280;
    const baseEnd = isSharingan ? 780 : 620;

    [1, 1.5, 2].forEach((mult, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'sine';
      osc.frequency.setValueAtTime(baseStart * mult, t);
      osc.frequency.exponentialRampToValueAtTime(baseEnd * mult, t + 0.36);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.055 : 0.035, t + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.44);
    });
  },

  // Smooth parchment swoosh + crystalline chime on modal open/close
  playScrollUnfurl(opening = true) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.22);
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(opening ? 450 : 1200, t);
    filter.frequency.exponentialRampToValueAtTime(opening ? 1400 : 400, t + 0.2);
    filter.Q.value = 2.2;

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.09, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.ctx.destination);
    noise.start(t);

    const notes = opening ? [660, 990] : [880, 587];
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + i * 0.06);
      gain.gain.setValueAtTime(0.05, t + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.06 + 0.24);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t + i * 0.06);
      osc.stop(t + i * 0.06 + 0.25);
    });
  },

  // Mechanical terminal key-click
  playKeyClick() {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(340 + Math.random() * 140, t);
    osc.frequency.exponentialRampToValueAtTime(95, t + 0.025);
    gain.gain.setValueAtTime(0.028, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.03);
  },

  // Sonar scan / JS sandbox execution chime
  playExecuteChime(isError = false) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const freqs = isError ? [290, 210] : [587.33, 880, 1174.66];
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = isError ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, t + idx * 0.055);
      gain.gain.setValueAtTime(0.055, t + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.055 + 0.22);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t + idx * 0.055);
      osc.stop(t + idx * 0.055 + 0.24);
    });
  },

  // Signature Chidori 1,000-Birds electric chirp & thunder crackle
  playChidoriSurge() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    for (let i = 0; i < 9; i++) {
      const offset = i * 0.075;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      const fStart = 1800 + Math.random() * 1600;
      const fEnd = 3400 + Math.random() * 1400;
      osc.frequency.setValueAtTime(fStart, t + offset);
      osc.frequency.exponentialRampToValueAtTime(fEnd, t + offset + 0.06);

      gain.gain.setValueAtTime(0.032, t + offset);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + offset + 0.07);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t + offset);
      osc.stop(t + offset + 0.075);
    }

    const bufferSize = Math.floor(this.ctx.sampleRate * 0.75);
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.pow(1 - i / bufferSize, 1.8);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const thunder = this.ctx.createBufferSource();
    thunder.buffer = noiseBuffer;

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(420, t);
    lowpass.frequency.exponentialRampToValueAtTime(90, t + 0.75);

    const thunderGain = this.ctx.createGain();
    thunderGain.gain.setValueAtTime(0.18, t);
    thunderGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);

    thunder.connect(lowpass);
    lowpass.connect(thunderGain);
    thunderGain.connect(this.ctx.destination);
    thunder.start(t);
  }
};

function toggleShinobiAudio() {
  ShinobiAudio.toggle();
}

// Unlock Web Audio smoothly on first user gesture
['pointerdown', 'keydown', 'touchstart'].forEach(evt => {
  window.addEventListener(evt, () => ShinobiAudio.init(), { once: true, passive: true });
});
