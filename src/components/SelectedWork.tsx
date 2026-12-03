import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ArrowUpRight, Globe, Instagram, MapPin } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  MotionValue,
} from 'motion/react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';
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
      className={`group relative rounded-[18px] border border-[#171412]/15 dark:border-white/15 bg-[#141210] overflow-hidden flex flex-col lg:flex-row items-stretch shadow-[0_18px_44px_rgba(23,20,18,0.16)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)] ${cardClassName}`}
    >
      {/* Full-Bleed Ambient Moving Artwork Backdrop so the Acrylic Glass Description Refracts Real Project Color */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.img
          src={project.imageUrl}
          alt=""
          width={1200}
          height={750}
          style={{
            x: imgParallaxX,
            scale: 1.24,
            objectPosition: project.id === '799hi-studio' ? '50% 10%' : '50% 50%',
          }}
          className="w-full h-full object-cover blur-2xl opacity-55 saturate-150 will-change-transform"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#141210]/40 via-[#141210]/45 to-[#141210]/70" />
      </div>

      {/* Left Column: Crisp Visual Showcase with Horizontal Parallax & Matching Acrylic Spec Pill */}
      <div className="relative z-10 w-full lg:w-[53%] shrink-0 overflow-hidden aspect-[16/10] lg:aspect-auto lg:min-h-[400px] group/img">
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
              scale: reducedMotion || isSystemContain ? 1 : 1.09,
              objectPosition:
                project.id === '799hi-studio' ||
                project.id === 'godspeed-fashion' ||
                project.id === 'cleanly-laundry'
                  ? '50% 0%'
                  : '50% 50%',
            }}
            className={`w-full h-full will-change-transform ${isSystemContain
                ? 'object-contain p-5 sm:p-7 pb-18 sm:pb-20 drop-shadow-[0_14px_30px_rgba(0,0,0,0.45)]'
                : 'object-cover'
              } group-hover/img:brightness-105 transition-[filter] duration-500`}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </button>

        {/* Matching Acrylic Real Glass Meta Pill on the Visual Frame */}
        <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 z-20">
          <RealGlassSurface
            radius={14}
            bevel={20}
            refractionScale={30}
            tone="dark"
            variant="acrylic"
            className="px-4 py-2.5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em]">
                <span className="text-[#FF4829] font-semibold shrink-0">NO. {project.number}</span>
                {project.location && (
                  <span className="text-[#F6F4F0]/90 truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                    · {project.location}
                  </span>
                )}
              </div>

              <span className="shrink-0 flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#F6F4F0]/95">
                {project.year && <span className="opacity-85">{project.year}</span>}
                <ArrowUpRight className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
              </span>
            </div>
          </RealGlassSurface>
        </div>
      </div>

      {/* Right Column: Matching Frosted Acrylic Real Glass Description Card */}
      <div className="relative z-10 w-full lg:w-[47%] min-w-0 p-3 sm:p-4 flex">
        <RealGlassSurface
          radius={14}
          bevel={22}
          refractionScale={26}
          tone="dark"
          variant="acrylic"
          className="w-full p-5 sm:p-6 lg:p-7"
          contentClassName="h-full flex flex-col justify-between gap-5"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono tracking-[0.18em] text-[#FF4829] uppercase font-medium truncate">
                {project.category}
              </span>
              {project.year && (
                <span className="text-xs font-mono text-[#F6F4F0]/70 shrink-0">
                  {project.year}
                </span>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-[#F6F4F0] uppercase tracking-tight leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
              <button
                type="button"
                onClick={() => onOpenCaseStudy(project)}
                data-cursor="OPEN ↗"
                className="text-left hover:text-[#FF4829] transition-colors cursor-pointer focus:outline-none focus-visible:underline"
              >
                {project.title}
              </button>
            </h3>

            <p className="text-[11px] text-[#F6F4F0]/75 font-mono uppercase tracking-wider">
              {project.subtitle}
            </p>

            <p className="text-sm text-[#F6F4F0]/82 leading-relaxed line-clamp-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-mono px-2.5 py-0.5 rounded-[5px] bg-white/10 border border-white/15 text-[#F6F4F0]/95"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              id={`btn-open-case-${project.id}`}
              onClick={() => onOpenCaseStudy(project)}
              data-cursor="OPEN ↗"
              className="inline-flex items-center gap-2.5 min-h-[44px] pl-4 pr-1.5 py-1.5 rounded-full border border-white/30 bg-white/8 text-xs font-semibold tracking-[0.1em] uppercase text-[#F6F4F0] hover:bg-[#F6F4F0] hover:text-[#171412] transition-colors cursor-pointer group/btn focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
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
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono text-[#F6F4F0]/85 hover:text-[#FF4829] px-3 py-1 rounded-full bg-white/8 border border-white/18 transition-colors"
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
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono text-[#F6F4F0]/85 hover:text-[#FF4829] px-3 py-1 rounded-full bg-white/8 border border-white/18 transition-colors"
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
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono text-[#F6F4F0]/85 hover:text-[#FF4829] px-3 py-1 rounded-full bg-white/8 border border-white/18 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
                    <span className="hidden sm:inline">Maps</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </RealGlassSurface>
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
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [maxTravel, setMaxTravel] = useState(0);
  const [stickyHeight, setStickyHeight] = useState(520);
  const [activeIndex, setActiveIndex] = useState(0);

  const rawProgress = useMotionValue(0);
  const topOffset = embedded ? 80 : 64;

  const updateScrollProgress = useCallback(() => {
    const outer = outerTrackRef.current;
    const sticky = stickyRef.current;
    if (!outer || !sticky) return;
    const stickyH = sticky.offsetHeight;
    const scrollable = Math.max(1, outer.offsetHeight - stickyH);
    const scrolled = topOffset - outer.getBoundingClientRect().top;
    const clamped = Math.min(1, Math.max(0, scrolled / scrollable));
    rawProgress.set(clamped);
  }, [rawProgress, topOffset]);

  const measureTravel = useCallback(() => {
    const viewport = viewportRef.current;
    const rail = railRef.current;
    const sticky = stickyRef.current;
    if (viewport && rail) {
      setMaxTravel(Math.max(0, rail.scrollWidth - viewport.clientWidth));
    }
    if (sticky && sticky.offsetHeight > 0) {
      setStickyHeight(sticky.offsetHeight);
    }
    updateScrollProgress();
  }, [updateScrollProgress]);

  useEffect(() => {
    measureTravel();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureTravel) : null;
    if (ro) {
      if (viewportRef.current) ro.observe(viewportRef.current);
      if (railRef.current) ro.observe(railRef.current);
      if (stickyRef.current) ro.observe(stickyRef.current);
    }
    window.addEventListener('resize', measureTravel);
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measureTravel);
      window.removeEventListener('scroll', updateScrollProgress);
    };
  }, [measureTravel, updateScrollProgress]);

  const smoothProgress = useSpring(rawProgress, {
    stiffness: 120,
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

  const scrollToProjectIndex = useCallback(
    (idx: number) => {
      const outer = outerTrackRef.current;
      const sticky = stickyRef.current;
      if (!outer || !sticky) return;
      const clamped = Math.min(PROJECTS.length - 1, Math.max(0, idx));
      const rect = outer.getBoundingClientRect();
      const sectionStart = window.scrollY + rect.top - topOffset;
      const scrollableDistance = Math.max(1, outer.offsetHeight - sticky.offsetHeight);
      const ratio = PROJECTS.length > 1 ? clamped / (PROJECTS.length - 1) : 0;
      window.scrollTo({
        top: sectionStart + scrollableDistance * ratio,
        behavior: 'smooth',
      });
    },
    [topOffset]
  );

  // Exact track height: natural sticky content height + proportional horizontal scrub distance
  const trackHeightPx = Math.round(stickyHeight + Math.max(520, maxTravel * 0.68));

  return (
    <div
      ref={outerTrackRef}
      className="relative"
      style={{ height: `${trackHeightPx}px` }}
    >
      <div
        ref={stickyRef}
        className={
          embedded
            ? 'sticky top-20 overflow-x-clip pt-3 pb-10 md:pb-14'
            : 'sticky top-16 overflow-x-clip pt-8 pb-12'
        }
      >
        <div className="max-w-7xl w-full mx-auto px-6 md:px-12 flex flex-col gap-5">
          {/* Editorial Header + Interactive Project Jump Controls */}
          <div
            className={`flex items-center justify-between gap-6 ${embedded ? 'pb-1' : 'pb-4 border-b border-[#E3DDD3] dark:border-white/10'
              }`}
          >
            <div>
              {embedded ? (
                <p className="text-lg xl:text-xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.025em] uppercase leading-none">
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
              className="flex flex-wrap items-center justify-end gap-1 p-1 rounded-full bg-[#EFE9DF] dark:bg-[#1C1917] border border-[#E3DDD3] dark:border-white/10"
              role="tablist"
              aria-label="Jump to selected project"
            >
              {PROJECTS.map((proj, idx) => {
                const isActive = idx === activeIndex;
                const shortLabel = proj.id === '799hi-studio' ? '799HI' : proj.title;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => scrollToProjectIndex(idx)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-full text-[11px] font-mono tracking-[0.11em] uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] whitespace-nowrap ${isActive
                        ? 'bg-[#171412] dark:bg-[#F6F4F0] text-[#F6F4F0] dark:text-[#171412] font-semibold'
                        : 'text-[#77716E] dark:text-[#A8A29E] hover:text-[#171412] dark:hover:text-[#F6F4F0]'
                      }`}
                  >
                    {proj.number} · {shortLabel}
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
    <div className={embedded ? 'pt-2 pb-14 md:pb-18' : 'pt-14 md:pt-20 pb-14'}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-6">
        {/* Header */}
        {embedded ? (
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-bold uppercase tracking-tight text-[#171412] dark:text-[#F6F4F0]">
              Flagship Case Studies
            </p>
            <span className="text-xs font-mono tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E] shrink-0">
              {String(activeIndex + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E3DDD3] dark:border-white/10">
            <div className="space-y-2">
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
                className={`min-w-[44px] min-h-[44px] px-2.5 rounded-full text-[11px] font-mono transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] ${idx === activeIndex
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
    </Wrapper>
  );
};
