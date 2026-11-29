import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../context/ThemeContext';

export const CustomCursor: React.FC = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [inEliasHero, setInEliasHero] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    const mediaFine = window.matchMedia('(pointer: fine)');
    const mediaReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!mediaFine.matches || mediaReduced.matches) {
      return;
    }

    setIsEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handlePointerMove = (e: PointerEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Yield to Elias hero's native InkCursor inside the hero
      if (target.closest('[data-slot="elias"]')) {
        setInEliasHero(true);
        return;
      }
      setInEliasHero(false);

      const cursorTarget = target.closest('[data-cursor]');
      if (cursorTarget) {
        const text = cursorTarget.getAttribute('data-cursor');
        setCursorText(text || null);
        setIsHovered(true);
      } else {
        setCursorText(null);
        const isClickable = target.closest('a, button, [role="button"], input, textarea, select');
        setIsHovered(!!isClickable);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;

    const render = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0) translate(-50%, -50%)`;
      }

      ringPos.current.x = lerp(ringPos.current.x, mousePos.current.x, 0.18);
      ringPos.current.y = lerp(ringPos.current.y, mousePos.current.y, 0.18);

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      animationFrameId.current = requestAnimationFrame(render);
    };

    animationFrameId.current = requestAnimationFrame(render);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  if (!isEnabled) return null;

  const showCursor = isVisible && !inEliasHero;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Vermilion Ink Lead Dot (consistent with Hero InkCursor) */}
      <div
        ref={dotRef}
        style={{ opacity: showCursor && !cursorText ? 1 : 0 }}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-[#FF4829] ring-2 ring-[#F6F4F0] dark:ring-[#141210] transition-opacity duration-200 pointer-events-none"
      />

      {/* Trailing Ring / Contextual Pill */}
      <div
        ref={ringRef}
        style={{ opacity: showCursor ? 1 : 0 }}
        className="fixed top-0 left-0 transition-opacity duration-200 pointer-events-none flex items-center justify-center"
      >
        <AnimatePresence mode="wait">
          {cursorText ? (
            <motion.div
              key="badge"
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.65, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#FF4829] text-[#F6F4F0] px-3.5 py-1.5 rounded-full shadow-md whitespace-nowrap"
            >
              <span className="text-[10px] font-mono font-semibold tracking-[0.18em] uppercase select-none">
                {cursorText}
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="ring"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{
                scale: isHovered ? 1.45 : 1,
                opacity: isHovered ? 0.9 : 0.4,
                borderColor: isHovered
                  ? '#FF4829'
                  : isDark
                    ? 'rgba(246, 244, 240, 0.35)'
                    : 'rgba(23, 20, 18, 0.35)',
              }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-8 h-8 rounded-full border-[1.5px]"
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
