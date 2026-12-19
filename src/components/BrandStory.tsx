import { ArrowRight } from 'lucide-react';
import { BRAND_STORY } from '../data/siteConfig';

interface BrandStoryProps {
  onRequestQuote: () => void;
}

export function BrandStory({ onRequestQuote }: BrandStoryProps) {
  return (
    <section
      id="nosotros"
      className="bg-[#F8F6F2] py-20 sm:py-24 lg:py-32 border-b border-[#E5DDD0]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left editorial headline column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#8C6335] mb-3">
              {BRAND_STORY.kicker}
            </p>
            <h2
              className="font-display font-semibold text-[#1F1B17] leading-[1.08] tracking-tight text-balance"
              style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)' }}
            >
              {BRAND_STORY.title}
            </h2>
          </div>

          {/* Right prose & commercial message column */}
          <div className="lg:col-span-7 lg:pt-7">
            <p className="text-base sm:text-lg text-[#463E36] leading-relaxed max-w-[65ch]">
              {BRAND_STORY.body}
            </p>

            <p className="mt-7 font-display text-2xl sm:text-[26px] font-medium text-[#3D2E22] leading-snug max-w-2xl">
              {BRAND_STORY.commercialMessage}
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#3D2E22] border-b border-[#8C6335] pb-1 hover:text-[#8C6335] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Hablemos de tu proyecto</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean full-width 4-column typographic strip */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-[#E5DDD0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {BRAND_STORY.pillarsOverview.map((item, idx) => (
            <div key={item.label} className="space-y-1.5">
              <span className="text-xs font-medium text-[#8C6335] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-xl font-semibold text-[#1F1B17]">
                {item.label}
              </h3>
              <p className="text-sm text-[#5E544B] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
