import { ArrowDownRight } from 'lucide-react';
import { HERO_CONTENT } from '../data/siteConfig';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onExploreServices: () => void;
  onRequestQuote: () => void;
}

export function Hero({ onExploreServices, onRequestQuote }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative min-h-[88svh] lg:min-h-[92svh] flex items-end bg-[#1A1410] overflow-hidden"
    >
      {/* Background panoramic photograph */}
      <div className="absolute inset-0">
        <SafeImage
          src={HERO_CONTENT.image}
          alt={HERO_CONTENT.imageAlt}
          loading="eager"
          className="w-full h-full object-cover object-[center_35%]"
          fallbackTitle="Concurso de doma clásica"
        />
        {/* Measured contrast scrim for crisp WCAG AA+ readability */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1A1410]/92 via-[#1A1410]/48 to-[#1A1410]/22"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1A1410]/70 via-[#1A1410]/25 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Editorial headline content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-14 sm:pb-20 lg:pb-24">
        <div className="max-w-3xl animate-editorial-in">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E5DDD0] mb-5">
            Servicios profesionales para el sector ecuestre
          </p>

          <h1
            className="font-display text-[#F8F6F2] font-semibold tracking-tight leading-[1.06] text-balance"
            style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.5rem)' }}
          >
            {HERO_CONTENT.title}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#EAE3D8] leading-relaxed max-w-2xl">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#F8F6F2] text-[#1F1B17] rounded-sm hover:bg-[#E5DDD0] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowDownRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#F8F6F2] border border-[#F8F6F2]/55 rounded-sm hover:bg-[#F8F6F2]/12 hover:border-[#F8F6F2] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {HERO_CONTENT.secondaryCta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
