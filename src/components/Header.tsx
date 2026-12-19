import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteConfig';

interface HeaderProps {
  onNavigateSection: (href: string) => void;
  onRequestQuote: () => void;
  isOnLegalPage?: boolean;
}

export function Header({
  onNavigateSection,
  onRequestQuote,
  isOnLegalPage = false,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const solidHeader = isScrolled || mobileOpen || isOnLegalPage;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateSection(href);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        solidHeader
          ? 'bg-[#F8F6F2]/95 backdrop-blur-md border-b border-[#E5DDD0] text-[#1F1B17]'
          : 'bg-gradient-to-b from-[#1A1410]/65 to-transparent text-[#F8F6F2]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand lockup (single line, no tagline or badge) */}
        <a
          href="#inicio"
          onClick={(e) => handleLinkClick(e, '#inicio')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-offset-4"
        >
          <BrandMark className="w-9 h-9 md:w-10 md:h-10 shrink-0" inverted={!solidHeader} />
          <span
            className="font-display text-xl md:text-[22px] font-semibold tracking-tight whitespace-nowrap shrink-0"
          >
            {SITE_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-150 ${
                solidHeader
                  ? 'text-[#463E36] hover:text-[#1F1B17] hover:border-[#8C6335]'
                  : 'text-[#F8F6F2]/90 hover:text-white hover:border-[#C49B68]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestQuote();
            }}
            className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
              solidHeader
                ? 'bg-[#3D2E22] text-[#F8F6F2] hover:bg-[#241C16]'
                : 'bg-[#F8F6F2] text-[#1F1B17] hover:bg-[#E5DDD0]'
            }`}
          >
            Solicitar presupuesto
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm transition-colors cursor-pointer ${
              solidHeader
                ? 'text-[#1F1B17] hover:bg-[#E5DDD0]/60'
                : 'text-[#F8F6F2] hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-[#F8F6F2] border-t border-[#E5DDD0] text-[#1F1B17]"
        >
          <nav
            aria-label="Navegación móvil"
            className="max-w-7xl mx-auto px-5 py-5 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="py-3 text-base font-medium text-[#1F1B17] border-b border-[#E5DDD0]/70 hover:text-[#8C6335] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestQuote();
              }}
              className="mt-4 w-full py-3 px-5 text-sm font-medium bg-[#3D2E22] text-[#F8F6F2] rounded-sm hover:bg-[#241C16] transition-colors cursor-pointer"
            >
              Solicitar presupuesto
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
