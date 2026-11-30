import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { ChevronLeft, ChevronRight, X, Maximize2, Pause, Play } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import actionPlanSolo from '../assets/action-plan-solo.jpg';
import actionPlanTeam from '../assets/action-plan-team.jpg';
import badmintonCert from '../assets/badminton-cert.jpg';
import badmintonJump from '../assets/badminton-jump.jpg';
import badmintonAction from '../assets/badminton-action.jpg';

interface AchievementGroup {
  id: string;
  number: string;
  badge: string;
  place: string;
  title: string;
  org: string;
  year: string;
  description: string;
  focus: string;
}

interface AchievementSlide {
  id: string;
  groupIndex: number;
  src: string;
  alt: string;
  caption: string;
  objectPosition: string;
}

const ACHIEVEMENT_GROUPS: AchievementGroup[] = [
  {
    id: 'action-plan',
    number: '01',
    badge: 'National Academic Competition',
    place: '1st Place',
    title: 'Action Plan Competition',
    org: 'Maranatha Christian University · UKDW Yogyakarta',
    year: '2025',
    description:
      'Won 1st Best Action Plan representing Maranatha Christian University at UKDW Yogyakarta, leading content strategy, narrative direction, and the project website.',
    focus: 'Content Planning · Web Development · Creative Direction',
  },
  {
    id: 'badminton',
    number: '02',
    badge: 'University Sports Championship',
    place: '3rd Place',
    title: "Men's Doubles Badminton",
    org: 'POM Maranatha · Bandung',
    year: '2025',
    description:
      "Secured 3rd Place (2nd Runner Up) in Men's Doubles Badminton at POM Maranatha 2025, representing the faculty in inter-faculty competition.",
    focus: 'Badminton · Doubles Category · POM Maranatha',
  },
];

const SLIDES: AchievementSlide[] = [
  {
    id: 'action-plan-solo',
    groupIndex: 0,
    src: actionPlanSolo,
    alt: '1st Best Action Plan award at UKDW Yogyakarta',
    caption: '1st Best Action Plan · Kelompok 1',
    objectPosition: '50% 66%',
  },
  {
    id: 'action-plan-team',
    groupIndex: 0,
    src: actionPlanTeam,
    alt: 'Maranatha team on stage at UKDW Action Plan Competition',
    caption: 'Maranatha Delegation · Stage Recognition',
    objectPosition: '50% 45%',
  },
  {
    id: 'badminton-cert',
    groupIndex: 1,
    src: badmintonCert,
    alt: 'Badminton League 2nd Runner Up trophy and certificate',
    caption: 'Trophy & Certificate · 2nd Runner Up',
    objectPosition: '50% 72%',
  },
  {
    id: 'badminton-jump',
    groupIndex: 1,
    src: badmintonJump,
    alt: 'Badminton jump smash during POM Maranatha 2025',
    caption: 'Jump Smash · Match Highlight',
    objectPosition: '50% 56%',
  },
  {
    id: 'badminton-action',
    groupIndex: 1,
    src: badmintonAction,
    alt: 'Badminton rally in action at POM Maranatha 2025',
    caption: 'Court Rally · Men’s Doubles',
    objectPosition: '50% 54%',
  },
];

const AUTOPLAY_MS = 3000;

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

export const Achievement: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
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

  // Counter-parallax depth between left details and right showcase stage on desktop
  const detailsY = useTransform(
    smoothProgress,
    [0, 1],
    isDesktop && !prefersReducedMotion ? [-14, 14] : [0, 0]
  );
  const stageY = useTransform(
    smoothProgress,
    [0, 1],
    isDesktop && !prefersReducedMotion ? [28, -24] : [0, 0]
  );
  const innerPhotoY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : isDesktop ? [-18, 18] : [-8, 8]
  );

  const currentSlide = SLIDES[activeIndex];
  const currentGroup = ACHIEVEMENT_GROUPS[currentSlide.groupIndex];
  const autoplayActive = !isPaused && !lightboxOpen && !prefersReducedMotion;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const selectGroup = (groupIdx: number) => {
    const firstSlideOfGroup = SLIDES.findIndex((s) => s.groupIndex === groupIdx);
    if (firstSlideOfGroup !== -1) {
      setActiveIndex(firstSlideOfGroup);
    }
  };

  useEffect(() => {
    if (!autoplayActive) return;
    const timer = window.setInterval(goNext, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [autoplayActive, goNext]);

  useEffect(() => {
    if (!lightboxOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxOpen, goNext, goPrev]);

  return (
    <section
      ref={sectionRef}
      id="achievement"
      className="py-14 md:py-22 bg-[#EFE9DF] dark:bg-[#1B1816] transition-colors duration-300 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          number="05"
          label="ACHIEVEMENT"
          title="Achievement"
          description="Academic recognition and inter-faculty sports highlights."
          align="between"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Clean Synchronized Editorial Details + Group Switcher */}
          <motion.div
            style={{ y: detailsY }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8 will-change-transform"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentGroup.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em]">
                  <span className="text-[#FF4829] font-medium">{currentGroup.badge}</span>
                  <span className="text-[#77716E] dark:text-[#A8A29E]">{currentGroup.year}</span>
                </div>

                <div>
                  <h3 className="text-4xl sm:text-5xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.03em] uppercase leading-none">
                    {currentGroup.place}
                  </h3>
                  <p className="mt-2 text-lg sm:text-xl font-bold text-[#171412] dark:text-[#F6F4F0] tracking-tight">
                    {currentGroup.title}
                  </p>
                </div>

                <p className="text-xs font-mono text-[#77716E] dark:text-[#A8A29E]">
                  {currentGroup.org}
                </p>

                <p className="text-sm sm:text-[15px] text-[#77716E] dark:text-[#A8A29E] leading-relaxed">
                  {currentGroup.description}
                </p>

                <p className="pt-1 text-[11px] font-mono tracking-[0.12em] uppercase text-[#171412]/75 dark:text-[#F6F4F0]/70">
                  {currentGroup.focus}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Minimal Achievement Switcher Tabs */}
            <div className="pt-6 border-t border-[#E3DDD3] dark:border-white/10 space-y-2.5">
              {ACHIEVEMENT_GROUPS.map((group, idx) => {
                const isSelected = currentSlide.groupIndex === idx;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => selectGroup(idx)}
                    aria-pressed={isSelected}
                    className={`w-full min-h-[44px] text-left py-2.5 px-3.5 rounded-[8px] flex items-center justify-between gap-3 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] ${
                      isSelected
                        ? 'bg-[#FBF9F5] dark:bg-[#1C1917] border border-[#E3DDD3] dark:border-white/12'
                        : 'border border-transparent hover:bg-[#FBF9F5]/60 dark:hover:bg-white/5 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span
                        className={`text-[11px] font-mono font-medium ${
                          isSelected ? 'text-[#FF4829]' : 'text-[#77716E] dark:text-[#A8A29E]'
                        }`}
                      >
                        {group.number}
                      </span>
                      <span className="text-sm font-bold text-[#171412] dark:text-[#F6F4F0] truncate">
                        {group.place} · {group.title}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-[#77716E] dark:text-[#A8A29E] shrink-0">
                      {group.year}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Parallax Showcase Frame + Accessible Controls */}
          <motion.div
            style={{ y: stageY }}
            className="lg:col-span-7 space-y-3 will-change-transform"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] border border-[#E3DDD3] dark:border-white/10 bg-[#171412] group">
              <AnimatePresence initial={false}>
                <motion.div
                  key={currentSlide.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { x: '-100%' }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { x: '0%' }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 size-full will-change-transform"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    data-cursor="VIEW"
                    aria-label={`View ${currentSlide.caption} full size`}
                    className="relative block size-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF4829]"
                  >
                    <motion.img
                      src={currentSlide.src}
                      alt={currentSlide.alt}
                      width={1200}
                      height={900}
                      style={{
                        objectPosition: currentSlide.objectPosition,
                        y: innerPhotoY,
                        scale: prefersReducedMotion ? 1 : 1.07,
                      }}
                      className="size-full object-cover will-change-transform"
                      loading="eager"
                    />
                  </button>
                </motion.div>
              </AnimatePresence>

              {/* Subtle Top-Right Zoom Hint */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open fullscreen preview"
                className="absolute top-3.5 right-3.5 z-20 w-11 h-11 rounded-full bg-[#171412]/70 hover:bg-[#FF4829] text-[#F6F4F0] backdrop-blur-xs grid place-items-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
              >
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Minimal 5-Segment Progress Rail + Accessible Pause/Prev/Next Controls (R-39) */}
            <div className="flex items-center gap-3">
              <div className="flex-1 grid grid-cols-5 gap-2">
                {SLIDES.map((slide, idx) => {
                  const isCurrent = idx === activeIndex;
                  const isPast = idx < activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                      className="group/bar py-3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
                    >
                      <span className="relative block h-1 rounded-full bg-[#E3DDD3] dark:bg-white/15 overflow-hidden">
                        {isPast && <span className="absolute inset-0 bg-[#FF4829]/55" />}
                        {isCurrent && (
                          <motion.span
                            key={`${slide.id}-${autoplayActive ? 'play' : 'pause'}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: autoplayActive ? AUTOPLAY_MS / 1000 : 0.25,
                              ease: 'linear',
                            }}
                            className="absolute inset-0 bg-[#FF4829] origin-left"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-pressed={isPaused}
                  aria-label={isPaused ? 'Resume achievement slideshow' : 'Pause achievement slideshow'}
                  className="w-11 h-11 rounded-full border border-[#E3DDD3] dark:border-white/15 bg-[#FBF9F5] dark:bg-[#1C1917] text-[#171412] dark:text-[#F6F4F0] hover:border-[#FF4829] hover:text-[#FF4829] grid place-items-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
                >
                  {isPaused ? (
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  ) : (
                    <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous achievement slide"
                  className="w-11 h-11 rounded-full border border-[#E3DDD3] dark:border-white/15 bg-[#FBF9F5] dark:bg-[#1C1917] text-[#171412] dark:text-[#F6F4F0] hover:border-[#FF4829] hover:text-[#FF4829] grid place-items-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next achievement slide"
                  className="w-11 h-11 rounded-full border border-[#E3DDD3] dark:border-white/15 bg-[#FBF9F5] dark:bg-[#1C1917] text-[#171412] dark:text-[#F6F4F0] hover:border-[#FF4829] hover:text-[#FF4829] grid place-items-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Uncropped Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#171412]/96 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8 text-[#F6F4F0] select-none"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="flex items-center justify-between pb-4 border-b border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center space-x-3">
                <span className="text-[11px] font-mono tracking-widest text-[#FF4829] uppercase font-semibold">
                  {currentGroup.place} · {currentGroup.title}
                </span>
                <span className="text-xs font-mono text-white/60">
                  {activeIndex + 1} / {SLIDES.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="w-11 h-11 grid place-items-center text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-2 sm:left-6 z-10 w-11 h-11 grid place-items-center rounded-full bg-[#171412]/70 hover:bg-[#FF4829] text-white border border-white/20 transition-colors cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.img
                key={currentSlide.id}
                src={currentSlide.src}
                alt={currentSlide.alt}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="max-h-[78vh] w-auto max-w-full object-contain rounded-[6px] border border-white/10 shadow-2xl"
              />

              <button
                type="button"
                onClick={goNext}
                className="absolute right-2 sm:right-6 z-10 w-11 h-11 grid place-items-center rounded-full bg-[#171412]/70 hover:bg-[#FF4829] text-white border border-white/20 transition-colors cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-sm font-semibold text-white">{currentSlide.caption}</p>
              <p className="text-[11px] font-mono text-white/55">{currentGroup.org}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
