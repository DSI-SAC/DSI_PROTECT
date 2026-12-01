export interface SiteConfig {
  brandName: string;
  domain: string;
  country: string;
  city: string;
  defaultOgImage: string;
  tagline: string;
  slogan: string;
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    keywords: string[];
    serviceArea: string;
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    email: string;
    address: string;
    whatsappNumber: string;
    whatsappUrl: string;
    schedule: string;
  };
  social: {
    linkedin: string;
    instagram: string;
  };
}

const WHATSAPP_NUMBER = "51942635004";
const DEFAULT_WHATSAPP_TEXT = encodeURIComponent(
  "Hola DSI PROTECT, quisiera solicitar una cotización técnica en el Perú."
);

export const siteConfig: SiteConfig = {
  brandName: "DSI PROTECT",
  domain: "https://dsi-protect.com",
  country: "Perú",
  city: "Lima",
  defaultOgImage: "https://dsi-protect.com/favicon.png",
  tagline: "SEGURIDAD INTELIGENTE. ESPACIOS CONECTADOS.",
  slogan: "Tecnología que protege. Soluciones que conectan.",
  seo: {
    defaultTitle:
      "DSI PROTECT | Seguridad Electrónica, Cámaras, Alarmas y Redes en Todo el Perú",
    defaultDescription:
      "Empresa especializada en cámaras de seguridad, videovigilancia IP, alarmas contra incendios, cercos eléctricos, cableado estructurado, pantallas LED e iluminación en todo el Perú.",
    keywords: [
      "seguridad electrónica Perú",
      "cámaras de seguridad en todo el Perú",
      "instalación de cámaras IP Perú",
      "sistema contra incendios Mircom Cofem",
      "cableado estructurado Cat6 fibra óptica Perú",
      "cercos eléctricos Perú",
      "pantallas LED e iluminación comercial Perú"
    ],
    serviceArea: "Todo el Perú (sede operativa en Lima)"
  },
  contact: {
    phone: "+51942635004",
    phoneDisplay: "+51 942 635 004",
    email: "ventas@dsi-protect.com",
    address: "Jr. Manuel Candamo 589, Lince, Lima 15046, Perú",
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_WHATSAPP_TEXT}`,
    schedule: "Lunes a Viernes: 8:30 AM – 6:30 PM | Sábados: 9:00 AM – 1:00 PM"
  },
  social: {
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com"
  }
};