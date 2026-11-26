import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CLINIC_ASSETS, type LocalizedClinicContent } from '../data/clinicContent';

interface AboutSectionProps {
  content: LocalizedClinicContent['about'];
}

export function AboutSection({ content }: AboutSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-14">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 overflow-hidden rounded-3xl bg-[#EFF7FC] border border-slate-200/70"
          >
            {imgError ? (
              <div className="flex aspect-video w-full items-center justify-center bg-[#EFF7FC] p-8 text-[#292833]/70">
                {content.imageAlt}
              </div>
            ) : (
              <img
                src={CLINIC_ASSETS.clinicInterior}
                alt={content.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full min-h-[280px] object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            )}
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <p className="text-sm font-semibold text-[#5B9FD3] mb-3">{content.eyebrow}</p>
            <h2 className="text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#292833] mb-6">
              {content.headline}
            </h2>

            <div className="space-y-4 text-base leading-[1.75] text-[#292833]/80">
              {content.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex items-start gap-2.5 text-sm text-[#292833]/75">
              <MapPin className="w-4 h-4 text-[#5B9FD3] mt-0.5 shrink-0" aria-hidden="true" />
              <span>{content.locationTag}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
