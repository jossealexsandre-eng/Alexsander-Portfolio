import React, { useState, useEffect, useLayoutEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'motion/react';

interface GlobalIntroSplashProps {
  onOpen: () => void;
}

const INTRO_HOLD_MS = 2500;
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const GlobalIntroSplash: React.FC<GlobalIntroSplashProps> = ({ onOpen }) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [opening, setOpening] = useState(false);
  const [done, setDone] = useState(prefersReducedMotion);
  const [percent, setPercent] = useState(0);
  const openedRef = useRef(false);
  const wipeId = useId();
  const clipId = useId();

  // Remove the HTML boot curtain on the exact paint frame React mounts this splash
  useLayoutEffect(() => {
    const boot = document.getElementById('boot-curtain');
    if (boot) boot.remove();
  }, []);

  // If reduced motion is requested, open immediately
  useEffect(() => {
    if (!prefersReducedMotion) return;
    if (!openedRef.current) {
      openedRef.current = true;
      onOpen();
    }
    setDone(true);
  }, [prefersReducedMotion, onOpen]);

  // Smooth 00 -> 100 counter & 2.5s hold before curtain lifts
  useEffect(() => {
    if (prefersReducedMotion || done) return;

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / INTRO_HOLD_MS);
      setPercent(Math.round(ratio * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!openedRef.current) {
        openedRef.current = true;
        setOpening(true);
        onOpen();
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, done, onOpen]);

  // Lock page scroll strictly during the 2.5s intro, unlock as curtain lifts
  useEffect(() => {
    if (done || opening) {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      return;
    }

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [done, opening]);

  if (done || typeof document === 'undefined') return null;

  return createPortal(
    <motion.div
      id="global-intro-splash"
      aria-hidden="true"
      initial={{ y: '0%' }}
      animate={opening ? { y: '-100%' } : { y: '0%' }}
      transition={{ duration: 0.85, ease: CURTAIN_EASE }}
      onAnimationComplete={() => {
        if (opening) setDone(true);
      }}
      className={`fixed inset-0 z-[99999] flex h-[100dvh] w-full flex-col justify-between bg-[#171412] text-[#F6F4F0] select-none will-change-transform ${
        opening ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Top Editorial Bar */}
      <div className="flex items-center justify-between px-6 sm:px-10 pt-6 sm:pt-8">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
          className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono font-medium tracking-[0.2em] uppercase text-[#F6F4F0]/75"
        >
          <span>Creative Tech</span>
          <span className="text-[#FF4829]">/</span>
          <span>Visual Storyteller</span>
        </motion.p>

        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT }}
          className="hidden sm:inline-block text-[11px] font-mono tracking-[0.2em] uppercase text-[#F6F4F0]/55"
        >
          Bandung · Biak
        </motion.span>
      </div>

      {/* Center Signature Outline & Flood Reveal */}
      <motion.div
        animate={opening ? { opacity: 0.35, scale: 0.94, y: -24 } : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: CURTAIN_EASE }}
        className="flex flex-col items-center justify-center px-6"
      >
        <svg
          viewBox="0 15 1000 430"
          className="w-[88vw] max-w-[680px] h-auto overflow-visible"
        >
          <defs>
            <clipPath id={wipeId}>
              <motion.rect
                x={0}
                y={0}
                width={1000}
                height={460}
                style={{ originX: 0 }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.08, duration: 1.05, ease: EASE_OUT }}
              />
            </clipPath>
            <clipPath id={clipId}>
              <motion.circle
                cx={0}
                cy={230}
                r={70}
                initial={{ x: -240, scale: 1 }}
                animate={{ x: 500, scale: 11.2 }}
                transition={{ delay: 0.95, duration: 1.1, ease: CURTAIN_EASE }}
              />
            </clipPath>
          </defs>

          {/* Outline Trace Pass */}
          <g
            clipPath={`url(#${wipeId})`}
            textAnchor="middle"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900 }}
          >
            <text
              x={500}
              y={252}
              fontSize={300}
              letterSpacing="0.02em"
              fill="none"
              stroke="#FF4829"
              strokeWidth={5}
            >
              ALEX
            </text>
            <text
              x={500}
              y={424}
              fontSize={196}
              letterSpacing="0.02em"
              fill="none"
              stroke="#F6F4F0"
              strokeWidth={4}
            >
              JOSSE
            </text>
          </g>

          {/* Solid Ink Flood Pass */}
          <g
            clipPath={`url(#${clipId})`}
            textAnchor="middle"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900 }}
          >
            <text x={500} y={252} fontSize={300} letterSpacing="0.02em" fill="#FF4829">
              ALEX
            </text>
            <text x={500} y={424} fontSize={196} letterSpacing="0.02em" fill="#F6F4F0">
              JOSSE
            </text>
          </g>
        </svg>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.72, y: 0 }}
          transition={{ delay: 1.45, duration: 0.65, ease: EASE_OUT }}
          className="mt-5 text-[10px] sm:text-[11px] font-mono tracking-[0.3em] uppercase text-[#F6F4F0]"
        >
          Portfolio 2026
        </motion.p>
      </motion.div>

      {/* Bottom 2.5s Progress Hairline & Counter */}
      <div className="px-6 sm:px-10 pb-7 sm:pb-9 space-y-2.5">
        <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.2em] uppercase text-[#F6F4F0]/55">
          <span>Opening Portfolio</span>
          <span className="tabular-nums text-[#FF4829] font-medium">
            {String(percent).padStart(2, '0')}%
          </span>
        </div>
        <div className="h-[1.5px] w-full bg-[#F6F4F0]/12 overflow-hidden rounded-full">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: INTRO_HOLD_MS / 1000, ease: 'linear' }}
            className="h-full w-full bg-[#FF4829] origin-left"
          />
        </div>
      </div>
    </motion.div>,
    document.body
  );
};
