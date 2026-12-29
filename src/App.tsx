import { Component, ErrorInfo, lazy, ReactNode, Suspense, useCallback, useEffect, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { AwakeningView } from './components/AwakeningView';
import { FloatingSocraticWidget } from './components/FloatingSocraticWidget';
import { PlatformNavbar } from './components/PlatformNavbar';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { applyAccent, applyFontScale, applyTheme, getSavedAccent, getSavedFontScale, getSavedTheme } from './utils/themeAndPrefs';
import { playClick } from './utils/soundFx';
import { GarudaIntroOverlay } from './components/three/GarudaIntroOverlay';
import { PlatformProvider, usePlatform } from './context/PlatformContext';

const KnowledgeView = lazy(() =>
  import('./components/KnowledgeView').then((m) => ({ default: m.KnowledgeView }))
);
const DilemmaSimulatorView = lazy(() =>
  import('./components/DilemmaSimulatorView').then((m) => ({
    default: m.DilemmaSimulatorView,
  }))
);
const PeoplesCourtView = lazy(() =>
  import('./components/PeoplesCourtView').then((m) => ({
    default: m.PeoplesCourtView,
  }))
);
const ArenaView = lazy(() =>
  import('./components/ArenaView').then((m) => ({ default: m.ArenaView }))
);
const JourneyView = lazy(() =>
  import('./components/JourneyView').then((m) => ({ default: m.JourneyView }))
);
const ArchiveView = lazy(() =>
  import('./components/ArchiveView').then((m) => ({ default: m.ArchiveView }))
);

function WorkspaceFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen bg-[#F9F8F5] text-[#161616] flex flex-col items-center justify-center gap-3 pt-20"
    >
      <div
        aria-hidden="true"
        className="w-6 h-6 rounded-full border-2 border-[#161616]/15 border-t-[#B91C1C] animate-spin"
      />
      <p className="text-[11px] uppercase tracking-[0.2em] text-[#57534E]">
        Memuat ruang Nusantara…
      </p>
    </div>
  );
}

function PlatformWorkspace() {
  const { activeSection, reducedMotion } = usePlatform();
  const [introOpen, setIntroOpen] = useState<boolean>(() => !reducedMotion);

  useEffect(() => {
    applyTheme(getSavedTheme());
    applyAccent(getSavedAccent());
    applyFontScale(getSavedFontScale());

    const onGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('button, a')) {
        playClick();
      }
    };
    window.addEventListener('click', onGlobalClick, { passive: true });
    return () => window.removeEventListener('click', onGlobalClick);
  }, []);

  useEffect(() => {
    if (reducedMotion && introOpen) {
      setIntroOpen(false);
    }
  }, [reducedMotion, introOpen]);

  const handleCloseIntro = useCallback(() => {
    setIntroOpen(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIntroOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F5] text-[#161616]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#161616] focus:text-[#F9F8F5] focus:text-xs focus:font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
      >
        Lewati ke konten utama
      </a>

      <GarudaIntroOverlay open={introOpen} onComplete={handleCloseIntro} />
      <PlatformNavbar />
      <AuthModal />
      <ScrollToTopButton />
      <FloatingSocraticWidget />

      <main id="main-content" className="flex-1">
        {activeSection === 'awakening' ? (
          <AwakeningView onReplayIntro={handleReplayIntro} />
        ) : (
          <Suspense fallback={<WorkspaceFallback />}>
            {activeSection === 'knowledge' && <KnowledgeView />}
            {activeSection === 'simulator' && <DilemmaSimulatorView />}
            {activeSection === 'court' && <PeoplesCourtView />}
            {activeSection === 'arena' && <ArenaView />}
            {activeSection === 'journey' && <JourneyView />}
            {activeSection === 'archive' && <ArchiveView />}
          </Suspense>
        )}
      </main>
    </div>
  );
}


class AppErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Terjadi kesalahan saat memuat halaman.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('AppErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F9F8F5] text-[#161616] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-xl border border-[#161616]/15 bg-white p-6 space-y-3">
            <h1 className="font-display text-xl font-bold text-[#B91C1C]">
              Halaman mengalami gangguan
            </h1>
            <p className="text-sm text-[#57534E] leading-relaxed">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-[#161616] text-white text-xs font-medium"
            >
              Muat ulang halaman
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function App() {
  return (
    <AppErrorBoundary>
      <PlatformProvider>
        <PlatformWorkspace />
      </PlatformProvider>
    </AppErrorBoundary>
  );
}

export default App;
