export type ProductCategory =
  | "All"
  | "Serums"
  | "Creams"
  | "Elixirs"
  | "Essences"
  | "Ritual Sets";

export interface ProductSizeOption {
  label: string;
  volume: string;
  price: number;
  sku: string;
}

export interface ProductIngredientNote {
  name: string;
  origin: string;
  role: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, "All">;
  concern: string;
  price: number;
  defaultVolume: string;
  sizes: ProductSizeOption[];
  badge?: string;
  shortDescription: string;
  editorialStory: string;
  textureNote: string;
  scentProfile: string;
  skinBenefits: string[];
  usageRitual: string[];
  keyIngredients: ProductIngredientNote[];
  fullIngredientsList: string;
  images: {
    primary: string;
    secondary: string;
    alt: string;
  };
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "All",
  "Serums",
  "Creams",
  "Elixirs",
  "Essences",
  "Ritual Sets",
];

export const PRODUCTS: Product[] = [
  {
    id: "gal-01",
    slug: "serum-eclat-cellulaire",
    name: "Sérum Éclat Cellulaire",
    subtitle: "Bio-Fermented Radiance Concentrate",
    category: "Serums",
    concern: "Dullness & Uneven Tone",
    price: 245,
    defaultVolume: "30 ml",
    sizes: [
      { label: "Atelier Flacon", volume: "30 ml", price: 245, sku: "GAL-SER-30" },
      { label: "Grand Format", volume: "50 ml", price: 360, sku: "GAL-SER-50" },
    ],
    badge: "Maison Signature",
    shortDescription:
      "A weightless water-silk serum that quiets visible redness and restores a lit-from-within morning clarity.",
    editorialStory:
      "Created for skin fatigued by city air and restless schedules, Sérum Éclat Cellulaire pairs cold-pressed Damask rose hydrosol with slow-fermented niacinamide and alpine edelweiss peptides. Rather than forcing brightness with harsh acids, it coaxes the skin's own clarity back to the surface—leaving cheeks calm, supple, and noticeably even.",
    textureNote:
      "Cool, water-silk emulsion that vanishes into damp skin within seconds, leaving zero tackiness.",
    scentProfile: "Faint crushed rose petal and warm mineral rain — naturally derived, no synthetic parfum.",
    skinBenefits: [
      "Softens post-blemish marks and uneven tone over 28 days of daily use",
      "Calms reactive redness while reinforcing the moisture barrier",
      "Layers effortlessly beneath sunscreen, moisturizer, or bare skin",
    ],
    usageRitual: [
      "Warm two drops between clean fingertips immediately after cleansing or misting.",
      "Press gently across the cheeks, forehead, and neck using upward palms—never rub.",
      "Follow morning and evening with Crème Velours Barrière to seal in hydration.",
    ],
    keyIngredients: [
      {
        name: "12% Bio-Fermented Niacinamide",
        origin: "Parisian Bio-Lab",
        role: "Refines pore texture and brightens uneven tone without stinging.",
      },
      {
        name: "Alpine Edelweiss Stem Peptides",
        origin: "Valais, Switzerland",
        role: "Supports natural collagen elasticity and shields against oxidative stress.",
      },
      {
        name: "Damask Rose Hydrosol",
        origin: "Grasse, France",
        role: "Soothes surface heat and delivers immediate, weightless comfort.",
      },
    ],
    fullIngredientsList:
      "Rosa Damascena Flower Water, Glycerin, Niacinamide, Propanediol, Leontopodium Alpinum Callus Culture Extract, Sodium Hyaluronate, Panthenol, Centella Asiatica Extract, Allantoin, Tocopherol, Caprylyl Glycol, Citric Acid.",
    images: {
      primary: "/images/product-serum-eclat.jpg",
      secondary: "/images/ritual-texture.jpg",
      alt: "Galderi Sérum Éclat Cellulaire frosted glass dropper bottle on warm alabaster stone",
    },
  },
  {
    id: "gal-02",
    slug: "creme-velours-barriere",
    name: "Crème Velours Barrière",
    subtitle: "Biomimetic Cashmere Moisture Cream",
    category: "Creams",
    concern: "Barrier Repair & Deep Hydration",
    price: 280,
    defaultVolume: "50 ml",
    sizes: [
      { label: "Porcelain Jar", volume: "50 ml", price: 280, sku: "GAL-CRM-50" },
      { label: "Atelier Refill Duo", volume: "75 ml", price: 410, sku: "GAL-CRM-75" },
    ],
    badge: "Bestseller",
    shortDescription:
      "Whipped cashmere-like moisture with five skin-identical ceramides that leaves a quiet, breathable satin veil.",
    editorialStory:
      "Most rich creams sit heavy on the skin; Crème Velours Barrière was whipped through a slow-cooling Parisian emulsion process so it melts the instant it meets body heat. Formulated with wild camellia seed butter and five biomimetic ceramides, it wraps compromised, wind-chapped, or over-exfoliated skin in a soft, velvet hush.",
    textureNote:
      "Dense, whipped porcelain cream that transforms into a breathable cashmere veil on contact.",
    scentProfile: "Subtle warm almond, white tea leaf, and clean botanical wax.",
    skinBenefits: [
      "Replenishes depleted intercellular lipids within the first application",
      "Prevents transepidermal water loss through dry cabin air and winter wind",
      "Leaves a soft-focus satin finish that wears beautifully under makeup",
    ],
    usageRitual: [
      "Lift a pearl-sized amount using the brushed bronze spatula.",
      "Emulsify briefly between the pads of your fingers until translucent.",
      "Smooth outward from the center of the face down to the collarbone.",
    ],
    keyIngredients: [
      {
        name: "5-Ceramide Biomimetic Matrix",
        origin: "Dermocosmetic Atelier",
        role: "Mirrors natural skin lipids to mend micro-fissures in the barrier.",
      },
      {
        name: "Wild Camellia Seed Butter",
        origin: "Jeju & Brittany",
        role: "Rich in oleic acid for supple, non-comedogenic nourishment.",
      },
      {
        name: "Ectoin 2%",
        origin: "Halophilic Bio-Ferment",
        role: "Binds hydration shells around stressed cells for 48-hour resilience.",
      },
    ],
    fullIngredientsList:
      "Aqua, Camellia Japonica Seed Oil, Squalane, Butyrospermum Parkii Butter, Glycerin, Ectoin, Ceramide NP, Ceramide AP, Ceramide EOP, Phytosphingosine, Cholesterol, Centella Asiatica Leaf Extract, Tocopherol.",
    images: {
      primary: "/images/ritual-texture.jpg",
      secondary: "/images/hero-atelier.jpg",
      alt: "Galderi Crème Velours Barrière whipped porcelain cream texture on travertine stone",
    },
  },
  {
    id: "gal-03",
    slug: "elixir-santal-nuit",
    name: "Élixir Santal de Nuit",
    subtitle: "Restorative Botanical Night Oil",
    category: "Elixirs",
    concern: "Overnight Renewal & Firmness",
    price: 220,
    defaultVolume: "30 ml",
    sizes: [
      { label: "Apothecary Flacon", volume: "30 ml", price: 220, sku: "GAL-ELX-30" },
    ],
    shortDescription:
      "A dry-touch amber oil infused with sandalwood heartwood and 1.5% bakuchiol for rested, sculpted mornings.",
    editorialStory:
      "Designed as the final unhurried gesture before sleep, Élixir Santal de Nuit pairs cold-pressed prickly pear seed oil with clinical-grade bakuchiol—a gentle botanical alternative to retinol that never peels or sensitizes. Its dry-touch finish cushions the skin through the night so you wake to rested contours and quiet luminosity.",
    textureNote:
      "Silky, dry-touch amber oil that absorbs cleanly without staining linen pillowcases.",
    scentProfile: "Warm Mysore sandalwood, toasted sesame, and dry cedarwood.",
    skinBenefits: [
      "Visibly refines fine lines and rough texture without retinoid irritation",
      "Locks in underlying serums and creams for deeper overnight recovery",
      "Rich in vitamin E and omega-6 fatty acids for supple morning elasticity",
    ],
    usageRitual: [
      "Dispense three to four drops into the palm of your hand at night.",
      "Cup hands briefly over the nose and inhale the grounding sandalwood aroma.",
      "Press gently over your evening cream or directly onto slightly damp skin.",
    ],
    keyIngredients: [
      {
        name: "1.5% Pure Bakuchiol",
        origin: "Cold-Extracted Babchi Seed",
        role: "Encourages cellular turnover and firmness with zero sun sensitivity.",
      },
      {
        name: "Organic Prickly Pear Seed Oil",
        origin: "Atlas Mountains",
        role: "Ultra-lightweight antioxidant oil rich in natural tocopherols.",
      },
      {
        name: "Mysore Sandalwood Heartwood",
        origin: "Sustainably Harvested",
        role: "Calms evening inflammation and grounds the bedtime ritual.",
      },
    ],
    fullIngredientsList:
      "Opuntia Ficus-Indica Seed Oil, Squalane, Simmondsia Chinensis Seed Oil, Bakuchiol, Hippophae Rhamnoides Fruit Oil, Santalum Album Oil, Bisabolol, Rosmarinus Officinalis Leaf Extract.",
    images: {
      primary: "/images/product-elixir-santal.jpg",
      secondary: "/images/hero-atelier.jpg",
      alt: "Galderi Élixir Santal de Nuit amber glass bottle on warm alabaster stone",
    },
  },
  {
    id: "gal-04",
    slug: "essence-botanique-matin",
    name: "Essence Botanique du Matin",
    subtitle: "Micro-Dew Hydrating Treatment Lotion",
    category: "Essences",
    concern: "Dehydration & Prep",
    price: 165,
    defaultVolume: "120 ml",
    sizes: [
      { label: "Glass Flacon", volume: "120 ml", price: 165, sku: "GAL-ESS-120" },
    ],
    shortDescription:
      "A cool, mineral-rich treatment essence that floods thirsty skin with birch sap and multi-weight hyaluronic acid.",
    editorialStory:
      "In the Galderi atelier, every ritual begins on damp, receptive skin. Essence Botanique du Matin is neither a sharp astringent toner nor a heavy gel—it is a micro-viscosity dew distilled from Grasse orange blossom and fermented Nordic birch sap. A single press cools, plumps, and multiplies the absorption of every serum that follows.",
    textureNote:
      "Weightless, cushioned mineral water with a subtle silk slip between the fingers.",
    scentProfile: "Crisp neroli blossom and fresh morning dew.",
    skinBenefits: [
      "Immediately relieves post-cleanse tightness and dehydration lines",
      "Balances skin surface pH to optimize active serum penetration",
      "Preps skin with multi-molecular hydration from surface to deeper layers",
    ],
    usageRitual: [
      "Pour five to six drops into the palms immediately after cleansing.",
      "Press gently into the face, neck, and décolleté—no cotton pad needed.",
      "While skin is still dewy, layer Sérum Éclat Cellulaire.",
    ],
    keyIngredients: [
      {
        name: "Fermented Birch Sap",
        origin: "Nordic Forest Harvest",
        role: "Delivers amino acids, minerals, and natural electrolytes.",
      },
      {
        name: "Tri-Molecular Hyaluronic Acid",
        origin: "Bio-Fermentation",
        role: "Hydrates across multiple depths for lasting bounce without stickiness.",
      },
      {
        name: "Grasse Orange Blossom Distillate",
        origin: "Grasse, France",
        role: "Softens and tones delicate skin with gentle botanical clarity.",
      },
    ],
    fullIngredientsList:
      "Betula Alba Juice, Citrus Aurantium Amara Flower Water, Propanediol, Hydrolyzed Hyaluronic Acid, Sodium Hyaluronate, Glycerin, Betaine, Panthenol, Gluconolactone.",
    images: {
      primary: "/images/product-essence-botanique.jpg",
      secondary: "/images/ritual-texture.jpg",
      alt: "Galderi Essence Botanique du Matin frosted rose-terracotta glass bottle",
    },
  },
  {
    id: "gal-05",
    slug: "baume-regard-atelier",
    name: "Baume Regard & Lèvres",
    subtitle: "Sculpting Eye & Lip Contour Salve",
    category: "Creams",
    concern: "Eye Fatigue & Fine Lines",
    price: 185,
    defaultVolume: "15 ml",
    sizes: [
      { label: "Atelier Pot", volume: "15 ml", price: 185, sku: "GAL-EYE-15" },
    ],
    shortDescription:
      "A cushioned, non-migrating salve with silk tree bark and French plum oil to brighten tired eyes and soften lip contours.",
    editorialStory:
      "The skin around the eyes and lips reveals every late night first. Baume Regard & Lèvres was crafted to feel like a second skin—cushioned enough to visibly plump dehydration creases on contact, yet clean enough that eye makeup never slips or creases over it.",
    textureNote:
      "Velvety, temperature-responsive balm that softens from solid silk to cushion on touch.",
    scentProfile: "Unscented, with a whisper of sweet French plum kernel.",
    skinBenefits: [
      "Visibly lifts the look of upper-lid fatigue and under-eye shadows",
      "Smooths vertical lip lines and dry corners overnight",
      "Ophthalmologist-tested and fragrance-free for sensitive eyes",
    ],
    usageRitual: [
      "Tap a grain-of-rice amount onto the ring finger.",
      "Press lightly along the orbital bone from inner to outer corner.",
      "Use any remaining balm along the lip border before sleep.",
    ],
    keyIngredients: [
      {
        name: "Persian Silk Tree Bark",
        origin: "Botanical Extract",
        role: "Supports micro-circulation to brighten dark circles and reduce puffiness.",
      },
      {
        name: "Cold-Pressed Plum Kernel Oil",
        origin: "Gascony, France",
        role: "Nourishes delicate tissue with velvety oleic lipids.",
      },
      {
        name: "Encapsulated Botanical Caffeine",
        origin: "Green Coffee Bean",
        role: "Gently awakens morning eye contours without drying.",
      },
    ],
    fullIngredientsList:
      "Squalane, Prunus Domestica Seed Oil, Albizia Julibrissin Bark Extract, Butyrospermum Parkii Butter, Cetearyl Olivate, Sorbitan Olivate, Caffeine, Darutoside, Tocopherol.",
    images: {
      primary: "/images/product-baume-regard.jpg",
      secondary: "/images/ritual-texture.jpg",
      alt: "Galderi Baume Regard & Lèvres sienna glass balm pot with espresso cap",
    },
  },
  {
    id: "gal-06",
    slug: "coffret-rituel-maison",
    name: "Le Coffret Rituel de la Maison",
    subtitle: "Complete 3-Step Atelier Wardrobe",
    category: "Ritual Sets",
    concern: "Complete Daily Ritual",
    price: 640,
    defaultVolume: "Full-Size Trio",
    sizes: [
      { label: "Linen Keepsake Coffret", volume: "30 ml + 50 ml + 30 ml", price: 640, sku: "GAL-SET-01" },
    ],
    badge: "Atelier Edition",
    shortDescription:
      "Our three foundational formulations—Sérum Éclat, Crème Velours, and Élixir Santal—presented in a linen-bound keepsake box.",
    editorialStory:
      "Designed as a complete, unhurried morning-to-midnight wardrobe for the skin. Le Coffret Rituel de la Maison brings together our three full-size signature vessels in an architectural ivory linen presentation box, accompanied by a brushed bronze dosing spatula and a numbered ritual card.",
    textureNote:
      "A harmonious progression of textures: water-silk serum, whipped cashmere cream, and dry-touch amber oil.",
    scentProfile: "Layered Damask rose, warm white tea, and grounding Mysore sandalwood.",
    skinBenefits: [
      "Delivers a cohesive 24-hour routine for radiance, barrier strength, and overnight renewal",
      "Saves $105 compared to acquiring each full-size vessel individually",
      "Includes complimentary couture gift wrapping and handwritten enclosure card",
    ],
    usageRitual: [
      "Morning: Press Sérum Éclat Cellulaire onto damp skin, then seal with Crème Velours Barrière.",
      "Evening: Layer Sérum Éclat, Crème Velours, and finish with three drops of Élixir Santal de Nuit.",
    ],
    keyIngredients: [
      {
        name: "Sérum Éclat Cellulaire (30 ml)",
        origin: "Full Size",
        role: "12% bio-fermented niacinamide & alpine edelweiss clarity.",
      },
      {
        name: "Crème Velours Barrière (50 ml)",
        origin: "Full Size",
        role: "5-ceramide biomimetic barrier replenishment.",
      },
      {
        name: "Élixir Santal de Nuit (30 ml)",
        origin: "Full Size",
        role: "1.5% bakuchiol & sandalwood overnight restoration.",
      },
    ],
    fullIngredientsList:
      "Includes full-size formulations of Sérum Éclat Cellulaire, Crème Velours Barrière, and Élixir Santal de Nuit. Refer to individual product pages for complete INCI disclosures.",
    images: {
      primary: "/images/product-ritual-coffret.jpg",
      secondary: "/images/hero-atelier.jpg",
      alt: "Galderi Le Coffret Rituel de la Maison three-piece skincare coffret on alabaster stone",
    },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(currentSlug: string, limit = 3): Product[] {
  return PRODUCTS.filter((p) => p.slug !== currentSlug).slice(0, limit);
}
