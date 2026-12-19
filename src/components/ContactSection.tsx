import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  FORM_SERVICE_OPTIONS,
  SITE_CONFIG,
  type LegalPageId,
} from '../data/siteConfig';

interface ContactSectionProps {
  preselectedService: string | null;
  onClearPreselectedService: () => void;
  onOpenLegalPage: (page: LegalPageId) => void;
}

interface FormValues {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  location: string;
  services: string[];
  message: string;
  privacyAccepted: boolean;
  /** Campo trampa invisible frente a bots automatizados */
  website: string;
}

type FormErrors = Partial<Record<keyof FormValues | 'form', string>>;

type SubmitStatus =
  | 'idle'
  | 'submitting'
  | 'success'
  | 'error'
  | 'unconfigured';

const INITIAL_VALUES: FormValues = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  location: '',
  services: [],
  message: '',
  privacyAccepted: false,
  website: '',
};

const SUBMIT_COOLDOWN_MS = 45_000;
const MIN_DWELL_MS = 2_500;

function isEmailJsConfigured(): boolean {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const isValid = (val?: string) =>
    Boolean(val && val.trim() !== '' && !val.startsWith('your_emailjs_'));

  return isValid(serviceId) && isValid(templateId) && isValid(publicKey);
}

export function ContactSection({
  preselectedService,
  onClearPreselectedService,
  onOpenLegalPage,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const mountedAtRef = useRef<number>(Date.now());
  const lastSubmitAtRef = useRef<number>(0);
  const emailConfigured = isEmailJsConfigured();

  useEffect(() => {
    if (!preselectedService) return;
    setValues((prev) => ({
      ...prev,
      services: prev.services.includes(preselectedService)
        ? prev.services
        : [...prev.services, preselectedService],
    }));
    setErrors((prev) => {
      if (!prev.services) return prev;
      const next = { ...prev };
      delete next.services;
      return next;
    });
    if (status === 'success' || status === 'error' || status === 'unconfigured') {
      setStatus('idle');
      setStatusMessage('');
    }
    onClearPreselectedService();
  }, [preselectedService, onClearPreselectedService, status]);

  const handleFieldChange = (
    field: keyof Omit<FormValues, 'services' | 'privacyAccepted'>,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const toggleService = (serviceLabel: string) => {
    setValues((prev) => {
      const exists = prev.services.includes(serviceLabel);
      const nextServices = exists
        ? prev.services.filter((s) => s !== serviceLabel)
        : [...prev.services, serviceLabel];
      return { ...prev, services: nextServices };
    });
    if (errors.services) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.services;
        return next;
      });
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (values.fullName.trim().length < 3) {
      nextErrors.fullName = 'Indica tu nombre y apellidos.';
    }
    if (values.organization.trim().length < 2) {
      nextErrors.organization = 'Indica el nombre de la hípica, club o empresa.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      nextErrors.email = 'Introduce un correo electrónico válido.';
    }
    const cleanDigits = values.phone.replace(/\D/g, '');
    if (cleanDigits.length < 9) {
      nextErrors.phone = 'Introduce un teléfono de contacto válido (mínimo 9 dígitos).';
    }
    if (values.location.trim().length < 2) {
      nextErrors.location = 'Indica la localidad o provincia.';
    }
    if (values.services.length === 0) {
      nextErrors.services = 'Selecciona al menos un servicio de tu interés.';
    }
    if (values.message.trim().length < 15) {
      nextErrors.message =
        'Cuéntanos brevemente tu proyecto o necesidad (mínimo 15 caracteres).';
    }
    if (!values.privacyAccepted) {
      nextErrors.privacyAccepted =
        'Debes aceptar la política de privacidad para enviar la solicitud.';
    }

    return nextErrors;
  };

  const buildMailtoHref = () => {
    const subject = `Solicitud de presupuesto – ${values.organization || 'Boletín Hípico'}`;
    const body = [
      `Nombre y apellidos: ${values.fullName}`,
      `Hípica o empresa: ${values.organization}`,
      `Correo electrónico: ${values.email}`,
      `Teléfono: ${values.phone}`,
      `Localidad: ${values.location}`,
      `Servicios de interés: ${values.services.join(', ')}`,
      '',
      'Descripción del proyecto:',
      values.message,
    ].join('\n');
    return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const buildWhatsAppHref = () => {
    const text = [
      `Hola Boletín Hípico, soy ${values.fullName} (${values.organization}, ${values.location}).`,
      `Me interesan estos servicios: ${values.services.join(', ')}.`,
      `Detalles: ${values.message}`,
      `Contacto: ${values.email} / ${values.phone}`,
    ].join(' ');
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // 1. Protección básica anti-bot (campo honeypot)
    if (values.website.trim() !== '') {
      setStatus('success');
      setStatusMessage('Gracias por tu solicitud. Hemos recibido tu mensaje correctamente.');
      setValues(INITIAL_VALUES);
      return;
    }

    // 2. Comprobación de tiempo mínimo de interacción
    if (Date.now() - mountedAtRef.current < MIN_DWELL_MS) {
      setStatus('error');
      setStatusMessage(
        'Espera un momento antes de enviar el formulario y revisa tus datos.'
      );
      return;
    }

    // 3. Límite de frecuencia entre envíos
    if (
      lastSubmitAtRef.current > 0 &&
      Date.now() - lastSubmitAtRef.current < SUBMIT_COOLDOWN_MS
    ) {
      setStatus('error');
      setStatusMessage(
        'Ya has enviado una solicitud hace unos segundos. Espera un momento antes de enviar otra.'
      );
      return;
    }

    // 4. Validación de campos
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus('idle');
      return;
    }

    setErrors({});

    // 5. Verificar si EmailJS está configurado mediante variables de entorno
    if (!emailConfigured) {
      setStatus('unconfigured');
      setStatusMessage(
        'El envío automático mediante correo está pendiente de configuración de credenciales de EmailJS. Puedes enviarnos esta misma solicitud de inmediato por correo electrónico o WhatsApp.'
      );
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: values.fullName.trim(),
          organization: values.organization.trim(),
          reply_to: values.email.trim(),
          phone: values.phone.trim(),
          location: values.location.trim(),
          services: values.services.join(', '),
          message: values.message.trim(),
          to_email: SITE_CONFIG.email,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      lastSubmitAtRef.current = Date.now();
      setStatus('success');
      setStatusMessage(
        'Solicitud enviada correctamente. Nuestro equipo revisará los detalles de tu centro o evento y se pondrá en contacto contigo lo antes posible.'
      );
      setValues(INITIAL_VALUES);
    } catch {
      setStatus('error');
      setStatusMessage(
        'No se pudo completar el envío automático en este momento. Inténtalo de nuevo o escríbenos directamente a nuestro correo o WhatsApp.'
      );
    }
  };

  return (
    <section id="contacto" className="bg-[#F1ECE4] py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial info column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#8C6335] mb-3">
              Contacto y presupuesto
            </p>
            <h2
              className="font-display font-semibold text-[#1F1B17] leading-[1.08] tracking-tight text-balance"
              style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)' }}
            >
              Cuéntanos qué necesita tu centro ecuestre.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#5E544B] leading-relaxed max-w-md">
              Prepararemos una propuesta clara, ajustada a tu instalación, tu concurso o tu calendario de temporada. Sin compromiso.
            </p>

            {/* Contact details */}
            <div className="mt-10 pt-8 border-t border-[#D4C8B6] space-y-5">
              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#8C6335] mt-1 shrink-0" strokeWidth={1.75} />
                <div>
                  <p className="text-xs text-[#5E544B]">Correo electrónico</p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm sm:text-base font-medium text-[#1F1B17] hover:text-[#8C6335] transition-colors break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#8C6335] mt-1 shrink-0" strokeWidth={1.75} />
                <div>
                  <p className="text-xs text-[#5E544B]">Teléfono y WhatsApp</p>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                      SITE_CONFIG.whatsappMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base font-medium text-[#1F1B17] hover:text-[#8C6335] transition-colors tabular-nums"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#8C6335] mt-1 shrink-0" strokeWidth={1.75} />
                <div>
                  <p className="text-xs text-[#5E544B]">Ámbito de actuación</p>
                  <p className="text-sm sm:text-base font-medium text-[#1F1B17]">
                    {SITE_CONFIG.locationLabel}
                  </p>
                  <p className="text-xs text-[#5E544B] mt-0.5">{SITE_CONFIG.scheduleLabel}</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-8 pt-6 border-t border-[#D4C8B6] flex flex-wrap items-center gap-5">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#3D2E22] hover:text-[#8C6335] transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Instagram ({SITE_CONFIG.social.instagramHandle})</span>
              </a>
            </div>
          </div>

          {/* Right quote request form */}
          <div className="lg:col-span-7 bg-[#F8F6F2] border border-[#E5DDD0] p-6 sm:p-8 lg:p-10">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F1B17] mb-2">
              Solicitud de presupuesto
            </h3>
            <p className="text-sm text-[#5E544B] mb-8">
              Todos los campos marcados con * son necesarios para preparar una respuesta precisa.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Honeypot field hidden from human users */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
              >
                <label htmlFor="company-website">No rellenar este campo</label>
                <input
                  id="company-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => handleFieldChange('website', e.target.value)}
                />
              </div>

              {/* Row 1: Name & Organization */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-medium text-[#3D2E22] mb-1.5"
                  >
                    Nombre y apellidos *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={values.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    placeholder="Ej. Marta González Ruiz"
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#1F1B17] placeholder:text-[#8C8073] transition-colors ${
                      errors.fullName
                        ? 'border-[#A63A2B] focus-visible:outline-[#A63A2B]'
                        : 'border-[#D4C8B6] focus:border-[#3D2E22]'
                    }`}
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="organization"
                    className="block text-xs font-medium text-[#3D2E22] mb-1.5"
                  >
                    Nombre de la hípica o empresa *
                  </label>
                  <input
                    id="organization"
                    name="organization"
                    type="text"
                    required
                    value={values.organization}
                    onChange={(e) => handleFieldChange('organization', e.target.value)}
                    aria-invalid={Boolean(errors.organization)}
                    placeholder="Ej. Club Hípico El Robledal"
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#1F1B17] placeholder:text-[#8C8073] transition-colors ${
                      errors.organization
                        ? 'border-[#A63A2B]'
                        : 'border-[#D4C8B6] focus:border-[#3D2E22]'
                    }`}
                  />
                  {errors.organization && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                      {errors.organization}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2: Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-[#3D2E22] mb-1.5"
                  >
                    Correo electrónico *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="contacto@tuhipica.es"
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#1F1B17] placeholder:text-[#8C8073] transition-colors ${
                      errors.email
                        ? 'border-[#A63A2B]'
                        : 'border-[#D4C8B6] focus:border-[#3D2E22]'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-medium text-[#3D2E22] mb-1.5"
                  >
                    Teléfono *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    placeholder="+34 600 000 000"
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#1F1B17] placeholder:text-[#8C8073] tabular-nums transition-colors ${
                      errors.phone
                        ? 'border-[#A63A2B]'
                        : 'border-[#D4C8B6] focus:border-[#3D2E22]'
                    }`}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 3: Location */}
              <div>
                <label
                  htmlFor="location"
                  className="block text-xs font-medium text-[#3D2E22] mb-1.5"
                >
                  Localidad *
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  required
                  value={values.location}
                  onChange={(e) => handleFieldChange('location', e.target.value)}
                  aria-invalid={Boolean(errors.location)}
                  placeholder="Ej. Valencia / Madrid / Sevilla"
                  className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#1F1B17] placeholder:text-[#8C8073] transition-colors ${
                    errors.location
                      ? 'border-[#A63A2B]'
                      : 'border-[#D4C8B6] focus:border-[#3D2E22]'
                  }`}
                />
                {errors.location && (
                  <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                    {errors.location}
                  </p>
                )}
              </div>

              {/* Multi-select services */}
              <fieldset>
                <legend className="text-xs font-medium text-[#3D2E22] mb-2.5">
                  Servicios en los que está interesado *
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {FORM_SERVICE_OPTIONS.map((option) => {
                    const checked = values.services.includes(option);
                    return (
                      <label
                        key={option}
                        className={`flex items-center gap-3 px-3.5 py-2.5 text-sm border rounded-sm cursor-pointer transition-colors duration-150 ${
                          checked
                            ? 'bg-[#3D2E22] text-[#F8F6F2] border-[#3D2E22]'
                            : 'bg-white text-[#463E36] border-[#D4C8B6] hover:border-[#8C6335]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={checked}
                          onChange={() => toggleService(option)}
                        />
                        <span
                          className={`w-4 h-4 flex items-center justify-center rounded-[2px] border shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#C49B68] border-[#C49B68] text-[#1A1410]'
                              : 'border-[#B9AC98] bg-white'
                          }`}
                          aria-hidden="true"
                        >
                          {checked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                        </span>
                        <span className="leading-snug">{option}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.services && (
                  <p role="alert" className="mt-2 text-xs text-[#9E2A2B]">
                    {errors.services}
                  </p>
                )}
              </fieldset>

              {/* Project description */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-[#3D2E22] mb-1.5"
                >
                  Descripción del proyecto o necesidades *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Fechas aproximadas, tipo de concurso o servicio, objetivos o cualquier detalle relevante..."
                  className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#1F1B17] placeholder:text-[#8C8073] resize-y transition-colors ${
                    errors.message
                      ? 'border-[#A63A2B]'
                      : 'border-[#D4C8B6] focus:border-[#3D2E22]'
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Privacy consent */}
              <div>
                <label className="flex items-start gap-2.5 text-xs text-[#463E36] cursor-pointer leading-relaxed">
                  <input
                    type="checkbox"
                    checked={values.privacyAccepted}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        privacyAccepted: e.target.checked,
                      }));
                      if (errors.privacyAccepted) {
                        setErrors((prev) => {
                          const next = { ...prev };
                          delete next.privacyAccepted;
                          return next;
                        });
                      }
                    }}
                    className="mt-0.5 accent-[#3D2E22] w-4 h-4 shrink-0"
                  />
                  <span>
                    He leído y acepto la{' '}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenLegalPage('privacidad');
                      }}
                      className="underline text-[#3D2E22] hover:text-[#8C6335] font-medium cursor-pointer"
                    >
                      política de privacidad
                    </button>{' '}
                    para la gestión de mi solicitud de información o presupuesto. *
                  </span>
                </label>
                {errors.privacyAccepted && (
                  <p role="alert" className="mt-1.5 text-xs text-[#9E2A2B]">
                    {errors.privacyAccepted}
                  </p>
                )}
              </div>

              {/* Feedback banners */}
              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 p-4 bg-[#EEF3EC] border border-[#9BB095] text-[#22381E] text-sm rounded-sm"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.75} />
                  <p className="leading-relaxed">{statusMessage}</p>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 p-4 bg-[#F9ECEA] border border-[#D39E96] text-[#6E1F14] text-sm rounded-sm"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.75} />
                  <p className="leading-relaxed">{statusMessage}</p>
                </div>
              )}

              {status === 'unconfigured' && (
                <div
                  role="status"
                  className="p-4 bg-[#F4EFE6] border border-[#C49B68] text-[#3D2E22] text-sm rounded-sm space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#8C6335]" strokeWidth={1.75} />
                    <p className="leading-relaxed">{statusMessage}</p>
                  </div>
                  <div className="flex flex-wrap gap-3 pl-7">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#3D2E22] text-[#F8F6F2] rounded-sm hover:bg-[#241C16] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Abrir en correo</span>
                    </a>
                    <a
                      href={buildWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-[#3D2E22] text-[#3D2E22] rounded-sm hover:bg-[#E5DDD0] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Enviar por WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#3D2E22] text-[#F8F6F2] rounded-sm hover:bg-[#241C16] disabled:opacity-65 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Enviando solicitud...</span>
                    </>
                  ) : (
                    <>
                      <span>Enviar solicitud</span>
                      <Send className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
