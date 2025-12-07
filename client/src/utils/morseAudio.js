export class MorseAudioPlayer {
  constructor() {
    this.audioCtx = null;
    this.dotDuration = 100; // ms
    this.frequency = 600;
    this.type = 'sine'; // 'sine', 'square', 'sawtooth', 'triangle'
  }

  init() {
    if (!this.audioCtx) {
      this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  setSettings(frequency, type, dotDuration = 100) {
    this.frequency = frequency;
    this.type = type;
    this.dotDuration = dotDuration;
  }

  playTone(duration) {
    this.init();
    const osc = this.audioCtx.createOscillator();
    const gainNode = this.audioCtx.createGain();

    osc.type = this.type;
    osc.frequency.setValueAtTime(this.frequency, this.audioCtx.currentTime);

    gainNode.gain.setValueAtTime(0.1, this.audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration / 1000);

    osc.connect(gainNode);
    gainNode.connect(this.audioCtx.destination);

    osc.start();
    osc.stop(this.audioCtx.currentTime + duration / 1000);
  }

  playDot() {
    this.playTone(this.dotDuration);
  }

  playDash() {
    this.playTone(this.dotDuration * 3);
  }

  async playMessage(morseCode) {
    this.init();
    const symbols = morseCode.split('');
    for (const symbol of symbols) {
        if (symbol === '.') {
            this.playDot();
            await new Promise(r => setTimeout(r, this.dotDuration * 2)); // wait for sound + gap
        } else if (symbol === '-') {
            this.playDash();
            await new Promise(r => setTimeout(r, this.dotDuration * 4)); // wait for sound + gap
        } else if (symbol === ' ') {
             await new Promise(r => setTimeout(r, this.dotDuration * 3)); // Letter gap
        } else if (symbol === '/') {
             await new Promise(r => setTimeout(r, this.dotDuration * 7)); // Word gap
        }
    }
  }
}
