/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactHoursSection } from './components/ContactHoursSection';
import { DoctorsSection } from './components/DoctorsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { TrustStatsStrip } from './components/TrustStatsStrip';
import { WhyChooseSection } from './components/WhyChooseSection';
import { CLINIC_CONTENT } from './data/clinicContent';
import { isKnownAppRoute, type Language } from './utils/booking';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [selectedService, setSelectedService] = useState<string>('');
  const [isNotFound, setIsNotFound] = useState<boolean>(() => !isKnownAppRoute(window.location.pathname));

  const content = CLINIC_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'عيادات زيان لطب وتقويم الأسنان | ZAYAN Dental Cosmetic Clinics'
        : 'ZAYAN Dental Cosmetic Clinics | عيادات زيان لطب وتقويم الأسنان';
  }, [lang]);

  useEffect(() => {
    const handlePopState = () => {
      setIsNotFound(!isKnownAppRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleToggleLanguage = () => {
    setLang((prev) => {
      const next: Language = prev === 'ar' ? 'en' : 'ar';
      if (selectedService) {
        const currentIndex = CLINIC_CONTENT[prev].servicesSection.items.findIndex(
          (item) => item.title === selectedService,
        );
        if (currentIndex >= 0) {
          setSelectedService(CLINIC_CONTENT[next].servicesSection.items[currentIndex].title);
        }
      }
      return next;
    });
  };

  const handleSelectServiceForBooking = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const bookEl = document.getElementById('book');
    if (bookEl) {
      bookEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGoHome = () => {
    window.history.pushState({}, '', '/');
    setIsNotFound(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#292833] flex flex-col">
      <Navbar
        lang={lang}
        content={content.nav}
        clinicName={content.clinicName}
        onToggleLanguage={handleToggleLanguage}
        onNavigateHome={isNotFound ? handleGoHome : undefined}
      />

      <main className="flex-1">
        {isNotFound ? (
          <NotFoundPage lang={lang} content={content.notFound} onGoHome={handleGoHome} />
        ) : (
          <>
            <HeroSection lang={lang} content={content.hero} />
            <TrustStatsStrip content={content.stats} />
            <AboutSection content={content.about} />
            <ServicesSection
              lang={lang}
              content={content.servicesSection}
              onSelectServiceForBooking={handleSelectServiceForBooking}
            />
            <DoctorsSection content={content.doctorsSection} />
            <WhyChooseSection content={content.whySection} />
            <ReviewsSection content={content.reviewsSection} />
            <AppointmentSection
              lang={lang}
              content={content.bookingSection}
              services={content.servicesSection.items}
              preselectedService={selectedService}
            />
            <ContactHoursSection
              clinicName={content.clinicName}
              clinicSubtitle={content.clinicSubtitle}
              content={content.contactSection}
            />
          </>
        )}
      </main>

      <Footer
        clinicName={content.clinicName}
        nav={content.nav}
        footer={content.footer}
        addressText={content.contactSection.addressText}
      />

      {!isNotFound && <MobileStickyBar content={content.mobileBar} />}
    </div>
  );
}
