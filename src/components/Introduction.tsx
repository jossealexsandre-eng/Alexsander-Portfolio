import React from 'react';
import { motion } from 'motion/react';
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

export const Introduction: React.FC = () => {
  return (
    <section
      id="introduction"
      className="py-14 md:py-20 bg-[#F6F4F0] dark:bg-[#141210] border-b border-[#E3DDD3] dark:border-white/10 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader number="01" label="INTRODUCTION" />

        {/* Editorial Headline & Lead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 md:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-3xl sm:text-4xl md:text-[42px] font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.03em] leading-[1.08]"
          >
            Working at the intersection of technology, creativity, and visual storytelling.
          </motion.h2>

          <p className="lg:col-span-5 text-sm sm:text-[15px] text-[#77716E] dark:text-[#A8A29E] leading-relaxed lg:pb-1">
            Grounded in Informatics Engineering and seven years behind the camera, turning digital systems and everyday light into work people remember.
          </p>
        </div>

        {/* Clean Frameless Editorial 3-Column Index (No SaaS Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#E3DDD3] dark:border-white/10 divide-y md:divide-y-0 md:divide-x divide-[#E3DDD3] dark:divide-white/10">
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="group py-7 md:py-8 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3"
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
          ))}
        </div>
      </div>
    </section>
  );
};
