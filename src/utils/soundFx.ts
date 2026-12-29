const SOUND_KEY = 'panca_sound_enabled';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainValue = 0.06,
  delaySec = 0
): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playClick(): void {
  playTone(540, 0.055, 'triangle', 0.035);
}

export function playCorrect(): void {
  playTone(523.25, 0.14, 'sine', 0.065, 0);
  playTone(659.25, 0.18, 'sine', 0.07, 0.08);
}

export function playWrong(): void {
  playTone(230, 0.16, 'sawtooth', 0.038, 0);
  playTone(185, 0.22, 'sawtooth', 0.032, 0.1);
}

export function playStart(): void {
  playTone(440, 0.1, 'triangle', 0.05, 0);
  playTone(554.37, 0.1, 'triangle', 0.05, 0.09);
  playTone(659.25, 0.22, 'triangle', 0.06, 0.18);
}

export function playSuccess(): void {
  playTone(523.25, 0.14, 'triangle', 0.06, 0);
  playTone(659.25, 0.14, 'triangle', 0.06, 0.1);
  playTone(783.99, 0.16, 'triangle', 0.065, 0.2);
  playTone(1046.5, 0.34, 'sine', 0.07, 0.3);
}
