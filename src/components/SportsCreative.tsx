import React from 'react';
import { Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import psVictorPortrait from '../assets/ps-victor-portrait.jpg';
import psVictorForeverYoung from '../assets/ps-victor-forever-young.jpg';
import psVictorRunInGod from '../assets/ps-victor-run-in-god.jpg';

export const SportsCreative: React.FC = () => {
  const responsibilities = [
    'Sermon video editing',
    'Spiritual content curation',
    'Social media reels & stories',
    'Creative typography & posters',
    'Visual storytelling',
    'Digital ministry distribution',
  ];

  return (
    <section
      id="spiritual-creative"
      className="py-14 md:py-20 bg-[#171412] text-[#F6F4F0] border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-10 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <span className="text-[11px] font-mono tracking-[0.22em] text-[#FF4829] uppercase block mb-2 font-medium">
              CREATIVE MINISTRY &amp; SPIRITUAL MEDIA
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl md:text-5xl font-black tracking-[-0.03em] text-[#F6F4F0] uppercase leading-[1.02]"
            >
              Faith. Message. Story.
            </motion.h2>
          </div>
          <p className="text-sm text-[#A8A29E] max-w-md">
            Transforming sermon messages into short-form video reels, editorial posters, and faith-driven digital storytelling.
          </p>
        </div>

        {/* Feature Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-7 space-y-4">
            <div
              data-cursor="VIEW"
              className="relative aspect-[16/9] overflow-hidden rounded-[8px] bg-[#231F1D] border border-white/10 group"
            >
              <img
                src={psVictorPortrait}
                alt="Ps. Victor Waang, Spiritual Ministry & Sermon Media"
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ objectPosition: '50% 20%' }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171412]/85 via-[#171412]/20 to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                <span className="text-[10px] font-mono tracking-widest text-[#F6F4F0] uppercase bg-[#FF4829] px-2.5 py-0.5 rounded-full">
                  Spiritual Content &amp; Sermon Media
                </span>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white mt-2">
                  Ps. Victor Waang
                </h3>
                <p className="text-xs text-white/75 font-mono">
                  Sermon Video Editing · Social Media Reels · Faith Visuals
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div
                data-cursor="VIEW"
                className="relative aspect-[4/3] overflow-hidden rounded-[8px] border border-white/10 group bg-[#231F1D]"
              >
                <img
                  src={psVictorForeverYoung}
                  alt="Forever Young Ps. Victor Waang"
                  className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171412]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono text-white/90 pointer-events-none">
                  <span>Forever Young</span>
                  <span className="text-[#FF4829] font-semibold">EDITORIAL</span>
                </div>
              </div>

              <div
                data-cursor="VIEW"
                className="relative aspect-[4/3] overflow-hidden rounded-[8px] border border-white/10 group bg-[#231F1D]"
              >
                <img
                  src={psVictorRunInGod}
                  alt="Run in God Sermon Visual"
                  className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171412]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono text-white/90 pointer-events-none">
                  <span>Run in God</span>
                  <span className="text-[#FF4829] font-semibold">REEL MEDIA</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Scope */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 text-[11px] font-mono text-[#FF4829] uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Feature · Ps. Victor Waang</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-[#F6F4F0] uppercase tracking-tight">
                Spiritual Content Editor
              </h3>

              <p className="text-sm sm:text-[15px] text-[#A8A29E] leading-relaxed">
                Shaping sermon excerpts into concise short-form video reels, visual typography, and uplifting social media content designed to connect meaningfully with a wider audience.
              </p>
            </div>

            <div className="pt-5 border-t border-white/10 space-y-3">
              <span className="text-[11px] font-mono tracking-widest text-[#A8A29E] uppercase block">
                Scope &amp; Responsibilities
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {responsibilities.map((resp) => (
                  <div
                    key={resp}
                    className="flex items-center space-x-2 text-xs text-[#F6F4F0]/90 py-1.5 border-b border-white/10"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF4829] shrink-0" />
                    <span>{resp}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-[6px] bg-white/[0.04] border-l-2 border-[#FF4829] space-y-2">
              <p className="text-xs sm:text-sm text-[#F6F4F0]/85 italic leading-relaxed">
                "Editing spiritual content isn't just assembling video clips. It's preserving the heart of the message and presenting it with visual clarity for today's generation."
              </p>
              <span className="text-[10px] font-mono text-[#A8A29E] uppercase block">
                Alexsander Josse Sulistio
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
