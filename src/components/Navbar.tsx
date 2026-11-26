import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CLINIC_LOGO_SRC, type LocalizedClinicContent } from '../data/clinicContent';
import type { Language } from '../utils/booking';

interface NavbarProps {
  lang: Language;
  content: LocalizedClinicContent['nav'];
  clinicName: string;
  onToggleLanguage: () => void;
  onNavigateHome?: () => void;
}

export function Navbar({
  lang,
  content,
  clinicName,
  onToggleLanguage,
  onNavigateHome,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: content.home },
    { href: '#about', label: content.about },
    { href: '#services', label: content.services },
    { href: '#doctors', label: content.doctors },
    { href: '#reviews', label: content.reviews },
    { href: '#contact', label: content.contact },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    if (onNavigateHome) {
      onNavigateHome();
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_4px_24px_rgba(41,40,51,0.05)]'
          : 'bg-white/90 backdrop-blur-sm border-b border-slate-100'
      }`}
    >
      <div className="mx-auto flex h-14 md:h-20 max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={handleNavClick}
          className="flex items-center shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B9FD3]"
          aria-label={clinicName}
        >
          <img
            src={CLINIC_LOGO_SRC}
            alt={clinicName}
            referrerPolicy="no-referrer"
            className="h-12 sm:h-14 md:h-[68px] w-auto object-contain mix-blend-multiply"
          />
        </a>

        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className="relative py-1.5 text-[15px] font-medium text-[#292833]/85 hover:text-[#5B9FD3] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:inset-x-0 after:h-[1.5px] after:bg-[#5B9FD3] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B9FD3]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 text-sm font-medium text-[#292833] bg-[#F6F7F9] hover:bg-[#EFF7FC] hover:text-[#5B9FD3] border border-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9FD3]"
            aria-label={lang === 'ar' ? 'Switch language to English' : 'التبديل إلى اللغة العربية'}
          >
            <Globe className="w-4 h-4 text-[#5B9FD3] shrink-0" aria-hidden="true" />
            <span>{content.langSwitchLabel}</span>
          </button>

          <a
            href="#book"
            onClick={handleNavClick}
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-5 py-2.5 text-sm font-semibold text-white bg-[#5B9FD3] hover:bg-[#4689BD] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9FD3]"
          >
            {content.bookCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#292833] hover:bg-[#EFF7FC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9FD3]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? content.closeMenu : content.openMenu}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-slate-200 bg-white px-4 py-5 shadow-lg"
          >
            <nav
              aria-label={lang === 'ar' ? 'قائمة الجوال' : 'Mobile navigation'}
              className="flex flex-col gap-1"
            >
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-base font-medium text-[#292833] hover:bg-[#EFF7FC] hover:text-[#5B9FD3] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#book"
                onClick={handleNavClick}
                className="mt-3 flex items-center justify-center min-h-[46px] px-5 py-3 rounded-lg text-base font-semibold text-white bg-[#5B9FD3] hover:bg-[#4689BD] transition-colors"
              >
                {content.bookCta}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
