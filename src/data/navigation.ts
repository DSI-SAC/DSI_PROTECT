export type ServiceIconName =
  | "Camera"
  | "Wrench"
  | "Video"
  | "Cpu"
  | "Radio"
  | "ShieldAlert"
  | "Fence"
  | "Flame"
  | "Network"
  | "Tv"
  | "Zap";

export interface ServiceNavItem {
  title: string;
  slug: string;
  path: string;
  shortDesc: string;
  iconName: ServiceIconName;
}

export interface ServiceCategory {
  name: string;
  badge: string;
  description: string;
  items: ServiceNavItem[];
}

export interface MainNavLink {
  label: string;
  path: string;
  hasMegaMenu?: boolean;
}

export const navigationCategories: ServiceCategory[] = [
  {
    name: "Seguridad Electrónica",
    badge: "Protección Activa",
    description:
      "Sistemas integrados de control perimetral, videovigilancia y alarma contra incendios.",
    items: [
      {
        title: "Cámaras de Seguridad",
        slug: "camaras-de-seguridad",
        path: "/servicios/camaras-de-seguridad",
        shortDesc:
          "Cámaras de seguridad de alta resolución para interiores y exteriores en comercios y empresas.",
        iconName: "Camera",
      },
      {
        title: "Instalación de Cámaras",
        slug: "instalacion-de-camaras",
        path: "/servicios/instalacion-de-camaras",
        shortDesc:
          "Instalación de cámaras con canalización limpia, montaje seguro y cobertura visual calibrada.",
        iconName: "Wrench",
      },
      {
        title: "Sistemas de Videovigilancia",
        slug: "sistemas-de-videovigilancia",
        path: "/servicios/sistemas-de-videovigilancia",
        shortDesc:
          "Sistemas de videovigilancia con grabación NVR/VMS y monitoreo centralizado.",
        iconName: "Video",
      },
      {
        title: "Sistemas Analógicos e IP",
        slug: "sistemas-analogicos-e-ip",
        path: "/servicios/sistemas-analogicos-e-ip",
        shortDesc:
          "Soluciones y migración entre sistemas analógicos y cámaras IP PoE según tu infraestructura.",
        iconName: "Cpu",
      },
      {
        title: "Sensores de Movimiento",
        slug: "sensores-de-movimiento",
        path: "/servicios/sensores-de-movimiento",
        shortDesc:
          "Sensores de movimiento infrarrojos y duales calibrados para reducir falsas alarmas.",
        iconName: "Radio",
      },
      {
        title: "Sistemas de Intrusión",
        slug: "sistemas-de-intrusion",
        path: "/servicios/sistemas-de-intrusion",
        shortDesc:
          "Sistemas de intrusión con paneles zonificados, contactos magnéticos y disuasión sonora.",
        iconName: "ShieldAlert",
      },
      {
        title: "Cercos Perimétricos",
        slug: "cercos-perimetricos",
        path: "/servicios/cercos-perimetricos",
        shortDesc:
          "Cercos eléctricos y perimétricos homologados para protección continua de perímetros.",
        iconName: "Fence",
      },
      {
        title: "Sistemas Contra Incendios",
        slug: "sistemas-contra-incendios",
        path: "/servicios/sistemas-contra-incendios",
        shortDesc:
          "Sistemas contra incendios con detectores de humo, estaciones manuales y paneles de alarma.",
        iconName: "Flame",
      },
    ],
  },
  {
    name: "Redes e Infraestructura",
    badge: "Conectividad",
    description:
      "Cableado estructurado, racks de red y fibra óptica para operaciones exigentes.",
    items: [
      {
        title: "Redes y Cableado Estructurado",
        slug: "redes-y-cableado-estructurado",
        path: "/servicios/redes-y-cableado-estructurado",
        shortDesc:
          "Cableado estructurado Cat6/6A, racks ordenados, patch panels y enlaces de fibra óptica.",
        iconName: "Network",
      },
    ],
  },
  {
    name: "Domótica",
    badge: "Automatización Inteligente",
    description:
      "Automatización y control inteligente de luces, accesos y equipos en un solo sistema.",
    items: [
      {
        title: "Sistemas de Domótica",
        slug: "domotica",
        path: "/domotica",
        shortDesc:
          "Domótica para controlar iluminación, escenas y dispositivos desde una plataforma integrada.",
        iconName: "Cpu",
      },
    ],
  },
  {
    name: "Soluciones Visuales",
    badge: "Gran Formato",
    description:
      "Pantallas LED indoor y outdoor para vitrinas, fachadas y comunicación corporativa.",
    items: [
      {
        title: "Pantallas LED",
        slug: "pantallas-led",
        path: "/servicios/pantallas-led",
        shortDesc:
          "Pantallas LED publicitarias y corporativas de alto brillo y calibración uniforme.",
        iconName: "Tv",
      },
    ],
  },
  {
    name: "Electricidad e Iluminación",
    badge: "Ambientes & Energía",
    description:
      "Instalaciones eléctricas seguras, iluminación LED arquitectónica y control RGB+.",
    items: [
      {
        title: "Electricidad e Iluminación LED/RGB+",
        slug: "electricidad-e-iluminacion",
        path: "/servicios/electricidad-e-iluminacion",
        shortDesc:
          "Tableros eléctricos, circuitos dedicados, iluminación LED de alto CRI y escenas RGB+.",
        iconName: "Zap",
      },
    ],
  },
];

export const mainNavLinks: MainNavLink[] = [
  { label: "Inicio", path: "/" },
  { label: "Servicios", path: "/servicios", hasMegaMenu: true },
  { label: "Proyectos", path: "/proyectos" },
  { label: "Nosotros", path: "/nosotros" },
  { label: "Contacto", path: "/contacto" },
];