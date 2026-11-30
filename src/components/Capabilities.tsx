import React, { useState, useRef, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  MotionValue,
} from 'motion/react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import {
  siHtml5,
  siCss,
  siJavascript,
  siTypescript,
  siReact,
  siTailwindcss,
  siPhp,
  siLaravel,
  siMysql,
  siVite,
  siNodedotjs,
  siGit,
  siGithub,
  siClaude,
  siGooglegemini,
  siNotebooklm,
  siPerplexity,
  siDavinciresolve,
  siFigma,
  siNotion,
  siVercel,
  siInstagram,
} from 'simple-icons';
import { SectionHeader } from './SectionHeader';
import { useTheme } from '../context/ThemeContext';
import {
  HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover,
  useHoverSliderContext,
} from '@/components/ui/animated-slideshow';
import etifaPreview from '../assets/etifa-preview.png';
import easteriaKedai from '../assets/easteria-kedai.jpg';
import ukorTeam from '../assets/ukor-team.jpg';

interface SkillSlide {
  id: string;
  index: string;
  title: string;
  summary: string;
  caption: string;
  imageUrl: string;
  fit?: 'cover' | 'contain';
  objectPosition?: string;
}

const SKILL_SLIDES: SkillSlide[] = [
  {
    id: 'web-systems',
    index: '01',
    title: 'web & systems',
    summary: 'Full stack web apps, responsive interfaces, and relational databases.',
    caption: '01 / E-TIFA Fisheries System',
    imageUrl: etifaPreview,
    fit: 'contain',
  },
  {
    id: 'visual-film',
    index: '02',
    title: 'visual & film',
    summary: 'Photography, videography, color grading, and honest visual storytelling.',
    caption: '02 / Visual Archive @alxv.films',
    imageUrl: '/lens-bw-portrait.jpg?v=2',
    fit: 'cover',
    objectPosition: '50% 42%',
  },
  {
    id: 'content-brand',
    index: '03',
    title: 'content & brand',
    summary: 'Social media direction, short form reels, and digital brand identity.',
    caption: '03 / Brand Marketing @hello.easteria',
    imageUrl: easteriaKedai,
    fit: 'cover',
    objectPosition: '50% 50%',
  },
  {
    id: 'leadership',
    index: '04',
    title: 'leadership',
    summary: 'Organization strategy, event coordination, and cross functional teams.',
    caption: '04 / President of UKOR Maranatha',
    imageUrl: ukorTeam,
    fit: 'cover',
    objectPosition: '50% 30%',
  },
];

interface BrandLogo {
  id: string;
  name: string;
  group: string;
  lightColor: string;
  darkColor: string;
  path?: string;
  custom?: 'chatgpt' | 'capcut' | 'gemini';
}

const OPENAI_PATH =
  'M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z';

const ENGINEERING_LOGOS: BrandLogo[] = [
  { id: 'html5', name: 'HTML5', group: 'Engineering', lightColor: '#E34F26', darkColor: '#F06529', path: siHtml5.path },
  { id: 'css', name: 'CSS3', group: 'Engineering', lightColor: '#663399', darkColor: '#A78BFA', path: siCss.path },
  { id: 'javascript', name: 'JavaScript', group: 'Engineering', lightColor: '#D4A100', darkColor: '#F7DF1E', path: siJavascript.path },
  { id: 'typescript', name: 'TypeScript', group: 'Engineering', lightColor: '#3178C6', darkColor: '#58A6FF', path: siTypescript.path },
  { id: 'react', name: 'React', group: 'Engineering', lightColor: '#0284C7', darkColor: '#61DAFB', path: siReact.path },
  { id: 'tailwind', name: 'Tailwind CSS', group: 'Engineering', lightColor: '#0891B2', darkColor: '#38BDF8', path: siTailwindcss.path },
  { id: 'php', name: 'PHP', group: 'Engineering', lightColor: '#6B70A8', darkColor: '#9CA3DB', path: siPhp.path },
  { id: 'laravel', name: 'Laravel', group: 'Engineering', lightColor: '#FF2D20', darkColor: '#FF4E42', path: siLaravel.path },
  { id: 'mysql', name: 'MySQL', group: 'Engineering', lightColor: '#3B6F96', darkColor: '#6CB4E8', path: siMysql.path },
  { id: 'vite', name: 'Vite', group: 'Engineering', lightColor: '#7C3AED', darkColor: '#A78BFA', path: siVite.path },
  { id: 'nodejs', name: 'Node.js', group: 'Engineering', lightColor: '#4D8A3E', darkColor: '#73C95F', path: siNodedotjs.path },
  { id: 'git', name: 'Git', group: 'Engineering', lightColor: '#F03C2E', darkColor: '#F95B4E', path: siGit.path },
  { id: 'github', name: 'GitHub', group: 'Engineering', lightColor: '#171412', darkColor: '#F6F4F0', path: siGithub.path },
];

const AI_CREATIVE_LOGOS: BrandLogo[] = [
  { id: 'claude', name: 'Claude', group: 'AI Workflow', lightColor: '#D97757', darkColor: '#E88D6D', path: siClaude.path },
  { id: 'chatgpt', name: 'ChatGPT', group: 'AI Workflow', lightColor: '#10A37F', darkColor: '#25C69D', custom: 'chatgpt' },
  { id: 'gemini', name: 'Gemini', group: 'AI Workflow', lightColor: '#4E86F5', darkColor: '#8AB4F8', custom: 'gemini' },
  { id: 'notebooklm', name: 'NotebookLM', group: 'AI Workflow', lightColor: '#171412', darkColor: '#F6F4F0', path: siNotebooklm.path },
  { id: 'perplexity', name: 'Perplexity', group: 'AI Workflow', lightColor: '#0E8A9B', darkColor: '#22D3EE', path: siPerplexity.path },
  { id: 'capcut', name: 'CapCut', group: 'Creative Studio', lightColor: '#171412', darkColor: '#F6F4F0', custom: 'capcut' },
  { id: 'davinci', name: 'DaVinci Resolve', group: 'Creative Studio', lightColor: '#233A51', darkColor: '#6CB4EE', path: siDavinciresolve.path },
  { id: 'figma', name: 'Figma', group: 'Creative Studio', lightColor: '#F24E1E', darkColor: '#FF6D42', path: siFigma.path },
  { id: 'notion', name: 'Notion', group: 'Productivity', lightColor: '#171412', darkColor: '#F6F4F0', path: siNotion.path },
  { id: 'vercel', name: 'Vercel', group: 'Deployment', lightColor: '#171412', darkColor: '#F6F4F0', path: siVercel.path },
  { id: 'instagram', name: 'Instagram', group: 'Visual Media', lightColor: '#E1306C', darkColor: '#FF4B8B', path: siInstagram.path },
];

function BrandGlyph({
  logo,
  isDark,
  gradientId,
}: {
  logo: BrandLogo;
  isDark: boolean;
  gradientId: string;
}) {
  const color = isDark ? logo.darkColor : logo.lightColor;

  if (logo.custom === 'chatgpt') {
    return (
      <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-11 sm:h-11" fill={color} aria-hidden="true">
        <path d={OPENAI_PATH} />
      </svg>
    );
  }

  if (logo.custom === 'gemini') {
    return (
      <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-11 sm:h-11" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="52%" stopColor="#9B72CB" />
            <stop offset="100%" stopColor="#D96570" />
          </linearGradient>
        </defs>
        <path d={siGooglegemini.path} fill={`url(#${gradientId})`} />
      </svg>
    );
  }

  if (logo.custom === 'capcut') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-9 h-9 sm:w-11 sm:h-11"
        fill="none"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4.2 9.8V7.6C4.2 6.4 5.1 5.5 6.3 5.5H13.4L19.8 17.2" />
        <path d="M4.2 14.2V16.4C4.2 17.6 5.1 18.5 6.3 18.5H13.4L19.8 6.8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-11 sm:h-11" fill={color} aria-hidden="true">
      <path d={logo.path} />
    </svg>
  );
}

interface FloatingLogoProps {
  logo: BrandLogo;
  isDark: boolean;
  suffix: string;
  isClone?: boolean;
  onInspect: (logo: BrandLogo | null) => void;
}

const FloatingLogo: React.FC<FloatingLogoProps> = ({
  logo,
  isDark,
  suffix,
  isClone = false,
  onInspect,
}) => {
  return (
    <button
      type="button"
      tabIndex={isClone ? -1 : 0}
      aria-label={`${logo.name}, ${logo.group}`}
      onMouseEnter={() => onInspect(logo)}
      onMouseLeave={() => onInspect(null)}
      onFocus={() => onInspect(logo)}
      onBlur={() => onInspect(null)}
      className="skills-logo-item group/logo relative shrink-0 p-2 bg-transparent border-0 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded-xl"
    >
      <BrandGlyph logo={logo} isDark={isDark} gradientId={`grad-${logo.id}-${suffix}`} />

      {/* Clean Floating Name Tag on Hover Only */}
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-[#171412] dark:bg-[#F6F4F0] text-[#F6F4F0] dark:text-[#171412] text-[10px] font-mono tracking-[0.12em] uppercase font-semibold opacity-0 translate-y-1 group-hover/logo:opacity-100 group-hover/logo:translate-y-0 group-focus-visible/logo:opacity-100 group-focus-visible/logo:translate-y-0 transition-all duration-200 z-30"
      >
        {logo.name}
      </span>
    </button>
  );
};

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

interface SkillsSlideshowContentProps {
  listY: MotionValue<number>;
  previewY: MotionValue<number>;
}

const SkillsSlideshowContent: React.FC<SkillsSlideshowContentProps> = ({ listY, previewY }) => {
  const { activeSlide, changeSlide } = useHoverSliderContext();
  const currentSlide = SKILL_SLIDES[activeSlide] ?? SKILL_SLIDES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left: Interactive Staggered Editorial Discipline Titles */}
      <motion.div
        style={{ y: listY }}
        className="lg:col-span-7 flex flex-col divide-y divide-[#E3DDD3] dark:divide-white/10 border-t border-b border-[#E3DDD3] dark:border-white/10 will-change-transform"
      >
        {SKILL_SLIDES.map((slide, index) => {
          const isActive = activeSlide === index;
          return (
            <div key={slide.id} className="group py-5 sm:py-6 transition-colors">
              <button
                type="button"
                onMouseEnter={() => changeSlide(index)}
                onFocus={() => changeSlide(index)}
                onClick={() => changeSlide(index)}
                aria-expanded={isActive}
                className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
              >
                <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                  <span
                    className={`text-xs font-mono tracking-[0.18em] shrink-0 transition-colors duration-300 ${
                      isActive
                        ? 'text-[#FF4829] font-semibold'
                        : 'text-[#77716E] dark:text-[#A8A29E]'
                    }`}
                  >
                    {slide.index}
                  </span>

                  <TextStaggerHover
                    index={index}
                    text={slide.title}
                    className="text-2xl sm:text-4xl md:text-[42px] font-black uppercase tracking-[-0.03em] text-[#171412] dark:text-[#F6F4F0]"
                  />
                </div>

                <span
                  aria-hidden="true"
                  className={`w-9 h-9 rounded-full shrink-0 grid place-items-center transition-all duration-300 ${
                    isActive
                      ? 'bg-[#FF4829] text-[#F6F4F0] scale-100 rotate-0'
                      : 'border border-[#E3DDD3] dark:border-white/15 text-[#77716E] dark:text-[#A8A29E] scale-90 -rotate-12'
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.p
                    key={slide.id}
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: 10 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden pl-9 sm:pl-11 pr-6 text-xs sm:text-sm text-[#77716E] dark:text-[#A8A29E] leading-relaxed"
                  >
                    {slide.summary}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </motion.div>

      {/* Right: Clip-Path Animated Editorial Preview Frame with Scroll Parallax */}
      <motion.div style={{ y: previewY }} className="lg:col-span-5 will-change-transform">
        <div
          data-cursor="VIEW"
          className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden border border-[#E3DDD3] dark:border-white/10 bg-[#171412]"
        >
          <div className="absolute inset-0">
            <HoverSliderImageWrap className="size-full">
              {SKILL_SLIDES.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`relative size-full overflow-hidden pointer-events-none ${
                    activeSlide === index ? 'z-10' : 'z-0'
                  }`}
                >
                  <HoverSliderImage
                    index={index}
                    imageUrl={slide.imageUrl}
                    src={slide.imageUrl}
                    alt={slide.title}
                    width={960}
                    height={720}
                    style={
                      slide.objectPosition
                        ? { objectPosition: slide.objectPosition }
                        : undefined
                    }
                    className={
                      slide.fit === 'contain'
                        ? 'absolute inset-0 size-full object-contain bg-[#171412] p-3 sm:p-4'
                        : 'absolute inset-0 size-full object-cover'
                    }
                    loading="eager"
                    decoding="async"
                  />
                </div>
              ))}
            </HoverSliderImageWrap>
          </div>

          {/* Subtle Bottom Caption Tag */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-20 bg-gradient-to-t from-[#171412]/85 via-[#171412]/25 to-transparent" />
          <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 z-20 flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono tracking-[0.16em] uppercase text-[#F6F4F0]/95">
              {currentSlide.caption}
            </span>
            <span className="text-[10px] font-mono tracking-[0.18em] uppercase px-2.5 py-0.5 rounded-full bg-[#FF4829] text-[#F6F4F0]">
              {currentSlide.index} / 04
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const Capabilities: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [paused, setPaused] = useState(false);
  const [inspected, setInspected] = useState<BrandLogo | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const isLargeDesktop = useIsLargeDesktop();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.35,
  });

  const listY = useTransform(
    smoothProgress,
    [0, 1],
    isLargeDesktop && !prefersReducedMotion ? [-10, 12] : [0, 0]
  );
  const previewY = useTransform(
    smoothProgress,
    [0, 1],
    isLargeDesktop && !prefersReducedMotion ? [26, -24] : [0, 0]
  );

  // Opposite scroll-driven horizontal parallax shifts on the two brand marquee tracks
  const track1ShiftX = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : isLargeDesktop ? [-36, 36] : [-14, 14]
  );
  const track2ShiftX = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : isLargeDesktop ? [36, -36] : [14, -14]
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-14 md:py-22 bg-[#EFE9DF] dark:bg-[#1B1816] transition-colors duration-300 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          number="07"
          label="SKILLS"
          title="Skills"
          description="Select or hover each discipline to preview work across engineering, visual craft, branding, and leadership."
          align="between"
        />

        {/* Interactive Animated Hover Slideshow with Parallax Preview Frame */}
        <HoverSlider>
          <SkillsSlideshowContent listY={listY} previewY={previewY} />
        </HoverSlider>

        {/* Clean Frameless Dual-Direction Brand Logo Marquee with Scroll-Linked Horizontal Drift */}
        <div className="mt-14 md:mt-16 pt-10 border-t border-[#E3DDD3] dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#171412] dark:text-[#F6F4F0] font-medium">
              {inspected ? `${inspected.name} · ${inspected.group}` : 'Tools & Daily Stack'}
            </span>

            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-pressed={paused}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-[11px] font-mono uppercase tracking-[0.18em] text-[#77716E] dark:text-[#A8A29E] hover:text-[#FF4829] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
            >
              {paused ? (
                <>
                  <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3 fill-current" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>

          {/* Track 1: Engineering Logos Sliding RIGHT + Scroll Horizontal Parallax */}
          <div className="skills-track-shell overflow-hidden">
            <motion.div style={{ x: track1ShiftX }} className="will-change-transform">
              <div className="skills-marquee-mask overflow-hidden pt-9 pb-4">
                <div
                  className={`skills-marquee-track skills-marquee-right ${
                    paused ? 'skills-marquee-paused' : ''
                  }`}
                >
                  <div className="flex shrink-0 items-center gap-10 sm:gap-14 md:gap-16 pr-10 sm:pr-14 md:pr-16">
                    {ENGINEERING_LOGOS.map((logo) => (
                      <FloatingLogo
                        key={logo.id}
                        logo={logo}
                        isDark={isDark}
                        suffix="a"
                        onInspect={setInspected}
                      />
                    ))}
                  </div>
                  <div
                    className="flex shrink-0 items-center gap-10 sm:gap-14 md:gap-16 pr-10 sm:pr-14 md:pr-16"
                    aria-hidden="true"
                  >
                    {ENGINEERING_LOGOS.map((logo) => (
                      <FloatingLogo
                        key={`${logo.id}-clone`}
                        logo={logo}
                        isDark={isDark}
                        suffix="b"
                        isClone
                        onInspect={setInspected}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Track 2: AI & Creative Logos Sliding LEFT + Opposite Scroll Horizontal Parallax */}
          <div className="skills-track-shell overflow-hidden">
            <motion.div style={{ x: track2ShiftX }} className="will-change-transform">
              <div className="skills-marquee-mask overflow-hidden pt-8 pb-3">
                <div
                  className={`skills-marquee-track skills-marquee-left ${
                    paused ? 'skills-marquee-paused' : ''
                  }`}
                >
                  <div className="flex shrink-0 items-center gap-10 sm:gap-14 md:gap-16 pr-10 sm:pr-14 md:pr-16">
                    {AI_CREATIVE_LOGOS.map((logo) => (
                      <FloatingLogo
                        key={logo.id}
                        logo={logo}
                        isDark={isDark}
                        suffix="a"
                        onInspect={setInspected}
                      />
                    ))}
                  </div>
                  <div
                    className="flex shrink-0 items-center gap-10 sm:gap-14 md:gap-16 pr-10 sm:pr-14 md:pr-16"
                    aria-hidden="true"
                  >
                    {AI_CREATIVE_LOGOS.map((logo) => (
                      <FloatingLogo
                        key={`${logo.id}-clone`}
                        logo={logo}
                        isDark={isDark}
                        suffix="b"
                        isClone
                        onInspect={setInspected}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
