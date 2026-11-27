import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, MapPin, Star } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CLINIC_ASSETS, type LocalizedClinicContent } from '../data/clinicContent';
import type { Language } from '../utils/booking';

interface HeroSectionProps {
  lang: Language;
  content: LocalizedClinicContent['hero'];
}

export function HeroSection({ lang, content }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 28]);

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#EFF7FC]/70 via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-[-6%] h-72 w-72 rounded-full bg-[#EFF7FC] blur-2xl opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 end-[-4%] h-64 w-64 rounded-full bg-[#EFF7FC]/90 blur-2xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-12">
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-8">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#292833]/80 mb-5"
            >
              <span className="inline-flex items-center gap-1.5 text-[#292833]">
                <Star className="w-4 h-4 fill-[#5B9FD3] text-[#5B9FD3]" aria-hidden="true" />
                <span className="tabular-nums font-semibold">{content.trustRating}</span>
              </span>
              <span aria-hidden="true" className="text-slate-300">|</span>
              <span className="tabular-nums text-[#292833]/75">{content.trustReviews}</span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="text-balance text-[2.25rem] sm:text-[3rem] lg:text-[3.65rem] font-bold leading-[1.15] tracking-tight text-[#292833] mb-6"
            >
              {content.headline}
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-[#292833]/75 mb-8"
            >
              {content.subtitle}
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 text-base font-semibold text-white bg-[#5B9FD3] hover:bg-[#4689BD] rounded-xl shadow-[0_8px_24px_rgba(91,159,211,0.28)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9FD3]"
              >
                <span>{content.primaryCta}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3.5 text-base font-semibold text-[#292833] bg-white hover:bg-[#EFF7FC] border border-slate-200 hover:border-[#5B9FD3]/40 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9FD3]"
              >
                {content.secondaryCta}
              </a>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 pt-6 border-t border-slate-200/80 flex items-center gap-2 text-sm text-[#292833]/70"
            >
              <MapPin className="w-4 h-4 text-[#5B9FD3] shrink-0" aria-hidden="true" />
              <span>{content.locationLine}</span>
            </motion.div>
          </div>

          <div className="lg:col-span-6 relative flex items-center justify-center">
            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-4 -end-4 h-28 w-28 rounded-full border border-[#5B9FD3]/25 bg-[#EFF7FC]/60 hidden sm:block"
            />
            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -bottom-5 -start-5 h-20 w-20 rounded-2xl border border-[#5B9FD3]/20 bg-[#EFF7FC]/80 hidden sm:block"
            />

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              style={{ y: imageParallaxY }}
              className="relative w-full h-full min-h-[340px] sm:min-h-[440px] lg:min-h-[520px] overflow-hidden rounded-[2rem] bg-[#EFF7FC] border border-slate-200/60 shadow-[0_24px_60px_rgba(41,40,51,0.08)]"
            >
              {imgError ? (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EFF7FC] to-[#F6F7F9] p-8 text-center text-[#292833]/70">
                  <span>{content.imageAlt}</span>
                </div>
              ) : (
                <img
                  src={CLINIC_ASSETS.heroSmile}
                  alt={content.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center"
                />
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
