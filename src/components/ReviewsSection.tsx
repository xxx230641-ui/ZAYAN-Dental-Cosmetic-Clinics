import { ExternalLink, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { LocalizedClinicContent } from '../data/clinicContent';
import { CLINIC_GOOGLE_MAPS_URL } from '../utils/booking';

interface ReviewsSectionProps {
  content: LocalizedClinicContent['reviewsSection'];
}

export function ReviewsSection({ content }: ReviewsSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="reviews" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-slate-200 bg-[#F6F7F9] p-8 sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#5B9FD3] mb-2">{content.eyebrow}</p>
              <h2 className="text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#292833] mb-4">
                {content.headline}
              </h2>
              <p className="text-base leading-relaxed text-[#292833]/80 mb-4 max-w-2xl">
                {content.subtitle}
              </p>
              <p className="text-sm leading-relaxed text-[#292833]/65 mb-8 max-w-2xl">
                {content.transparencyNote}
              </p>

              <a
                href={CLINIC_GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#292833] hover:bg-[#3B3948] rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9FD3]"
              >
                <span>{content.googleMapsCta}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white p-8 border border-slate-200/80 text-center">
                <div className="flex items-center justify-center gap-1.5 mb-4" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="w-6 h-6 fill-[#5B9FD3] text-[#5B9FD3]"
                    />
                  ))}
                </div>

                <div className="flex items-baseline justify-center gap-2 mb-2">
                  <span className="text-5xl sm:text-6xl font-bold text-[#292833] tabular-nums">
                    {content.ratingValue}
                  </span>
                  <span className="text-lg font-medium text-[#292833]/65">{content.outOf}</span>
                </div>

                <p className="text-lg font-semibold text-[#5B9FD3] tabular-nums mb-2">
                  {content.reviewsCount}
                </p>
                <p className="text-xs text-[#292833]/60">{content.verifiedSource}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
