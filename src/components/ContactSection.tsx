import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpRight, Copy, Check, Mail, Download, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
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

// ─── EmailJS Configuration ───────────────────────────────────────────────────
const EMAILJS_SERVICE_ID: string = 'service_w03ruvs';
const EMAILJS_TEMPLATE_ID: string = 'template_cewc5bk';
const EMAILJS_PUBLIC_KEY: string = 'jMKGlCTorpgL1KLQN';

type SendStatus = 'idle' | 'sending' | 'success' | 'error';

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
  const [formState, setFormState] = useState({
    from_name: '',
    reply_to: '',
    subject: 'Creative Direction & Visual Content',
    message: '',
  });

  const isConfigured =
    EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' &&
    EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
    EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isConfigured) {
      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        `[Portfolio Inquiry] ${formState.subject} from ${formState.from_name}`
      )}&body=${encodeURIComponent(
        `Name: ${formState.from_name}\nEmail: ${formState.reply_to}\n\nMessage:\n${formState.message}`
      )}`;
      window.location.href = mailtoUrl;
      return;
    }

    setSendStatus('sending');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formState.from_name,
          email: formState.reply_to,
          title: `[Portfolio Inquiry] ${formState.subject}`,
          message: formState.message,
        },
        EMAILJS_PUBLIC_KEY
      );

      setSendStatus('success');
      setFormState({
        from_name: '',
        reply_to: '',
        subject: 'Creative Direction & Visual Content',
        message: '',
      });
    } catch (err) {
      console.error('EmailJS error:', err);
      setSendStatus('error');
    }
  };

  const resetForm = () => {
    setSendStatus('idle');
    setFormState({
      from_name: '',
      reply_to: '',
      subject: 'Creative Direction & Visual Content',
      message: '',
    });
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
              <span className="text-[11px] font-mono tracking-[0.22em] text-[#FF4829] uppercase block font-medium">
                LET'S TALK
              </span>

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

                <a
                  href="/CV_Alexsander_Josse_Sulistio.pdf"
                  download="CV_Alexsander_Josse_Sulistio.pdf"
                  data-cursor="DOWNLOAD"
                  className="group inline-flex items-center space-x-2 text-sm sm:text-base font-bold text-[#FF4829] hover:text-[#171412] dark:hover:text-[#F6F4F0] transition-colors w-fit pt-1"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Curriculum Vitae (PDF)</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Direct Message Form with Subtle Scroll Parallax */}
          <motion.div
            style={{ y: formCardY }}
            className="lg:col-span-6 will-change-transform"
          >
            <div className="rounded-[10px] bg-[#FBF9F5] dark:bg-[#1C1917] border border-[#E3DDD3] dark:border-white/10 p-6 sm:p-8">
              <div className="mb-5">
                <span className="text-[11px] font-mono tracking-widest text-[#FF4829] uppercase block mb-1">
                  Direct Inquiry
                </span>
                <h3 className="text-xl font-black text-[#171412] dark:text-[#F6F4F0] tracking-tight uppercase">
                  Send a Message
                </h3>
              </div>

              <AnimatePresence mode="wait">
                {sendStatus === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    className="p-5 rounded-[8px] bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 space-y-3"
                  >
                    <div className="flex items-center space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
                          Message Sent Successfully
                        </p>
                        <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-0.5">
                          Your message landed in my inbox. I'll get back to you soon.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="text-xs font-mono text-[#FF4829] hover:underline cursor-pointer"
                    >
                      Send another note →
                    </button>
                  </motion.div>
                )}

                {sendStatus === 'error' && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    className="p-5 rounded-[8px] bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 space-y-3"
                  >
                    <div className="flex items-center space-x-3">
                      <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-red-800 dark:text-red-300">Failed to Send</p>
                        <p className="text-xs text-red-700 dark:text-red-400 mt-0.5">
                          Please email me directly at{' '}
                          <a href={`mailto:${PERSONAL_INFO.email}`} className="font-mono underline">
                            {PERSONAL_INFO.email}
                          </a>
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="text-xs font-mono text-[#FF4829] hover:underline cursor-pointer"
                    >
                      Try again →
                    </button>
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
                        className="w-full px-3.5 py-2.5 rounded-[6px] bg-[#F6F4F0] dark:bg-[#141210] border border-[#E3DDD3] dark:border-white/12 focus:border-[#FF4829] focus:outline-none text-sm text-[#171412] dark:text-[#F6F4F0] disabled:opacity-50"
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
                        className="w-full px-3.5 py-2.5 rounded-[6px] bg-[#F6F4F0] dark:bg-[#141210] border border-[#E3DDD3] dark:border-white/12 focus:border-[#FF4829] focus:outline-none text-sm text-[#171412] dark:text-[#F6F4F0] resize-none disabled:opacity-50 transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={sendStatus === 'sending'}
                      data-cursor="SEND"
                      className="w-full py-3.5 rounded-full bg-[#171412] dark:bg-[#F6F4F0] text-[#F6F4F0] dark:text-[#171412] hover:bg-[#FF4829] dark:hover:bg-[#FF4829] dark:hover:text-[#F6F4F0] disabled:opacity-60 disabled:cursor-not-allowed transition-colors text-xs font-semibold tracking-[0.16em] uppercase flex items-center justify-center space-x-2 cursor-pointer"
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
