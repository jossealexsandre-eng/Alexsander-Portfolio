import React, { useState, useEffect } from 'react';
import { X, ArrowUpRight, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  onContactClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroThreshold = Math.min(window.innerHeight * 0.72, 680);
      setScrolled(window.scrollY > heroThreshold);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'ABOUT', href: '#about' },
    { label: 'PHOTOGRAPHY', href: '#creative' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'WORK', href: '#work' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'CONTACT', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-navigation"
        aria-hidden={!scrolled && !mobileMenuOpen}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled || mobileMenuOpen
            ? 'translate-y-0 opacity-100 pointer-events-auto bg-[#F6F4F0]/95 dark:bg-[#141210]/94 backdrop-blur-md py-3 border-b border-[#E3DDD3] dark:border-white/10'
            : '-translate-y-full opacity-0 pointer-events-none py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Wordmark matching Hero */}
          <a
            id="nav-brand-logo"
            href="#hero"
            className="group inline-flex items-baseline gap-2 tracking-tight"
          >
            <span className="text-base md:text-lg font-black tracking-[-0.04em] text-[#FF4829] uppercase">
              JOSSE
            </span>
            <span className="text-[10px] font-mono tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E] uppercase hidden sm:inline">
              · Portfolio
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-nav-menu" aria-label="Sticky navigation" className="hidden md:flex items-center space-x-6 lg:space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-xs font-medium tracking-[0.1em] text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] dark:hover:text-[#FF4829] transition-colors relative py-1 group/link"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#FF4829] scale-x-0 origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/link:scale-x-100" />
              </a>
            ))}

            <ThemeToggle className="ml-1" />

            <a
              id="nav-cv-btn"
              href="/CV_Alexsander_Josse_Sulistio.pdf"
              download="CV_Alexsander_Josse_Sulistio.pdf"
              data-cursor="DOWNLOAD"
              className="inline-flex items-center space-x-1.5 text-xs font-semibold tracking-[0.1em] text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] dark:hover:text-[#FF4829] border border-[#171412]/25 dark:border-white/20 hover:border-[#FF4829] px-3.5 py-2 rounded-full transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>CV</span>
            </a>

            <button
              id="nav-cta-btn"
              type="button"
              onClick={onContactClick}
              data-cursor="LET'S TALK"
              className="inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full border border-[#171412]/35 dark:border-white/25 text-xs font-semibold tracking-[0.08em] uppercase text-[#171412] dark:text-[#F6F4F0] hover:bg-[#171412] hover:text-[#F6F4F0] dark:hover:bg-[#F6F4F0] dark:hover:text-[#171412] transition-colors cursor-pointer group"
            >
              <span>LET'S TALK</span>
              <span className="w-7 h-7 rounded-full bg-[#FF4829] text-[#F6F4F0] grid place-items-center transition-transform group-hover:scale-105">
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          </nav>

          {/* Mobile Actions */}
          <div className="flex items-center space-x-2.5 md:hidden">
            <ThemeToggle />
            <button
              id="mobile-talk-btn"
              type="button"
              onClick={onContactClick}
              className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F6F4F0] bg-[#FF4829] px-3 py-1.5 rounded-full cursor-pointer"
            >
              TALK ↗
            </button>
            <button
              id="mobile-menu-toggle-btn"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 rounded-full border border-[#171412]/15 dark:border-white/15 inline-flex items-center justify-center focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className="flex flex-col items-end justify-center gap-[4px] w-5 h-5" aria-hidden="true">
                <motion.span
                  className={`block w-5 h-[2px] rounded-full transition-colors duration-200 ${mobileMenuOpen ? 'bg-[#FF4829]' : 'bg-[#171412] dark:bg-[#F6F4F0]'
                    }`}
                  animate={mobileMenuOpen ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.span
                  className="block w-3.5 h-[2px] rounded-full bg-[#171412] dark:bg-[#F6F4F0]"
                  animate={mobileMenuOpen ? { opacity: 0, scaleX: 0, x: 6 } : { opacity: 1, scaleX: 1, x: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.span
                  className={`block w-5 h-[2px] rounded-full transition-colors duration-200 ${mobileMenuOpen ? 'bg-[#FF4829]' : 'bg-[#171412] dark:bg-[#F6F4F0]'
                    }`}
                  animate={mobileMenuOpen ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#F6F4F0] dark:bg-[#141210] flex flex-col justify-between p-8 md:hidden text-[#171412] dark:text-[#F6F4F0]"
          >
            <div className="flex items-center justify-between border-b border-[#E3DDD3] dark:border-white/10 pb-5">
              <span className="text-base font-black tracking-[-0.04em] text-[#FF4829] uppercase">
                JOSSE
              </span>
              <div className="flex items-center space-x-3">
                <ThemeToggle showLabels />
                <button
                  id="close-mobile-menu-btn"
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="flex flex-col space-y-5 py-8">
              {navLinks.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="text-2xl font-black tracking-tight text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#77716E] dark:text-[#A8A29E] font-mono">0{idx + 1}</span>
                </a>
              ))}
            </div>

            <div className="border-t border-[#E3DDD3] dark:border-white/10 pt-5 flex flex-col space-y-3">
              <a
                id="drawer-cv-btn"
                href="/CV_Alexsander_Josse_Sulistio.pdf"
                download="CV_Alexsander_Josse_Sulistio.pdf"
                className="w-full py-3.5 text-center rounded-full border border-[#171412]/30 dark:border-white/25 text-[#171412] dark:text-[#F6F4F0] text-xs font-semibold tracking-[0.16em] uppercase hover:border-[#FF4829] hover:text-[#FF4829] transition-colors flex items-center justify-center space-x-2"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>

              <button
                id="drawer-talk-btn"
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onContactClick();
                }}
                className="w-full py-3.5 text-center rounded-full bg-[#171412] dark:bg-[#F6F4F0] text-[#F6F4F0] dark:text-[#171412] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#FF4829] dark:hover:bg-[#FF4829] dark:hover:text-[#F6F4F0] transition-colors flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Let's Talk</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="text-[11px] font-mono text-[#77716E] dark:text-[#A8A29E] tracking-wider uppercase text-center pt-1">
                {PERSONAL_INFO.location} · {PERSONAL_INFO.origin}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
