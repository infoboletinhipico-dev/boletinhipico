import { Instagram, Mail, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_LINKS, SITE_CONFIG, type LegalPageId } from '../data/siteConfig';

interface FooterProps {
  onNavigateSection: (href: string) => void;
  onOpenLegalPage: (page: LegalPageId) => void;
}

export function Footer({ onNavigateSection, onOpenLegalPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1410] text-[#E5DDD0] border-t border-[#F8F6F2]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#F8F6F2]/12">
          {/* Brand summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('#inicio');
              }}
              className="inline-flex items-center gap-2.5 text-[#F8F6F2]"
            >
              <BrandMark className="w-10 h-10" inverted />
              <span className="font-display text-2xl font-semibold tracking-tight">
                {SITE_CONFIG.brandName}
              </span>
            </a>
            <p className="text-sm text-[#C8BEB0] leading-relaxed max-w-sm">
              Soluciones profesionales de organización, secretaría técnica, gestión, comunicación y desarrollo digital para hípicas, clubes y centros ecuestres.
            </p>
          </div>

          {/* Navigation links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-medium tracking-wide text-[#C49B68]">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(link.href);
                    }}
                    className="text-[#D4C8B6] hover:text-[#F8F6F2] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contacto"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('#contacto');
                  }}
                  className="text-[#D4C8B6] hover:text-[#F8F6F2] transition-colors"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-medium tracking-wide text-[#C49B68]">
              Contacto directo
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 text-[#D4C8B6] hover:text-[#F8F6F2] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#C49B68] shrink-0" strokeWidth={1.75} />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    SITE_CONFIG.whatsappMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#D4C8B6] hover:text-[#F8F6F2] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C49B68] shrink-0" strokeWidth={1.75} />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
            </ul>

            <div className="pt-3 flex items-center gap-4">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Boletín Hípico"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4C8B6] hover:text-[#F8F6F2] transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.75} />
                <span>{SITE_CONFIG.social.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#B5A998]">
          <p className="tabular-nums">
            © {currentYear} {SITE_CONFIG.brandName}. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenLegalPage('aviso-legal')}
              className="hover:text-[#F8F6F2] transition-colors cursor-pointer"
            >
              Aviso legal
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalPage('privacidad')}
              className="hover:text-[#F8F6F2] transition-colors cursor-pointer"
            >
              Política de privacidad
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalPage('cookies')}
              className="hover:text-[#F8F6F2] transition-colors cursor-pointer"
            >
              Política de cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
