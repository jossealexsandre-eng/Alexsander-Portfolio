import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Project } from '../types';
import { EXPERIENCES, PROJECTS } from '../data/portfolioData';
import { SelectedWork } from './SelectedWork';
import { Experience } from './Experience';

export type WorkExperienceTab = 'work' | 'experience';

interface WorkAndExperienceProps {
  activeTab: WorkExperienceTab;
  onChangeTab: (tab: WorkExperienceTab) => void;
  onOpenCaseStudy: (project: Project) => void;
  onOpenCaseStudyById: (projectId: string) => void;
}

const TABS: { id: WorkExperienceTab; label: string; count: number }[] = [
  { id: 'work', label: 'Selected Work', count: PROJECTS.length },
  { id: 'experience', label: 'Work Experience', count: EXPERIENCES.length },
];

export const WorkAndExperience: React.FC<WorkAndExperienceProps> = ({
  activeTab,
  onChangeTab,
  onOpenCaseStudy,
  onOpenCaseStudyById,
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const handleJumpToStudioArchive = () => {
    onChangeTab('work');
    window.setTimeout(() => {
      const el = document.querySelector('#studio-archive');
      if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    }, 120);
  };

  return (
    <section
      id="work"
      className="relative bg-[#F6F4F0] dark:bg-[#141210] transition-colors duration-300 scroll-mt-16"
    >
      {/* Secondary anchor so #experience links in Hero, Navbar & Footer land cleanly */}
      <span id="experience" aria-hidden="true" className="block scroll-mt-16" />

      {/* Unified Editorial Hub Header & Tab Switcher */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-14 md:pt-20 pb-6 md:pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E3DDD3] dark:border-white/10">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-[11px] font-mono tracking-[0.22em] text-[#FF4829] uppercase font-medium block">
              04 / WORK &amp; EXPERIENCE
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.03em] uppercase leading-[0.98]">
              Work &amp; Experience
            </h2>
            <p className="text-sm sm:text-[15px] text-[#77716E] dark:text-[#A8A29E] leading-relaxed">
              {activeTab === 'work'
                ? 'Shipped digital systems, brand campaigns, and studio client websites.'
                : 'Roles and leadership across web studios, digital marketing, visual media, and organizations.'}
            </p>
          </div>

          {/* Editorial Animated Tab Switcher */}
          <div
            role="tablist"
            aria-label="Switch between Selected Work and Work Experience"
            className="inline-flex items-center p-1.5 rounded-full bg-[#EFE9DF] dark:bg-[#1C1917] border border-[#E3DDD3] dark:border-white/10 self-start lg:self-end shrink-0"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-work-exp-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-work-exp-${tab.id}`}
                  onClick={() => onChangeTab(tab.id)}
                  className={`relative min-h-[44px] px-5 sm:px-6 py-2.5 rounded-full text-xs font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] ${
                    isActive
                      ? 'text-[#F6F4F0] dark:text-[#171412] font-semibold'
                      : 'text-[#77716E] dark:text-[#A8A29E] hover:text-[#171412] dark:hover:text-[#F6F4F0]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-exp-active-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-[#171412] dark:bg-[#F6F4F0]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
                    <span>{tab.label}</span>
                    <span
                      className={`text-[10px] ${
                        isActive ? 'text-[#FF4829]' : 'opacity-65'
                      }`}
                    >
                      0{tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Content Panels (opacity-only transition preserves sticky horizontal scroll) */}
      <AnimatePresence mode="wait" initial={false}>
        {activeTab === 'work' ? (
          <motion.div
            key="work-panel"
            id="panel-work-exp-work"
            role="tabpanel"
            aria-labelledby="tab-work-exp-work"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <SelectedWork embedded onOpenCaseStudy={onOpenCaseStudy} />
          </motion.div>
        ) : (
          <motion.div
            key="experience-panel"
            id="panel-work-exp-experience"
            role="tabpanel"
            aria-labelledby="tab-work-exp-experience"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <Experience
              embedded
              onOpenCaseStudyById={onOpenCaseStudyById}
              onJumpToStudioArchive={handleJumpToStudioArchive}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
