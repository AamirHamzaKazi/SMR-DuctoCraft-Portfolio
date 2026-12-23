export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
}

export interface StrengthItem {
  index: string;
  title: string;
  description: string;
}

export interface ClientBrand {
  id: "voltas" | "reliance" | "mitsubishi" | "godrej";
  name: string;
  sector: string;
}

export interface LandmarkProject {
  id: string;
  name: string;
  sector: string;
  location: string;
  image?: string;
}

export const COMPANY = {
  name: "SMR DuctoCraft",
  brandShort: "DuctoCraft",
  tagline: "Trust the Experts.",
  experienceYears: "45+",
  addressLines: [
    "Plot No. 23, Janata Timber Market,",
    "P. L. Lokhande Road, Gautam Nagar,",
    "Govandi, Mumbai - 400043.",
  ],
  addressFull:
    "Plot No. 23, Janata Timber Market, P. L. Lokhande Road, Gautam Nagar, Govandi, Mumbai - 400043",
  mapsEmbedQuery:
    "Plot+No+23,+Janata+Timber+Market,+P+L+Lokhande+Road,+Gautam+Nagar,+Govandi,+Mumbai+400043",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Plot+No+23+Janata+Timber+Market+P+L+Lokhande+Road+Gautam+Nagar+Govandi+Mumbai+400043",
  phones: [
    { display: "+91 98211 32811", raw: "+919821132811" },
    { display: "+91 92247 02404", raw: "+919224702404" },
  ],
  whatsapp: {
    display: "+91 98211 32811",
    number: "919821132811",
  },
  formWhatsapp: {
    display: "+91 96642 67860",
    number: "919664267860",
  },
  email: "ductocraft@gmail.com",
  website: "www.ductocraft.com",
  websiteUrl: "https://www.ductocraft.com",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Clients & Projects", href: "#clients-projects" },
  { label: "Contact", href: "#contact" },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: "01",
    title: "HVAC Duct Manufacturing",
    description:
      "Production of rectangular TDC, round, capsule, aluminium, stainless steel, and MS/CRCA ducting built for commercial and industrial airflow networks.",
  },
  {
    index: "02",
    title: "Sheet Metal Fabrication",
    description:
      "Precision cutting, forming, flanging, and assembly of sheet metal components engineered for dimensional accuracy and clean site fitment.",
  },
  {
    index: "03",
    title: "Custom Ductwork",
    description:
      "Tailored transitions, reducers, offsets, risers, and manifold assemblies fabricated to match complex architectural and MEP layouts.",
  },
  {
    index: "04",
    title: "Ventilation Components",
    description:
      "Complete air distribution and control hardware including dampers, fire dampers, diffusers, louvers, grilles, and commercial kitchen hoods.",
  },
  {
    index: "05",
    title: "Site Work & Installation",
    description:
      "Experienced on-site fabrication and installation teams executing large-scale commercial, hospitality, and industrial HVAC projects.",
  },
  {
    index: "06",
    title: "Custom HVAC Fabrication",
    description:
      "Project-specific fabrication support for contractors, consultants, and infrastructure developers requiring dependable bulk supply and timelines.",
  },
];

export const MAJOR_CLIENTS: ClientBrand[] = [
  { id: "voltas", name: "Voltas", sector: "HVAC & Engineering" },
  { id: "reliance", name: "Reliance", sector: "Industrial & Infrastructure" },
  { id: "mitsubishi", name: "Mitsubishi", sector: "Climate & Building Systems" },
  { id: "godrej", name: "Godrej", sector: "Enterprise & Real Estate" },
];

export const LANDMARK_PROJECTS: LandmarkProject[] = [
  {
    id: "wankhede-stadium",
    name: "Wankhede Stadium",
    sector: "Sports & Public Infrastructure",
    location: "Mumbai",
    image: "/images/projects/wankhede-stadium.webp",
  },
  {
    id: "taj-hotels",
    name: "Taj Hotels",
    sector: "Luxury Hospitality",
    location: "Mumbai",
    image: "/images/projects/taj-hotels.webp",
  },
  {
    id: "trident",
    name: "Trident",
    sector: "Hospitality & Commercial",
    location: "Mumbai",
  },
  {
    id: "sofitel",
    name: "Sofitel",
    sector: "Luxury Hospitality",
    location: "BKC, Mumbai",
    image: "/images/projects/sofitel-bkc.webp",
  },
  {
    id: "saifee-hospital",
    name: "Saifee Hospital",
    sector: "Healthcare",
    location: "Mumbai",
    image: "/images/projects/saifee-hospital.webp",
  },
  {
    id: "hotel-sahara",
    name: "Hotel Sahara",
    sector: "Hospitality",
    location: "Mumbai",
  },
  {
    id: "sun-n-sand",
    name: "Sun-n-Sand Hotel",
    sector: "Hospitality",
    location: "Juhu, Mumbai",
    image: "/images/projects/sun-n-sand.webp",
  },
];

export const WHY_CHOOSE_US: StrengthItem[] = [
  {
    index: "01",
    title: "45+ Years of Experience",
    description:
      "Over four decades of continuous presence in HVAC duct manufacturing, fabrication, and project execution.",
  },
  {
    index: "02",
    title: "Extensive HVAC Industry Knowledge",
    description:
      "Deep practical understanding of MEP drawings, airflow routing, site constraints, and contractor coordination.",
  },
  {
    index: "03",
    title: "Manufacturing & Fabrication Expertise",
    description:
      "Dedicated workshop capability delivering consistent duct systems, dampers, grilles, diffusers, and custom transitions.",
  },
  {
    index: "04",
    title: "Customised Solutions",
    description:
      "Purpose-built ductwork and specialty sheet metal components tailored to project-specific layouts and site requirements.",
  },
  {
    index: "05",
    title: "Commercial & Industrial Experience",
    description:
      "Proven track record supplying and executing HVAC ductwork for hotels, hospitals, stadiums, and large industrial facilities.",
  },
  {
    index: "06",
    title: "Dependable Execution",
    description:
      "Long-standing relationships with leading HVAC organisations built on reliable delivery and consistent workmanship.",
  },
];
