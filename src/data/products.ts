export type ProductCategoryId = "duct-systems" | "air-distribution" | "custom-fabrication";

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategoryId;
  categoryLabel: string;
  image: string;
  shortDescription: string;
  overview: string;
  applications: string[];
}

export const PRODUCT_CATEGORIES: { id: ProductCategoryId; label: string; subtitle: string }[] = [
  {
    id: "duct-systems",
    label: "Duct Systems",
    subtitle: "Precision-engineered rectangular, round, capsule, and specialty metal ducting.",
  },
  {
    id: "air-distribution",
    label: "Air Distribution & Kitchen",
    subtitle: "Dampers, diffusers, louvers, grilles, fire dampers, and commercial kitchen hoods.",
  },
  {
    id: "custom-fabrication",
    label: "Custom Fabrication",
    subtitle: "Bespoke transitions, flanged spools, risers, and project-specific HVAC assemblies.",
  },
];

export const PRODUCTS: ProductItem[] = [
  // Duct Systems (Catalogue Page 2)
  {
    id: "tdc-duct",
    name: "TDC Duct",
    category: "duct-systems",
    categoryLabel: "Duct Systems",
    image: "/images/products/tdc-duct.webp",
    shortDescription:
      "Transverse Duct Connector rectangular ducting engineered for rigid joints and rapid site assembly.",
    overview:
      "Factory-formed rectangular ductwork featuring integrated TDC flange profiles for clean alignment, structural rigidity, and efficient installation across commercial air distribution runs.",
    applications: ["Commercial HVAC mains", "Office towers & retail", "Institutional buildings"],
  },
  {
    id: "round-duct",
    name: "Round Duct",
    category: "duct-systems",
    categoryLabel: "Duct Systems",
    image: "/images/products/round-duct.webp",
    shortDescription:
      "Cylindrical ducting and tee fittings designed for smooth, low-resistance airflow distribution.",
    overview:
      "Precision-rolled round duct sections and branch tees suited for exposed architectural ceilings, high-velocity risers, and streamlined mechanical layouts.",
    applications: ["Exposed ceiling interiors", "High-bay industrial spaces", "Branch take-offs"],
  },
  {
    id: "capsule-duct",
    name: "Capsule Duct",
    category: "duct-systems",
    categoryLabel: "Duct Systems",
    image: "/images/products/capsule-duct.webp",
    shortDescription:
      "Flat-oval profile ducting ideal for tight ceiling voids without sacrificing airflow capacity.",
    overview:
      "Low-profile capsule (flat-oval) ductwork fabricated where vertical clearance is constrained while preserving smooth internal airflow geometry.",
    applications: ["Low-clearance corridors", "Hospitality & hotel floors", "Retrofit ceiling voids"],
  },
  {
    id: "aluminium-duct",
    name: "Aluminium Duct",
    category: "duct-systems",
    categoryLabel: "Duct Systems",
    image: "/images/products/aluminium-duct.webp",
    shortDescription:
      "Lightweight, corrosion-resistant aluminium ducting for clean and moisture-prone environments.",
    overview:
      "Fabricated aluminium rectangular duct sections offering reduced structural dead-load and clean corrosion resistance for specialized HVAC applications.",
    applications: ["Healthcare & clean zones", "Coastal & humid areas", "Lightweight roof runs"],
  },
  {
    id: "ss-duct",
    name: "SS Duct",
    category: "duct-systems",
    categoryLabel: "Duct Systems",
    image: "/images/products/ss-duct.webp",
    shortDescription:
      "Stainless steel ductwork and bends built for demanding hygiene and exhaust environments.",
    overview:
      "Heavy-duty stainless steel duct sections and custom elbows fabricated for commercial kitchens, laboratories, pharmaceutical spaces, and corrosive exhaust lines.",
    applications: ["Commercial kitchen exhaust", "Hospitals & laboratories", "Industrial process exhaust"],
  },
  {
    id: "ms-crca-duct",
    name: "MS / CRCA Duct",
    category: "duct-systems",
    categoryLabel: "Duct Systems",
    image: "/images/products/ms-crca-duct.webp",
    shortDescription:
      "Heavy-gauge Mild Steel and CRCA flanged ducting for industrial, smoke, and exhaust duty.",
    overview:
      "Robust MS and CRCA flanged ductwork and mitered elbows with protective primer finish for heavy-duty ventilation, generator exhaust, and industrial extraction.",
    applications: ["Industrial exhaust systems", "Smoke extraction risers", "Plant & utility rooms"],
  },

  // Air Distribution & Kitchen (Catalogue Page 3)
  {
    id: "damper",
    name: "Damper",
    category: "air-distribution",
    categoryLabel: "Air Distribution & Kitchen",
    image: "/images/products/damper.webp",
    shortDescription:
      "Multi-blade volume control dampers with precision linkage for accurate airflow balancing.",
    overview:
      "Sturdy sheet-metal volume control dampers engineered with external quadrant/linkage mechanisms to regulate and balance branch and main duct airflow.",
    applications: ["Main & branch balancing", "AHU & FCU connections", "Zone airflow control"],
  },
  {
    id: "diffuser",
    name: "Diffuser",
    category: "air-distribution",
    categoryLabel: "Air Distribution & Kitchen",
    image: "/images/products/diffuser.webp",
    shortDescription:
      "Multi-way ceiling air diffusers designed for uniform, draft-free room air distribution.",
    overview:
      "Architectural ceiling diffusers providing balanced multi-directional air throw for offices, hotel lobbies, hospitals, and commercial interiors.",
    applications: ["False ceiling grids", "Commercial offices", "Hospitality & healthcare"],
  },
  {
    id: "louver",
    name: "Louver",
    category: "air-distribution",
    categoryLabel: "Air Distribution & Kitchen",
    image: "/images/products/louver.webp",
    shortDescription:
      "Fresh air intake and exhaust louvers built for facade durability and weather protection.",
    overview:
      "Precision-spaced horizontal blade louvers designed for building envelopes, plant rooms, and mechanical shafts to facilitate intake and exhaust airflow.",
    applications: ["Facade fresh-air intake", "Plant room ventilation", "Exhaust discharge shafts"],
  },
  {
    id: "grilles",
    name: "Grilles",
    category: "air-distribution",
    categoryLabel: "Air Distribution & Kitchen",
    image: "/images/products/grilles.webp",
    shortDescription:
      "Supply and return air grilles with adjustable blades for directional airflow control.",
    overview:
      "Cleanly finished supply and return air grilles suitable for sidewall, bulkhead, and exposed duct mounting across commercial and institutional spaces.",
    applications: ["Sidewall supply & return", "Exposed duct outlets", "Bulkhead installations"],
  },
  {
    id: "fire-damper",
    name: "Fire Damper",
    category: "air-distribution",
    categoryLabel: "Air Distribution & Kitchen",
    image: "/images/products/fire-damper.webp",
    shortDescription:
      "Heavy-duty fire dampers fabricated for compartmentation across fire-rated walls and slabs.",
    overview:
      "Robustly constructed fire damper assemblies designed for integration into HVAC duct penetrations across commercial, hospital, and high-rise infrastructure.",
    applications: ["Fire-rated shaft penetrations", "Hospitals & hotels", "High-rise commercial towers"],
  },
  {
    id: "hood",
    name: "Kitchen Hood",
    category: "air-distribution",
    categoryLabel: "Air Distribution & Kitchen",
    image: "/images/products/hood.webp",
    shortDescription:
      "Stainless steel commercial kitchen exhaust hoods with integrated baffle filter banks.",
    overview:
      "Custom-fabricated stainless steel kitchen exhaust hoods engineered for hotels, restaurants, and institutional catering facilities.",
    applications: ["Hotel & resort kitchens", "Hospitality catering", "Commercial food courts"],
  },

  // Custom Fabrication (Catalogue Page 4)
  {
    id: "custom-transitions",
    name: "Square-to-Round Transitions",
    category: "custom-fabrication",
    categoryLabel: "Custom Fabrication",
    image: "/images/products/custom-transitions.webp",
    shortDescription:
      "Custom sheet-metal transition boots connecting rectangular plenums to round duct runs.",
    overview:
      "Precision-formed square-to-round transition pieces fabricated to project dimensions for smooth airflow conversion between equipment plenums and circular branch lines.",
    applications: ["AHU & VAV connections", "Plenum take-offs", "Site-specific transitions"],
  },
  {
    id: "custom-flanged-spools",
    name: "Heavy-Gauge Flanged Spools",
    category: "custom-fabrication",
    categoryLabel: "Custom Fabrication",
    image: "/images/products/custom-flanged-spools.webp",
    shortDescription:
      "Large-diameter flanged cylindrical duct spools and reducers for heavy industrial ventilation.",
    overview:
      "Rolled and flanged heavy-duty round duct spools engineered for industrial air handling, high-volume exhaust, and structural mechanical connections.",
    applications: ["Industrial ventilation", "Large fan & AHU headers", "Plant utility risers"],
  },
  {
    id: "custom-duct-risers",
    name: "Flanged Rectangular Risers",
    category: "custom-fabrication",
    categoryLabel: "Custom Fabrication",
    image: "/images/products/custom-duct-risers.webp",
    shortDescription:
      "Custom-sized vertical shaft risers and straight flanged sections built to MEP schedules.",
    overview:
      "Staggered and custom-dimensioned rectangular flanged duct sections fabricated for vertical service shafts and high-capacity distribution trunks.",
    applications: ["Vertical MEP shafts", "Multi-storey commercial risers", "Custom trunk headers"],
  },
  {
    id: "custom-spigot-dampers",
    name: "Round Spigot Volume Dampers",
    category: "custom-fabrication",
    categoryLabel: "Custom Fabrication",
    image: "/images/products/custom-spigot-dampers.webp",
    shortDescription:
      "Cylindrical spigot dampers fitted with manual quadrant regulators for round branch balancing.",
    overview:
      "Compact round sleeve dampers equipped with lockable manual quadrant handles for precise airflow throttling in circular branch ducting.",
    applications: ["Round branch balancing", "Diffuser neck control", "Exposed spiral runs"],
  },
  {
    id: "custom-oval-transitions",
    name: "Flat-Oval Manifold Transitions",
    category: "custom-fabrication",
    categoryLabel: "Custom Fabrication",
    image: "/images/products/custom-oval-transitions.webp",
    shortDescription:
      "Bespoke capsule-to-rectangular and round transition fittings for constrained routing.",
    overview:
      "Custom-formed flat-oval and capsule transition manifolds enabling seamless integration between rectangular risers, round collars, and low-profile oval runs.",
    applications: ["Constrained ceiling plenums", "Capsule duct networks", "Multi-profile junctions"],
  },
  {
    id: "custom-ms-elbows",
    name: "MS/CRCA Flanged Elbows & Offsets",
    category: "custom-fabrication",
    categoryLabel: "Custom Fabrication",
    image: "/images/products/custom-ms-elbows.webp",
    shortDescription:
      "Primer-coated MS/CRCA mitered elbows, offsets, and custom boxes for heavy-duty routing.",
    overview:
      "Custom-fabricated mild steel flanged elbows, transitions, and offsets finished with protective primer for rugged industrial and exhaust installations.",
    applications: ["Industrial exhaust routing", "Heavy-duty plant ductwork", "Custom site offsets"],
  },
];
