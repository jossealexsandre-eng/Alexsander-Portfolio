import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
} from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  MotionValue,
} from 'motion/react';
import { EXPERIENCES } from '../data/portfolioData';
import { ExperienceItem } from '../types';
import { SectionHeader } from './SectionHeader';
import ukorSocial from '../assets/ukor-social.jpg';
import ukorSpeech from '../assets/ukor-speech.jpg';
import ukorEvent from '../assets/ukor-event.jpg';
import ukorTeam from '../assets/ukor-team.jpg';
import ukorPodium from '../assets/ukor-podium.jpg';
import ukorSportsSpeech from '../assets/ukor-sports-speech.jpg';
import ukorCoaching from '../assets/ukor-coaching.jpg';
import ukorCampTeam from '../assets/ukor-camp-team.jpg';
import ukorTeamSelfie from '../assets/ukor-team-selfie.jpg';
import ukorLogo from '../assets/ukor-logo.png';
import etifaLogo from '../assets/etifa-logo.png';
import easteriaKedai from '../assets/easteria-kedai.jpg';
import easteriaLogo from '../assets/easteria-logo.png';
import psVictorPortrait from '../assets/ps-victor-portrait.jpg';
import psVictorForeverYoung from '../assets/ps-victor-forever-young.jpg';
import psVictorRunInGod from '../assets/ps-victor-run-in-god.jpg';
import logo799Hi from '../assets/799hi/799hi-logo.png';
import projAngelus from '../assets/799hi/project-angelus.png';
import projDuitmoo from '../assets/799hi/project-duitmoo.png';
import projWheels from '../assets/799hi/project-wheels.png';
import projYonathan from '../assets/799hi/project-yonathan.png';
import projRainer from '../assets/799hi/project-rainer.png';
import projWedding from '../assets/799hi/project-wedding.png';
import projAlexsander from '../assets/799hi/project-alexsander.png';

interface GalleryPhoto {
  src: string;
  label: string;
  role?: string;
  caption: string;
  objectPosition?: string;
  liveUrl?: string;
  displayUrl?: string;
}

const STUDIO_799HI_PROJECTS: GalleryPhoto[] = [
  {
    src: projAngelus,
    label: 'Matthew Filbert Angelus',
    role: 'Personal Portfolio',
    caption: 'Bilingual ID/EN academic & legal portfolio with dark mode, certificate gallery, and CV download.',
    objectPosition: '50% 0%',
    liveUrl: 'https://angelusmatthew.vercel.app/',
    displayUrl: 'angelusmatthew.vercel.app',
  },
  {
    src: projDuitmoo,
    label: 'DuitMoo Smart Budgeting',
    role: 'Custom Web App',
    caption: 'Full stack personal finance web application with automated 60/30/10 budget allocation and daily expense tracking.',
    objectPosition: '50% 0%',
    liveUrl: 'https://duitmoo-production.up.railway.app',
    displayUrl: 'duitmoo-production.up.railway.app',
  },
  {
    src: projWheels,
    label: 'Wheels Coffee Roasters',
    role: 'Cafe & Restaurant',
    caption: 'Specialty coffee and culinary website in Bandung featuring curated menu showcase and table reservation flow.',
    objectPosition: '50% 0%',
    liveUrl: 'https://wheelscompro.vercel.app/',
    displayUrl: 'wheelscompro.vercel.app',
  },
  {
    src: projYonathan,
    label: 'Yonathan Piri',
    role: 'Personal Portfolio',
    caption: 'High contrast monochrome editorial portfolio for Marketing Management highlighting career and leadership track record.',
    objectPosition: '50% 0%',
    liveUrl: 'https://yonathanpiri-portfolio.vercel.app/',
    displayUrl: 'yonathanpiri-portfolio.vercel.app',
  },
  {
    src: projRainer,
    label: 'Rainer Jackob Yawan',
    role: 'Personal Portfolio',
    caption: 'Bilingual JP/EN academic portfolio documenting Japanese literature studies and international internship in Osaka.',
    objectPosition: '50% 0%',
    liveUrl: 'https://raineryawan-portfolio.vercel.app/',
    displayUrl: 'raineryawan-portfolio.vercel.app',
  },
  {
    src: projWedding,
    label: 'Undangan Pernikahan Digital',
    role: 'Wedding Invitation',
    caption: 'Interactive digital wedding invitation featuring animated opening cover, countdown, guest RSVP, and gallery.',
    objectPosition: '50% 0%',
    liveUrl: 'https://digital-wedding-invitation-f2ei.vercel.app/',
    displayUrl: 'digital-wedding-invitation-f2ei.vercel.app',
  },
  {
    src: projAlexsander,
    label: 'Alexsander Josse',
    role: 'Personal Portfolio',
    caption: 'Editorial personal portfolio showcasing web engineering, creative direction, and photography work.',
    objectPosition: '50% 0%',
    liveUrl: 'https://alexsander-portfolio-virid.vercel.app/',
    displayUrl: 'alexsander-portfolio-virid.vercel.app',
  },
];

const PS_VICTOR_MEDIA: GalleryPhoto[] = [
  {
    src: psVictorPortrait,
    label: 'Portrait',
    role: 'Key Visual',
    caption: 'Studio portrait for Ps. Victor Waang spiritual media identity',
    objectPosition: '50% 20%',
  },
  {
    src: psVictorForeverYoung,
    label: 'Forever Young',
    role: 'Editorial Poster',
    caption: 'Forever Young sermon poster & collage typography for Ps. Victor Waang',
    objectPosition: '50% 45%',
  },
  {
    src: psVictorRunInGod,
    label: 'Run in God',
    role: 'Reel Visual',
    caption: 'Run in God short form reel cover & visual direction for Ps. Victor Waang',
    objectPosition: '50% 42%',
  },
];

const UKOR_MOMENTS: GalleryPhoto[] = [
  {
    src: ukorPodium,
    label: 'Presidential Address',
    caption: 'Official University Podium & Inauguration Address at Universitas Kristen Maranatha',
    objectPosition: 'center 55%',
  },
  {
    src: ukorSportsSpeech,
    label: 'Tournament Leadership',
    caption: 'Opening Remarks & Leadership Speech at UKOR Sports Championship',
    objectPosition: 'center 20%',
  },
  {
    src: ukorTeam,
    label: 'UKOR United',
    caption: 'Official UKOR Core Committee Studio Team Portrait',
    objectPosition: 'center center',
  },
  {
    src: ukorCoaching,
    label: 'ICONIC 2K25 Coaching',
    caption: 'Orientation, Coaching & Mentoring New Student Organization Members',
    objectPosition: 'center 22%',
  },
  {
    src: ukorCampTeam,
    label: 'ICONIC 2K25 Assembly',
    caption: 'Together as Champion, Full UKOR Committee & Organization Camp Delegation',
    objectPosition: 'center center',
  },
  {
    src: ukorTeamSelfie,
    label: 'Committee Synergy',
    caption: 'UKOR Core Committee & Leadership Team Bonding',
    objectPosition: 'center 35%',
  },
  {
    src: ukorSpeech,
    label: 'Official Representation',
    caption: 'Representing UKOR Maranatha at Institutional Forum',
    objectPosition: 'center 60%',
  },
  {
    src: ukorEvent,
    label: 'Program Directorship',
    caption: 'Official UKOR Sports Competition Organization & Operational Coordination',
    objectPosition: 'center 25%',
  },
  {
    src: ukorSocial,
    label: 'Digital Engagement',
    caption: 'Creative Direction & Social Media Content Strategy for Sports Organization',
    objectPosition: 'center 30%',
  },
];

const EASTERIA_PHOTO: GalleryPhoto[] = [
  {
    src: easteriaKedai,
    label: 'Kedai Easteria, Biak',
    caption: 'Outdoor & indoor brunch spot at Kedai Easteria · Biak, Papua (@hello.easteria)',
    objectPosition: 'center center',
  },
];

const INITIAL_EXPERIENCE_COUNT = 4;

interface LightboxState {
  eyebrow: string;
  footerNote: string;
  photos: GalleryPhoto[];
  index: number;
}

interface ParallaxPhotoFrameProps {
  photo: GalleryPhoto;
  aspectClass: string;
  colIndex: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
  indexLabel?: string;
  showCaptionBelow?: boolean;
  gentleZoom?: boolean;
  onClick: () => void;
}

const ParallaxPhotoFrame: React.FC<ParallaxPhotoFrameProps> = ({
  photo,
  aspectClass,
  colIndex,
  progress,
  reducedMotion,
  indexLabel,
  showCaptionBelow = false,
  gentleZoom = false,
  onClick,
}) => {
  const columnShift = (colIndex % 3) * 12;
  const cardY = useTransform(
    progress,
    [0, 1],
    reducedMotion ? [0, 0] : [18 + columnShift, -(12 + columnShift * 0.4)]
  );
  const imgY = useTransform(
    progress,
    [0, 1],
    reducedMotion || gentleZoom ? [0, 0] : [-12, 12]
  );

  return (
    <motion.figure style={{ y: cardY }} className="group space-y-2.5 will-change-transform">
      <button
        type="button"
        onClick={onClick}
        data-cursor="VIEW"
        className={`relative block w-full ${aspectClass} overflow-hidden rounded-[8px] border border-[#E3DDD3] dark:border-white/10 bg-[#171412] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]`}
      >
        <motion.img
          src={photo.src}
          alt={photo.label}
          style={{
            y: imgY,
            objectPosition: photo.objectPosition || 'center center',
          }}
          className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
            gentleZoom
              ? 'group-hover:scale-[1.04]'
              : 'scale-[1.09] group-hover:scale-[1.13]'
          }`}
          loading="lazy"
        />
      </button>

      {showCaptionBelow && (
        <figcaption className="flex items-start justify-between gap-2 px-0.5">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2 min-w-0">
              {indexLabel && (
                <span className="text-[10px] font-mono text-[#FF4829] font-medium shrink-0">
                  {indexLabel}
                </span>
              )}
              <span className="text-xs sm:text-sm font-semibold text-[#171412] dark:text-[#F6F4F0] truncate">
                {photo.label}
              </span>
            </div>
            {photo.role && (
              <span className="block text-[10px] font-mono uppercase tracking-[0.14em] text-[#77716E] dark:text-[#A8A29E] mt-0.5">
                {photo.role}
              </span>
            )}
          </div>

          {photo.liveUrl && (
            <a
              href={photo.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-0.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors shrink-0 pt-0.5"
            >
              <span>Live</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          )}
        </figcaption>
      )}
    </motion.figure>
  );
};

interface StudioHorizontalRailProps {
  projects: GalleryPhoto[];
  progress: MotionValue<number>;
  reducedMotion: boolean;
  onSelectProject: (index: number) => void;
}

const StudioHorizontalRail: React.FC<StudioHorizontalRailProps> = ({
  projects,
  progress,
  reducedMotion,
  onSelectProject,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeCard, setActiveCard] = useState(1);

  // Subtle horizontal scroll-linked parallax drift as user scrolls past this row
  const railDriftX = useTransform(progress, [0, 1], reducedMotion ? [0, 0] : [18, -18]);

  const syncRailMetrics = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0;
    setScrollRatio(ratio);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
    const approxIdx = Math.min(
      projects.length,
      Math.max(1, Math.round(ratio * (projects.length - 1)) + 1)
    );
    setActiveCard(approxIdx);
  };

  useEffect(() => {
    syncRailMetrics();
    const el = scrollerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(syncRailMetrics);
    ro.observe(el);
    return () => ro.disconnect();
  }, [projects.length]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction * step,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="pt-3 space-y-3.5">
      {/* Studio Header + Interactive Horizontal Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <img
            src={logo799Hi}
            alt="799Hi Creatives Logo"
            width={112}
            height={24}
            className="h-6 w-auto object-contain"
          />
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

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono tracking-[0.16em] uppercase text-[#77716E] dark:text-[#A8A29E] mr-1">
            {String(activeCard).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Scroll 799Hi projects left"
            className="w-11 h-11 rounded-full border border-[#E3DDD3] dark:border-white/15 bg-[#FBF9F5] dark:bg-[#1C1917] text-[#171412] dark:text-[#F6F4F0] hover:border-[#FF4829] hover:text-[#FF4829] disabled:opacity-35 disabled:hover:border-[#E3DDD3] disabled:hover:text-[#171412] dark:disabled:hover:text-[#F6F4F0] grid place-items-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Scroll 799Hi projects right"
            className="w-11 h-11 rounded-full border border-[#E3DDD3] dark:border-white/15 bg-[#FBF9F5] dark:bg-[#1C1917] text-[#171412] dark:text-[#F6F4F0] hover:border-[#FF4829] hover:text-[#FF4829] disabled:opacity-35 disabled:hover:border-[#E3DDD3] disabled:hover:text-[#171412] dark:disabled:hover:text-[#F6F4F0] grid place-items-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Showcase Strip with Gentle Parallax Drift */}
      <div className="overflow-hidden -mx-1 px-1">
        <motion.div style={{ x: railDriftX }} className="will-change-transform">
          <div
            ref={scrollerRef}
            onScroll={syncRailMetrics}
            tabIndex={0}
            aria-label="799Hi Creatives shipped websites horizontal gallery"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                scrollByCard(1);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                scrollByCard(-1);
              }
            }}
            className="flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded-[10px]"
          >
            {projects.map((project, projIdx) => (
              <figure
                key={project.label}
                className="w-[78vw] max-w-[320px] sm:w-[290px] md:w-[310px] shrink-0 snap-start space-y-2.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(projIdx)}
                  data-cursor="VIEW"
                  aria-label={`Inspect ${project.label}`}
                  className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[#E3DDD3] dark:border-white/10 bg-[#171412] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
                >
                  <img
                    src={project.src}
                    alt={project.label}
                    width={640}
                    height={400}
                    style={{ objectPosition: project.objectPosition ?? '50% 0%' }}
                    className="size-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    loading="lazy"
                  />
                  <span className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#171412]/80 text-[#F6F4F0] text-[10px] font-mono tracking-[0.14em] uppercase border border-white/15">
                    {String(projIdx + 1).padStart(2, '0')}
                  </span>
                </button>

                <figcaption className="flex items-start justify-between gap-2 px-0.5">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#171412] dark:text-[#F6F4F0] truncate">
                      {project.label}
                    </p>
                    {project.role && (
                      <p className="text-[11px] font-mono text-[#77716E] dark:text-[#A8A29E] truncate">
                        {project.role}
                      </p>
                    )}
                  </div>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 min-h-[32px] px-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors shrink-0"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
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
  );
};

interface ExperienceParallaxRowProps {
  exp: ExperienceItem;
  index: number;
  reducedMotion: boolean;
  showAllUkorPhotos: boolean;
  onToggleUkorPhotos: () => void;
  onOpenLightbox: (state: LightboxState) => void;
}

const ExperienceParallaxRow: React.FC<ExperienceParallaxRowProps> = ({
  exp,
  index,
  reducedMotion,
  showAllUkorPhotos,
  onToggleUkorPhotos,
  onOpenLightbox,
}) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const indexParallaxY = useTransform(
    smoothProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [36, -36]
  );
  const indexOpacity = useTransform(
    smoothProgress,
    [0, 0.25, 0.75, 1],
    reducedMotion ? [1, 1, 1, 1] : [0.22, 1, 1, 0.35]
  );

  const contentY = useTransform(
    smoothProgress,
    [0, 0.28],
    reducedMotion ? [0, 0] : [40, 0]
  );
  const contentOpacity = useTransform(
    smoothProgress,
    [0, 0.22],
    reducedMotion ? [1, 1] : [0.18, 1]
  );

  const visibleUkorPhotos = showAllUkorPhotos ? UKOR_MOMENTS : UKOR_MOMENTS.slice(0, 3);
  const formattedNumber = String(index + 1).padStart(2, '0');

  return (
    <article
      ref={rowRef}
      className="relative py-10 md:py-14 border-t border-[#E3DDD3] dark:border-white/10 first:border-t-0 first:pt-2"
    >
      {/* Timeline Node Dot aligned with Left Spine */}
      <span
        aria-hidden="true"
        className={`hidden md:block absolute -left-[36.5px] w-2.5 h-2.5 rounded-full bg-[#F6F4F0] dark:bg-[#141210] border-2 border-[#FF4829] ${
          index === 0 ? 'top-[20px]' : 'top-[62px]'
        }`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Left Parallax Meta Column */}
        <motion.div
          style={{ y: indexParallaxY, opacity: indexOpacity }}
          className="lg:col-span-3 space-y-2 will-change-transform"
        >
          <span className="block text-4xl sm:text-5xl font-black tracking-[-0.04em] text-[#171412]/12 dark:text-[#F6F4F0]/12 leading-none select-none">
            {formattedNumber}
          </span>
          <p className="text-xs font-mono font-semibold tracking-[0.14em] uppercase text-[#FF4829]">
            {exp.period}
          </p>
          <p className="text-xs font-mono text-[#77716E] dark:text-[#A8A29E]">
            {exp.location}
          </p>
          {exp.type && (
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#171412]/65 dark:text-[#F6F4F0]/60">
              {exp.type}
            </p>
          )}
        </motion.div>

        {/* Right Parallax Narrative & Media Column */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="lg:col-span-9 space-y-5 will-change-transform"
        >
          <div className="space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
              <h3 className="text-2xl sm:text-3xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.025em] uppercase leading-tight">
                {exp.role}
              </h3>
              <span className="text-sm sm:text-base font-medium text-[#77716E] dark:text-[#A8A29E]">
                at {exp.organization}
              </span>
            </div>

            <p className="text-sm sm:text-[15px] text-[#77716E] dark:text-[#A8A29E] max-w-2xl leading-relaxed">
              {exp.description}
            </p>

            {exp.responsibilities && exp.responsibilities.length > 0 && (
              <p className="pt-1 text-[11px] font-mono tracking-[0.12em] uppercase text-[#171412]/75 dark:text-[#F6F4F0]/70">
                {exp.responsibilities.join('  ·  ')}
              </p>
            )}
          </div>

          {/* 799Hi Creatives: Interactive Horizontal Scroll Rail for All 7 Shipped Projects */}
          {exp.id === '799hi-creatives' && (
            <StudioHorizontalRail
              projects={STUDIO_799HI_PROJECTS}
              progress={smoothProgress}
              reducedMotion={reducedMotion}
              onSelectProject={(projIdx) =>
                onOpenLightbox({
                  eyebrow: '799HI CREATIVES · SHIPPED WEBSITES',
                  footerNote: '799Hi Creatives · https://799hi.vercel.app',
                  photos: STUDIO_799HI_PROJECTS,
                  index: projIdx,
                })
              }
            />
          )}

          {/* Easteria Visual Proof */}
          {exp.id === 'easteria-marketing' && (
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center max-w-2xl">
              <div className="sm:col-span-7">
                <ParallaxPhotoFrame
                  photo={EASTERIA_PHOTO[0]}
                  aspectClass="aspect-[16/10]"
                  colIndex={0}
                  progress={smoothProgress}
                  reducedMotion={reducedMotion}
                  onClick={() =>
                    onOpenLightbox({
                      eyebrow: 'EASTERIA · BIAK, PAPUA',
                      footerNote: 'Kedai Easteria · Digital Marketing & Branding',
                      photos: EASTERIA_PHOTO,
                      index: 0,
                    })
                  }
                />
              </div>

              <div className="sm:col-span-5 flex items-center gap-3.5">
                <div className="w-12 h-12 shrink-0 rounded-[8px] bg-[#FBF9F5] dark:bg-[#1C1917] border border-[#E3DDD3] dark:border-white/10 p-1.5 flex items-center justify-center">
                  <img
                    src={easteriaLogo}
                    alt="Easteria Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-xs font-bold text-[#171412] dark:text-[#F6F4F0] uppercase tracking-wide">
                    Kedai Easteria
                  </p>
                  <a
                    href="https://instagram.com/hello.easteria"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-[#FF4829] hover:underline"
                  >
                    <span>@hello.easteria</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Ps. Victor Waang: Clean 3-Column Vertical Parallax Showcase */}
          {exp.id === 'ps-victor-waang' && (
            <div className="pt-3 pb-4 grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6">
              {PS_VICTOR_MEDIA.map((item, mediaIdx) => (
                <ParallaxPhotoFrame
                  key={item.label}
                  photo={item}
                  aspectClass="aspect-[2/3]"
                  colIndex={mediaIdx}
                  progress={smoothProgress}
                  reducedMotion={reducedMotion}
                  indexLabel={String(mediaIdx + 1).padStart(2, '0')}
                  showCaptionBelow
                  onClick={() =>
                    onOpenLightbox({
                      eyebrow: 'SPIRITUAL MEDIA · PS. VICTOR WAANG',
                      footerNote: 'Spiritual Content Editor · Video Reels & Editorial Posters',
                      photos: PS_VICTOR_MEDIA,
                      index: mediaIdx,
                    })
                  }
                />
              ))}
            </div>
          )}

          {/* UKOR Maranatha: Clean 3-Photo Parallax Row + Expand (+6 Photos) */}
          {exp.id === 'ukor-maranatha' && (
            <div className="pt-3 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 shrink-0 rounded-[6px] flex items-center justify-center bg-[#FBF9F5] dark:bg-white/10 border border-[#E3DDD3] dark:border-white/10 p-1">
                    <img
                      src={ukorLogo}
                      alt="UKOR Maranatha Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E]">
                    {UKOR_MOMENTS.length} Moments · Klik foto untuk memperbesar
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onToggleUkorPhotos}
                  aria-expanded={showAllUkorPhotos}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors cursor-pointer"
                >
                  <span>
                    {showAllUkorPhotos
                      ? 'Tampilkan Lebih Sedikit'
                      : `Tampilkan Lebih Banyak (+${UKOR_MOMENTS.length - 3} Foto)`}
                  </span>
                  {showAllUkorPhotos ? (
                    <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="pb-4 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
                {visibleUkorPhotos.map((moment, photoIdx) => (
                  <ParallaxPhotoFrame
                    key={moment.label}
                    photo={moment}
                    aspectClass="aspect-[4/3]"
                    colIndex={photoIdx}
                    progress={smoothProgress}
                    reducedMotion={reducedMotion}
                    showCaptionBelow
                    onClick={() =>
                      onOpenLightbox({
                        eyebrow: 'UKOR MARANATHA MOMENTS',
                        footerNote: 'Unit Kegiatan Olahraga · Universitas Kristen Maranatha',
                        photos: UKOR_MOMENTS,
                        index: photoIdx,
                      })
                    }
                  />
                ))}
              </div>
            </div>
          )}

          {/* E-TIFA Clean Identity Row */}
          {exp.id === 'fisheries-biak' && (
            <div className="pt-1 inline-flex items-center gap-3.5">
              <div className="h-9 w-22 shrink-0 flex items-center justify-center p-1 bg-white rounded-[4px] border border-[#E3DDD3] dark:border-white/10">
                <img
                  src={etifaLogo}
                  alt="E-TIFA Logo"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="border-l border-[#E3DDD3] dark:border-white/15 pl-3.5">
                <p className="text-xs font-bold text-[#171412] dark:text-[#F6F4F0] uppercase tracking-wide">
                  E-TIFA Platform
                </p>
                <p className="text-[11px] text-[#77716E] dark:text-[#A8A29E] font-mono">
                  Fisheries Information System · Biak, Papua
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </article>
  );
};

export const Experience: React.FC = () => {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [showAllExperiences, setShowAllExperiences] = useState(false);
  const [showAllUkorPhotos, setShowAllUkorPhotos] = useState(false);
  const timelineContainerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const hasMoreExperiences = EXPERIENCES.length > INITIAL_EXPERIENCE_COUNT;
  const visibleExperiences = showAllExperiences
    ? EXPERIENCES
    : EXPERIENCES.slice(0, INITIAL_EXPERIENCE_COUNT);

  const { scrollYProgress } = useScroll({
    target: timelineContainerRef,
    offset: ['start 75%', 'end 75%'],
  });

  const lineHeight = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightbox) return;
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.photos.length) % prev.photos.length,
              }
            : null
        );
      }
    };

    if (lightbox) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightbox]);

  const activePhoto = lightbox ? lightbox.photos[lightbox.index] : null;

  return (
    <section
      id="experience"
      className="py-14 md:py-20 bg-[#F6F4F0] dark:bg-[#141210] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          number="04"
          label="WORK EXPERIENCE"
          title="Work Experience"
          description="Roles across web development, digital marketing, visual media, leadership, and information systems."
          align="between"
        />

        <div ref={timelineContainerRef} className="relative md:pl-8">
          {/* Static Track Spine */}
          <div className="hidden md:block absolute left-0 top-4 bottom-4 w-[1px] bg-[#E3DDD3] dark:bg-white/10" />

          {/* Vermilion Scroll-Drawn Spine */}
          <motion.div
            style={{ scaleY: prefersReducedMotion ? 1 : lineHeight }}
            className="hidden md:block absolute left-0 top-4 bottom-4 w-[1.5px] bg-[#FF4829] origin-top will-change-transform"
          />

          <div>
            {visibleExperiences.map((exp, idx) => (
              <ExperienceParallaxRow
                key={exp.id}
                exp={exp}
                index={idx}
                reducedMotion={prefersReducedMotion}
                showAllUkorPhotos={showAllUkorPhotos}
                onToggleUkorPhotos={() => setShowAllUkorPhotos((prev) => !prev)}
                onOpenLightbox={setLightbox}
              />
            ))}
          </div>
        </div>

        {/* Clean "Tampilkan Lebih Banyak" Toggle When More Than 4 Work Experiences */}
        {hasMoreExperiences && (
          <div className="mt-6 pt-8 border-t border-[#E3DDD3] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#77716E] dark:text-[#A8A29E]">
              Menampilkan {visibleExperiences.length} dari {EXPERIENCES.length} Work Experience
            </span>

            <button
              type="button"
              id="toggle-more-experience-btn"
              onClick={() => setShowAllExperiences((prev) => !prev)}
              aria-expanded={showAllExperiences}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#171412]/30 dark:border-white/25 bg-[#FBF9F5] dark:bg-[#1C1917] text-[#171412] dark:text-[#F6F4F0] hover:border-[#FF4829] hover:text-[#FF4829] dark:hover:border-[#FF4829] dark:hover:text-[#FF4829] text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer"
            >
              <span>
                {showAllExperiences
                  ? 'Tampilkan Lebih Sedikit'
                  : `Tampilkan Lebih Banyak (+${EXPERIENCES.length - INITIAL_EXPERIENCE_COUNT} Pengalaman)`}
              </span>
              {showAllExperiences ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Unified Clean Editorial Lightbox */}
      <AnimatePresence>
        {lightbox && activePhoto && (
          <motion.div
            id="experience-photo-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#171412]/96 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8 text-[#F6F4F0] select-none"
            onClick={() => setLightbox(null)}
          >
            <div
              className="flex items-center justify-between pb-4 border-b border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center space-x-3">
                <span className="text-[11px] font-mono tracking-widest text-[#FF4829] uppercase font-semibold">
                  {lightbox.eyebrow}
                </span>
                {lightbox.photos.length > 1 && (
                  <span className="text-xs font-mono text-white/60">
                    {lightbox.index + 1} / {lightbox.photos.length}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {lightbox.photos.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? {
                            ...prev,
                            index:
                              (prev.index - 1 + prev.photos.length) % prev.photos.length,
                          }
                        : null
                    )
                  }
                  className="absolute left-2 sm:left-6 z-10 p-3 rounded-full bg-[#171412]/70 hover:bg-[#FF4829] text-white border border-white/20 transition-colors cursor-pointer"
                  aria-label="Previous photograph"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <motion.div
                key={activePhoto.src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-5xl max-h-[75vh] flex items-center justify-center p-2"
              >
                <img
                  src={activePhoto.src}
                  alt={activePhoto.label}
                  className="max-h-[75vh] w-auto max-w-full object-contain rounded-[6px] border border-white/10 shadow-2xl"
                />
              </motion.div>

              {lightbox.photos.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? { ...prev, index: (prev.index + 1) % prev.photos.length }
                        : null
                    )
                  }
                  className="absolute right-2 sm:right-6 z-10 p-3 rounded-full bg-[#171412]/70 hover:bg-[#FF4829] text-white border border-white/20 transition-colors cursor-pointer"
                  aria-label="Next photograph"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            <div
              className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h4 className="text-base font-bold tracking-tight text-white mb-0.5">
                  {activePhoto.label}
                </h4>
                <p className="text-white/70 max-w-2xl leading-relaxed">
                  {activePhoto.caption}
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                {activePhoto.liveUrl ? (
                  <a
                    href={activePhoto.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF4829] hover:bg-[#F6F4F0] text-[#F6F4F0] hover:text-[#171412] text-[11px] font-mono uppercase tracking-[0.14em] font-semibold transition-colors"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-[11px] font-mono text-white/50">
                    {lightbox.footerNote}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
