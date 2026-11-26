import { Info, UserRound } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { LocalizedClinicContent } from '../data/clinicContent';

interface DoctorsSectionProps {
  content: LocalizedClinicContent['doctorsSection'];
}

export function DoctorsSection({ content }: DoctorsSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="doctors" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-sm font-semibold text-[#5B9FD3] mb-2">{content.eyebrow}</p>
          <h2 className="text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#292833] mb-3">
            {content.headline}
          </h2>
          <p className="text-base leading-relaxed text-[#292833]/75">{content.subtitle}</p>
        </div>

        <div className="mb-10 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#F6F7F9] px-4 py-3 text-sm text-[#292833]/80">
          <Info className="w-4 h-4 text-[#5B9FD3] mt-0.5 shrink-0" aria-hidden="true" />
          <p>{content.placeholderBanner}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.slots.map((slot, index) => (
            <motion.article
              key={slot.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-[#F6F7F9]/60"
            >
              <div className="flex aspect-[4/3] flex-col items-center justify-center bg-[#EFF7FC]/75 p-6 text-center border-b border-dashed border-slate-200">
                <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-white border border-[#5B9FD3]/25 text-[#5B9FD3]">
                  <UserRound className="w-7 h-7" aria-hidden="true" />
                </div>
                <span className="text-xs font-medium text-[#292833]/65">
                  {content.photoPlaceholderLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-bold text-[#292833] mb-1.5">{slot.slotLabel}</h3>
                <p className="text-xs font-medium text-[#5B9FD3] mb-3">{slot.rolePlaceholder}</p>
                <p className="text-sm leading-relaxed text-[#292833]/70">
                  {slot.notesPlaceholder}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
