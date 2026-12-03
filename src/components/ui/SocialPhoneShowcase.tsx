import React, { useState, useRef } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';

export interface SocialPhonePost {
  src: string;
  label: string;
  caption: string;
  isReel?: boolean;
}

export interface SocialPhoneAccount {
  id: string;
  tabLabel: string;
  handle: string;
  name: string;
  category: string;
  avatarSrc: string;
  avatarBgClass: string;
  logoLightSrc: string;
  logoDarkSrc?: string;
  logoClassName?: string;
  postsCount: string;
  followersCount: string;
  bio: string;
  summary: string;
  deliverables: string[];
  instagramUrl: string;
  posts: SocialPhonePost[];
}

interface SocialPhoneShowcaseProps {
  accounts: SocialPhoneAccount[];
  isDark: boolean;
  reducedMotion: boolean;
  onSelectPost: (account: SocialPhoneAccount, postIndex: number) => void;
  onOpenAllPosts: (account: SocialPhoneAccount) => void;
}

export const SocialPhoneShowcase: React.FC<SocialPhoneShowcaseProps> = ({
  accounts,
  isDark,
  reducedMotion,
  onSelectPost,
  onOpenAllPosts,
}) => {
  const [activeId, setActiveId] = useState(accounts[0]?.id ?? '');
  const [phoneHovered, setPhoneHovered] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeAccount =
    accounts.find((acc) => acc.id === activeId) ?? accounts[0];

  // Subtle 3D tilt driven by pointer inside the showcase container
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 160, damping: 24, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 160, damping: 24, mass: 0.4 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], reducedMotion ? [0, 0] : [-7, 7]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], reducedMotion ? [0, 0] : [6, -6]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setPhoneHovered(false);
  };

  if (!activeAccount) return null;

  const activeLogo =
    isDark && activeAccount.logoDarkSrc
      ? activeAccount.logoDarkSrc
      : activeAccount.logoLightSrc;

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden rounded-[12px] border border-[#E3DDD3] dark:border-white/10 bg-gradient-to-br from-[#F4EFE7] via-[#ECE5DA] to-[#E4DBD0] dark:from-[#231F1B] dark:via-[#1B1815] dark:to-[#151310] p-5 sm:p-7 md:p-8 shadow-[0_14px_34px_rgba(23,20,18,0.06)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.28)]"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 items-center">
        {/* Left: Interactive 3D Animated Smartphone */}
        <div
          className="md:col-span-5 flex flex-col items-center justify-center"
          style={{ perspective: '1000px' }}
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            animate={
              reducedMotion || phoneHovered
                ? { y: 0 }
                : { y: [0, -6, 0] }
            }
            transition={
              reducedMotion || phoneHovered
                ? { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
                : { duration: 5.4, repeat: Infinity, ease: 'easeInOut' }
            }
            onMouseEnter={() => setPhoneHovered(true)}
            onMouseLeave={() => setPhoneHovered(false)}
            className="relative w-[256px] sm:w-[276px] select-none"
          >
            {/* Subtle hardware side keys */}
            <span
              aria-hidden="true"
              className="absolute -left-[2.5px] top-[76px] w-[2.5px] h-7 rounded-l bg-[#3B3734]"
            />
            <span
              aria-hidden="true"
              className="absolute -left-[2.5px] top-[112px] w-[2.5px] h-11 rounded-l bg-[#3B3734]"
            />
            <span
              aria-hidden="true"
              className="absolute -right-[2.5px] top-[98px] w-[2.5px] h-14 rounded-r bg-[#3B3734]"
            />

            {/* Titanium Phone Chassis */}
            <div className="relative rounded-[38px] p-[9px] bg-gradient-to-b from-[#2E2B28] via-[#171514] to-[#23201E] shadow-[0_26px_54px_rgba(18,15,12,0.26),0_6px_16px_rgba(18,15,12,0.16),inset_0_0_0_1px_rgba(255,255,255,0.16)] dark:shadow-[0_28px_60px_rgba(0,0,0,0.68),inset_0_0_0_1px_rgba(255,255,255,0.14)]">
              {/* Inner OLED Screen */}
              <div className="relative aspect-[9/18.6] w-full rounded-[30px] overflow-hidden bg-[#0E1116] text-[#F6F4F0] flex flex-col">
                {/* Top Status Bar & Dynamic Island */}
                <div className="relative z-20 flex items-center justify-between px-4 pt-2.5 pb-1.5 bg-[#0E1116] text-[10px] font-semibold tracking-tight text-white/90 shrink-0">
                  <span>9:41</span>
                  <span
                    aria-hidden="true"
                    className="w-[66px] h-[17px] rounded-full bg-[#050507] border border-white/[0.06]"
                  />
                  <span className="inline-flex items-center gap-1" aria-hidden="true">
                    <span className="w-2.5 h-1.5 rounded-[2px] border border-white/60 p-[1px] flex items-center">
                      <span className="w-full h-full bg-white/90 rounded-[1px]" />
                    </span>
                  </span>
                </div>

                {/* Animated Account Screen Swap */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeAccount.id}
                    initial={
                      reducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: 18, scale: 0.985 }
                    }
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={
                      reducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: -18, scale: 0.985 }
                    }
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 min-h-0 flex flex-col"
                  >
                    {/* Handle Header */}
                    <div className="px-3.5 py-1.5 border-b border-white/[0.08] flex items-center justify-between shrink-0">
                      <span className="text-[11px] font-bold tracking-tight text-white truncate">
                        {activeAccount.handle}
                      </span>
                      <span className="text-[9px] font-mono uppercase tracking-[0.12em] text-[#FF4829]">
                        IG Feed
                      </span>
                    </div>

                    {/* Profile Mini Header */}
                    <div className="px-3.5 pt-2.5 pb-2.5 border-b border-white/[0.08] space-y-2 shrink-0">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-full shrink-0 p-1 flex items-center justify-center ring-1 ring-white/15 overflow-hidden ${activeAccount.avatarBgClass}`}
                        >
                          <img
                            src={activeAccount.avatarSrc}
                            alt={activeAccount.name}
                            width={44}
                            height={44}
                            className="w-full h-full object-contain"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2 flex-1 text-center">
                          <div>
                            <p className="text-[11px] font-bold text-white leading-tight tabular-nums">
                              {activeAccount.postsCount}
                            </p>
                            <p className="text-[9px] text-white/55">posts</p>
                          </div>
                          <div>
                            <p className="text-[11px] font-bold text-white leading-tight tabular-nums">
                              {activeAccount.followersCount}
                            </p>
                            <p className="text-[9px] text-white/55">followers</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-0.5">
                        <p className="text-[10px] font-semibold text-white truncate">
                          {activeAccount.name}
                        </p>
                        <p className="text-[9.5px] leading-snug text-white/65 line-clamp-2">
                          {activeAccount.bio}
                        </p>
                      </div>
                    </div>

                    {/* Auto-Scrolling Interactive 3-Column Post Feed */}
                    <div
                      className={`relative flex-1 min-h-0 ${
                        reducedMotion ? 'overflow-y-auto' : 'overflow-hidden'
                      }`}
                    >
                      <motion.div
                        key={`feed-${activeAccount.id}`}
                        animate={
                          reducedMotion || phoneHovered
                            ? { y: 0 }
                            : { y: ['0%', '-36%', '0%'] }
                        }
                        transition={
                          reducedMotion || phoneHovered
                            ? { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
                            : {
                                duration: 15,
                                repeat: Infinity,
                                ease: 'easeInOut',
                                repeatDelay: 1.2,
                              }
                        }
                        className="grid grid-cols-3 gap-[2px] p-[2px]"
                      >
                        {activeAccount.posts.map((post, postIdx) => (
                          <button
                            key={`${activeAccount.id}-${postIdx}`}
                            type="button"
                            onClick={() => onSelectPost(activeAccount, postIdx)}
                            data-cursor="VIEW"
                            aria-label={`Inspect ${post.label}`}
                            className="group relative aspect-[3/4] w-full overflow-hidden bg-[#181B22] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
                          >
                            <img
                              src={post.src}
                              alt={post.label}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {post.isReel && (
                              <span
                                aria-hidden="true"
                                className="absolute top-1 right-1 w-4 h-4 rounded-full bg-black/55 grid place-items-center text-white"
                              >
                                <Play className="w-2 h-2 fill-current" />
                              </span>
                            )}
                          </button>
                        ))}
                      </motion.div>

                      {/* Bottom Soft Vignette */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#0E1116] to-transparent"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Home Bar Indicator */}
                <div className="py-1.5 bg-[#0E1116] flex justify-center shrink-0">
                  <span
                    aria-hidden="true"
                    className="w-20 h-[3.5px] rounded-full bg-white/30"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <span className="mt-3 text-[10px] font-mono uppercase tracking-[0.14em] text-[#77716E] dark:text-[#A8A29E]">
            Tap any post on phone to zoom
          </span>
        </div>

        {/* Right: Clean Editorial Brand Switcher & Summary */}
        <div className="md:col-span-7 flex flex-col justify-center space-y-5">
          {/* Account Pill Switcher */}
          <div
            role="tablist"
            aria-label="Switch between Bowlah and Free and Safe Instagram accounts"
            className="inline-flex flex-wrap items-center p-1 rounded-full bg-[#E5DDD0]/80 dark:bg-[#141210] border border-[#D8CEC0] dark:border-white/10 self-start"
          >
            {accounts.map((acc) => {
              const isActive = acc.id === activeAccount.id;
              return (
                <button
                  key={acc.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(acc.id)}
                  className={`relative min-h-[44px] px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-[0.13em] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] ${
                    isActive
                      ? 'text-[#F6F4F0] dark:text-[#171412] font-semibold'
                      : 'text-[#77716E] dark:text-[#A8A29E] hover:text-[#171412] dark:hover:text-[#F6F4F0]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="fsi-phone-account-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-[#171412] dark:bg-[#F6F4F0]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? 'bg-[#FF4829]' : 'bg-current opacity-35'
                      }`}
                    />
                    <span>{acc.tabLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Account Editorial Details */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeAccount.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={activeLogo}
                  alt={`${activeAccount.name} logo`}
                  className={
                    activeAccount.logoClassName ??
                    'h-10 w-auto max-w-[120px] object-contain shrink-0'
                  }
                />
                <div className="min-w-0">
                  <h4 className="text-lg sm:text-xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.02em] leading-tight">
                    {activeAccount.name}
                  </h4>
                  <p className="text-xs font-mono text-[#77716E] dark:text-[#A8A29E]">
                    @{activeAccount.handle} · {activeAccount.category}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#57524E] dark:text-[#B8B1A9] leading-relaxed max-w-xl">
                {activeAccount.summary}
              </p>

              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#171412]/75 dark:text-[#F6F4F0]/70">
                {activeAccount.deliverables.join('  ·  ')}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={activeAccount.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full bg-[#171412] dark:bg-[#F6F4F0] text-[#F6F4F0] dark:text-[#171412] hover:bg-[#FF4829] dark:hover:bg-[#FF4829] dark:hover:text-[#F6F4F0] text-[11px] font-mono uppercase tracking-[0.14em] font-semibold transition-colors"
                >
                  <span>Buka @{activeAccount.handle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenAllPosts(activeAccount)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[11px] font-mono uppercase tracking-[0.14em] text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
                >
                  <span>Lihat Galeri ({activeAccount.posts.length})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
