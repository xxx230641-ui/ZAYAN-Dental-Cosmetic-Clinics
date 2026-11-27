import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { LocalizedClinicContent } from '../data/clinicContent';
import type { Language } from '../utils/booking';

interface NotFoundPageProps {
  lang: Language;
  content: LocalizedClinicContent['notFound'];
  onGoHome: () => void;
}

export function NotFoundPage({ lang, content, onGoHome }: NotFoundPageProps) {
  const ArrowIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#F6F7F9] px-4 py-20">
      <div className="max-w-lg w-full rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 text-center shadow-sm">
        <p className="text-4xl font-bold text-[#5B9FD3] tabular-nums mb-3">{content.code}</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#292833] mb-3">{content.title}</h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#292833]/75 mb-8">
          {content.description}
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#5B9FD3] hover:bg-[#4689BD] rounded-xl transition-colors cursor-pointer"
        >
          <ArrowIcon className="w-4 h-4" aria-hidden="true" />
          <span>{content.backHome}</span>
        </button>
      </div>
    </section>
  );
}
