export interface NavItem {
  label: string;
  href: string;
}

const WHATSAPP_PHONE = "573152011203";

/** Mensaje precargado de WhatsApp en el idioma de la página desde la que se abre. */
export const whatsappMessages = {
  es: "Hola Kyvora, me gustaría conversar sobre un proyecto",
  en: "Hi Kyvora, I'd like to talk about a project",
} as const;

export function whatsappHref(lang: keyof typeof whatsappMessages = "es"): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(whatsappMessages[lang])}`;
}

export const siteConfig = {
  name: "Kyvora",
  legalName: "Kyvora",
  tradeName: "Kyvora Studio & Lab",
  operatorType: "Persona Natural Independiente en Colombia",
  primaryClaim: "Tecnología con intención.",
  secondaryClaim: "Ideas que toman forma.",
  tagline: "Tecnología para ideas que todavía no existen.",
  description:
    "Estudio tecnológico independiente en Colombia. Desarrollamos soluciones web modernas, aplicaciones escalables, sistemas a medida y automatizaciones con IA.",
  url: "https://www.kyvora.net.co",
  country: "Colombia",
  currency: "COP",

  contacts: {
    whatsappNumber: "+57 315 201 1203",
    /** Enlace en español; en componentes con idioma usa `whatsappHref(language)`. */
    whatsappUrl: whatsappHref("es"),
    email: "kyvorasas@gmail.com",
    githubUrl: "https://github.com/Kyvora-org",
    instagramHandle: "@_kyvora_",
    instagramUrl: "https://www.instagram.com/_kyvora_/",
    sicUrl: "https://www.sic.gov.co/",
  },

  navigation: [
    { label: "Servicios", href: "#servicios" },
    { label: "Laboratorio", href: "#laboratorio" },
    { label: "Precios", href: "#precios" },
    { label: "Proceso", href: "#proceso" },
    { label: "Recursos", href: "/recursos" },
    { label: "Donate Us", href: "#donate" },
    { label: "Contacto", href: "#contacto" },
  ] as NavItem[],

  legalNav: [
    { label: "Datos Personales", href: "/legal/datos-personales" },
    { label: "Aviso de Privacidad", href: "/legal/privacidad" },
    { label: "Términos de Uso", href: "/legal/terminos" },
    { label: "Condiciones de Contratación", href: "/legal/contratacion" },
    { label: "Pagos y Reversiones", href: "/legal/pagos-reversiones" },
    { label: "Canal PQRS", href: "/legal/pqrs" },
    { label: "Política de Cookies", href: "/legal/cookies" },
    { label: "Condiciones Donate Us", href: "/legal/donate" },
  ] as NavItem[],
};
