import { type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FlappingGaruda } from './FlappingGaruda';

interface GarudaMonument3DProps {
  reducedMotion?: boolean;
  scrollProgress?: number; // 0 to 1 across Awakening scroll sections
  fallbackImagePath?: string;
  fallbackImageAlt?: string;
}

const MAX_TILT_DEG = 10;

/**
 * Interactive 3D relief monument for the Garuda Pancasila emblem.
 * Uses GPU-composited preserve-3d depth planes, counter-rotating orbital
 * astrolabe rings, pointer-tracking tilt & dynamic highlight, and smooth
 * scroll-linked parallax, razor sharp on both desktop and Android displays.
 */
export function GarudaMonument3D({
  reducedMotion = false,
  scrollProgress = 0,
  fallbackImagePath = '/images/garuda-emblem.webp',
  fallbackImageAlt = 'Lambang Negara Garuda Pancasila',
}: GarudaMonument3DProps) {
  const stageRef = useRef<HTMLElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawScroll = useMotionValue(scrollProgress);

  const springConfig = { stiffness: 165, damping: 22, mass: 0.65 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const smoothScroll = useSpring(rawScroll, { stiffness: 120, damping: 26, mass: 0.5 });

  // Scroll-linked 3D depth choreography
  const emblemY = useTransform(smoothScroll, [0, 0.35, 1], [0, -16, -26]);
  const emblemScale = useTransform(smoothScroll, [0, 0.35, 1], [1, 0.96, 0.93]);
  const compassRotate = useTransform(smoothScroll, [0, 1], [0, 36]);
  const outerRingRotate = useTransform(smoothScroll, [0, 1], [0, -24]);

  useEffect(() => {
    rawScroll.set(Math.max(0, Math.min(1, scrollProgress)));
  }, [rawScroll, scrollProgress]);

  useEffect(() => {
    if (reducedMotion) {
      rawRotateX.set(0);
      rawRotateY.set(0);
    }
  }, [rawRotateX, rawRotateY, reducedMotion]);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;

    const clampedX = Math.max(-1, Math.min(1, normX * 2));
    const clampedY = Math.max(-1, Math.min(1, normY * 2));

    rawRotateY.set(clampedX * MAX_TILT_DEG);
    rawRotateX.set(-clampedY * MAX_TILT_DEG);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    if (reducedMotion) return;
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const flapMode = reducedMotion ? 'static' : hovered ? 'active' : 'ambient';

  return (
    <figure
      ref={stageRef}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') setHovered(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => {
        if (!reducedMotion) setHovered((h) => !h);
      }}
      aria-label="Relief 3D interaktif Lambang Negara Garuda Pancasila"
      style={{ perspective: '1200px' }}
      className="relative w-full max-w-[248px] sm:max-w-[340px] lg:max-w-[540px] aspect-square mx-auto flex items-center justify-center select-none m-0 cursor-pointer"
    >
      <motion.div
        style={
          reducedMotion
            ? { transformStyle: 'preserve-3d' }
            : {
                rotateX,
                rotateY,
                y: emblemY,
                scale: emblemScale,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative w-full h-full flex items-center justify-center will-change-transform"
      >
        {/* Backmost 3D plane: Subtle warm radial gold aura */}
        <div
          aria-hidden="true"
          style={{
            transform: 'translateZ(-46px)',
            background:
              'radial-gradient(circle, rgba(229,193,123,0.22) 0%, rgba(185,138,52,0.06) 46%, rgba(249,248,245,0) 72%)',
          }}
          className="absolute inset-0 rounded-full pointer-events-none"
        />

        {/* Back plane: Hairline cartographic compass ring */}
        <motion.div
          aria-hidden="true"
          style={
            reducedMotion
              ? { transform: 'translateZ(-30px)' }
              : {
                  rotate: compassRotate,
                  z: -30,
                }
          }
          className="absolute inset-0 sm:inset-1 flex items-center justify-center pointer-events-none"
        >
          <svg
            viewBox="0 0 400 400"
            className="w-full h-full text-[#161616]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="200" cy="200" r="192" stroke="currentColor" strokeOpacity="0.10" strokeWidth="0.9" />
            <circle
              cx="200"
              cy="200"
              r="168"
              stroke="#8F6B24"
              strokeOpacity="0.34"
              strokeWidth="0.95"
              strokeDasharray="2 6"
            />
            <circle cx="200" cy="200" r="138" stroke="currentColor" strokeOpacity="0.08" strokeWidth="0.75" />
            <line x1="200" y1="4" x2="200" y2="20" stroke="#8F6B24" strokeOpacity="0.55" strokeWidth="1.2" />
            <line x1="200" y1="380" x2="200" y2="396" stroke="#8F6B24" strokeOpacity="0.55" strokeWidth="1.2" />
            <line x1="4" y1="200" x2="20" y2="200" stroke="#8F6B24" strokeOpacity="0.55" strokeWidth="1.2" />
            <line x1="380" y1="200" x2="396" y2="200" stroke="#8F6B24" strokeOpacity="0.55" strokeWidth="1.2" />
            <line x1="60" y1="60" x2="72" y2="72" stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.9" />
            <line x1="340" y1="60" x2="328" y2="72" stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.9" />
            <line x1="60" y1="340" x2="72" y2="328" stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.9" />
            <line x1="340" y1="340" x2="328" y2="328" stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.9" />
          </svg>
        </motion.div>

        {/* Subtle tilted 3D orbital ellipse ring */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ rotateZ: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            style={{
              rotateX: 66,
              z: -6,
              rotate: outerRingRotate,
              transformStyle: 'preserve-3d',
            }}
            className="absolute w-[92%] h-[92%] rounded-full border border-[#8F6B24]/30 pointer-events-none"
          >
            <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#B98A34] shadow-[0_0_8px_rgba(185,138,52,0.8)]" />
          </motion.div>
        )}

        {/* Sculpted parchment medallion disc behind emblem */}
        <div
          aria-hidden="true"
          style={{
            transform: 'translateZ(-14px)',
            boxShadow:
              '0 22px 50px rgba(22,22,22,0.08), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(143,107,36,0.12)',
          }}
          className="absolute w-[78%] h-[78%] rounded-full bg-gradient-to-b from-[#FFFFFF] via-[#FBF9F4] to-[#F3EDE0] border border-[#8F6B24]/18 pointer-events-none"
        />

        {/* Front plane: High-resolution 3D sculpted Garuda Pancasila */}
        <div
          style={{ transform: 'translateZ(28px)' }}
          className="relative z-10 flex items-center justify-center w-[84%] sm:w-[86%] pointer-events-none"
        >
          <FlappingGaruda
            src={fallbackImagePath}
            alt={fallbackImageAlt}
            mode={flapMode}
            fetchPriority="high"
            className="w-full max-w-[440px] lg:max-w-[490px]"
            imgClassName="drop-shadow-[0_24px_38px_rgba(22,22,22,0.20)]"
          />
        </div>
      </motion.div>
    </figure>
  );
}
