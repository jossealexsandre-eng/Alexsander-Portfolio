import React from 'react';
import { Instagram, MapPin, ExternalLink, Utensils, Calendar, Store } from 'lucide-react';
import { motion } from 'motion/react';
import easteriaLogo from '../assets/easteria-logo.png';
import easteriaKedai from '../assets/easteria-kedai.jpg';

export const EasteriaFeature: React.FC = () => {
  return (
    <section
      id="easteria-story"
      className="py-14 md:py-20 bg-[#F6F4F0] dark:bg-[#141210] border-b border-[#E3DDD3] dark:border-white/10 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Compact Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 pb-6 border-b border-[#E3DDD3] dark:border-white/10">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono tracking-[0.22em] text-[#FF4829] uppercase font-medium">
                BRAND SPOTLIGHT — NONGS &amp; CHILL
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#EFE9DF] dark:bg-white/10 text-[#171412] dark:text-[#F6F4F0] uppercase">
                <Calendar className="w-3 h-3 text-[#FF4829]" aria-hidden="true" />
                Est. 22 Juli 2026
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#171412] dark:bg-[#F6F4F0] text-[#F6F4F0] dark:text-[#171412] uppercase">
                <MapPin className="w-3 h-3" aria-hidden="true" />
                Biak, Papua
              </span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl md:text-5xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.03em] uppercase leading-[1.02]"
            >
              Building Easteria
            </motion.h2>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm text-[#77716E] dark:text-[#A8A29E] leading-relaxed">
              Rumah makan sarapan &amp; brunch di Biak, Papua. Sebagai <strong className="text-[#171412] dark:text-[#F6F4F0]">Digital Marketing Officer</strong>, saya memimpin arah visual, fotografi kuliner, dan aktivasi media sosial <span className="font-mono text-[#FF4829]">@hello.easteria</span>.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://instagram.com/hello.easteria"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN ↗"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171412] dark:bg-[#F6F4F0] hover:bg-[#FF4829] dark:hover:bg-[#FF4829] text-[#F6F4F0] dark:text-[#171412] dark:hover:text-[#F6F4F0] text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                <span>@hello.easteria</span>
                <ExternalLink className="w-3 h-3 opacity-75" aria-hidden="true" />
              </a>
              <a
                href="https://maps.app.goo.gl/brWnwfLNgLNS7QAe7"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN ↗"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FBF9F5] dark:bg-[#1C1917] hover:border-[#FF4829] text-[#171412] dark:text-[#F6F4F0] border border-[#E3DDD3] dark:border-white/15 text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
                <span>Google Maps</span>
                <ExternalLink className="w-3 h-3 opacity-75" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            data-cursor="VIEW"
            className="lg:col-span-7 relative overflow-hidden rounded-[8px] border border-[#E3DDD3] dark:border-white/10 bg-[#EFE9DF] dark:bg-[#1C1917] min-h-[280px] sm:min-h-[340px] group"
          >
            <img
              src={easteriaKedai}
              alt="Tampak Depan Kedai Easteria, Biak, Papua"
              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171412]/80 via-[#171412]/15 to-transparent pointer-events-none" />
            <div className="absolute top-3.5 left-3.5 bg-[#171412]/90 text-[#F6F4F0] px-2.5 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase">
              KEDAI EASTERIA
            </div>
            <div className="absolute bottom-5 left-5 right-5 text-[#F6F4F0] pointer-events-none">
              <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                Kedai Easteria — Biak, Papua
              </h3>
              <p className="text-xs text-white/80 font-mono mt-0.5">
                Area outdoor &amp; indoor nyaman · Pilihan utama sarapan &amp; brunch
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-[8px] border border-[#E3DDD3] dark:border-white/10 bg-[#FBF9F5] dark:bg-[#1C1917] p-5 flex items-center gap-5">
              <div className="w-24 sm:w-28 shrink-0 flex items-center justify-center">
                <img
                  src={easteriaLogo}
                  alt="Logo Resmi Easteria — Nongs and Chill"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-[#FF4829] uppercase tracking-widest block font-medium">
                  Official Identity
                </span>
                <p className="text-xs text-[#77716E] dark:text-[#A8A29E] leading-relaxed">
                  Hijau alami dengan lekukan senyum hangat &amp; daun organik, mencerminkan keramahan dan kesegaran sarapan.
                </p>
              </div>
            </div>

            <div className="rounded-[8px] border border-[#E3DDD3] dark:border-white/10 bg-[#FBF9F5] dark:bg-[#1C1917] p-5 flex-1 flex flex-col justify-between gap-4">
              <ul className="space-y-2.5 text-xs text-[#171412] dark:text-[#F6F4F0]/90">
                <li className="flex items-start gap-2.5">
                  <Utensils className="w-3.5 h-3.5 text-[#FF4829] mt-0.5 shrink-0" aria-hidden="true" />
                  <span><strong>Menu Utama:</strong> Sarapan pagi &amp; brunch spesial, kopi segar, dan camilan santai.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Store className="w-3.5 h-3.5 text-[#FF4829] mt-0.5 shrink-0" aria-hidden="true" />
                  <span><strong>Konsep:</strong> "Nongs and Chill" — ruang kumpul santai di Biak, Papua.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Instagram className="w-3.5 h-3.5 text-[#FF4829] mt-0.5 shrink-0" aria-hidden="true" />
                  <span><strong>Digital Marketing:</strong> Produksi reels, foto menu, dan konten harian @hello.easteria.</span>
                </li>
              </ul>

              <div className="pt-3 border-t border-[#E3DDD3] dark:border-white/10 flex items-center justify-between text-[11px] font-mono text-[#77716E] dark:text-[#A8A29E]">
                <span>TANGGAL BERDIRI</span>
                <span className="font-semibold text-[#171412] dark:text-[#F6F4F0]">22 JULI 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
