import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Info, MessageCircle, Pencil } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { LocalizedClinicContent } from '../data/clinicContent';
import {
  buildWhatsAppBookingUrl,
  type BookingField,
  type BookingInput,
  type Language,
  validateBookingInput,
} from '../utils/booking';

interface AppointmentSectionProps {
  lang: Language;
  content: LocalizedClinicContent['bookingSection'];
  services: LocalizedClinicContent['servicesSection']['items'];
  preselectedService: string;
}

export function AppointmentSection({
  lang,
  content,
  services,
  preselectedService,
}: AppointmentSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const todayIso = new Date().toISOString().split('T')[0];

  const [formState, setFormState] = useState<BookingInput>({
    patientName: '',
    phone: '',
    preferredDate: '',
    service: preselectedService || '',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<BookingField, string>>>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormState((prev) => ({ ...prev, service: preselectedService }));
      setPreparedUrl(null);
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService]);

  const handleFieldChange = (field: BookingField, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateBookingInput(formState, lang, todayIso);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const url = buildWhatsAppBookingUrl(formState, lang);
    setPreparedUrl(url);
  };

  return (
    <section id="book" className="scroll-mt-20 bg-[#EFF7FC] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold text-[#5B9FD3] mb-2">{content.eyebrow}</p>
            <h2 className="text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#292833] mb-4">
              {content.headline}
            </h2>
            <p className="text-base leading-relaxed text-[#292833]/80 mb-6">{content.subtitle}</p>

            <div className="rounded-2xl bg-white/90 border border-[#5B9FD3]/25 p-5 text-sm leading-relaxed text-[#292833]/80 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#5B9FD3] mt-0.5 shrink-0" aria-hidden="true" />
              <p>{content.confirmationDisclaimer}</p>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl bg-white p-6 sm:p-10 border border-slate-200/80 shadow-[0_20px_50px_rgba(41,40,51,0.05)]">
              {preparedUrl ? (
                <div className="space-y-6" data-testid="booking-prepared-panel">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EFF7FC] text-[#5B9FD3] shrink-0">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#292833] mb-1.5">
                        {content.preparedTitle}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#292833]/75">
                        {content.preparedSubtitle}
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-[#F6F7F9] p-5 border border-slate-200/70 text-sm">
                    <div>
                      <dt className="text-xs font-medium text-[#292833]/60 mb-1">
                        {content.summaryLabels.name}
                      </dt>
                      <dd className="font-semibold text-[#292833]">{formState.patientName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#292833]/60 mb-1">
                        {content.summaryLabels.phone}
                      </dt>
                      <dd className="font-semibold text-[#292833] tabular-nums" dir="ltr">
                        {formState.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#292833]/60 mb-1">
                        {content.summaryLabels.date}
                      </dt>
                      <dd className="font-semibold text-[#292833] tabular-nums" dir="ltr">
                        {formState.preferredDate}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#292833]/60 mb-1">
                        {content.summaryLabels.service}
                      </dt>
                      <dd className="font-semibold text-[#292833]">{formState.service}</dd>
                    </div>
                    {formState.message.trim() && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-medium text-[#292833]/60 mb-1">
                          {content.summaryLabels.message}
                        </dt>
                        <dd className="text-[#292833]/85">{formState.message}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-base font-semibold text-white bg-[#5B9FD3] hover:bg-[#4689BD] rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9FD3]"
                    >
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                      <span>{content.whatsappSendCta}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setPreparedUrl(null)}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-semibold text-[#292833] bg-[#F6F7F9] hover:bg-slate-200/70 rounded-xl transition-colors cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" aria-hidden="true" />
                      <span>{content.editRequestCta}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-semibold text-[#292833] mb-2"
                      >
                        {content.fields.nameLabel}
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={formState.patientName}
                        onChange={(e) => handleFieldChange('patientName', e.target.value)}
                        placeholder={content.fields.namePlaceholder}
                        aria-invalid={Boolean(errors.patientName)}
                        className={`w-full min-h-[46px] rounded-xl border px-4 py-2.5 text-sm text-[#292833] bg-white placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#5B9FD3] ${
                          errors.patientName ? 'border-rose-500' : 'border-slate-200'
                        }`}
                      />
                      {errors.patientName && (
                        <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
                          {errors.patientName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-semibold text-[#292833] mb-2"
                      >
                        {content.fields.phoneLabel}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        dir="ltr"
                        value={formState.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder={content.fields.phonePlaceholder}
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full min-h-[46px] rounded-xl border px-4 py-2.5 text-sm text-[#292833] bg-white placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#5B9FD3] ${
                          errors.phone ? 'border-rose-500' : 'border-slate-200'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-semibold text-[#292833] mb-2"
                      >
                        {content.fields.dateLabel}
                      </label>
                      <div className="relative">
                        <input
                          id="booking-date"
                          type="date"
                          required
                          min={todayIso}
                          value={formState.preferredDate}
                          onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                          aria-invalid={Boolean(errors.preferredDate)}
                          className={`w-full min-h-[46px] rounded-xl border px-4 py-2.5 text-sm text-[#292833] bg-white tabular-nums focus:outline-2 focus:outline-offset-0 focus:outline-[#5B9FD3] ${
                            errors.preferredDate ? 'border-rose-500' : 'border-slate-200'
                          }`}
                        />
                      </div>
                      {errors.preferredDate && (
                        <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-sm font-semibold text-[#292833] mb-2"
                      >
                        {content.fields.serviceLabel}
                      </label>
                      <select
                        id="booking-service"
                        required
                        value={formState.service}
                        onChange={(e) => handleFieldChange('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                        className={`w-full min-h-[46px] rounded-xl border px-4 py-2.5 text-sm text-[#292833] bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#5B9FD3] ${
                          errors.service ? 'border-rose-500' : 'border-slate-200'
                        }`}
                      >
                        <option value="">{content.fields.servicePlaceholder}</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm font-semibold text-[#292833] mb-2"
                    >
                      {content.fields.messageLabel}
                    </label>
                    <textarea
                      id="booking-message"
                      rows={3}
                      value={formState.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder={content.fields.messagePlaceholder}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-[#292833] bg-white placeholder:text-slate-400 focus:outline-2 focus:outline-offset-0 focus:outline-[#5B9FD3]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 text-base font-semibold text-white bg-[#5B9FD3] hover:bg-[#4689BD] rounded-xl shadow-[0_8px_24px_rgba(91,159,211,0.28)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9FD3]"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>{content.submitCta}</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
