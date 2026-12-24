// Procedural Web Audio API synthesizer with iOS/iPadOS gesture unlock (zero external audio files)

const SILENT_PCM_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

class ProposalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private padTimer: number | null = null;
  private padStep = 0;
  private enabled = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.ratio.value = 3;

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.value = 2600;
      this.filter.Q.value = 0.7;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.32;

      const delay = this.ctx.createDelay(0.5);
      delay.delayTime.value = 0.24;
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.value = 0.22;
      const delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.16;

      this.filter.connect(compressor);
      this.filter.connect(delay);
      delay.connect(delayFeedback);
      delayFeedback.connect(delay);
      delay.connect(delayWet);
      delayWet.connect(compressor);

      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public unlockFromGesture(): void {
    try {
      const nav = navigator as Navigator & {
        audioSession?: { type: string };
      };
      if (nav.audioSession) {
        nav.audioSession.type = 'playback';
      }
    } catch {
      // Ignore unsupported audioSession
    }

    try {
      const silent = new Audio(SILENT_PCM_WAV_DATA_URI);
      silent.volume = 0.001;
      void silent.play().catch(() => {});
    } catch {
      // Ignore autoplay errors
    }

    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume();
    }
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (next) {
      this.unlockFromGesture();
      this.startAmbientPad();
    } else {
      this.stopAmbientPad();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public playDiveCue(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.filter) return;

    const now = ctx.currentTime;
    const notes = [261.63, 329.63, 392.0, 493.88, 587.33];
    notes.forEach((freq, idx) => {
      this.triggerVoice(freq, now + idx * 0.14, 1.35, 0.085, 'triangle');
    });
    // Warm deep root swell
    this.triggerVoice(130.81, now + 0.1, 1.9, 0.07, 'sine');
  }

  public playSnipCue(pitchScale = 1): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.filter) return;

    const now = ctx.currentTime;
    // Crisp high-register metallic scissor blade kiss
    this.triggerVoice(2150 * pitchScale, now, 0.065, 0.028, 'triangle');
    this.triggerVoice(3480 * pitchScale, now + 0.008, 0.048, 0.018, 'sine');

    // Short filtered air/shear whisper burst
    const sampleCount = Math.floor(ctx.sampleRate * 0.045);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 4600 * pitchScale;
    bp.Q.value = 3.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.055, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    noise.connect(bp);
    bp.connect(g);
    g.connect(this.filter);
    noise.start(now);
    noise.stop(now + 0.05);
  }

  public playServiceChord(frequencies: number[]): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.filter) return;

    const now = ctx.currentTime;
    frequencies.forEach((freq, i) => {
      this.triggerVoice(freq, now + i * 0.045, 0.95, 0.06, 'sine');
      this.triggerVoice(freq * 2, now + i * 0.045, 0.45, 0.015, 'triangle');
    });
  }

  private triggerVoice(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    type: OscillatorType,
  ): void {
    if (!this.ctx || !this.filter) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.filter);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  private startAmbientPad(): void {
    if (this.padTimer !== null || typeof window === 'undefined') return;
    const progression = [
      [196.0, 246.94, 293.66],
      [174.61, 220.0, 261.63],
      [164.81, 196.0, 246.94],
      [146.83, 220.0, 261.63],
    ];
    const playChord = () => {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running') return;
      const chord = progression[this.padStep % progression.length];
      this.padStep += 1;
      const now = ctx.currentTime;
      chord.forEach((f) => {
        this.triggerVoice(f, now, 3.6, 0.018, 'sine');
      });
    };
    playChord();
    this.padTimer = window.setInterval(playChord, 3800);
  }

  private stopAmbientPad(): void {
    if (this.padTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.padTimer);
      this.padTimer = null;
    }
  }
}

export const proposalAudio = new ProposalAudioEngine();
