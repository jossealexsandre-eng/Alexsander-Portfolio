import React from 'react';
import { useTheme } from '../context/ThemeContext';

interface WaveDividerProps {
  /** Upper section background color (Light Mode) */
  fromLight: string;
  /** Lower section background color (Light Mode) */
  toLight: string;
  /** Upper section background color (Dark Mode) */
  fromDark: string;
  /** Lower section background color (Dark Mode) */
  toDark: string;
  /** Optional mobile-only upper color override (e.g., mobile Hero dark dock) */
  mobileFromLight?: string;
  mobileFromDark?: string;
  /** Flip flow direction for gentle visual variety across sections */
  reverse?: boolean;
  /** Render as an upper-filled flowing wave overlapping a full-bleed media section below */
  overlayTop?: boolean;
  /** Render as a lower-filled flowing wave overlapping the bottom edge of full-bleed media above */
  overlayBottom?: boolean;
  /** Compact editorial wave height */
  className?: string;
}

const FRONT_WAVE_PATH =
  'M0,44 C180,14 540,14 720,44 C900,74 1260,74 1440,44 C1620,14 1980,14 2160,44 C2340,74 2700,74 2880,44 L2880,80 L0,80 Z';

const FRONT_TOP_WAVE_PATH =
  'M0,0 L2880,0 L2880,44 C2700,74 2340,74 2160,44 C1980,14 1620,14 1440,44 C1260,74 900,74 720,44 C540,14 180,14 0,44 Z';

const FRONT_CREST_PATH =
  'M0,44 C180,14 540,14 720,44 C900,74 1260,74 1440,44 C1620,14 1980,14 2160,44 C2340,74 2700,74 2880,44';

const BACK_WAVE_PATH =
  'M0,50 C200,76 520,76 720,50 C920,22 1240,22 1440,50 C1640,76 1960,76 2160,50 C2360,22 2680,22 2880,50 L2880,80 L0,80 Z';

const BACK_TOP_WAVE_PATH =
  'M0,0 L2880,0 L2880,50 C2680,22 2360,22 2160,50 C1960,76 1640,76 1440,50 C1240,22 920,22 720,50 C520,76 200,76 0,50 Z';

export const WaveDivider: React.FC<WaveDividerProps> = ({
  fromLight,
  toLight,
  fromDark,
  toDark,
  mobileFromLight,
  mobileFromDark,
  reverse = false,
  overlayTop = false,
  overlayBottom = false,
  className = '',
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const fromColor = isDark ? fromDark : fromLight;
  const toColor = isDark ? toDark : toLight;
  const mobileFrom = isDark ? (mobileFromDark ?? fromDark) : (mobileFromLight ?? fromLight);
  const crestStroke = isDark ? 'rgba(246, 244, 240, 0.12)' : 'rgba(23, 20, 18, 0.08)';

  if (overlayTop) {
    return (
      <div
        aria-hidden="true"
        className={`relative z-20 w-full h-10 sm:h-12 md:h-14 overflow-hidden leading-none pointer-events-none select-none -mt-px -mb-10 sm:-mb-12 md:-mb-14 ${className}`}
      >
        {/* Back Translucent Upper Wave */}
        <svg
          viewBox="0 0 2880 80"
          preserveAspectRatio="none"
          className={`wave-layer ${reverse ? 'wave-drift-left-slow' : 'wave-drift-right-slow'}`}
          style={{ opacity: isDark ? 0.45 : 0.52 }}
        >
          <path d={BACK_TOP_WAVE_PATH} fill={fromColor} />
        </svg>

        {/* Front Solid Upper Wave Carving Smoothly Over Full-Bleed Media */}
        <svg
          viewBox="0 0 2880 80"
          preserveAspectRatio="none"
          className={`wave-layer ${reverse ? 'wave-drift-right' : 'wave-drift-left'}`}
        >
          <path d={FRONT_TOP_WAVE_PATH} fill={fromColor} />
          <path
            d={FRONT_CREST_PATH}
            fill="none"
            stroke={crestStroke}
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    );
  }

  if (overlayBottom) {
    return (
      <div
        aria-hidden="true"
        className={`relative z-20 w-full h-10 sm:h-12 md:h-14 overflow-hidden leading-none pointer-events-none select-none -mt-10 sm:-mt-12 md:-mt-14 -mb-px ${className}`}
      >
        {/* Back Translucent Lower Wave */}
        <svg
          viewBox="0 0 2880 80"
          preserveAspectRatio="none"
          className={`wave-layer ${reverse ? 'wave-drift-left-slow' : 'wave-drift-right-slow'}`}
          style={{ opacity: isDark ? 0.45 : 0.52 }}
        >
          <path d={BACK_WAVE_PATH} fill={toColor} />
        </svg>

        {/* Front Solid Lower Wave Rising Smoothly Over Full-Bleed Media */}
        <svg
          viewBox="0 0 2880 80"
          preserveAspectRatio="none"
          className={`wave-layer ${reverse ? 'wave-drift-right' : 'wave-drift-left'}`}
        >
          <path d={FRONT_WAVE_PATH} fill={toColor} />
          <path
            d={FRONT_CREST_PATH}
            fill="none"
            stroke={crestStroke}
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative w-full h-9 sm:h-11 md:h-14 overflow-hidden leading-none pointer-events-none select-none -my-px transition-colors duration-300 ${className}`}
      style={{ backgroundColor: fromColor }}
    >
      {/* Mobile-only upper background override when mobile Hero ends with dark dock */}
      {(mobileFromLight || mobileFromDark) && (
        <div
          className="md:hidden absolute inset-0"
          style={{ backgroundColor: mobileFrom }}
        />
      )}

      {/* Back Translucent Depth Wave */}
      <svg
        viewBox="0 0 2880 80"
        preserveAspectRatio="none"
        className={`wave-layer ${reverse ? 'wave-drift-left-slow' : 'wave-drift-right-slow'}`}
        style={{ opacity: isDark ? 0.42 : 0.48 }}
      >
        <path d={BACK_WAVE_PATH} fill={toColor} />
      </svg>

      {/* Front Solid Primary Wave + Subtle Hairline Crest */}
      <svg
        viewBox="0 0 2880 80"
        preserveAspectRatio="none"
        className={`wave-layer ${reverse ? 'wave-drift-right' : 'wave-drift-left'}`}
      >
        <path d={FRONT_WAVE_PATH} fill={toColor} />
        <path
          d={FRONT_CREST_PATH}
          fill="none"
          stroke={crestStroke}
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};
