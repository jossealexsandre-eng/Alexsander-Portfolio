import React, { useState, useCallback } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { GlobalIntroSplash } from './components/GlobalIntroSplash';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { SelectedWork } from './components/SelectedWork';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CreativeGallery } from './components/CreativeGallery';
import { Experience } from './components/Experience';
import { Achievement } from './components/Achievement';
import { AboutMe } from './components/AboutMe';
import { Capabilities } from './components/Capabilities';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Project } from './types';
import { PROJECTS } from './data/portfolioData';

function PortfolioApp() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [introOpened, setIntroOpened] = useState(false);

  const handleIntroOpen = useCallback(() => {
    setIntroOpened(true);
  }, []);

  const scrollToContact = () => {
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F4F0] dark:bg-[#141210] text-[#171412] dark:text-[#F6F4F0] selection:bg-[#FF4829] selection:text-[#F6F4F0] transition-colors duration-300 relative overflow-x-clip">
      {/* Global 2.5s Intro Animation rendered on top of everything via Portal */}
      <GlobalIntroSplash onOpen={handleIntroOpen} />

      <div className="relative z-10">
        {/* ─── Global: Custom Cursor (desktop pointer only, yields to Elias InkCursor in hero) ─── */}
        <CustomCursor />

        {/* ─── Global: Scroll Progress Bar ─── */}
        <ScrollProgress />

        {/* ─── Sticky Editorial Navigation (appears cleanly after scrolling past Hero) ─── */}
        <Navbar onContactClick={scrollToContact} />

        <div>
          {/* Hero Section (synced with GlobalIntroSplash on both Mobile & Desktop) */}
          <Hero onContactClick={scrollToContact} introStarted={introOpened} />

          {/* 01 / Introduction */}
          <Introduction />

          {/* 02 / About Me & Education */}
          <AboutMe />

          {/* 03 / Creative Portfolio: Through My Lens */}
          <CreativeGallery />

          {/* 04 / Work Experience */}
          <Experience />

          {/* 05 / Achievement */}
          <Achievement />

          {/* 06 / Selected Work */}
          <SelectedWork onOpenCaseStudy={(proj) => setSelectedProject(proj)} />

          {/* 07 / Skills & Logo Marquee */}
          <Capabilities />

          {/* Contact & Socials */}
          <ContactSection onOpenMessageModal={scrollToContact} />
        </div>

        {/* Footer */}
        <Footer />

        {/* Case Study Detail Modal Overlay */}
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectAnother={(proj) => setSelectedProject(proj)}
          allProjects={PROJECTS}
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}
