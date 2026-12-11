import type { Metadata } from "next";

/**
 * ══════════════════════════════════════════════════════════════════════════════
 * NL HEALTHCARE PUNE — CENTRALIZED SEO KEYWORDS & METADATA CONFIGURATION
 * ══════════════════════════════════════════════════════════════════════════════
 * This single centralized file contains:
 * 1. Global Brand & Local Pune SEO Keywords
 * 2. Complete List of All 60+ Medical Product Names as Search Keywords
 * 3. Page-Specific SEO Keywords & Descriptions (Home, About, Contact, Store, Categories)
 * 4. Helper functions to generate Metadata & Schema.org JSON-LD for Google Rich Results
 *
 * Any update here automatically reflects across the entire website without
 * needing to edit individual page files.
 */

// ── 1. GLOBAL BRAND & LOCAL PUNE SEO + GEO SEARCH KEYWORDS ──
export const GLOBAL_BRAND_KEYWORDS: string[] = [
  // Brand & Common Search Variants
  "NL Healthcare",
  "NL Healthcare Pune",
  "NL Health Care",
  "NLHealth",
  "NLHealth Pune",
  "NL Health",
  "NLHealthcare",
  "NLHealthcare Pune",
  "NL Healthcare Swargate",
  "NL Healthcare Pune reviews",
  "NL Healthcare contact number",
  "NL Healthcare equipment rental",

  // High-Intent Natural Rental & Purchase Queries ("hospital beds on rent", "near me", etc.)
  "hospital beds on rent",
  "hospital bed on rent",
  "hospital beds on rent in pune",
  "hospital bed on rent in pune",
  "hospital beds on rent near me",
  "hospital bed on rent near me",
  "hospital bed on rent at home",
  "medical bed on rent",
  "medical bed on rent in pune",
  "patient bed on rent",
  "patient bed on rent in pune",
  "electric hospital bed on rent",
  "electric hospital bed on rent in pune",
  "motorised hospital bed on rent pune",
  "fowler bed on rent",
  "fowler bed on rent in pune",
  "semi fowler bed on rent pune",
  "icu bed on rent",
  "icu bed on rent in pune",
  "icu setup at home",
  "icu setup at home in pune",
  "home icu setup pune",

  // Broad Medical & Surgical Equipment Queries
  "medical equipment pune",
  "medical equipment on rent",
  "medical equipment on rent in pune",
  "medical equipment on rent near me",
  "hospital equipment on rent",
  "hospital equipment on rent in pune",
  "hospital equipment on rent near me",
  "hospital equipment rental pune pcmc",
  "medical equipment supplier pune",
  "medical equipment store swargate pune",
  "medical equipment store near me pune",
  "patient care products pune",
  "home healthcare equipment pune",
  "buy medical equipment in pune",
  "medical surgical store pune",
  "surgical equipment on rent in pune",
  "turnkey hospital setup pune",
  "best medical equipment company in pune",
  "rehabilitation equipment pune",
  "orthopedic aids pune",
  "mobility aids store pune",
  "emergency medical equipment pune delivery",
  "same day medical equipment delivery pune",

  // Popular Equipment Rental & Buy Phrases
  "wheelchair on rent",
  "wheelchair on rent in pune",
  "wheelchair on rent near me",
  "electric wheelchair on rent in pune",
  "oxygen concentrator on rent",
  "oxygen concentrator on rent in pune",
  "oxygen concentrator on rent near me",
  "oxygen machine on rent pune",
  "oxygen cylinder on rent in pune",
  "bipap machine on rent",
  "bipap machine on rent in pune",
  "cpap machine on rent in pune",
  "air bed on rent in pune",
  "anti bedsore mattress pune",
  "walker on rent in pune",
  "commode chair on rent in pune",
  "commode raiser pune",
  "suction machine on rent in pune",
  "patient monitor on rent in pune",
  "cpm machine on rent in pune",

  // Hyper-Local Pune & PCMC GEO Areas
  "hospital bed on rent swargate pune",
  "hospital bed on rent satara road pune",
  "hospital bed on rent katraj pune",
  "hospital bed on rent kothrud pune",
  "hospital bed on rent baner balewadi",
  "hospital bed on rent aundh wakad",
  "hospital bed on rent hinjawadi pune",
  "hospital bed on rent hadapsar pune",
  "hospital bed on rent viman nagar kharadi",
  "hospital bed on rent pimpri chinchwad pcmc",
  "medical equipment rental sinhagad road pune",
  "medical equipment rental kondhwa bibwewadi",
];

// ── 2. ALL PRODUCTS KEYWORDS LIST (Every single product indexed for Google) ──
export const ALL_PRODUCT_KEYWORDS: string[] = [
  "WHEEL CHAIR 908 - ALLUMINIUM",
  "WHEEL CHAIR 908 - ALLUMINIUM in Pune",
  "buy WHEEL CHAIR 908 - ALLUMINIUM",
  "rent WHEEL CHAIR 908 - ALLUMINIUM Pune",
  "ANTI SKID MAT PER Sq. ft.",
  "ANTI SKID MAT PER Sq. ft. in Pune",
  "buy ANTI SKID MAT PER Sq. ft.",
  "rent ANTI SKID MAT PER Sq. ft. Pune",
  "ELBOW CRUTCHES - IMP",
  "ELBOW CRUTCHES - IMP in Pune",
  "buy ELBOW CRUTCHES - IMP",
  "rent ELBOW CRUTCHES - IMP Pune",
  "SHOWER STOOL",
  "SHOWER STOOL in Pune",
  "buy SHOWER STOOL",
  "rent SHOWER STOOL Pune",
  "WALKER PLAIN - IMP",
  "WALKER PLAIN - IMP in Pune",
  "buy WALKER PLAIN - IMP",
  "rent WALKER PLAIN - IMP Pune",
  "GRAB BAR 12\"",
  "GRAB BAR 12\" in Pune",
  "buy GRAB BAR 12\"",
  "rent GRAB BAR 12\" Pune",
  "COMMODE RAISER WITH HANDLE",
  "COMMODE RAISER WITH HANDLE in Pune",
  "buy COMMODE RAISER WITH HANDLE",
  "rent COMMODE RAISER WITH HANDLE Pune",
  "COMMODE CHAIR 899",
  "COMMODE CHAIR 899 in Pune",
  "buy COMMODE CHAIR 899",
  "rent COMMODE CHAIR 899 Pune",
  "WHEEL CHAIR COMMODE - 609",
  "WHEEL CHAIR COMMODE - 609 in Pune",
  "buy WHEEL CHAIR COMMODE - 609",
  "rent WHEEL CHAIR COMMODE - 609 Pune",
  "MULTIPARA MONITOR",
  "MULTIPARA MONITOR in Pune",
  "buy MULTIPARA MONITOR",
  "rent MULTIPARA MONITOR Pune",
  "WHEEL CHAIR 809B",
  "WHEEL CHAIR 809B in Pune",
  "buy WHEEL CHAIR 809B",
  "rent WHEEL CHAIR 809B Pune",
  "WALKER PLAIN FOLDING - INDIAN",
  "WALKER PLAIN FOLDING - INDIAN in Pune",
  "buy WALKER PLAIN FOLDING - INDIAN",
  "rent WALKER PLAIN FOLDING - INDIAN Pune",
  "WHEEL CHAIR ELECTRIC - INSTANT",
  "WHEEL CHAIR ELECTRIC - INSTANT in Pune",
  "buy WHEEL CHAIR ELECTRIC - INSTANT",
  "rent WHEEL CHAIR ELECTRIC - INSTANT Pune",
  "WHEEL CHAIR ELECTRIC - HERO",
  "WHEEL CHAIR ELECTRIC - HERO in Pune",
  "buy WHEEL CHAIR ELECTRIC - HERO",
  "rent WHEEL CHAIR ELECTRIC - HERO Pune",
  "WALKING STICK SINGLE",
  "WALKING STICK SINGLE in Pune",
  "buy WALKING STICK SINGLE",
  "rent WALKING STICK SINGLE Pune",
  "COMMODE CHAIR 696",
  "COMMODE CHAIR 696 in Pune",
  "buy COMMODE CHAIR 696",
  "rent COMMODE CHAIR 696 Pune",
  "WHEEL CHAIR SLEEPING 902GC",
  "WHEEL CHAIR SLEEPING 902GC in Pune",
  "buy WHEEL CHAIR SLEEPING 902GC",
  "rent WHEEL CHAIR SLEEPING 902GC Pune",
  "SLEEPING WHEEL CHAIR  WITH COMMODE",
  "SLEEPING WHEEL CHAIR  WITH COMMODE in Pune",
  "buy SLEEPING WHEEL CHAIR  WITH COMMODE",
  "rent SLEEPING WHEEL CHAIR  WITH COMMODE Pune",
  "WHEEL CHAIR ALLUMINIUM - 1100",
  "WHEEL CHAIR ALLUMINIUM - 1100 in Pune",
  "buy WHEEL CHAIR ALLUMINIUM - 1100",
  "rent WHEEL CHAIR ALLUMINIUM - 1100 Pune",
  "WHEEL CHAIR SLEEPING ALLUMINIUM",
  "WHEEL CHAIR SLEEPING ALLUMINIUM in Pune",
  "buy WHEEL CHAIR SLEEPING ALLUMINIUM",
  "rent WHEEL CHAIR SLEEPING ALLUMINIUM Pune",
  "CRUTCHES IMP",
  "CRUTCHES IMP in Pune",
  "buy CRUTCHES IMP",
  "rent CRUTCHES IMP Pune",
  "QUADRIPOD STICK - IMP",
  "QUADRIPOD STICK - IMP in Pune",
  "buy QUADRIPOD STICK - IMP",
  "rent QUADRIPOD STICK - IMP Pune",
  "OXYGEN CYLINDER JUMBO ( 5 FT )",
  "OXYGEN CYLINDER JUMBO ( 5 FT ) in Pune",
  "buy OXYGEN CYLINDER JUMBO ( 5 FT )",
  "rent OXYGEN CYLINDER JUMBO ( 5 FT ) Pune",
  "ELECTRIC BED ( 3 FUNCTION )",
  "ELECTRIC BED ( 3 FUNCTION ) in Pune",
  "buy ELECTRIC BED ( 3 FUNCTION )",
  "rent ELECTRIC BED ( 3 FUNCTION ) Pune",
  "TRIPOD STICK - IMP",
  "TRIPOD STICK - IMP in Pune",
  "buy TRIPOD STICK - IMP",
  "rent TRIPOD STICK - IMP Pune",
  "DVT PUMP SLEEVES ONLY ( NEW )",
  "DVT PUMP SLEEVES ONLY ( NEW ) in Pune",
  "buy DVT PUMP SLEEVES ONLY ( NEW )",
  "rent DVT PUMP SLEEVES ONLY ( NEW ) Pune",
  "BIPAP MACHINE",
  "BIPAP MACHINE in Pune",
  "buy BIPAP MACHINE",
  "rent BIPAP MACHINE Pune",
  "OXYGEN MACHINE / CONCENTRATER      5 LTR",
  "OXYGEN MACHINE / CONCENTRATER      5 LTR in Pune",
  "buy OXYGEN MACHINE / CONCENTRATER      5 LTR",
  "rent OXYGEN MACHINE / CONCENTRATER      5 LTR Pune",
  "COMMODE CHAIR 894",
  "COMMODE CHAIR 894 in Pune",
  "buy COMMODE CHAIR 894",
  "rent COMMODE CHAIR 894 Pune",
  "OXYGEN CYLINDER MEDIUM ( 3 FT )",
  "OXYGEN CYLINDER MEDIUM ( 3 FT ) in Pune",
  "buy OXYGEN CYLINDER MEDIUM ( 3 FT )",
  "rent OXYGEN CYLINDER MEDIUM ( 3 FT ) Pune",
  "WALKER WITH WHEEL - IMP",
  "WALKER WITH WHEEL - IMP in Pune",
  "buy WALKER WITH WHEEL - IMP",
  "rent WALKER WITH WHEEL - IMP Pune",
  "COMMODE RAISER WITH FLAP",
  "COMMODE RAISER WITH FLAP in Pune",
  "buy COMMODE RAISER WITH FLAP",
  "rent COMMODE RAISER WITH FLAP Pune",
  "DVT PUMP",
  "DVT PUMP in Pune",
  "buy DVT PUMP",
  "rent DVT PUMP Pune",
  "ROLLATOR WALKER",
  "ROLLATOR WALKER in Pune",
  "buy ROLLATOR WALKER",
  "rent ROLLATOR WALKER Pune",
  "WHEEL CHAIR COMMODE - 692",
  "WHEEL CHAIR COMMODE - 692 in Pune",
  "buy WHEEL CHAIR COMMODE - 692",
  "rent WHEEL CHAIR COMMODE - 692 Pune",
  "C - PAP MACHINE",
  "C - PAP MACHINE in Pune",
  "buy C - PAP MACHINE",
  "rent C - PAP MACHINE Pune",
  "PULSE OXYMETER - CMS 6000",
  "PULSE OXYMETER - CMS 6000 in Pune",
  "buy PULSE OXYMETER - CMS 6000",
  "rent PULSE OXYMETER - CMS 6000 Pune",
  "NEBULIZER - 403 M",
  "NEBULIZER - 403 M in Pune",
  "buy NEBULIZER - 403 M",
  "rent NEBULIZER - 403 M Pune",
  "PULSE OXYMETER - FINGER",
  "PULSE OXYMETER - FINGER in Pune",
  "buy PULSE OXYMETER - FINGER",
  "rent PULSE OXYMETER - FINGER Pune",
  "OVER BED TABLE ADJUSTABLE",
  "OVER BED TABLE ADJUSTABLE in Pune",
  "buy OVER BED TABLE ADJUSTABLE",
  "rent OVER BED TABLE ADJUSTABLE Pune",
  "FOOD TABLE-FULL S.S",
  "FOOD TABLE-FULL S.S in Pune",
  "buy FOOD TABLE-FULL S.S",
  "rent FOOD TABLE-FULL S.S Pune",
  "SUCTION MACHINE - 7A 23D",
  "SUCTION MACHINE - 7A 23D in Pune",
  "buy SUCTION MACHINE - 7A 23D",
  "rent SUCTION MACHINE - 7A 23D Pune",
  "ELECTRIC SUCTION MACHINE NL-7A-23B",
  "ELECTRIC SUCTION MACHINE NL-7A-23B in Pune",
  "buy ELECTRIC SUCTION MACHINE NL-7A-23B",
  "rent ELECTRIC SUCTION MACHINE NL-7A-23B Pune",
  "COMMODE RAISER",
  "COMMODE RAISER in Pune",
  "buy COMMODE RAISER",
  "rent COMMODE RAISER Pune",
  "SEMI FOWLER BED",
  "SEMI FOWLER BED in Pune",
  "buy SEMI FOWLER BED",
  "rent SEMI FOWLER BED Pune",
  "FOWLER BED - DELUXE",
  "FOWLER BED - DELUXE in Pune",
  "buy FOWLER BED - DELUXE",
  "rent FOWLER BED - DELUXE Pune",
  "DELIVERY COT",
  "DELIVERY COT in Pune",
  "buy DELIVERY COT",
  "rent DELIVERY COT Pune",
  "ICU BED - HEIGHT ADJUSTABLE",
  "ICU BED - HEIGHT ADJUSTABLE in Pune",
  "buy ICU BED - HEIGHT ADJUSTABLE",
  "rent ICU BED - HEIGHT ADJUSTABLE Pune",
  "SEMI FOWLER BED - DELUXE",
  "SEMI FOWLER BED - DELUXE in Pune",
  "buy SEMI FOWLER BED - DELUXE",
  "rent SEMI FOWLER BED - DELUXE Pune",
  "HOSPITAL PLAIN BED",
  "HOSPITAL PLAIN BED in Pune",
  "buy HOSPITAL PLAIN BED",
  "rent HOSPITAL PLAIN BED Pune",
  "SALINE STAND P.C - PLAIN",
  "SALINE STAND P.C - PLAIN in Pune",
  "buy SALINE STAND P.C - PLAIN",
  "rent SALINE STAND P.C - PLAIN Pune",
  "ELECTRIC BED ( 5 FUNCTION )",
  "ELECTRIC BED ( 5 FUNCTION ) in Pune",
  "buy ELECTRIC BED ( 5 FUNCTION )",
  "rent ELECTRIC BED ( 5 FUNCTION ) Pune",
  "AIR BED NIMBUS TYPE",
  "AIR BED NIMBUS TYPE in Pune",
  "buy AIR BED NIMBUS TYPE",
  "rent AIR BED NIMBUS TYPE Pune",
  "AIR BED STRIPS TYPE",
  "AIR BED STRIPS TYPE in Pune",
  "buy AIR BED STRIPS TYPE",
  "rent AIR BED STRIPS TYPE Pune",
  "AIR BED BUBBLE  TYPE",
  "AIR BED BUBBLE  TYPE in Pune",
  "buy AIR BED BUBBLE  TYPE",
  "rent AIR BED BUBBLE  TYPE Pune",
  "FOWLER BED",
  "FOWLER BED in Pune",
  "buy FOWLER BED",
  "rent FOWLER BED Pune",
  "BACK REST - MANUAL",
  "BACK REST - MANUAL in Pune",
  "buy BACK REST - MANUAL",
  "rent BACK REST - MANUAL Pune",
  "GRAB BAR 8\"",
  "GRAB BAR 8\" in Pune",
  "buy GRAB BAR 8\"",
  "rent GRAB BAR 8\" Pune",
  "TOILET SAFETY RAILLING",
  "TOILET SAFETY RAILLING in Pune",
  "buy TOILET SAFETY RAILLING",
  "rent TOILET SAFETY RAILLING Pune",
  "SHOWER STOOL WITH BACKREST",
  "SHOWER STOOL WITH BACKREST in Pune",
  "buy SHOWER STOOL WITH BACKREST",
  "rent SHOWER STOOL WITH BACKREST Pune",
  "GRAB BAR 10\"",
  "GRAB BAR 10\" in Pune",
  "buy GRAB BAR 10\"",
  "rent GRAB BAR 10\" Pune",
  "CPM MACHINE",
  "CPM MACHINE in Pune",
  "buy CPM MACHINE",
  "rent CPM MACHINE Pune",
  "MOTORIZED BACKREST",
  "MOTORIZED BACKREST in Pune",
  "buy MOTORIZED BACKREST",
  "rent MOTORIZED BACKREST Pune",
  "Electric Wheel Chair",
  "Electric Wheel Chair in Pune",
  "buy Electric Wheel Chair",
  "rent Electric Wheel Chair Pune"
];

// ── 3. CATEGORY SPECIFIC SEARCH KEYWORDS ──
export const CATEGORY_KEYWORDS: Record<string, string[]> = {
  "hospital-beds": [
    "hospital beds on rent",
    "hospital bed on rent",
    "hospital bed on rent pune",
    "hospital beds on rent in pune",
    "hospital bed on rent near me",
    "buy hospital bed pune",
    "electric hospital bed 3 function",
    "electric hospital bed 5 function",
    "electric hospital bed on rent pune",
    "motorised hospital bed on rent pune",
    "fowler bed rent pune",
    "fowler bed on rent in pune",
    "semi fowler bed pune",
    "semi fowler bed on rent pune",
    "manual hospital bed pune",
    "ICU bed with mattress pune",
    "icu bed on rent in pune",
    "medical cot on rent pune",
    "patient bed on rent near me",
    "patient bed rental swargate",
  ],
  "wheel-chairs": [
    "wheelchair on rent",
    "wheelchair on rent in pune",
    "wheelchair on rent near me",
    "buy wheelchair in pune",
    "electric wheelchair pune",
    "electric wheelchair on rent pune",
    "motorized wheelchair pune",
    "folding wheelchair pune",
    "lightweight aluminium wheelchair",
    "reclining sleeping wheelchair pune",
    "commode wheelchair pune",
    "wheelchair price pune",
  ],
  "oxygen-theraphy-respiratory": [
    "oxygen concentrator on rent",
    "oxygen concentrator on rent pune",
    "oxygen concentrator on rent near me",
    "oxygen machine 5 ltr pune",
    "oxygen machine on rent pune",
    "oxygen cylinder on rent pune",
    "bipap machine on rent",
    "bipap machine on rent in pune",
    "cpap machine on rent in pune",
    "cpap machine price pune",
    "portable oxygen concentrator pune",
    "pulse oximeter finger pune",
    "medical suction machine pune",
    "suction machine on rent in pune",
    "nebulizer machine pune",
  ],
  "air-bed": [
    "air bed on rent",
    "air bed for patients pune",
    "air bed bubble type price pune",
    "anti bedsore air mattress pune",
    "air bed nimbus type pune",
    "medical air bed on rent pune",
  ],
  "commode": [
    "commode chair on rent",
    "commode chair on rent pune",
    "commode chair foldable",
    "commode raiser pune",
    "toilet safety railling pune",
    "commode raiser with handle",
    "shower stool for elderly pune",
  ],
  "icu-set-up": [
    "ICU setup at home",
    "ICU setup at home pune",
    "home ICU setup cost in pune",
    "multipara patient monitor on rent pune",
    "ICU bed and equipment pune",
    "dvt pump on rent pune",
    "suction apparatus pune",
  ],
  "walker": [
    "walker on rent pune",
    "walker for patients pune",
    "walker for adults pune",
    "plain folding walker",
    "walker with wheels pune",
    "rollator walker with seat pune",
    "walking aids store pune",
  ],
  "walking-stick": [
    "walking stick for elderly pune",
    "tripod stick imp pune",
    "quadripod stick pune",
    "elbow crutches on rent pune",
    "elbow crutches pune",
    "orthopedic crutches pune",
  ],
  "fall-prevention": [
    "patient fall prevention products",
    "anti skid mat for bathroom pune",
    "grab bar 12 inch pune",
    "shower stool with backrest pune",
  ],
  "rentals": [
    "medical equipment on rent",
    "medical equipment rental pune",
    "hospital beds on rent in pune",
    "hospital bed rental pune monthly",
    "oxygen concentrator monthly rent pune",
    "wheelchair weekly rental pune",
    "rent medical equipment swargate",
    "patient care equipment on rent near me",
  ],
  "sales": [
    "buy medical equipment pune",
    "buy hospital bed pune",
    "medical products wholesale pune",
    "hospital furniture manufacturer pune",
  ],
};

// ── 4. PAGE-BY-PAGE METADATA CONFIGURATION ──
export interface PageSeoConfig {
  title: string;
  description: string;
  keywords: string[];
}

export const PAGE_SEO_CONFIG: Record<string, PageSeoConfig> = {
  home: {
    title: "NL Healthcare Pune – Hospital Equipment on Rent & Sale in Pune & PCMC",
    description: "NL Healthcare Pune offers certified hospital beds, oxygen concentrators, electric wheelchairs, BiPAP/CPAP, and home ICU setups on rent and sale with same-day doorstep delivery across Pune & PCMC.",
    keywords: [
      ...GLOBAL_BRAND_KEYWORDS,
      "hospital bed rent pune",
      "wheelchair rent pune",
      "oxygen concentrator rent pune",
      "medical equipment swargate pune",
      "bipap machine rent pune",
      "home ICU equipment pune",
    ],
  },
  aboutUs: {
    title: "About Us | NL Healthcare Pune – Trusted Medical Equipment Partners Since 2012",
    description: "Learn about NL Healthcare Pune, founded by healthcare specialists in Swargate Pune. Providing ICU beds, mobility aids, and respiratory devices to 10,000+ satisfied families and hospitals.",
    keywords: [
      ...GLOBAL_BRAND_KEYWORDS,
      "about NL Healthcare pune",
      "medical equipment company pune swargate",
      "hospital furniture suppliers maharashtra",
    ],
  },
  contactUs: {
    title: "Contact NL Healthcare Pune – Swargate Office & 24/7 Helpline",
    description: "Contact NL Healthcare Pune for urgent hospital equipment rental and delivery. Call 8380-021916 / 020 24420606 or visit our Swargate Pune center.",
    keywords: [
      ...GLOBAL_BRAND_KEYWORDS,
      "NL Healthcare pune contact number",
      "NL Healthcare swargate address",
      "medical equipment helpline pune",
      "hospital bed booking contact pune",
    ],
  },
  store: {
    title: "Medical Equipment Catalog | Buy & Rent in Pune – NL Healthcare",
    description: "Browse 60+ medical products available for rent and purchase in Pune. Hospital beds, wheelchairs, oxygen machines, patient monitors, walkers, and commodes.",
    keywords: [
      ...GLOBAL_BRAND_KEYWORDS,
      "medical store pune",
      "online medical equipment pune",
      "rent healthcare products pune",
    ],
  },
  rentals: {
    title: "Hospital & Medical Equipment on Rent in Pune | NL Healthcare",
    description: "Affordable medical equipment rentals in Pune & PCMC. Rent hospital beds, oxygen concentrators, suction machines, and wheelchairs with free delivery and setup.",
    keywords: [
      ...GLOBAL_BRAND_KEYWORDS,
      ...CATEGORY_KEYWORDS["rentals"],
    ],
  },
  sales: {
    title: "Buy Hospital & Medical Equipment in Pune | NL Healthcare Pune",
    description: "Buy premium quality hospital beds, wheelchairs, monitors, and rehabilitation accessories directly in Pune at wholesale prices with full manufacturer warranty.",
    keywords: [
      ...GLOBAL_BRAND_KEYWORDS,
      ...CATEGORY_KEYWORDS["sales"],
    ],
  },
};

// ── 5. COMBINED GLOBAL KEYWORDS FOR ROOT LAYOUT (Includes Every Single Product) ──
export const ALL_COMBINED_SEO_KEYWORDS: string[] = Array.from(
  new Set([
    ...GLOBAL_BRAND_KEYWORDS,
    ...ALL_PRODUCT_KEYWORDS,
    ...Object.values(CATEGORY_KEYWORDS).flat(),
  ])
);

// ── 6. HELPER TO GET PAGE METADATA WITH PRODUCT KEYWORDS ──
export function getSeoMetadata(
  pageKey: keyof typeof PAGE_SEO_CONFIG = "home",
  custom?: Partial<Metadata>
): Metadata {
  const conf = PAGE_SEO_CONFIG[pageKey] || PAGE_SEO_CONFIG.home;
  const pageRouteMap: Record<string, string> = {
    home: "/",
    aboutUs: "/about-us/",
    contactUs: "/contact-us/",
    store: "/store/",
    rentals: "/store/rentals/",
    sales: "/store/sales/",
  };
  const canonicalUrl = "https://nlhealthcarepune.com" + (pageRouteMap[pageKey] || `/${pageKey}/`);

  return {
    title: conf.title,
    description: conf.description,
    keywords: conf.keywords.join(", "),
    metadataBase: new URL("https://nlhealthcarepune.com"),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: conf.title,
      description: conf.description,
      url: canonicalUrl,
      siteName: "NL Healthcare Pune",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "https://nlhealthcarepune.com/assests/logo.png",
          width: 800,
          height: 600,
          alt: "NL Healthcare Pune",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: conf.title,
      description: conf.description,
      images: ["https://nlhealthcarepune.com/assests/logo.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    ...custom,
  };
}

// ── 7. HELPER FOR DYNAMIC PRODUCT PAGE SEO METADATA ──
export function getProductSeoMetadata(product: {
  title: string;
  slug: string;
  image?: string;
  categories?: string[];
  features?: string[];
  displayPrice?: string;
}): Metadata {
  const title = `${product.title} in Pune – Rent & Buy | NL Healthcare`;
  const desc =
    product.features && product.features.length > 0
      ? `${product.title} in Pune & PCMC. Features: ${product.features.slice(0, 3).join("; ")}. Same-day doorstep delivery & setup by NL Healthcare Pune.`
      : `Buy or rent ${product.title} in Pune & PCMC. Certified hospital-grade quality with same-day doorstep delivery by NL Healthcare Pune.`;

  const canonicalUrl = `https://nlhealthcarepune.com/product/${product.slug}/`;

  const productKeywords = [
    product.title,
    `${product.title} on rent`,
    `${product.title} on rent in Pune`,
    `${product.title} on rent near me`,
    `${product.title} in Pune`,
    `${product.title} price in Pune`,
    `buy ${product.title} Pune`,
    `rent ${product.title} Pune`,
    `${product.title} rental Swargate`,
    `nlhealth ${product.title}`,
    ...(product.categories || []),
    ...GLOBAL_BRAND_KEYWORDS.slice(0, 18),
  ];

  const fullImageUrl = product.image
    ? product.image.startsWith("http")
      ? product.image
      : `https://nlhealthcarepune.com${product.image.startsWith("/") ? "" : "/"}${product.image}`
    : "https://nlhealthcarepune.com/assests/logo.png";

  return {
    title,
    description: desc,
    keywords: productKeywords.join(", "),
    metadataBase: new URL("https://nlhealthcarepune.com"),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description: desc,
      url: canonicalUrl,
      siteName: "NL Healthcare Pune",
      locale: "en_IN",
      type: "article",
      images: [
        {
          url: fullImageUrl,
          width: 600,
          height: 600,
          alt: product.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      images: [fullImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

// ── 8. GOOGLE SCHEMA.ORG JSON-LD STRUCTURED DATA (SEO + GEO FOR AI SEARCH) ──
export const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
    "@graph": [
      {
      "@type": ["MedicalBusiness", "LocalBusiness"],
          "@id": "https://nlhealthcarepune.com/#organization",
          "name": "NL Healthcare Pune",
          "alternateName": [
            "NLHealth",
            "NL Health",
            "NLHealthcare",
            "NL Health Care",
            "NL Healthcare Swargate",
            "N L Healthcare Pune"
          ],
      "url": "https://nlhealthcarepune.com",
          "logo": "https://nlhealthcarepune.com/assests/logo.png",
          "image": "https://nlhealthcarepune.com/assests/logo.png",
          "description": "NL Healthcare Pune (NLHealth) provides hospital beds on rent and sale, electric & manual ICU beds, oxygen concentrators, BiPAP/CPAP machines, wheelchairs, walkers, air beds, and complete home ICU setups with same-day doorstep delivery across Pune & PCMC.",
          "telephone": "+91-8380021916",
          "email": "satararoad.nl@gmail.com",
          "priceRange": "₹₹",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Survey No. 30, Laxmi Narayan Apartment, Velenkar Colony, Behind Laxmi Narayan Theatre, Swargate",
            "addressLocality": "Pune",
            "addressRegion": "Maharashtra",
            "postalCode": "411037",
            "addressCountry": "IN"
          },
      "geo": {
            "@type": "GeoCoordinates",
            "latitude": 18.5018,
            "longitude": 73.8636
          },
      "serviceArea": {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": 18.5018,
              "longitude": 73.8636
            },
            "geoRadius": "35000"
          },
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday"
              ],
              "opens": "09:00",
              "closes": "21:00"
            }
          ],
          "areaServed": [
            "Pune",
            "PCMC",
            "Swargate",
            "Satara Road",
            "Katraj",
            "Bibwewadi",
            "Kondhwa",
            "Dhankawadi",
            "Kothrud",
            "Karve Nagar",
            "Sinhagad Road",
            "Aundh",
            "Baner",
            "Balewadi",
            "Wakad",
            "Hinjawadi",
            "Pimpri",
            "Chinchwad",
            "Pimple Saudagar",
            "Hadapsar",
            "Kharadi",
            "Viman Nagar",
            "Camp",
            "Deccan",
            "Shivajinagar"
          ],
          "knowsAbout": [
            "Hospital Beds on Rent in Pune",
            "Electric and Manual ICU Beds",
            "Home ICU Setup in Pune and PCMC",
            "Oxygen Concentrators and Oxygen Cylinders on Rent",
            "BiPAP and CPAP Machines on Rent",
            "Manual and Electric Wheelchairs",
            "Air Beds and Anti-Bedsore Mattresses",
            "Walkers, Crutches, Commode Chairs and Fall Prevention Aids",
            "Patient Monitors, Suction Machines, DVT Pumps and CPM Machines"
          ],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
        "name": "Medical & Hospital Equipment Rental and Sales in Pune & PCMC",
            "itemListElement": [
              {
                "@type": "OfferCatalog",
                "name": "Hospital Beds on Rent & Sale (Fowler, Semi-Fowler, Electric 3 & 5 Function ICU Beds)"
              },
              {
                "@type": "OfferCatalog",
                "name": "Oxygen Concentrators (5 Ltr), Oxygen Cylinders & BiPAP / CPAP Machines"
              },
              {
                "@type": "OfferCatalog",
                "name": "Electric & Manual Wheelchairs, Commode Wheelchairs & Walkers"
              },
              {
                "@type": "OfferCatalog",
                "name": "Home ICU Setup, Multipara Patient Monitors, Suction & DVT Pumps"
              },
              {
                "@type": "OfferCatalog",
                "name": "Air Beds, Commode Raisers, Fall Prevention & Physiotherapy CPM Machines"
              }
            ]
          }
    },
  {
    "@type": "FAQPage",
    "@id": "https://nlhealthcarepune.com/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Where can I get hospital beds on rent in Pune and PCMC?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "NL Healthcare Pune (nlhealthcarepune.com), located near Swargate in Pune, provides manual Fowler beds, Semi-Fowler beds, and motorised 3-function and 5-function electric hospital beds on rent and sale with same-day doorstep delivery and installation across Pune and PCMC."
          }
      },
      {
        "@type": "Question",
        "name": "What medical equipment is available on rent at NL Healthcare Pune?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "NL Healthcare Pune offers hospital beds, oxygen concentrators (5 Ltr), oxygen cylinders, BiPAP and CPAP machines, wheelchairs (manual, commode, and electric), walkers, crutches, air beds, suction machines, patient monitors, DVT pumps, CPM machines, and complete home ICU setups on monthly or short-term rent and purchase."
          }
      },
      {
        "@type": "Question",
        "name": "Does NL Healthcare Pune deliver hospital equipment near me on the same day?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. NL Healthcare Pune provides fast same-day delivery and setup across Swargate, Kothrud, Baner, Balewadi, Aundh, Wakad, Hinjewadi, Hadapsar, Viman Nagar, Kharadi, Katraj, Satara Road, Pimpri, and Chinchwad. Call +91-8380021916 for urgent home healthcare equipment."
          }
      }
    ]
  }
  ]
};
