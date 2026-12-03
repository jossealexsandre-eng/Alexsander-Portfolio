import React, { useState, useCallback, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { GlobalIntroSplash } from './components/GlobalIntroSplash';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Introduction } from './components/Introduction';
import { WorkAndExperience, WorkExperienceTab } from './components/WorkAndExperience';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CreativeGallery } from './components/CreativeGallery';
import { Achievement } from './components/Achievement';
import { AboutMe } from './components/AboutMe';
import { Capabilities } from './components/Capabilities';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WaveDivider } from './components/WaveDivider';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Project } from './types';
import { PROJECTS } from './data/portfolioData';

function PortfolioApp() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [introOpened, setIntroOpened] = useState(false);
  const [workTab, setWorkTab] = useState<WorkExperienceTab>('experience');

  const handleIntroOpen = useCallback(() => {
    setIntroOpened(true);
  }, []);

  const handleOpenCaseStudyById = useCallback((projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) {
      setSelectedProject(found);
    }
  }, []);

  // Automatically sync #experience and #work links from Hero, Navbar, and Footer to the matching tab
  useEffect(() => {
    const syncHashTab = () => {
      if (window.location.hash === '#experience') {
        setWorkTab('experience');
      } else if (window.location.hash === '#work' || window.location.hash === '#studio-archive') {
        setWorkTab('work');
      }
    };

    const handleDocumentAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      const href = anchor?.getAttribute('href');
      if (href === '#experience') {
        setWorkTab('experience');
      } else if (href === '#work' || href === '#studio-archive') {
        setWorkTab('work');
      }
    };

    const handleCustomTabEvent = (e: Event) => {
      const detail = (e as CustomEvent<WorkExperienceTab>).detail;
      if (detail === 'work' || detail === 'experience') {
        setWorkTab(detail);
      }
    };

    syncHashTab();
    window.addEventListener('hashchange', syncHashTab);
    window.addEventListener('portfolio:work-tab', handleCustomTabEvent);
    document.addEventListener('click', handleDocumentAnchorClick, true);
    return () => {
      window.removeEventListener('hashchange', syncHashTab);
      window.removeEventListener('portfolio:work-tab', handleCustomTabEvent);
      document.removeEventListener('click', handleDocumentAnchorClick, true);
    };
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
        {/* Global: Custom Cursor (desktop pointer only, yields to Elias InkCursor in hero) */}
        <CustomCursor />

        {/* Global: Scroll Progress Bar */}
        <ScrollProgress />

        {/* Sticky Editorial Navigation (appears cleanly after scrolling past Hero) */}
        <Navbar onContactClick={scrollToContact} />

        <main>
          {/* Hero Section (synced with GlobalIntroSplash on both Mobile & Desktop) */}
          <Hero onContactClick={scrollToContact} introStarted={introOpened} />

          <WaveDivider
            fromLight="#F6F4F0"
            toLight="#FFFFFF"
            fromDark="#F6F4F0"
            toDark="#1B1816"
            mobileFromLight="#141714"
            mobileFromDark="#141714"
          />

          {/* 01 / Introduction */}
          <Introduction />

          <WaveDivider
            fromLight="#FFFFFF"
            toLight="#F2ECE2"
            fromDark="#1B1816"
            toDark="#141210"
            reverse
          />

          {/* 02 / About Me & Education */}
          <AboutMe />

          <WaveDivider
            fromLight="#F2ECE2"
            toLight="#FFFFFF"
            fromDark="#141210"
            toDark="#1B1816"
            overlayTop
          />

          {/* 03 / Creative Portfolio: Through My Lens */}
          <CreativeGallery />

          <WaveDivider
            fromLight="#FFFFFF"
            toLight="#F6F4F0"
            fromDark="#1B1816"
            toDark="#141210"
            reverse
          />

          {/* 04 / Unified Work & Experience Hub (Selected Work | Work Experience Tabs) */}
          <WorkAndExperience
            activeTab={workTab}
            onChangeTab={setWorkTab}
            onOpenCaseStudy={(proj) => setSelectedProject(proj)}
            onOpenCaseStudyById={handleOpenCaseStudyById}
          />

          <WaveDivider
            fromLight="#F6F4F0"
            toLight="#EFE9DF"
            fromDark="#141210"
            toDark="#1B1816"
          />

          {/* 05 / Achievement */}
          <Achievement />

          <WaveDivider
            fromLight="#EFE9DF"
            toLight="#F6F4F0"
            fromDark="#1B1816"
            toDark="#141210"
            reverse
          />

          {/* 06 / Skills & Logo Marquee */}
          <Capabilities />

          <WaveDivider
            fromLight="#F6F4F0"
            toLight="#FFFFFF"
            fromDark="#141210"
            toDark="#1B1816"
          />

          {/* Contact & Socials */}
          <ContactSection onOpenMessageModal={scrollToContact} />
        </main>

        <WaveDivider
          fromLight="#FFFFFF"
          toLight="#F6F4F0"
          fromDark="#1B1816"
          toDark="#141210"
          reverse
        />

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
