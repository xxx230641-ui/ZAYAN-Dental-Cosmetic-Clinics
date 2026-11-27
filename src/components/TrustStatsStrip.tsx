import { motion, useReducedMotion } from 'motion/react';
import type { LocalizedClinicContent } from '../data/clinicContent';
import { AnimatedCounter } from './AnimatedCounter';

interface TrustStatsStripProps {
  content: LocalizedClinicContent['stats'];
}

export function TrustStatsStrip({ content }: TrustStatsStripProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Clinic trust metrics"
      className="border-y border-slate-200/80 bg-[#F6F7F9]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:rtl:divide-x-reverse divide-slate-200"
        >
          <div className="lg:pe-8 flex flex-col justify-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#292833] tabular-nums">
              <AnimatedCounter target={content.ratingValue} decimals={1} />
              <span className="text-xl font-semibold text-[#5B9FD3] ms-1.5">
                {content.ratingSuffix}
              </span>
            </div>
            <p className="mt-2 text-sm font-medium text-[#292833]/75">{content.ratingLabel}</p>
          </div>

          <div className="lg:px-8 flex flex-col justify-center">
            <div className="text-3xl sm:text-4xl font-bold text-[#292833] tabular-nums">
              <AnimatedCounter target={content.reviewsValue} />
            </div>
            <p className="mt-2 text-sm font-medium text-[#292833]/75">{content.reviewsLabel}</p>
          </div>

          <div className="lg:px-8 flex flex-col justify-center">
            <h2 className="text-base font-semibold text-[#292833]">{content.careTitle}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#292833]/70">{content.careDesc}</p>
          </div>

          <div className="lg:ps-8 flex flex-col justify-center">
            <h2 className="text-base font-semibold text-[#292833]">{content.specialtyTitle}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#292833]/70">{content.specialtyDesc}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
