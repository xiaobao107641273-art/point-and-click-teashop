// Sound: a few soft WebAudio plucks, no files, no network. Mute with M.
// The context is created on the first gesture, so the page never complains.
export class Audio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  unlock() {
    if (this.ctx) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    } catch {
      this.ctx = null;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  /** A short pluck at `freq` Hz, quiet and warm. */
  pluck(freq, when = 0) {
    if (this.muted || !this.ctx) return;
    try {
      const t0 = this.ctx.currentTime + when;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.5);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.55);
    } catch {
      // Sound is garnish: never let it break the game.
    }
  }

  /** The clock's chime: three notes, low to high. */
  chime() {
    this.pluck(392, 0);
    this.pluck(523, 0.18);
    this.pluck(659, 0.36);
  }

  /** The kettle's happy bubble: a rising run. */
  bubble() {
    [330, 392, 440, 523, 659].forEach((f, i) => this.pluck(f, i * 0.09));
  }
}
