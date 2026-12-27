import { motion } from 'framer-motion';

export type GarudaFlapMode = 'intro' | 'ambient' | 'active' | 'static';

interface FlappingGarudaProps {
  src?: string;
  alt?: string;
  mode?: GarudaFlapMode;
  className?: string;
  imgClassName?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
}

/**
 * Unified 3D metallic relief emblem for Garuda Pancasila.
 * Replaces the previous 2D polygon clip-path slicing (which tore shoulder edges)
 * with a razor-sharp, single-mesh emblem featuring:
 *  - Multi-layer Z-axis bronze/gold extrusion depth
 *  - Silhouette-masked dynamic specular light sweep
 *  - Smooth GPU-composited 3D breathing, entry pivot, and active tilt response
 */
export function FlappingGaruda({
  src = '/images/garuda-emblem.webp',
  alt = 'Lambang Negara Garuda Pancasila',
  mode = 'ambient',
  className = '',
  imgClassName = '',
  fetchPriority = 'auto',
}: FlappingGarudaProps) {
  const isStatic = mode === 'static';

  const emblemMotion =
    mode === 'intro'
      ? {
          rotateY: [-22, 6, -3, 0],
          rotateX: [12, -2, 1, 0],
          scale: [0.84, 1.03, 1, 1],
          y: [18, -6, 0, 0],
        }
      : mode === 'active'
        ? {
            y: [0, -7, 0],
            scale: [1, 1.035, 1],
            rotateZ: [0, -0.6, 0.6, 0],
          }
        : mode === 'ambient'
          ? {
              y: [0, -5, 0],
              rotateY: [-3.5, 3.5, -3.5],
              rotateX: [1.5, -1.5, 1.5],
            }
          : {};

  const emblemTransition =
    mode === 'intro'
      ? { duration: 1.45, ease: [0.16, 1, 0.3, 1] as const }
      : mode === 'active'
        ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' as const }
        : { duration: 6.4, repeat: Infinity, ease: 'easeInOut' as const };

  // Subtle metallic extrusion layers along Z axis (only visible during 3D tilt/rotation)
  const extrusionLayers = [
    { z: -6, opacity: 0.42, filter: 'brightness(0.45) sepia(0.85) hue-rotate(-8deg) saturate(1.4)' },
    { z: -12, opacity: 0.28, filter: 'brightness(0.32) sepia(0.95) hue-rotate(-10deg) saturate(1.2)' },
  ];

  const sheenDuration = mode === 'intro' ? 1.5 : mode === 'active' ? 2.4 : 5.2;

  return (
    <div
      style={{ perspective: '1200px' }}
      className={`relative aspect-[431/464] select-none ${className}`}
    >
      {/* Intrinsic aspect-ratio sizer */}
      <img
        src={src}
        alt={alt}
        width={862}
        height={928}
        fetchPriority={fetchPriority}
        decoding="async"
        draggable={false}
        className="w-full h-full object-contain opacity-0 pointer-events-none"
      />

      {isStatic ? (
        <img
          src={src}
          alt=""
          aria-hidden="true"
          width={862}
          height={928}
          decoding="async"
          draggable={false}
          className={`absolute inset-0 w-full h-full object-contain ${imgClassName}`}
        />
      ) : (
        <motion.div
          animate={emblemMotion}
          transition={emblemTransition}
          style={{ transformStyle: 'preserve-3d' }}
          className={`absolute inset-0 will-change-transform ${imgClassName}`}
        >
          {/* Real 3D extruded bronze-gold backing layers */}
          {extrusionLayers.map((layer, idx) => (
            <img
              key={idx}
              src={src}
              alt=""
              aria-hidden="true"
              width={862}
              height={928}
              decoding="async"
              draggable={false}
              style={{
                transform: `translateZ(${layer.z}px)`,
                opacity: layer.opacity,
                filter: layer.filter,
              }}
              className="absolute inset-0 w-full h-full object-contain pointer-events-none"
            />
          ))}

          {/* Main high-definition authentic emblem face */}
          <img
            src={src}
            alt=""
            aria-hidden="true"
            width={862}
            height={928}
            fetchPriority={fetchPriority}
            decoding="async"
            draggable={false}
            style={{ transform: 'translateZ(0px)' }}
            className="absolute inset-0 w-full h-full object-contain pointer-events-none"
          />

          {/* Silhouette-masked specular gold light sweep */}
          <div
            aria-hidden="true"
            style={{
              transform: 'translateZ(2px)',
              WebkitMaskImage: `url(${src})`,
              maskImage: `url(${src})`,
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
                opacity: mode === 'intro' ? [0, 0.9, 0.9, 0] : [0, 0.55, 0],
              }}
              transition={{
                duration: sheenDuration,
                repeat: mode === 'intro' ? 1 : Infinity,
                repeatDelay: mode === 'intro' ? 0.1 : 1.6,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="w-[75%] h-[180%] -top-[40%] relative rotate-[24deg]"
              style={{
                background:
                  'linear-gradient(90deg, rgba(255,244,200,0) 0%, rgba(255,240,185,0.58) 46%, rgba(255,255,255,0.88) 50%, rgba(255,220,130,0.45) 55%, rgba(255,244,200,0) 100%)',
              }}
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}
