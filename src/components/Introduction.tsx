import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  MotionValue,
} from 'motion/react';
import { SectionHeader } from './SectionHeader';

const PILLARS = [
  {
    number: '01',
    verb: 'Create',
    title: 'Visual Content & Direction',
    body: 'Photography, videography, editing, and social media direction shaping clear brand presence.',
  },
  {
    number: '02',
    verb: 'Capture',
    title: 'Moments & Storytelling',
    body: 'Event documentation, sports media, portraits, and landscapes driven by natural light and timing.',
  },
  {
    number: '03',
    verb: 'Build',
    title: 'Systems & Architecture',
    body: 'Web applications, client websites, and structured information systems engineered for reliability.',
  },
];

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isDesktop;
}

interface ParallaxPillarProps {
  pillar: (typeof PILLARS)[number];
  index: number;
  progress: MotionValue<number>;
  enableParallax: boolean;
}

const ParallaxPillar: React.FC<ParallaxPillarProps> = ({
  pillar,
  index,
  progress,
  enableParallax,
}) => {
  // Progressive stepped vertical depths across columns on desktop
  const offsets: [number, number][] = [
    [16, -12],
    [30, -22],
    [44, -32],
  ];
  const [startY, endY] = offsets[index] ?? [20, -16];
  const y = useTransform(progress, [0, 1], enableParallax ? [startY, endY] : [0, 0]);

  return (
    <motion.div
      style={{ y }}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="group py-7 md:py-9 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3 will-change-transform"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-[11px] font-mono tracking-[0.2em] text-[#FF4829] uppercase font-medium">
          {pillar.number} / {pillar.verb}
        </span>
        <span
          aria-hidden="true"
          className="h-[1.5px] w-6 group-hover:w-12 bg-[#E3DDD3] dark:bg-white/15 group-hover:bg-[#FF4829] transition-all duration-300"
        />
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-[#171412] dark:text-[#F6F4F0] tracking-tight">
        {pillar.title}
      </h3>

      <p className="text-sm text-[#77716E] dark:text-[#A8A29E] leading-relaxed">
        {pillar.body}
      </p>
    </motion.div>
  );
};

export const Introduction: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const isDesktop = useIsDesktop();
  const enableParallax = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.3,
  });

  const headlineY = useTransform(smoothProgress, [0, 1], enableParallax ? [18, -16] : [0, 0]);
  const leadY = useTransform(smoothProgress, [0, 1], enableParallax ? [30, -10] : [0, 0]);
  const ruleScaleX = useTransform(
    smoothProgress,
    [0.08, 0.72],
    prefersReducedMotion ? [1, 1] : [0.06, 1]
  );

  return (
    <section
      ref={sectionRef}
      id="introduction"
      className="py-14 md:py-22 bg-[#FFFFFF] dark:bg-[#1B1816] transition-colors duration-300 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader number="01" label="INTRODUCTION" />

        {/* Editorial Headline & Lead with Gentle Counter-Parallax Depth */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 md:mb-16">
          <motion.h2
            style={{ y: headlineY }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-3xl sm:text-4xl md:text-[42px] font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.03em] leading-[1.08] will-change-transform"
          >
            Working at the intersection of technology, creativity, and visual storytelling.
          </motion.h2>

          <motion.p
            style={{ y: leadY }}
            className="lg:col-span-5 text-sm sm:text-[15px] text-[#77716E] dark:text-[#A8A29E] leading-relaxed lg:pb-1 will-change-transform"
          >
            Grounded in Informatics Engineering and seven years behind the camera, turning digital systems and everyday light into work people remember.
          </motion.p>
        </div>

        {/* Scroll-Drawn Hairline Rule Separating Lead from the 3 Disciplines */}
        <div className="relative h-px w-full bg-[#E3DDD3] dark:bg-white/10 overflow-hidden">
          <motion.div
            aria-hidden="true"
            style={{ scaleX: ruleScaleX }}
            className="absolute inset-y-0 left-0 w-full bg-[#FF4829] origin-left"
          />
        </div>

        {/* Clean Frameless Editorial 3-Column Index with Stepped Scroll Parallax */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E3DDD3] dark:divide-white/10 md:pb-6">
          {PILLARS.map((pillar, idx) => (
            <ParallaxPillar
              key={pillar.number}
              pillar={pillar}
              index={idx}
              progress={smoothProgress}
              enableParallax={enableParallax}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
