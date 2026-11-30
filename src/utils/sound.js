class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq, duration = 0.14, type = 'sine', volume = 0.12, delay = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() { this.playTone(540, 0.07, 'triangle', 0.08); }
  playTick() { this.playTone(680, 0.04, 'sine', 0.05); }
  playTear() {
    this.playTone(300, 0.08, 'sawtooth', 0.07, 0);
    this.playTone(520, 0.1, 'triangle', 0.09, 0.06);
    this.playTone(880, 0.18, 'sine', 0.11, 0.12);
  }
  playCorrect() {
    this.playTone(523.25, 0.12, 'triangle', 0.12, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.12, 0.09);
    this.playTone(783.99, 0.2, 'sine', 0.14, 0.18);
    this.playTone(1046.5, 0.3, 'sine', 0.12, 0.27);
  }
  playWrong() {
    this.playTone(240, 0.16, 'sawtooth', 0.09, 0);
    this.playTone(180, 0.24, 'sawtooth', 0.09, 0.12);
  }
}

export const sound = new SoundEngine();
