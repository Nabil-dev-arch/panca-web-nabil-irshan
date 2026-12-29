export type ThemeMode = 'light' | 'dark';
export type FontScale = 'normal' | 'large' | 'xlarge';

const THEME_KEY = 'panca_theme_mode';
const FONT_SCALE_KEY = 'panca_font_scale';

export function getSavedTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const val = window.localStorage.getItem(THEME_KEY);
    return val === 'dark' ? 'dark' : 'light';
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
