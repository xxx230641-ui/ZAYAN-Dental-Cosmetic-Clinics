import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_LOGO_SRC, type LocalizedClinicContent } from '../data/clinicContent';
import {
  CLINIC_DISPLAY_PHONE,
  CLINIC_GOOGLE_MAPS_URL,
  CLINIC_WHATSAPP_NUMBER,
} from '../utils/booking';

interface FooterProps {
  clinicName: string;
  nav: LocalizedClinicContent['nav'];
  footer: LocalizedClinicContent['footer'];
  addressText: string;
}

export function Footer({ clinicName, nav, footer, addressText }: FooterProps) {
  return (
    <footer className="bg-[#292833] text-white pt-14 pb-24 md:pb-10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              className="inline-flex items-center rounded-xl bg-white px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9FD3]"
              aria-label={clinicName}
            >
              <img
                src={CLINIC_LOGO_SRC}
                alt={clinicName}
                referrerPolicy="no-referrer"
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </a>
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">{footer.intro}</p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">{footer.quickLinksTitle}</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#home" className="hover:text-[#5B9FD3] transition-colors">
                  {nav.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#5B9FD3] transition-colors">
                  {nav.about}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#5B9FD3] transition-colors">
                  {nav.services}
                </a>
              </li>
              <li>
                <a href="#doctors" className="hover:text-[#5B9FD3] transition-colors">
                  {nav.doctors}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#5B9FD3] transition-colors">
                  {nav.reviews}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#5B9FD3] transition-colors">
                  {nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">{footer.contactTitle}</h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <a
                  href={`tel:+${CLINIC_WHATSAPP_NUMBER}`}
                  className="inline-flex items-center gap-2 hover:text-[#5B9FD3] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#5B9FD3] shrink-0" aria-hidden="true" />
                  <span dir="ltr" className="tabular-nums">
                    {CLINIC_DISPLAY_PHONE}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${CLINIC_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#5B9FD3] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#5B9FD3] shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#5B9FD3] mt-0.5 shrink-0" aria-hidden="true" />
                <span className="leading-relaxed">{addressText}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">{footer.hoursTitle}</h3>
            <div className="space-y-2 text-sm text-white/75 mb-5">
              {[footer.hoursSummary, footer.fridaySummary].map((line, index) => {
                const [dayPart, timePart] = line.split(': ');
                return (
                  <p
                    key={line}
                    className={`tabular-nums ${index === 1 ? 'font-medium text-[#EFF7FC]' : ''}`}
                  >
                    <span>{dayPart}: </span>
                    <span dir="ltr" className="inline-block">
                      {timePart}
                    </span>
                  </p>
                );
              })}
            </div>
            <a
              href={CLINIC_GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5B9FD3] hover:text-white transition-colors"
            >
              <span>{footer.googleMapsLink}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>{footer.copyright}</p>
          <p>ZAYAN Dental Cosmetic Clinics · Riyadh</p>
        </div>
      </div>
    </footer>
  );
}
