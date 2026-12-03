import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import {
  EXPERIENCES,
  STUDIO_799HI_LOGO,
  STUDIO_799HI_SITES,
} from '../data/portfolioData';
import { ExperienceItem } from '../types';
import { SectionHeader } from './SectionHeader';
import { useTheme } from '../context/ThemeContext';
import JournalSpreadCarousel, {
  type JournalSpread,
} from '@/components/ui/journal-spread-carousel';
import {
  SocialPhoneShowcase,
  type SocialPhoneAccount,
} from '@/components/ui/SocialPhoneShowcase';
import easteriaLogo from '../assets/easteria-logo.png';
import etifaLogo from '../assets/etifa-logo.png';
import fsiLogo from '../assets/fsi-logo.png';
import fsiLogoDark from '../assets/fsi-logo-dark.png';
import bowlahLogo from '../assets/bowlah-logo.png';
import bowlah1 from '../assets/freeandsafe/bowlah-1.jpg';
import bowlah2 from '../assets/freeandsafe/bowlah-2.jpg';
import bowlah3 from '../assets/freeandsafe/bowlah-3.jpg';
import bowlah4 from '../assets/freeandsafe/bowlah-4.jpg';
import bowlah5 from '../assets/freeandsafe/bowlah-5.jpg';
import bowlah6 from '../assets/freeandsafe/bowlah-6.jpg';
import bowlah7 from '../assets/freeandsafe/bowlah-7.jpg';
import bowlah8 from '../assets/freeandsafe/bowlah-8.jpg';
import bowlah9 from '../assets/freeandsafe/bowlah-9.jpg';
import bowlah10 from '../assets/freeandsafe/bowlah-10.jpg';
import bowlah11 from '../assets/freeandsafe/bowlah-11.jpg';
import bowlah12 from '../assets/freeandsafe/bowlah-12.jpg';
import fsi1 from '../assets/freeandsafe/fsi-1.jpg';
import fsi2 from '../assets/freeandsafe/fsi-2.jpg';
import fsi3 from '../assets/freeandsafe/fsi-3.jpg';
import fsi4 from '../assets/freeandsafe/fsi-4.jpg';
import fsi5 from '../assets/freeandsafe/fsi-5.jpg';
import fsi6 from '../assets/freeandsafe/fsi-6.jpg';
import fsi7 from '../assets/freeandsafe/fsi-7.jpg';
import fsi8 from '../assets/freeandsafe/fsi-8.jpg';
import fsi9 from '../assets/freeandsafe/fsi-9.jpg';
import fsi10 from '../assets/freeandsafe/fsi-10.jpg';
import fsi11 from '../assets/freeandsafe/fsi-11.jpg';
import fsi12 from '../assets/freeandsafe/fsi-12.jpg';
import ukorSocial from '../assets/ukor-social.jpg';
import ukorSpeech from '../assets/ukor-speech.jpg';
import ukorEvent from '../assets/ukor-event.jpg';
import ukorTeam from '../assets/ukor-team.jpg';
import ukorPodium from '../assets/ukor-podium.jpg';
import ukorSportsSpeech from '../assets/ukor-sports-speech.jpg';
import ukorCoaching from '../assets/ukor-coaching.jpg';
import ukorCampTeam from '../assets/ukor-camp-team.jpg';
import ukorTeamSelfie from '../assets/ukor-team-selfie.jpg';
import ukorLogo from '../assets/ukor-logo.png';
import psVictorPortrait from '../assets/ps-victor-portrait.jpg';
import psVictorForeverYoung from '../assets/ps-victor-forever-young.jpg';
import psVictorRunInGod from '../assets/ps-victor-run-in-god.jpg';

interface GalleryPhoto {
  src: string;
  label: string;
  role?: string;
  caption: string;
  objectPosition?: string;
  liveUrl?: string;
  displayUrl?: string;
}

const STUDIO_799HI_MEDIA: GalleryPhoto[] = STUDIO_799HI_SITES.map((site) => ({
  src: site.src,
  label: site.label,
  role: site.role,
  caption: site.caption,
  objectPosition: site.objectPosition,
  liveUrl: site.liveUrl,
  displayUrl: site.displayUrl,
}));

const STUDIO_799HI_JOURNAL_SPREADS: JournalSpread[] = STUDIO_799HI_SITES.map((site) => ({
  id: `studio-${site.id}`,
  label: site.label,
  paper: '#f4efe6',
  alt: `${site.label} website preview built by 799Hi Creatives`,
  prints: [
    {
      src: site.src,
      alt: `${site.label} website screenshot`,
      x: 6,
      y: 8,
      w: 88,
      rotate: 0,
      clean: true,
      aspectRatio: '16/9',
      imagePosition: site.objectPosition ?? '50% 0%',
    },
  ],
  notes: [
    {
      x: 6,
      y: 74,
      w: 42,
      style: 'plain',
      title: site.label,
      body: site.role,
    },
    {
      x: 54,
      y: 79,
      w: 40,
      style: 'plain',
      body: site.displayUrl,
    },
  ],
}));

const FREE_AND_SAFE_ACCOUNTS: SocialPhoneAccount[] = [
  {
    id: 'bowlah',
    tabLabel: 'Bowlah! · @bowlah.id',
    handle: 'bowlah.id',
    name: 'Bowlah! Rice Bowl & Noodle',
    category: 'Social Enterprise Culinary Brand',
    avatarSrc: bowlahLogo,
    avatarBgClass: 'bg-[#FFB74A]',
    logoLightSrc: bowlahLogo,
    logoClassName: 'h-12 w-auto object-contain shrink-0',
    postsCount: '413',
    followersCount: '946',
    bio: 'We donate 100% profit #WeNeedYou · Authentic flavored rice bowl made with love · Kantin Eureka Univ. Maranatha',
    summary:
      'Leading creative design, food photography, short-form reels videography, and daily social media content for Bowlah!, the culinary social enterprise under Free and Safe Indonesia.',
    deliverables: [
      'Creative Design',
      'Food Photography',
      'Reels Videography',
      'Social Media Strategy',
    ],
    instagramUrl: 'https://www.instagram.com/bowlah.id/',
    posts: [
      {
        src: bowlah1,
        label: '1 Bowlah! 1 Dukungan',
        caption: 'Social impact campaign photography and visual design for Bowlah! (@bowlah.id).',
      },
      {
        src: bowlah2,
        label: 'Behind the Kitchen',
        caption: 'Short-form reel videography capturing kitchen production at Kantin Eureka Maranatha.',
        isReel: true,
      },
      {
        src: bowlah3,
        label: 'Seblak Chicken Rice',
        caption: 'Product photography and GrabFood promotional graphic design.',
      },
      {
        src: bowlah4,
        label: 'Black Pepper Chicken',
        caption: 'Playful campaign poster design highlighting the Black Pepper Chicken menu.',
      },
      {
        src: bowlah5,
        label: 'POV: Ngonten Sama Talent',
        caption: 'Short-form comedy reel direction, filming, and video editing.',
        isReel: true,
      },
      {
        src: bowlah6,
        label: 'Chicken Salted Egg · This or That',
        caption: 'Interactive engagement visual comparing signature rice bowl sauces.',
      },
      {
        src: bowlah7,
        label: 'Bowlah Bazaar',
        caption: 'Event coverage videography and promotional reel at Bowlah! Bazaar.',
        isReel: true,
      },
      {
        src: bowlah8,
        label: 'Mieteor Bowlah',
        caption: 'Food photography and high-impact promotional feed design.',
      },
      {
        src: bowlah9,
        label: 'POV: Mau Pesen Tapi Lupa Bawa Duit',
        caption: 'Relatable store skit reel shot and edited for Instagram Reels.',
        isReel: true,
      },
      {
        src: bowlah10,
        label: '1 Porsi Mana Cukup?',
        caption: 'Dual-bowl promotional creative design for social media campaigns.',
      },
      {
        src: bowlah11,
        label: 'Behind the Edit · Gen Z Creator',
        caption: 'Behind-the-scenes short-form reel production in the kitchen.',
        isReel: true,
      },
      {
        src: bowlah12,
        label: 'Lebih Asik Makan Bareng Bestie',
        caption: 'Lifestyle product photography and community engagement post.',
      },
    ],
  },
  {
    id: 'fsi-official',
    tabLabel: 'FSI Official · @freeandsafe.id',
    handle: 'freeandsafe.id',
    name: 'Free and Safe Indonesia Foundation',
    category: 'Nonprofit Organization · Bandung & Bali',
    avatarSrc: fsiLogo,
    avatarBgClass: 'bg-white',
    logoLightSrc: fsiLogo,
    logoDarkSrc: fsiLogoDark,
    logoClassName: 'h-11 w-auto max-w-[116px] object-contain shrink-0',
    postsCount: '887',
    followersCount: '2,287',
    bio: 'Home of Hope and Future | Transition Home & Center of Hope · Providing the 2nd chance that we all deserve',
    summary:
      'Producing documentary photography, event videography, scholarship storytelling reels, and structured visual feed layouts for the official Free and Safe Indonesia Foundation account.',
    deliverables: [
      'Campaign Design',
      'Event Videography',
      'Documentary Photography',
      'Official Account Content',
    ],
    instagramUrl: 'https://www.instagram.com/freeandsafe.id/',
    posts: [
      {
        src: fsi1,
        label: 'What Happens When Someone Believes in You?',
        caption: 'Master degree scholarship storytelling visual for Feri and Rikzar.',
      },
      {
        src: fsi2,
        label: '733 Miles',
        caption: 'Documentary short-form reel edited for @freeandsafe.id.',
        isReel: true,
      },
      {
        src: fsi3,
        label: 'Where Dreams Begin',
        caption: 'Scholarship for Grace editorial portrait and campaign design.',
      },
      {
        src: fsi4,
        label: 'Maranatha University Internship',
        caption: 'Institutional partnership photography and official announcement layout.',
      },
      {
        src: fsi5,
        label: 'Bandung City Inter-Prison Futsal Tournament',
        caption: 'Sports tournament videography and highlight reel production.',
        isReel: true,
      },
      {
        src: fsi6,
        label: 'UNIBI Internship Program',
        caption: 'Campus collaboration documentation and feed design.',
      },
      {
        src: fsi7,
        label: 'Liga Futsal Anak Binaan',
        caption: 'Community sports documentation photography and graphic layout.',
      },
      {
        src: fsi8,
        label: 'Kids Olympic 2026',
        caption: 'Youth sports event videography and reel coverage.',
        isReel: true,
      },
      {
        src: fsi9,
        label: 'Sportswear Donation Outreach',
        caption: 'Community outreach photography and social media storytelling.',
      },
      {
        src: fsi10,
        label: 'Bali Bulldogs Cup V 2026 Champions',
        caption: 'Championship team photography and milestone announcement visual.',
      },
      {
        src: fsi11,
        label: '#FSIChangeMakers',
        caption: 'Volunteer community spotlight photography and editorial design.',
      },
      {
        src: fsi12,
        label: 'Community Economic Empowerment',
        caption: 'Field program documentation photography and social layout.',
      },
    ],
  },
];

const ExperienceLogoBadge: React.FC<{
  expId: string;
  organization: string;
  isDark: boolean;
}> = ({
  expId,
  organization,
  isDark,
}) => {
  const slotClass =
    'inline-flex items-center justify-end h-9 sm:h-10 shrink-0 select-none';

  switch (expId) {
    case '799hi-creatives':
      return (
        <div className={slotClass} title={organization}>
          <img
            src={STUDIO_799HI_LOGO}
            alt="799Hi Creatives Logo"
            width={104}
            height={26}
            className="h-6 sm:h-7 w-auto max-w-[108px] object-contain"
          />
        </div>
      );
    case 'easteria-marketing':
      return (
        <div className={slotClass} title={organization}>
          <img
            src={easteriaLogo}
            alt="Easteria Logo"
            width={104}
            height={36}
            className="h-8 sm:h-9 w-auto max-w-[108px] object-contain dark:brightness-125"
          />
        </div>
      );
    case 'ukor-maranatha':
      return (
        <div className={slotClass} title={organization}>
          <img
            src={ukorLogo}
            alt="UKOR Maranatha Logo"
            width={40}
            height={40}
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </div>
      );
    case 'fisheries-biak':
      return (
        <div className={slotClass} title={organization}>
          <img
            src={etifaLogo}
            alt="E-TIFA Logo"
            width={108}
            height={34}
            className="h-7 sm:h-8 w-auto max-w-[112px] object-contain dark:invert dark:opacity-90"
          />
        </div>
      );
    case 'free-and-safe':
      return (
        <div className={slotClass} title={organization}>
          <img
            src={isDark ? fsiLogoDark : fsiLogo}
            alt="Free and Safe Indonesia Foundation Logo"
            width={116}
            height={42}
            className="h-9 sm:h-10 w-auto max-w-[116px] object-contain"
          />
        </div>
      );
    case 'ps-victor-waang':
      return (
        <div className={slotClass} title={organization} aria-label={`${organization} monogram`}>
          <span className="text-sm sm:text-base font-black tracking-[0.04em] text-[#171412]/80 dark:text-[#F6F4F0]/80">
            VW
          </span>
        </div>
      );
    default:
      return null;
  }
};

const PS_VICTOR_MEDIA: GalleryPhoto[] = [
  {
    src: psVictorPortrait,
    label: 'Portrait',
    role: 'Key Visual',
    caption: 'Studio portrait for Ps. Victor Waang spiritual media identity',
    objectPosition: '50% 20%',
  },
  {
    src: psVictorForeverYoung,
    label: 'Forever Young',
    role: 'Editorial Poster',
    caption: 'Forever Young sermon poster and collage typography for Ps. Victor Waang',
    objectPosition: '50% 45%',
  },
  {
    src: psVictorRunInGod,
    label: 'Run in God',
    role: 'Reel Visual',
    caption: 'Run in God short form reel cover and visual direction for Ps. Victor Waang',
    objectPosition: '50% 42%',
  },
];

const PS_VICTOR_JOURNAL_SPREADS: JournalSpread[] = [
  {
    id: 'ps-victor-portrait',
    label: 'Key Visual Portrait',
    paper: '#272a30',
    alt: 'Studio portrait for Ps. Victor Waang spiritual media identity',
    prints: [
      {
        src: psVictorPortrait,
        alt: 'Studio portrait of Ps. Victor Waang',
        x: 7,
        y: 8,
        w: 35,
        rotate: -1.5,
        caption: 'Studio Portrait',
        imagePosition: '50% 18%',
        aspectRatio: '2/3',
      },
      {
        src: psVictorForeverYoung,
        alt: 'Forever Young poster preview',
        x: 60,
        y: 49,
        w: 24,
        rotate: 4,
        tape: true,
        caption: 'Series Preview',
        imagePosition: '50% 25%',
      },
    ],
    notes: [
      {
        x: 56,
        y: 12,
        w: 36,
        rotate: 1.5,
        title: 'Ps. Victor Waang',
        body: 'Spiritual content direction, portraits, and visual identity.',
      },
    ],
  },
  {
    id: 'ps-victor-forever-young',
    label: 'Forever Young',
    paper: '#edeae3',
    alt: 'Forever Young sermon poster and collage typography for Ps. Victor Waang',
    prints: [
      {
        src: psVictorPortrait,
        alt: 'Key visual studio portrait',
        x: 10,
        y: 48,
        w: 24,
        rotate: -3.5,
        tape: true,
        caption: 'Key Visual',
        captionTone: 'dark',
        imagePosition: '50% 18%',
      },
      {
        src: psVictorForeverYoung,
        alt: 'Forever Young editorial sermon poster',
        x: 56,
        y: 5,
        w: 36,
        rotate: 1.5,
        tape: true,
        aspectRatio: '9/16',
        imagePosition: '50% 50%',
      },
    ],
    notes: [
      {
        x: 6,
        y: 12,
        w: 36,
        rotate: -2,
        title: 'Forever Young.',
        body: 'Sermon poster art direction with torn archival collage.',
      },
    ],
  },
  {
    id: 'ps-victor-run-in-god',
    label: 'Run in God',
    paper: '#e4e0d8',
    alt: 'Run in God short form reel cover and visual direction for Ps. Victor Waang',
    prints: [
      {
        src: psVictorRunInGod,
        alt: 'Run in God vertical reel cover',
        x: 7,
        y: 5,
        w: 36,
        rotate: -1.5,
        tape: true,
        aspectRatio: '9/16',
        imagePosition: '50% 50%',
      },
      {
        src: psVictorPortrait,
        alt: 'Ps. Victor Waang portrait inset',
        x: 60,
        y: 49,
        w: 24,
        rotate: -3,
        caption: 'Identity',
        imagePosition: '50% 18%',
      },
    ],
    notes: [
      {
        x: 56,
        y: 12,
        w: 36,
        rotate: 2,
        title: 'Run in God',
        body: 'Short-form reel visual blending vermilion script and film grain.',
      },
    ],
  },
  {
    id: 'ps-victor-archive',
    label: 'Editorial Archive',
    paper: '#efe8da',
    alt: 'Complete visual direction archive for Ps. Victor Waang',
    prints: [
      {
        src: psVictorPortrait,
        alt: 'Studio portrait',
        x: 5,
        y: 9,
        w: 21,
        rotate: -4,
        caption: 'Portrait',
        imagePosition: '50% 18%',
      },
      {
        src: psVictorForeverYoung,
        alt: 'Forever Young poster',
        x: 26,
        y: 34,
        w: 21,
        rotate: 3,
        tape: true,
        caption: 'Forever Young',
        captionTone: 'dark',
        aspectRatio: '2/3',
        imagePosition: '50% 35%',
      },
      {
        src: psVictorRunInGod,
        alt: 'Run in God reel visual',
        x: 55,
        y: 8,
        w: 21,
        rotate: -2.5,
        tape: true,
        caption: 'Run in God',
        captionTone: 'dark',
        aspectRatio: '2/3',
        imagePosition: '50% 42%',
      },
    ],
    notes: [
      {
        x: 55,
        y: 63,
        w: 38,
        rotate: 1.5,
        title: 'Spiritual Media',
        body: 'Video reels, sermon posters, and consistent visual direction.',
      },
    ],
  },
];

const PS_VICTOR_SPREAD_TO_MEDIA = [0, 1, 2, 0];

const UKOR_MOMENTS: GalleryPhoto[] = [
  {
    src: ukorPodium,
    label: 'Presidential Address',
    caption: 'Official University Podium and Inauguration Address at Universitas Kristen Maranatha',
    objectPosition: 'center 55%',
  },
  {
    src: ukorSportsSpeech,
    label: 'Tournament Leadership',
    caption: 'Opening Remarks and Leadership Speech at UKOR Sports Championship',
    objectPosition: 'center 20%',
  },
  {
    src: ukorTeam,
    label: 'UKOR United',
    caption: 'Official UKOR Core Committee Studio Team Portrait',
    objectPosition: 'center center',
  },
  {
    src: ukorCoaching,
    label: 'ICONIC 2K25 Coaching',
    caption: 'Orientation, Coaching and Mentoring New Student Organization Members',
    objectPosition: 'center 22%',
  },
  {
    src: ukorCampTeam,
    label: 'ICONIC 2K25 Assembly',
    caption: 'Together as Champion, Full UKOR Committee and Organization Camp Delegation',
    objectPosition: 'center center',
  },
  {
    src: ukorTeamSelfie,
    label: 'Committee Synergy',
    caption: 'UKOR Core Committee and Leadership Team Bonding',
    objectPosition: 'center 35%',
  },
  {
    src: ukorSpeech,
    label: 'Official Representation',
    caption: 'Representing UKOR Maranatha at Institutional Forum',
    objectPosition: 'center 60%',
  },
  {
    src: ukorEvent,
    label: 'Program Directorship',
    caption: 'Official UKOR Sports Competition Organization and Operational Coordination',
    objectPosition: 'center 25%',
  },
  {
    src: ukorSocial,
    label: 'Digital Engagement',
    caption: 'Creative Direction and Social Media Content Strategy for Sports Organization',
    objectPosition: 'center 30%',
  },
];

const UKOR_JOURNAL_SPREADS: JournalSpread[] = [
  {
    id: 'inauguration',
    label: 'Presidential Address',
    image: ukorSpeech,
    alt: 'Representing UKOR Maranatha at institutional forum',
    imagePosition: '50% 35%',
    paper: '#1b1815',
    prints: [
      {
        src: ukorPodium,
        alt: 'Official university podium address at Universitas Kristen Maranatha',
        x: 73,
        y: 11,
        w: 21,
        rotate: 5,
        caption: 'Maranatha Podium',
        imagePosition: '50% 58%',
      },
    ],
    notes: [
      {
        x: 6,
        y: 12,
        w: 25,
        rotate: -3,
        title: 'Inauguration',
        body: 'Stepping up as President of UKOR Maranatha 2025.',
      },
    ],
  },
  {
    id: 'tournament-speech',
    label: 'Tournament Leadership',
    image: ukorSportsSpeech,
    alt: 'Opening remarks and leadership speech at UKOR Sports Championship',
    imagePosition: '50% 24%',
    paper: '#27231f',
    prints: [
      {
        src: ukorPodium,
        alt: 'University podium moment with trophies',
        x: 76,
        y: 50,
        w: 19,
        rotate: 5,
        tape: true,
        caption: 'Opening Night',
        imagePosition: '50% 56%',
      },
    ],
    notes: [
      {
        x: 5,
        y: 62,
        w: 26,
        rotate: -2,
        title: 'Game Day',
        body: 'Opening remarks and campus championship operations.',
      },
    ],
  },
  {
    id: 'ukor-united',
    label: 'UKORIAN United',
    image: ukorTeam,
    alt: 'Official UKOR Core Committee studio team portrait',
    imagePosition: '50% 42%',
    paper: '#3c362e',
    notes: [
      {
        x: 4,
        y: 6,
        w: 28,
        rotate: -2,
        style: 'ink',
        title: 'UKOR United',
        body: 'Core committee, 2025.',
      },
    ],
  },
  {
    id: 'sport-and-kindness',
    label: 'Sport & Kindness',
    image: ukorEvent,
    alt: 'UKOR Maranatha Sport and Kindness community outreach event',
    imagePosition: '50% 58%',
    paper: '#2c2723',
    prints: [
      {
        src: ukorSocial,
        alt: 'Community outreach moment during Sport and Kindness',
        x: 74,
        y: 6,
        w: 20,
        rotate: 5,
        caption: '28 Juni 2025',
        imagePosition: '50% 25%',
      },
    ],
    notes: [
      {
        x: 5,
        y: 7,
        w: 27,
        rotate: -2,
        title: 'Sport & Kindness',
        body: 'My body, my power. Community outreach day.',
      },
    ],
  },
  {
    id: 'iconic-coaching',
    label: 'ICONIC 2K25 Coaching',
    image: ukorCoaching,
    alt: 'Orientation, coaching, and mentoring new student organization members',
    imagePosition: '50% 24%',
    paper: '#2c1e19',
    prints: [
      {
        src: ukorCampTeam,
        alt: 'ICONIC 2K25 full camp delegation',
        x: 75,
        y: 12,
        w: 20,
        rotate: 5,
        tape: true,
        caption: 'Camp Delegation',
      },
    ],
    notes: [
      {
        x: 6,
        y: 67,
        w: 30,
        rotate: -2,
        style: 'ink',
        title: 'ICONIC 2K25',
        body: 'Orientation, coaching, and mentoring new members.',
      },
    ],
  },
  {
    id: 'camp-assembly',
    label: 'ICONIC 2K25 Assembly',
    image: ukorCampTeam,
    alt: 'Together as Champion, full UKOR committee and camp delegation',
    imagePosition: '50% 52%',
    paper: '#2c241d',
    prints: [
      {
        src: ukorTeamSelfie,
        alt: 'UKOR core committee and leadership team bonding selfie',
        x: 75,
        y: 5,
        w: 19,
        rotate: 4,
        caption: 'Committee Energy',
        imagePosition: '50% 40%',
      },
    ],
    notes: [
      {
        x: 6,
        y: 6,
        w: 34,
        rotate: -1,
        style: 'ink',
        title: 'Together as Champion',
        body: 'Full UKOR 2025 camp delegation.',
      },
    ],
  },
  {
    id: 'year-in-frames',
    label: 'Year in Frames',
    paper: '#efe8da',
    alt: 'Scrapbook collage of UKOR Maranatha 2025 highlights',
    prints: [
      {
        src: ukorPodium,
        alt: 'Presidential podium address',
        x: 6,
        y: 10,
        w: 21,
        rotate: -4,
        caption: 'Inauguration',
        imagePosition: '50% 56%',
      },
      {
        src: ukorTeamSelfie,
        alt: 'UKOR crew bonding selfie',
        x: 25,
        y: 42,
        w: 21,
        rotate: 4,
        caption: 'UKOR Crew',
        imagePosition: '50% 40%',
      },
      {
        src: ukorSocial,
        alt: 'Sport and Kindness community moment',
        x: 56,
        y: 8,
        w: 21,
        rotate: 3,
        tape: true,
        caption: 'Outreach',
        captionTone: 'dark',
        imagePosition: '50% 24%',
      },
    ],
    notes: [
      {
        x: 56,
        y: 60,
        w: 36,
        rotate: -2,
        title: 'UKOR Maranatha 2025',
        body: 'One full year of sports, leadership, and brotherhood.',
      },
    ],
  },
];

const UKOR_SPREAD_TO_MOMENT = [0, 1, 2, 7, 3, 4, 5];

interface LightboxState {
  eyebrow: string;
  footerNote: string;
  photos: GalleryPhoto[];
  index: number;
  largePortrait?: boolean;
}

interface ExperienceParallaxRowProps {
  exp: ExperienceItem;
  index: number;
  isDark: boolean;
  reducedMotion: boolean;
  onOpenLightbox: (state: LightboxState) => void;
  onOpenCaseStudyById?: (projectId: string) => void;
  onJumpToStudioArchive?: () => void;
}

const ExperienceParallaxRow: React.FC<ExperienceParallaxRowProps> = ({
  exp,
  index,
  isDark,
  reducedMotion,
  onOpenLightbox,
  onOpenCaseStudyById,
  onJumpToStudioArchive,
}) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const indexParallaxY = useTransform(
    smoothProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [26, -26]
  );
  const indexOpacity = useTransform(
    smoothProgress,
    [0, 0.25, 0.75, 1],
    reducedMotion ? [1, 1, 1, 1] : [0.28, 1, 1, 0.4]
  );

  const contentY = useTransform(
    smoothProgress,
    [0, 0.26],
    reducedMotion ? [0, 0] : [28, 0]
  );
  const contentOpacity = useTransform(
    smoothProgress,
    [0, 0.2],
    reducedMotion ? [1, 1] : [0.22, 1]
  );

  const formattedNumber = String(index + 1).padStart(2, '0');

  return (
    <article
      ref={rowRef}
      className="relative py-8 md:py-11 border-t border-[#E3DDD3] dark:border-white/10 first:border-t-0 first:pt-2"
    >
      {/* Timeline Node Dot aligned with Left Spine */}
      <span
        aria-hidden="true"
        className={`hidden md:block absolute -left-[36.5px] w-2.5 h-2.5 rounded-full bg-[#F6F4F0] dark:bg-[#141210] border-2 border-[#FF4829] ${
          index === 0 ? 'top-[20px]' : 'top-[52px]'
        }`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
        {/* Left Parallax Meta Column */}
        <motion.div
          style={{ y: indexParallaxY, opacity: indexOpacity }}
          className="lg:col-span-3 space-y-1.5 will-change-transform"
        >
          <span className="block text-4xl sm:text-5xl font-black tracking-[-0.04em] text-[#171412]/12 dark:text-[#F6F4F0]/12 leading-none select-none">
            {formattedNumber}
          </span>
          <p className="text-xs font-mono font-semibold tracking-[0.14em] uppercase text-[#FF4829]">
            {exp.period}
          </p>
          <p className="text-xs font-mono text-[#77716E] dark:text-[#A8A29E]">
            {exp.location}
          </p>
          {exp.type && (
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#171412]/65 dark:text-[#F6F4F0]/60">
              {exp.type}
            </p>
          )}
        </motion.div>

        {/* Right Parallax Narrative & Role Proof Column */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="lg:col-span-9 space-y-4 will-change-transform"
        >
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3 min-w-0">
                <h3 className="text-2xl sm:text-3xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.025em] uppercase leading-tight">
                  {exp.role}
                </h3>
                <span className="text-sm sm:text-base font-medium text-[#77716E] dark:text-[#A8A29E]">
                  at {exp.organization}
                </span>
              </div>
              <ExperienceLogoBadge
                expId={exp.id}
                organization={exp.organization}
                isDark={isDark}
              />
            </div>

            <p className="text-sm sm:text-[15px] text-[#77716E] dark:text-[#A8A29E] max-w-2xl leading-relaxed">
              {exp.description}
            </p>

            {exp.responsibilities && exp.responsibilities.length > 0 && (
              <p className="pt-1 text-[11px] font-mono tracking-[0.12em] uppercase text-[#171412]/75 dark:text-[#F6F4F0]/70">
                {exp.responsibilities.join('  ·  ')}
              </p>
            )}
          </div>

          {/* 799Hi Creatives: Interactive 3D Journal Spread Carousel (7 Shipped Client Websites) */}
          {exp.id === '799hi-creatives' && (
            <div className="pt-2 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E]">
                    {STUDIO_799HI_SITES.length} Shipped Websites
                  </span>
                  <a
                    href="https://799hi.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] transition-colors"
                  >
                    <span>799hi.vercel.app</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      eyebrow: '799HI CREATIVES · CLIENT WEBSITES',
                      footerNote: 'Founder & Web Developer · 799hi.vercel.app',
                      photos: STUDIO_799HI_MEDIA,
                      index: 0,
                    })
                  }
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
                >
                  <span>Lihat Semua Preview ({STUDIO_799HI_SITES.length})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-hidden rounded-[12px] border border-[#E3DDD3] dark:border-white/10 shadow-[0_14px_34px_rgba(23,20,18,0.06)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
                <JournalSpreadCarousel
                  spreads={STUDIO_799HI_JOURNAL_SPREADS}
                  title="799Hi Creatives Client Websites"
                  theme={isDark ? 'dark' : 'light'}
                  hideChrome
                  height="clamp(340px, 46vw, 490px)"
                  initialIndex={2}
                  autoPlay={3600}
                  footerHint="Drag or click pages · Tap center to zoom"
                  onActiveSpreadClick={(spreadIdx) =>
                    onOpenLightbox({
                      eyebrow: '799HI CREATIVES · CLIENT WEBSITES',
                      footerNote: 'Founder & Web Developer · 799hi.vercel.app',
                      photos: STUDIO_799HI_MEDIA,
                      index: spreadIdx,
                    })
                  }
                />
              </div>
            </div>
          )}

          {/* Easteria: Clean Direct Case Study & Channel Links (Zero Duplication with Selected Work) */}
          {exp.id === 'easteria-marketing' && (
            <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
              {onOpenCaseStudyById && (
                <button
                  type="button"
                  onClick={() => onOpenCaseStudyById('easteria')}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] dark:hover:text-[#FF4829] font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
                >
                  <span>Buka Case Study Easteria</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
                </button>
              )}
              <a
                href="https://instagram.com/hello.easteria"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E] hover:text-[#FF4829] transition-colors"
              >
                <span>@hello.easteria</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          )}

          {/* Free and Safe Indonesia Foundation: Interactive Animated Smartphone Showcase (Bowlah! & FSI Official) */}
          {exp.id === 'free-and-safe' && (
            <div className="pt-2">
              <SocialPhoneShowcase
                accounts={FREE_AND_SAFE_ACCOUNTS}
                isDark={isDark}
                reducedMotion={reducedMotion}
                onSelectPost={(account, postIndex) =>
                  onOpenLightbox({
                    eyebrow: `${account.name.toUpperCase()} · @${account.handle.toUpperCase()}`,
                    footerNote: `${account.category} · Creative Design, Photo & Reels`,
                    photos: account.posts.map((post) => ({
                      src: post.src,
                      label: post.label,
                      caption: post.caption,
                      liveUrl: account.instagramUrl,
                    })),
                    index: postIndex,
                    largePortrait: true,
                  })
                }
                onOpenAllPosts={(account) =>
                  onOpenLightbox({
                    eyebrow: `${account.name.toUpperCase()} · @${account.handle.toUpperCase()}`,
                    footerNote: `${account.category} · Creative Design, Photo & Reels`,
                    photos: account.posts.map((post) => ({
                      src: post.src,
                      label: post.label,
                      caption: post.caption,
                      liveUrl: account.instagramUrl,
                    })),
                    index: 0,
                    largePortrait: true,
                  })
                }
              />
            </div>
          )}

          {/* Ps. Victor Waang: Interactive 3D Journal Spread Carousel */}
          {exp.id === 'ps-victor-waang' && (
            <div className="pt-2 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E]">
                  {PS_VICTOR_MEDIA.length} Editorial Visuals · {PS_VICTOR_JOURNAL_SPREADS.length} Journal Spreads
                </span>

                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      eyebrow: 'SPIRITUAL MEDIA · PS. VICTOR WAANG',
                      footerNote: 'Spiritual Content Editor · Video Reels & Editorial Posters',
                      photos: PS_VICTOR_MEDIA,
                      index: 0,
                    })
                  }
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
                >
                  <span>Lihat Semua Foto ({PS_VICTOR_MEDIA.length})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-hidden rounded-[12px] border border-[#E3DDD3] dark:border-white/10 shadow-[0_14px_34px_rgba(23,20,18,0.06)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
                <JournalSpreadCarousel
                  spreads={PS_VICTOR_JOURNAL_SPREADS}
                  title="Ps. Victor Waang Visual Lookbook"
                  theme={isDark ? 'dark' : 'light'}
                  hideChrome
                  height="clamp(340px, 46vw, 490px)"
                  initialIndex={1}
                  autoPlay={3800}
                  footerHint="Drag or click pages · Tap center to zoom"
                  onActiveSpreadClick={(spreadIdx) =>
                    onOpenLightbox({
                      eyebrow: 'SPIRITUAL MEDIA · PS. VICTOR WAANG',
                      footerNote: 'Spiritual Content Editor · Video Reels & Editorial Posters',
                      photos: PS_VICTOR_MEDIA,
                      index: PS_VICTOR_SPREAD_TO_MEDIA[spreadIdx] ?? 0,
                    })
                  }
                />
              </div>
            </div>
          )}

          {/* UKOR Maranatha: Interactive 3D Journal Spread Carousel (All 9 Leadership Photos) */}
          {exp.id === 'ukor-maranatha' && (
            <div className="pt-2 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E]">
                  {UKOR_MOMENTS.length} Leadership Moments · {UKOR_JOURNAL_SPREADS.length} Journal Spreads
                </span>

                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      eyebrow: 'UKOR MARANATHA MOMENTS',
                      footerNote: 'Unit Kegiatan Olahraga · Universitas Kristen Maranatha',
                      photos: UKOR_MOMENTS,
                      index: 0,
                    })
                  }
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
                >
                  <span>Lihat Semua Foto ({UKOR_MOMENTS.length})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-hidden rounded-[12px] border border-[#E3DDD3] dark:border-white/10 shadow-[0_14px_34px_rgba(23,20,18,0.06)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
                <JournalSpreadCarousel
                  spreads={UKOR_JOURNAL_SPREADS}
                  title="UKOR Maranatha 2025 Journal"
                  theme={isDark ? 'dark' : 'light'}
                  hideChrome
                  height="clamp(340px, 46vw, 490px)"
                  initialIndex={2}
                  autoPlay={3400}
                  footerHint="Drag or click pages · Tap center to zoom"
                  onActiveSpreadClick={(spreadIdx) =>
                    onOpenLightbox({
                      eyebrow: 'UKOR MARANATHA MOMENTS',
                      footerNote: 'Unit Kegiatan Olahraga · Universitas Kristen Maranatha',
                      photos: UKOR_MOMENTS,
                      index: UKOR_SPREAD_TO_MOMENT[spreadIdx] ?? 0,
                    })
                  }
                />
              </div>
            </div>
          )}

          {/* E-TIFA: Clean Direct Case Study Link (Zero Duplication with Selected Work) */}
          {exp.id === 'fisheries-biak' && onOpenCaseStudyById && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onOpenCaseStudyById('e-tifa')}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.16em] text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] dark:hover:text-[#FF4829] font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
              >
                <span>Buka Case Study E-TIFA</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </article>
  );
};

interface ExperienceProps {
  onOpenCaseStudyById?: (projectId: string) => void;
  onJumpToStudioArchive?: () => void;
  embedded?: boolean;
}

export const Experience: React.FC<ExperienceProps> = ({
  onOpenCaseStudyById,
  onJumpToStudioArchive,
  embedded = false,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const timelineContainerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: timelineContainerRef,
    offset: ['start 75%', 'end 75%'],
  });

  const lineHeight = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightbox) return;
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + prev.photos.length) % prev.photos.length,
              }
            : null
        );
      }
    };

    if (lightbox) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightbox]);

  const activePhoto = lightbox ? lightbox.photos[lightbox.index] : null;

  const Wrapper = embedded ? 'div' : 'section';

  return (
    <Wrapper
      id={embedded ? undefined : 'experience'}
      className={
        embedded
          ? 'pt-2 pb-14 md:pb-20 overflow-x-clip'
          : 'py-14 md:py-20 bg-[#F6F4F0] dark:bg-[#141210] transition-colors duration-300 overflow-x-clip'
      }
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {!embedded && (
          <SectionHeader
            number="04"
            label="WORK EXPERIENCE"
            title="Work Experience"
            description="Roles and leadership track record across web studios, digital marketing, visual media, student organizations, and public systems."
            align="between"
          />
        )}

        <div ref={timelineContainerRef} className="relative md:pl-8">
          {/* Static Track Spine */}
          <div className="hidden md:block absolute left-0 top-4 bottom-4 w-[1px] bg-[#E3DDD3] dark:bg-white/10" />

          {/* Vermilion Scroll-Drawn Spine */}
          <motion.div
            style={{ scaleY: prefersReducedMotion ? 1 : lineHeight }}
            className="hidden md:block absolute left-0 top-4 bottom-4 w-[1.5px] bg-[#FF4829] origin-top will-change-transform"
          />

          <div>
            {EXPERIENCES.map((exp, idx) => (
              <ExperienceParallaxRow
                key={exp.id}
                exp={exp}
                index={idx}
                isDark={isDark}
                reducedMotion={prefersReducedMotion}
                onOpenLightbox={setLightbox}
                onOpenCaseStudyById={onOpenCaseStudyById}
                onJumpToStudioArchive={onJumpToStudioArchive}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Unified Clean Editorial Lightbox (Ps. Victor & UKOR Leadership Photos) */}
      <AnimatePresence>
        {lightbox && activePhoto && (
          <motion.div
            id="experience-photo-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#171412]/96 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8 text-[#F6F4F0] select-none"
            onClick={() => setLightbox(null)}
          >
            <div
              className="flex items-center justify-between pb-4 border-b border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center space-x-3">
                <span className="text-[11px] font-mono tracking-widest text-[#FF4829] uppercase font-semibold">
                  {lightbox.eyebrow}
                </span>
                {lightbox.photos.length > 1 && (
                  <span className="text-xs font-mono text-white/60">
                    {lightbox.index + 1} / {lightbox.photos.length}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="w-11 h-11 grid place-items-center text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {lightbox.photos.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? {
                            ...prev,
                            index:
                              (prev.index - 1 + prev.photos.length) % prev.photos.length,
                          }
                        : null
                    )
                  }
                  className="absolute left-2 sm:left-6 z-10 w-11 h-11 grid place-items-center rounded-full bg-[#171412]/70 hover:bg-[#FF4829] text-white border border-white/20 transition-colors cursor-pointer"
                  aria-label="Previous photograph"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <motion.div
                key={activePhoto.src}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-5xl max-h-[75vh] flex items-center justify-center p-2"
              >
                <img
                  src={activePhoto.src}
                  alt={activePhoto.label}
                  className={
                    lightbox.largePortrait
                      ? 'h-[66vh] sm:h-[74vh] w-auto max-w-[90vw] object-contain rounded-[8px] border border-white/10 shadow-2xl'
                      : 'max-h-[75vh] w-auto max-w-full object-contain rounded-[6px] border border-white/10 shadow-2xl'
                  }
                />
              </motion.div>

              {lightbox.photos.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((prev) =>
                      prev
                        ? { ...prev, index: (prev.index + 1) % prev.photos.length }
                        : null
                    )
                  }
                  className="absolute right-2 sm:right-6 z-10 w-11 h-11 grid place-items-center rounded-full bg-[#171412]/70 hover:bg-[#FF4829] text-white border border-white/20 transition-colors cursor-pointer"
                  aria-label="Next photograph"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            <div
              className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h4 className="text-base font-bold tracking-tight text-white mb-0.5">
                  {activePhoto.label}
                </h4>
                <p className="text-white/70 max-w-2xl leading-relaxed">
                  {activePhoto.caption}
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                {activePhoto.liveUrl && (
                  <a
                    href={activePhoto.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF4829] hover:bg-[#ff5f43] text-white text-[11px] font-mono uppercase tracking-[0.14em] font-semibold transition-colors"
                  >
                    <span>
                      {activePhoto.liveUrl.includes('instagram.com')
                        ? 'Buka Instagram'
                        : 'Kunjungi Website'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                <span className="text-[11px] font-mono text-white/50">
                  {lightbox.footerNote}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Wrapper>
  );
};
