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
  publishedOn: string;

  // Voice card
  stasRelevance: string;
  interactions: string;
  salesApproach: string;
  viewPost: string;
  transporterVoice: string;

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
    johnsTitle: "STAS Dagelijkse Briefing",
    johnsSubtitle: "3 signalen om je dag mee te starten",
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
    macroSubtitle: "Structurele trends & directe impact op STAS",
    transportTitle: "Transport & Aanhanger Intelligence",
    transportSubtitle: "Marktontwikkelingen & concurrentiebeweging",
    voiceTitle: "Stem van de Dag",
    voiceSubtitle: "Wat leeft er bij onze transporteur vandaag?",
    allSources: "Alle bronnen",
    country: "Land",
    brand: "Merk",
    allCountries: "Alle landen",
    allBrands: "Alle merken",
    forStas: "Impact voor STAS",
    likeBtn: "Relevant",
    skipBtn: "Overslaan",
    likedBtn: "Gemarkeerd",
    skippedBtn: "Overgeslagen",
    readMore: "Lees meer",
    publishedOn: "Gepubliceerd",
    stasRelevance: "Klantenperspectief",
    interactions: "interacties",
    salesApproach: "Sales & Marketing aanpak",
    viewPost: "Bekijk bericht",
    transporterVoice: "Wat zegt de transporteur?",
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
    johnsTitle: "STAS Daily Briefing",
    johnsSubtitle: "3 signals to start your day with",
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
    macroSubtitle: "Structural trends & direct impact on STAS",
    transportTitle: "Transport & Trailer Intelligence",
    transportSubtitle: "Market developments & competitive movements",
    voiceTitle: "Voice of the Day",
    voiceSubtitle: "What is on our transporter's mind today?",
    allSources: "All Sources",
    country: "Country",
    brand: "Brand",
    allCountries: "All Countries",
    allBrands: "All Brands",
    forStas: "Impact for STAS",
    likeBtn: "Relevant",
    skipBtn: "Skip",
    likedBtn: "Marked",
    skippedBtn: "Skipped",
    readMore: "Read more",
    publishedOn: "Published",
    stasRelevance: "Customer Perspective",
    interactions: "interactions",
    salesApproach: "Sales & Marketing Approach",
    viewPost: "View post",
    transporterVoice: "What does the transporter say?",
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
    johnsTitle: "STAS Tägliches Briefing",
    johnsSubtitle: "3 Signale, mit denen Sie Ihren Tag starten",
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
    macroSubtitle: "Strukturelle Trends & direkte Auswirkungen auf STAS",
    transportTitle: "Transport & Anhänger Intelligence",
    transportSubtitle: "Marktentwicklungen & Wettbewerbsbewegungen",
    voiceTitle: "Stimme des Tages",
    voiceSubtitle: "Was beschäftigt unsere Transporteure heute?",
    allSources: "Alle Quellen",
    country: "Land",
    brand: "Marke",
    allCountries: "Alle Länder",
    allBrands: "Alle Marken",
    forStas: "Auswirkungen auf STAS",
    likeBtn: "Relevant",
    skipBtn: "Überspringen",
    likedBtn: "Markiert",
    skippedBtn: "Übersprungen",
    readMore: "Mehr lesen",
    publishedOn: "Veröffentlicht",
    stasRelevance: "Kundenperspektive",
    interactions: "Interaktionen",
    salesApproach: "Vertriebs- & Marketingansatz",
    viewPost: "Beitrag ansehen",
    transporterVoice: "Was sagt der Transporteur?",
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
    johnsTitle: "Briefing Quotidien STAS",
    johnsSubtitle: "3 signaux pour démarrer votre journée",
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
    macroSubtitle: "Tendances structurelles & impact direct sur STAS",
    transportTitle: "Intelligence Transport & Remorque",
    transportSubtitle: "Évolutions du marché & mouvements concurrentiels",
    voiceTitle: "Voix du Jour",
    voiceSubtitle: "Qu'est-ce qui préoccupe nos transporteurs aujourd'hui?",
    allSources: "Toutes sources",
    country: "Pays",
    brand: "Marque",
    allCountries: "Tous pays",
    allBrands: "Toutes marques",
    forStas: "Impact pour STAS",
    likeBtn: "Pertinent",
    skipBtn: "Passer",
    likedBtn: "Marqué",
    skippedBtn: "Passé",
    readMore: "Lire plus",
    publishedOn: "Publié le",
    stasRelevance: "Perspective client",
    interactions: "interactions",
    salesApproach: "Approche commerciale & marketing",
    viewPost: "Voir le post",
    transporterVoice: "Que dit le transporteur?",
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
