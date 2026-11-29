import React, { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2, Layers, Cpu, Compass, BookOpen, Instagram, MapPin, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectAnother: (project: Project) => void;
  allProjects: Project[];
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onSelectAnother,
  allProjects,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const caseStudy = project?.caseStudy;
  const currentIndex = project ? allProjects.findIndex((p) => p.id === project.id) : 0;
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          id="case-study-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#171412]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 md:p-10 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            id="case-study-modal-content"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#F6F4F0] dark:bg-[#141210] text-[#171412] dark:text-[#F6F4F0] w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[10px] border border-[#E3DDD3] dark:border-white/12 shadow-2xl relative flex flex-col my-auto"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-20 bg-[#F6F4F0]/95 dark:bg-[#141210]/95 backdrop-blur-xs px-6 md:px-10 py-4 border-b border-[#E3DDD3] dark:border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-xs font-mono tracking-widest text-[#FF4829] uppercase font-semibold">
                  CASE STUDY // {project.number}
                </span>
                {project.statusBadge && (
                  <span className="text-[10px] font-mono tracking-wider px-2.5 py-0.5 rounded-full bg-[#FF4829]/12 text-[#FF4829] uppercase">
                    {project.statusBadge}
                  </span>
                )}
              </div>

              <button
                type="button"
                id="modal-close-button"
                onClick={onClose}
                className="p-2 rounded-full text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] hover:bg-[#EFE9DF] dark:hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close case study"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Case Study Hero */}
            <div className="px-6 md:px-10 pt-7 pb-8 border-b border-[#E3DDD3] dark:border-white/10">
              <div className="text-xs font-mono text-[#77716E] dark:text-[#A8A29E] tracking-wider uppercase mb-1.5">
                {project.category} {project.location && `· ${project.location}`}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#171412] dark:text-[#F6F4F0] uppercase mb-2">
                {project.title}
              </h2>
              <p className="text-base sm:text-lg text-[#77716E] dark:text-[#A8A29E] max-w-3xl leading-relaxed">
                {project.subtitle}
              </p>

              <div
                className={`mt-6 relative overflow-hidden rounded-[8px] border border-[#E3DDD3] dark:border-white/10 aspect-[16/9] max-h-[400px] ${
                  project.id === 'e-tifa'
                    ? 'bg-[#171412] p-4 sm:p-6 flex items-center justify-center'
                    : 'bg-[#EFE9DF] dark:bg-[#1C1917]'
                }`}
              >
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className={`w-full h-full ${
                    project.id === 'e-tifa' ? 'object-contain' : 'object-cover'
                  }`}
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-2 items-center">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#EFE9DF] dark:bg-white/10 text-[#171412] dark:text-[#F6F4F0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(project.instagramUrl || project.mapsUrl) && (
                <div className="mt-5 pt-5 border-t border-[#E3DDD3] dark:border-white/10 flex flex-wrap gap-3 items-center">
                  {project.instagramUrl && (
                    <a
                      href={project.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171412] dark:bg-[#F6F4F0] hover:bg-[#FF4829] dark:hover:bg-[#FF4829] text-[#F6F4F0] dark:text-[#171412] dark:hover:text-[#F6F4F0] text-xs font-mono tracking-wider uppercase transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{project.instagramHandle || '@hello.easteria'}</span>
                      <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                    </a>
                  )}
                  {project.mapsUrl && (
                    <a
                      href={project.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FBF9F5] dark:bg-[#1C1917] hover:border-[#FF4829] text-[#171412] dark:text-[#F6F4F0] border border-[#E3DDD3] dark:border-white/15 text-xs font-mono tracking-wider uppercase transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
                      <span>Google Maps</span>
                      <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Body */}
            <div className="px-6 md:px-10 py-8 space-y-8">
              {caseStudy?.overview && (
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-mono text-[#FF4829] tracking-widest uppercase font-semibold">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>01. Project Overview</span>
                  </div>
                  <p className="text-sm sm:text-base text-[#171412] dark:text-[#F6F4F0]/90 leading-relaxed">
                    {caseStudy.overview}
                  </p>
                </div>
              )}

              {(caseStudy?.problem || caseStudy?.objective) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#E3DDD3] dark:border-white/10">
                  {caseStudy.problem && (
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-[#77716E] dark:text-[#A8A29E] tracking-widest uppercase block font-semibold">
                        Challenge &amp; Problem
                      </span>
                      <p className="text-sm text-[#171412]/90 dark:text-[#F6F4F0]/85 leading-relaxed">
                        {caseStudy.problem}
                      </p>
                    </div>
                  )}
                  {caseStudy.objective && (
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-[#77716E] dark:text-[#A8A29E] tracking-widest uppercase block font-semibold">
                        Objective &amp; Direction
                      </span>
                      <p className="text-sm text-[#171412]/90 dark:text-[#F6F4F0]/85 leading-relaxed">
                        {caseStudy.objective}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {caseStudy?.features && caseStudy.features.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-[#E3DDD3] dark:border-white/10">
                  <div className="flex items-center space-x-2 text-xs font-mono text-[#FF4829] tracking-widest uppercase font-semibold">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                    <span>02. Core Features</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {caseStudy.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-[8px] border border-[#E3DDD3] dark:border-white/10 bg-[#FBF9F5] dark:bg-[#1C1917] space-y-1.5"
                      >
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-mono text-[#FF4829] font-semibold">0{idx + 1}</span>
                          <h4 className="text-sm font-bold text-[#171412] dark:text-[#F6F4F0] uppercase tracking-wide">
                            {feat.title}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm text-[#77716E] dark:text-[#A8A29E] leading-relaxed">
                          {feat.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {caseStudy?.process && caseStudy.process.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-[#E3DDD3] dark:border-white/10">
                  <div className="flex items-center space-x-2 text-xs font-mono text-[#FF4829] tracking-widest uppercase font-semibold">
                    <Cpu className="w-4 h-4" aria-hidden="true" />
                    <span>03. Workflow</span>
                  </div>
                  <div className="space-y-2">
                    {caseStudy.process.map((step, idx) => (
                      <div
                        key={idx}
                        className="flex items-start space-x-3 p-3.5 rounded-[6px] border border-[#E3DDD3] dark:border-white/10 bg-[#FBF9F5] dark:bg-[#1C1917]"
                      >
                        <span className="text-xs font-mono font-semibold text-[#FF4829] shrink-0">
                          0{idx + 1}
                        </span>
                        <p className="text-sm text-[#171412] dark:text-[#F6F4F0]/90 leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {caseStudy?.galleryImages && caseStudy.galleryImages.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-[#E3DDD3] dark:border-white/10">
                  <div className="flex items-center space-x-2 text-xs font-mono text-[#FF4829] tracking-widest uppercase font-semibold">
                    <ImageIcon className="w-4 h-4" aria-hidden="true" />
                    <span>Visual Assets</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {caseStudy.galleryImages.map((img, idx) => (
                      <div
                        key={idx}
                        className="rounded-[8px] border border-[#E3DDD3] dark:border-white/10 bg-[#FBF9F5] dark:bg-[#1C1917] overflow-hidden"
                      >
                        <div className="aspect-[4/3] bg-[#EFE9DF]/60 dark:bg-black/40 flex items-center justify-center p-4">
                          <img
                            src={img.url}
                            alt={img.caption}
                            className="w-full h-full object-contain"
                            loading="lazy"
                          />
                        </div>
                        {img.caption && (
                          <div className="p-3 border-t border-[#E3DDD3] dark:border-white/10 text-xs font-mono text-[#77716E] dark:text-[#A8A29E]">
                            {img.caption}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(caseStudy?.outcome || caseStudy?.reflection) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#E3DDD3] dark:border-white/10">
                  {caseStudy.outcome && (
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-xs font-mono text-[#FF4829] tracking-widest uppercase font-semibold">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Outcome</span>
                      </div>
                      <p className="text-sm text-[#77716E] dark:text-[#A8A29E] leading-relaxed">
                        {caseStudy.outcome}
                      </p>
                    </div>
                  )}
                  {caseStudy.reflection && (
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-xs font-mono text-[#FF4829] tracking-widest uppercase font-semibold">
                        <Compass className="w-4 h-4" aria-hidden="true" />
                        <span>Reflection</span>
                      </div>
                      <p className="text-sm text-[#77716E] dark:text-[#A8A29E] leading-relaxed">
                        {caseStudy.reflection}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-[#F6F4F0] dark:bg-[#141210] px-6 md:px-10 py-4 border-t border-[#E3DDD3] dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-mono tracking-widest uppercase text-[#77716E] dark:text-[#A8A29E] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors cursor-pointer"
              >
                ← Back to Work
              </button>

              <button
                type="button"
                onClick={() => onSelectAnother(nextProject)}
                className="inline-flex items-center space-x-2 text-xs font-mono font-semibold tracking-widest uppercase text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors cursor-pointer"
              >
                <span>Next: {nextProject.title}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
