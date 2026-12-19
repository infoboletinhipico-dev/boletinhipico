import { ArrowRight } from 'lucide-react';
import { CLIENT_SEGMENTS } from '../data/siteConfig';

interface AudienceSectionProps {
  onRequestQuote: () => void;
}

export function AudienceSection({ onRequestQuote }: AudienceSectionProps) {
  return (
    <section
      id="clientes"
      className="bg-[#F1ECE4] py-20 sm:py-24 lg:py-32 border-y border-[#E5DDD0]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky editorial intro column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-medium tracking-wide text-[#8C6335] mb-3">
              Para quién trabajamos
            </p>
            <h2
              className="font-display font-semibold text-[#1F1B17] leading-[1.08] tracking-tight text-balance"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)' }}
            >
              Acompañamos a quienes hacen crecer el sector.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#5E544B] leading-relaxed">
              Cada perfil ecuestre tiene prioridades distintas. Adaptamos el alcance de nuestro trabajo a tu operativa real, ya sea un evento puntual o la gestión continua durante toda la temporada.
            </p>

            <button
              type="button"
              onClick={onRequestQuote}
              className="mt-8 inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#3D2E22] text-[#F8F6F2] rounded-sm hover:bg-[#241C16] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Consultar mi caso</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          {/* Hairline-divided rows for each client segment */}
          <div className="lg:col-span-8 divide-y divide-[#D4C8B6] border-y border-[#D4C8B6]">
            {CLIENT_SEGMENTS.map((segment) => (
              <div
                key={segment.index}
                className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-1 text-xs font-medium text-[#8C6335] tabular-nums">
                  {segment.index}
                </span>

                <div className="sm:col-span-5">
                  <h3 className="font-display text-2xl font-semibold text-[#1F1B17] leading-tight">
                    {segment.title}
                  </h3>
                </div>

                <div className="sm:col-span-6 space-y-2.5">
                  <p className="text-sm sm:text-[15px] text-[#463E36] leading-relaxed">
                    {segment.description}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#3D2E22]">
                    Cómo ayudamos: <span className="font-normal text-[#5E544B]">{segment.howWeHelp}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
