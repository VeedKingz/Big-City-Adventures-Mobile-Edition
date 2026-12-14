export type MusicTrack = 'menu' | 'game';

class WebSoundEffects {
  private ctx: AudioContext | null = null;
  private menuAudio: HTMLAudioElement | null = null;
  private gameAudio: HTMLAudioElement | null = null;
  private activeTrack: MusicTrack | null = null;
  private unlocked = false;
  public enabled = true;

  private ensureAudioElements() {
    if (typeof window === 'undefined') return;
    if (!this.menuAudio) {
      this.menuAudio = new Audio('/assets/audio/menu_theme.wav');
      this.menuAudio.loop = true;
      this.menuAudio.volume = 0.36;
    }
    if (!this.gameAudio) {
      this.gameAudio = new Audio('/assets/audio/game_theme.wav');
      this.gameAudio.loop = true;
      this.gameAudio.volume = 0.36;
    }
  }

  public unlockAndSyncMusic(track?: MusicTrack) {
    this.unlocked = true;
    if (track) {
      this.playMusic(track);
    } else if (this.activeTrack) {
      this.playMusic(this.activeTrack);
    }
  }

  public playMusic(track: MusicTrack) {
    this.activeTrack = track;
    this.ensureAudioElements();
    const target = track === 'menu' ? this.menuAudio : this.gameAudio;
    const other = track === 'menu' ? this.gameAudio : this.menuAudio;

    if (other && !other.paused) {
      other.pause();
      other.currentTime = 0;
    }

    if (!this.enabled) {
      if (target && !target.paused) target.pause();
      return;
    }

    if (target && this.unlocked) {
      target.play().catch(() => {
        // Ignore browser autoplay restrictions prior to gesture
      });
    }
  }

  public setEnabled(next: boolean) {
    this.enabled = next;
    if (!next) {
      if (this.menuAudio && !this.menuAudio.paused) this.menuAudio.pause();
      if (this.gameAudio && !this.gameAudio.paused) this.gameAudio.pause();
    } else if (this.activeTrack) {
      this.unlocked = true;
      this.playMusic(this.activeTrack);
    }
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private beep(freq: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.08) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  playFind() {
    this.beep(660, 0.11, 'triangle', 0.09);
    setTimeout(() => this.beep(880, 0.14, 'triangle', 0.08), 55);
  }

  playGolden() {
    this.beep(784, 0.12, 'sine', 0.1);
    setTimeout(() => this.beep(1046, 0.22, 'sine', 0.1), 80);
  }

  playHint() {
    this.beep(523, 0.14, 'sine', 0.07);
  }

  playMiss() {
    this.beep(210, 0.14, 'sawtooth', 0.05);
  }

  playWin() {
    [523, 659, 784, 1046].forEach((freq, idx) => {
      setTimeout(() => this.beep(freq, 0.18, 'triangle', 0.09), idx * 90);
    });
  }
}

export const soundFx = new WebSoundEffects();
