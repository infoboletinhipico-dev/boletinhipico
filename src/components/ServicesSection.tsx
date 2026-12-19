import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteConfig';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (formOption: string) => void;
}

/**
 * Pieza visual editorial en SVG para el servicio 06 (Asesoramiento personalizado),
 * evocando un cuadrilongo reglamentario de doma clásica con sus letras de referencia.
 */
function DressageArenaVisual() {
  return (
    <div className="relative w-full aspect-[4/3] bg-[#241C16] flex flex-col items-center justify-center p-6 sm:p-8 overflow-hidden select-none">
      <svg
        viewBox="0 0 360 220"
        className="w-full h-full max-w-[300px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Diagrama geométrico de una pista de doma clásica"
      >
        {/* Outer arena border */}
        <rect x="44" y="34" width="272" height="152" stroke="#C49B68" strokeWidth="1" strokeOpacity="0.65" />
        {/* Inner alignment guide lines */}
        <line x1="180" y1="34" x2="180" y2="186" stroke="#F8F6F2" strokeWidth="0.7" strokeDasharray="3 4" strokeOpacity="0.3" />
        <line x1="44" y1="110" x2="316" y2="110" stroke="#F8F6F2" strokeWidth="0.7" strokeDasharray="3 4" strokeOpacity="0.3" />
        {/* Subtle dressage diagonal */}
        <line x1="44" y1="34" x2="316" y2="186" stroke="#C49B68" strokeWidth="0.7" strokeOpacity="0.35" />
        {/* Center X marker */}
        <circle cx="180" cy="110" r="3" fill="#C49B68" fillOpacity="0.9" />
        <circle cx="180" cy="110" r="14" stroke="#C49B68" strokeWidth="0.75" strokeOpacity="0.45" />

        {/* Arena letters */}
        <g fill="#E5DDD0" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="500" textAnchor="middle">
          <text x="180" y="23">C</text>
          <text x="180" y="205">A</text>
          <text x="30" y="114">E</text>
          <text x="330" y="114">B</text>
          <text x="30" y="54">H</text>
          <text x="330" y="54">M</text>
          <text x="30" y="174">K</text>
          <text x="330" y="174">F</text>
          <text x="180" y="90" fill="#C49B68" fontSize="9.5">X</text>
        </g>
      </svg>
      <p className="mt-2 text-xs text-[#D4C8B6] tracking-wide">
        Diagnóstico y hoja de ruta a medida
      </p>
    </div>
  );
}

function ServiceCard({
  service,
  onSelectService,
}: {
  service: ServiceItem;
  onSelectService: (formOption: string) => void;
}) {
  return (
    <article className="group flex flex-col bg-[#F8F6F2] border border-[#E5DDD0] transition-colors duration-200 hover:border-[#C49B68] overflow-hidden">
      {/* Media header */}
      <div className="relative overflow-hidden bg-[#E5DDD0]">
        {service.image ? (
          <div className="aspect-[4/3] w-full overflow-hidden">
            <SafeImage
              src={service.image}
              alt={service.imageAlt || service.title}
              className={`w-full h-full object-cover ${
                service.imagePosition || 'object-center'
              } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
              fallbackTitle={service.title}
            />
          </div>
        ) : (
          <DressageArenaVisual />
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 sm:p-8">
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <span className="text-xs font-medium text-[#8C6335] tabular-nums">
            {service.index}
          </span>
        </div>

        <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#1F1B17] leading-tight">
          {service.title}
        </h3>

        <p className="mt-3 text-sm sm:text-[15px] text-[#5E544B] leading-relaxed">
          {service.summary}
        </p>

        <ul className="mt-6 pt-5 border-t border-[#E5DDD0] space-y-2.5 flex-1">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm text-[#463E36] leading-snug"
            >
              <span
                className="w-1 h-1 rounded-full bg-[#8C6335] mt-2 shrink-0"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 pt-5 border-t border-[#E5DDD0]">
          <button
            type="button"
            onClick={() => onSelectService(service.formOption)}
            className="w-full inline-flex items-center justify-between gap-3 py-3 px-4 text-sm font-medium bg-[#3D2E22] text-[#F8F6F2] rounded-sm hover:bg-[#241C16] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Solicitar información</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="servicios" className="bg-[#F8F6F2] py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#E5DDD0]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6335] mb-3">
              Nuestros servicios
            </p>
            <h2
              className="font-display font-semibold text-[#1F1B17] leading-[1.08] tracking-tight text-balance"
              style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)' }}
            >
              Seis áreas especializadas para acompañar a tu centro ecuestre.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#5E544B] max-w-md leading-relaxed">
            Desde la secretaría técnica de un concurso hasta la imagen digital completa de tu hípica. Contrata cada servicio de forma independiente o en un proyecto coordinado.
          </p>
        </div>

        {/* Independent cards grid (3x2 desktop, 2x3 tablet, 1x6 mobile) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
