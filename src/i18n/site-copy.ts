import type { Language } from "@/i18n/translations";
import type { LEGAL_ROUTE_KEYS, MainRouteKey } from "@/i18n/routes";

type LegalRouteKey = (typeof LEGAL_ROUTE_KEYS)[number];

interface PageCopy {
  /** Etiqueta corta en navegación. */
  label: string;
  /** Título SEO de la página (se completa con la plantilla `%s | KYVORA`). */
  title: string;
  /** Meta descripción (≈150 caracteres). */
  description: string;
  /** Resumen de una línea para el menú móvil y la portada. */
  blurb: string;
}

export interface SiteCopy {
  locale: string;
  ogLocale: string;
  pages: Record<MainRouteKey, PageCopy>;
  legal: Record<LegalRouteKey, { label: string; title: string; description: string }>;
  nav: {
    openMenu: string;
    closeMenu: string;
    menuTitle: string;
    languageLabel: string;
    switchTo: string;
    currentLanguage: string;
    talkOnWhatsApp: string;
    legalShortcut: string;
  };
  home: {
    hubEyebrow: string;
    hubTitle: string;
    hubSubtitle: string;
    ctaTitle: string;
    ctaText: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  pricing: {
    referenceWindow: string;
    includes: string;
    notIncluded: string;
    showMore: string;
    showLess: string;
    choosingTitle: string;
    choosing: Array<{ question: string; answer: string }>;
    unsureTitle: string;
    unsureText: string;
    unsureCta: string;
    noteLabel: string;
  };
  donate: {
    stepDestination: string;
    stepAmount: string;
    stepDonor: string;
    optional: string;
    donorNameLabel: string;
    donorEmailLabel: string;
    summaryTitle: string;
    secureNote: string;
    amountInvalid: string;
    customAmountAria: string;
    legalNoticeLabel: string;
    and: string;
    stickyTotal: string;
    stickyCta: string;
  };
  contact: {
    quickTitle: string;
    whatsappHint: string;
    emailHint: string;
    nextStepsTitle: string;
    nextSteps: Array<{ title: string; text: string }>;
    requiredHint: string;
    charactersLabel: string;
    errorNotConfigured: string;
    errorDelivery: string;
    errorRateLimited: string;
    errorNetwork: string;
    errorValidation: string;
    fallbackPrompt: string;
    honeypotLabel: string;
    sendingLive: string;
  };
  notFound: {
    title: string;
    text: string;
    cta: string;
  };
}

export const siteCopy: Record<Language, SiteCopy> = {
  es: {
    locale: "es-CO",
    ogLocale: "es_CO",
    pages: {
      home: {
        label: "Inicio",
        title: "KYVORA — Tecnología con intención | Estudio Tecnológico y Lab en Colombia",
        description:
          "Estudio tecnológico independiente en Colombia. Desarrollamos soluciones web modernas, aplicaciones escalables, sistemas a medida y automatizaciones con IA.",
        blurb: "Estudio y laboratorio tecnológico en Colombia.",
      },
      services: {
        label: "Servicios",
        title: "Servicios de desarrollo web, apps, sistemas a medida e IA",
        description:
          "Desarrollo web, aplicaciones web y móviles, sistemas de software a medida y automatización con IA, con alcance, entregables y límites explicados con claridad.",
        blurb: "Web, apps, sistemas a medida y automatización con IA.",
      },
      lab: {
        label: "Laboratorio",
        title: "Laboratorio de I+D: proyectos propios y prototipos",
        description:
          "Proyectos experimentales de KYVORA Lab: QuakeNet, Pulso, VoiceTranslate, Kyvora Studio y PulsAI, con su estado real, tecnologías y repositorios.",
        blurb: "Prototipos y productos propios en desarrollo.",
      },
      pricing: {
        label: "Planes y precios",
        title: "Planes y precios en COP",
        description:
          "Precios referenciales en pesos colombianos para landing pages, aplicaciones web y sistemas a medida, con entregables, límites y factores de costo explicados.",
        blurb: "Tarifas de referencia y cómo se cotiza.",
      },
      about: {
        label: "Nosotros",
        title: "Nosotros: enfoque y forma de trabajo",
        description:
          "Quiénes somos y cómo trabajamos en KYVORA: un estudio independiente en Colombia con un proceso de seis fases, entregables verificables y criterio técnico.",
        blurb: "Nuestro enfoque y el proceso de trabajo.",
      },
      resources: {
        label: "Recursos",
        title: "Recursos y guías técnicas",
        description:
          "Guías prácticas de KYVORA sobre desarrollo web en Colombia, costos reales, arquitectura de aplicaciones e integración de IA con criterio.",
        blurb: "Guías honestas antes de cotizar software.",
      },
      support: {
        label: "Aportes",
        title: "Aportes voluntarios al laboratorio",
        description:
          "Apoya los proyectos experimentales de KYVORA Lab con un aporte voluntario en COP procesado de forma segura por Wompi Colombia.",
        blurb: "Apoya los proyectos del laboratorio.",
      },
      contact: {
        label: "Contacto",
        title: "Contacto: cuéntanos tu proyecto",
        description:
          "Escríbenos para cotizar un sitio web, una aplicación, un sistema a medida o una automatización con IA. WhatsApp, correo y formulario directo.",
        blurb: "Cuéntanos qué quieres construir.",
      },
    },
    legal: {
      legalPersonalData: {
        label: "Datos Personales",
        title: "Política de Tratamiento de Datos Personales",
        description:
          "Política integral de tratamiento de datos personales de KYVORA conforme a la Ley 1581 de 2012, Decreto 1377 de 2013 y Decreto 1074 de 2015 en Colombia.",
      },
      legalPrivacy: {
        label: "Aviso de Privacidad",
        title: "Aviso de Privacidad",
        description:
          "Aviso de privacidad comercial e institucional de Kyvora de conformidad con los artículos 14 y 15 del Decreto 1377 de 2013 en Colombia.",
      },
      legalTerms: {
        label: "Términos de Uso",
        title: "Términos y Condiciones de Uso",
        description:
          "Términos y condiciones generales de acceso, navegación y uso del portal oficial de KYVORA de conformidad con la legislación colombiana.",
      },
      legalContracting: {
        label: "Condiciones de Contratación",
        title: "Condiciones Generales de Contratación",
        description:
          "Condiciones generales de contratación y prestación de servicios de software, desarrollo web y sistemas a la medida de KYVORA en Colombia.",
      },
      legalPayments: {
        label: "Pagos y Reversiones",
        title: "Pagos, Retracto y Reversión del Pago",
        description:
          "Información legal sobre medios de pago, confirmación de transacciones, derecho de retracto y procedimiento de reversión del pago en Colombia.",
      },
      legalPqrs: {
        label: "Canal PQRS",
        title: "Canal Oficial de Reclamaciones y PQRS",
        description:
          "Radicación y gestión formal de Peticiones, Quejas, Reclamos (PQRS) y reversión de pago en Colombia conforme a la Ley 1755 de 2015 y la Ley 1480 de 2011.",
      },
      legalCookies: {
        label: "Política de Cookies",
        title: "Política de Cookies y Tecnologías Similares",
        description:
          "Política sobre el uso exclusivo de cookies esenciales, almacenamiento local y ausencia de rastreadores publicitarios en KYVORA.",
      },
      legalDonate: {
        label: "Condiciones de Aportes",
        title: "Condiciones Legales de Aportes Voluntarios",
        description:
          "Términos jurídicos, marco tributario y condiciones de transparencia de los aportes económicos voluntarios al laboratorio tecnológico de KYVORA en Colombia.",
      },
    },
    nav: {
      openMenu: "Abrir menú de navegación",
      closeMenu: "Cerrar menú de navegación",
      menuTitle: "Explora KYVORA",
      languageLabel: "Idioma",
      switchTo: "Read in English",
      currentLanguage: "Español",
      talkOnWhatsApp: "Escríbenos por WhatsApp",
      legalShortcut: "Marco legal",
    },
    home: {
      hubEyebrow: "Mapa del estudio",
      hubTitle: "Todo KYVORA, a un toque.",
      hubSubtitle:
        "Cada área tiene su propia página. Elige por dónde empezar: qué construimos, qué investigamos o cuánto cuesta.",
      ctaTitle: "¿Tienes algo que construir?",
      ctaText:
        "No necesitas tener todo especificado. Cuéntanos la idea y te ayudamos a darle forma, alcance y arquitectura.",
      ctaPrimary: "Iniciar un proyecto",
      ctaSecondary: "Ver planes y precios",
    },
    pricing: {
      referenceWindow: "Ventana estimada",
      includes: "Incluye",
      notIncluded: "No incluye",
      showMore: "Ver alcance completo",
      showLess: "Ver menos",
      choosingTitle: "¿Cuál se ajusta a tu caso?",
      choosing: [
        {
          question: "Necesito presencia profesional y que me contacten",
          answer: "Landing Page: una página rápida, clara y lista para recibir clientes.",
        },
        {
          question: "Quiero validar un producto con usuarios reales",
          answer: "Aplicación Web / MVP: autenticación, datos y la lógica mínima para probar la idea.",
        },
        {
          question: "Tengo procesos que automatizar o un sistema complejo",
          answer: "Sistema a medida: empieza con una sesión de descubrimiento y una propuesta formal.",
        },
      ],
      unsureTitle: "¿No sabes cuál elegir?",
      unsureText: "Cuéntanos tu idea y te recomendamos el alcance adecuado antes de cotizar.",
      unsureCta: "Hablemos de tu proyecto",
      noteLabel: "Nota comercial",
    },
    donate: {
      stepDestination: "Destino",
      stepAmount: "Importe",
      stepDonor: "Tus datos",
      optional: "Opcional",
      donorNameLabel: "Nombre o seudónimo",
      donorEmailLabel: "Correo para el comprobante",
      summaryTitle: "Resumen del aporte",
      secureNote:
        "Serás redirigido al checkout oficial de Wompi. KYVORA no recibe ni almacena datos de tarjetas.",
      amountInvalid: "Ingresa un importe válido.",
      customAmountAria: "Importe personalizado en pesos colombianos",
      legalNoticeLabel: "Aviso legal",
      and: "y",
      stickyTotal: "Total",
      stickyCta: "Continuar",
    },
    contact: {
      quickTitle: "La vía más rápida",
      whatsappHint: "Respuesta directa por chat",
      emailHint: "Para propuestas y documentos",
      nextStepsTitle: "Qué pasa después",
      nextSteps: [
        { title: "Leemos tu mensaje", text: "Revisamos el contexto y lo que necesitas resolver." },
        { title: "Te escribimos", text: "Respondemos al correo que indiques, con preguntas o una primera orientación." },
        { title: "Definimos el alcance", text: "Si encaja, preparamos una propuesta con entregables y costos claros." },
      ],
      requiredHint: "Los campos marcados con * son obligatorios.",
      charactersLabel: "caracteres",
      errorNotConfigured:
        "El envío por formulario no está disponible en este momento y tu mensaje no fue enviado. Escríbenos por WhatsApp o correo y te atendemos directamente.",
      errorDelivery:
        "No pudimos entregar tu mensaje y no fue enviado. Inténtalo de nuevo en unos minutos o escríbenos por WhatsApp o correo.",
      errorRateLimited:
        "Has enviado varios mensajes en poco tiempo. Espera unos minutos o escríbenos por WhatsApp.",
      errorNetwork:
        "No hay conexión con el servidor y tu mensaje no fue enviado. Revisa tu conexión e inténtalo de nuevo.",
      errorValidation: "Revisa los campos obligatorios y el formato del correo.",
      fallbackPrompt: "Canales directos:",
      honeypotLabel: "No llenar este campo si eres humano",
      sendingLive: "Enviando mensaje…",
    },
    notFound: {
      title: "Esta página no existe",
      text: "Puede que el enlace haya cambiado con la nueva estructura del sitio.",
      cta: "Volver al inicio",
    },
  },
  en: {
    locale: "en-US",
    ogLocale: "en_US",
    pages: {
      home: {
        label: "Home",
        title: "KYVORA — Technology with intent | Technology Studio & Lab in Colombia",
        description:
          "Independent technology studio in Colombia. We build modern websites, scalable applications, custom software systems and AI automation.",
        blurb: "Technology studio and lab in Colombia.",
      },
      services: {
        label: "Services",
        title: "Web development, apps, custom systems and AI services",
        description:
          "Web development, web and mobile apps, custom software systems and AI automation, with scope, deliverables and limitations clearly explained.",
        blurb: "Web, apps, custom systems and AI automation.",
      },
      lab: {
        label: "Lab",
        title: "R&D Lab: in-house projects and prototypes",
        description:
          "Experimental KYVORA Lab projects: QuakeNet, Pulso, VoiceTranslate, Kyvora Studio and PulsAI, with their real status, stack and repositories.",
        blurb: "Prototypes and in-house products in progress.",
      },
      pricing: {
        label: "Plans & pricing",
        title: "Plans and pricing in COP",
        description:
          "Reference prices in Colombian pesos for landing pages, web applications and custom systems, with deliverables, limitations and cost factors explained.",
        blurb: "Reference rates and how we quote.",
      },
      about: {
        label: "About",
        title: "About: our approach and way of working",
        description:
          "Who we are and how we work at KYVORA: an independent studio in Colombia with a six-phase process, verifiable deliverables and technical judgment.",
        blurb: "Our approach and delivery process.",
      },
      resources: {
        label: "Resources",
        title: "Resources & technical guides",
        description:
          "Practical KYVORA guides on web development costs in Colombia, application architecture and integrating AI with purpose.",
        blurb: "Honest guides before you quote software.",
      },
      support: {
        label: "Support",
        title: "Voluntary contributions to the lab",
        description:
          "Support KYVORA Lab's experimental projects with a voluntary contribution in COP, securely processed by Wompi Colombia.",
        blurb: "Support the lab's projects.",
      },
      contact: {
        label: "Contact",
        title: "Contact: tell us about your project",
        description:
          "Get in touch to quote a website, an application, a custom system or an AI automation. WhatsApp, email and direct form.",
        blurb: "Tell us what you want to build.",
      },
    },
    legal: {
      legalPersonalData: {
        label: "Personal Data",
        title: "Personal Data Processing Policy",
        description:
          "KYVORA's personal data processing policy under Colombian Law 1581 of 2012, Decree 1377 of 2013 and Decree 1074 of 2015.",
      },
      legalPrivacy: {
        label: "Privacy Notice",
        title: "Privacy Notice",
        description:
          "KYVORA's commercial and institutional privacy notice under articles 14 and 15 of Colombian Decree 1377 of 2013.",
      },
      legalTerms: {
        label: "Terms of Use",
        title: "Terms and Conditions of Use",
        description:
          "General terms and conditions for accessing, browsing and using KYVORA's official website under Colombian law.",
      },
      legalContracting: {
        label: "Contracting Conditions",
        title: "General Contracting Conditions",
        description:
          "General conditions for contracting software, web development and custom systems services from KYVORA in Colombia.",
      },
      legalPayments: {
        label: "Payments & Reversals",
        title: "Payments, Withdrawal and Payment Reversal",
        description:
          "Legal information on payment methods, transaction confirmation, right of withdrawal and payment reversal procedure in Colombia.",
      },
      legalPqrs: {
        label: "PQRS Channel",
        title: "Official Claims and PQRS Channel",
        description:
          "Formal filing and handling of petitions, complaints and claims (PQRS) and payment reversals under Colombian Law 1755 of 2015 and Law 1480 of 2011.",
      },
      legalCookies: {
        label: "Cookie Policy",
        title: "Cookies and Similar Technologies Policy",
        description:
          "Policy on KYVORA's exclusive use of essential cookies and local storage, with no advertising trackers.",
      },
      legalDonate: {
        label: "Contribution Terms",
        title: "Legal Terms for Voluntary Contributions",
        description:
          "Legal terms, tax framework and transparency conditions for voluntary financial contributions to KYVORA's technology lab in Colombia.",
      },
    },
    nav: {
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      menuTitle: "Explore KYVORA",
      languageLabel: "Language",
      switchTo: "Leer en español",
      currentLanguage: "English",
      talkOnWhatsApp: "Message us on WhatsApp",
      legalShortcut: "Legal",
    },
    home: {
      hubEyebrow: "Studio map",
      hubTitle: "All of KYVORA, one tap away.",
      hubSubtitle:
        "Each area has its own page. Choose where to start: what we build, what we research, or what it costs.",
      ctaTitle: "Have something to build?",
      ctaText:
        "You don't need everything specified. Tell us the idea and we'll help you shape its scope and architecture.",
      ctaPrimary: "Start a project",
      ctaSecondary: "See plans & pricing",
    },
    pricing: {
      referenceWindow: "Estimated window",
      includes: "Includes",
      notIncluded: "Not included",
      showMore: "See full scope",
      showLess: "Show less",
      choosingTitle: "Which one fits your case?",
      choosing: [
        {
          question: "I need a professional presence and inbound contacts",
          answer: "Landing Page: a fast, clear page ready to receive clients.",
        },
        {
          question: "I want to validate a product with real users",
          answer: "Web App / MVP: authentication, data and the minimum logic to test the idea.",
        },
        {
          question: "I have processes to automate or a complex system",
          answer: "Custom system: starts with a discovery session and a formal proposal.",
        },
      ],
      unsureTitle: "Not sure which one to pick?",
      unsureText: "Tell us your idea and we'll recommend the right scope before quoting.",
      unsureCta: "Let's talk about your project",
      noteLabel: "Pricing note",
    },
    donate: {
      stepDestination: "Destination",
      stepAmount: "Amount",
      stepDonor: "Your details",
      optional: "Optional",
      donorNameLabel: "Name or alias",
      donorEmailLabel: "Email for the receipt",
      summaryTitle: "Contribution summary",
      secureNote:
        "You will be redirected to Wompi's official checkout. KYVORA never receives or stores card data.",
      amountInvalid: "Enter a valid amount.",
      customAmountAria: "Custom amount in Colombian pesos",
      legalNoticeLabel: "Legal notice",
      and: "&",
      stickyTotal: "Total",
      stickyCta: "Continue",
    },
    contact: {
      quickTitle: "The fastest way",
      whatsappHint: "Direct chat reply",
      emailHint: "For proposals and documents",
      nextStepsTitle: "What happens next",
      nextSteps: [
        { title: "We read your message", text: "We review the context and what you need to solve." },
        { title: "We write back", text: "We reply to the email you provide, with questions or initial guidance." },
        { title: "We define the scope", text: "If it's a fit, we prepare a proposal with clear deliverables and costs." },
      ],
      requiredHint: "Fields marked with * are required.",
      charactersLabel: "characters",
      errorNotConfigured:
        "The contact form is unavailable right now and your message was not sent. Reach us on WhatsApp or by email and we'll help you directly.",
      errorDelivery:
        "We couldn't deliver your message and it was not sent. Try again in a few minutes or reach us on WhatsApp or by email.",
      errorRateLimited:
        "You've sent several messages in a short time. Wait a few minutes or reach us on WhatsApp.",
      errorNetwork:
        "We couldn't reach the server and your message was not sent. Check your connection and try again.",
      errorValidation: "Check the required fields and the email format.",
      fallbackPrompt: "Direct channels:",
      honeypotLabel: "Do not fill if human",
      sendingLive: "Sending message…",
    },
    notFound: {
      title: "This page doesn't exist",
      text: "The link may have changed with the site's new structure.",
      cta: "Back to home",
    },
  },
};
