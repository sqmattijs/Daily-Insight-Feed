// Curated Unsplash images for each article and category
// All photos are free-to-use from Unsplash

export const ARTICLE_IMAGES: Record<number, string> = {
  1: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=70", // ECB rates — stock market charts
  2: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=70", // EU Carbon Tax — green/industrial
  3: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=70", // Belgian infrastructure — highway aerial
  4: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=70", // BCG trailer market — logistics warehouse
  5: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=800&q=70", // Schmitz Romania — factory floor
  6: "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?auto=format&fit=crop&w=800&q=70", // Timocom freight — truck on highway
  7: "https://images.unsplash.com/photo-1592838241471-f9e0d21ffe32?auto=format&fit=crop&w=800&q=70", // ACEA registrations — trucks lineup
  8: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=70", // Benalu — aluminum metal coils
  9: "https://images.unsplash.com/photo-1497436072909-60f360ee1abb?auto=format&fit=crop&w=800&q=70", // Wielton Euro7 — clean energy/environment
  10: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&w=800&q=70", // Knapen moving floors — cargo/loading
};

export const CATEGORY_FALLBACK_IMAGES: Record<string, string> = {
  macro: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=70",
  transport: "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?auto=format&fit=crop&w=800&q=70",
  voice: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=70",
};

export const VOICE_BRAND_IMAGES: Record<string, string> = {
  Benalu:         "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=70",
  "Schmitz Cargobull": "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=800&q=70",
  Knapen:         "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&w=800&q=70",
  Wielton:        "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?auto=format&fit=crop&w=800&q=70",
  Schwarzmüller:  "https://images.unsplash.com/photo-1497436072909-60f360ee1abb?auto=format&fit=crop&w=800&q=70",
  Kraker:         "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=70",
};

export function getArticleImage(id: number, category: string): string {
  return ARTICLE_IMAGES[id] ?? CATEGORY_FALLBACK_IMAGES[category] ?? CATEGORY_FALLBACK_IMAGES.macro;
}

export function getVoiceImage(brand: string): string {
  return VOICE_BRAND_IMAGES[brand] ?? CATEGORY_FALLBACK_IMAGES.voice;
}
