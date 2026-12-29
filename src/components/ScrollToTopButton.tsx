import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { playClick } from '../utils/soundFx';

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        playClick();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      aria-label="Kembali ke atas"
      className="fixed bottom-36 sm:bottom-32 right-5 z-[55] w-11 h-11 rounded-full border border-[#161616]/15 bg-white text-[#161616] shadow-[0_8px_24px_rgba(22,22,22,0.16)] hover:bg-[#161616] hover:text-[#F9F8F5] flex items-center justify-center transition-colors"
    >
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
