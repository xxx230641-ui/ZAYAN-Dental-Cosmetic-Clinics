import { Building2, HeartHandshake, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { LocalizedClinicContent, WhyPillar } from '../data/clinicContent';

interface WhyChooseSectionProps {
  content: LocalizedClinicContent['whySection'];
}

function renderPillarIcon(iconKey: WhyPillar['iconKey']) {
  const props = { className: 'w-5 h-5 text-[#5B9FD3]', 'aria-hidden': true as const };
  switch (iconKey) {
    case 'heart':
      return <HeartHandshake {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'building':
      return <Building2 {...props} />;
    case 'mapPin':
      return <MapPin {...props} />;
  }
}

export function WhyChooseSection({ content }: WhyChooseSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#EFF7FC]/55 py-16 sm:py-24 border-y border-slate-200/70">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <p className="text-sm font-semibold text-[#5B9FD3] mb-2">{content.eyebrow}</p>
            <h2 className="text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#292833] mb-4">
              {content.headline}
            </h2>
            <p className="text-base leading-relaxed text-[#292833]/75">{content.subtitle}</p>
          </motion.div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {content.pillars.map((pillar, index) => (
              <motion.div
                key={pillar.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-2xl bg-white p-6 border border-slate-200/80 ${
                  index === content.pillars.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF7FC]">
                  {renderPillarIcon(pillar.iconKey)}
                </div>
                <h3 className="text-lg font-bold text-[#292833] mb-2">{pillar.title}</h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#292833]/75">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
