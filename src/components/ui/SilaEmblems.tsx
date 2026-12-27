/**
 * Delicate architectural SVG emblems representing the five principles of Pancasila.
 * Crafted in hairline Swiss-Nusantara strokes matching GarudaMonument3D's compass rings.
 */
export function SilaEmblem({
  silaNumber,
  className = 'w-9 h-9',
}: {
  silaNumber: 1 | 2 | 3 | 4 | 5;
  className?: string;
}) {
  switch (silaNumber) {
    case 1:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <polygon
            points="24,6 28.9,17.4 41.2,18.6 31.8,26.8 34.6,39 24,32.5 13.4,39 16.2,26.8 6.8,18.6 19.1,17.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24.5" r="2.2" fill="currentColor" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="15.5" width="17" height="17" rx="4.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="24" y="15.5" width="17" height="17" rx="4.5" stroke="currentColor" strokeWidth="1.5" />
          <line x1="20" y1="24" x2="28" y2="24" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 41V22.5M18 41h12M11 24c0-7.5 5.8-14.5 13-14.5S37 16.5 37 24c0 3.4-2.6 6-6 6H17c-3.4 0-6-2.6-6-6Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M18 30v7M30 30v7" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M10.5 13c-1.5 6 1.5 11.5 7.5 13l2.2 11h7.6L30 26c6-1.5 9-7 7.5-13-2.2 3.8-6 6-10.5 6h-6c-4.5 0-8.3-2.2-10.5-6Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20.5" cy="24" r="1.4" fill="currentColor" />
          <circle cx="27.5" cy="24" r="1.4" fill="currentColor" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M16.5 39c-4.5-7.5-4.5-19.5 1.5-28.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M15 16.5l-4.5-2.2M15 23.2l-5-2.2M15.8 30l-4.5-1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M31.5 39c4.5-7.5 4.5-19.5-1.5-28.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="33" cy="16.5" r="2.4" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="33.8" cy="24" r="2.4" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="32.2" cy="31.5" r="2.4" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
  }
}
