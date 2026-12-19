import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function WhatsAppButton() {
  const href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar con Boletín Hípico por WhatsApp"
      title="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#241C16] text-[#F8F6F2] border border-[#C49B68]/60 shadow-lg hover:bg-[#3D2E22] hover:scale-105 transition-transform duration-150 focus-visible:outline-[#C49B68]"
    >
      <MessageCircle className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
    </a>
  );
}
