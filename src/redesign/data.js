export const contact = {
  phone: "+91-9818906518",
  phoneHref: "tel:+919818906518",
  officePhone: "+91-7982349877",
  officePhoneHref: "tel:+917982349877",
  whatsapp: "https://wa.me/919818906518",
  email: "medhanya.entp@gmail.com",
  officeEmail: "info@medhanya.com",
  website: "https://medhanya.com",
  websiteLabel: "www.medhanya.com",
  address: "526, First Floor, Parmanand Colony (West), Delhi 110009",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Product Verticals", href: "#verticals" },
  { label: "Master Product List", href: "#catalog" },
  { label: "About Us", href: "#about" },
];

export const quoteCategories = [
  "Sweeteners & Polyols",
  "Vitamins & Nutritional Supplements",
  "Acidulants, Preservatives & Parabens",
  "Thickeners, Hydrocolloids & Excipients",
  "Active Pharmaceutical Ingredients (APIs)",
];

export const verticalFilters = [
  { id: "all", label: "All Verticals" },
  { id: "sweeteners", label: "Sweeteners & Polyols" },
  { id: "vitamins", label: "Vitamins & Supplements" },
  { id: "additives", label: "Acidulants & Preservatives" },
  { id: "pharma", label: "Excipients & APIs" },
];

export const heroImages = [
  { src: "/images/v2/hero-sweeteners.jpg", alt: "Sweeteners and Polyols" },
  { src: "/images/v2/hero-vitamins.jpg", alt: "Vitamins and Nutraceuticals" },
  { src: "/images/v2/hero-excipients.jpg", alt: "Pharma Excipients and APIs" },
  { src: "/images/v2/hero-additives.jpg", alt: "Food Additives and Hydrocolloids" },
];

export const verticals = [
  {
    id: "sweeteners",
    image: "/images/v2/cat-sweeteners.jpg",
    alt: "Sweeteners and Polyols",
    title: "01. Sweeteners & Polyols",
    text: "Sucralose, Aspartame, Acesulfame K, Sodium Saccharin, Sodium Cyclamate, Stevia, D-Allulose, Erythritol, Xylitol, Sorbitol, Mannitol, Maltitol Crystal, Isomalt, Polydextrose, Dextrose, Maltodextrin & Liquid Glucose.",
    grades: "Grades: IP / BP / USP / EP / FCC",
  },
  {
    id: "vitamins",
    image: "/images/v2/cat-vitamins.jpg",
    alt: "Vitamins and Nutritional Supplements",
    title: "02. Vitamins & Nutritional Supplements",
    text: "Vitamin A, β-Carotene, Vitamin B1, B2, B3, B5, B6, B12, Vitamin C Series, D2/D3, Vitamin E, K2/K3, Folic Acid, Inositol, D-Biotin, L-Carnitine Series, D-Glucosamine HCl, Chondroitin Sulfate, Collagen & β-NMN.",
    grades: "Grades: IP / BP / USP / EP / Food & Feed",
  },
  {
    id: "additives",
    image: "/images/v2/cat-acidulants.jpg",
    alt: "Acidulants, Preservatives and Parabens",
    title: "03. Acidulants, Preservatives & Parabens",
    text: "Citric Acid (Anhydrous/Monohydrate), Sodium/Calcium/Tripotassium/Magnesium Citrates, DL/L-Malic, Fumaric, Lactic & Tartaric Acids, Lactates, Sorbates, Benzoates, Propionates, Acetates, Nisin & Parabens.",
    grades: "Grades: IP / BP / USP / EP / FCC",
  },
  {
    id: "pharma",
    image: "/images/v2/cat-excipients.jpg",
    alt: "Thickeners, Hydrocolloids and Excipients",
    title: "04. Thickeners, Hydrocolloids & Excipients",
    text: "HPMC, HPC, Microcrystalline Cellulose (MCC), PVP K30, Cross Povidone, CMC-Na, Sodium & Calcium Alginate, Xanthan Gum, Agar, Gelatin, Lactose, Croscarmellose Sodium & Magnesium Stearate.",
    grades: "Grades: IP / BP / USP / EP / FCC",
  },
  {
    id: "pharma",
    image: "/images/v2/cat-apis.jpg",
    alt: "Active Pharmaceutical Ingredients",
    title: "05. Active Pharmaceutical Ingredients (APIs)",
    text: "Azithromycin, Azithromycin Amine, Erythromycin, Roxithromycin, Clarithromycin, Betamethasone, Dexamethasone, Prednisolone, Paracetamol, Metronidazole, Pregabalin, Clavulanate Potassium, Miglitol, ALA, Gluconates & DCDA.",
    grades: "Grades: IP / BP / USP / EP / GMP Audited",
  },
];

const catalogGroups = [
  ["Sweeteners & Polyols", "IP / BP / USP / EP / FCC", ["Sucralose", "Aspartame", "Acesulfame K", "Sodium Saccharin", "Sodium Cyclamate"]],
  ["Sweeteners & Polyols", "FCC / Food Grade", ["Stevia", "D-Allulose", "Dextrose", "Liquid Glucose", "Maltodextrin"]],
  ["Sweeteners & Polyols", "IP / BP / USP / EP / FCC", ["Erythritol", "Xylitol", "Sorbitol", "Mannitol", "Maltitol Crystal", "Isomalt", "Polydextrose"]],
  ["Vitamins", "IP / BP / USP / EP / Feed", ["Vitamin A", "β-Carotene", "Vitamin B1", "Vitamin B2", "Vitamin B3", "Vitamin B5", "Vitamin B6", "Vitamin B12"]],
  ["Vitamins", "IP / BP / USP / EP / Feed", ["Vitamin C Series", "Vitamin D2/D3", "Vitamin E (Powder/Oil)", "Vitamin K2/K3"]],
  ["Vitamins", "IP / BP / USP / Feed", ["Folic Acid (Food/Feed)", "Nicotinic Acid", "Inositol", "D-Biotin (Vitamin H)"]],
  ["Nutritional Supplements", "USP / EP / Food Grade", ["L-Carnitine", "Acetyl L-Carnitine HCl", "L-Carnitine L-Tartrate", "L-Carnitine Fumarate"]],
  ["Nutritional Supplements", "IP / USP / Food Grade", ["D-Glucosamine Hydrochloride", "Chondroitin Sulfate", "Collagen", "β-NMN"]],
  ["Acidulants & Citrates", "IP / BP / USP / EP / FCC", ["Citric Acid (Anhydrous/Monohydrate)", "Sodium Citrate", "Calcium Citrate", "Tripotassium Citrate", "Magnesium Citrate"]],
  ["Acidulants & Lactates", "IP / BP / USP / EP / FCC", ["DL-Malic Acid", "L-Malic Acid", "Fumaric Acid", "Lactic Acid", "L-Lactic Acid", "L(+)-Tartaric Acid"]],
  ["Acidulants & Lactates", "IP / BP / USP / FCC", ["Sodium Lactate", "Calcium Lactate", "Ferrous Lactate"]],
  ["Preservatives", "IP / BP / USP / EP / FCC", ["Sorbic Acid", "Potassium Sorbate", "Benzoic Acid", "Sodium Benzoate", "Potassium Benzoate"]],
  ["Preservatives", "IP / BP / USP / FCC", ["Sodium Propionate", "Calcium Propionate", "Sodium Acetate", "Calcium Acetate", "Potassium Acetate", "Sodium Diacetate", "Nisin"]],
  ["Antioxidants & Parabens", "IP / BP / USP / EP / FCC", ["Erythorbic Acid", "Sodium Erythorbate", "Silicon Dioxide", "Ferrous Gluconate"]],
  ["Antioxidants & Parabens", "IP / BP / USP / EP", ["Methyl Paraben", "Ethyl Paraben", "Propyl Paraben", "Butyl Paraben", "Sodium Methyl Paraben", "Sodium Ethyl Paraben", "Sodium Propyl Paraben", "Sodium Butyl Paraben"]],
  ["Thickeners & Excipients", "IP / BP / USP / EP", ["HPMC", "Hydroxypropyl Cellulose (HPC)", "Microcrystalline Cellulose (MCC)", "Lactose"]],
  ["Thickeners & Excipients", "IP / BP / USP / EP", ["PVP K30", "Cross Povidone", "Croscarmellose Sodium", "Magnesium Stearate", "Gelatin"]],
  ["Hydrocolloids", "IP / BP / USP / FCC", ["Xanthan Gum", "CMC-Na", "Sodium Alginate", "Calcium Alginate", "Agar-Agar", "Carrageenan", "Pectin"]],
  ["Active Pharma Ingredients", "IP / BP / USP / EP / GMP", ["Azithromycin", "Azithromycin Amine", "Erythromycin", "Roxithromycin", "Clarithromycin"]],
  ["Active Pharma Ingredients", "IP / BP / USP / EP / GMP", ["Betamethasone", "Dexamethasone", "Prednisolone", "Paracetamol", "Metronidazole", "Pregabalin", "Clavulanate Potassium"]],
  ["APIs & Specialty Chemicals", "IP / BP / USP / Tech", ["Miglitol", "Alpha Lipoic Acid (ALA)", "Sodium Ascorbate", "Calcium Gluconate", "Sodium Gluconate", "Dicyandiamide (DCDA)"]],
];

export const catalog = catalogGroups.flatMap(([category, grades, products]) =>
  products.map((product) => ({ category, product, grades }))
);

export const pillars = [
  {
    title: "Audited Quality & Docs",
    text: "COA, MSDS, GMP, ISO, Halal, Kosher & DMF documentation support.",
    color: "border-sky-600",
  },
  {
    title: "Competitive Pricing",
    text: "Direct manufacturer sourcing for sharp FOB/CIF rates & rapid samples.",
    color: "border-amber-500",
  },
  {
    title: "Ethical & EHS Compliant",
    text: "Strict commitment to safety, health, environment & transparent trade.",
    color: "border-emerald-600",
  },
];
