import React from 'react';
import DoodleCrewFooter, { CrewMember, FooterColumn } from '@/components/ui/doodle-crew-footer';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const BANGPENOM_CREW: CrewMember[] = [
  { kind: 'yeti', letter: 0, seat: 'front', offset: -0.3, name: 'Bruno', says: 'Yuk ngopi di Easteria Biak!' },
  { kind: 'bird', letter: 1, seat: 'top', offset: 0.02, name: 'Pip', says: 'Follow @bangpenom dong!' },
  { kind: 'mushroom', letter: 3, seat: 'front', offset: 0.1, scale: 0.92, name: 'Morel', says: 'Code, lens, & visual stories.' },
  { kind: 'kid', letter: 5, seat: 'top', offset: -0.04, name: 'Juno', says: 'Bandung × Biak, Papua!' },
  { kind: 'ghost', letter: 7, seat: 'behind', offset: 0, name: 'Boo', says: 'Klik proyeknya, keren lho!' },
  { kind: 'cat', letter: 8, seat: 'front', offset: 0.38, flip: true, name: 'Patch', says: 'Cek @alxv.films buat foto lainnya.' },
];

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Explore',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Photography', href: '#creative' },
      { label: 'Experience', href: '#experience' },
      { label: 'Achievement', href: '#achievement' },
    ],
  },
  {
    title: 'Selected Work',
    links: [
      { label: 'E-TIFA Fisheries', href: '#work' },
      { label: 'Maranatha Pro League', href: '#work' },
      { label: 'Easteria Biak', href: '#work' },
      { label: 'Skills', href: '#skills' },
    ],
  },
  {
    title: 'Creative',
    links: [
      { label: '@bangpenom', href: PERSONAL_INFO.socials.personalInstagram.url, external: true },
      { label: '@alxv.films', href: PERSONAL_INFO.socials.photographyInstagram.url, external: true },
      { label: 'Easteria IG', href: 'https://instagram.com/hello.easteria', external: true },
      { label: 'Work Experience', href: '#experience' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Send a Message', href: '#contact' },
      { label: 'LinkedIn', href: PERSONAL_INFO.socials.linkedin.url, external: true },
      { label: 'Email Directly', href: `mailto:${PERSONAL_INFO.email}` },
      { label: 'Download CV', href: '/CV_Alexsander_Josse_Sulistio.pdf' },
    ],
  },
];

export const Footer: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="w-full border-t border-[#E3DDD3] dark:border-white/10">
      <DoodleCrewFooter
        wordmark="BANGPENOM"
        brand="bangpenom"
        blurb="Alexsander Josse, Creative Technologist & Visual Storyteller crafting web systems, photography, and digital brand experiences between Bandung & Biak, Papua."
        tagline=""
        columns={FOOTER_COLUMNS}
        actions={[]}
        crew={BANGPENOM_CREW}
        doodles={['flame', 'star', 'sparkle', 'bolt', 'heart', 'plane', 'spiral']}
        doodleCount={10}
        palette={
          isDark
            ? { background: '#141210', ink: '#F6F4F0', accent: '#FF4829' }
            : { background: '#F6F4F0', ink: '#171412', accent: '#FF4829' }
        }
        fontFamily="'Inter', 'Arial Black', sans-serif"
        serifFamily="'Figtree', Georgia, serif"
        copyright="© 2026 BANGPENOM · Alexsander Josse Sulistio. Bandung & Biak, Papua."
        legal={[]}
        socials={[
          { label: '@bangpenom', href: PERSONAL_INFO.socials.personalInstagram.url, external: true },
          { label: '@alxv.films', href: PERSONAL_INFO.socials.photographyInstagram.url, external: true },
          { label: 'LinkedIn', href: PERSONAL_INFO.socials.linkedin.url, external: true },
        ]}
        backToTop
        height="520px"
      />
    </div>
  );
};
