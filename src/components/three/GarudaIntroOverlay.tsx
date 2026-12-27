import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface GarudaIntroOverlayProps {
  open: boolean;
  onComplete: () => void;
}

interface DepthEmber {
  x: number;
  y: number;
  z: number;
  speed: number;
  size: number;
  alpha: number;
  phase: number;
}

const OFFICIAL_EMBLEM_SRC = '/images/garuda-emblem.webp';

/**
 * Cinema-grade 3D opening reveal using the AUTHENTIC official Garuda Pancasila emblem
 * (/images/garuda-emblem.webp) strictly preserving Pasal 46–49 UU No. 24 Tahun 2009:
 * - Kepala menoleh lurus ke kanan (sudut pandang Garuda)
 * - Jumlah bulu tepat (17 sayap, 8 ekor, 19 pangkal ekor, 45 leher)
 * - Perisai di dada dengan warna resmi & pita "BHINNEKA TUNGGAL IKA"
 *
 * Elevated with pure CSS-3D medallion extrusion depth, volumetric god-rays,
 * 3D perspective bokeh embers, counter-rotating astrolabe rings, and silhouette-masked
 * specular sheen that keeps every official color & feather razor-sharp.
 */
export function GarudaIntroOverlay({
  open,
  onComplete,
}: GarudaIntroOverlayProps) {
  const [phase, setPhase] = useState<'reveal' | 'splitting'>('reveal');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!open) return undefined;
    setPhase('reveal');

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const splitTimer = window.setTimeout(() => {
      setPhase('splitting');
    }, 2250);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 3450);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(splitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onComplete]);

  // 3D depth-sorted golden embers & rotating volumetric god-rays on canvas
  useEffect(() => {
    if (!open) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const count = Math.min(68, Math.max(34, Math.floor((width * height) / 19000)));
    const embers: DepthEmber[] = Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 1800,
      y: (Math.random() - 0.5) * 1200,
      z: 100 + Math.random() * 900,
      speed: 2.0 + Math.random() * 3.6,
      size: 1.0 + Math.random() * 2.2,
      alpha: 0.25 + Math.random() * 0.58,
      phase: Math.random() * Math.PI * 2,
    }));

    const startTime = performance.now();
    const render = (now: number) => {
      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.46;

      // Soft rotating volumetric golden god-rays
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.055);
      const rayRadius = Math.max(width, height) * 0.72;
      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 4);
        const rayGrad = ctx.createLinearGradient(0, 0, 0, -rayRadius);
        rayGrad.addColorStop(0, 'rgba(229, 193, 123, 0.09)');
        rayGrad.addColorStop(0.45, 'rgba(185, 138, 52, 0.025)');
        rayGrad.addColorStop(1, 'rgba(7, 7, 10, 0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-rayRadius * 0.085, -rayRadius);
        ctx.lineTo(rayRadius * 0.085, -rayRadius);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // Atmospheric golden radial spotlight
      const spotR = Math.min(width, height) * 0.54;
      const spot = ctx.createRadialGradient(cx, cy, 0, cx, cy, spotR);
      spot.addColorStop(0, 'rgba(235, 196, 118, 0.28)');
      spot.addColorStop(0.38, 'rgba(170, 122, 42, 0.10)');
      spot.addColorStop(1, 'rgba(7, 7, 10, 0)');
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, width, height);

      // 3D perspective flying embers
      const fov = 360;
      for (const e of embers) {
        e.z -= e.speed;
        if (e.z <= 20) {
          e.z = 950;
          e.x = (Math.random() - 0.5) * 1800;
          e.y = (Math.random() - 0.5) * 1200;
        }
        const scale = fov / e.z;
        const sx = cx + e.x * scale;
        const sy = cy + e.y * scale;
        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue;

        const depthAlpha = Math.min(1, (1000 - e.z) / 500) * e.alpha;
        const twinkle = 0.65 + 0.35 * Math.sin(t * 3.0 + e.phase);
        const r = Math.min(5.5, e.size * scale * 1.1);

        ctx.beginPath();
        ctx.arc(sx, sy, r * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(229, 193, 123, ${depthAlpha * twinkle * 0.18})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 238, 190, ${depthAlpha * twinkle})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [open]);

  if (!open) return null;

  const isSplitting = phase === 'splitting';


  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pembukaan Garuda Pancasila"
      data-intro-phase={phase}
      className="fixed inset-0 z-[100] overflow-hidden select-none pointer-events-auto"
    >
      {/* Pitch-obsidian architectural split doors */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: isSplitting ? '-100%' : '0%' }}
        transition={{ duration: 1.08, ease: [0.76, 0, 0.24, 1] }}
        aria-hidden="true"
        className="fixed top-0 left-0 z-10 w-1/2 h-full bg-[#07070A] border-r border-[#E5C17B]/45 will-change-transform"
      >
        <div className="absolute inset-y-8 left-6 sm:left-12 w-px bg-[#F9F8F5]/[0.05]" />
        <div className="absolute top-1/2 -translate-y-1/2 right-0 w-px h-3/4 bg-gradient-to-b from-transparent via-[#E5C17B]/85 to-transparent" />
      </motion.div>

      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: isSplitting ? '100%' : '0%' }}
        transition={{ duration: 1.08, ease: [0.76, 0, 0.24, 1] }}
        aria-hidden="true"
        className="fixed top-0 right-0 z-10 w-1/2 h-full bg-[#07070A] border-l border-[#E5C17B]/45 will-change-transform"
      >
        <div className="absolute inset-y-8 right-6 sm:right-12 w-px bg-[#F9F8F5]/[0.05]" />
        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-px h-3/4 bg-gradient-to-b from-transparent via-[#E5C17B]/85 to-transparent" />
      </motion.div>

      {/* Volumetric god-rays & 3D perspective embers */}
      <motion.canvas
        ref={canvasRef}
        aria-hidden="true"
        animate={{ opacity: isSplitting ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-[15] pointer-events-none"
      />

      {/* Luminous gold split meridian */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 0, opacity: 0.85 }}
        animate={{
          scaleY: isSplitting ? 1 : 0.78,
          opacity: isSplitting ? 0 : 0.85,
        }}
        transition={{ duration: isSplitting ? 0.3 : 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'center' }}
        className="fixed top-0 left-1/2 -translate-x-1/2 z-20 w-[1.5px] h-full bg-gradient-to-b from-transparent via-[#E5C17B] to-transparent shadow-[0_0_24px_rgba(229,193,123,0.75)] pointer-events-none"
      />

      {/* Skip control */}
      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: isSplitting ? 0 : 0.88 }}
        transition={{ duration: 0.25 }}
        onClick={onComplete}
        className="fixed top-5 right-5 sm:top-7 sm:right-8 z-40 px-4 py-1.5 rounded-full border border-[#E5C17B]/30 bg-[#0D0D10]/80 backdrop-blur-sm text-[#F9F8F5]/85 hover:text-white hover:border-[#E5C17B] text-xs font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C17B]"
      >
        Lewati Pembuka
      </motion.button>

      {/* Centerpiece: Official Garuda Pancasila inside a 3D Astrolabe Stage */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={
          isSplitting
            ? { opacity: 0, scale: 1.12, filter: 'blur(4px)' }
            : { opacity: 1, scale: 1, filter: 'blur(0px)' }
        }
        transition={{
          duration: isSplitting ? 0.48 : 0.6,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="fixed inset-0 z-30 flex flex-col items-center justify-center px-4 text-center pointer-events-none"
      >
        <div
          style={{ perspective: '1400px' }}
          className="relative flex items-center justify-center w-[min(76vw,370px)] aspect-square"
        >
          {/* Outer tilted 3D astrolabe orbital ring */}
          <motion.div
            initial={{ opacity: 0, rotateX: 70, rotateZ: 0, scale: 0.72 }}
            animate={{
              opacity: isSplitting ? 0 : 0.65,
              rotateX: 70,
              rotateZ: 360,
              scale: isSplitting ? 1.25 : 1,
            }}
            transition={{
              rotateZ: { duration: 15, repeat: Infinity, ease: 'linear' },
              opacity: { duration: 0.7 },
              scale: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
            }}
            className="absolute w-[114%] h-[114%] rounded-full border border-[#E5C17B]/40 shadow-[0_0_32px_rgba(229,193,123,0.18)]"
          >
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#FFE9B0] shadow-[0_0_16px_#E5C17B]" />
          </motion.div>

          {/* Counter-tilted inner orbital ring */}
          <motion.div
            initial={{ opacity: 0, rotateY: 66, rotateX: 24, rotateZ: 360, scale: 0.8 }}
            animate={{
              opacity: isSplitting ? 0 : 0.38,
              rotateY: 66,
              rotateX: 24,
              rotateZ: 0,
              scale: isSplitting ? 1.2 : 1,
            }}
            transition={{
              rotateZ: { duration: 19, repeat: Infinity, ease: 'linear' },
              opacity: { duration: 0.8, delay: 0.1 },
              scale: { duration: 1.15, ease: [0.16, 1, 0.3, 1] },
            }}
            className="absolute w-[106%] h-[106%] rounded-full border border-dashed border-[#E5C17B]/38"
          />

          {/* Crisp warm-ivory medallion disc matching Hero GarudaMonument3D (eliminates dark-edge cutout artifacts) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.78, rotateY: -18, rotateX: 8, y: 18 }}
            animate={{
              opacity: 1,
              scale: 1,
              rotateY: 0,
              rotateX: 0,
              y: 0,
            }}
            transition={{ duration: 1.55, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-[92%] aspect-square flex items-center justify-center"
          >
            <div
              aria-hidden="true"
              style={{
                boxShadow:
                  '0 28px 64px rgba(0,0,0,0.68), 0 0 0 1px rgba(229,193,123,0.48), inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -1px 0 rgba(143,107,36,0.16)',
              }}
              className="absolute inset-0 rounded-full bg-gradient-to-b from-[#FFFFFF] via-[#FBF9F4] to-[#F3EDE0] pointer-events-none"
            />
            <div className="relative z-10 w-[80%] aspect-[431/464]">
              {/* Official crisp emblem face matching Hero section verbatim */}
              <img
                src={OFFICIAL_EMBLEM_SRC}
                alt="Lambang Negara Garuda Pancasila"
                width={862}
                height={928}
                fetchPriority="high"
                decoding="async"
                draggable={false}
                className="w-full h-full object-contain drop-shadow-[0_18px_28px_rgba(22,22,22,0.16)]"
              />
            </div>

            {/* Restrained silhouette-masked specular gold sheen */}
            <div
              aria-hidden="true"
              style={{
                transform: 'translateZ(2px)',
                WebkitMaskImage: `url(${OFFICIAL_EMBLEM_SRC})`,
                maskImage: `url(${OFFICIAL_EMBLEM_SRC})`,
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
              }}
              className="absolute inset-0 overflow-hidden pointer-events-none mix-blend-screen"
            >
              <motion.div
                initial={{ x: '-140%', opacity: 0 }}
                animate={{
                  x: ['-140%', '140%'],
                  opacity: [0, 0.42, 0],
                }}
                transition={{
                  duration: 1.5,
                  delay: 0.3,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="relative -top-[40%] w-[70%] h-[180%] rotate-[22deg]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,244,200,0) 0%, rgba(255,240,185,0.42) 45%, rgba(255,255,255,0.68) 50%, rgba(255,220,130,0.32) 55%, rgba(255,244,200,0) 100%)',
                }}
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: isSplitting ? 0 : 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-7 sm:mt-8 space-y-2"
        >
          <motion.p
            initial={{ scale: 0.94, letterSpacing: '0.02em' }}
            animate={{ scale: 1, letterSpacing: '-0.04em' }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: "'Monument Extended', 'Unbounded', 'Space Grotesk', sans-serif" }}
            className="font-black text-3xl sm:text-5xl md:text-6xl leading-none text-[#F9F8F5] uppercase"
          >
            PANCASILA
          </motion.p>
          <p
            style={{ fontFamily: "'Monument Extended', 'Unbounded', 'Space Grotesk', sans-serif" }}
            className="font-bold text-[11px] sm:text-xs md:text-sm tracking-[0.2em] text-[#E5C17B] uppercase"
          >
            Bhinneka Tunggal Ika · Uji Kemanusiaan
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
