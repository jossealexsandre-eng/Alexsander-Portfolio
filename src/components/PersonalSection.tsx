import React from 'react';
import { Camera, MapPin, Compass, Flame, Gamepad2 } from 'lucide-react';
import { PERSONAL_FACTS } from '../data/portfolioData';

export const PersonalSection: React.FC = () => {
  const getIcon = (label: string) => {
    switch (label) {
      case 'PHOTOGRAPHY':
        return <Camera className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />;
      case 'ORIGIN':
        return <MapPin className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />;
      case 'BASE':
        return <Compass className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />;
      case 'SPORT':
        return <Flame className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />;
      case 'GAMING':
        return <Gamepad2 className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />;
      default:
        return null;
    }
  };

  return (
    <section
      id="beyond-work"
      className="py-14 md:py-18 bg-[#EFE9DF]/45 dark:bg-[#171412] border-b border-[#E3DDD3] dark:border-white/10 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Beyond Work */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-[11px] font-mono tracking-[0.22em] text-[#FF4829] uppercase block mb-2 font-medium">
                BEYOND WORK
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.03em] uppercase">
                Outside the screen.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PERSONAL_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="p-4 rounded-[8px] border border-[#E3DDD3] dark:border-white/10 bg-[#FBF9F5] dark:bg-[#1C1917] space-y-1.5"
                >
                  <div className="flex items-center space-x-2 text-[11px] font-mono font-semibold text-[#171412] dark:text-[#F6F4F0] uppercase tracking-wider">
                    {getIcon(fact.label)}
                    <span>{fact.label}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#77716E] dark:text-[#A8A29E] leading-relaxed">
                    {fact.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Currently */}
          <div className="lg:col-span-5 lg:border-l border-[#E3DDD3] dark:border-white/10 lg:pl-10 space-y-4">
            <span className="text-[11px] font-mono tracking-[0.22em] text-[#FF4829] uppercase block font-medium">
              CURRENTLY
            </span>

            <div className="p-6 rounded-[8px] border border-[#E3DDD3] dark:border-white/10 bg-[#FBF9F5] dark:bg-[#1C1917] space-y-4">
              <p className="text-base text-[#171412] dark:text-[#F6F4F0] font-medium leading-relaxed">
                Developing across web engineering, visual content creation, photography, videography, and brand storytelling.
              </p>
              <div className="pt-3 border-t border-[#E3DDD3] dark:border-white/10 text-xs sm:text-sm text-[#77716E] dark:text-[#A8A29E] leading-relaxed">
                Open to projects and collaborations where engineering meets visual craft.
              </div>
              <div className="inline-flex items-center space-x-2 text-xs font-mono text-[#171412] dark:text-[#F6F4F0]">
                <span className="w-2 h-2 rounded-full bg-[#FF4829]" aria-hidden="true" />
                <span>Bandung &amp; Biak · 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
