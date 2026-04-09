// Article and brand images — carefully matched per content topic.
// Sources: actual company websites (Benalu, Knapen, Schwarzmüller) + Unsplash (free license).

export const ARTICLE_IMAGES: Record<number, string> = {
  // ECB Holds Rates — euro/interest rate/central bank imagery
  1: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=70",
  // EU Carbon Border Tax — industrial emissions / green energy regulation
  2: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&w=800&q=70",
  // Belgian infrastructure investment — aerial motorway / road construction
  3: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=70",
  // BCG Global Trailer Market — row of trucks / heavy transport fleet
  4: "https://images.unsplash.com/photo-1516733968668-dbdce39c4651?auto=format&fit=crop&w=800&q=70",
  // Schmitz Romanian Assembly Plant — automotive factory / assembly line
  5: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=70",
  // Timocom: Spot Freight Rates — digital freight platform / logistics data
  6: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=70",
  // ACEA: Commercial Vehicle Registrations — trucks at dealership / European CV market
  7: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=70",
  // Benalu — actual product image from benalu.com (aluminium tipper trailer)
  8: "https://www.benalu.com/wp-content/uploads/taureau-aile-officiel-BENALU-LEGRAS-GROUP.jpg",
  // Wielton Euro7 — curtainsider / semi-trailer on motorway (Euro7 compliance)
  9: "https://images.unsplash.com/photo-1601081943498-c00acdfb7d88?auto=format&fit=crop&w=800&q=70",
  // Knapen Moving Floors — actual product image from knapen-trailers.com
  10: "https://www.knapen-trailers.com/sites/default/files/styles/slider_large/public/media/image/JT%20Knapen%20trailers%203695C_0.jpg",
};

export const CATEGORY_FALLBACK_IMAGES: Record<string, string> = {
  macro:     "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=70",
  transport: "https://images.unsplash.com/photo-1516733968668-dbdce39c4651?auto=format&fit=crop&w=800&q=70",
  voice:     "https://images.unsplash.com/photo-1601081943498-c00acdfb7d88?auto=format&fit=crop&w=800&q=70",
};

// Voice brand images — sourced from official company websites where accessible,
// otherwise using the closest available transport/trailer photography.
export const VOICE_BRAND_IMAGES: Record<string, string> = {
  // Benalu — official website product shot (aluminium tipper)
  Benalu:
    "https://www.benalu.com/wp-content/uploads/taureau-aile-officiel-BENALU-LEGRAS-GROUP.jpg",
  // Schmitz Cargobull — curtainsider truck (S.CS type), Schmitz's main product
  "Schmitz Cargobull":
    "https://images.unsplash.com/photo-1601081943498-c00acdfb7d88?auto=format&fit=crop&w=800&q=70",
  // Knapen — official website product shot (moving floor trailer)
  Knapen:
    "https://www.knapen-trailers.com/sites/default/files/styles/slider_large/public/media/image/JT%20Knapen%20trailers%203695C_0.jpg",
  // Wielton — tipper / bulk transport truck (Wielton is strong in tipper segment)
  Wielton:
    "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?auto=format&fit=crop&w=800&q=70",
  // Schwarzmüller — official website product image (platform/flatbed trailer)
  Schwarzmüller:
    "https://schwarzmueller.com/wp-content/uploads/2024/06/csm_aufbauten_3377d87462.jpg",
  // Kraker — walking floor / moving floor trailer; curtainsider at night
  Kraker:
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=70",
};

export function getArticleImage(id: number, category: string): string {
  return ARTICLE_IMAGES[id] ?? CATEGORY_FALLBACK_IMAGES[category] ?? CATEGORY_FALLBACK_IMAGES.macro;
}

export function getVoiceImage(brand: string): string {
  return VOICE_BRAND_IMAGES[brand] ?? CATEGORY_FALLBACK_IMAGES.voice;
}
