import { Info } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CLINIC_ASSETS, type LocalizedClinicContent } from '../data/clinicContent';

interface DoctorsSectionProps {
  content: LocalizedClinicContent['doctorsSection'];
}

const DOCTOR_IMAGES = [
  { img: CLINIC_ASSETS.serviceOrthodontics, alt: 'استشاري تقويم الأسنان' },
  { img: CLINIC_ASSETS.serviceCosmetic, alt: 'أخصائي تجميل الأسنان' },
  { img: CLINIC_ASSETS.serviceGeneral, alt: 'طبيب الأسنان العام والعناية الوقائية' },
  { img: CLINIC_ASSETS.clinicInterior, alt: 'أخصائي التركيبات وزراعة الأسنان' },
];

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
          {content.slots.map((slot, index) => {
            const assetInfo = DOCTOR_IMAGES[index % DOCTOR_IMAGES.length];
            return (
              <motion.article
                key={slot.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EFF7FC]">
                  <img
                    src={assetInfo.img}
                    alt={assetInfo.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#292833]/55 via-transparent to-transparent" />
                  <span className="absolute bottom-3 right-3 rounded-lg bg-white/90 backdrop-blur-sm px-2.5 py-1 text-xs font-medium text-[#292833] shadow-sm">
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
