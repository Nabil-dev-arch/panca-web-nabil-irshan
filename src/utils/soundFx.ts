const SOUND_KEY = 'panca_sound_enabled';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SOUND_KEY);
    return raw === null ? true : raw === '1';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_KEY, enabled ? '1' : '0');
  } catch {
    // abaikan
  }
}

function playNote(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delaySec = 0,
  endFreq?: number
): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const start = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, start + durationSec);
  }

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + durationSec + 0.03);
}

/** Soft wooden tap for general buttons & links */
export function playClick(): void {
  playNote(620, 0.045, 'triangle', 0.04, 0, 420);
}

/** Crisp toggle chime for theme / sound / settings switches */
export function playToggle(): void {
  playNote(500, 0.07, 'sine', 0.05, 0, 740);
}

/** Warm rising chime for correct answers */
export function playCorrect(): void {
  playNote(523.25, 0.14, 'sine', 0.075, 0);
  playNote(659.25, 0.16, 'sine', 0.08, 0.075);
  playNote(783.99, 0.22, 'triangle', 0.065, 0.15);
}

/** Soft low muted thud for wrong answers (pleasant, not harsh) */
export function playWrong(): void {
  playNote(260, 0.14, 'triangle', 0.07, 0, 210);
  playNote(195, 0.22, 'sine', 0.07, 0.1, 155);
}

/** Energetic start cue for quiz rooms */
export function playStart(): void {
  playNote(392.0, 0.1, 'triangle', 0.06, 0);
  playNote(523.25, 0.1, 'triangle', 0.065, 0.085);
  playNote(659.25, 0.12, 'triangle', 0.07, 0.17);
  playNote(783.99, 0.24, 'sine', 0.075, 0.26);
}

/** Celebratory fanfare for finishing a quiz / sending feedback */
export function playSuccess(): void {
  playNote(523.25, 0.12, 'triangle', 0.07, 0);
  playNote(659.25, 0.12, 'triangle', 0.07, 0.09);
  playNote(783.99, 0.14, 'triangle', 0.075, 0.18);
  playNote(1046.5, 0.36, 'sine', 0.08, 0.28);
}
