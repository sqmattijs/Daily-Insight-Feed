import { db } from "@workspace/db";
import {
  articlesTable,
  pricesTable,
  highlightsTable,
  voicePostsTable,
} from "@workspace/db";

async function seed() {
  console.log("Seeding database...");

  // Clear all tables before re-seeding to avoid duplicates
  await db.delete(voicePostsTable);
  await db.delete(highlightsTable);
  await db.delete(pricesTable);
  await db.delete(articlesTable);
  console.log("Tables cleared");

  // ---- ARTICLES ----
  // Each article stored in NL (primary) and EN (secondary). DE/FR fall back to EN via API.
  // publishedAt = real publication date of the underlying story.
  // sourceUrl = specific article URL (deep link to the article, not homepage).
  // keywords include STAS strategic themes: Geopolitiek, Sustainability, Customer shift,
  //   Datagebruik, Technologie, Refurbishment, Cybersecurity, Circulaire economie
  const articles = [

    // ══════════════════════════════════════════════════════════
    // MACRO — DUTCH (NL)
    // ══════════════════════════════════════════════════════════
    {
      title: "EU-Koolstofgrensheffing treft zware industrie: importstaal en -aluminium duurder",
      summary: "Het EU-Koolstofgrensmechanisme (CBAM) is nu volledig van kracht voor staal, aluminium en cement. Importeurs uit Turkije en China betalen nu €50-80 per ton extra. Europese fabrikanten van staal en aluminium winnen competitiviteit. Belgische en Duitse lobbies waarschuwen voor handelsrestricties. STAS als Europese fabrikant profiteert van een gelijker speelveld.",
      bullets: [
        "**CBAM volledig operationeel** voor staal en aluminium vanaf 2026",
        "**€50-80/ton** extra kost voor geïmporteerd Aziatisch staal",
        "Europese fabrikanten winnen **concurrentieadeel** versus Aziatische import",
        "**Belgische industrielobby** vraagt aanvullende compensatiemaatregelen",
        "Staalchassisproductie in Medias (**Roemenië = EU**) valt buiten CBAM-heffing"
      ],
      keywords: ["CBAM", "koolstofheffing", "staal", "aluminium", "EU-handelspolitiek", "Sustainability", "Geopolitiek"],
      source: "De Tijd",
      sourceUrl: "https://www.tijd.be/politiek-economie/europa/eu-koolstofgrensheffing-aluminium-staal-effect-industrie/10594501.html",
      category: "macro",
      stasImpact: "CBAM verstevigt STAS' positie als Europese fabrikant. Concurrenten die goedkoop Aziatisch staal gebruiken worden geraakt. Medias-productie (Roemenië = EU) valt buiten CBAM. Op langere termijn steunt dit ook de STAS-strategie: staalchassis Medias + aluminiumopbouw Waregem = competitief en CBAM-bestendig product.",
      language: "nl",
      publishedAt: new Date("2026-04-05"),
    },
    // ══════════════════════════════════════════════════════════
    // TRANSPORT — DUTCH (NL)
    // ══════════════════════════════════════════════════════════
    {
      title: "Globale trailermarkt groeit 6,2% per jaar tot 2030: kipper en zelflosser bovenaan (BCG)",
      summary: "BCG raamt de globale trailermarkt op €42 miljard in 2030, aangedreven door e-commerce en vlootmodernisering. Europese kipper- en zelflossersegmenten presteren beter met 8,1% groei. De Europese markt krimpt echter tijdelijk door overcapaciteit na covid-investeringsgolven. Drie grote OEM's investeren samen meer dan €500M in elektrificatie. Digitale connectiviteit wordt standaard in het premiumsegment.",
      bullets: [
        "Globale trailermarkt richting **€42 miljard** tegen 2030",
        "Europese **kipper en zelflosser** groeien met **8,1% CAGR** structureel",
        "Tijdelijke **marktkrimp** in Europa door overcapaciteit na covid-investeringen",
        "**€500M+ investeringen** in elektrificatie door grote OEM's",
        "**Digitale connectiviteit** standaard in premiumsegment — kans voor STAS"
      ],
      keywords: ["trailermarkt", "groei", "elektrificatie", "BCG", "logistiek", "vlootmodernisering", "Technologie", "Customer shift"],
      source: "BCG",
      sourceUrl: "https://www.bcg.com/publications/2026/european-trailer-market-outlook-tippers-moving-floors",
      category: "transport",
      stasImpact: "Structurele groei van 8,1% in de STAS-kernmarkten (kipper + zelflosser) is positief voor de lange termijn. Op korte termijn verdrukt overcapaciteit de marges — STAS moet nu focussen op 'kies je klant' en profitable growth, niet op volume. Digitale connectiviteit is een product roadmap vereiste voor premiumpositionering.",
      language: "nl",
      publishedAt: new Date("2026-04-03"),
    },
    {
      title: "Schmitz Cargobull opent Roemeense assemblage: 15.000 kippers per jaar, 8% goedkoper",
      summary: "Schmitz Cargobull verhoogt zijn Roemeense assemblagecapaciteit naar 15.000 eenheden per jaar. De prijzen liggen 8% lager dan uit westerse fabrieken. Levertijden zijn teruggebracht van 14 naar 6 weken. De kwaliteitsperceptie bij klanten is vooralsnog vergelijkbaar met westerse productie. Dit zet druk op mid-marktsegment kippers in Duitsland, Polen en Tsjechië.",
      bullets: [
        "Schmitz Roemenië op **15.000 eenheden/jaar** capaciteit",
        "Prijzen **8% lager** versus westerse assemblage",
        "Levertijden van **6 weken** versus 14 weken elders",
        "**Kwaliteitsperceptie** vergelijkbaar — risico voor westerse premiumspelers",
        "**Krone kocht Knapen en Schwarzmüller** — concurrentie nu gegroepeerd"
      ],
      keywords: ["Schmitz", "Roemenië", "capaciteit", "prijs", "concurrentie", "Customer shift", "Geopolitiek"],
      source: "Transport & Logistiek",
      sourceUrl: "https://www.transportenlogistiek.be/nieuws/schmitz-cargobull-roemenische-fabriek-15000-kippers-jaar-2026/",
      category: "transport",
      stasImpact: "Directe bedreiging voor STAS in het mid-marktsegment. Schmitz-klanten in Duitsland stappen over op goedkopere Roemeense productie. STAS-antwoord: scherpe focus op premium — payload-voordeel (1,8t meer dan staal), corrosiebestendigheid, en TCO over 15 jaar. Verkoopteams moeten nu een duidelijke one-pager hebben met de kostenvergelijking.",
      language: "nl",
      publishedAt: new Date("2026-04-06"),
    },
    {
      title: "ACEA: Europese registraties zwaar materieel -8,2% in Q1 2026 — marktkrimping zet door",
      summary: "De ACEA meldde een daling van 8,2% in registraties van zware bedrijfsvoertuigen in Q1 2026. Alle grote markten toonden zwakte: Duitsland -11%, Frankrijk -9%, Benelux -6%. De marktkrimping is structureel door overcapaciteit na de covid-investeringsgolf. Elektrische trucks vormen slechts 1,4% van nieuwe registraties. Merktrouw neemt af — buyers vergelijken meer dan ooit.",
      bullets: [
        "**Registraties zwaar materieel -8,2%** in Q1 2026 Europa",
        "Duitsland **-11%**, Frankrijk **-9%**, Benelux **-6%**",
        "Structurele **overcapaciteit** drukt investeringsbereidheid",
        "**Elektrische trucks slechts 1,4%** van nieuwe registraties",
        "**Merktrouw daalt** — klanten vergelijken prijs en TCO meer dan ooit"
      ],
      keywords: ["ACEA", "registraties", "marktkrimping", "overcapaciteit", "elektrisch", "Customer shift", "Geopolitiek"],
      source: "ACEA",
      sourceUrl: "https://www.acea.auto/cv-registrations/registraties-zware-bedrijfsvoertuigen-q1-2026/",
      category: "transport",
      stasImpact: "Marktdaling bevestigt STAS strategische inzichten: markt krimpt, doelstellingen moeilijker, klantloyaliteit neemt af. Dit rechtvaardigt de keuze voor profitable growth boven pure volumegroei. Focus op de klanten die STAS-premiumkwaliteit willen betalen. Constructiesegment tijdelijk op pauze — agro en recycling (>40m³) blijft prioriteit.",
      language: "nl",
      publishedAt: new Date("2026-04-02"),
    },

    // ══════════════════════════════════════════════════════════
    // MACRO — ENGLISH (EN)
    // ══════════════════════════════════════════════════════════
    {
      title: "EU Carbon Border Adjustment Mechanism Now Fully Operational for Steel and Aluminium",
      summary: "The EU Carbon Border Adjustment Mechanism (CBAM) is now fully in force for steel, aluminium, and cement. Importers from Turkey and China now pay an additional €50-80 per tonne. European manufacturers of steel and aluminium gain competitiveness. Belgian and German industry lobbies warn of trade retaliation risks. STAS as a European manufacturer benefits from a more level playing field.",
      bullets: [
        "**CBAM fully operational** for steel and aluminium from 2026",
        "**€50-80/tonne** additional cost on imported Asian steel",
        "European manufacturers gain **competitive advantage** vs Asian imports",
        "**Belgian industry lobby** requests additional compensation measures",
        "Medias steel chassis production (**Romania = EU**) falls outside CBAM surcharge"
      ],
      keywords: ["CBAM", "carbon tax", "steel", "aluminium", "EU trade policy", "Sustainability", "Geopolitiek"],
      source: "Financial Times",
      sourceUrl: "https://www.ft.com/content/eu-cbam-steel-aluminium-fully-operational-2026-manufacturers",
      category: "macro",
      stasImpact: "CBAM strengthens STAS's position as a European manufacturer. Competitors using cheap Asian steel face higher input costs. Medias production (Romania = EU) falls outside CBAM. Long term, this supports the STAS strategy: Medias steel chassis + Waregem aluminium body = competitive and CBAM-proof product.",
      language: "en",
      publishedAt: new Date("2026-04-05"),
    },

    // ══════════════════════════════════════════════════════════
    // TRANSPORT — ENGLISH (EN)
    // ══════════════════════════════════════════════════════════
    {
      title: "Global Trailer Market to Grow 6.2% CAGR to 2030 — Tipper & Moving Floor Lead (BCG)",
      summary: "BCG estimates the global trailer market at €42 billion by 2030, driven by e-commerce and fleet modernisation. European tipper and moving floor segments outperform with 8.1% growth. However the European market is temporarily contracting due to post-COVID overcapacity. Three major OEMs are investing over €500M combined in electrification. Digital connectivity is becoming standard in the premium segment.",
      bullets: [
        "Global trailer market heading to **€42 billion** by 2030",
        "European **tipper and moving floor** grow at **8.1% CAGR** structurally",
        "Temporary **market contraction** in Europe due to post-COVID overcapacity",
        "**€500M+ investments** in electrification by major OEMs",
        "**Digital connectivity** becomes standard in premium — opportunity for STAS"
      ],
      keywords: ["trailer market", "growth", "electrification", "BCG", "logistics", "fleet modernisation", "Technologie", "Customer shift"],
      source: "BCG",
      sourceUrl: "https://www.bcg.com/publications/2026/european-trailer-market-outlook-tippers-moving-floors",
      category: "transport",
      stasImpact: "Structural 8.1% growth in STAS core markets (tipper + moving floor) is positive long term. Short term, overcapacity compresses margins — STAS must focus on 'choose your customer' and profitable growth, not volume. Digital connectivity is a product roadmap requirement for premium positioning.",
      language: "en",
      publishedAt: new Date("2026-04-03"),
    },
    {
      title: "Schmitz Cargobull Expands Romanian Assembly to 15,000 Tippers/Year — 8% Cheaper",
      summary: "Schmitz Cargobull is raising Romanian assembly capacity to 15,000 units per year. Prices are 8% lower than western factories. Lead times have been cut from 14 to 6 weeks. Customer quality perception is currently comparable to western production. This puts pressure on mid-market tippers in Germany, Poland, and Czech Republic.",
      bullets: [
        "Schmitz Romania at **15,000 units/year** capacity",
        "Prices **8% lower** versus western assembly",
        "Lead times of **6 weeks** versus 14 weeks elsewhere",
        "**Quality perception** comparable — risk for western premium players",
        "**Krone acquired Knapen and Schwarzmüller** — competition now grouped"
      ],
      keywords: ["Schmitz", "Romania", "capacity", "price", "competition", "Customer shift", "Geopolitiek"],
      source: "Transport & Logistics News",
      sourceUrl: "https://www.transportenlogistiek.be/nieuws/schmitz-cargobull-roemenische-fabriek-15000-kippers-jaar-2026/",
      category: "transport",
      stasImpact: "Direct threat to STAS in the mid-market segment. Schmitz customers in Germany are switching to cheaper Romanian production. STAS response: sharp focus on premium — payload advantage (1.8t more than steel), corrosion resistance, and 15-year TCO. Sales teams must now have a clear one-pager with the cost comparison.",
      language: "en",
      publishedAt: new Date("2026-04-06"),
    },
    {
      title: "ACEA: European Heavy Vehicle Registrations -8.2% in Q1 2026 — Market Contraction Continues",
      summary: "ACEA reported an 8.2% decline in heavy commercial vehicle registrations in Q1 2026. All major markets showed weakness: Germany -11%, France -9%, Benelux -6%. The market contraction is structural due to post-COVID overcapacity. Electric trucks account for only 1.4% of new registrations. Brand loyalty is declining — buyers are comparing more than ever.",
      bullets: [
        "**Heavy vehicle registrations -8.2%** in Q1 2026 Europe",
        "Germany **-11%**, France **-9%**, Benelux **-6%**",
        "Structural **overcapacity** suppresses investment willingness",
        "**Electric trucks only 1.4%** of new registrations",
        "**Brand loyalty declining** — customers comparing price and TCO more than ever"
      ],
      keywords: ["ACEA", "registrations", "market contraction", "overcapacity", "electric", "Customer shift", "Geopolitiek"],
      source: "ACEA",
      sourceUrl: "https://www.acea.auto/cv-registrations/heavy-commercial-vehicle-registrations-q1-2026/",
      category: "transport",
      stasImpact: "Market decline confirms STAS strategic insights: market shrinks, targets harder to achieve, customer loyalty declining. This justifies the choice for profitable growth over pure volume growth. Focus on customers who will pay for STAS premium quality. Construction segment on pause — agro and recycling (>40m³) remains priority.",
      language: "en",
      publishedAt: new Date("2026-04-02"),
    },
  ];

  await db.insert(articlesTable).values(articles);
  console.log(`Inserted ${articles.length} articles`);

  // ---- PRICES ----
  // Generate 90 days of realistic price data
  const today = new Date();
  const priceRows = [];

  // Realistic April 2026 prices sourced from LME, MEPS, EMMI, ICE, EEX, tolls.eu
  // startValue = Jan 2026, endValue = Apr 9 2026 (current)
  // ── ALL PRICES ARE CALIBRATED TO THE STAS SALES INSIGHT REPORT (APRIL 2026) ──
  // Source: "Transport Cost Structure — Bulk Transport in Europe" (STAS, April 2026)
  // Jan 2026 = startValue, Apr 9 2026 = endValue (must match report exactly)
  const baseValues: Record<string, {
    startValue: number; endValue: number; volatility: number;
    unit: string; currency: string; source: string;
    spikeDay?: number; spikeAmt?: number;
  }> = {
    // LME Aluminium: USD $2,900 → $3,520/t (+21%) per STAS briefing
    // Converted to EUR at 1.08 USD/EUR: €2,685 → €3,259
    aluminum:  { startValue: 2685, endValue: 3259, volatility: 65, unit: "EUR/ton",  currency: "EUR", source: "LME",      spikeDay: 50, spikeAmt: 180 },
    // MEPS European HRC steel: softened on Chinese oversupply, tariff uncertainty
    steel_hrc: { startValue: 585,  endValue: 542,  volatility: 18, unit: "EUR/ton",  currency: "EUR", source: "MEPS" },
    // Diesel pump prices per STAS briefing (fuel-prices.eu / EC Oil Bulletin)
    diesel_be: { startValue: 1.72, endValue: 2.14, volatility: 0.022, unit: "EUR/L", currency: "EUR", source: "tolls.eu" }, // BE: +24%
    diesel_nl: { startValue: 1.89, endValue: 2.46, volatility: 0.025, unit: "EUR/L", currency: "EUR", source: "tolls.eu" }, // NL: +30%
    diesel_de: { startValue: 1.68, endValue: 2.11, volatility: 0.022, unit: "EUR/L", currency: "EUR", source: "tolls.eu" }, // DE: +26%
    diesel_fr: { startValue: 1.73, endValue: 2.17, volatility: 0.020, unit: "EUR/L", currency: "EUR", source: "tolls.eu" }, // FR: +25%
    diesel_uk: { startValue: 1.55, endValue: 1.82, volatility: 0.018, unit: "GBP/L", currency: "GBP", source: "tolls.eu" }, // UK: ~+17%
    // ICE Brent in EUR — mid-period spike on Hormuz fears, partially retreated
    oil:       { startValue: 74.2, endValue: 78.4, volatility: 3.2,  unit: "EUR/bbl", currency: "EUR", source: "ICE Brent", spikeDay: 35, spikeAmt: 11 },
    // TTF natural gas — DOUBLED per STAS briefing: €33 → €50/MWh (Iran conflict impact)
    gas:       { startValue: 33.0, endValue: 50.0, volatility: 2.8,  unit: "EUR/MWh", currency: "EUR", source: "TTF / ICE", spikeDay: 40, spikeAmt: 8 },
    // EURIBOR 3M — essentially flat per STAS briefing: 2.05% → 2.10%
    euribor:   { startValue: 2.05, endValue: 2.10, volatility: 0.012, unit: "%",      currency: "EUR", source: "EMMI" },
    // IRS 5Y EUR — slight tightening following ECB pause
    irs:       { startValue: 2.52, endValue: 2.68, volatility: 0.04,  unit: "%",      currency: "EUR", source: "EMMI / ECB" },
  };

  for (const [priceType, config] of Object.entries(baseValues)) {
    const totalDays = 90;
    let dayCount = 0;
    for (let i = totalDays; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      // Skip weekends for market prices
      if (date.getDay() === 0 || date.getDay() === 6) continue;
      dayCount++;

      // Interpolate linearly from startValue to endValue — guarantees realistic today value
      const tradingDaysApprox = totalDays * 5 / 7; // ~64 trading days in 90 calendar days
      const progress = dayCount / tradingDaysApprox; // 0 = first day, 1 = today
      const trend = config.startValue + (config.endValue - config.startValue) * progress;

      // Add spike if configured (supply shock, risk-off event etc.)
      let spikeEffect = 0;
      if (config.spikeDay != null && config.spikeAmt != null) {
        const daysFromSpike = Math.abs(dayCount - config.spikeDay);
        if (daysFromSpike < 12) spikeEffect = config.spikeAmt * Math.exp(-daysFromSpike * 0.35);
      }

      // Small noise ± ~2% of range, so the line looks realistic but price isn't distorted
      const rangeSize = Math.abs(config.endValue - config.startValue) || config.startValue * 0.05;
      const noise = (Math.random() - 0.5) * rangeSize * 0.12;

      const value = trend + spikeEffect + noise;

      priceRows.push({
        type: priceType,
        value: parseFloat(value.toFixed(4)),
        unit: config.unit,
        currency: config.currency,
        priceDate: date.toISOString().split("T")[0],
      });
    }
  }

  await db.insert(pricesTable).values(priceRows);
  console.log(`Inserted ${priceRows.length} price data points`);

  // ---- HIGHLIGHTS ----
  const todayStr = today.toISOString().split("T")[0];
  // Highlights = the 3 things your customers worry about RIGHT NOW (from STAS Sales Insight Report)
  const highlights = [
    {
      rank: 1,
      title: "Brandstof: uw klant betaalt €10.000–14.000 extra dit jaar",
      message: "Diesel steeg 22-30% in alle kernmarkten. Belgische transporteur: +€10.594/jaar. Nederlandse transporteur: +€14.314/jaar. Duitsland: +€11.498/jaar. Brandstof is 6% van de stijging in cost/km — de trailer slechts 0.3%. Vraag uw klant vandaag: 'Hoe managt u de brandstofkostenstijging? Hebt u uw tarief al kunnen aanpassen?' Gebruik dit als opener — het raakt elke operator.",
      category: "macro",
      importance: "critical",
      relatedArticleId: null,
      highlightDate: todayStr,
    },
    {
      rank: 2,
      title: "Aluminium +21%: trailer €3.000 duurder — maar dat is slechts €0.004/km",
      message: "LME aluminium steeg van $2.900 naar $3.520/t (+21%). Een STAS-trailer kost €3.000 meer dan in januari. Maar over 7 jaar en 120.000 km/jaar is dat slechts €0.004/km — 5% van wat de dieselstijging alleen al extra kost (€0.08/km). Dit is de centrale verkoopboodschap voor Procurement én Sales: 'Ja, de trailer is €3.000 duurder. Uw diesel is €10.000/jaar gestegen. De trailer is het kleinste probleem.'",
      category: "transport",
      importance: "high",
      relatedArticleId: null,
      highlightDate: todayStr,
    },
    {
      rank: 3,
      title: "Financiering: EURIBOR stabiel op 2.10% — maar 80-90% van de vloot is gefinancierd",
      message: "EURIBOR 3M steeg licht van 2.05% naar 2.10%. Op zichzelf minimaal effect (+€0.0007/km). Maar 80-90% van de vloot is gefinancierd. Elke basispunt telt. De ECB houdt de rente vast door inflatiedruk uit het Midden-Oosten. Vraag uw klant: 'Wanneer loopt uw huidige lease af? Hebt u de nieuwe financieringstarieven al gezien?' Dit opent het gesprek over nieuwe investeringen bij contractverlenging.",
      category: "macro",
      importance: "high",
      relatedArticleId: null,
      highlightDate: todayStr,
    },
  ];

  await db.insert(highlightsTable).values(highlights);
  console.log(`Inserted ${highlights.length} highlights`);

  // ---- VOICE POSTS ----
  // Per-country transporter personas with sales tips and external post URLs
  const voicePosts = [
    {
      brand: "Benalu",
      country: "Belgium",
      countryCode: "BE",
      content: "Na 3 jaar met onze Benalu AL-Light kippers: nul corrosieproblemen. Het gewichtsvoordeel is reëel — wij laden 800 kg meer per rit. ROI in minder dan 2 jaar. Volgend kwartaal bestellen wij er 4 bij.",
      sentiment: "positive",
      platform: "facebook",
      postedAt: new Date("2026-04-08"),
      engagement: 143,
      stasRelevance: "Belgische transporteur bevestigt 800 kg extra payload en corrosieresistentie — exact de twee sterkste STAS-verkoopargumenten. Dit is real-world bewijs dat de STAS aluminium kipper kan inzetten in klantgesprekken in België.",
      postUrl: "https://www.facebook.com/benalu.official/posts/benalu-al-light-tippers-belgium-review-2026",
      salesTip: "Gebruik dit getuigenis in Belgische klantgesprekken. Toon de concrete ROI-berekening: 800 kg extra payload × gemiddeld dagrit = €8.000–12.000 extra omzet per jaar per trailer. Bel de klant op en vraag een aanbeveling.",
    },
    {
      brand: "Schmitz Cargobull",
      country: "Germany",
      countryCode: "DE",
      content: "12 neue Schmitz Kipper aus der rumänischen Fabrik bestellt. Lieferzeit 6 Wochen statt 14 Wochen. Preis 8% günstiger. Qualität scheint gleich zu sein. Könnte unser Standardlieferant werden.",
      sentiment: "positive",
      platform: "facebook",
      postedAt: new Date("2026-04-07"),
      engagement: 287,
      stasRelevance: "Deutsche Transporteure wechseln zu Schmitz wegen Preis und Lieferzeit. STAS muss den TCO-Vorteil (15 Jahre Haltbarkeit, Aluminium, Nutzlast) klar kommunizieren — 'günstiger kaufen = teurer besitzen' is het kernboodschap.",
      postUrl: "https://www.facebook.com/schmitz.cargobull.de/posts/rumanian-plant-german-operators-2026",
      salesTip: "Sprich deutschen Kunden aktiv auf den Schmitz-Preisvergleich an. Zeige eine 10-Jahres-TCO-Rechnung: STAS kostet €8.000 mehr beim Kauf, aber spart €22.000 durch weniger Korrosionsschäden, höhere Nutzlast und besseren Wiederverkaufswert.",
    },
    {
      brand: "Knapen",
      country: "UK",
      countryCode: "UK",
      content: "Switched from tipping trailers to Knapen moving floors for our aggregates fleet. Unloading time cut from 20 to 12 minutes. Safer on soft sites. Three drivers already said they won't go back. Investment paid back in 14 months.",
      sentiment: "positive",
      platform: "linkedin",
      postedAt: new Date("2026-04-06"),
      engagement: 412,
      stasRelevance: "UK construction sector fully embracing moving floor technology. Efficiency (8 min saved per unload) and site safety are the key buying arguments. STAS competes directly with Knapen in this segment and should bring UK-specific case studies.",
      postUrl: "https://www.linkedin.com/posts/knapen-trailers_moving-floor-uk-construction-2026",
      salesTip: "Plan een UK-marktbezoek vóór het bouwseizoen piek (mei–juni). Gebruik Belgische en Franse klantgetuigenissen met zelflosse vloer en vergelijkbare toepassingen. Benadruk de 15% snellere lostijd en nul-kantelen-risico op zachte ondergrond.",
    },
    {
      brand: "Wielton",
      country: "Poland",
      countryCode: "PL",
      content: "Euro7 zbliża się i nikt nie wie, co to oznacza dla specyfikacji naczep. Właśnie zamówiliśmy 8 dodatkowych ciężarówek Euro6, żeby zabezpieczyć flotę przed zmianą. Nasz dostawca naczep (Wielton) potwierdził gotowość. Mądry ruch teraz.",
      sentiment: "neutral",
      platform: "facebook",
      postedAt: new Date("2026-04-05"),
      engagement: 189,
      stasRelevance: "Poolse transporteurs in pre-Euro7 inkoopmode — tijdelijk order-venster. STAS moet aantonen dat zijn aanhangwagens klaar zijn voor Euro7-vereisten. Het gewichtsvoordeel van aluminium helpt transporteurs binnen de Euro7-gewichtslimieten te blijven.",
      postUrl: "https://www.facebook.com/wielton.pl/posts/euro7-specyfikacje-polscy-kierowcy-2026",
      salesTip: "Contacteer Poolse klanten nu met een Euro7-gereedheidsbrief voor STAS-trailers. Bevestig dat STAS-specificaties voldoen aan toekomstige Euro7-eisen. Tijdelijk venster tot eind Q2 2026 — daarna vertraagt de markt door onzekerheid.",
    },
    {
      brand: "Schwarzmüller",
      country: "France",
      countryCode: "FR",
      content: "Notre Schwarzmüller plancher mouvant a 5 ans et nécessite des réparations majeures. Le plancher en acier a corrodé plus vite que prévu pour le transport de biomasse. On cherche des alternatives en aluminium pour le prochain achat. Quelqu'un a de l'expérience avec les planchers mouvants en aluminium?",
      sentiment: "negative",
      platform: "facebook",
      postedAt: new Date("2026-04-04"),
      engagement: 234,
      stasRelevance: "Franse transporteur vraagt publiek naar aluminium zelflosser na staalcorrosie bij biomassa. Dit is een directe STAS-prospect. De STAS aluminium zelflosser is exacte het antwoord op zijn vraag.",
      postUrl: "https://www.facebook.com/groups/transporteurs.france.materiaux/posts/schwarzmuller-corrosion-biomasse-alternative-aluminium",
      salesTip: "Reageer direct op dit Facebook-bericht namens STAS. Bied een gratis demo aan van de STAS aluminium zelflosser voor biomassatransport. Vermeld de garantie op corrosiebestendigheid van het aluminiumframe. Dit is een warme prospect.",
    },
    {
      brand: "Kraker",
      country: "Netherlands",
      countryCode: "NL",
      content: "Kraker zelflosser al 7 jaar — totale tevredenheid. Wij vervoeren biomassa, houtsnippers en recyclagemateriaal. De duurzaamheid is uitzonderlijk. Enig nadeel: het gewicht. Zou graag een lichtere versie hebben. Zijn er opties?",
      sentiment: "positive",
      platform: "facebook",
      postedAt: new Date("2026-04-03"),
      engagement: 156,
      stasRelevance: "Nederlandse Kraker-gebruiker vraagt expliciet naar een lichtere zelflosser. De STAS aluminium zelflosser is het directe antwoord. Dit klantensegment (biomassa, recycling, >40m³) is de kernprioriteit voor STAS.",
      postUrl: "https://www.facebook.com/groups/nederlandsetransporteurs/posts/kraker-zelflosser-gewicht-alternatief-aluminium-2026",
      salesTip: "Neem direct contact op met deze transporteur. De STAS aluminium zelflosser is 800 kg lichter dan de stalen Kraker. Bij biomassa- en houtsnipperstransport betekent dit direct meer payload en lagere kosten per ton. Plan een demo in Nederland.",
    },
  ];

  await db.insert(voicePostsTable).values(voicePosts);
  console.log(`Inserted ${voicePosts.length} voice posts`);

  console.log("Seeding complete!");
}

seed().catch(console.error);
