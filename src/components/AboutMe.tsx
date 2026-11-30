import React, { useState, useRef, useEffect } from 'react';
import { Download, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { SectionHeader } from './SectionHeader';
import { RealGlassSurface } from './ui/RealGlassSurface';
import alexAboutPortrait from '../assets/alex-about-portrait.jpg';

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isDesktop;
}

export const AboutMe: React.FC = () => {
  const [showFullBio, setShowFullBio] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const isDesktop = useIsDesktop();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.35,
  });

  // Outer portrait card glides slightly slower than narrative on desktop; flat on mobile
  const frameY = useTransform(
    smoothProgress,
    [0, 1],
    isDesktop && !prefersReducedMotion ? [26, -26] : [0, 0]
  );

  // Inner photograph glides inside its clipped matte frame (window-frame parallax)
  const imageY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : isDesktop ? [-34, 34] : [-14, 14]
  );
  const imageScale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [1.14, 1.08, 1.13]
  );

  // Narrative column drifts softly in counter-cadence on desktop
  const narrativeY = useTransform(
    smoothProgress,
    [0, 1],
    isDesktop && !prefersReducedMotion ? [-14, 16] : [0, 0]
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-14 md:py-22 bg-[#F2ECE2] dark:bg-[#141210] transition-colors duration-300 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader number="02" label="ABOUT" title="A little about me." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Clipped Editorial Portrait with Window-Frame Scroll Parallax */}
          <motion.div
            style={{ y: frameY }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 will-change-transform"
          >
            <div
              data-cursor="VIEW"
              className="relative aspect-[4/5] max-h-[500px] w-full overflow-hidden rounded-[10px] border border-[#E3DDD3] dark:border-white/10 bg-[#EFE9DF] dark:bg-[#1C1917] group"
            >
              <motion.img
                src={alexAboutPortrait}
                alt="Alexsander Josse Sulistio"
                width={800}
                height={1000}
                style={{ y: imageY, scale: imageScale }}
                className="w-full h-full object-cover object-center will-change-transform"
                loading="lazy"
              />

              {/* Real Optical Glass Card Floating Over Moving Parallax Portrait */}
              <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 z-20">
                <RealGlassSurface
                  radius={14}
                  bevel={20}
                  refractionScale={30}
                  tone="dark"
                  className="pointer-events-auto px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF4829] font-semibold">
                        02 / Portrait
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-[#F6F4F0] tracking-tight truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                        Alexsander Josse
                      </p>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#F6F4F0]/90 shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
                      Biak · Bandung
                    </span>
                  </div>
                </RealGlassSurface>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Balanced Editorial Narrative, Key Facts & CV Actions */}
          <motion.div
            style={{ y: narrativeY }}
            className="lg:col-span-7 space-y-6 will-change-transform"
          >
            <div className="space-y-4">
              <p className="text-xl sm:text-2xl font-bold text-[#171412] dark:text-[#F6F4F0] leading-[1.35] tracking-[-0.015em]">
                Hi, I'm Alexsander Josse, an Informatics Engineering student at Maranatha Christian University based in Bandung, originally from Biak, Papua.
              </p>

              <p className="text-sm sm:text-base text-[#77716E] dark:text-[#A8A29E] leading-relaxed">
                My engineering background grounds me in web development, information systems, and relational databases, while seven years behind the camera drives how I shape visual storytelling, events, sports media, and brand content.
              </p>

              <AnimatePresence initial={false}>
                {showFullBio && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden space-y-4 text-sm sm:text-base text-[#77716E] dark:text-[#A8A29E] leading-relaxed"
                  >
                    <p>
                      I enjoy working across disciplines because technology and creativity sharpen each other. Software feels clearer when shaped with visual sensibility, and visual stories travel farther when backed by digital structure.
                    </p>
                    <p>
                      Whether shipping client websites at 799Hi Creatives, building a fisheries system in Biak, leading UKOR Maranatha, or capturing a quiet frame, I focus on turning ideas into work that lasts.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setShowFullBio((prev) => !prev)}
                aria-expanded={showFullBio}
                className="inline-flex items-center gap-1.5 min-h-[44px] py-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
              >
                <span>{showFullBio ? 'Tampilkan Lebih Ringkas' : 'Baca Selengkapnya'}</span>
                {showFullBio ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Clean Hairline Key Facts (No Boxy Card Clutter) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y border-[#E3DDD3] dark:border-white/10">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FF4829] font-medium block">
                  Education
                </span>
                <p className="text-sm sm:text-base font-bold text-[#171412] dark:text-[#F6F4F0] tracking-tight">
                  Maranatha Christian University
                </p>
                <p className="text-xs font-mono text-[#77716E] dark:text-[#A8A29E]">
                  Informatics Engineering · Present
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FF4829] font-medium block">
                  Origin &amp; Base
                </span>
                <p className="text-sm sm:text-base font-bold text-[#171412] dark:text-[#F6F4F0] tracking-tight">
                  Biak, Papua · Bandung
                </p>
                <p className="text-xs font-mono text-[#77716E] dark:text-[#A8A29E]">
                  Web Engineering · Visual Media
                </p>
              </div>
            </div>

            {/* Clean Inline CV Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                id="about-download-cv-btn"
                href="/CV_Alexsander_Josse_Sulistio.pdf"
                download="CV_Alexsander_Josse_Sulistio.pdf"
                data-cursor="DOWNLOAD"
                className="inline-flex items-center gap-2.5 min-h-[44px] px-6 py-3 rounded-full bg-[#171412] dark:bg-[#F6F4F0] hover:bg-[#FF4829] dark:hover:bg-[#FF4829] text-[#F6F4F0] dark:text-[#171412] dark:hover:text-[#F6F4F0] text-xs font-semibold tracking-[0.14em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>

              <a
                href="/CV_Alexsander_Josse_Sulistio.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-3 rounded-full border border-[#171412]/25 dark:border-white/20 hover:border-[#FF4829] text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] dark:hover:text-[#FF4829] text-xs font-semibold tracking-[0.14em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
              >
                <span>Preview CV</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
