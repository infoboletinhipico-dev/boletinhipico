import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BrandStory } from './components/BrandStory';
import { ServicesSection } from './components/ServicesSection';
import { AudienceSection } from './components/AudienceSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalPage } from './components/LegalPage';
import { WhatsAppButton } from './components/WhatsAppButton';
import type { LegalPageId, PortfolioProject } from './data/siteConfig';

const LEGAL_HASHES: Record<string, LegalPageId> = {
  '#aviso-legal': 'aviso-legal',
  '#privacidad': 'privacidad',
  '#cookies': 'cookies',
};

const PORTFOLIO_TO_SERVICE_OPTION: Record<PortfolioProject['category'], string> = {
  concursos: 'Secretaría de concursos',
  comunicacion: 'Marketing y redes sociales',
  diseno: 'Diseño gráfico y publicidad',
  digital: 'Desarrollo web y soluciones digitales',
};

export default function App() {
  const [legalPage, setLegalPage] = useState<LegalPageId | null>(() => {
    if (typeof window === 'undefined') return null;
    return LEGAL_HASHES[window.location.hash] || null;
  });
  const [preselectedService, setPreselectedService] = useState<string | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      setLegalPage(LEGAL_HASHES[window.location.hash] || null);
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const scrollToElement = useCallback((selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigateSection = useCallback(
    (href: string) => {
      if (legalPage) {
        setLegalPage(null);
        window.history.pushState(null, '', href);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => scrollToElement(href));
        });
      } else {
        window.history.pushState(null, '', href);
        scrollToElement(href);
      }
    },
    [legalPage, scrollToElement]
  );

  const handleRequestQuote = useCallback(() => {
    handleNavigateSection('#contacto');
  }, [handleNavigateSection]);

  const handleSelectService = useCallback(
    (formOption: string) => {
      setPreselectedService(formOption);
      handleNavigateSection('#contacto');
    },
    [handleNavigateSection]
  );

  const handleInquireSimilar = useCallback(
    (category: PortfolioProject['category']) => {
      const formOption = PORTFOLIO_TO_SERVICE_OPTION[category];
      setPreselectedService(formOption);
      handleNavigateSection('#contacto');
    },
    [handleNavigateSection]
  );

  const handleOpenLegalPage = useCallback((page: LegalPageId) => {
    setLegalPage(page);
    window.history.pushState(null, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackFromLegal = useCallback(() => {
    setLegalPage(null);
    window.history.pushState(null, '', '#inicio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleClearPreselectedService = useCallback(() => {
    setPreselectedService(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F2] text-[#1F1B17]">
      <Header
        onNavigateSection={handleNavigateSection}
        onRequestQuote={handleRequestQuote}
        isOnLegalPage={Boolean(legalPage)}
      />

      {legalPage ? (
        <LegalPage
          pageId={legalPage}
          onBack={handleBackFromLegal}
          onSelectPage={handleOpenLegalPage}
        />
      ) : (
        <main className="flex-1">
          <Hero
            onExploreServices={() => handleNavigateSection('#servicios')}
            onRequestQuote={handleRequestQuote}
          />
          <BrandStory onRequestQuote={handleRequestQuote} />
          <ServicesSection onSelectService={handleSelectService} />
          <AudienceSection onRequestQuote={handleRequestQuote} />
          <WhyChooseSection />
          <PortfolioSection onInquireSimilar={handleInquireSimilar} />
          <ContactSection
            preselectedService={preselectedService}
            onClearPreselectedService={handleClearPreselectedService}
            onOpenLegalPage={handleOpenLegalPage}
          />
        </main>
      )}

      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenLegalPage={handleOpenLegalPage}
      />

      <WhatsAppButton />
    </div>
  );
}
