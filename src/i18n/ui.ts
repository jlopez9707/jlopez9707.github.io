export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

/** Datos personales y enlaces: compartidos por ambos idiomas. */
export const profile = {
  name: 'Javier López Requejo',
  shortName: 'Javier López',
  email: 'javierlopezrequejo@gmail.com',
  github: 'https://github.com/jlopez9707',
  linkedin: 'https://www.linkedin.com/in/javier-l%C3%B3pez-requejo-57332622b',
  location: 'La Habana, Cuba',
};

/** Tecnologías que se muestran en "Sobre mí". */
export const stack = [
  'TypeScript', 'React', 'Next.js', 'Vue', 'Node.js', 'NestJS',
  'Laravel', 'PHP', '.NET', 'C#', 'Python', 'FastAPI',
  'Flutter', 'React Native', 'Unity', 'Godot', 'PostgreSQL', 'MySQL', 'MongoDB',
  'Tailwind CSS', 'Docker', 'Git', 'Azure',
];

const es = {
  meta: {
    title: 'Javier López · Desarrollador Fullstack | Software a la medida',
    description:
      'Desarrollo software a la medida para negocios: aplicaciones web, móviles y de escritorio, APIs, integraciones, automatización con IA y videojuegos. Desarrollador Fullstack freelance.',
  },
  nav: {
    services: 'Servicios',
    process: 'Cómo trabajo',
    projects: 'Proyectos',
    about: 'Sobre mí',
    contact: 'Contacto',
    cta: 'Hablemos',
    theme: 'Cambiar tema',
    language: 'Idioma',
  },
  hero: {
    badge: 'Disponible para nuevos proyectos',
    role: 'Desarrollador Fullstack',
    title: 'Software a la medida que hace crecer tu negocio',
    subtitle:
      'Diseño y desarrollo aplicaciones web, móviles y de escritorio, integraciones y videojuegos hechos para tu forma de trabajar, no al revés. De la idea a producción, con comunicación clara en cada paso.',
    primary: 'Cuéntame tu proyecto',
    secondary: 'Ver servicios',
  },
  services: {
    eyebrow: 'Servicios',
    title: 'Desarrollo de software a la medida',
    subtitle: 'Soluciones pensadas para tu caso concreto, con tecnología moderna y código mantenible.',
    items: [
      {
        icon: 'web',
        title: 'Aplicaciones web',
        text: 'Sistemas de gestión, paneles, portales de clientes, tiendas online y SaaS. Rápidos, seguros y fáciles de usar.',
      },
      {
        icon: 'mobile',
        title: 'Apps móviles',
        text: 'Aplicaciones Android e iOS con Flutter o React Native, con funcionamiento offline cuando lo necesitas.',
      },
      {
        icon: 'desktop',
        title: 'Aplicaciones de escritorio',
        text: 'Programas para Windows, macOS y Linux: herramientas internas, puntos de venta y software que trabaja con hardware o sin conexión.',
      },
      {
        icon: 'api',
        title: 'APIs e integraciones',
        text: 'Conecto tus sistemas: pasarelas de pago, TPV/POS, CRMs, ERPs y servicios de terceros para que los datos fluyan solos.',
      },
      {
        icon: 'ai',
        title: 'Automatización e IA',
        text: 'Asistentes y chatbots (WhatsApp, web) y automatizaciones que eliminan trabajo repetitivo y atienden a tus clientes 24/7.',
      },
      {
        icon: 'game',
        title: 'Videojuegos y experiencias interactivas',
        text: 'Juegos con Unity y Godot: educativos, promocionales, gamificación para tu marca o prototipos para validar una idea.',
      },
    ],
  },
  process: {
    eyebrow: 'Cómo trabajo',
    title: 'Un proceso claro, sin sorpresas',
    steps: [
      { title: 'Conversación inicial', text: 'Entendemos tu negocio, el problema y los objetivos. Sin compromiso.' },
      { title: 'Propuesta', text: 'Alcance, plazos y presupuesto cerrados por escrito antes de empezar.' },
      { title: 'Desarrollo iterativo', text: 'Entregas frecuentes para que veas avances reales y puedas opinar.' },
      { title: 'Entrega y soporte', text: 'Despliegue en producción, documentación y acompañamiento posterior.' },
    ],
  },
  projects: {
    eyebrow: 'Proyectos',
    title: 'Trabajo reciente',
    viewCase: 'Ver caso',
    demo: 'Demo',
    repo: 'Código',
    back: 'Volver a proyectos',
  },
  about: {
    eyebrow: 'Sobre mí',
    title: 'Hola, soy Javier',
    paragraphs: [
      'Soy Ingeniero en Ciencias Informáticas y desarrollador Fullstack con más de 4 años creando software para empresas y clientes de distintos países.',
      'Me involucro en el problema de negocio, no solo en el código: propongo la solución más simple que funcione, la construyo con buenas prácticas y la dejo lista para crecer.',
    ],
    experienceTitle: 'Experiencia',
    experience: [
      {
        period: 'Jul 2024 – Actualidad',
        role: 'Desarrollador Full Stack',
        company: 'Ingenius Software',
        text: 'Desarrollo de software a la medida para clientes de diferentes países.',
      },
      {
        period: 'Feb 2024 – Jul 2024',
        role: 'Desarrollador Web',
        company: 'ETI Biocubafarma',
        text: 'Plataforma para la gestión de mediciones de equipos de laboratorio con .NET, React y Refine.',
      },
      {
        period: 'Ene 2022 – Ene 2024',
        role: 'Desarrollador de Software',
        company: 'Empresa Duna SA',
        text: 'Desarrollo y mantenimiento de aplicaciones empresariales.',
      },
    ],
    educationTitle: 'Formación',
    education: 'Ingeniería en Ciencias Informáticas · Universidad de las Ciencias Informáticas (2016 – 2021)',
    stackTitle: 'Tecnologías',
  },
  contact: {
    eyebrow: 'Contacto',
    title: '¿Tienes un proyecto en mente?',
    subtitle: 'Cuéntame qué necesitas y te respondo en menos de 24 horas con los siguientes pasos.',
    name: 'Nombre',
    emailField: 'Email',
    message: 'Cuéntame sobre tu proyecto',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    success: '¡Gracias! Te responderé muy pronto.',
    error: 'No se pudo enviar. Escríbeme directamente por email.',
    or: 'O escríbeme directamente',
  },
  footer: {
    rights: 'Todos los derechos reservados.',
  },
};

export type UI = typeof es;

const en: UI = {
  meta: {
    title: 'Javier López · Fullstack Developer | Custom Software',
    description:
      'I build custom software for businesses: web, mobile and desktop applications, APIs, integrations, AI automation and video games. Freelance Fullstack Developer.',
  },
  nav: {
    services: 'Services',
    process: 'Process',
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
    cta: "Let's talk",
    theme: 'Toggle theme',
    language: 'Language',
  },
  hero: {
    badge: 'Available for new projects',
    role: 'Fullstack Developer',
    title: 'Custom software that helps your business grow',
    subtitle:
      'I design and build web, mobile and desktop applications, integrations and games tailored to the way you work, not the other way around. From idea to production, with clear communication at every step.',
    primary: 'Tell me about your project',
    secondary: 'See services',
  },
  services: {
    eyebrow: 'Services',
    title: 'Custom software development',
    subtitle: 'Solutions built for your specific needs, with modern technology and maintainable code.',
    items: [
      {
        icon: 'web',
        title: 'Web applications',
        text: 'Management systems, dashboards, customer portals, online stores and SaaS. Fast, secure and easy to use.',
      },
      {
        icon: 'mobile',
        title: 'Mobile apps',
        text: 'Android and iOS apps with Flutter or React Native, working offline when you need it.',
      },
      {
        icon: 'desktop',
        title: 'Desktop applications',
        text: 'Software for Windows, macOS and Linux: internal tools, point-of-sale systems and apps that work with hardware or offline.',
      },
      {
        icon: 'api',
        title: 'APIs & integrations',
        text: 'I connect your systems: payment gateways, POS, CRMs, ERPs and third-party services so data flows automatically.',
      },
      {
        icon: 'ai',
        title: 'Automation & AI',
        text: 'Assistants and chatbots (WhatsApp, web) and automations that remove repetitive work and serve your customers 24/7.',
      },
      {
        icon: 'game',
        title: 'Games & interactive experiences',
        text: 'Games built with Unity and Godot: educational, promotional, brand gamification or prototypes to validate an idea.',
      },
    ],
  },
  process: {
    eyebrow: 'Process',
    title: 'A clear process, no surprises',
    steps: [
      { title: 'Discovery call', text: 'We discuss your business, the problem and your goals. No commitment.' },
      { title: 'Proposal', text: 'Scope, timeline and budget agreed in writing before we start.' },
      { title: 'Iterative development', text: 'Frequent deliveries so you see real progress and can give feedback.' },
      { title: 'Launch & support', text: 'Production deployment, documentation and ongoing support.' },
    ],
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Recent work',
    viewCase: 'View case',
    demo: 'Demo',
    repo: 'Code',
    back: 'Back to projects',
  },
  about: {
    eyebrow: 'About',
    title: "Hi, I'm Javier",
    paragraphs: [
      "I'm a Computer Science Engineer and Fullstack developer with 4+ years building software for companies and clients in several countries.",
      'I care about the business problem, not just the code: I propose the simplest solution that works, build it with solid practices and leave it ready to grow.',
    ],
    experienceTitle: 'Experience',
    experience: [
      {
        period: 'Jul 2024 – Present',
        role: 'Full Stack Developer',
        company: 'Ingenius Software',
        text: 'Custom software development for clients in different countries.',
      },
      {
        period: 'Feb 2024 – Jul 2024',
        role: 'Web Developer',
        company: 'ETI Biocubafarma',
        text: 'Platform for managing laboratory equipment measurements with .NET, React and Refine.',
      },
      {
        period: 'Jan 2022 – Jan 2024',
        role: 'Software Developer',
        company: 'Empresa Duna SA',
        text: 'Development and maintenance of business applications.',
      },
    ],
    educationTitle: 'Education',
    education: 'Computer Science Engineering · University of Informatics Sciences (2016 – 2021)',
    stackTitle: 'Technologies',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Have a project in mind?',
    subtitle: "Tell me what you need and I'll get back to you within 24 hours with next steps.",
    name: 'Name',
    emailField: 'Email',
    message: 'Tell me about your project',
    send: 'Send message',
    sending: 'Sending…',
    success: "Thanks! I'll get back to you soon.",
    error: "Couldn't send. Please email me directly.",
    or: 'Or email me directly',
  },
  footer: {
    rights: 'All rights reserved.',
  },
};

export const ui: Record<Lang, UI> = { es, en };

export function useTranslations(lang: Lang): UI {
  return ui[lang];
}

/** Rutas equivalentes en cada idioma. */
export const routes = {
  home: { es: '/', en: '/en/' },
  projects: { es: '/proyectos/', en: '/en/projects/' },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first === 'en' ? 'en' : 'es';
}
