import { Project, PhotoItem, ExperienceItem, CapabilityCategory, StudioClientSite } from '../types';
import etifaPreview from '../assets/etifa-preview.png';
import etifaLogo from '../assets/etifa-logo.png';
import easteriaLogo from '../assets/easteria-logo.png';
import easteriaStorefront from '../assets/easteria-storefront.jpg';
import easteriaKedai from '../assets/easteria-kedai.jpg';
import logo799Hi from '../assets/799hi/799hi-logo.png';
import projAngelus from '../assets/799hi/project-angelus.png';
import projDuitmoo from '../assets/799hi/project-duitmoo.png';
import projWheels from '../assets/799hi/project-wheels.png';
import projYonathan from '../assets/799hi/project-yonathan.png';
import projRainer from '../assets/799hi/project-rainer.png';
import projWedding from '../assets/799hi/project-wedding.png';
import projAlexsander from '../assets/799hi/project-alexsander.png';
import projGodspeed from '../assets/799hi/project-godspeed.png';
import projCleanly from '../assets/799hi/project-cleanly.png';
import projCleanlyLogin from '../assets/799hi/project-cleanly-login.png';

export const STUDIO_799HI_LOGO = logo799Hi;

export const STUDIO_799HI_SITES: StudioClientSite[] = [
  {
    id: 'godspeed-fashion',
    src: projGodspeed,
    label: 'GodSpeed. Fashion',
    role: 'Fashion E-Commerce',
    caption: 'Editorial fashion storefront with monochrome runway hero, seasonal catalog, archive, search, wishlist, and cart experience.',
    objectPosition: '50% 0%',
    liveUrl: 'https://godspeed-fashion.vercel.app/',
    displayUrl: 'godspeed-fashion.vercel.app',
  },
  {
    id: 'cleanly-laundry',
    src: projCleanly,
    label: 'Cleanly Laundry',
    role: 'Service Web Platform',
    caption: 'Home pickup and outlet laundry web app with transparent weigh-in approval, pricing, coverage area, order tracking, and account portal.',
    objectPosition: '50% 0%',
    liveUrl: 'https://cleanly-laundry.vercel.app/masuk',
    displayUrl: 'cleanly-laundry.vercel.app',
  },
  {
    id: 'angelus-matthew',
    src: projAngelus,
    label: 'Matthew Filbert Angelus',
    role: 'Personal Portfolio',
    caption: 'Bilingual ID/EN academic and legal portfolio with dark mode, certificate gallery, and CV download.',
    objectPosition: '50% 0%',
    liveUrl: 'https://angelusmatthew.vercel.app/',
    displayUrl: 'angelusmatthew.vercel.app',
  },
  {
    id: 'duitmoo',
    src: projDuitmoo,
    label: 'DuitMoo Smart Budgeting',
    role: 'Custom Web App',
    caption: 'Full stack personal finance web application with automated 60/30/10 budget allocation and daily expense tracking.',
    objectPosition: '50% 0%',
    liveUrl: 'https://duitmoo-production.up.railway.app',
    displayUrl: 'duitmoo-production.up.railway.app',
  },
  {
    id: 'wheels-coffee',
    src: projWheels,
    label: 'Wheels Coffee Roasters',
    role: 'Cafe & Restaurant',
    caption: 'Specialty coffee and culinary website in Bandung featuring curated menu showcase and table reservation flow.',
    objectPosition: '50% 0%',
    liveUrl: 'https://wheelscompro.vercel.app/',
    displayUrl: 'wheelscompro.vercel.app',
  },
  {
    id: 'yonathan-piri',
    src: projYonathan,
    label: 'Yonathan Piri',
    role: 'Personal Portfolio',
    caption: 'High contrast monochrome editorial portfolio for Marketing Management highlighting career and leadership track record.',
    objectPosition: '50% 0%',
    liveUrl: 'https://yonathanpiri-portfolio.vercel.app/',
    displayUrl: 'yonathanpiri-portfolio.vercel.app',
  },
  {
    id: 'rainer-yawan',
    src: projRainer,
    label: 'Rainer Jackob Yawan',
    role: 'Personal Portfolio',
    caption: 'Bilingual JP/EN academic portfolio documenting Japanese literature studies and international internship in Osaka.',
    objectPosition: '50% 0%',
    liveUrl: 'https://raineryawan-portfolio.vercel.app/',
    displayUrl: 'raineryawan-portfolio.vercel.app',
  },
  {
    id: 'digital-wedding',
    src: projWedding,
    label: 'Undangan Pernikahan Digital',
    role: 'Wedding Invitation',
    caption: 'Interactive digital wedding invitation featuring animated opening cover, countdown, guest RSVP, and gallery.',
    objectPosition: '50% 0%',
    liveUrl: 'https://digital-wedding-invitation-f2ei.vercel.app/',
    displayUrl: 'digital-wedding-invitation-f2ei.vercel.app',
  },
  {
    id: 'alexsander-josse',
    src: projAlexsander,
    label: 'Alexsander Josse',
    role: 'Personal Portfolio',
    caption: 'Editorial personal portfolio showcasing web engineering, creative direction, and photography work.',
    objectPosition: '50% 0%',
    liveUrl: 'https://alexsander-portfolio-virid.vercel.app/',
    displayUrl: 'alexsander-portfolio-virid.vercel.app',
  },
];

export const PERSONAL_INFO = {
  name: "ALEXSANDER JOSSE",
  fullName: "Alexsander Josse Sulistio",
  positioning: "Creative Technologist & Visual Content Creator",
  statement: "I CREATE. I CAPTURE. I BUILD.",
  secondaryPositioning: "Technology × Visual Storytelling × Creativity",
  location: "Bandung, Indonesia",
  origin: "Originally from Biak, Papua",
  email: "jossealexsandre@gmail.com",
  socials: {
    personalInstagram: {
      handle: "@bangpenom",
      url: "https://instagram.com/bangpenom",
      label: "Instagram · @bangpenom"
    },
    photographyInstagram: {
      handle: "@alxv.films",
      url: "https://instagram.com/alxv.films",
      label: "Photography · @alxv.films"
    },
    linkedin: {
      name: "Alexsander Josse Sulistio",
      url: "http://www.linkedin.com/in/alexsander-josse-sulistio-718b702b5",
      label: "LinkedIn · Alexsander Josse"
    }
  }
};

export const PROJECTS: Project[] = [
  {
    id: "e-tifa",
    number: "01",
    title: "E-TIFA",
    subtitle: "Electronic Tracking & Information Fisheries Application",
    category: "Web Development / Information System",
    location: "Biak, Papua",
    year: "2024",
    description: "A web-based fisheries information system designed to support the recording and management of vessel and catch data in Biak, Papua.",
    highlight: "Designed and developed as a digital information system for fisheries data management.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    imageUrl: etifaPreview,
    caseStudy: {
      overview: "E-TIFA (Electronic Tracking & Information Fisheries Application) is a dedicated web information system conceived to digitize and optimize fisheries logistics and vessel catch administration in Biak, Papua. The platform streamlines manual maritime logs into a centralized, accessible digital database.",
      problem: "Traditional maritime data recording in coastal regions often relies on fragmented physical logs, creating delays in catch audit, vessel registration, and maritime quota supervision. The geographical context of Biak demands a reliable, structured digital system capable of managing vessel identities, departures, and landings with high data integrity.",
      objective: "To design and develop an intuitive, responsive web-based information system that centralizes fishing vessel profiles, operational permits, and real-time catch entries for fisheries management and administrative stakeholders in Biak, Papua.",
      process: [
        "Domain analysis of maritime data recording protocols in Biak",
        "Entity-relationship modeling for vessels, catch categories, captains, and harbor logs in MySQL",
        "Backend architecture design utilizing Laravel MVC framework",
        "Frontend interface implementation with clean tabular views and accessible forms",
        "Validation, role management, and harbor data reporting workflows"
      ],
      architecture: [
        "Model-View-Controller (MVC) pattern implemented via Laravel framework",
        "Relational MySQL database structured for normalized vessel and catch records",
        "Blade templating engine coupled with modern JavaScript for responsive client-side validations",
        "Role-based authentication dividing administrative overseers from maritime field registrars"
      ],
      features: [
        {
          title: "Vessel Profile & Fleet Registry",
          desc: "Comprehensive digital directory tracking fishing vessels, gross tonnage, registration credentials, and ownership records."
        },
        {
          title: "Catch & Landing Log Management",
          desc: "Standardized digital forms for recording daily marine catches by species, weight volume, and landing docks."
        },
        {
          title: "Harbor Clearance & Verification",
          desc: "Administrative approval pipeline confirming vessel inspection clearance before departure and upon harbor arrival."
        },
        {
          title: "Data Reporting & Export System",
          desc: "Structured filtering and aggregated reporting tools aiding administrative audits and marine resource planning."
        }
      ],
      galleryImages: [
        {
          url: etifaLogo,
          caption: "Official Logo of E-TIFA (Electronic Tracking & Information Fisheries Application)"
        },
        {
          url: etifaPreview,
          caption: "E-TIFA Web Platform System Interface"
        }
      ],
      outcome: "E-TIFA establishes a dependable digital foundation for fisheries records in Biak, Papua, demonstrating how structured information systems bridge technical engineering with regional coastal infrastructure needs.",
      reflection: "Building E-TIFA reinforced the importance of context-sensitive software engineering, designing systems that solve real-world administrative friction for local communities with clarity, speed, and reliability."
    }
  },
  {
    id: "mpl",
    number: "02",
    title: "MPL",
    subtitle: "Maranatha Pro League Ticketing & Event System",
    category: "Web Development / Ticketing System",
    location: "Bandung, Indonesia",
    year: "2024",
    description: "A web-based sports and esports ticketing platform concept created for the Maranatha Pro League, connecting tournament organizers, athletes, and spectator communities.",
    highlight: "High-energy sports editorial ticketing concept with real-time QR verification and multi-bracket management.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1600&q=85",
    caseStudy: {
      overview: "Maranatha Pro League (MPL) is a web-based ticketing platform concept engineered to modernize event admission and crowd logistics for university sports tournaments, featuring both traditional athletic competitions (Basketball 5v5) and competitive esports leagues (Mobile Legends).",
      problem: "Campus tournaments frequently struggle with slow physical gate entry, ticket duplication, and fragmented communication between event organizers and audience members across multi-day athletic and esports fixtures.",
      objective: "To construct a unified, high-octane sports ticketing platform combining modern online ticket purchasing, encrypted QR e-tickets, instant gate check-in scanning, and modular admin management.",
      process: [
        "Requirement gathering across sports divisions (Basketball 5v5) and esports sectors (Mobile Legends)",
        "Database schema design accommodating multi-tier seating, match schedules, and unique ticket UUIDs",
        "Implementation of QR code generation engine tied to spectator identification",
        "Creation of responsive gate marshal check-in scanning interface",
        "Sports editorial visual design featuring high-contrast typography and dynamic motion"
      ],
      architecture: [
        "Laravel backend providing secure session handling, transaction records, and QR code token validation",
        "MySQL database tracking match fixtures, bracket allocations, and check-in statuses in real time",
        "Multi-role user permission system: Spectators, Event Organizers, Gate Marshals, and Master Administrators"
      ],
      features: [
        {
          title: "Multi-Sport Tournament Modules",
          desc: "Dedicated event branches tailored specifically for Basketball 5v5 courts and Mobile Legends competitive stages."
        },
        {
          title: "Unique QR E-Ticket Generation",
          desc: "Automated digital passes generated upon booking with unique encrypted payload to prevent gate ticket duplication."
        },
        {
          title: "Real-time Gate Check-in Scanning",
          desc: "Fast, mobile-friendly scanner interface enabling staff to validate spectator credentials in seconds at stadium doors."
        },
        {
          title: "Organizer & Admin Dashboard",
          desc: "Operational portal providing live capacity counts, ticket distributions, and match day participant tracking."
        }
      ],
      visualDirection: "Sports editorial aesthetic pairing energetic basketball and esports imagery with restrained luxury typography.",
      outcome: "A cohesive, production-ready ticketing platform concept that bridges event excitement with rock-solid digital verification and user administration.",
      reflection: "Balancing the electric energy of collegiate sports with clean, frictionless transactional UX underscored the power of marrying visual direction with system architecture."
    }
  },
  {
    id: "easteria",
    number: "03",
    title: "EASTERIA",
    subtitle: "Easteria · Nongs and Chill",
    category: "Brunch & Breakfast / Digital Marketing",
    location: "Biak, Papua",
    year: "Est. 22 Juli 2026",
    role: "Pengurus Digital Marketing",
    instagramUrl: "https://instagram.com/hello.easteria",
    instagramHandle: "@hello.easteria",
    mapsUrl: "https://maps.app.goo.gl/brWnwfLNgLNS7QAe7",
    description: "Sebuah rumah makan brunch yang berdiri pada 22 Juli 2026 di Biak, Papua. Menyediakan hidangan sarapan dan brunch sebagai menu utama dalam nuansa santai 'nongs and chill'.",
    highlight: "Berperan sebagai Pengurus Digital Marketing: memimpin strategi konten media sosial (@hello.easteria), visual branding, fotografi sajian sarapan, dan positioning kedai.",
    technologies: ["Digital Marketing", "Brand Strategy", "Content Creation", "Food Photography", "Social Media"],
    imageUrl: easteriaKedai,
    caseStudy: {
      overview: "Easteria (Nongs and Chill) adalah rumah makan brunch yang didirikan pada tanggal 22 Juli 2026 di Biak, Papua. Mengutamakan aneka menu sarapan dan hidangan brunch segar, Easteria dirancang sebagai oase kuliner pagi dan tempat berkumpul yang hangat untuk menikmati waktu santai bersama kerabat maupun rekan kerja.",
      problem: "Kebutuhan akan destinasi sarapan dan brunch yang menyajikan hidangan lezat dengan estetika visual kontemporer, suasana nongkrong santai, dan kemudahan informasi digital di Biak masih sangat langka. Diperlukan strategi digital marketing yang konsisten untuk memperkenalkan Kedai Easteria ke masyarakat lokal dan komunitas muda Biak.",
      objective: "Sebagai Pengurus Digital Marketing, merancang dan mengeksekusi kehadiran visual menyeluruh untuk Easteria: mulai dari logo identitas kedai, aktivasi Instagram resmi (@hello.easteria), fotografi menu sarapan yang menggugah selera, hingga integrasi navigasi Google Maps.",
      visualDirection: "Identitas visual ramah dengan logo hijau berkarakter senyum & daun organik, palet warna earth-tone hangat, dan atmosfer kedai terbuka yang nyaman khas Kedai Easteria Biak.",
      process: [
        "Perumusan konsep brand 'Nongs and Chill' dengan fokus utama menu sarapan pagi dan brunch",
        "Pengembangan logo dan visual identity resmi bertema senyum hijau yang bersahabat",
        "Penyusunan strategi konten digital marketing dan pengelolaan Instagram resmi @hello.easteria",
        "Pengambilan foto dan video kreatif (food & beverage, suasana kedai, dan interaksi pengunjung)",
        "Pengelolaan listing lokasi Google Maps dan promosi terarah kepada masyarakat Biak dan sekitarnya"
      ],
      features: [
        {
          title: "Sajian Utama: Menu Sarapan & Brunch Pilihan",
          desc: "Menghadirkan hidangan sarapan favorit, kopi berkualitas, dan camilan santai yang menjadi daya pikat utama pengunjung setiap pagi."
        },
        {
          title: "Pengelolaan Digital Marketing (@hello.easteria)",
          desc: "Memproduksi konten reels, feeds promosi, cerita di balik layar dapur, dan interaksi langsung dengan pelanggan di media sosial."
        },
        {
          title: "Identitas Visual & Desain Logo",
          desc: "Mengusung logo hijau ikonik dengan lekukan senyuman hangat, mencerminkan keramahan pelayanan dan kesegaran bahan makanan."
        },
        {
          title: "Navigasi Lokasi via Google Maps",
          desc: "Tautan Google Maps resmi untuk mempermudah akses pelanggan dan komunitas Biak dalam menemukan Kedai Easteria."
        }
      ],
      galleryImages: [
        {
          url: easteriaLogo,
          caption: "Logo Resmi Easteria · Nongs and Chill"
        },
        {
          url: easteriaKedai,
          caption: "Tampak Depan Kedai Easteria, Biak, Papua"
        }
      ],
      links: [
        {
          label: "Instagram @hello.easteria",
          url: "https://instagram.com/hello.easteria",
          icon: "instagram"
        },
        {
          label: "Google Maps Location",
          url: "https://maps.app.goo.gl/brWnwfLNgLNS7QAe7",
          icon: "map"
        }
      ],
      outcome: "Membangun Kedai Easteria sebagai destinasi brunch dan sarapan favorit di Biak dengan engagement media sosial yang hidup, identitas brand yang kuat, dan kunjungan pelanggan yang konsisten.",
      reflection: "Berperan sebagai Pengurus Digital Marketing di Easteria menegaskan bahwa pemasaran kuliner modern bertumpu pada sinergi antara rasa otentik makanan, estetika visual yang konsisten, dan kedekatan emosional dengan komunitas."
    }
  },
  {
    id: "799hi-studio",
    number: "04",
    title: "799HI CREATIVES",
    subtitle: "Independent Web Studio · 9 Shipped Client Websites",
    category: "Web Studio / Client Delivery",
    location: "Bandung, Indonesia",
    year: "2025 to Present",
    role: "Founder & Web Developer",
    liveUrl: "https://799hi.vercel.app/",
    liveLabel: "799hi.vercel.app",
    description: "An independent web studio designing and shipping custom portfolios, fashion storefronts, laundry service platforms, budgeting web apps, cafe brand websites, and digital invitations.",
    highlight: "Delivered 9 live websites covering e-commerce, service platforms, academic portfolios, hospitality, fintech budgeting, and digital events.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "Laravel", "Vercel"],
    imageUrl: projDuitmoo,
    caseStudy: {
      overview: "799Hi Creatives is a Bandung based web studio focused on fast, tailor made websites for individuals, culinary brands, e-commerce, and personal web applications. Every project is built from brief to live production deployment.",
      problem: "Many students, professionals, and local culinary businesses rely on rigid generic templates that fail to reflect their real story or break on mobile viewports.",
      objective: "Design and engineer distinct, responsive websites tailored to each client's actual content, brand tone, and live deployment needs.",
      process: [
        "Client discovery brief, content structuring, and brand visual direction",
        "Responsive layout prototyping across mobile, tablet, and desktop breakpoints",
        "Component driven frontend and full stack implementation",
        "Performance optimization, accessibility checks, and production deployment on Vercel and Railway"
      ],
      features: [
        {
          title: "Bilingual Editorial Portfolios",
          desc: "Shipped custom ID/EN and JP/EN portfolios for Matthew Filbert Angelus, Yonathan Piri, and Rainer Jackob Yawan."
        },
        {
          title: "Custom Full Stack Web App (DuitMoo)",
          desc: "Built a live budgeting web app with automated 60/30/10 income allocation and daily expense tracking."
        },
        {
          title: "Hospitality & Cafe Showcase (Wheels Coffee)",
          desc: "Created a warm menu showcase and reservation flow for specialty coffee brand Wheels Coffee Roasters."
        },
        {
          title: "Interactive Digital Wedding Invitation",
          desc: "Engineered an animated invitation cover, live countdown, photo gallery, and guest RSVP experience."
        }
      ],
      galleryImages: [
        {
          url: projDuitmoo,
          caption: "DuitMoo Smart Budgeting · Full Stack Web App"
        },
        {
          url: projWheels,
          caption: "Wheels Coffee Roasters · Cafe & Hospitality Website"
        },
        {
          url: projAngelus,
          caption: "Matthew Filbert Angelus · Bilingual Legal Portfolio"
        },
        {
          url: projWedding,
          caption: "Undangan Pernikahan Digital · Interactive Event Invite"
        }
      ],
      links: [
        {
          label: "Visit 799Hi Creatives Studio",
          url: "https://799hi.vercel.app/",
          icon: "external"
        },
        {
          label: "DuitMoo Live Web App",
          url: "https://duitmoo-production.up.railway.app",
          icon: "external"
        }
      ],
      outcome: "Nine shipped production websites live on Vercel and Railway, demonstrating reliable delivery across fashion e-commerce, laundry services, personal branding, F&B, events, and web applications.",
      reflection: "Running 799Hi Creatives sharpened both client communication and engineering craft: listening closely to each client's story makes every shipped site genuinely distinct."
    }
  },
  {
    id: "godspeed-fashion",
    number: "05",
    title: "GODSPEED.",
    subtitle: "Editorial Fashion E-Commerce Storefront",
    category: "Web Development / E-Commerce",
    location: "Bandung, Indonesia",
    year: "2026",
    role: "Web Designer & Frontend Developer",
    liveUrl: "https://godspeed-fashion.vercel.app/",
    liveLabel: "godspeed-fashion.vercel.app",
    description: "A minimalist editorial fashion e-commerce storefront crafted with monochrome runway art direction, seasonal collection browsing, archive catalog, product search, wishlist, and cart experience.",
    highlight: "High-fashion lookbook meets responsive e-commerce UX, pairing serif luxury typography with fast storefront navigation.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "Vercel"],
    imageUrl: projGodspeed,
    caseStudy: {
      overview: "GodSpeed. is a contemporary fashion storefront web experience built around restrained luxury art direction. It combines full-bleed motion-blur editorial photography with structured e-commerce navigation across Shop, New Season, Archive, and Sale collections.",
      problem: "Independent fashion labels often struggle to balance atmospheric editorial storytelling with crisp, frictionless shopping interactions across product discovery, wishlist curation, and cart management.",
      objective: "Design and build a fast, atmospheric fashion storefront that elevates brand perception through quiet typography and negative space while keeping catalog browsing effortless on both desktop and mobile.",
      visualDirection: "Monochrome slate and warm off-white palette, high-contrast display serif wordmark, minimal outline CTAs, and clean editorial spacing.",
      process: [
        "Art-directed the monochrome hero lookbook and serif brand typography system",
        "Structured storefront navigation across Shop, New Season, Archive, and Sale views",
        "Implemented interactive product search, wishlist saving, account entry, and cart state",
        "Optimized responsive layout rendering and deployed live to Vercel"
      ],
      features: [
        {
          title: "Full-Bleed Editorial Runway Hero",
          desc: "Atmospheric monochrome hero stage introducing the GodSpeed. identity with direct collection entry."
        },
        {
          title: "Curated Seasonal & Archive Navigation",
          desc: "Clear top-bar structure separating Shop, New Season drops, Archive pieces, and Sale highlights."
        },
        {
          title: "Search, Wishlist & Live Cart Experience",
          desc: "Frictionless shopping utilities allowing visitors to search garments, save favorites, and manage cart items."
        },
        {
          title: "Responsive Minimalist Storefront UI",
          desc: "Refined visual hierarchy adapting seamlessly from widescreen lookbooks to mobile shopping sessions."
        }
      ],
      galleryImages: [
        {
          url: projGodspeed,
          caption: "GodSpeed. Editorial Hero & Storefront Navigation"
        }
      ],
      links: [
        {
          label: "Visit GodSpeed. Live Storefront",
          url: "https://godspeed-fashion.vercel.app/",
          icon: "external"
        }
      ],
      outcome: "Delivered a live, production-ready fashion e-commerce showcase on Vercel that demonstrates both brand art direction and modern frontend engineering.",
      reflection: "Designing GodSpeed. reinforced how restraint, typography spacing, and pacing can communicate luxury without adding heavy visual clutter."
    }
  },
  {
    id: "cleanly-laundry",
    number: "06",
    title: "CLEANLY",
    subtitle: "Pickup & Outlet Laundry Web Platform",
    category: "Web Application / Service Platform",
    location: "Bandung, Indonesia",
    year: "2026",
    role: "Full-Stack Web Developer",
    liveUrl: "https://cleanly-laundry.vercel.app/masuk",
    liveLabel: "cleanly-laundry.vercel.app",
    description: "A modern home-pickup and outlet laundry web platform designed for transparent weighing, pickup scheduling, live order tracking, customer weigh-in approval, and outlet management.",
    highlight: "End-to-end laundry service UX combining a clean booking landing page, customer & outlet login portal (/masuk), order tracking, and WhatsApp support.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Web App", "Vercel"],
    imageUrl: projCleanly,
    caseStudy: {
      overview: "Cleanly is a web-based laundry pickup and outlet service platform built around convenience and transparency ('Titip cucian dari rumah. Jemput dari rumah, timbang transparan, kembali rapi.'). It serves both customers booking home pickups and outlet staff managing orders.",
      problem: "Conventional laundry services frequently suffer from unclear pricing, manual paper receipts, lack of pickup scheduling, and zero visibility into weighing results or wash progress.",
      objective: "Build a trustworthy, calm, and frictionless digital laundry platform covering service info, transparent pricing, pickup coverage areas, live order tracking, and an authenticated account portal for approving weigh-in results and managing outlet operations.",
      visualDirection: "Clean warm off-white surface paired with crisp slate navy typography, minimalist front-load washer photography, and straightforward Indonesian microcopy.",
      process: [
        "Mapped end-to-end customer pickup scheduling and transparent weigh-in approval flows",
        "Designed a calm editorial landing page highlighting services, pricing, pickup zones, and order tracking",
        "Built the dedicated authentication portal (/masuk) for customers and outlet managers",
        "Integrated quick WhatsApp customer support and deployed production builds to Vercel"
      ],
      features: [
        {
          title: "Home Pickup Scheduling & Pricing",
          desc: "Guided pickup booking paired with clear service tiers, transparent pricing, and pickup coverage lookup."
        },
        {
          title: "Customer & Outlet Portal (/masuk)",
          desc: "Dedicated login and registration portal to monitor active orders, approve weigh-in results, or manage outlet workflows."
        },
        {
          title: "Live Order Tracking (Lacak Pesanan)",
          desc: "Direct status visibility from doorstep pickup and weighing through washing, ironing, and delivery."
        },
        {
          title: "Direct WhatsApp Assistance",
          desc: "Accessible floating WhatsApp contact shortcut for quick customer inquiries and order coordination."
        }
      ],
      galleryImages: [
        {
          url: projCleanly,
          caption: "Cleanly Landing Hero · Titip cucian dari rumah."
        },
        {
          url: projCleanlyLogin,
          caption: "Cleanly Account Portal (/masuk) · Pantau pesanan & kelola gerai"
        }
      ],
      links: [
        {
          label: "Buka Portal Masuk Cleanly",
          url: "https://cleanly-laundry.vercel.app/masuk",
          icon: "external"
        },
        {
          label: "Buka Beranda Cleanly",
          url: "https://cleanly-laundry.vercel.app/",
          icon: "external"
        }
      ],
      outcome: "Shipped a cohesive, live laundry service platform on Vercel that turns everyday domestic logistics into a transparent, approachable digital experience.",
      reflection: "Building Cleanly highlighted how clear visual calm and transparent workflow states immediately build user trust for real-world local services."
    }
  }
];

export const GALLERY_ITEMS: PhotoItem[] = [
  {
    id: "photo-1",
    title: "Crescent Over the City",
    category: "Nature",
    location: "Bandung, Indonesia",
    year: "2025",
    aspect: "tall",
    imageUrl: "/lens-sunset-sky.jpg?v=2",
    caption: "A crescent moon hangs above a blazing pink and coral sky, palm silhouettes framing the electric dusk of Bandung.",
    cameraInfo: "alxv.films"
  },
  {
    id: "photo-2",
    title: "Gelato Ice Cream",
    category: "Personal",
    location: "Tempo Gelato, Bandung",
    year: "2025",
    aspect: "tall",
    imageUrl: "/lens-gelato.jpg?v=2",
    caption: "A warm afternoon, a cone of chocolate and vanilla gelato at Tempo Gelato, savoring the quiet pleasure of a moment.",
    cameraInfo: "alxv.films"
  },
  {
    id: "photo-3",
    title: "Three Souls, One Horizon",
    category: "Portrait",
    location: "Bandung, Indonesia",
    year: "2025",
    aspect: "tall",
    imageUrl: "/lens-bw-portrait.jpg?v=2",
    caption: "Through wild grass and monochrome light, a candid moment of laughter and ease, captured in black and white.",
    cameraInfo: "alxv.films"
  },
  {
    id: "photo-4",
    title: "Before the Tide",
    category: "Nature",
    location: "Yogyakarta, Indonesia",
    year: "2024",
    aspect: "tall",
    imageUrl: "/lens-beach-sunset.jpg?v=2",
    caption: "Pastel blue meets pale rose above a remote coastal cliffside. Screw pines stand sentinel as the ocean exhales.",
    cameraInfo: "alxv.films"
  },
  {
    id: "photo-5",
    title: "Solitude on the Rock",
    category: "Personal",
    location: "Yogyakarta, Indonesia",
    year: "2024",
    aspect: "tall",
    imageUrl: "/lens-silhouette.jpg?v=2",
    caption: "A lone silhouette perched above the crashing surf at golden hour, stillness found between the waves.",
    cameraInfo: "alxv.films"
  },
  {
    id: "photo-6",
    title: "Frame Within a Frame",
    category: "Portrait",
    location: "Bandung, Indonesia",
    year: "2025",
    aspect: "tall",
    imageUrl: "/lens-portrait-green.jpg?v=1",
    caption: "A diptych study of quiet confidence framed by foreground blur and urban green. Two moments, one story.",
    cameraInfo: "alxv.films"
  },
  {
    id: "photo-7",
    title: "Prambanan at Dusk",
    category: "Nature",
    location: "Prambanan, Yogyakarta",
    year: "2024",
    aspect: "tall",
    imageUrl: "/lens-prambanan-sunset.jpg?v=1",
    caption: "The temple spires of Prambanan rise against a molten orange sky with sun and moon visible at once, an ancient witness to time.",
    cameraInfo: "alxv.films"
  },
  {
    id: "photo-8",
    title: "Ascending Stone",
    category: "Nature",
    location: "Prambanan, Yogyakarta",
    year: "2024",
    aspect: "tall",
    imageUrl: "/lens-prambanan-tower.jpg?v=1",
    caption: "Looking up at the main tower of Prambanan, framed by darkness on the left. A study in scale, shadow, and sacred geometry.",
    cameraInfo: "alxv.films"
  },
  {
    id: "photo-9",
    title: "The Guardian",
    category: "Nature",
    location: "Prambanan, Yogyakarta",
    year: "2024",
    aspect: "tall",
    imageUrl: "/lens-prambanan-statue.jpg?v=1",
    caption: "A divine guardian deity carved in stone, illuminated from below against the dark interior of the Prambanan temple chamber.",
    cameraInfo: "alxv.films"
  },
  {
    id: "photo-10",
    title: "Whispering Reeds",
    category: "Nature",
    location: "Bandung, Indonesia",
    year: "2025",
    aspect: "tall",
    imageUrl: "/lens-wild-grass.jpg?v=1",
    caption: "Monochrome wild reeds bending gently with the breeze, an intimate study of stillness and natural rhythm.",
    cameraInfo: "alxv.films"
  },
  {
    id: "photo-11",
    title: "Milestone at Maranatha",
    category: "Personal",
    location: "Maranatha Christian University, Bandung",
    year: "2025",
    aspect: "tall",
    imageUrl: "/lens-graduation-thesis.jpg?v=1",
    caption: "Holding the completed thesis high against the campus facade, celebrating a defining milestone of academic dedication and triumph.",
    cameraInfo: "alxv.films"
  },
  {
    id: "photo-12",
    title: "Emerald Symmetry",
    category: "Nature",
    location: "Bandung, Indonesia",
    year: "2025",
    aspect: "tall",
    imageUrl: "/lens-fern-frond.jpg?v=1",
    caption: "Sunlight traces the delicate architecture of a wild fern against the deep darkness, showing nature’s quiet geometry in vivid green.",
    cameraInfo: "alxv.films"
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "799hi-creatives",
    role: "Founder & Web Developer",
    type: "Web Studio",
    organization: "799Hi Creatives",
    location: "Bandung, Indonesia",
    period: "2025 to Present",
    description: "Designing and shipping modern responsive websites under 799Hi Creatives, spanning fashion e-commerce, service web platforms, custom budgeting apps, hospitality sites, personal portfolios, and digital invitations.",
    responsibilities: [
      "Personal Portfolios",
      "Custom Web Apps",
      "Cafe & Brand Sites",
      "Digital Invitations"
    ]
  },
  {
    id: "easteria-marketing",
    role: "Digital Marketing Officer",
    type: "F&B / Hospitality",
    organization: "Easteria · Nongs and Chill",
    location: "Biak, Papua",
    period: "July 2026 to Present",
    description: "Leading digital marketing, social media (@hello.easteria), food photography, and visual branding for Kedai Easteria in Biak, Papua.",
    responsibilities: [
      "Digital Marketing",
      "Social Media (@hello.easteria)",
      "Food Photography",
      "Reels & Brand Identity"
    ]
  },
  {
    id: "free-and-safe",
    role: "Creative & Social Media Specialist",
    type: "Part Time",
    organization: "Free and Safe Indonesia Foundation",
    location: "Bandung, Indonesia",
    period: "2026 to Present",
    description: "Serving as creative designer, photographer, videographer, and social media specialist for the official Free and Safe Indonesia Foundation (@freeandsafe.id) and its social-enterprise culinary brand Bowlah! (@bowlah.id).",
    responsibilities: [
      "Creative Design",
      "Videography & Reels",
      "Photography",
      "Social Media Management"
    ]
  },
  {
    id: "ps-victor-waang",
    role: "Spiritual Content Editor",
    type: "Spiritual Media",
    organization: "Ps. Victor Waang",
    location: "Biak, Papua",
    period: "Creative Contributor",
    description: "Editing sermon video reels, editorial posters, and digital ministry visuals for Ps. Victor Waang.",
    responsibilities: [
      "Sermon Video Editing",
      "Short Form Reels",
      "Editorial Posters",
      "Digital Ministry Media"
    ]
  },
  {
    id: "ukor-maranatha",
    role: "President",
    type: "Student Organization",
    organization: "UKOR Maranatha",
    location: "Bandung, Indonesia",
    period: "2025",
    description: "Led the university sports and esports organization at Maranatha, overseeing core committees, campus tournaments, and member programs.",
    responsibilities: [
      "Organization Leadership",
      "Tournament Operations",
      "Committee Management",
      "Event Strategy"
    ]
  },
  {
    id: "fisheries-biak",
    role: "Fisheries Administrator",
    type: "Government / Public Sector",
    organization: "Dinas Perikanan Biak (E-TIFA)",
    location: "Biak, Papua",
    period: "2022 to 2023",
    description: "Managed maritime vessel registry, catch log records, and daily operations for the E-TIFA fisheries information system in Biak, Papua.",
    responsibilities: [
      "Vessel Registry",
      "Catch Log Records",
      "E-TIFA Operations",
      "Field Reporting"
    ]
  }
];

export const CAPABILITY_GROUPS: CapabilityCategory[] = [
  {
    title: "TECHNOLOGY",
    items: [
      "Web Development",
      "Frontend Development",
      "Backend Development",
      "Database Design",
      "Information Systems"
    ]
  },
  {
    title: "VISUAL",
    items: [
      "Photography",
      "Videography",
      "Video Editing",
      "Visual Storytelling",
      "Event Documentation"
    ]
  },
  {
    title: "CONTENT",
    items: [
      "Content Creation",
      "Social Media Content",
      "Creative Concepts",
      "Digital Content",
      "Visual Communication"
    ]
  },
  {
    title: "LEADERSHIP",
    items: [
      "Leadership",
      "Team Collaboration",
      "Event Planning",
      "Project Coordination",
      "Communication"
    ]
  }
];

export const TOOLBOX = {
  development: [
    "HTML",
    "CSS",
    "JavaScript",
    "PHP",
    "Laravel",
    "MySQL",
    "MySQL Workbench"
  ],
  creative: [
    "Photography",
    "Videography",
    "CapCut",
    "Visual Storytelling"
  ],
  ai: [
    "ChatGPT",
    "Claude",
    "NotebookLM"
  ]
};

export const EASTERIA_STORY_STEPS = [
  {
    step: "01",
    title: "Konsep Brunch",
    description: "Mendirikan rumah makan brunch di Biak, Papua (22 Juli 2026) dengan spesialisasi utama menu sarapan pagi berkualitas dan suasana santai."
  },
  {
    step: "02",
    title: "Brand & Logo",
    description: "Merancang identitas visual yang ramah dengan palet warna hijau alam dan lekukan logo senyum yang hangat dan bersahabat."
  },
  {
    step: "03",
    title: "Digital Marketing",
    description: "Memimpin strategi pemasaran media sosial @hello.easteria, menjangkau komunitas lokal, wisatawan, dan warga Biak secara luas."
  },
  {
    step: "04",
    title: "Visual & Content",
    description: "Memproduksi fotografi dan video reels kreatif menu sarapan, minuman kopi, serta atmosfer kedai yang menggugah selera."
  },
  {
    step: "05",
    title: "Community & Map",
    description: "Membangun kedekatan dengan pelanggan dan mempermudah akses lokasi melalui profil resmi Google Maps."
  }
];

export const PERSONAL_FACTS = [
  {
    label: "PHOTOGRAPHY",
    detail: "Around 7 years exploring photography and visual storytelling."
  },
  {
    label: "ORIGIN",
    detail: "Originally from Biak, Papua."
  },
  {
    label: "BASE",
    detail: "Currently based in Bandung, Indonesia."
  },
  {
    label: "SPORT",
    detail: "Enthusiastic about all sports, from football and basketball to badminton and beyond."
  },
  {
    label: "GAMING",
    detail: "Mobile Legends · Immortal."
  }
];
