import React, { useState, useEffect, useCallback, useRef, useId } from 'react';
import {
  motion,
  AnimatePresence,
  animate,
  useMotionValue,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'motion/react';
import { ArrowUpRight, ArrowRight, Download, Instagram } from 'lucide-react';
import Elias from '@/components/ui/elias-author-hero';
import type { EliasBook, EliasLetter } from '@/components/ui/elias-author-hero';
import { PERSONAL_INFO } from '../data/portfolioData';
import heroPortraitCutout from '../assets/hero-portrait-cutout.png';

interface HeroProps {
  onContactClick?: () => void;
}

const PORTFOLIO_BOOKS: EliasBook[] = [
  {
    label: 'Featured Project',
    title: 'E-TIFA Fisheries',
    coverLines: ['E-TIFA', 'FISHERIES', 'SYSTEM'],
    topics: ['Laravel', 'Biak'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#ff4829' },
    chapter: 'Project 01',
    chapterTitle: 'E-TIFA',
    text: 'A web-based fisheries information system built to digitize vessel registry and catch logs in Biak, Papua.',
  },
  {
    label: 'Brand & F&B',
    title: 'Easteria Biak',
    coverLines: ['EASTERIA', 'NONGS', '& CHILL'],
    topics: ['Branding', 'Marketing'],
    art: 'sunrise',
    colors: { cover: '#f8dccb', type: '#171412', spine: '#ff4829' },
    chapter: 'Project 02',
    chapterTitle: 'Easteria',
    text: 'Breakfast & brunch culinary spot in Biak, shaping digital marketing, food visuals, and brand presence.',
  },
  {
    label: 'Visual Archive',
    title: 'Through My Lens',
    coverLines: ['THROUGH', 'MY', 'LENS'],
    topics: ['Photo', 'Film'],
    art: 'path',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#ff4829' },
    chapter: 'Archive 03',
    chapterTitle: 'Visual Stories',
    text: 'Seven years capturing people, quiet light, and moments across Bandung, Yogyakarta, and Papua.',
  },
  {
    label: 'Event System',
    title: 'Maranatha Pro League',
    coverLines: ['MARANATHA', 'PRO', 'LEAGUE'],
    topics: ['Ticketing', 'Web'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#ff4829' },
    chapter: 'Project 04',
    chapterTitle: 'MPL League',
    text: 'Collegiate sports & esports ticketing platform concept featuring encrypted QR e-tickets and gate check-in.',
  },
];

const PORTFOLIO_LETTER: EliasLetter = {
  eyebrow: 'Note to tomorrow',
  greeting: 'Dear tomorrow,',
  stamp: 'Sent',
  postmark: 'Bandung',
  seal: 'AJ',
  sealing: 'Sealing note',
  counter: 'Note',
  messages: [
    'Build digital products that solve real problems for the communities that raised you.',
    'Keep looking for honest light, quiet frames, and stories that deserve to be remembered.',
    'Pair engineering clarity with visual courage in every interface, photograph, and film.',
    'From Biak to Bandung and beyond, stay curious, stay grounded, and never stop creating.',
  ],
};

const MOBILE_NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Photography', href: '#creative' },
  { label: 'Work Experience', href: '#experience' },
  { label: 'Achievement', href: '#achievement' },
  { label: 'Selected Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SWEEP_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

function useIsMobileViewport(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const handleChange = () => setIsMobile(mq.matches);
    handleChange();
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  return isMobile;
}

const MobileInkSplash: React.FC<{ onOpen: () => void }> = ({ onOpen }) => {
  const [tracing, setTracing] = useState(false);
  const [done, setDone] = useState(false);
  const openedRef = useRef(false);
  const wipeId = useId();
  const clipId = useId();

  const hole = useMotionValue(0);
  const holeEdge = useTransform(hole, (v) => Math.max(0, v - 1));
  const maskImage = useMotionTemplate`radial-gradient(circle ${hole}px at 50% 50%, transparent ${holeEdge}px, #000 ${hole}px)`;

  const open = useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    onOpen();
    const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 32;
    animate(hole, radius, { duration: 1.0, ease: SWEEP_EASE }).then(() => setDone(true));
  }, [hole, onOpen]);

  useEffect(() => {
    let active = true;
    const timeout = new Promise((resolve) => window.setTimeout(resolve, 600));
    Promise.race([document.fonts.ready, timeout]).then(() => {
      if (active) setTracing(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!tracing) return;
    const timer = window.setTimeout(open, 2050);
    return () => window.clearTimeout(timer);
  }, [tracing, open]);

  useEffect(() => {
    if (done) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    window.addEventListener('keydown', open);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener('keydown', open);
    };
  }, [done, open]);

  if (done) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-[70] flex h-[100svh] w-full flex-col bg-[#171412]"
      style={{ maskImage, WebkitMaskImage: maskImage }}
      onPointerDown={open}
    >
      <div className="px-5 pt-6">
        <motion.p
          className="flex gap-2 text-[10px] font-mono font-medium tracking-[0.2em] uppercase text-[#F6F4F0]/70"
          initial={{ opacity: 0 }}
          animate={tracing ? { opacity: 1 } : undefined}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          <span>Creative Tech</span>
          <span className="text-[#FF4829]">/</span>
          <span>Visual Storyteller</span>
        </motion.p>
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
        <svg viewBox="0 20 1000 420" className="w-[88vw] max-w-[440px] h-auto overflow-visible">
          <defs>
            <clipPath id={wipeId}>
              <motion.rect
                x={0}
                y={0}
                width={1000}
                height={460}
                style={{ originX: 0 }}
                initial={{ scaleX: 0 }}
                animate={tracing ? { scaleX: 1 } : undefined}
                transition={{ delay: 0.15, duration: 1.05, ease: EASE_OUT }}
              />
            </clipPath>
            <clipPath id={clipId}>
              <motion.circle
                cx={0}
                cy={230}
                r={70}
                initial={{ x: -240, scale: 1 }}
                animate={tracing ? { x: 500, scale: 10.8 } : undefined}
                transition={{ delay: 0.85, duration: 1.1, ease: SWEEP_EASE }}
              />
            </clipPath>
          </defs>

          <g
            clipPath={`url(#${wipeId})`}
            textAnchor="middle"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900 }}
          >
            <text
              x={500}
              y={250}
              fontSize={295}
              letterSpacing="0.02em"
              fill="none"
              stroke="#FF4829"
              strokeWidth={5}
            >
              ALEX
            </text>
            <text
              x={500}
              y={422}
              fontSize={196}
              letterSpacing="0.02em"
              fill="none"
              stroke="#F6F4F0"
              strokeWidth={4}
            >
              JOSSE
            </text>
          </g>

          <g
            clipPath={`url(#${clipId})`}
            textAnchor="middle"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900 }}
          >
            <text x={500} y={250} fontSize={295} letterSpacing="0.02em" fill="#FF4829">
              ALEX
            </text>
            <text x={500} y={422} fontSize={196} letterSpacing="0.02em" fill="#F6F4F0">
              JOSSE
            </text>
          </g>
        </svg>
      </div>
    </motion.div>
  );
};

const MobileEditorialHero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [introOpened, setIntroOpened] = useState(prefersReducedMotion);
  const [menuOpen, setMenuOpen] = useState(false);

  const started = introOpened || prefersReducedMotion;

  const handleSplashOpen = useCallback(() => {
    setIntroOpened(true);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const scrollToSection = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      aria-label="Alexsander Josse Mobile Hero"
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#F6F4F0] text-[#171412] overflow-hidden select-none"
    >
      {/* Signature InkSplash Intro Animation on Mobile */}
      {!prefersReducedMotion && <MobileInkSplash onOpen={handleSplashOpen} />}

      {/* Background Graphic Accents: Hollow J Watermark + Perspective Wireframe Grid */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 180 280"
          className="absolute top-[56px] -left-3 w-[34vw] max-w-[140px] h-auto opacity-[0.14]"
          fill="none"
        >
          <text
            x="10"
            y="225"
            fontFamily="'Anton', 'Inter', sans-serif"
            fontSize="240"
            stroke="#171412"
            strokeWidth="2.2"
            fill="none"
          >
            J
          </text>
        </svg>

        <svg
          viewBox="0 0 220 460"
          className="absolute top-[86px] right-0 w-[44vw] max-w-[190px] h-[58svh] opacity-[0.17]"
          fill="none"
          preserveAspectRatio="none"
        >
          <line x1="20" y1="70" x2="20" y2="390" stroke="#171412" strokeWidth="1" />
          <line x1="52" y1="54" x2="52" y2="404" stroke="#171412" strokeWidth="1" />
          <line x1="88" y1="36" x2="88" y2="418" stroke="#171412" strokeWidth="1" />
          <line x1="128" y1="18" x2="128" y2="432" stroke="#171412" strokeWidth="1" />
          <line x1="172" y1="0" x2="172" y2="446" stroke="#171412" strokeWidth="1" />
          <line x1="216" y1="0" x2="216" y2="460" stroke="#171412" strokeWidth="1" />
          <line x1="0" y1="80" x2="220" y2="0" stroke="#171412" strokeWidth="1" />
          <line x1="0" y1="124" x2="220" y2="62" stroke="#171412" strokeWidth="1" />
          <line x1="0" y1="168" x2="220" y2="124" stroke="#171412" strokeWidth="1" />
          <line x1="0" y1="212" x2="220" y2="188" stroke="#171412" strokeWidth="1" />
          <line x1="0" y1="256" x2="220" y2="256" stroke="#171412" strokeWidth="1" />
          <line x1="0" y1="300" x2="220" y2="322" stroke="#171412" strokeWidth="1" />
          <line x1="0" y1="344" x2="220" y2="388" stroke="#171412" strokeWidth="1" />
          <line x1="0" y1="388" x2="220" y2="454" stroke="#171412" strokeWidth="1" />
        </svg>
      </div>

      {/* Ultra-Clean Top Mobile Navbar: JOSSE left + Minimal Animated 3-Bar Button right */}
      <header className="relative z-30 flex items-center justify-between px-5 pt-4 pb-1">
        <a
          href="#hero"
          className="font-['Inter',sans-serif] text-[24px] font-black tracking-[-0.045em] text-[#FF4829] uppercase leading-none"
        >
          JOSSE
        </a>

        {/* Clean Frameless Animated 3-Bar Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="w-10 h-10 -mr-1.5 flex items-center justify-center cursor-pointer focus:outline-none"
        >
          <span className="flex flex-col items-end justify-center gap-[5px] w-6 h-5" aria-hidden="true">
            <motion.span
              className={`block w-6 h-[2px] rounded-full transition-colors duration-200 ${
                menuOpen ? 'bg-[#FF4829]' : 'bg-[#171412]'
              }`}
              animate={menuOpen ? { y: 7, rotate: 45 } : { y: 0, rotate: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            />
            <motion.span
              className="block w-4 h-[2px] rounded-full bg-[#171412]"
              animate={menuOpen ? { opacity: 0, scaleX: 0, x: 6 } : { opacity: 1, scaleX: 1, x: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
            />
            <motion.span
              className={`block w-6 h-[2px] rounded-full transition-colors duration-200 ${
                menuOpen ? 'bg-[#FF4829]' : 'bg-[#171412]'
              }`}
              animate={menuOpen ? { y: -7, rotate: -45 } : { y: 0, rotate: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
            />
          </span>
        </button>
      </header>

      {/* Center Editorial Poster Stage */}
      <div className="relative z-10 flex-1 flex flex-col justify-end pt-1">
        {/* Left Vertical Editorial Rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-2.5 top-[48%] -translate-y-1/2 z-20 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] font-mono font-medium tracking-[0.18em] uppercase text-[#171412]/80 [writing-mode:vertical-rl] rotate-180 inline-flex items-center gap-1.5">
            <span>SELECTED PORTFOLIO 2026</span>
            <ArrowRight className="w-2.5 h-2.5 text-[#171412]" />
          </span>
        </div>

        {/* Overlapping Condensed Poster Name + Sticker Badge + Die-Cut Portrait */}
        <div className="relative w-full flex flex-col items-center justify-end">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={started ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT }}
            className="relative z-10 w-full flex flex-col items-center text-center uppercase pointer-events-none select-none"
            style={{ fontFamily: "'Anton', 'Inter', sans-serif" }}
          >
            <span
              className="block text-[#FF4829] leading-[0.86] tracking-[0.01em]"
              style={{ fontSize: 'clamp(112px, 34vw, 152px)' }}
            >
              ALEX
            </span>
            <span
              className="block text-[#171412] leading-[0.84] tracking-[0.01em] mt-1"
              style={{ fontSize: 'clamp(96px, 29.5vw, 134px)' }}
            >
              JOSSE
            </span>
          </motion.h1>

          {/* Tilted "Yo! Wassup!" Stamp Sticker on Right Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.65, rotate: -20 }}
            animate={started ? { opacity: 1, scale: 1, rotate: -7 } : undefined}
            transition={{ duration: 0.6, delay: 0.35, ease: EASE_OUT }}
            aria-hidden="true"
            className="absolute right-3 top-[29%] z-30 w-[76px] h-[76px] rounded-full bg-[#171412] border-[2.5px] border-[#FF4829] flex flex-col items-center justify-center shadow-md"
          >
            <span
              className="text-[22px] leading-none text-[#FF4829] italic tracking-tight"
              style={{ fontFamily: "'Anton', 'Inter', sans-serif" }}
            >
              Yo!
            </span>
            <span className="mt-1 px-1.5 py-[1.5px] bg-[#171412] border-y border-[#FF4829] text-[9.5px] font-black tracking-[0.08em] uppercase text-[#FF4829] leading-none whitespace-nowrap">
              Wassup!
            </span>
          </motion.div>

          {/* Centered Die-Cut Portrait Nested Across ALEX & JOSSE */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={started ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT }}
            className="relative z-20 -mt-[31vw] sm:-mt-[150px] pt-2 w-[86vw] max-w-[355px] flex justify-center overflow-hidden"
            style={{
              clipPath: 'ellipse(92% 92% at 50% 8%)',
            }}
          >
            <img
              src={heroPortraitCutout}
              alt="Alexsander Josse"
              fetchPriority="high"
              className="w-full h-auto max-h-[44svh] object-contain object-bottom"
              style={{
                filter:
                  'drop-shadow(3px 0 0 #ffffff) drop-shadow(-3px 0 0 #ffffff) drop-shadow(0 -3px 0 #ffffff) drop-shadow(2px -2px 0 #ffffff) drop-shadow(-2px -2px 0 #ffffff) drop-shadow(0 10px 18px rgba(23,20,18,0.16))',
              }}
            />
          </motion.div>
        </div>

        {/* Sweeping Curved Editorial Subtitle Band */}
        <div className="relative z-20 -mt-3 w-full pointer-events-none">
          <svg
            viewBox="0 0 400 72"
            className="w-full h-auto block overflow-visible"
            aria-label="Creative Tech & Visual Creator, Based in Indonesia"
          >
            <defs>
              <path id="mobile-hero-arc-1" d="M 12,14 Q 200,66 388,14" fill="none" />
              <path id="mobile-hero-arc-2" d="M 28,33 Q 200,82 372,33" fill="none" />
            </defs>
            <text
              fill="#171412"
              fontSize="13.5"
              fontWeight="800"
              letterSpacing="0.06em"
              fontFamily="'Inter', 'Figtree', sans-serif"
            >
              <textPath href="#mobile-hero-arc-1" startOffset="50%" textAnchor="middle">
                CREATIVE TECH &amp; VISUAL CREATOR
              </textPath>
            </text>
            <text
              fill="#171412"
              fontSize="13"
              fontWeight="700"
              letterSpacing="0.08em"
              fontFamily="'Inter', 'Figtree', sans-serif"
            >
              <textPath href="#mobile-hero-arc-2" startOffset="50%" textAnchor="middle">
                / BASED IN INDONESIA
              </textPath>
            </text>
          </svg>
        </div>
      </div>

      {/* Sweeping Curved Dark Bottom Action Dock */}
      <div className="relative z-20 -mt-1 bg-[#141714] text-[#F6F4F0]">
        <svg
          viewBox="0 0 400 36"
          preserveAspectRatio="none"
          className="block w-full h-7 -mt-px"
          aria-hidden="true"
        >
          <path d="M 0,0 L 400,0 L 400,4 Q 200,42 0,4 Z" fill="#F6F4F0" />
        </svg>

        <div className="px-5 pt-4 pb-6 flex items-end justify-between gap-4">
          {/* Left: Two Stacked Outlined Pill CTAs */}
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => scrollToSection('#contact')}
              className="inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-full border-[1.5px] border-[#F6F4F0]/85 text-[#F6F4F0] active:bg-[#FF4829] active:border-[#FF4829] text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer"
            >
              <span>LET&apos;S COLLABORATE</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('#work')}
              className="inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-full border-[1.5px] border-[#F6F4F0]/85 text-[#F6F4F0] active:bg-[#FF4829] active:border-[#FF4829] text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer"
            >
              <span>VIEW ALL WORKS</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Right: Direct Instagram @bangpenom Link */}
          <div className="text-right shrink-0 pb-1">
            <span className="block text-[9.5px] font-mono tracking-[0.18em] uppercase text-[#F6F4F0]/55 mb-1">
              INSTAGRAM
            </span>
            <a
              href={PERSONAL_INFO.socials.personalInstagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-mono font-semibold text-[#F6F4F0] hover:text-[#FF4829] active:text-[#FF4829] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
              <span>@bangpenom</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Animated Fullscreen Editorial Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.7 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.7 }}
            transition={{ duration: 0.42, ease: EASE_OUT }}
            className="fixed inset-0 z-50 bg-[#F6F4F0] text-[#171412] flex flex-col justify-between px-5 pt-4 pb-8"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#171412]/12">
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#hero');
                }}
                className="font-['Inter',sans-serif] text-[24px] font-black tracking-[-0.045em] text-[#FF4829] uppercase leading-none"
              >
                JOSSE
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 -mr-1.5 flex items-center justify-center cursor-pointer"
              >
                <span className="flex flex-col items-end justify-center gap-[5px] w-6 h-5" aria-hidden="true">
                  <motion.span
                    className="block w-6 h-[2px] rounded-full bg-[#FF4829]"
                    initial={{ y: 0, rotate: 0 }}
                    animate={{ y: 7, rotate: 45 }}
                    transition={{ duration: 0.28, ease: EASE_OUT }}
                  />
                  <motion.span
                    className="block w-4 h-[2px] rounded-full bg-[#171412]"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0, scaleX: 0 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                  />
                  <motion.span
                    className="block w-6 h-[2px] rounded-full bg-[#FF4829]"
                    initial={{ y: 0, rotate: 0 }}
                    animate={{ y: -7, rotate: -45 }}
                    transition={{ duration: 0.28, ease: EASE_OUT }}
                  />
                </span>
              </button>
            </div>

            <nav aria-label="Mobile menu" className="my-auto py-4">
              <ul className="divide-y divide-[#171412]/10">
                {MOBILE_NAV_LINKS.map((link, idx) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.35, delay: 0.06 + idx * 0.045, ease: EASE_OUT }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="flex items-baseline justify-between py-3 text-[#171412] active:text-[#FF4829] transition-colors"
                    >
                      <span className="flex items-baseline gap-3.5">
                        <span className="text-[11px] font-mono text-[#FF4829] font-medium">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-2xl font-black uppercase tracking-[-0.03em]">
                          {link.label}
                        </span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#77716E]" aria-hidden="true" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="pt-4 border-t border-[#171412]/12 flex flex-col gap-2.5">
              <a
                href="/CV_Alexsander_Josse_Sulistio.pdf"
                download="CV_Alexsander_Josse_Sulistio.pdf"
                className="w-full py-3 rounded-full border border-[#171412]/30 text-[#171412] text-xs font-semibold tracking-[0.14em] uppercase flex items-center justify-center gap-2"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="w-full py-3.5 rounded-full bg-[#171412] text-[#F6F4F0] text-xs font-semibold tracking-[0.14em] uppercase flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export const Hero: React.FC<HeroProps> = () => {
  const isMobile = useIsMobileViewport();

  return (
    <div id="hero" className="relative border-b border-[#E3DDD3] dark:border-white/10">
      {isMobile ? (
        <MobileEditorialHero />
      ) : (
        <Elias
          brand={{ name: 'JOSSE', href: '#hero' }}
          navLinks={{
            left: [
              { label: 'About', href: '#about', active: true },
              { label: 'Creative', href: '#creative' },
            ],
            right: [
              { label: 'Experience', href: '#experience' },
              { label: 'Work', href: '#work' },
            ],
          }}
          navCta={{ label: "Let's Talk", href: '#contact' }}
          name={{ first: 'Alex', last: 'Josse' }}
          intro={{
            roles: ['Creative Tech', 'Visual Storyteller'],
            headline: [],
            description:
              'Combining web development, photography, and visual storytelling from Bandung to Biak, Papua.',
          }}
          portrait={{
            src: heroPortraitCutout,
            alt: 'Alexsander Josse, Creative Technologist & Visual Content Creator',
            width: 807,
            height: 945,
          }}
          books={PORTFOLIO_BOOKS}
          bookCard={{
            href: '#work',
            open: 'Open',
            close: 'Close and show the next project',
            folio: '01',
          }}
          letter={PORTFOLIO_LETTER}
          socialLinks={[
            { label: 'Instagram', href: PERSONAL_INFO.socials.personalInstagram.url },
            { label: 'Films', href: PERSONAL_INFO.socials.photographyInstagram.url },
            { label: 'LinkedIn', href: PERSONAL_INFO.socials.linkedin.url },
          ]}
        />
      )}
    </div>
  );
};
