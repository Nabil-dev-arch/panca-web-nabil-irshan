export type ThemeMode = 'light' | 'dark';
export type FontScale = 'normal' | 'large' | 'xlarge';

export interface AccentPreset {
  id: string;
  label: string;
  color: string;
  hover: string;
  darkText: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { id: 'crimson', label: 'Merah Tua', color: '#B91C1C', hover: '#991B1B', darkText: '#F87171' },
  { id: 'gold', label: 'Emas Nusantara', color: '#9A6B16', hover: '#7C540F', darkText: '#FBBF24' },
  { id: 'ocean', label: 'Biru Samudra', color: '#1D4ED8', hover: '#1E40AF', darkText: '#60A5FA' },
  { id: 'emerald', label: 'Hijau Zamrud', color: '#047857', hover: '#065F46', darkText: '#34D399' },
  { id: 'royal', label: 'Ungu Royal', color: '#6D28D9', hover: '#5B21B6', darkText: '#A78BFA' },
  { id: 'teal', label: 'Teal Bahari', color: '#0F766E', hover: '#115E59', darkText: '#2DD4BF' },
  { id: 'sunset', label: 'Jingga Senja', color: '#C2410C', hover: '#9A3412', darkText: '#FB923C' },
];

const THEME_KEY = 'panca_theme_mode';
const FONT_SCALE_KEY = 'panca_font_scale';
const ACCENT_KEY = 'panca_accent_theme';

export function getSavedTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    return window.localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function applyTheme(mode: ThemeMode): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', mode);
  try {
    window.localStorage.setItem(THEME_KEY, mode);
  } catch {
    // abaikan
  }
}

export function getSavedAccent(): string {
  if (typeof window === 'undefined') return 'crimson';
  try {
    const val = window.localStorage.getItem(ACCENT_KEY);
    return ACCENT_PRESETS.some((p) => p.id === val) ? (val as string) : 'crimson';
  } catch {
    return 'crimson';
  }
}

export function applyAccent(presetId: string): void {
  if (typeof document === 'undefined') return;
  const preset = ACCENT_PRESETS.find((p) => p.id === presetId) ?? ACCENT_PRESETS[0];
  const root = document.documentElement;
  root.style.setProperty('--accent-color', preset.color);
  root.style.setProperty('--accent-hover', preset.hover);
  root.style.setProperty('--accent-dark-text', preset.darkText);
  try {
    window.localStorage.setItem(ACCENT_KEY, preset.id);
  } catch {
    // abaikan
  }
}

export function getSavedFontScale(): FontScale {
  if (typeof window === 'undefined') return 'normal';
  try {
    const val = window.localStorage.getItem(FONT_SCALE_KEY);
    if (val === 'large' || val === 'xlarge') return val;
    return 'normal';
  } catch {
    return 'normal';
  }
}

export function applyFontScale(scale: FontScale): void {
  if (typeof document === 'undefined') return;
  const px = scale === 'xlarge' ? '18px' : scale === 'large' ? '17px' : '16px';
  document.documentElement.style.fontSize = px;
  try {
    window.localStorage.setItem(FONT_SCALE_KEY, scale);
  } catch {
    // abaikan
  }
}
