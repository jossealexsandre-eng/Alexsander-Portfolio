import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight, Maximize2, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import Endless from '@/components/ui/endless';
import { WaveDivider } from './WaveDivider';

export const CreativeGallery: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [showArchive, setShowArchive] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const categories = ['All', 'Nature', 'Portrait', 'Personal'];

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const corridorImages = GALLERY_ITEMS.map((item) => ({
    src: item.imageUrl,
    alt: item.title,
  }));

  // Lightbox keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhotoIndex === null) return;
      if (e.key === 'Escape') {
        setSelectedPhotoIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedPhotoIndex((prev) =>
          prev !== null ? (prev + 1) % filteredItems.length : null
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedPhotoIndex((prev) =>
          prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null
        );
      }
    };

    if (selectedPhotoIndex !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPhotoIndex, filteredItems.length]);

  const currentPhoto = selectedPhotoIndex !== null ? filteredItems[selectedPhotoIndex] : null;

  return (
    <section
      id="creative"
      className="bg-[#FFFFFF] dark:bg-[#1B1816] transition-colors duration-300"
    >
      {/* 3D Endless Photography Corridor (GSAP) Clean White Light Mode / Warm Ink Dark Mode */}
      <div className="relative z-0">
        <Endless
          images={corridorImages}
          eyebrow="03 / THROUGH MY LENS"
          title="Photography"
          titlePosition="top"
          caption=""
          backgroundColor={isDark ? '#1B1816' : '#FFFFFF'}
          titleColor={isDark ? '#F6F4F0' : '#171412'}
          accentColor="#FF4829"
          height="min(82vh, 720px)"
        />
      </div>

      {/* Smooth animated lower wave carving cleanly over the bottom edge of the 3D photo corridor */}
      <WaveDivider
        fromLight="transparent"
        toLight="#FFFFFF"
        fromDark="transparent"
        toDark="#1B1816"
        overlayBottom
        reverse
      />

      {/* Compact Control Bar: Expand Full Archive ("Tampilkan Lebih Banyak") + @alxv.films Link */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-mono tracking-[0.22em] text-[#FF4829] uppercase font-medium block">
              03 / Visual Archive · {GALLERY_ITEMS.length} Curated Frames
            </span>
            <p className="text-sm sm:text-base text-[#77716E] dark:text-[#A8A29E]">
              Jelajahi koleksi fotografi pilihan atau buka arsip lengkap untuk melihat detail tiap frame.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              id="toggle-photography-archive"
              aria-expanded={showArchive}
              onClick={() => setShowArchive((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#171412]/30 dark:border-white/25 bg-[#FBF9F5] dark:bg-[#1C1917] text-[#171412] dark:text-[#F6F4F0] hover:border-[#FF4829] hover:text-[#FF4829] dark:hover:border-[#FF4829] dark:hover:text-[#FF4829] text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer"
            >
              <span>
                {showArchive
                  ? 'Sembunyikan Arsip Foto'
                  : `Tampilkan Lebih Banyak (${GALLERY_ITEMS.length} Foto)`}
              </span>
              {showArchive ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <a
              id="view-photography-portfolio-link"
              href={PERSONAL_INFO.socials.photographyInstagram.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN ↗"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#171412] dark:bg-[#F6F4F0] text-[#F6F4F0] dark:text-[#171412] hover:bg-[#FF4829] dark:hover:bg-[#FF4829] dark:hover:text-[#F6F4F0] text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer"
            >
              <span>@alxv.films</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Expandable Compact Photo Archive (Collapsed by Default to Keep Page Short) */}
        <AnimatePresence initial={false}>
          {showArchive && (
            <motion.div
              key="photo-archive-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-8 mt-8 border-t border-[#E3DDD3] dark:border-white/10">
                {/* Category Filters */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  {categories.map((cat) => {
                    const isActive = activeCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        id={`filter-photo-${cat.toLowerCase()}`}
                        onClick={() => setActiveCategory(cat)}
                        className={`text-[11px] font-mono tracking-[0.16em] uppercase px-4 py-2 rounded-full transition-colors border cursor-pointer ${
                          isActive
                            ? 'bg-[#171412] dark:bg-[#F6F4F0] text-[#F6F4F0] dark:text-[#171412] border-[#171412] dark:border-[#F6F4F0]'
                            : 'bg-transparent text-[#77716E] dark:text-[#A8A29E] border-[#E3DDD3] dark:border-white/15 hover:border-[#171412] dark:hover:border-white hover:text-[#171412] dark:hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* Tight 4-Column Editorial Photo Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filteredItems.map((photo, index) => (
                    <button
                      type="button"
                      key={photo.id}
                      id={`gallery-item-${photo.id}`}
                      onClick={() => setSelectedPhotoIndex(index)}
                      data-cursor="VIEW"
                      className="group relative overflow-hidden rounded-[6px] bg-[#EFE9DF] dark:bg-[#1C1917] border border-[#E3DDD3] dark:border-white/10 cursor-pointer aspect-[3/4] w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
                    >
                      <img
                        src={photo.imageUrl}
                        alt={photo.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        loading="lazy"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#171412]/85 via-[#171412]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between text-[#F6F4F0]">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono tracking-widest uppercase bg-[#FF4829] text-[#F6F4F0] px-2 py-0.5 rounded-full">
                            {photo.category}
                          </span>
                          <Maximize2 className="w-3.5 h-3.5 text-white/90" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold tracking-tight leading-snug">{photo.title}</h3>
                          {photo.location && (
                            <p className="text-[11px] text-white/75 font-mono mt-0.5">
                              {photo.location}
                            </p>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fullscreen Editorial Lightbox */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && currentPhoto && (
          <motion.div
            id="photo-lightbox-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#171412]/96 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8 text-[#F6F4F0] select-none"
            onClick={() => setSelectedPhotoIndex(null)}
          >
            <div
              className="flex items-center justify-between pb-4 border-b border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center space-x-3">
                <span className="text-[11px] font-mono tracking-widest text-[#FF4829] uppercase font-semibold">
                  {currentPhoto.category}
                </span>
                <span className="text-xs font-mono text-white/60">
                  {selectedPhotoIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <button
                type="button"
                id="lightbox-close-btn"
                onClick={() => setSelectedPhotoIndex(null)}
                className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                id="lightbox-prev-btn"
                onClick={() =>
                  setSelectedPhotoIndex(
                    (selectedPhotoIndex - 1 + filteredItems.length) % filteredItems.length
                  )
                }
                className="absolute left-2 sm:left-6 z-10 p-3 rounded-full bg-[#171412]/70 hover:bg-[#FF4829] text-white border border-white/20 transition-colors cursor-pointer"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.div
                key={currentPhoto.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-5xl max-h-[75vh] flex items-center justify-center p-2"
              >
                <img
                  src={currentPhoto.imageUrl}
                  alt={currentPhoto.title}
                  className="max-h-[75vh] w-auto max-w-full object-contain rounded-[4px] border border-white/10 shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              <button
                type="button"
                id="lightbox-next-btn"
                onClick={() =>
                  setSelectedPhotoIndex((selectedPhotoIndex + 1) % filteredItems.length)
                }
                className="absolute right-2 sm:right-6 z-10 p-3 rounded-full bg-[#171412]/70 hover:bg-[#FF4829] text-white border border-white/20 transition-colors cursor-pointer"
                aria-label="Next photograph"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h4 className="text-base font-bold tracking-tight text-white mb-0.5">
                  {currentPhoto.title}
                </h4>
                <p className="text-white/70 max-w-2xl leading-relaxed">{currentPhoto.caption}</p>
              </div>
              <div className="flex items-center space-x-3 font-mono text-white/50 text-[11px]">
                {currentPhoto.location && <span>{currentPhoto.location}</span>}
                {currentPhoto.cameraInfo && <span>· {currentPhoto.cameraInfo}</span>}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
