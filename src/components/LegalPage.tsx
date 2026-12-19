import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG, type LegalPageId } from '../data/siteConfig';

interface LegalPageProps {
  pageId: LegalPageId;
  onBack: () => void;
  onSelectPage: (page: LegalPageId) => void;
}

const LEGAL_TABS: { id: LegalPageId; label: string }[] = [
  { id: 'aviso-legal', label: 'Aviso legal' },
  { id: 'privacidad', label: 'Política de privacidad' },
  { id: 'cookies', label: 'Política de cookies' },
];

export function LegalPage({ pageId, onBack, onSelectPage }: LegalPageProps) {
  const { legal, email, brandName } = SITE_CONFIG;

  return (
    <main className="min-h-screen bg-[#F8F6F2] pt-28 pb-24">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#3D2E22] hover:text-[#8C6335] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Volver a la página principal</span>
        </button>

        {/* Legal section switcher */}
        <div className="flex flex-wrap gap-2 pb-6 mb-10 border-b border-[#E5DDD0]">
          {LEGAL_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectPage(tab.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                pageId === tab.id
                  ? 'bg-[#3D2E22] text-[#F8F6F2]'
                  : 'text-[#5E544B] hover:text-[#1F1B17] hover:bg-[#EFEAE0]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {pageId === 'aviso-legal' && (
          <article className="space-y-6 text-[#463E36] text-sm sm:text-[15px] leading-relaxed">
            <header>
              <p className="text-xs font-medium text-[#8C6335] mb-2">
                Última actualización: {legal.lastUpdated}
              </p>
              <h1 className="font-display text-4xl font-semibold text-[#1F1B17]">
                Aviso legal
              </h1>
            </header>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#1F1B17]">
                1. Datos identificativos
              </h2>
              <p>
                En cumplimiento con el deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico (LSSI-CE), se ponen a disposición los siguientes datos:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Denominación comercial: <strong>{brandName}</strong></li>
                <li>NIF / CIF: {legal.nifPlaceholder}</li>
                <li>Domicilio social: {legal.addressPlaceholder}</li>
                <li>Correo electrónico de contacto: <a className="underline text-[#3D2E22]" href={`mailto:${email}`}>{email}</a></li>
                <li>Dominio web: {legal.domainPlaceholder}</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#1F1B17]">
                2. Objeto y ámbito de uso
              </h2>
              <p>
                El presente sitio web tiene por objeto informar sobre los servicios profesionales de organización y secretaría de concursos, gestión integral, comunicación, diseño gráfico y soluciones digitales que {brandName} ofrece al sector ecuestre, así como facilitar la solicitud de información y presupuestos.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#1F1B17]">
                3. Propiedad intelectual e industrial
              </h2>
              <p>
                Todos los contenidos del sitio web (textos, diseños, logotipos, fotografías, estructura y código) pertenecen a {brandName} o cuentan con la autorización correspondiente de sus titulares. Queda prohibida su reproducción, distribución o modificación sin consentimiento previo por escrito.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#1F1B17]">
                4. Responsabilidad y enlaces externos
              </h2>
              <p>
                {brandName} vela por la exactitud y actualización de la información publicada, pero no se responsabiliza del mal uso de los contenidos ni de la disponibilidad o contenido de plataformas de terceros enlazadas (como redes sociales o WhatsApp).
              </p>
            </section>
          </article>
        )}

        {pageId === 'privacidad' && (
          <article className="space-y-6 text-[#463E36] text-sm sm:text-[15px] leading-relaxed">
            <header>
              <p className="text-xs font-medium text-[#8C6335] mb-2">
                Última actualización: {legal.lastUpdated}
              </p>
              <h1 className="font-display text-4xl font-semibold text-[#1F1B17]">
                Política de privacidad
              </h1>
            </header>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#1F1B17]">
                1. Responsable del tratamiento
              </h2>
              <p>
                El responsable del tratamiento de los datos personales recabados a través de este sitio web es <strong>{brandName}</strong> ({legal.nifPlaceholder}), con correo de contacto{' '}
                <a className="underline text-[#3D2E22]" href={`mailto:${email}`}>{email}</a>.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#1F1B17]">
                2. Finalidad y legitimación
              </h2>
              <p>
                Tratamos los datos enviados a través del formulario de contacto y presupuesto (nombre, entidad, correo, teléfono, localidad, servicios de interés y descripción del proyecto) exclusivamente para atender la consulta solicitada y remitir una propuesta comercial o técnica. La base legal es el consentimiento expreso del usuario al enviar el formulario.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#1F1B17]">
                3. Conservación y destinatarios
              </h2>
              <p>
                Los datos se conservarán durante el tiempo estrictamente necesario para gestionar la solicitud y las posibles relaciones contractuales derivadas. Para el envío técnico del formulario se emplea el proveedor de correo EmailJS conforme a sus condiciones de seguridad; no cedemos datos a terceros salvo obligación legal.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#1F1B17]">
                4. Derechos de las personas interesadas
              </h2>
              <p>
                Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a{' '}
                <a className="underline text-[#3D2E22]" href={`mailto:${email}`}>{email}</a>, indicando el derecho que deseas ejercer.
              </p>
            </section>
          </article>
        )}

        {pageId === 'cookies' && (
          <article className="space-y-6 text-[#463E36] text-sm sm:text-[15px] leading-relaxed">
            <header>
              <p className="text-xs font-medium text-[#8C6335] mb-2">
                Última actualización: {legal.lastUpdated}
              </p>
              <h1 className="font-display text-4xl font-semibold text-[#1F1B17]">
                Política de cookies
              </h1>
            </header>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#1F1B17]">
                1. Qué son las cookies
              </h2>
              <p>
                Las cookies son pequeños archivos de texto que un sitio web puede almacenar en tu navegador para garantizar su funcionamiento técnico, recordar preferencias o recopilar información estadística de navegación.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#1F1B17]">
                2. Uso de cookies en este sitio web
              </h2>
              <p>
                Actualmente, la web corporativa de <strong>{brandName}</strong> no utiliza cookies publicitarias ni herramientas de seguimiento comercial de terceros. Únicamente pueden emplearse recursos técnicos estrictamente necesarios para la correcta visualización de la página y el envío seguro de formularios.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[#1F1B17]">
                3. Cómo gestionar o desactivar cookies
              </h2>
              <p>
                Puedes configurar, bloquear o eliminar las cookies instaladas en tu equipo mediante las opciones de configuración de tu navegador (Chrome, Safari, Firefox o Edge). Si en el futuro incorporamos cookies analíticas opcionales, solicitaremos tu consentimiento explícito antes de activarlas.
              </p>
            </section>
          </article>
        )}
      </div>
    </main>
  );
}
