import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, Copy, Check, Mail, Send, Loader2, AlertCircle } from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import emailjs from '@emailjs/browser';
import { PERSONAL_INFO } from '../data/portfolioData';

// EmailJS real-time delivery configuration (env-overrideable, defaults to configured account)
const EMAILJS_SERVICE_ID: string =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_w03ruvs';
const EMAILJS_TEMPLATE_ID: string =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_cewc5bk';
const EMAILJS_PUBLIC_KEY: string =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'jMKGlCTorpgL1KLQN';

type SendStatus = 'idle' | 'sending' | 'success' | 'error';

const DEFAULT_SUBJECT = 'Creative Direction & Visual Content';

function formatJakartaTimestamp(): string {
  try {
    return (
      new Intl.DateTimeFormat('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Jakarta',
      }).format(new Date()) + ' WIB'
    );
  } catch {
    return new Date().toLocaleString();
  }
}

interface DispatchReceipt {
  senderName: string;
  senderEmail: string;
  subject: string;
  sentAt: string;
}

interface InteractiveLetterDispatchProps {
  receipt: DispatchReceipt;
  reducedMotion: boolean;
  onWriteAnother: () => void;
}

const InteractiveLetterDispatch: React.FC<InteractiveLetterDispatchProps> = ({
  receipt,
  reducedMotion,
  onWriteAnother,
}) => {
  const [stage, setStage] = useState<'inserting' | 'sealed' | 'open'>(
    reducedMotion ? 'sealed' : 'inserting'
  );
  const [flapBehind, setFlapBehind] = useState(!reducedMotion);
  const flapTimerRef = useRef<number | null>(null);

  // Opening choreography: letter slips into the envelope, flap folds shut, wax seal stamps
  useEffect(() => {
    if (reducedMotion) {
      setStage('sealed');
      setFlapBehind(false);
      return;
    }

    const tSeal = window.setTimeout(() => {
      setFlapBehind(false);
      setStage('sealed');
    }, 520);

    return () => {
      window.clearTimeout(tSeal);
      if (flapTimerRef.current !== null) {
        window.clearTimeout(flapTimerRef.current);
      }
    };
  }, [reducedMotion]);

  const isOpen = stage === 'open';
  const isSealed = stage === 'sealed';

  const handleToggleEnvelope = () => {
    if (stage === 'inserting') return;
    if (flapTimerRef.current !== null) {
      window.clearTimeout(flapTimerRef.current);
    }
    if (isOpen) {
      setStage('sealed');
      flapTimerRef.current = window.setTimeout(
        () => setFlapBehind(false),
        reducedMotion ? 0 : 180
      );
    } else {
      setStage('open');
      flapTimerRef.current = window.setTimeout(
        () => setFlapBehind(true),
        reducedMotion ? 0 : 160
      );
    }
  };

  return (
    <motion.div
      key="success-letter"
      role="status"
      aria-live="polite"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="py-4 sm:py-5 flex flex-col items-center text-center"
    >
      {/* Interactive 3D Tactile Stationery Envelope */}
      <motion.button
        type="button"
        onClick={handleToggleEnvelope}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Seal dispatched letter envelope' : 'Open dispatched letter envelope to inspect receipt'}
        whileHover={reducedMotion ? undefined : { y: -3 }}
        whileTap={reducedMotion ? undefined : { scale: 0.985 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        data-cursor={isOpen ? 'SEAL' : 'OPEN'}
        className="group relative w-full max-w-[276px] pt-16 pb-2 mx-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded-[12px] cursor-pointer select-none"
      >
        <div
          className="relative w-full aspect-[16/10]"
          style={{ perspective: '920px' }}
        >
          {/* Envelope Back Interior */}
          <div className="absolute inset-0 z-10 rounded-[8px] bg-[#E3DACB] dark:bg-[#171412] border border-[#D8CEC0] dark:border-white/10 shadow-[0_18px_36px_rgba(23,20,18,0.10)] dark:shadow-[0_18px_36px_rgba(0,0,0,0.45)]" />

          {/* Sliding Paper Letter Slip */}
          <motion.div
            initial={reducedMotion ? { y: 4, opacity: 1 } : { y: -56, opacity: 0.95 }}
            animate={{
              y: stage === 'open' ? -62 : 4,
              opacity: 1,
            }}
            transition={
              reducedMotion
                ? { duration: 0.01 }
                : {
                    duration: stage === 'open' ? 0.52 : 0.44,
                    delay: stage === 'open' ? 0.14 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }
            }
            className="absolute inset-x-3 bottom-2 z-20 h-[86%] rounded-[6px] bg-[#FFFFFF] dark:bg-[#F6F4F0] text-[#171412] border border-[#E3DDD3] shadow-[0_8px_20px_rgba(23,20,18,0.12)] px-3.5 py-3 flex flex-col justify-between text-left"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[9px] font-mono uppercase tracking-[0.16em] text-[#77716E] truncate">
                TO: {PERSONAL_INFO.name}
              </span>
              <span className="inline-flex items-center gap-1 text-[9px] font-mono uppercase tracking-[0.14em] text-[#FF4829] font-semibold shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4829]" aria-hidden="true" />
                SENT
              </span>
            </div>

            <div className="space-y-0.5 my-1">
              <p className="text-[11px] font-bold text-[#171412] leading-snug truncate">
                {receipt.subject}
              </p>
              <p className="text-[10px] text-[#77716E] truncate">
                From {receipt.senderName || 'Visitor'}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="h-[1px] w-full bg-[#E8E2D8]" />
              <div className="flex items-center justify-between text-[9px] font-mono text-[#77716E]">
                <span className="truncate max-w-[58%]">{receipt.senderEmail || PERSONAL_INFO.email}</span>
                <span className="shrink-0">{receipt.sentAt}</span>
              </div>
            </div>
          </motion.div>

          {/* Envelope Front Pocket (Left, Right & Bottom Folds) */}
          <svg
            viewBox="0 0 276 172"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 z-30 w-full h-full rounded-[8px] overflow-hidden pointer-events-none"
          >
            <path
              d="M0 0 L138 94 L0 172 Z"
              className="fill-[#EDE6DA] dark:fill-[#26221E]"
            />
            <path
              d="M276 0 L138 94 L276 172 Z"
              className="fill-[#E9E1D4] dark:fill-[#231F1B]"
            />
            <path
              d="M0 172 L138 82 L276 172 Z"
              className="fill-[#F3EDE3] dark:fill-[#2B2622] stroke-[#D8CEC0] dark:stroke-white/10"
              strokeWidth="1"
            />
          </svg>

          {/* 3D Folding Top Triangular Flap */}
          <motion.div
            initial={reducedMotion ? { rotateX: 0 } : { rotateX: -168 }}
            animate={{ rotateX: isSealed ? 0 : -168 }}
            transition={
              reducedMotion
                ? { duration: 0.01 }
                : {
                    duration: 0.5,
                    delay: isSealed ? 0.08 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
              zIndex: flapBehind ? 15 : 40,
            }}
            className="absolute inset-x-0 top-0 h-[58%] pointer-events-none"
          >
            {/* Outer Face of Flap (Visible When Closed) */}
            <svg
              viewBox="0 0 276 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
              className="absolute inset-0 w-full h-full drop-shadow-[0_3px_6px_rgba(23,20,18,0.08)]"
            >
              <path
                d="M0 0 L276 0 L138 96 Z"
                className="fill-[#F7F2EA] dark:fill-[#312C27] stroke-[#D8CEC0] dark:stroke-white/12"
                strokeWidth="1"
              />
            </svg>

            {/* Inner Lining of Flap (Visible When Flipped Open) */}
            <svg
              viewBox="0 0 276 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              style={{
                transform: 'rotateX(180deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
              className="absolute inset-0 w-full h-full"
            >
              <path
                d="M0 100 L276 100 L138 4 Z"
                className="fill-[#DFD6C7] dark:fill-[#1A1614] stroke-[#D2C7B7] dark:stroke-white/10"
                strokeWidth="1"
              />
            </svg>
          </motion.div>

          {/* Vermilion Wax Seal */}
          <motion.span
            initial={reducedMotion ? { scale: 1, opacity: 1 } : { scale: 1.45, opacity: 0 }}
            animate={{
              scale: isSealed ? 1 : 0.65,
              opacity: isSealed ? 1 : 0,
            }}
            transition={
              reducedMotion
                ? { duration: 0.01 }
                : {
                    duration: 0.28,
                    delay: isSealed ? 0.36 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }
            }
            aria-hidden="true"
            className="absolute left-1/2 top-[54%] z-50 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#FF4829] text-[#F6F4F0] border border-white/25 shadow-[0_6px_16px_rgba(255,72,41,0.34),inset_0_1px_1px_rgba(255,255,255,0.35)] grid place-items-center pointer-events-none"
          >
            <Check className="w-4 h-4 stroke-[2.5]" />
          </motion.span>
        </div>

        <span className="mt-4 block text-[10px] font-mono uppercase tracking-[0.16em] text-[#77716E] dark:text-[#A8A29E] group-hover:text-[#FF4829] transition-colors">
          {isOpen ? 'Tap envelope to seal' : 'Tap envelope to peek receipt'}
        </span>
      </motion.button>

      {/* Clean Minimal Dispatch Summary */}
      <div className="mt-3 space-y-1">
        <p className="text-base sm:text-lg font-black uppercase tracking-[-0.02em] text-[#171412] dark:text-[#F6F4F0]">
          Message Dispatched
        </p>
        <p className="text-xs text-[#77716E] dark:text-[#A8A29E] leading-relaxed">
          Delivered directly to{' '}
          <span className="font-mono text-[#171412] dark:text-[#F6F4F0]">
            {PERSONAL_INFO.email}
          </span>
        </p>
      </div>

      <button
        type="button"
        onClick={onWriteAnother}
        className="mt-4 inline-flex items-center min-h-[44px] px-4 text-xs font-mono uppercase tracking-[0.14em] text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
      >
        Write another note →
      </button>
    </motion.div>
  );
};

interface ContactSectionProps {
  onOpenMessageModal?: () => void;
}

function useIsLargeDesktop(): boolean {
  const [isLarge, setIsLarge] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsLarge(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isLarge;
}

export const ContactSection: React.FC<ContactSectionProps> = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const isLargeDesktop = useIsLargeDesktop();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.35,
  });

  const leftColY = useTransform(
    smoothProgress,
    [0, 1],
    isLargeDesktop && !prefersReducedMotion ? [-12, 12] : [0, 0]
  );
  const formCardY = useTransform(
    smoothProgress,
    [0, 1],
    isLargeDesktop && !prefersReducedMotion ? [22, -18] : [0, 0]
  );

  const [copied, setCopied] = useState(false);
  const [sendStatus, setSendStatus] = useState<SendStatus>('idle');
  const [errorDetail, setErrorDetail] = useState<string>('');
  const [lastReceipt, setLastReceipt] = useState<DispatchReceipt>({
    senderName: '',
    senderEmail: '',
    subject: DEFAULT_SUBJECT,
    sentAt: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [formState, setFormState] = useState({
    from_name: '',
    reply_to: '',
    subject: DEFAULT_SUBJECT,
    message: '',
  });

  const isConfigured =
    Boolean(EMAILJS_SERVICE_ID) &&
    Boolean(EMAILJS_TEMPLATE_ID) &&
    Boolean(EMAILJS_PUBLIC_KEY) &&
    EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' &&
    EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
    EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY';

  const buildMailtoUrl = () =>
    `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${formState.subject} from ${formState.from_name.trim()}`
    )}&body=${encodeURIComponent(
      `Name: ${formState.from_name.trim()}\nEmail: ${formState.reply_to.trim()}\n\nMessage:\n${formState.message.trim()}`
    )}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sendStatus === 'sending') return;

    // Silently absorb automated spam bots that fill hidden honeypot fields
    if (honeypot.trim().length > 0) {
      setLastReceipt({
        senderName: formState.from_name.trim() || 'Visitor',
        senderEmail: formState.reply_to.trim(),
        subject: formState.subject.trim() || DEFAULT_SUBJECT,
        sentAt: formatJakartaTimestamp(),
      });
      setSendStatus('success');
      return;
    }

    const cleanName = formState.from_name.trim();
    const cleanEmail = formState.reply_to.trim();
    const cleanSubject = formState.subject.trim() || DEFAULT_SUBJECT;
    const cleanMessage = formState.message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setErrorDetail('Mohon lengkapi nama, alamat email, dan pesan Anda.');
      setSendStatus('error');
      return;
    }

    if (!isConfigured) {
      window.location.href = buildMailtoUrl();
      return;
    }

    setErrorDetail('');
    setSendStatus('sending');

    const sentAt = formatJakartaTimestamp();

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: cleanName,
          from_name: cleanName,
          email: cleanEmail,
          from_email: cleanEmail,
          reply_to: cleanEmail,
          subject: cleanSubject,
          title: `[Portfolio Inquiry] ${cleanSubject}`,
          message: cleanMessage,
          to_email: PERSONAL_INFO.email,
          to_name: PERSONAL_INFO.fullName,
          sent_at: sentAt,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      setLastReceipt({
        senderName: cleanName,
        senderEmail: cleanEmail,
        subject: cleanSubject,
        sentAt,
      });
      setSendStatus('success');
      setFormState({
        from_name: '',
        reply_to: '',
        subject: DEFAULT_SUBJECT,
        message: '',
      });
    } catch (err: unknown) {
      console.error('EmailJS delivery error:', err);
      const maybeErr = err as { text?: string; message?: string } | null;
      setErrorDetail(maybeErr?.text || maybeErr?.message || '');
      setSendStatus('error');
    }
  };

  const resetFormAfterSuccess = () => {
    setSendStatus('idle');
    setErrorDetail('');
    setFormState({
      from_name: '',
      reply_to: '',
      subject: DEFAULT_SUBJECT,
      message: '',
    });
  };

  const retryFromError = () => {
    setErrorDetail('');
    setSendStatus('idle');
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-14 md:py-22 bg-[#FFFFFF] dark:bg-[#1B1816] transition-colors duration-300 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column */}
          <motion.div
            style={{ y: leftColY }}
            className="lg:col-span-6 flex flex-col justify-between space-y-8 will-change-transform"
          >
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-[-0.03em] uppercase leading-[1.04]">
                Let's create something meaningful.
              </h2>

              <p className="text-sm sm:text-base text-[#77716E] dark:text-[#A8A29E] leading-relaxed max-w-md">
                Have a project, visual campaign, web build, or collaboration in mind? Reach out directly.
              </p>

              {/* Direct Email Copy Box */}
              <div className="pt-2">
                <div className="inline-flex items-center space-x-3 px-4 py-2.5 rounded-full bg-[#FBF9F5] dark:bg-[#1C1917] border border-[#E3DDD3] dark:border-white/15">
                  <Mail className="w-4 h-4 text-[#FF4829]" aria-hidden="true" />
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-xs sm:text-sm font-mono font-medium text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="w-10 h-10 -mr-1.5 rounded-full hover:bg-[#EFE9DF] dark:hover:bg-white/10 transition-colors text-[#77716E] dark:text-[#A8A29E] hover:text-[#171412] dark:hover:text-white cursor-pointer grid place-items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
                    title="Copy Email Address"
                    aria-label="Copy Email Address"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                <AnimatePresence>
                  {copied && (
                    <motion.span
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="block text-[11px] text-emerald-700 dark:text-emerald-400 font-mono mt-1.5"
                    >
                      Email address copied to clipboard
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Direct Channels */}
            <div className="space-y-3 pt-6 border-t border-[#E3DDD3] dark:border-white/10">
              <span className="text-[11px] font-mono text-[#77716E] dark:text-[#A8A29E] tracking-widest uppercase block">
                Direct Channels
              </span>

              <div className="flex flex-col space-y-2.5">
                {[
                  PERSONAL_INFO.socials.personalInstagram,
                  PERSONAL_INFO.socials.photographyInstagram,
                  PERSONAL_INFO.socials.linkedin,
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN ↗"
                    className="group inline-flex items-center space-x-2 text-sm sm:text-base font-bold text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] transition-colors w-fit"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#77716E] group-hover:text-[#FF4829] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Direct Message Form with Subtle Scroll Parallax */}
          <motion.div
            style={{ y: formCardY }}
            className="lg:col-span-6 will-change-transform"
          >
            <div className="rounded-[10px] bg-[#FBF9F5] dark:bg-[#1C1917] border border-[#E3DDD3] dark:border-white/10 p-6 sm:p-8">
              {sendStatus !== 'success' && (
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-tight uppercase">
                    Send a Message
                  </h3>
                  <span className="text-[11px] font-mono text-[#77716E] dark:text-[#A8A29E]">
                    Direct to {PERSONAL_INFO.email}
                  </span>
                </div>
              )}

              <AnimatePresence mode="wait">
                {sendStatus === 'success' && (
                  <InteractiveLetterDispatch
                    receipt={lastReceipt}
                    reducedMotion={prefersReducedMotion}
                    onWriteAnother={resetFormAfterSuccess}
                  />
                )}

                {sendStatus === 'error' && (
                  <motion.div
                    key="error"
                    role="alert"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    className="p-5 rounded-[8px] bg-[#F6F4F0] dark:bg-[#141210] border border-[#FF4829]/35 space-y-3"
                  >
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-[#FF4829] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-[#171412] dark:text-[#F6F4F0]">
                          Could Not Deliver Message
                        </p>
                        <p className="text-xs text-[#77716E] dark:text-[#A8A29E] mt-0.5 leading-relaxed">
                          {errorDetail
                            ? `Delivery issue: ${errorDetail}. `
                            : 'Could not reach the mail service right now. '}
                          You can retry or send your draft directly via your email app.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={retryFromError}
                        className="inline-flex items-center min-h-[44px] text-xs font-mono text-[#FF4829] hover:underline cursor-pointer"
                      >
                        Try again →
                      </button>
                      <a
                        href={buildMailtoUrl()}
                        className="inline-flex items-center gap-1 min-h-[44px] text-xs font-mono text-[#171412] dark:text-[#F6F4F0] hover:text-[#FF4829] underline transition-colors"
                      >
                        <span>Open in Email App</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                )}

                {(sendStatus === 'idle' || sendStatus === 'sending') && (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={handleSendMessage}
                    className="space-y-4"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Invisible anti-spam honeypot */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="contact-company-website">Website</label>
                      <input
                        id="contact-company-website"
                        type="text"
                        name="company_website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[11px] font-mono tracking-wider uppercase text-[#171412] dark:text-[#F6F4F0] mb-1.5"
                        >
                          Name / Organization
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="from_name"
                          required
                          value={formState.from_name}
                          onChange={(e) => setFormState({ ...formState, from_name: e.target.value })}
                          placeholder="Your name or organization"
                          disabled={sendStatus === 'sending'}
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[6px] bg-[#F6F4F0] dark:bg-[#141210] border border-[#E3DDD3] dark:border-white/12 focus:border-[#FF4829] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]/40 text-sm text-[#171412] dark:text-[#F6F4F0] disabled:opacity-50 transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[11px] font-mono tracking-wider uppercase text-[#171412] dark:text-[#F6F4F0] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="reply_to"
                          required
                          value={formState.reply_to}
                          onChange={(e) => setFormState({ ...formState, reply_to: e.target.value })}
                          placeholder="you@example.com"
                          disabled={sendStatus === 'sending'}
                          className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[6px] bg-[#F6F4F0] dark:bg-[#141210] border border-[#E3DDD3] dark:border-white/12 focus:border-[#FF4829] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]/40 text-sm text-[#171412] dark:text-[#F6F4F0] disabled:opacity-50 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-[11px] font-mono tracking-wider uppercase text-[#171412] dark:text-[#F6F4F0] mb-1.5"
                      >
                        Subject / Area of Interest
                      </label>
                      <select
                        id="contact-subject"
                        name="subject"
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        disabled={sendStatus === 'sending'}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-[6px] bg-[#F6F4F0] dark:bg-[#141210] border border-[#E3DDD3] dark:border-white/12 focus:border-[#FF4829] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]/40 text-sm text-[#171412] dark:text-[#F6F4F0] disabled:opacity-50"
                      >
                        <option value="Creative Direction & Visual Content">Creative Direction &amp; Visual Content</option>
                        <option value="Photography / Videography Project">Photography / Videography Project</option>
                        <option value="Web Development & Engineering">Web Development &amp; Engineering</option>
                        <option value="Easteria Brand & Collaboration">Easteria Brand &amp; Collaboration</option>
                        <option value="General Opportunity">General Opportunity</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[11px] font-mono tracking-wider uppercase text-[#171412] dark:text-[#F6F4F0] mb-1.5"
                      >
                        Message / Project Details
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        name="message"
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Tell me about your project, timeline, or vision..."
                        disabled={sendStatus === 'sending'}
                        className="w-full px-3.5 py-2.5 rounded-[6px] bg-[#F6F4F0] dark:bg-[#141210] border border-[#E3DDD3] dark:border-white/12 focus:border-[#FF4829] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]/40 text-sm text-[#171412] dark:text-[#F6F4F0] resize-none disabled:opacity-50 transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={sendStatus === 'sending'}
                      data-cursor="SEND"
                      className="w-full min-h-[44px] py-3.5 rounded-full bg-[#171412] dark:bg-[#F6F4F0] text-[#F6F4F0] dark:text-[#171412] hover:bg-[#FF4829] dark:hover:bg-[#FF4829] dark:hover:text-[#F6F4F0] disabled:opacity-60 disabled:cursor-not-allowed transition-colors text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center space-x-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
                    >
                      {sendStatus === 'sending' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-3.5 h-3.5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
