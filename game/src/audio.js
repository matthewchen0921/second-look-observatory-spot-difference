// audio.js — synthesised WebAudio chimes. No audio files: every sound is
// an oscillator envelope. Finds climb a pentatonic ladder with the streak,
// a wrong click thuds low, hints shimmer, clearing a plate arpeggiates.

const LADDER = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98];

export class ChimeBox {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  wake() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
  }

  tone(freq, delay, length, type, gain) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
    osc.connect(amp).connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + length + 0.05);
  }

  found(streak) {
    const step = LADDER[Math.min(streak, LADDER.length - 1)];
    this.tone(step, 0, 0.35, "sine", 0.16);
    this.tone(step * 2, 0.02, 0.22, "triangle", 0.05);
  }

  wrong() {
    this.tone(140, 0, 0.22, "square", 0.05);
    this.tone(98, 0.03, 0.28, "sine", 0.1);
  }

  hint() {
    this.tone(1567.98, 0, 0.4, "sine", 0.06);
    this.tone(2093.0, 0.09, 0.45, "sine", 0.045);
  }

  cleared() {
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) =>
      this.tone(f, i * 0.09, 0.5, "triangle", 0.11));
  }

  // UI clicks stay quieter than finds so the ladder remains the reward.
  click() {
    this.tone(880, 0, 0.08, "triangle", 0.04);
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }
}
