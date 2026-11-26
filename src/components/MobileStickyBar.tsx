import { Calendar, MessageCircle, Phone } from 'lucide-react';
import type { LocalizedClinicContent } from '../data/clinicContent';
import { CLINIC_WHATSAPP_NUMBER } from '../utils/booking';

interface MobileStickyBarProps {
  content: LocalizedClinicContent['mobileBar'];
}

export function MobileStickyBar({ content }: MobileStickyBarProps) {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md px-3 py-1.5 shadow-[0_-4px_20px_rgba(41,40,51,0.08)]"
      role="region"
      aria-label="Quick clinic contact actions"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:+${CLINIC_WHATSAPP_NUMBER}`}
          className="inline-flex items-center justify-center gap-1.5 min-h-[42px] rounded-xl border border-slate-200 bg-[#F6F7F9] px-2 text-xs font-semibold text-[#292833] active:bg-[#EFF7FC]"
        >
          <Phone className="w-4 h-4 text-[#5B9FD3]" aria-hidden="true" />
          <span>{content.call}</span>
        </a>

        <a
          href={`https://wa.me/${CLINIC_WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 min-h-[42px] rounded-xl border border-[#5B9FD3]/30 bg-[#EFF7FC] px-2 text-xs font-semibold text-[#292833]"
        >
          <MessageCircle className="w-4 h-4 text-[#5B9FD3]" aria-hidden="true" />
          <span>{content.whatsapp}</span>
        </a>

        <a
          href="#book"
          className="inline-flex items-center justify-center gap-1.5 min-h-[42px] rounded-xl bg-[#5B9FD3] px-2 text-xs font-semibold text-white"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>{content.book}</span>
        </a>
      </div>
    </div>
  );
}
