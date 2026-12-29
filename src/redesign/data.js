const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;
const cloud = (path) => `https://res.cloudinary.com/dqdaz8ni5/image/upload/${path}`;

export const contact = {
  phone: "+91-9818906518",
  phoneHref: "tel:+919818906518",
  whatsapp: "https://wa.me/919818906518",
  email: "medhanya.entp@gmail.com",
  website: "https://medhanya.com",
  websiteLabel: "www.medhanya.com",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Ingredients Portfolio", href: "#products" },
  { label: "Why Medhanya", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export const quoteCategories = [
  "Sweeteners & Polyols",
  "Food Additives & Hydrocolloids",
  "Pharmaceutical Excipients",
  "Bulk Drugs / APIs & Chemicals",
];

export const filters = [
  { id: "all", label: "All Categories" },
  { id: "sweeteners", label: "Sweeteners & Polyols" },
  { id: "food", label: "Food Additives" },
  { id: "pharma", label: "Pharma Excipients & APIs" },
];

export const heroImages = [
  { src: photo("photo-1581091226825-a6a2a5aee158"), alt: "Laboratory testing", className: "h-48" },
  { src: cloud("v1719557341/Vitamins_anrh4c.jpg"), alt: "Food ingredients", className: "h-56" },
  { src: photo("photo-1584308666744-24d5c474f2ae"), alt: "Bulk drugs and APIs", className: "h-56" },
  { src: cloud("v1719660691/preservative_vd9wrb.webp"), alt: "Preservatives and food additives", className: "h-48" },
];

export const aboutImage = cloud("v1690802437/Aboutus_l8hwrk.jpg");

export const products = [
  {
    category: "sweeteners",
    quoteCategory: quoteCategories[0],
    badge: "Sweeteners",
    border: "border-amber-500",
    badgeClass: "bg-amber-500",
    button: "text-amber-800 bg-amber-100 hover:bg-amber-200",
    image: cloud("v1719557413/Natural_supplement_dmqnhs.webp"),
    alt: "High-Intensity Sweeteners & Stevia",
    title: "High-Intensity & Natural Sweeteners",
    text: "Zero-calorie and low-glycemic sweetening solutions for beverages, confectionery, dairy, and tabletop brands.",
    points: [
      ["Sucralose", " & ", "Aspartame", " (FCC / USP)"],
      ["Acesulfame-K", " & ", "Sodium Saccharin"],
      ["Stevia Extracts", " (Reb-A 97%, Reb-M) & ", "Monk Fruit"],
    ],
    cta: "Request Sweetener Specs →",
  },
  {
    category: "sweeteners",
    quoteCategory: quoteCategories[0],
    badge: "Polyols & Fibers",
    border: "border-orange-500",
    badgeClass: "bg-orange-500",
    button: "text-orange-800 bg-orange-100 hover:bg-orange-200",
    image: cloud("v1719574989/Thickners_3_jdb5cu.webp"),
    alt: "Crystalline Polyols Erythritol Sorbitol Xylitol",
    title: "Polyols & Sugar Alcohols",
    text: "Crystalline and liquid polyols engineered for sugar-free bakery, chocolates, oral care, and pharma syrups.",
    points: [
      ["Erythritol", " & ", "Xylitol", " (Various Mesh Sizes)"],
      ["Sorbitol", " (70% Solution & Crystalline Powder)"],
      ["Maltitol, Mannitol, Isomalt", " & ", "Inulin"],
    ],
    cta: "Request Polyol Quote →",
  },
  {
    category: "food",
    quoteCategory: quoteCategories[1],
    badge: "Food Additives",
    border: "border-emerald-500",
    badgeClass: "bg-emerald-600",
    button: "text-emerald-800 bg-emerald-100 hover:bg-emerald-200",
    image: cloud("v1719574989/Thickners_3_jdb5cu.webp"),
    alt: "Natural Food Hydrocolloids and Powders",
    title: "Hydrocolloids, Gums & Stabilizers",
    text: "High-viscosity texturizers and gelling agents for dairy, sauces, meat processing, and bakery formulations.",
    points: [
      ["Xanthan Gum", " (80 / 200 Mesh, Food & Oil Grade)"],
      ["Carrageenan", " (Kappa / Iota) & ", "Agar-Agar"],
      ["Pectin, Guar Gum", " & ", "Sodium CMC"],
    ],
    cta: "Request Hydrocolloid Specs →",
  },
  {
    category: "food",
    quoteCategory: quoteCategories[1],
    badge: "Acidulants & Shelf-Life",
    border: "border-teal-500",
    badgeClass: "bg-teal-600",
    button: "text-teal-800 bg-teal-100 hover:bg-teal-200",
    image: cloud("v1690800752/Acidity_Regulators1_dpfjgs.jpg"),
    alt: "Food Acidulants Preservatives and Vitamins",
    title: "Acidulants, Preservatives & Vitamins",
    text: "Essential pH regulators, antioxidants, and shelf-life extenders for beverages, snacks, and processed foods.",
    points: [
      ["Citric Acid", " (Monohydrate & Anhydrous), ", "Malic Acid"],
      ["Potassium Sorbate", " & ", "Sodium Benzoate"],
      ["Ascorbic Acid (Vitamin C)", " & ", "Sodium Erythorbate"],
    ],
    cta: "Request Acidulant Quote →",
  },
  {
    category: "pharma",
    quoteCategory: quoteCategories[2],
    badge: "Pharma Excipients",
    border: "border-sky-500",
    badgeClass: "bg-sky-600",
    button: "text-sky-800 bg-sky-100 hover:bg-sky-200",
    image: cloud("v1719557534/Antioxidants_cxmtmh.webp"),
    alt: "Pharmaceutical Excipients & Tablet Binders",
    title: "Pharmaceutical Excipients (USP/EP/BP)",
    text: "High-consistency binders, fillers, disintegrants, and coatings for solid, liquid, and injectable dosage forms.",
    points: [
      ["Microcrystalline Cellulose (MCC)", " (PH-101 / 102 / 200)"],
      ["Povidone (PVP K30 / K90)", " & ", "Crospovidone"],
      ["HPMC, Lactose Monohydrate", " & ", "Magnesium Stearate"],
    ],
    cta: "Request Excipient DMF/COA →",
  },
  {
    category: "pharma",
    quoteCategory: quoteCategories[3],
    badge: "APIs & Chemicals",
    border: "border-indigo-600",
    badgeClass: "bg-indigo-600",
    button: "text-indigo-800 bg-indigo-100 hover:bg-indigo-200",
    image: cloud("v1690800749/Others1_muhowi.jpg"),
    alt: "Bulk Drugs APIs and Specialty Chemicals",
    title: "Bulk Drugs, APIs & Fine Chemicals",
    text: "Reliable global indenting of Active Pharmaceutical Ingredients, intermediates, and industrial specialty chemicals.",
    points: [
      ["Human & Veterinary APIs", " (GMP Audited)"],
      ["Pharma Intermediates & Solvents"],
      ["USP Glycerin, Propylene Glycol", " & ", "PEG Series"],
    ],
    cta: "Inquire About APIs →",
  },
];

export const reasons = [
  ["Strict Quality & Compliance", "Every batch is backed by COA, MSDS, GMP/ISO certifications, and pre-shipment quality verification.", "from-sky-50 to-blue-50 border-sky-100 text-blue-950"],
  ["Cost-Competitive Sourcing", "Direct manufacturer alliances enable sharp FOB/CIF pricing and rapid sample development.", "from-amber-50 to-orange-50 border-amber-100 text-amber-950"],
  ["Safety, Health & Ethics", "Unwavering commitment to EHS standards and 100% transparent business dealings worldwide.", "from-emerald-50 to-teal-50 border-emerald-100 text-emerald-950"],
  ["Dedicated After-Sales Support", "End-to-end shipment tracking, customs documentation accuracy, and responsive account management.", "from-indigo-50 to-purple-50 border-indigo-100 text-indigo-950"],
];
