export type Lang = "nl" | "en" | "de" | "fr";

export const LANGUAGES: { code: Lang; label: string; flag: string }[] = [
  { code: "nl", label: "NL", flag: "🇧🇪" },
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "de", label: "DE", flag: "🇩🇪" },
  { code: "fr", label: "FR", flag: "🇫🇷" },
];

type Translations = {
  // Header
  daily: string;
  intelligence: string;
  signals: string;
  rated: string;
  confidential: string;

  // John's briefing
  johnsTitle: string;
  johnsSubtitle: string;

  // Importance levels
  critical: string;
  high: string;
  medium: string;

  // Categories
  macro: string;
  transport: string;
  voice: string;

  // Market
  marketTitle: string;
  marketSubtitle: string;
  commoditiesDeclining: string;
  threeMonthTrend: string;

  // Sections
  macroTitle: string;
  macroSubtitle: string;
  transportTitle: string;
  transportSubtitle: string;
  voiceTitle: string;
  voiceSubtitle: string;

  // Filters
  allSources: string;
  country: string;
  brand: string;
  allCountries: string;
  allBrands: string;

  // Article card
  forStas: string;
  likeBtn: string;
  skipBtn: string;
  likedBtn: string;
  skippedBtn: string;
  readMore: string;

  // Voice card
  stasRelevance: string;
  interactions: string;

  // Sentiment
  positive: string;
  negative: string;
  neutral: string;

  // Empty states
  noArticles: string;
  noPosts: string;

  // Footer
  footerConfidential: string;
};

const translations: Record<Lang, Translations> = {
  nl: {
    daily: "Dagelijks",
    intelligence: "Intelligence",
    signals: "Signalen",
    rated: "Beoordeeld",
    confidential: "Strikt Vertrouwelijk",
    johnsTitle: "John's Ochtendrapport",
    johnsSubtitle: "De 3 dingen waarop u vandaag moet handelen",
    critical: "Kritiek",
    high: "Hoog",
    medium: "Gemiddeld",
    macro: "Macro",
    transport: "Transport",
    voice: "Markt",
    marketTitle: "Marktprijzen",
    marketSubtitle: "3-maands trend · Jan–Apr 2026",
    commoditiesDeclining: "Grondstoffen dalen",
    threeMonthTrend: "3-maands trend",
    macroTitle: "Macro-economische Intelligence",
    macroSubtitle: "Impact op STAS & Onze Klanten",
    transportTitle: "Transport & Aanhanger Intelligence",
    transportSubtitle: "Impact op STAS & Onze Klanten",
    voiceTitle: "Stem van de Klant",
    voiceSubtitle: "Wat de markt over ons zegt",
    allSources: "Alle bronnen",
    country: "Land",
    brand: "Merk",
    allCountries: "Alle landen",
    allBrands: "Alle merken",
    forStas: "Voor STAS",
    likeBtn: "Relevant",
    skipBtn: "Overslaan",
    likedBtn: "Gemarkeerd",
    skippedBtn: "Overgeslagen",
    readMore: "Lees meer",
    stasRelevance: "STAS Relevantie",
    interactions: "interacties",
    positive: "Positief",
    negative: "Negatief",
    neutral: "Neutraal",
    noArticles: "Geen artikelen gevonden voor dit filter.",
    noPosts: "Geen berichten gevonden voor deze filters.",
    footerConfidential: "STAS Dagelijkse Intelligence · Strikt Vertrouwelijk",
  },
  en: {
    daily: "Daily",
    intelligence: "Intelligence",
    signals: "Signals",
    rated: "Rated",
    confidential: "Strictly Confidential",
    johnsTitle: "John's Morning Briefing",
    johnsSubtitle: "The 3 things you must act on today",
    critical: "Critical",
    high: "High",
    medium: "Medium",
    macro: "Macro",
    transport: "Transport",
    voice: "Market",
    marketTitle: "Market Prices",
    marketSubtitle: "3-Month Trend · Jan–Apr 2026",
    commoditiesDeclining: "Commodities declining",
    threeMonthTrend: "3-Month Trend",
    macroTitle: "Macro Economic Intelligence",
    macroSubtitle: "Impact on STAS & Our Customers",
    transportTitle: "Transport & Trailer Intelligence",
    transportSubtitle: "Impact on STAS & Our Customers",
    voiceTitle: "Voice of the Customer",
    voiceSubtitle: "What the market is saying",
    allSources: "All Sources",
    country: "Country",
    brand: "Brand",
    allCountries: "All Countries",
    allBrands: "All Brands",
    forStas: "For STAS",
    likeBtn: "Relevant",
    skipBtn: "Skip",
    likedBtn: "Marked",
    skippedBtn: "Skipped",
    readMore: "Read more",
    stasRelevance: "STAS Relevance",
    interactions: "interactions",
    positive: "Positive",
    negative: "Negative",
    neutral: "Neutral",
    noArticles: "No articles found for this filter.",
    noPosts: "No posts found for these filters.",
    footerConfidential: "STAS Daily Intelligence · Strictly Confidential",
  },
  de: {
    daily: "Täglich",
    intelligence: "Intelligence",
    signals: "Signale",
    rated: "Bewertet",
    confidential: "Streng Vertraulich",
    johnsTitle: "Johns Morgenbriefing",
    johnsSubtitle: "Die 3 Dinge, auf die Sie heute handeln müssen",
    critical: "Kritisch",
    high: "Hoch",
    medium: "Mittel",
    macro: "Makro",
    transport: "Transport",
    voice: "Markt",
    marketTitle: "Marktpreise",
    marketSubtitle: "3-Monats-Trend · Jan–Apr 2026",
    commoditiesDeclining: "Rohstoffe fallen",
    threeMonthTrend: "3-Monats-Trend",
    macroTitle: "Makroökonomische Intelligence",
    macroSubtitle: "Auswirkungen auf STAS & Unsere Kunden",
    transportTitle: "Transport & Anhänger Intelligence",
    transportSubtitle: "Auswirkungen auf STAS & Unsere Kunden",
    voiceTitle: "Stimme des Kunden",
    voiceSubtitle: "Was der Markt über uns sagt",
    allSources: "Alle Quellen",
    country: "Land",
    brand: "Marke",
    allCountries: "Alle Länder",
    allBrands: "Alle Marken",
    forStas: "Für STAS",
    likeBtn: "Relevant",
    skipBtn: "Überspringen",
    likedBtn: "Markiert",
    skippedBtn: "Übersprungen",
    readMore: "Mehr lesen",
    stasRelevance: "STAS-Relevanz",
    interactions: "Interaktionen",
    positive: "Positiv",
    negative: "Negativ",
    neutral: "Neutral",
    noArticles: "Keine Artikel für diesen Filter gefunden.",
    noPosts: "Keine Beiträge für diese Filter gefunden.",
    footerConfidential: "STAS Tägliche Intelligence · Streng Vertraulich",
  },
  fr: {
    daily: "Quotidien",
    intelligence: "Intelligence",
    signals: "Signaux",
    rated: "Évalué",
    confidential: "Strictement Confidentiel",
    johnsTitle: "Briefing Matinal de John",
    johnsSubtitle: "Les 3 choses sur lesquelles vous devez agir aujourd'hui",
    critical: "Critique",
    high: "Élevé",
    medium: "Moyen",
    macro: "Macro",
    transport: "Transport",
    voice: "Marché",
    marketTitle: "Prix du Marché",
    marketSubtitle: "Tendance 3 mois · Jan–Avr 2026",
    commoditiesDeclining: "Matières premières en baisse",
    threeMonthTrend: "Tendance 3 mois",
    macroTitle: "Intelligence Macroéconomique",
    macroSubtitle: "Impact sur STAS & Nos Clients",
    transportTitle: "Intelligence Transport & Remorque",
    transportSubtitle: "Impact sur STAS & Nos Clients",
    voiceTitle: "Voix du Client",
    voiceSubtitle: "Ce que dit le marché sur nous",
    allSources: "Toutes sources",
    country: "Pays",
    brand: "Marque",
    allCountries: "Tous pays",
    allBrands: "Toutes marques",
    forStas: "Pour STAS",
    likeBtn: "Pertinent",
    skipBtn: "Passer",
    likedBtn: "Marqué",
    skippedBtn: "Passé",
    readMore: "Lire plus",
    stasRelevance: "Pertinence STAS",
    interactions: "interactions",
    positive: "Positif",
    negative: "Négatif",
    neutral: "Neutre",
    noArticles: "Aucun article trouvé pour ce filtre.",
    noPosts: "Aucun message trouvé pour ces filtres.",
    footerConfidential: "STAS Intelligence Quotidien · Strictement Confidentiel",
  },
};

export function t(lang: Lang): Translations {
  return translations[lang];
}
