/**
 * Archivo centralizado de configuración y contenidos de BOLETÍN HÍPICO.
 *
 * Para actualizar textos, servicios, imágenes, proyectos del portfolio,
 * datos de contacto, enlaces a redes sociales o número de WhatsApp,
 * edita únicamente este archivo sin modificar la estructura de la web.
 */

export type ServiceId =
  | 'secretaria'
  | 'gestion'
  | 'marketing'
  | 'diseno'
  | 'digital'
  | 'asesoramiento';

export type PortfolioCategory =
  | 'todos'
  | 'concursos'
  | 'comunicacion'
  | 'diseno'
  | 'digital';

export type LegalPageId = 'aviso-legal' | 'privacidad' | 'cookies';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  summary: string;
  features: string[];
  /** Si se omite image, la tarjeta se presenta como pieza editorial destacada con diagrama geométrico de pista */
  image?: string;
  imageAlt?: string;
  /** Clase opcional de encuadre CSS (p. ej. object-[center_25%]) */
  imagePosition?: string;
  /** Etiqueta exacta que se preselecciona en el formulario de contacto */
  formOption: string;
  featured?: boolean;
}

export interface ClientSegment {
  index: string;
  title: string;
  description: string;
  howWeHelp: string;
}

export interface ValuePillar {
  index: string;
  title: string;
  description: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'todos'>;
  categoryLabel: string;
  year: string;
  clientType: string;
  location: string;
  summary: string;
  deliverables: string[];
  /** Tipo de visualización: fotografía editorial o composición tipográfica de cartel */
  visualType: 'photo' | 'poster';
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  /** Campos opcionales cuando visualType === 'poster' */
  posterSubtitle?: string;
  posterEventName?: string;
  posterMeta?: string;
}

export const SITE_CONFIG = {
  brandName: 'Boletín Hípico',
  logo: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_23.49.39_0f4369ac.jpeg',
  email: 'infoboletinhipico@gmail.com',
  /** Teléfono visible para el usuario */
  phoneDisplay: '655 094 099',
  /** Número de WhatsApp en formato internacional sin "+", espacios ni guiones */
  whatsappNumber: '34655094099',
  whatsappMessage:
    'Hola, me gustaría solicitar información sobre los servicios profesionales de Boletín Hípico.',
  locationLabel: 'Servicio en toda España',
  scheduleLabel: 'Atención a centros y comités organizadores',
  social: {
    instagram: 'https://www.instagram.com/boletin_hipico/',
    instagramHandle: '@boletin_hipico',
  },
  legal: {
    companyName: 'Boletín Hípico',
    nifPlaceholder: '[CIF / NIF de la entidad]',
    addressPlaceholder: '[Dirección fiscal completa]',
    domainPlaceholder: 'www.boletinhipico.com',
    lastUpdated: 'Diciembre de 2026',
  },
} as const;

export const HERO_CONTENT = {
  image: '/src/assets/images/hero_dressage_1797720328128.jpg',
  imageAlt: 'Jinete y caballo realizando un ejercicio de doma clásica en pista de arena al atardecer',
  title: 'Soluciones profesionales para el mundo ecuestre.',
  subtitle:
    'Organización, gestión y comunicación. Ayudamos a hípicas, clubes y centros ecuestres a desarrollar sus proyectos con profesionalidad y eficiencia.',
  primaryCta: 'Descubre nuestros servicios',
  secondaryCta: 'Solicita presupuesto',
} as const;

export const BRAND_STORY = {
  kicker: 'Nuestra evolución',
  title: 'Mucho más que una secretaría ecuestre.',
  body:
    'En Boletín Hípico trabajamos para aportar soluciones reales al sector ecuestre. Colaboramos con hípicas, organizadores y centros ecuestres ofreciendo servicios especializados que facilitan la gestión diaria, mejoran la organización de eventos y potencian su imagen.',
  commercialMessage:
    'Tu centro ecuestre necesita soluciones. Nosotros te ayudamos a encontrarlas.',
  pillarsOverview: [
    { label: 'Secretaría técnica', detail: 'Inscripciones, órdenes de salida y resultados' },
    { label: 'Gestión integral', detail: 'Planificación, boxes y control administrativo' },
    { label: 'Comunicación', detail: 'Redes sociales, cartelería e identidad visual' },
    { label: 'Entorno digital', detail: 'Páginas web y formularios online' },
  ],
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'secretaria',
    index: '01',
    title: 'Organización y secretaría de concursos',
    summary:
      'Riguroso control técnico y administrativo antes, durante y después de cada competición para que el desarrollo en pista fluya sin imprevistos.',
    features: [
      'Gestión de inscripciones.',
      'Secretaría técnica de concursos.',
      'Elaboración y gestión de órdenes de salida.',
      'Gestión de resultados y clasificaciones.',
      'Coordinación administrativa del concurso.',
      'Publicación y difusión de resultados.',
    ],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_23.50.59_21d85382.jpeg',
    imageAlt: 'Jinete y caballo bayo en pista de doma clásica durante un concurso',
    imagePosition: 'object-[center_28%]',
    formOption: 'Secretaría de concursos',
    featured: true,
  },
  {
    id: 'gestion',
    index: '02',
    title: 'Gestión integral de concursos hípicos',
    summary:
      'Acompañamiento completo en la planificación, logística y supervisión económica para comités organizadores, clubes e instalaciones.',
    features: [
      'Asesoramiento en la organización de concursos.',
      'Gestión de inscripciones y participantes.',
      'Gestión de boxes y reservas.',
      'Control administrativo y económico.',
      'Organización de concursos sociales.',
      'Apoyo en la planificación y desarrollo del evento.',
    ],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_23.49.59_b234d2a9.jpeg',
    imageAlt: 'Detalle de caballo tordo trenzado con filete y bocado en concurso de doma clásica',
    imagePosition: 'object-[center_20%]',
    formOption: 'Gestión integral de concursos',
  },
  {
    id: 'marketing',
    index: '03',
    title: 'Comunicación y marketing digital',
    summary:
      'Estrategias editoriales y presencia digital pensadas exclusivamente para conectar con jinetes, propietarios, familias y patrocinadores.',
    features: [
      'Gestión de redes sociales.',
      'Creación de contenido para Instagram.',
      'Diseño de carteles y publicaciones.',
      'Promoción de concursos y eventos.',
      'Creación de identidad visual.',
      'Estrategias para mejorar la visibilidad de hípicas y centros ecuestres.',
    ],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_23.51.29_db2cf1ad.jpeg',
    imageAlt: 'Fotografía editorial en blanco y negro de jinete y caballo tordo accediendo a pista en competición',
    imagePosition: 'object-[center_30%]',
    formOption: 'Marketing y redes sociales',
  },
  {
    id: 'diseno',
    index: '04',
    title: 'Diseño gráfico y publicidad',
    summary:
      'Estética cuidada y coherente en todos los soportes físicos y digitales que representan la imagen de tu evento o instalación.',
    features: [
      'Cartelería de concursos.',
      'Diseños para redes sociales.',
      'Lonas publicitarias.',
      'Banners y material promocional.',
      'Patrocinios y colaboraciones.',
      'Material corporativo personalizado.',
    ],
    image: '/src/assets/images/service_design_1797720329456.jpg',
    imageAlt: 'Papelería editorial ecuestre en tonos arena y marrón tierra sobre piedra travertino',
    formOption: 'Diseño gráfico y publicidad',
  },
  {
    id: 'digital',
    index: '05',
    title: 'Soluciones digitales para hípicas',
    summary:
      'Herramientas web rápidas, fiables y fáciles de mantener que ahorran tiempo al equipo del centro y profesionalizan la atención al cliente.',
    features: [
      'Diseño y desarrollo de páginas web.',
      'Formularios de inscripción online.',
      'Sistemas de contacto y captación de clientes.',
      'Digitalización de procesos administrativos.',
      'Herramientas digitales para mejorar la gestión de centros ecuestres.',
    ],
    image: '/src/assets/images/service_digital_1797720328394.jpg',
    imageAlt: 'Portátil sobre mesa de roble en club hípico con vistas directas a una pista exterior',
    formOption: 'Desarrollo web y soluciones digitales',
  },
  {
    id: 'asesoramiento',
    index: '06',
    title: 'Asesoramiento y servicios personalizados',
    summary:
      'Cada centro ecuestre tiene una realidad distinta. Analizamos tu actividad y diseñamos propuestas a medida con objetivos claros y viables.',
    features: [
      'Análisis de necesidades de cada instalación.',
      'Propuestas de mejora.',
      'Desarrollo de proyectos personalizados.',
      'Soluciones adaptadas al tamaño y actividad de cada centro.',
    ],
    formOption: 'Asesoramiento personalizado',
  },
];

export const CLIENT_SEGMENTS: ClientSegment[] = [
  {
    index: '01',
    title: 'Hípicas y clubes ecuestres',
    description:
      'Instalaciones que buscan profesionalizar su comunicación, modernizar su presencia web y externalizar la parte técnica de sus eventos.',
    howWeHelp: 'Imagen coherente, captación de socios y apoyo continuo en secretaría y gestión.',
  },
  {
    index: '02',
    title: 'Centros de entrenamiento',
    description:
      'Espacios orientados al deporte y la preparación de binomios que necesitan mostrar su nivel técnico con rigor y sobriedad.',
    howWeHelp: 'Identidad de marca, contenido editorial especializado y contacto directo con propietarios.',
  },
  {
    index: '03',
    title: 'Organizadores de concursos',
    description:
      'Comités y promotores que requieren precisión administrativa, control de inscripciones, reservas de boxes y difusión ágil.',
    howWeHelp: 'Secretaría técnica, órdenes de salida, clasificaciones y comunicación integral del evento.',
  },
  {
    index: '04',
    title: 'Escuelas de equitación',
    description:
      'Centros de formación que desean ampliar su visibilidad local, facilitar las inscripciones y comunicar su calendario de actividades.',
    howWeHelp: 'Webs claras, campañas para redes sociales y material promocional adaptado a familias y alumnos.',
  },
  {
    index: '05',
    title: 'Empresas y profesionales del sector',
    description:
      'Marcas, patrocinadores, veterinarios, guarnicionerías y profesionales vinculados al caballo que necesitan destacar en un entorno especializado.',
    howWeHelp: 'Diseño publicitario, soporte en patrocinios de concursos y estrategia de comunicación ecuestre.',
  },
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    index: '01',
    title: 'Especialización ecuestre',
    description:
      'Conocemos los tiempos, el lenguaje y las necesidades reales de una pista, un club y una secretaría de concursos.',
  },
  {
    index: '02',
    title: 'Soluciones integrales',
    description:
      'Centralizamos gestión de eventos, comunicación, diseño gráfico y desarrollo digital en un único equipo coordinador.',
  },
  {
    index: '03',
    title: 'Flexibilidad',
    description:
      'Adaptamos cada propuesta al tamaño, presupuesto y calendario real de cada instalación o concurso.',
  },
  {
    index: '04',
    title: 'Profesionalidad',
    description:
      'Rigor en los plazos, trato cercano y compromiso absoluto con la imagen y el buen desarrollo de cada proyecto.',
  },
];

export const PORTFOLIO_CATEGORIES: { id: PortfolioCategory; label: string }[] = [
  { id: 'todos', label: 'Todos los proyectos' },
  { id: 'concursos', label: 'Concursos' },
  { id: 'comunicacion', label: 'Comunicación' },
  { id: 'diseno', label: 'Diseño gráfico' },
  { id: 'digital', label: 'Digital' },
];

/**
 * Portfolio editable: para añadir un nuevo proyecto, agrega un objeto a este array.
 * Puedes usar visualType: 'photo' con una imagen en /src/assets/images/...
 * o visualType: 'poster' para mostrar una pieza editorial de cartelería.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'secretaria-doma-territorial',
    title: 'Secretaría técnica y órdenes de salida',
    category: 'concursos',
    categoryLabel: 'Concursos',
    year: '2026',
    clientType: 'Comité organizador · Doma clásica',
    location: 'Circuito territorial',
    summary:
      'Coordinación completa de inscripciones, validación de binomios, confección de órdenes de salida y publicación en tiempo real de clasificaciones.',
    deliverables: [
      'Gestión de inscripciones y bajas',
      'Publicación de órdenes de salida',
      'Supervisión de secretaría en pista',
      'Difusión de resultados finales',
    ],
    visualType: 'photo',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_23.50.59_21d85382.jpeg',
    imageAlt: 'Coordinación de secretaría técnica durante concurso de doma clásica en pista',
    imagePosition: 'object-[center_28%]',
  },
  {
    id: 'carteleria-copa-arena',
    title: 'Cartelería y gráfica para concurso social',
    category: 'diseno',
    categoryLabel: 'Diseño gráfico',
    year: '2026',
    clientType: 'Club ecuestre',
    location: 'Identidad de evento',
    summary:
      'Sistema visual completo para concurso social de doma clásica: cartel oficial, piezas para Instagram, lonas de patrocinio y dossier informativo.',
    deliverables: [
      'Cartel oficial en formato impreso y digital',
      'Plantillas para horarios y resultados',
      'Lonas y vallas para patrocinadores',
      'Dossier comercial de colaboración',
    ],
    visualType: 'poster',
    posterSubtitle: 'Doma Clásica · Concurso Social',
    posterEventName: 'Trofeo de Otoño',
    posterMeta: 'Pista Exterior · Categorías Alevín a San Jorge',
  },
  {
    id: 'cobertura-comunicacion-temporada',
    title: 'Comunicación editorial y redes de temporada',
    category: 'comunicacion',
    categoryLabel: 'Comunicación',
    year: '2026',
    clientType: 'Centro ecuestre y deportivo',
    location: 'Instagram',
    summary:
      'Planificación de calendario editorial, piezas gráficas previas al concurso, cobertura visual durante la competición y resumen post-evento para patrocinadores.',
    deliverables: [
      'Estrategia mensual de contenidos',
      'Diseño de piezas y reels informativos',
      'Promoción de apertura de inscripciones',
      'Memoria de visibilidad para marcas',
    ],
    visualType: 'photo',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_23.51.29_db2cf1ad.jpeg',
    imageAlt: 'Cobertura de comunicación y fotografía editorial en blanco y negro durante un concurso',
    imagePosition: 'object-[center_30%]',
  },
  {
    id: 'web-inscripciones-centro',
    title: 'Web corporativa e inscripción online',
    category: 'digital',
    categoryLabel: 'Digital',
    year: '2025',
    clientType: 'Hípica y escuela de equitación',
    location: 'Proyecto web',
    summary:
      'Diseño y desarrollo de web responsive orientada a captación de alumnos, información de servicios del centro y formulario ágil de inscripción a clínicas y sociales.',
    deliverables: [
      'Arquitectura responsive y SEO local',
      'Formularios de contacto e inscripción',
      'Integración directa con WhatsApp',
      'Panel de contenidos fácil de actualizar',
    ],
    visualType: 'photo',
    image: '/src/assets/images/service_digital_1797720328394.jpg',
    imageAlt: 'Presentación de plataforma web corporativa para centro ecuestre en portátil',
  },
  {
    id: 'gestion-integral-instalacion',
    title: 'Logística de boxes y coordinación de evento',
    category: 'concursos',
    categoryLabel: 'Concursos',
    year: '2025',
    clientType: 'Organizador de concurso',
    location: 'Gestión integral',
    summary:
      'Planificación administrativa y económica de un evento de dos jornadas, incluyendo asignación ordenada de boxes, atención al participante y control de cobros.',
    deliverables: [
      'Mapa y reserva de boxes',
      'Atención administrativa a jinetes',
      'Control económico y liquidaciones',
      'Apoyo operativo durante el fin de semana',
    ],
    visualType: 'photo',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_23.49.59_b234d2a9.jpeg',
    imageAlt: 'Caballo tordo en prueba de doma clásica bajo coordinación integral del evento',
    imagePosition: 'object-[center_20%]',
  },
  {
    id: 'identidad-corporativa-estacionaria',
    title: 'Identidad visual y papelería de club',
    category: 'diseno',
    categoryLabel: 'Diseño gráfico',
    year: '2025',
    clientType: 'Centro de entrenamiento',
    location: 'Branding ecuestre',
    summary:
      'Rediseño de imagen corporativa en tonos tierra y arena: documentación para propietarios, carpetas de bienvenida, tarjetas y soportes de presentación.',
    deliverables: [
      'Paleta cromática y tipografía corporativa',
      'Dossier de pupilaje y entrenamiento',
      'Papelería y carpetas de presentación',
      'Guía de estilo para comunicaciones',
    ],
    visualType: 'photo',
    image: '/src/assets/images/service_design_1797720329456.jpg',
    imageAlt: 'Papelería corporativa y diseño de identidad visual ecuestre en tonos arena y tierra',
  },
];

export const FORM_SERVICE_OPTIONS: string[] = [
  'Secretaría de concursos',
  'Gestión integral de concursos',
  'Marketing y redes sociales',
  'Diseño gráfico y publicidad',
  'Desarrollo web y soluciones digitales',
  'Asesoramiento personalizado',
  'Otros servicios',
];

export const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#clientes', label: 'Clientes' },
  { href: '#trabajos', label: 'Trabajos' },
  { href: '#nosotros', label: 'Nosotros' },
] as const;
