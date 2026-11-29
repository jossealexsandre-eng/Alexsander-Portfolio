import React from 'react';
import { ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface SelectedWorkProps {
  onOpenCaseStudy: (project: Project) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onOpenCaseStudy }) => {
  return (
    <section
      id="work"
      className="py-14 md:py-20 bg-[#F6F4F0] dark:bg-[#141210] border-b border-[#E3DDD3] dark:border-white/10 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          number="06"
          label="SELECTED WORK"
          title="Selected Work"
          description="Digital systems, brand campaigns, and concepts built across engineering and visual storytelling."
          align="between"
        />

        <div className="space-y-8 md:space-y-10">
          {PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-[10px] border border-[#E3DDD3] dark:border-white/10 bg-[#FBF9F5] dark:bg-[#1C1917] hover:border-[#171412]/30 dark:hover:border-white/25 transition-colors overflow-hidden"
              >
                <div
                  className={`flex flex-col ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } items-stretch w-full`}
                >
                  {/* Visual Column */}
                  <div
                    className="w-full lg:w-6/12 shrink-0 relative overflow-hidden bg-[#171412] flex items-center justify-center min-h-[240px] sm:min-h-[300px] lg:min-h-[340px] cursor-pointer group/img"
                    onClick={() => onOpenCaseStudy(project)}
                    data-cursor="OPEN ↗"
                  >
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className={`w-full h-full ${
                        project.id === 'e-tifa'
                          ? 'object-contain p-4 sm:p-6'
                          : 'object-cover'
                      } group-hover/img:scale-103 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />

                    <div className="absolute top-3.5 left-3.5 bg-[#171412]/90 text-[#F6F4F0] border border-white/15 px-2.5 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase z-10">
                      NO. {project.number}
                    </div>

                    {project.location && (
                      <div className="absolute bottom-3.5 left-3.5 bg-[#F6F4F0]/92 dark:bg-[#171412]/90 backdrop-blur-xs text-[#171412] dark:text-[#F6F4F0] px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase z-10">
                        {project.location}
                      </div>
                    )}
                  </div>

                  {/* Text Column */}
                  <div className="w-full lg:w-6/12 min-w-0 p-6 sm:p-8 flex flex-col justify-between gap-5">
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono tracking-[0.18em] text-[#FF4829] uppercase font-medium">
                          {project.category}
                        </span>
                        {project.year && (
                          <span className="text-xs font-mono text-[#77716E] dark:text-[#A8A29E]">
                            {project.year}
                          </span>
                        )}
                      </div>

                      <h3
                        onClick={() => onOpenCaseStudy(project)}
                        data-cursor="OPEN ↗"
                        className="text-2xl sm:text-3xl font-black text-[#171412] dark:text-[#F6F4F0] uppercase tracking-tight group-hover:text-[#FF4829] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </h3>

                      <p className="text-xs text-[#77716E] dark:text-[#A8A29E] font-mono uppercase tracking-wider">
                        {project.subtitle}
                      </p>

                      <p className="text-sm text-[#77716E] dark:text-[#A8A29E] leading-relaxed">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#EFE9DF] dark:bg-white/10 text-[#171412] dark:text-[#F6F4F0]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="pt-4 border-t border-[#E3DDD3] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        id={`btn-open-case-${project.id}`}
                        onClick={() => onOpenCaseStudy(project)}
                        data-cursor="OPEN ↗"
                        className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full border border-[#171412]/30 dark:border-white/20 text-xs font-semibold tracking-[0.1em] uppercase text-[#171412] dark:text-[#F6F4F0] hover:bg-[#171412] hover:text-[#F6F4F0] dark:hover:bg-[#F6F4F0] dark:hover:text-[#171412] transition-colors cursor-pointer group/btn"
                      >
                        <span>{project.isInDevelopment ? 'View Project' : 'View Case Study'}</span>
                        <span className="w-7 h-7 rounded-full bg-[#FF4829] text-[#F6F4F0] grid place-items-center transition-transform group-hover/btn:scale-105">
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </button>

                      {(project.instagramUrl || project.mapsUrl) && (
                        <div className="flex items-center gap-2">
                          {project.instagramUrl && (
                            <a
                              href={project.instagramUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#77716E] dark:text-[#A8A29E] hover:text-[#FF4829] px-2.5 py-1 rounded-full bg-[#EFE9DF]/70 dark:bg-white/5 border border-[#E3DDD3] dark:border-white/10 transition-colors"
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
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#77716E] dark:text-[#A8A29E] hover:text-[#FF4829] px-2.5 py-1 rounded-full bg-[#EFE9DF]/70 dark:bg-white/5 border border-[#E3DDD3] dark:border-white/10 transition-colors"
                            >
                              <MapPin className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
                              <span className="hidden sm:inline">Maps</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
