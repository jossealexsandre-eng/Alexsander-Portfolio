import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe, Instagram, MapPin, X } from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  MotionValue,
} from 'motion/react';
import { Project, StudioClientSite } from '../types';
import { PROJECTS, STUDIO_799HI_LOGO, STUDIO_799HI_SITES } from '../data/portfolioData';
import { RealGlassSurface } from './ui/RealGlassSurface';

interface SelectedWorkProps {
  onOpenCaseStudy: (project: Project) => void;
  embedded?: boolean;
}

function useIsLargeDesktop(): boolean {
  const [isLarge, setIsLarge] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsLarge(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isLarge;
}

interface HorizontalProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
  parallaxProgress?: MotionValue<number>;
  reducedMotion: boolean;
  cardClassName?: string;
}

const HorizontalProjectCard: React.FC<HorizontalProjectCardProps> = ({
  project,
  onOpenCaseStudy,
  parallaxProgress,
  reducedMotion,
  cardClassName = '',
}) => {
  const isSystemContain = project.id === 'e-tifa';
  const fallbackProgress = useSpring(0);
  const activeProgress = parallaxProgress ?? fallbackProgress;

  // Inner horizontal image parallax while the reel glides across the viewport
  const imgParallaxX = useTransform(
    activeProgress,
    [0, 1],
    reducedMotion || !parallaxProgress ? [0, 0] : isSystemContain ? [-10, 10] : [-26, 26]
  );

  return (
    <article
      id={`project-${project.id}`}
      className={`group rounded-[12px] border border-[#E3DDD3] dark:border-white/10 bg-[#FBF9F5] dark:bg-[#1C1917] hover:border-[#171412]/30 dark:hover:border-white/25 transition-colors overflow-hidden flex flex-col lg:flex-row items-stretch ${cardClassName}`}
    >
      {/* Visual Frame with Horizontal Inner Image Parallax & Real Optical Glass Lens */}
      <div className="w-full lg:w-[54%] shrink-0 relative overflow-hidden bg-[#171412] aspect-[16/10] lg:aspect-auto lg:min-h-[380px] group/img">
        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          data-cursor="OPEN ↗"
          aria-label={`Open case study for ${project.title}`}
          className="flex items-center justify-center size-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF4829]"
        >
          <motion.img
            src={project.imageUrl}
            alt={project.title}
            width={1200}
            height={750}
            style={{
              x: imgParallaxX,
              scale: reducedMotion || isSystemContain ? 1 : 1.1,
              objectPosition: project.id === '799hi-studio' ? '50% 0%' : '50% 50%',
            }}
            className={`w-full h-full will-change-transform ${
              isSystemContain ? 'object-contain p-5 sm:p-7' : 'object-cover'
            } group-hover/img:brightness-105 transition-[filter] duration-500`}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </button>

        {/* Real Optical Glass Spec Card Refracting the Sliding Parallax Photograph */}
        <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 z-20">
          <RealGlassSurface
            radius={16}
            bevel={22}
            refractionScale={34}
            tone="dark"
            className="px-4 py-3"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em]">
                  <span className="text-[#FF4829] font-semibold">NO. {project.number}</span>
                  {project.location && (
                    <span className="text-[#F6F4F0]/85 truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                      · {project.location}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-[13px] font-bold text-[#F6F4F0] tracking-tight truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)]">
                  {project.subtitle}
                </p>
              </div>

              <span className="shrink-0 flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#F6F4F0]/95">
                {project.year && <span className="hidden sm:inline opacity-80">{project.year}</span>}
                <ArrowUpRight className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
              </span>
            </div>
          </RealGlassSurface>
        </div>
      </div>

      {/* Editorial Narrative & Actions */}
      <div className="w-full lg:w-[46%] min-w-0 p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono tracking-[0.18em] text-[#FF4829] uppercase font-medium truncate">
              {project.category}
            </span>
            {project.year && (
              <span className="text-xs font-mono text-[#77716E] dark:text-[#A8A29E] shrink-0">
                {project.year}
              </span>
            )}
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-[#171412] dark:text-[#F6F4F0] uppercase tracking-tight leading-none">
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              data-cursor="OPEN ↗"
              className="text-left hover:text-[#FF4829] transition-colors cursor-pointer focus:outline-none focus-visible:underline"
            >
              {project.title}
            </button>
          </h3>

          <p className="text-[11px] text-[#77716E] dark:text-[#A8A29E] font-mono uppercase tracking-wider">
            {project.subtitle}
          </p>

          <p className="text-sm text-[#77716E] dark:text-[#A8A29E] leading-relaxed line-clamp-4">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="text-[11px] font-mono px-2.5 py-0.5 rounded-[4px] bg-[#EFE9DF] dark:bg-white/10 text-[#171412] dark:text-[#F6F4F0]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Action Row */}
        <div className="pt-4 border-t border-[#E3DDD3] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            id={`btn-open-case-${project.id}`}
            onClick={() => onOpenCaseStudy(project)}
            data-cursor="OPEN ↗"
            className="inline-flex items-center gap-2.5 min-h-[44px] pl-4 pr-1.5 py-1.5 rounded-full border border-[#171412]/30 dark:border-white/20 text-xs font-semibold tracking-[0.1em] uppercase text-[#171412] dark:text-[#F6F4F0] hover:bg-[#171412] hover:text-[#F6F4F0] dark:hover:bg-[#F6F4F0] dark:hover:text-[#171412] transition-colors cursor-pointer group/btn focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
          >
            <span>{project.isInDevelopment ? 'View Project' : 'View Case Study'}</span>
            <span className="w-8 h-8 rounded-full bg-[#FF4829] text-[#F6F4F0] grid place-items-center transition-transform group-hover/btn:scale-105">
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>

          {(project.instagramUrl || project.mapsUrl || project.liveUrl) && (
            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono text-[#77716E] dark:text-[#A8A29E] hover:text-[#FF4829] px-3 py-1 rounded-full bg-[#EFE9DF]/70 dark:bg-white/5 border border-[#E3DDD3] dark:border-white/10 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
                  <span className="hidden sm:inline">{project.liveLabel ?? 'Live'}</span>
                </a>
              )}
              {project.instagramUrl && (
                <a
                  href={project.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono text-[#77716E] dark:text-[#A8A29E] hover:text-[#FF4829] px-3 py-1 rounded-full bg-[#EFE9DF]/70 dark:bg-white/5 border border-[#E3DDD3] dark:border-white/10 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">@hello.easteria</span>
                </a>
              )}
              {project.mapsUrl && (
                <a
                  href={project.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono text-[#77716E] dark:text-[#A8A29E] hover:text-[#FF4829] px-3 py-1 rounded-full bg-[#EFE9DF]/70 dark:bg-white/5 border border-[#E3DDD3] dark:border-white/10 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
                  <span className="hidden sm:inline">Maps</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

/**
 * Desktop Sticky Vertical-to-Horizontal Scroll Showcase (lg+ & motion enabled)
 */
const DesktopStickyHorizontalWork: React.FC<SelectedWorkProps> = ({
  onOpenCaseStudy,
  embedded = false,
}) => {
  const outerTrackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [maxTravel, setMaxTravel] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const measureTravel = useCallback(() => {
    const viewport = viewportRef.current;
    const rail = railRef.current;
    if (!viewport || !rail) return;
    setMaxTravel(Math.max(0, rail.scrollWidth - viewport.clientWidth));
  }, []);

  useEffect(() => {
    measureTravel();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureTravel) : null;
    if (ro) {
      if (viewportRef.current) ro.observe(viewportRef.current);
      if (railRef.current) ro.observe(railRef.current);
    }
    window.addEventListener('resize', measureTravel);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measureTravel);
    };
  }, [measureTravel]);

  const { scrollYProgress } = useScroll({
    target: outerTrackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.35,
  });

  const railX = useTransform(smoothProgress, [0, 1], [0, -maxTravel]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const nextIdx = Math.min(
      PROJECTS.length - 1,
      Math.max(0, Math.round(latest * (PROJECTS.length - 1)))
    );
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const scrollToProjectIndex = useCallback((idx: number) => {
    const outer = outerTrackRef.current;
    if (!outer) return;
    const clamped = Math.min(PROJECTS.length - 1, Math.max(0, idx));
    const rect = outer.getBoundingClientRect();
    const sectionStart = window.scrollY + rect.top;
    const scrollableDistance = Math.max(1, outer.offsetHeight - window.innerHeight);
    const ratio = PROJECTS.length > 1 ? clamped / (PROJECTS.length - 1) : 0;
    window.scrollTo({
      top: sectionStart + scrollableDistance * ratio,
      behavior: 'smooth',
    });
  }, []);

  return (
    <div
      ref={outerTrackRef}
      className="relative"
      style={{ height: `${Math.max(240, PROJECTS.length * 76)}vh` }}
    >
      <div className="sticky top-0 min-h-[100svh] flex flex-col justify-center overflow-x-clip pt-20 pb-8">
        <div className="max-w-7xl w-full mx-auto px-6 md:px-12 flex flex-col gap-6">
          {/* Editorial Header + Interactive Project Jump Controls */}
          <div className="flex items-end justify-between gap-6 pb-4 border-b border-[#E3DDD3] dark:border-white/10">
            <div className="space-y-1">
              <span className="text-[11px] font-mono tracking-[0.22em] text-[#FF4829] uppercase font-medium block">
                {embedded ? 'SELECTED WORK · HORIZONTAL REEL' : '06 / SELECTED WORK'}
              </span>
              {embedded ? (
                <p className="text-xl xl:text-2xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.025em] uppercase leading-none">
                  Flagship Case Studies
                </p>
              ) : (
                <h2 className="text-3xl xl:text-4xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.03em] uppercase leading-none">
                  Selected Work
                </h2>
              )}
            </div>

            {/* Clickable Project Index Tabs */}
            <div
              className="flex items-center gap-1.5 p-1 rounded-full bg-[#EFE9DF] dark:bg-[#1C1917] border border-[#E3DDD3] dark:border-white/10"
              role="tablist"
              aria-label="Jump to selected project"
            >
              {PROJECTS.map((proj, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => scrollToProjectIndex(idx)}
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-[11px] font-mono tracking-[0.12em] uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] whitespace-nowrap ${
                      isActive
                        ? 'bg-[#171412] dark:bg-[#F6F4F0] text-[#F6F4F0] dark:text-[#171412] font-semibold'
                        : 'text-[#77716E] dark:text-[#A8A29E] hover:text-[#171412] dark:hover:text-[#F6F4F0]'
                    }`}
                  >
                    {proj.number} · {proj.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal Filmstrip Viewport */}
          <div ref={viewportRef} className="w-full overflow-hidden">
            <motion.div
              ref={railRef}
              style={{ x: railX }}
              className="flex gap-8 w-max will-change-transform py-1"
            >
              {PROJECTS.map((project) => (
                <HorizontalProjectCard
                  key={project.id}
                  project={project}
                  onOpenCaseStudy={onOpenCaseStudy}
                  parallaxProgress={smoothProgress}
                  reducedMotion={false}
                  cardClassName="w-[min(860px,calc(100vw-8rem))] shrink-0"
                />
              ))}
            </motion.div>
          </div>

          {/* Bottom Live Scrub Progress Rail */}
          <div className="flex items-center gap-4 pt-1">
            <span className="text-xs font-mono font-semibold tracking-[0.16em] text-[#171412] dark:text-[#F6F4F0] shrink-0">
              {String(activeIndex + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
            </span>

            <div className="relative flex-1 h-[2px] rounded-full bg-[#E3DDD3] dark:bg-white/12 overflow-hidden">
              <motion.div
                style={{ scaleX: smoothProgress }}
                className="absolute inset-0 bg-[#FF4829] origin-left will-change-transform"
              />
            </div>

            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#77716E] dark:text-[#A8A29E] shrink-0">
              Scroll Down to Slide →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Mobile / Tablet & Reduced-Motion Native Horizontal Snap-Scroll Showcase
 */
const SnapHorizontalWork: React.FC<SelectedWorkProps & { reducedMotion: boolean }> = ({
  onOpenCaseStudy,
  reducedMotion,
  embedded = false,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollRatio, setScrollRatio] = useState(0);

  const syncScroll = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0;
    setScrollRatio(ratio);
    const idx = Math.min(
      PROJECTS.length - 1,
      Math.max(0, Math.round(ratio * (PROJECTS.length - 1)))
    );
    setActiveIndex(idx);
  }, []);

  const scrollToCard = (idx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.min(PROJECTS.length - 1, Math.max(0, idx));
    const child = el.children[clamped] as HTMLElement | undefined;
    if (!child) return;
    el.scrollTo({
      left: child.offsetLeft,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className={embedded ? 'pt-2 pb-8' : 'pt-14 md:pt-20 pb-8'}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-6">
        {/* Header */}
        {embedded ? (
          <div className="flex items-center justify-between gap-4">
            <span className="text-[11px] font-mono tracking-[0.2em] text-[#FF4829] uppercase font-medium">
              Flagship Case Studies · Swipe →
            </span>
            <span className="text-xs font-mono tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E] shrink-0">
              {String(activeIndex + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E3DDD3] dark:border-white/10">
            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-[0.22em] text-[#FF4829] uppercase font-medium block">
                06 / SELECTED WORK
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.03em] uppercase leading-none">
                Selected Work
              </h2>
              <p className="text-sm text-[#77716E] dark:text-[#A8A29E] max-w-md">
                Digital systems, brand campaigns, and studio client websites built across engineering and visual storytelling.
              </p>
            </div>

            <span className="text-xs font-mono tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E] self-start sm:self-end shrink-0">
              {String(activeIndex + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
          </div>
        )}

        {/* Native Touch Horizontal Snap Reel */}
        <div
          ref={scrollerRef}
          onScroll={syncScroll}
          tabIndex={0}
          aria-label="Selected projects horizontal reel"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              scrollToCard(activeIndex + 1);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              scrollToCard(activeIndex - 1);
            }
          }}
          className="relative flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded-[12px]"
        >
          {PROJECTS.map((project) => (
            <HorizontalProjectCard
              key={project.id}
              project={project}
              onOpenCaseStudy={onOpenCaseStudy}
              reducedMotion={reducedMotion}
              cardClassName="w-[86vw] sm:w-[74vw] max-w-[680px] shrink-0 snap-start"
            />
          ))}
        </div>

        {/* Progress Rail & Jump Buttons */}
        <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 h-[2px] rounded-full bg-[#E3DDD3] dark:bg-white/12 overflow-hidden">
            <div
              className="h-full bg-[#FF4829] rounded-full transition-all duration-150"
              style={{
                width: `${Math.max(Math.round(100 / PROJECTS.length), Math.round(scrollRatio * 100))}%`,
              }}
            />
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {PROJECTS.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => scrollToCard(idx)}
                aria-label={`Jump to ${proj.title}`}
                aria-current={idx === activeIndex ? 'true' : undefined}
                className={`min-w-[44px] min-h-[44px] px-2.5 rounded-full text-[11px] font-mono transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] ${
                  idx === activeIndex
                    ? 'bg-[#171412] dark:bg-[#F6F4F0] text-[#F6F4F0] dark:text-[#171412] font-semibold'
                    : 'text-[#77716E] dark:text-[#A8A29E] hover:text-[#FF4829]'
                }`}
              >
                {proj.number}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 799Hi Creatives Client Archive: Clean Buttonless Horizontal Showcase Strip inside Selected Work
 */
const StudioClientShowcaseStrip: React.FC<{
  sites: StudioClientSite[];
  reducedMotion: boolean;
}> = ({ sites, reducedMotion }) => {
  const stripSectionRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [activeCard, setActiveCard] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: stripSectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.35,
  });

  const railDriftX = useTransform(smoothProgress, [0, 1], reducedMotion ? [0, 0] : [20, -20]);

  const syncMetrics = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0;
    setScrollRatio(ratio);
    setActiveCard(Math.min(sites.length, Math.max(1, Math.round(ratio * (sites.length - 1)) + 1)));
  }, [sites.length]);

  useEffect(() => {
    syncMetrics();
    const el = scrollerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(syncMetrics);
    ro.observe(el);
    return () => ro.disconnect();
  }, [syncMetrics]);

  useEffect(() => {
    if (lightboxIndex === null) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      else if (e.key === 'ArrowRight') setLightboxIndex((p) => (p !== null ? (p + 1) % sites.length : null));
      else if (e.key === 'ArrowLeft') setLightboxIndex((p) => (p !== null ? (p - 1 + sites.length) % sites.length : null));
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex, sites.length]);

  const activeSite = lightboxIndex !== null ? sites[lightboxIndex] : null;

  return (
    <div id="studio-archive" ref={stripSectionRef} className="pt-8 pb-16 md:pt-12 md:pb-22 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-5">
        <div className="pt-8 border-t border-[#E3DDD3] dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3.5">
            <img
              src={STUDIO_799HI_LOGO}
              alt="799Hi Creatives Logo"
              width={112}
              height={24}
              className="h-6 w-auto object-contain"
            />
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#77716E] dark:text-[#A8A29E]">
              {sites.length} Shipped Client Websites
            </span>
            <a
              href="https://799hi.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors"
            >
              <span>799hi.vercel.app</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <span className="text-[11px] font-mono tracking-[0.16em] uppercase text-[#77716E] dark:text-[#A8A29E]">
            {String(activeCard).padStart(2, '0')} / {String(sites.length).padStart(2, '0')}
          </span>
        </div>

        {/* Clean Horizontal Scrollable Showcase Strip */}
        <div className="overflow-hidden -mx-1 px-1">
          <motion.div style={{ x: railDriftX }} className="will-change-transform">
            <div
              ref={scrollerRef}
              onScroll={syncMetrics}
              tabIndex={0}
              aria-label="799Hi Creatives shipped websites horizontal gallery"
              onKeyDown={(e) => {
                const el = scrollerRef.current;
                if (!el) return;
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  el.scrollBy({ left: 320, behavior: reducedMotion ? 'auto' : 'smooth' });
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  el.scrollBy({ left: -320, behavior: reducedMotion ? 'auto' : 'smooth' });
                }
              }}
              className="flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded-[10px]"
            >
              {sites.map((site, idx) => (
                <figure
                  key={site.id}
                  className="w-[78vw] max-w-[330px] sm:w-[300px] md:w-[320px] shrink-0 snap-start space-y-2.5"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    data-cursor="VIEW"
                    aria-label={`Inspect ${site.label}`}
                    className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[#E3DDD3] dark:border-white/10 bg-[#171412] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
                  >
                    <img
                      src={site.src}
                      alt={site.label}
                      width={640}
                      height={400}
                      style={{ objectPosition: site.objectPosition ?? '50% 0%' }}
                      className="size-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      loading="lazy"
                    />
                    <span className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#171412]/80 text-[#F6F4F0] text-[10px] font-mono tracking-[0.14em] uppercase border border-white/15">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </button>

                  <figcaption className="flex items-start justify-between gap-2 px-0.5">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#171412] dark:text-[#F6F4F0] truncate">
                        {site.label}
                      </p>
                      <p className="text-[11px] font-mono text-[#77716E] dark:text-[#A8A29E] truncate">
                        {site.role}
                      </p>
                    </div>
                    <a
                      href={site.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 min-h-[32px] px-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors shrink-0"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Live Horizontal Scrub Progress Rail */}
        <div className="flex items-center gap-3 pt-0.5">
          <div className="relative flex-1 h-[2px] rounded-full bg-[#E3DDD3] dark:bg-white/12 overflow-hidden">
            <div
              className="h-full bg-[#FF4829] rounded-full transition-all duration-150"
              style={{ width: `${Math.max(14, Math.round(scrollRatio * 100))}%` }}
            />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E] shrink-0">
            Swipe / Scroll →
          </span>
        </div>
      </div>

      {/* Fullscreen Preview Lightbox for 799Hi Client Websites */}
      <AnimatePresence>
        {lightboxIndex !== null && activeSite && (
          <motion.div
            id="studio-site-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#171412]/96 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8 text-[#F6F4F0] select-none"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="flex items-center justify-between pb-4 border-b border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center space-x-3">
                <span className="text-[11px] font-mono tracking-widest text-[#FF4829] uppercase font-semibold">
                  799HI CREATIVES · SHIPPED WEBSITES
                </span>
                <span className="text-xs font-mono text-white/60">
                  {lightboxIndex + 1} / {sites.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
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
                onClick={() => setLightboxIndex((lightboxIndex - 1 + sites.length) % sites.length)}
                className="absolute left-2 sm:left-6 z-10 w-11 h-11 grid place-items-center rounded-full bg-[#171412]/70 hover:bg-[#FF4829] text-white border border-white/20 transition-colors cursor-pointer"
                aria-label="Previous client website"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.img
                key={activeSite.id}
                src={activeSite.src}
                alt={activeSite.label}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-[6px] border border-white/10 shadow-2xl"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % sites.length)}
                className="absolute right-2 sm:right-6 z-10 w-11 h-11 grid place-items-center rounded-full bg-[#171412]/70 hover:bg-[#FF4829] text-white border border-white/20 transition-colors cursor-pointer"
                aria-label="Next client website"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h4 className="text-base font-bold tracking-tight text-white mb-0.5">
                  {activeSite.label}
                </h4>
                <p className="text-white/70 max-w-2xl leading-relaxed">{activeSite.caption}</p>
              </div>
              <a
                href={activeSite.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-[#FF4829] hover:bg-[#F6F4F0] text-[#F6F4F0] hover:text-[#171412] text-[11px] font-mono uppercase tracking-[0.14em] font-semibold transition-colors shrink-0"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const SelectedWork: React.FC<SelectedWorkProps> = ({
  onOpenCaseStudy,
  embedded = false,
}) => {
  const isLargeDesktop = useIsLargeDesktop();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const useStickyScroll = isLargeDesktop && !prefersReducedMotion;
  const Wrapper = embedded ? 'div' : 'section';

  return (
    <Wrapper
      id={embedded ? undefined : 'work'}
      className={embedded ? '' : 'bg-[#F6F4F0] dark:bg-[#141210] transition-colors duration-300'}
    >
      {useStickyScroll ? (
        <DesktopStickyHorizontalWork embedded={embedded} onOpenCaseStudy={onOpenCaseStudy} />
      ) : (
        <SnapHorizontalWork
          embedded={embedded}
          onOpenCaseStudy={onOpenCaseStudy}
          reducedMotion={prefersReducedMotion}
        />
      )}

      {/* 799Hi Creatives Client Websites Strip: Consolidated in Selected Work */}
      <StudioClientShowcaseStrip
        sites={STUDIO_799HI_SITES}
        reducedMotion={prefersReducedMotion}
      />
    </Wrapper>
  );
};
