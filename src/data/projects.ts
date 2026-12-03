import raicesEnTierraAjenaCover from "@/assets/raices-en-tierra-ajena-cover.jpg";
import jibaraEnLaLunaCover from "@/assets/jibara-en-la-luna-cover.jpg";

export type ProjectCategory = "apps" | "news" | "books" | "tarot" | "tools";
export type ProjectStatus = "live" | "in_review" | "coming_soon";
export type ProjectPlatform = "iphone" | "watch" | "web" | "chrome" | "windows" | "kindle";

export interface BilingualText {
  es: string;
  en: string;
}

export interface ProjectLink {
  label: BilingualText;
  url: string;
}

export interface LabProject {
  id: string;
  name: BilingualText;
  tagline: BilingualText;
  category: ProjectCategory;
  status: ProjectStatus;
  statusNote?: BilingualText;
  image?: string;
  platforms: ProjectPlatform[];
  primaryCta: ProjectLink;
  secondaryLinks: ProjectLink[];
  featured: boolean;
  order: number;
  repo?: string;
}

export const labProjects: LabProject[] = [
  {
    id: "irvine-chronicle",
    name: { es: "Irvine Chronicle", en: "Irvine Chronicle" },
    tagline: {
      es: "Diario digital hiperlocal con fuentes oficiales, varios idiomas y publicación automatizada para la comunidad de Irvine.",
      en: "Hyperlocal digital news site with official sources, multiple languages, and automated publishing for the Irvine community.",
    },
    category: "news",
    status: "live",
    platforms: ["web"],
    primaryCta: {
      label: { es: "Visitar", en: "Visit" },
      url: "https://irvinechronicle.com",
    },
    secondaryLinks: [],
    featured: true,
    order: 1,
  },
  {
    id: "jibaro-tic-tac-toe",
    name: { es: "Jibaro Tic Tac Toe", en: "Jibaro Tic Tac Toe" },
    tagline: {
      es: "Juego clásico de Tic-Tac-Toe pensado para tiempo en familia en iPhone, colorido y sin distracciones.",
      en: "Classic Tic-Tac-Toe game designed for family time on iPhone, colorful and free of distractions.",
    },
    category: "apps",
    status: "live",
    statusNote: { es: "Actualización en revisión", en: "Update in review" },
    platforms: ["iphone"],
    primaryCta: {
      label: { es: "Descargar en el App Store", en: "Download on the App Store" },
      url: "https://apps.apple.com/app/id6755368680",
    },
    secondaryLinks: [
      {
        label: { es: "Soporte", en: "Support" },
        url: "/tic-tac-toe-support",
      },
    ],
    featured: true,
    order: 2,
  },
  {
    id: "homelock",
    name: { es: "HomeLock", en: "HomeLock" },
    tagline: {
      es: "Tranquilidad diaria para verificar cerraduras y rutinas del hogar desde tu iPhone antes de salir.",
      en: "Daily peace of mind to check locks and home routines from your iPhone before heading out.",
    },
    category: "apps",
    status: "coming_soon",
    platforms: ["iphone"],
    primaryCta: {
      label: { es: "Avísame", en: "Notify me" },
      url: "#idea",
    },
    secondaryLinks: [],
    featured: true,
    order: 3,
  },
  {
    id: "jibaro-newz",
    name: { es: "Jíbaro Newz", en: "Jíbaro Newz" },
    tagline: {
      es: "Noticias y pulso de Puerto Rico y la diáspora reunidos en un solo espacio digital.",
      en: "News and pulse of Puerto Rico and the diaspora gathered in one digital space.",
    },
    category: "news",
    status: "live",
    platforms: ["web"],
    primaryCta: {
      label: { es: "Visitar", en: "Visit" },
      url: "https://jibaronewz.com",
    },
    secondaryLinks: [],
    featured: false,
    order: 4,
  },
  {
    id: "multiconvert-fx",
    name: { es: "MultiConvert FX", en: "MultiConvert FX" },
    tagline: {
      es: "Conversor rápido de divisas y unidades para viajeros y profesionales en iPhone.",
      en: "Fast currency and unit converter for travelers and professionals on iPhone.",
    },
    category: "apps",
    status: "live",
    statusNote: { es: "Actualización en revisión", en: "Update in review" },
    platforms: ["iphone"],
    primaryCta: {
      label: { es: "App Store", en: "App Store" },
      url: "https://apps.apple.com/app/id6790197640",
    },
    secondaryLinks: [
      {
        label: { es: "Privacidad", en: "Privacy" },
        url: "/multiconvert-privacy-policy",
      },
    ],
    featured: false,
    order: 5,
  },
  {
    id: "raices-en-tierra-ajena",
    name: { es: "Raíces En Tierra Ajena", en: "Raíces En Tierra Ajena" },
    tagline: {
      es: "Una historia poderosa sobre familia, supervivencia y esperanza en la América dividida de hoy.",
      en: "A powerful story about family, survival, and hope in today's divided America.",
    },
    category: "books",
    status: "live",
    image: raicesEnTierraAjenaCover,
    platforms: ["kindle", "web"],
    primaryCta: {
      label: { es: "Leer más", en: "Read more" },
      url: "/libro/raices-en-tierra-ajena",
    },
    secondaryLinks: [],
    featured: false,
    order: 6,
  },
  {
    id: "jibara-en-la-luna-espanol",
    name: {
      es: "Jíbara en la Luna (Español)",
      en: "Jíbara en la Luna (Spanish Edition)",
    },
    tagline: {
      es: "¿Qué pasaría si una jíbara de Puerto Rico pudiera llegar a la luna sin perder su esencia?",
      en: "What would happen if a jíbara from Puerto Rico could reach the moon without losing her essence?",
    },
    category: "books",
    status: "live",
    image: jibaraEnLaLunaCover,
    platforms: ["kindle", "web"],
    primaryCta: {
      label: { es: "Leer más", en: "Read more" },
      url: "/libro/jibara-en-la-luna-espanol",
    },
    secondaryLinks: [],
    featured: false,
    order: 7,
  },
  {
    id: "jibaro-astral-deck",
    name: { es: "Baraja Jíbaro Astral", en: "Jíbaro Astral Deck" },
    tagline: {
      es: "Tarot ilustrado inspirado en la simbología caribeña, la memoria ancestral y las noches bajo la luna.",
      en: "Illustrated tarot deck inspired by Caribbean symbolism, ancestral memory, and moonlit nights.",
    },
    category: "tarot",
    status: "coming_soon",
    platforms: ["web"],
    primaryCta: {
      label: { es: "Únete a la lista", en: "Join the waitlist" },
      url: "#idea",
    },
    secondaryLinks: [],
    featured: false,
    order: 8,
  },
  {
    id: "keep-awake",
    name: { es: "KeepAwake", en: "KeepAwake" },
    tagline: {
      es: "Mantén tu computadora activa evitando que entre en modo de suspensión automáticamente.",
      en: "Keep your computer awake and prevent it from going to sleep automatically.",
    },
    category: "tools",
    status: "live",
    platforms: ["windows"],
    primaryCta: {
      label: { es: "Ver en GitHub", en: "View on GitHub" },
      url: "https://github.com/jribotba7651/KeepAwake",
    },
    secondaryLinks: [
      {
        label: { es: "Descargas", en: "Releases" },
        url: "https://github.com/jribotba7651/KeepAwake/releases",
      },
    ],
    featured: false,
    order: 9,
    repo: "jribotba7651/KeepAwake",
  },
  {
    id: "sql-formatter",
    name: { es: "SQL Formatter", en: "SQL Formatter" },
    tagline: {
      es: "Formateo y embellecimiento de código SQL con resaltado de sintaxis y auto-indentación.",
      en: "SQL code formatting and beautification with syntax highlighting and auto-indentation.",
    },
    category: "tools",
    status: "live",
    platforms: ["chrome"],
    primaryCta: {
      label: { es: "Ver en GitHub", en: "View on GitHub" },
      url: "https://github.com/jribotba7651/sql-formatter-chrome-extension",
    },
    secondaryLinks: [
      {
        label: { es: "Chrome Web Store", en: "Chrome Web Store" },
        url: "https://chromewebstore.google.com/detail/sql-formatter-beautifier/epphaffkhphbolhifmndbpnplkpfadbh",
      },
    ],
    featured: false,
    order: 10,
    repo: "jribotba7651/sql-formatter-chrome-extension",
  },
  {
    id: "excel-span",
    name: { es: "Excel Span Utility", en: "Excel Span Utility" },
    tagline: {
      es: "Gestor de ventanas Excel para múltiples monitores con controles avanzados.",
      en: "Excel window manager for multiple monitors with advanced controls.",
    },
    category: "tools",
    status: "live",
    platforms: ["windows"],
    primaryCta: {
      label: { es: "Ver en GitHub", en: "View on GitHub" },
      url: "https://github.com/jribotba7651/ExcelSpanUtility",
    },
    secondaryLinks: [
      {
        label: { es: "Descargas", en: "Releases" },
        url: "https://github.com/jribotba7651/ExcelSpanUtility/releases",
      },
    ],
    featured: false,
    order: 11,
    repo: "jribotba7651/ExcelSpanUtility",
  },
  {
    id: "markup-tool",
    name: { es: "Jíbaro Markup Tool", en: "Jíbaro Markup Tool" },
    tagline: {
      es: "Anotación y resaltado de texto en el navegador con exportación limpia a HTML.",
      en: "Browser text annotation and highlighting with clean HTML export.",
    },
    category: "tools",
    status: "live",
    platforms: ["chrome"],
    primaryCta: {
      label: { es: "Ver en GitHub", en: "View on GitHub" },
      url: "https://github.com/jribotba7651/jibaro-markup-tool",
    },
    secondaryLinks: [],
    featured: false,
    order: 12,
    repo: "jribotba7651/jibaro-markup-tool",
  },
];