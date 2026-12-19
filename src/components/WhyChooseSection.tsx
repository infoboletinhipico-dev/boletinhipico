import { VALUE_PILLARS } from '../data/siteConfig';

export function WhyChooseSection() {
  return (
    <section className="bg-[#241C16] text-[#F8F6F2] py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl pb-12 sm:pb-14 border-b border-[#F8F6F2]/15">
          <p className="text-xs font-medium tracking-wide text-[#C49B68] mb-3">
            Por qué elegir Boletín Hípico
          </p>
          <h2
            className="font-display font-semibold text-[#F8F6F2] leading-[1.08] tracking-tight text-balance"
            style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)' }}
          >
            Un único equipo con criterio deportivo, organizativo y visual.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pt-12">
          {VALUE_PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-3">
              <span className="text-xs font-medium text-[#C49B68] tabular-nums">
                {pillar.index}
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#F8F6F2] leading-tight">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#D4C8B6] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
