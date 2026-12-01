import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  ArrowDownRight,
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
import { EXPERIENCES, STUDIO_799HI_LOGO } from '../data/portfolioData';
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
import psVictorPortrait from '../assets/ps-victor-portrait.jpg';
import psVictorForeverYoung from '../assets/ps-victor-forever-young.jpg';
import psVictorRunInGod from '../assets/ps-victor-run-in-god.jpg';

interface GalleryPhoto {
  src: string;
  label: string;
  role?: string;
  caption: string;
  objectPosition?: string;
}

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
    caption: 'Forever Young sermon poster and collage typography for Ps. Victor Waang',
    objectPosition: '50% 45%',
  },
  {
    src: psVictorRunInGod,
    label: 'Run in God',
    role: 'Reel Visual',
    caption: 'Run in God short form reel cover and visual direction for Ps. Victor Waang',
    objectPosition: '50% 42%',
  },
];

const UKOR_MOMENTS: GalleryPhoto[] = [
  {
    src: ukorPodium,
    label: 'Presidential Address',
    caption: 'Official University Podium and Inauguration Address at Universitas Kristen Maranatha',
    objectPosition: 'center 55%',
  },
  {
    src: ukorSportsSpeech,
    label: 'Tournament Leadership',
    caption: 'Opening Remarks and Leadership Speech at UKOR Sports Championship',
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
    caption: 'Orientation, Coaching and Mentoring New Student Organization Members',
    objectPosition: 'center 22%',
  },
  {
    src: ukorCampTeam,
    label: 'ICONIC 2K25 Assembly',
    caption: 'Together as Champion, Full UKOR Committee and Organization Camp Delegation',
    objectPosition: 'center center',
  },
  {
    src: ukorTeamSelfie,
    label: 'Committee Synergy',
    caption: 'UKOR Core Committee and Leadership Team Bonding',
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
    caption: 'Official UKOR Sports Competition Organization and Operational Coordination',
    objectPosition: 'center 25%',
  },
  {
    src: ukorSocial,
    label: 'Digital Engagement',
    caption: 'Creative Direction and Social Media Content Strategy for Sports Organization',
    objectPosition: 'center 30%',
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
  onClick,
}) => {
  const columnShift = (colIndex % 3) * 12;
  const cardY = useTransform(
    progress,
    [0, 1],
    reducedMotion ? [0, 0] : [18 + columnShift, -(12 + columnShift * 0.4)]
  );
  const innerY = useTransform(progress, [0, 1], reducedMotion ? [0, 0] : [-14, 14]);

  return (
    <motion.figure
      style={{ y: cardY }}
      className="space-y-2.5 will-change-transform"
    >
      <button
        type="button"
        onClick={onClick}
        data-cursor="VIEW"
        aria-label={`Inspect ${photo.label}`}
        className={`group relative block ${aspectClass} w-full overflow-hidden rounded-[8px] border border-[#E3DDD3] dark:border-white/10 bg-[#171412] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]`}
      >
        <motion.img
          src={photo.src}
          alt={photo.label}
          width={640}
          height={480}
          style={{
            objectPosition: photo.objectPosition ?? '50% 50%',
            y: innerY,
            scale: reducedMotion ? 1 : 1.09,
          }}
          className="size-full object-cover will-change-transform"
          loading="lazy"
        />

        {indexLabel && (
          <span className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#171412]/80 text-[#F6F4F0] text-[10px] font-mono tracking-[0.14em] uppercase border border-white/15">
            {indexLabel}
          </span>
        )}
      </button>

      {showCaptionBelow && (
        <figcaption className="px-0.5 min-w-0">
          <p className="text-xs font-bold text-[#171412] dark:text-[#F6F4F0] truncate">
            {photo.label}
          </p>
          {photo.role && (
            <p className="text-[11px] font-mono text-[#77716E] dark:text-[#A8A29E] truncate">
              {photo.role}
            </p>
          )}
        </figcaption>
      )}
    </motion.figure>
  );
};

interface ExperienceParallaxRowProps {
  exp: ExperienceItem;
  index: number;
  reducedMotion: boolean;
  showAllUkorPhotos: boolean;
  onToggleUkorPhotos: () => void;
  onOpenLightbox: (state: LightboxState) => void;
  onOpenCaseStudyById?: (projectId: string) => void;
  onJumpToStudioArchive?: () => void;
}

const ExperienceParallaxRow: React.FC<ExperienceParallaxRowProps> = ({
  exp,
  index,
  reducedMotion,
  showAllUkorPhotos,
  onToggleUkorPhotos,
  onOpenLightbox,
  onOpenCaseStudyById,
  onJumpToStudioArchive,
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
    reducedMotion ? [0, 0] : [26, -26]
  );
  const indexOpacity = useTransform(
    smoothProgress,
    [0, 0.25, 0.75, 1],
    reducedMotion ? [1, 1, 1, 1] : [0.28, 1, 1, 0.4]
  );

  const contentY = useTransform(
    smoothProgress,
    [0, 0.26],
    reducedMotion ? [0, 0] : [28, 0]
  );
  const contentOpacity = useTransform(
    smoothProgress,
    [0, 0.2],
    reducedMotion ? [1, 1] : [0.22, 1]
  );

  const visibleUkorPhotos = showAllUkorPhotos ? UKOR_MOMENTS : UKOR_MOMENTS.slice(0, 3);
  const formattedNumber = String(index + 1).padStart(2, '0');

  const scrollToStudioArchive = () => {
    if (onJumpToStudioArchive) {
      onJumpToStudioArchive();
      return;
    }
    const el = document.querySelector('#studio-archive');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <article
      ref={rowRef}
      className="relative py-8 md:py-11 border-t border-[#E3DDD3] dark:border-white/10 first:border-t-0 first:pt-2"
    >
      {/* Timeline Node Dot aligned with Left Spine */}
      <span
        aria-hidden="true"
        className={`hidden md:block absolute -left-[36.5px] w-2.5 h-2.5 rounded-full bg-[#F6F4F0] dark:bg-[#141210] border-2 border-[#FF4829] ${
          index === 0 ? 'top-[20px]' : 'top-[52px]'
        }`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
        {/* Left Parallax Meta Column */}
        <motion.div
          style={{ y: indexParallaxY, opacity: indexOpacity }}
          className="lg:col-span-3 space-y-1.5 will-change-transform"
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

        {/* Right Parallax Narrative & Role Proof Column */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="lg:col-span-9 space-y-4 will-change-transform"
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

          {/* 799Hi Creatives: Clean Direct Cross-Link to Selected Work Studio Showcase (Zero Duplication) */}
          {exp.id === '799hi-creatives' && (
            <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
              <img
                src={STUDIO_799HI_LOGO}
                alt="799Hi Creatives Logo"
                width={100}
                height={20}
                className="h-5 w-auto object-contain"
              />
              <button
                type="button"
                onClick={scrollToStudioArchive}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] dark:hover:text-[#FF4829] font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
              >
                <span>Lihat 7 Karya di Selected Work</span>
                <ArrowDownRight className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
              </button>
              <a
                href="https://799hi.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E] hover:text-[#FF4829] transition-colors"
              >
                <span>799hi.vercel.app</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          )}

          {/* Easteria: Clean Direct Case Study & Channel Links (Zero Duplication with Selected Work) */}
          {exp.id === 'easteria-marketing' && (
            <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
              {onOpenCaseStudyById && (
                <button
                  type="button"
                  onClick={() => onOpenCaseStudyById('easteria')}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] dark:hover:text-[#FF4829] font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
                >
                  <span>Buka Case Study Easteria</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
                </button>
              )}
              <a
                href="https://instagram.com/hello.easteria"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E] hover:text-[#FF4829] transition-colors"
              >
                <span>@hello.easteria</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          )}

          {/* Ps. Victor Waang: Unique Editorial Media (Not Duplicated in Selected Work) */}
          {exp.id === 'ps-victor-waang' && (
            <div className="pt-2 pb-3 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5 max-w-3xl">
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

          {/* UKOR Maranatha: Unique Organization Leadership Proof */}
          {exp.id === 'ukor-maranatha' && (
            <div className="pt-2 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 shrink-0 rounded-[6px] flex items-center justify-center bg-[#FBF9F5] dark:bg-white/10 border border-[#E3DDD3] dark:border-white/10 p-1">
                    <img
                      src={ukorLogo}
                      alt="UKOR Maranatha Logo"
                      width={32}
                      height={32}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E]">
                    {UKOR_MOMENTS.length} Leadership Moments
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onToggleUkorPhotos}
                  aria-expanded={showAllUkorPhotos}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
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

              <div className="pb-3 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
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

          {/* E-TIFA: Clean Direct Case Study Link (Zero Duplication with Selected Work) */}
          {exp.id === 'fisheries-biak' && onOpenCaseStudyById && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onOpenCaseStudyById('e-tifa')}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] dark:hover:text-[#FF4829] font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
              >
                <span>Buka Case Study E-TIFA</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </article>
  );
};

interface ExperienceProps {
  onOpenCaseStudyById?: (projectId: string) => void;
  onJumpToStudioArchive?: () => void;
  embedded?: boolean;
}

export const Experience: React.FC<ExperienceProps> = ({
  onOpenCaseStudyById,
  onJumpToStudioArchive,
  embedded = false,
}) => {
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
                index:
                  (prev.index - 1 + prev.photos.length) % prev.photos.length,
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

  const Wrapper = embedded ? 'div' : 'section';

  return (
    <Wrapper
      id={embedded ? undefined : 'experience'}
      className={
        embedded
          ? 'pt-2 pb-14 md:pb-20 overflow-x-clip'
          : 'py-14 md:py-20 bg-[#F6F4F0] dark:bg-[#141210] transition-colors duration-300 overflow-x-clip'
      }
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {!embedded && (
          <SectionHeader
            number="04"
            label="WORK EXPERIENCE"
            title="Work Experience"
            description="Roles and leadership track record across web studios, digital marketing, visual media, student organizations, and public systems."
            align="between"
          />
        )}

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
                onOpenCaseStudyById={onOpenCaseStudyById}
                onJumpToStudioArchive={onJumpToStudioArchive}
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
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full border border-[#171412]/30 dark:border-white/25 bg-[#FBF9F5] dark:bg-[#1C1917] text-[#171412] dark:text-[#F6F4F0] hover:border-[#FF4829] hover:text-[#FF4829] dark:hover:border-[#FF4829] dark:hover:text-[#FF4829] text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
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

      {/* Unified Clean Editorial Lightbox (Ps. Victor & UKOR Leadership Photos) */}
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
                className="w-11 h-11 grid place-items-center text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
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
                  className="absolute left-2 sm:left-6 z-10 w-11 h-11 grid place-items-center rounded-full bg-[#171412]/70 hover:bg-[#FF4829] text-white border border-white/20 transition-colors cursor-pointer"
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
                  className="absolute right-2 sm:right-6 z-10 w-11 h-11 grid place-items-center rounded-full bg-[#171412]/70 hover:bg-[#FF4829] text-white border border-white/20 transition-colors cursor-pointer"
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
              <span className="text-[11px] font-mono text-white/50 shrink-0">
                {lightbox.footerNote}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Wrapper>
  );
};
