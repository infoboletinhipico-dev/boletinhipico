import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/siteConfig';
import { SafeImage } from './SafeImage';
import { BrandMark } from './BrandMark';

interface PortfolioSectionProps {
  onInquireSimilar: (category: PortfolioProject['category']) => void;
}

/**
 * Composición visual de cartel editorial para proyectos de diseño gráfico.
 */
function EditorialPosterVisual({
  project,
  expanded = false,
}: {
  project: PortfolioProject;
  expanded?: boolean;
}) {
  return (
    <div
      className={`relative w-full ${
        expanded ? 'aspect-[4/3] sm:aspect-[16/10]' : 'aspect-[4/3]'
      } bg-[#E5DDD0] flex items-center justify-center p-5 sm:p-7 overflow-hidden select-none`}
    >
      <div className="w-[68%] max-w-[260px] h-full bg-[#2E231B] text-[#F8F6F2] p-5 sm:p-6 flex flex-col justify-between border border-[#C49B68]/45 shadow-sm">
        <div className="flex items-center justify-between border-b border-[#F8F6F2]/15 pb-3">
          <BrandMark className="w-8 h-8" inverted />
          <span className="text-[10px] tracking-wider text-[#C49B68] font-medium">
            {project.year}
          </span>
        </div>

        <div className="py-3 text-center">
          <p className="text-[10px] tracking-wide text-[#D4C8B6] mb-2">
            {project.posterSubtitle || 'Evento ecuestre'}
          </p>
          <p className="font-display text-2xl sm:text-[26px] font-semibold leading-[1.08] text-[#F8F6F2]">
            {project.posterEventName || project.title}
          </p>
          <div className="w-8 h-[1px] bg-[#C49B68] mx-auto my-3" aria-hidden="true" />
          <p className="text-[10px] text-[#E5DDD0]/90 leading-snug">
            {project.posterMeta || project.clientType}
          </p>
        </div>

        <div className="pt-2 border-t border-[#F8F6F2]/15 text-center">
          <span className="text-[9px] tracking-widest text-[#C49B68]">
            BOLETÍN HÍPICO
          </span>
        </div>
      </div>
    </div>
  );
}

export function PortfolioSection({ onInquireSimilar }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('todos');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const visibleProjects =
    activeCategory === 'todos'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="trabajos"
      className="bg-[#F8F6F2] py-20 sm:py-24 lg:py-32 border-b border-[#E5DDD0]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & interactive category filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E5DDD0]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6335] mb-3">
              Nuestros trabajos
            </p>
            <h2
              className="font-display font-semibold text-[#1F1B17] leading-[1.08] tracking-tight text-balance"
              style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)' }}
            >
              Proyectos y colaboraciones en pista y entorno digital.
            </h2>
          </div>

          {/* Interactive filter controls (functional button tabs) */}
          <div
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
            className="flex flex-wrap items-center gap-1.5"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#3D2E22] text-[#F8F6F2]'
                      : 'text-[#5E544B] hover:text-[#1F1B17] hover:bg-[#EFEAE0]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio grid */}
        {visibleProjects.length === 0 ? (
          <div className="py-16 text-center text-[#5E544B]">
            No hay proyectos registrados todavía en esta categoría.
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-12">
            {visibleProjects.map((project) => (
              <article key={project.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-left flex flex-col h-full cursor-pointer focus-visible:outline-offset-4"
                >
                  <div className="relative w-full overflow-hidden bg-[#E5DDD0]">
                    {project.visualType === 'poster' ? (
                      <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                        <EditorialPosterVisual project={project} />
                      </div>
                    ) : (
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <SafeImage
                          src={project.image || ''}
                          alt={project.imageAlt || project.title}
                          className={`w-full h-full object-cover ${
                            project.imagePosition || 'object-center'
                          } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                          fallbackTitle={project.title}
                        />
                      </div>
                    )}
                  </div>

                  {/* Clean unboxed metadata row */}
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#5E544B]">
                    <span className="font-medium text-[#8C6335]">{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{project.location}</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#1F1B17] leading-snug group-hover:text-[#3D2E22] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#5E544B] leading-relaxed line-clamp-2">
                    {project.summary}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#3D2E22] group-hover:text-[#8C6335] transition-colors">
                    <span>Ver detalles del proyecto</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Project detail lightbox modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1410]/75 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90svh] overflow-y-auto bg-[#F8F6F2] text-[#1F1B17] border border-[#D4C8B6]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Cerrar detalle del proyecto"
              className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-10 h-10 bg-[#F8F6F2]/95 text-[#1F1B17] rounded-sm border border-[#E5DDD0] hover:bg-[#E5DDD0] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.75} />
            </button>

            {selectedProject.visualType === 'poster' ? (
              <EditorialPosterVisual project={selectedProject} expanded />
            ) : (
              <div className="aspect-[16/10] w-full bg-[#E5DDD0] overflow-hidden">
                <SafeImage
                  src={selectedProject.image || ''}
                  alt={selectedProject.imageAlt || selectedProject.title}
                  className={`w-full h-full object-cover ${
                    selectedProject.imagePosition || 'object-center'
                  }`}
                  fallbackTitle={selectedProject.title}
                />
              </div>
            )}

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E544B] mb-2">
                <span className="font-medium text-[#8C6335]">
                  {selectedProject.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedProject.year}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.clientType}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.location}</span>
              </div>

              <h3
                id="portfolio-modal-title"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#1F1B17] leading-tight"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base text-[#463E36] leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="mt-6 pt-6 border-t border-[#E5DDD0]">
                <h4 className="text-xs font-medium tracking-wide text-[#8C6335] mb-3">
                  Alcance del trabajo
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {selectedProject.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#463E36]">
                      <span
                        className="w-1 h-1 rounded-full bg-[#8C6335] mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E5DDD0] flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    const cat = selectedProject.category;
                    setSelectedProject(null);
                    onInquireSimilar(cat);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#3D2E22] text-[#F8F6F2] rounded-sm hover:bg-[#241C16] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Solicitar un proyecto similar</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="text-sm font-medium text-[#5E544B] hover:text-[#1F1B17] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
