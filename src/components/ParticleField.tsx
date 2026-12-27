import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface ParticleFieldProps {
  colors: string[];
  seedKey: string;
  reducedMotion?: boolean;
}

interface ParticleSpec {
  id: number;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  colorIndex: number;
  baseOpacity: number;
}

function createSeededRandom(seedStr: string): () => number {
  let seed = 2166136261;
  for (let i = 0; i < seedStr.length; i += 1) {
    seed ^= seedStr.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  return () => {
    seed += 0x6d2b79f5;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PARTICLE_COUNT = 25;

/**
 * Ambient 25-particle background field tuned to each Nusantara world palette,
 * honoring reduced-motion preferences cleanly.
 */
export function ParticleField({
  colors,
  seedKey,
  reducedMotion = false,
}: ParticleFieldProps) {
  const particles = useMemo<ParticleSpec[]>(() => {
    const rand = createSeededRandom(seedKey);
    return Array.from({ length: PARTICLE_COUNT }, (_, index) => ({
      id: index,
      size: 2 + rand() * 4,
      x: 4 + rand() * 92,
      y: 6 + rand() * 88,
      duration: 15 + rand() * 15,
      delay: rand() * 6,
      driftX: (rand() - 0.5) * 44,
      driftY: -(20 + rand() * 45),
      colorIndex: Math.floor(rand() * colors.length),
      baseOpacity: 0.25 + rand() * 0.45,
    }));
  }, [colors.length, seedKey]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {particles.map((particle) => {
        const color = colors[particle.colorIndex % colors.length];
        if (reducedMotion) {
          return (
            <span
              key={particle.id}
              className="absolute rounded-full"
              style={{
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                backgroundColor: color,
                opacity: particle.baseOpacity * 0.65,
              }}
            />
          );
        }

        return (
          <motion.span
            key={particle.id}
            className="absolute rounded-full will-change-transform"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              backgroundColor: color,
              boxShadow: `0 0 ${particle.size * 2.5}px ${color}`,
            }}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0.8 }}
            animate={{
              opacity: [
                particle.baseOpacity * 0.4,
                particle.baseOpacity,
                particle.baseOpacity * 0.3,
              ],
              x: [0, particle.driftX, particle.driftX * -0.4, 0],
              y: [0, particle.driftY, particle.driftY * 0.5, 0],
              scale: [0.85, 1.15, 0.9, 0.85],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        );
      })}
    </div>
  );
}
