import { ReactNode, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

interface ReadingDrawerProps {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  size?: 'default' | 'wide';
  children: ReactNode;
}

/**
 * Editorial paper slide-over reading drawer for deeper study on demand.
 */
export function ReadingDrawer({
  open,
  onClose,
  eyebrow,
  title,
  subtitle,
  size = 'default',
  children,
}: ReadingDrawerProps) {
  const { reducedMotion } = usePlatform();
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  // Reset scroll posisi ke paling atas setiap kali drawer dibuka atau pindah modul
  useEffect(() => {
    if (open && scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [open, title, subtitle]);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.18 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[#161616]/35 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ x: reducedMotion ? 0 : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: reducedMotion ? 0 : '100%' }}
            transition={{
              duration: reducedMotion ? 0 : 0.28,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`relative z-10 w-full ${
              size === 'wide' ? 'max-w-3xl' : 'max-w-2xl'
            } h-full bg-[#F9F8F5] text-[#161616] border-l border-[#161616]/12 flex flex-col overscroll-contain`}
          >
            <header className="px-6 sm:px-10 py-6 border-b border-[#161616]/10 bg-white flex items-start justify-between gap-6 shrink-0">
              <div className="space-y-1.5 min-w-0">
                {eyebrow && (
                  <p className="text-xs tracking-normal text-[#B91C1C] font-medium">
                    {eyebrow}
                  </p>
                )}
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight leading-snug text-[#161616] text-balance">
                  {title}
                </h2>
                {subtitle && (
                  <p className="font-serif italic text-base sm:text-lg text-[#57534E]">
                    {subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup laci bacaan"
                className="w-9 h-9 rounded-lg border border-[#161616]/12 text-[#57534E] hover:bg-[#161616] hover:border-[#161616] hover:text-[#F9F8F5] flex items-center justify-center transition-[color,background-color,border-color] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </header>

            <div
              ref={scrollBodyRef}
              className="flex-1 overflow-y-auto overscroll-contain px-6 sm:px-10 py-8 space-y-8"
            >
              {children}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
