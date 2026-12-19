import { SITE_CONFIG } from '../data/siteConfig';

interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
}

/**
 * Logotipo oficial de Boletín Hípico.
 * Se muestra en formato circular limpio para mantener máxima nitidez
 * tanto sobre fondos claros como sobre cabeceras y pies oscuros.
 */
export function BrandMark({ className = 'w-9 h-9', inverted = false }: BrandMarkProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-white overflow-hidden shrink-0 ${
        inverted
          ? 'ring-1 ring-[#F8F6F2]/40'
          : 'ring-1 ring-[#D4C8B6]'
      } ${className}`}
    >
      <img
        src={SITE_CONFIG.logo}
        alt={`Logotipo de ${SITE_CONFIG.brandName}`}
        className="w-full h-full object-contain scale-[1.03]"
        decoding="async"
      />
    </span>
  );
}
