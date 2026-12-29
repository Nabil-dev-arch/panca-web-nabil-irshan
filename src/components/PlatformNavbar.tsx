import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Award,
  BookOpen,
  Compass,
  Cpu,
  Gavel,
  Library,
  Menu,
  Moon,
  Scale,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
  User,
  UserCheck,
  X,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { PlatformSection } from '../types/platform';
import { isSoundEnabled, playClick, playToggle, setSoundEnabled } from '../utils/soundFx';
import { ACCENT_PRESETS, applyAccent, applyFontScale, applyTheme, FontScale, getSavedAccent, getSavedFontScale, getSavedTheme, ThemeMode } from '../utils/themeAndPrefs';

const XP_FORMATTER = new Intl.NumberFormat('id-ID');

const DESKTOP_LINKS: Array<{ id: PlatformSection; label: string }> = [
  { id: 'knowledge', label: 'Pengetahuan' },
  { id: 'simulator', label: 'Dilema' },
  { id: 'court', label: 'Pengadilan' },
  { id: 'arena', label: 'Arena' },
  { id: 'journey', label: 'Jejak' },
  { id: 'archive', label: 'Arsip' },
];

const JOURNEY_MENU: Array<{
  id: PlatformSection;
  num: string;
  label: string;
  hint: string;
  icon: typeof Compass;
}> = [
  {
    id: 'awakening',
    num: '01',
    label: 'Beranda',
    hint: 'Gerbang utama & laboratorium nilai',
    icon: Compass,
  },
  {
    id: 'knowledge',
    num: '02',
    label: 'Peta Pengetahuan',
    hint: 'Definisi, sejarah 1945, 5 sila & penerapan',
    icon: BookOpen,
  },
  {
    id: 'simulator',
    num: '03',
    label: 'Dilema Moral',
    hint: 'Simulasi konflik etis berilustrasi',
    icon: Scale,
  },
  {
    id: 'court',
    num: '04',
    label: 'Pengadilan Rakyat',
    hint: 'Ruang sidang konstitusi & ketuk palu',
    icon: Gavel,
  },
  {
    id: 'arena',
    num: '05',
    label: 'Arena Gim',
    hint: 'Mitos vs fakta, rangkai pasal & spektrum',
    icon: Trophy,
  },
  {
    id: 'journey',
    num: '06',
    label: 'Cermin Nilai',
    hint: 'Radar 5 sila & koleksi lencana',
    icon: Award,
  },
  {
    id: 'archive',
    num: '07',
    label: 'Arsip 1945',
    hint: 'Naskah UUD 1945 & risalah primer',
    icon: Library,
  },
];

/**
 * Calm, legible Swiss-Nusantara top bar:
 * Direct single-line navigation links on desktop (`lg+`) and crisp Peta drawer on mobile.
 */
export function PlatformNavbar() {
  const {
    activeSection,
    navigateTo,
    reducedMotion,
    toggleReducedMotion,
    user,
    isAuthenticated,
    setAuthModalOpen,
  } = usePlatform();

  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => getSavedTheme());
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());
  const [fontScale, setFontScale] = useState<FontScale>(() => getSavedFontScale());
  const [accentId, setAccentId] = useState<string>(() => getSavedAccent());

  const changeAccent = (id: string) => {
    setAccentId(id);
    applyAccent(id);
    playToggle();
  };

  const toggleTheme = () => {
    const next: ThemeMode = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    applyTheme(next);
    playToggle();
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playToggle();
  };

  const changeFontScale = (scale: FontScale) => {
    setFontScale(scale);
    applyFontScale(scale);
    playClick();
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleGo = (id: PlatformSection) => {
    playClick();
    setMenuOpen(false);
    navigateTo(id);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-[#F9F8F5]/95 backdrop-blur-md border-b border-[#161616]/12 text-[#161616]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 h-16 flex items-center justify-between gap-4">
          {/* Left: Subtle Nusantara Star Seal + Wordmark */}
          <button
            type="button"
            onClick={() => handleGo('awakening')}
            className="inline-flex items-center gap-2.5 text-left rounded-md px-1 -ml-1 py-1 group transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-[#B91C1C] shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <polygon
                points="12,2 14.9,8.8 22.2,9.5 16.7,14.3 18.3,21.5 12,17.7 5.7,21.5 7.3,14.3 1.8,9.5 9.1,8.8"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="currentColor"
                fillOpacity="0.14"
              />
            </svg>
            <span
              translate="no"
              className="font-display font-extrabold text-[15px] tracking-[0.08em] text-[#161616] group-hover:text-[#B91C1C] transition-colors"
            >
              PANCASILA
            </span>
          </button>

          {/* Center: Clean Direct Desktop Links */}
          <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-6">
            {DESKTOP_LINKS.map((link) => {
              const active = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleGo(link.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`py-1.5 text-[13px] tracking-[0.01em] border-b-2 transition-[color,border-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] ${
                    active
                      ? 'border-[#B91C1C] text-[#161616] font-semibold'
                      : 'border-transparent text-[#57534E] hover:text-[#161616] hover:border-[#161616]/25 font-medium'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Sound, Theme, Account & Menu Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? 'Matikan efek suara' : 'Nyalakan efek suara'}
              title={soundOn ? 'Suara Aktif' : 'Suara Mati'}
              className="w-9 h-9 rounded-lg border border-[#161616]/15 bg-white text-[#161616] hover:border-[#B91C1C] hover:text-[#B91C1C] inline-flex items-center justify-center transition-colors shrink-0"
            >
              {soundOn ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" className="text-[#57534E]" />}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
              className="w-9 h-9 rounded-lg border border-[#161616]/15 bg-white text-[#161616] hover:border-[#8F6B24] hover:text-[#8F6B24] inline-flex items-center justify-center transition-colors shrink-0"
            >
              {theme === 'dark' ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              aria-label="Akun dan sinkronisasi"
              className={`inline-flex items-center gap-2 h-9 px-3.5 rounded-lg border text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C] ${
                isAuthenticated
                  ? 'border-[#B91C1C] bg-[#B91C1C] text-white hover:bg-[#991B1B]'
                  : 'border-[#161616]/15 bg-white text-[#161616] hover:border-[#161616]'
              }`}
            >
              {isAuthenticated ? (
                <>
                  <UserCheck size={14} aria-hidden="true" />
                  <span className="max-w-[110px] truncate">{user.displayName}</span>
                </>
              ) : (
                <>
                  <User size={14} aria-hidden="true" className="text-[#57534E]" />
                  <span>Masuk</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Tutup peta perjalanan' : 'Buka peta perjalanan'}
              aria-expanded={menuOpen}
              aria-controls="platform-peta-drawer"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#161616] text-[#F9F8F5] text-xs font-bold hover:bg-[#B91C1C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
            >
              {menuOpen ? (
                <X size={14} aria-hidden="true" />
              ) : (
                <Menu size={14} aria-hidden="true" />
              )}
              <span>{menuOpen ? 'Tutup' : 'Peta'}</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="platform-peta-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Peta perjalanan platform"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.18 }}
            className="fixed inset-0 z-40 bg-[#F9F8F5] text-[#161616] pt-20 pb-8 px-6 sm:px-10 overflow-y-auto"
          >
            <div className="max-w-[1280px] mx-auto h-full flex flex-col justify-between gap-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8">
                  <p className="text-xs font-medium text-[#57534E] mb-4">
                    Pilih ruang belajar atau simulasi
                  </p>

                  <div className="border-t border-[#161616]/15 divide-y divide-[#161616]/10">
                    {JOURNEY_MENU.map((item) => {
                      const active = activeSection === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleGo(item.id)}
                          aria-current={active ? 'page' : undefined}
                          className={`w-full text-left py-4 px-3 flex items-center justify-between gap-4 group transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B91C1C] ${
                            active ? 'bg-[#F2EFE9]' : 'hover:bg-[#F2EFE9]/60'
                          }`}
                        >
                          <div className="flex items-baseline gap-4 min-w-0">
                            <span
                              className={`text-xs font-medium tabular-nums w-6 shrink-0 ${
                                active ? 'text-[#B91C1C]' : 'text-[#8F6B24]'
                              }`}
                            >
                              {item.num}
                            </span>
                            <div className="min-w-0">
                              <span
                                className={`font-display text-xl font-bold block leading-tight transition-colors ${
                                  active
                                    ? 'text-[#B91C1C]'
                                    : 'text-[#161616] group-hover:text-[#B91C1C]'
                                }`}
                              >
                                {item.label}
                              </span>
                              <span className="text-xs text-[#57534E] block mt-0.5 truncate">
                                {item.hint}
                              </span>
                            </div>
                          </div>

                          <ArrowUpRight
                            size={18}
                            aria-hidden="true"
                            className={`shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                              active ? 'text-[#B91C1C]' : 'text-[#57534E] group-hover:text-[#161616]'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <aside className="lg:col-span-4 space-y-6">
                  <div className="p-6 rounded-xl bg-white border border-[#161616]/12 space-y-3">
                    <p className="text-xs font-medium text-[#8F6B24]">
                      Progres Saat Ini
                    </p>
                    <div>
                      <p className="font-display text-xl font-bold text-[#161616]">
                        {user.displayName}
                      </p>
                      <p className="text-xs text-[#57534E] mt-1 tabular-nums">
                        Level {user.level} · {XP_FORMATTER.format(user.xp)} XP · Runtun{' '}
                        {user.streakDays} hari
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl bg-white border border-[#161616]/12 space-y-3">
                    <p className="text-xs font-medium text-[#161616]">Warna Tema Sekunder (7 Pilihan)</p>
                    <div className="flex flex-wrap items-center gap-2 pb-3 mb-1 border-b border-[#161616]/10">
                      {ACCENT_PRESETS.map((preset) => {
                        const active = accentId === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => changeAccent(preset.id)}
                            title={preset.label}
                            aria-label={`Pilih warna tema ${preset.label}`}
                            style={{ backgroundColor: preset.color }}
                            className={`w-7 h-7 rounded-full transition-transform ${
                              active ? 'ring-2 ring-offset-2 ring-[#161616] scale-110' : 'hover:scale-105 opacity-85 hover:opacity-100'
                            }`}
                          />
                        );
                      })}
                    </div>
                    <p className="text-xs font-medium text-[#161616]">Ukuran Teks Bacaan</p>
                    <div className="flex items-center gap-2">
                      {([
                        { id: 'normal', label: 'A' },
                        { id: 'large', label: 'A+' },
                        { id: 'xlarge', label: 'A++' },
                      ] as const).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => changeFontScale(opt.id)}
                          className={`flex-1 py-1.5 rounded-lg border text-xs font-bold transition-colors ${
                            fontScale === opt.id
                              ? 'bg-[#161616] text-[#F9F8F5] border-[#161616]'
                              : 'bg-[#F9F8F5] text-[#161616] border-[#161616]/15 hover:border-[#161616]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 rounded-xl bg-[#F2EFE9] border border-[#161616]/12 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-white border border-[#161616]/12 flex items-center justify-center shrink-0">
                        {reducedMotion ? (
                          <Cpu size={15} className="text-[#8F6B24]" aria-hidden="true" />
                        ) : (
                          <Activity size={15} className="text-[#B91C1C]" aria-hidden="true" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#161616]">
                          Gerakan Halus
                        </p>
                        <p className="text-xs text-[#57534E]">
                          {reducedMotion ? 'Nonaktif (Mode Ringan)' : 'Aktif'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={toggleReducedMotion}
                      aria-pressed={reducedMotion}
                      className="px-3 py-1.5 rounded-lg border border-[#161616]/15 bg-white hover:border-[#161616] text-xs font-medium shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
                    >
                      {reducedMotion ? 'Aktifkan' : 'Ringankan'}
                    </button>
                  </div>
                </aside>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
