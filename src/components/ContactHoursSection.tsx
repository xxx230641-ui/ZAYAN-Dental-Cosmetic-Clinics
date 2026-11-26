import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { LocalizedClinicContent } from '../data/clinicContent';
import {
  CLINIC_DISPLAY_PHONE,
  CLINIC_GOOGLE_MAPS_URL,
  CLINIC_WHATSAPP_NUMBER,
} from '../utils/booking';

interface ContactHoursSectionProps {
  clinicName: string;
  clinicSubtitle: string;
  content: LocalizedClinicContent['contactSection'];
}

export function ContactHoursSection({
  clinicName,
  clinicSubtitle,
  content,
}: ContactHoursSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const embedMapUrl =
    'https://www.google.com/maps?q=3583+Prince+Mohammed+Bin+Abdulaziz+Rd,+Al+Sulimaniyah,+Riyadh+11461,+Saudi+Arabia&output=embed';

  return (
    <section id="contact" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#5B9FD3] mb-2">{content.eyebrow}</p>
          <h2 className="text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#292833] mb-3">
            {content.headline}
          </h2>
          <p className="text-base leading-relaxed text-[#292833]/75">{content.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F6F7F9] p-6"
          >
            <div>
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#5B9FD3] border border-slate-200/70">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-[#292833] mb-1.5">{content.phoneTitle}</h3>
              <p className="text-lg font-semibold text-[#292833] tabular-nums mb-4" dir="ltr">
                {CLINIC_DISPLAY_PHONE}
              </p>
            </div>
            <a
              href={`tel:+${CLINIC_WHATSAPP_NUMBER}`}
              className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 text-sm font-semibold text-[#292833] bg-white hover:bg-[#EFF7FC] hover:text-[#5B9FD3] border border-slate-200 rounded-xl transition-colors"
            >
              {content.callAction}
            </a>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F6F7F9] p-6"
          >
            <div>
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#5B9FD3] border border-slate-200/70">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-[#292833] mb-1.5">{content.whatsappTitle}</h3>
              <p className="text-lg font-semibold text-[#292833] tabular-nums mb-4" dir="ltr">
                {CLINIC_DISPLAY_PHONE}
              </p>
            </div>
            <a
              href={`https://wa.me/${CLINIC_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 text-sm font-semibold text-white bg-[#5B9FD3] hover:bg-[#4689BD] rounded-xl transition-colors"
            >
              {content.whatsappAction}
            </a>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F6F7F9] p-6"
          >
            <div>
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#5B9FD3] border border-slate-200/70">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-[#292833] mb-1.5">{content.addressTitle}</h3>
              <p className="text-sm leading-relaxed text-[#292833]/80 mb-4">
                {content.addressText}
              </p>
            </div>
            <a
              href={CLINIC_GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-sm font-semibold text-[#292833] bg-white hover:bg-[#EFF7FC] hover:text-[#5B9FD3] border border-slate-200 rounded-xl transition-colors"
            >
              <span>{content.directionsCta}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-3xl border border-slate-200 bg-[#F6F7F9] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <Clock className="w-5 h-5 text-[#5B9FD3]" aria-hidden="true" />
                <h3 className="text-xl font-bold text-[#292833]">{content.hoursTitle}</h3>
              </div>

              <div className="divide-y divide-slate-200/80">
                {content.hours.map((row) => (
                  <div
                    key={row.dayKey}
                    className={`flex items-center justify-between py-3 px-3 rounded-xl transition-colors ${
                      row.isFriday
                        ? 'mt-2 bg-[#EFF7FC] border border-[#5B9FD3]/35'
                        : ''
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm font-semibold ${
                          row.isFriday ? 'text-[#292833]' : 'text-[#292833]/85'
                        }`}
                      >
                        {row.dayName}
                      </span>
                      {row.isFriday && (
                        <span className="text-xs font-medium text-[#5B9FD3]">
                          · {content.fridayBadge}
                        </span>
                      )}
                    </div>
                    <span
                      dir="ltr"
                      className={`text-sm tabular-nums ${
                        row.isFriday
                          ? 'font-bold text-[#4689BD]'
                          : 'font-medium text-[#292833]/75'
                      }`}
                    >
                      {row.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 text-xs text-[#292833]/65">
              <p className="font-semibold text-[#292833]">{clinicName}</p>
              <p className="mt-0.5">{clinicSubtitle}</p>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 overflow-hidden rounded-3xl border border-slate-200 bg-[#EFF7FC] min-h-[340px] flex flex-col"
          >
            <iframe
              title={content.mapTitle}
              src={embedMapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full flex-1 min-h-[340px] border-0"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
