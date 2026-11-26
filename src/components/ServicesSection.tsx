import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Info, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { LocalizedClinicContent, ServiceItem } from '../data/clinicContent';
import type { Language } from '../utils/booking';

interface ServicesSectionProps {
  lang: Language;
  content: LocalizedClinicContent['servicesSection'];
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

type ServiceFilter = 'all' | 'cosmetic' | 'orthodontics' | 'general';

export function ServicesSection({
  lang,
  content,
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const filteredServices =
    activeFilter === 'all'
      ? content.items
      : content.items.filter((item) => item.categoryGroup === activeFilter);

  useEffect(() => {
    if (!selectedService) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedService(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedService]);

  const filterOptions: Array<{ id: ServiceFilter; label: string }> = [
    { id: 'all', label: content.filterAll },
    { id: 'cosmetic', label: content.filterCosmetic },
    { id: 'orthodontics', label: content.filterOrtho },
    { id: 'general', label: content.filterGeneral },
  ];

  const handleBookFromModal = (serviceTitle: string) => {
    setSelectedService(null);
    onSelectServiceForBooking(serviceTitle);
  };

  return (
    <section id="services" className="scroll-mt-20 bg-[#F6F7F9] py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#5B9FD3] mb-2">{content.eyebrow}</p>
            <h2 className="text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#292833] mb-3">
              {content.headline}
            </h2>
            <p className="text-base leading-relaxed text-[#292833]/75">{content.subtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'تصفية الخدمات' : 'Filter dental services'}
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-white border border-slate-200/80 rounded-xl self-start lg:self-end"
          >
            {filterOptions.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`min-h-[38px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9FD3] ${
                    isActive
                      ? 'bg-[#5B9FD3] text-white'
                      : 'text-[#292833]/75 hover:text-[#292833] hover:bg-[#EFF7FC]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-8 flex items-start gap-2.5 rounded-xl border border-[#5B9FD3]/25 bg-[#EFF7FC]/80 px-4 py-3 text-sm text-[#292833]/80">
          <Info className="w-4 h-4 text-[#5B9FD3] mt-0.5 shrink-0" aria-hidden="true" />
          <p>{content.proposedNotice}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, idx) => {
            const isFeaturedSpan = activeFilter === 'all' && idx === 0;
            return (
              <motion.article
                key={service.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:border-[#5B9FD3]/45 hover:shadow-[0_16px_40px_rgba(41,40,51,0.06)] ${
                  isFeaturedSpan ? 'md:col-span-2 lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#EFF7FC] ${
                    isFeaturedSpan ? 'lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-full' : 'aspect-[4/3]'
                  }`}
                >
                  {brokenImages[service.id] ? (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EFF7FC] to-[#F6F7F9] p-6 text-center text-sm text-[#292833]/70">
                      {service.title}
                    </div>
                  ) : (
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [service.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  )}
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-6 ${
                    isFeaturedSpan ? 'lg:col-span-6 lg:p-8' : ''
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-[#5B9FD3] mb-2">
                      {content.proposedTag}
                    </p>
                    <h3 className="text-xl font-bold text-[#292833] mb-2.5">{service.title}</h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#292833]/75">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      aria-label={`${content.learnMore}: ${service.title}`}
                      className="inline-flex items-center gap-2 min-h-[40px] text-sm font-semibold text-[#5B9FD3] hover:text-[#4689BD] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9FD3]"
                    >
                      <span>{content.learnMore}</span>
                      <ArrowIcon
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#292833]/50 backdrop-blur-xs p-4"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-2xl"
            >
              <div className="relative h-56 w-full bg-[#EFF7FC]">
                <img
                  src={selectedService.image}
                  alt={selectedService.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label={content.modalClose}
                  className="absolute top-4 end-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#292833] shadow-md hover:bg-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9FD3]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-medium text-[#5B9FD3] mb-1.5">{content.proposedTag}</p>
                <h3 id="service-modal-title" className="text-2xl font-bold text-[#292833] mb-3">
                  {selectedService.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#292833]/80 mb-5">
                  {selectedService.detailedDesc}
                </p>

                <ul className="space-y-2.5 mb-5">
                  {selectedService.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#292833]/85">
                      <Check
                        className="w-4 h-4 text-[#5B9FD3] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="rounded-xl bg-[#F6F7F9] px-3.5 py-2.5 text-xs leading-relaxed text-[#292833]/70 mb-6">
                  {content.modalNote}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleBookFromModal(selectedService.title)}
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#5B9FD3] hover:bg-[#4689BD] rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9FD3]"
                  >
                    {content.modalBookCta}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#292833] bg-[#F6F7F9] hover:bg-slate-200/70 rounded-xl transition-colors cursor-pointer"
                  >
                    {content.modalClose}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
