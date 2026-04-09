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
  const articles = [
    // MACRO articles
    {
      title: "ECB Holds Rates Steady as Eurozone Inflation Cools to 2.3%",
      summary: "The European Central Bank maintained its benchmark interest rate at 4.25% following a second consecutive month of inflation decline. Eurozone CPI dropped to 2.3%, approaching the 2% target. ECB President Christine Lagarde signalled potential rate cuts in Q3 2025. Manufacturing PMI remained below 50, indicating contraction. Consumer spending held steady despite economic uncertainty.",
      bullets: [
        "**ECB rate** unchanged at **4.25%** — second consecutive hold",
        "**Inflation** dropped to **2.3%** approaching 2% target",
        "Rate cuts **potentially signalled** for Q3 2025",
        "Manufacturing **PMI below 50** — contraction territory",
        "**Consumer spending** resilient despite economic headwinds"
      ],
      keywords: ["ECB", "interest rates", "inflation", "eurozone", "monetary policy"],
      source: "Bloomberg",
      sourceUrl: "https://www.bloomberg.com/europe",
      category: "macro",
      stasImpact: "Lower interest rates will reduce financing costs for fleet buyers purchasing STAS trailers. This could accelerate order intake as transport companies will find equipment financing more attractive. Inflation below 3% also signals input cost stabilization for steel and aluminum procurement.",
      language: "en",
      publishedAt: new Date(),
    },
    {
      title: "EU Carbon Border Tax to Hit Heavy Industry from 2026",
      summary: "The EU Carbon Border Adjustment Mechanism (CBAM) will fully apply to steel, aluminum and cement imports from 2026. European manufacturers will gain competitive advantage over Asian competitors. Steel imports from Turkey and China face surcharges of €50-80 per tonne. Belgian and German industrial lobbies warn of retaliation risks. The measure aims to level the playing field for EU producers.",
      bullets: [
        "**CBAM** fully applies to **steel and aluminum** from 2026",
        "**€50-80/tonne** surcharge on Asian steel imports",
        "EU manufacturers gain **competitive advantage** vs Asia",
        "Belgian and German **lobbies** warn of trade retaliation",
        "Measure supports **European production** leveling playing field"
      ],
      keywords: ["CBAM", "carbon tax", "steel", "aluminum", "EU trade policy"],
      source: "De Tijd",
      sourceUrl: "https://www.tijd.be/",
      category: "macro",
      stasImpact: "CBAM will benefit STAS as a European manufacturer using locally sourced aluminum and steel. Import competition from lower-cost Asian trailer manufacturers will face higher cost barriers. This strengthens STAS's competitive position in European markets, particularly for customers prioritizing total cost of ownership.",
      language: "nl",
      publishedAt: new Date(Date.now() - 3600000),
    },
    {
      title: "Belgische overheid kondigt infrastructuurinvesteringen aan van €4.2 miljard",
      summary: "De Belgische federale regering trekt €4.2 miljard uit voor wegeninfrastructuur en multimodale logistieke hubs. De investeringen focussen op de E313 en E40 corridors. Aanleg van nieuwe logistieke zones nabij Antwerpen en Gent is gepland. Bijzondere aandacht voor wegenbehoud voor zwaar transport. De EU cofinanciert 35% via het Trans-European Transport Network (TEN-T).",
      bullets: [
        "**€4.2 miljard** voor **weginfrastructuur** en logistieke hubs",
        "Focus op **E313 en E40** corridors voor zwaar transport",
        "Nieuwe **logistieke zones** nabij Antwerpen en Gent",
        "**35% EU-cofinanciering** via TEN-T programma",
        "Verbeterde **wegeninfrastructuur** voor zwaar vrachttransport"
      ],
      keywords: ["infrastructuur", "logistiek", "wegeninfrastructuur", "Antwerpen", "TEN-T"],
      source: "VRT NWS",
      sourceUrl: "https://www.vrt.be/vrtnws/nl/",
      category: "macro",
      stasImpact: "Verhoogde investeringen in weginfrastructuur stimuleren de vraag naar trailers. Nieuwe logistieke zones rond Antwerpen en Gent creëren extra transportbehoeften. Klanten van STAS die actief zijn in bulktransport zullen profiteren van betere wegen, wat de levensduur van trailers verlengt en onderhoudskosten verlaagt.",
      language: "nl",
      publishedAt: new Date(Date.now() - 7200000),
    },
    // TRANSPORT articles
    {
      title: "Global Trailer Market to Grow 6.2% CAGR Through 2030 — BCG Analysis",
      summary: "Boston Consulting Group projects the global trailer market will reach €42 billion by 2030, driven by e-commerce logistics growth and fleet modernization. European tipper and moving floor segments outperform with 8.1% growth. Electrification of trailers gains momentum with three major OEMs investing over €500M combined. The shift to sustainable logistics reshapes customer requirements. Digital connectivity features become standard across premium segments.",
      bullets: [
        "Global trailer market reaching **€42 billion** by 2030",
        "European **tipper and moving floor** segments grow at **8.1% CAGR**",
        "Three major OEMs invest **€500M+** in electrification",
        "**Digital connectivity** becoming standard in premium trailers",
        "**E-commerce logistics** driving bulk transport demand growth"
      ],
      keywords: ["trailer market", "growth", "electrification", "BCG", "logistics", "fleet modernization"],
      source: "BCG",
      sourceUrl: "https://www.bcg.com/",
      category: "transport",
      stasImpact: "The tipper and moving floor segment growth directly benefits STAS. Customers investing in fleet modernization represent immediate sales opportunities. STAS should accelerate digital connectivity R&D to capture the premium segment trend. The 8.1% CAGR in STAS's core segments indicates strong order pipelines for the next 3-5 years.",
      language: "en",
      publishedAt: new Date(Date.now() - 1800000),
    },
    {
      title: "Schmitz Cargobull Opens New Romanian Assembly Plant — Capacity 15,000 Units/Year",
      summary: "Schmitz Cargobull inaugurated its second Romanian facility in Timișoara with annual capacity of 15,000 trailers. The €180M investment creates 1,800 local jobs. The plant focuses on refrigerated curtainsider and tipper production. Lower labor costs give Schmitz a €3,000-5,000 per unit cost advantage. Belgian and French competitors are evaluating counter-strategies.",
      bullets: [
        "Schmitz opens **Timișoara plant** — 15,000 units annual capacity",
        "**€180M investment** creates 1,800 Romanian jobs",
        "Focus on **refrigerated and tipper** production",
        "**€3,000-5,000 cost advantage** vs Western European production",
        "Competitors **evaluating strategies** to counter expansion"
      ],
      keywords: ["Schmitz Cargobull", "Romania", "manufacturing", "capacity expansion", "competition"],
      source: "Global Trailer Magazine",
      sourceUrl: "https://www.globaltrailermag.com/",
      category: "transport",
      stasImpact: "Schmitz's lower-cost Romanian production increases competitive pressure on pricing. STAS must emphasize total cost of ownership, quality differentiation, and aluminum weight advantages to justify premium positioning. This development reinforces the need for STAS's focus on high-value segments where quality and weight savings command premiums that offset production cost differences.",
      language: "en",
      publishedAt: new Date(Date.now() - 5400000),
    },
    {
      title: "Timocom: Spot Freight Rates in Europe Rise 8% Amid Driver Shortage",
      summary: "Timocom's freight exchange data shows European spot rates increased 8.3% quarter-over-quarter. The driver shortage worsened with 250,000 unfilled positions across Europe. Highest increases recorded on the Belgium-Germany-Poland corridor. Fuel surcharges remain the primary pass-through mechanism for carriers. Digital freight matching reduces empty runs by an average of 12%.",
      bullets: [
        "European **spot rates** up **8.3% quarter-over-quarter**",
        "**250,000 unfilled driver positions** across Europe",
        "**Belgium-Germany-Poland corridor** sees highest rate increases",
        "**Fuel surcharges** primary carrier cost pass-through mechanism",
        "**Digital freight matching** cuts empty runs by **12%**"
      ],
      keywords: ["freight rates", "driver shortage", "Timocom", "spot market", "logistics costs"],
      source: "Timocom",
      sourceUrl: "https://www.timocom.nl/",
      category: "transport",
      stasImpact: "Rising freight rates improve profitability for transport customers, supporting their investment capacity for new trailers. The Belgium-Germany-Poland corridor is a key STAS customer concentration. Higher rates could accelerate fleet replacement cycles as operators generate the cash flow to upgrade. The driver shortage favors larger, more productive trailers where STAS excels with moving floor technology.",
      language: "en",
      publishedAt: new Date(Date.now() - 9000000),
    },
    {
      title: "ACEA: European Commercial Vehicle Registrations Up 4.7% in Q1 2025",
      summary: "ACEA data shows European commercial vehicle registrations rose 4.7% year-on-year in Q1 2025. Germany led with 9.2% growth while France declined 2.1%. Heavy trailers (+5.8%) outperformed light commercial vehicles. The truck backlog remains at 4-6 months across major OEMs. Belgian registrations showed 3.2% growth driven by port logistics demand.",
      bullets: [
        "EU commercial vehicle registrations **up 4.7%** year-on-year Q1 2025",
        "Germany leads with **9.2% growth**, France down **2.1%**",
        "**Heavy trailers up 5.8%** outperforming light vehicles",
        "**4-6 month backlog** at major truck OEMs",
        "Belgium **+3.2%** driven by **port logistics** demand"
      ],
      keywords: ["ACEA", "commercial vehicles", "registrations", "market data", "trailer", "Belgium"],
      source: "ACEA",
      sourceUrl: "https://www.acea.auto/",
      category: "transport",
      stasImpact: "The 5.8% heavy trailer growth confirms the positive market environment for STAS. Germany's 9.2% growth represents a key market opportunity. The 4-6 month truck backlog means trailer orders follow — STAS should prepare production capacity now for the expected surge in late 2025. Belgian port logistics growth is directly relevant to STAS's home market.",
      language: "en",
      publishedAt: new Date(Date.now() - 14400000),
    },
    // VOICE articles
    {
      title: "Benalu Facebook: Customers Praise New AL-Light Tipper Durability",
      summary: "Benalu's French Facebook page generated 847 interactions this week around the new AL-Light tipper range. Customers highlighted the 800kg weight saving versus steel equivalents. Belgian operators noted exceptional corrosion resistance after 3 years of use. Two Polish fleet operators posted about preferring Benalu for grain transport despite premium pricing. The aluminum construction resonated strongly with operators focused on payload optimization.",
      bullets: [
        "**847 interactions** on Benalu Facebook around AL-Light range",
        "Customers praise **800kg weight saving** vs steel alternatives",
        "**Corrosion resistance** highlighted after 3 years by Belgian operators",
        "**Polish fleet operators** choosing Benalu for grain transport",
        "**Payload optimization** key decision driver for aluminum trailers"
      ],
      keywords: ["Benalu", "aluminum trailer", "payload", "customer satisfaction", "Facebook"],
      source: "Social Listening - Benalu",
      sourceUrl: "https://www.benalu.com/",
      category: "voice",
      stasImpact: "Benalu's success with aluminum weight savings validates STAS's own aluminum product strategy. Key decision drivers (payload optimization, corrosion resistance) align with STAS strengths. The Belgian and Polish market feedback is directly competitive intelligence. STAS should monitor Benalu's messaging to identify differentiation opportunities, particularly around payload capacity and total lifecycle cost.",
      language: "fr",
      publishedAt: new Date(Date.now() - 21600000),
    },
    {
      title: "Wielton Community: Polish Operators Discuss Euro7 Readiness",
      summary: "Wielton's social media community sparked debate on Euro7 compliance with 1,200+ comments across platforms. Operators are concerned about Euro7 costs for trucks pulling heavy trailers. Weight optimization emerged as the primary concern for compliance. Hungarian and Romanian operators expressed preference for current Euro6 equipment stockpiling. The discussion highlights growing fleet modernization anxiety across Eastern Europe.",
      bullets: [
        "**1,200+ comments** on Wielton platforms about **Euro7 compliance**",
        "Operators concerned about **Euro7 cost impact** for heavy haulage",
        "**Weight optimization** top concern for regulatory compliance",
        "**Eastern Europe operators** stockpiling current Euro6 equipment",
        "Growing **fleet modernization anxiety** across the sector"
      ],
      keywords: ["Wielton", "Euro7", "emissions", "fleet modernization", "Eastern Europe"],
      source: "Social Listening - Wielton",
      sourceUrl: "https://wielton.com.pl/en/",
      category: "voice",
      stasImpact: "Euro7 anxiety creates a near-term sales opportunity as fleet operators rush to order pre-Euro7 trucks with compatible trailers. STAS's lightweight aluminum trailers help operators stay within weight limits under stricter Euro7 regulations. The Eastern European market's stockpiling behavior suggests a compressed order window that STAS sales teams should prioritize immediately.",
      language: "pl",
      publishedAt: new Date(Date.now() - 28800000),
    },
    {
      title: "Knapen Moving Floors: UK Operators Report 15% Efficiency Gains",
      summary: "Knapen's LinkedIn page gathered 320 shares from UK operators reporting significant efficiency improvements with moving floor technology. Several operators reported 15% reduction in unloading time. Aggregates and construction waste companies dominate positive testimonials. Three operators mentioned replacing tipping trailers with moving floors for improved safety on soft ground. The UK agricultural sector shows growing interest in moving floor technology.",
      bullets: [
        "Knapen moving floors generate **320 LinkedIn shares** from UK operators",
        "**15% reduction in unloading time** reported by multiple operators",
        "**Aggregates and construction waste** companies lead adoption",
        "**Safety on soft ground** key advantage vs tipping trailers",
        "UK **agricultural sector** showing growing moving floor interest"
      ],
      keywords: ["Knapen", "moving floor", "UK market", "efficiency", "construction", "aggregates"],
      source: "Social Listening - Knapen",
      sourceUrl: "https://www.knapen-trailers.com/",
      category: "voice",
      stasImpact: "Moving floor efficiency gains resonate strongly with UK operators — a key market where STAS competes directly with Knapen. The safety advantage on soft ground is a compelling argument STAS sales teams can leverage. The agricultural sector interest aligns with STAS's grain and biomass transport solutions. STAS should develop targeted UK case studies mirroring these testimonials.",
      language: "en",
      publishedAt: new Date(Date.now() - 36000000),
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
  const baseValues: Record<string, {
    startValue: number; endValue: number; volatility: number;
    unit: string; currency: string; source: string;
    // Optional: spike parameters to add mid-period price spikes
    spikeDay?: number; spikeAmt?: number;
  }> = {
    // LME Aluminium: rose sharply in March (+10%) due to Strait of Hormuz supply disruption & US tariffs
    aluminum:  { startValue: 2284, endValue: 2590, volatility: 55, unit: "EUR/ton",     currency: "EUR", source: "LME",     spikeDay: 55, spikeAmt: 130 },
    // MEPS European HRC steel: softened on Chinese oversupply, tariff uncertainty
    steel_hrc: { startValue: 585,  endValue: 542,  volatility: 18, unit: "EUR/ton",     currency: "EUR", source: "MEPS" },
    // Pump prices (tolls.eu / tankservice.be) — elevated with oil & taxes, slight decline from Feb peak
    diesel_be: { startValue: 1.784, endValue: 1.748, volatility: 0.022, unit: "EUR/L", currency: "EUR", source: "tolls.eu", spikeDay: 30, spikeAmt: 0.06 },
    diesel_fr: { startValue: 1.731, endValue: 1.697, volatility: 0.020, unit: "EUR/L", currency: "EUR", source: "tolls.eu", spikeDay: 30, spikeAmt: 0.055 },
    diesel_de: { startValue: 1.852, endValue: 1.812, volatility: 0.025, unit: "EUR/L", currency: "EUR", source: "tolls.eu", spikeDay: 30, spikeAmt: 0.07 },
    diesel_uk: { startValue: 1.548, endValue: 1.583, volatility: 0.018, unit: "GBP/L", currency: "GBP", source: "tolls.eu" },
    // ICE Brent in EUR — mild spike in Feb on Hormuz fears, since retreated
    oil:       { startValue: 74.2, endValue: 72.8, volatility: 3.2,  unit: "EUR/bbl",  currency: "EUR", source: "ICE Brent", spikeDay: 28, spikeAmt: 9 },
    // TTF natural gas — declined from winter highs; spring shoulder season
    gas:       { startValue: 48.6, endValue: 36.8, volatility: 3.8,  unit: "EUR/MWh",  currency: "EUR", source: "TTF / ICE" },
    // EURIBOR 3M — ECB rate cutting cycle; declined from 2.63% in Jan to 2.12% in Apr
    euribor:   { startValue: 2.635, endValue: 2.118, volatility: 0.04, unit: "%",      currency: "EUR", source: "EMMI" },
    // IRS 5Y EUR — followed ECB cuts but market expects slow normalisation
    irs:       { startValue: 2.82, endValue: 2.38, volatility: 0.05,  unit: "%",       currency: "EUR", source: "EMMI / ECB" },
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
  const highlights = [
    {
      rank: 1,
      title: "Aluminum Price Spike — Review Raw Material Contracts",
      message: "LME aluminum surged +13% since January (now €2,590/t) driven by US tariff turbulence and Strait of Hormuz supply fears. Q3 purchasing contracts signed at lower January prices provide a temporary buffer — but exposed contracts must be repriced now. Engage your LME hedging desk this week to lock in forward cover at current levels before further upside.",
      category: "macro",
      importance: "critical",
      relatedArticleId: null,
      highlightDate: todayStr,
    },
    {
      rank: 2,
      title: "Schmitz Romanian Plant — Competitive Response Needed",
      message: "Schmitz's new 15,000-unit Romanian capacity creates meaningful price competition in the mid-market tipper segment. STAS's response should be a sharper focus on premium differentiation: payload advantage, corrosion resistance, and lifecycle cost. Consider preparing a one-pager for sales teams to proactively address the cost comparison.",
      category: "transport",
      importance: "high",
      relatedArticleId: null,
      highlightDate: todayStr,
    },
    {
      rank: 3,
      title: "UK Moving Floor Market — Opportunity Window Open",
      message: "Knapen's strong UK testimonials show growing operator appetite for moving floor technology in the construction and aggregates sectors. This is a direct opportunity for STAS. Recommend scheduling a UK market visit for our sales director to build on this momentum before the summer construction season peaks.",
      category: "voice",
      importance: "high",
      relatedArticleId: null,
      highlightDate: todayStr,
    },
  ];

  await db.insert(highlightsTable).values(highlights);
  console.log(`Inserted ${highlights.length} highlights`);

  // ---- VOICE POSTS ----
  const voicePosts = [
    {
      brand: "Benalu",
      country: "Belgium",
      countryCode: "BE",
      content: "After 3 years with our Benalu AL-Light tippers, zero corrosion issues. The weight advantage is real — we're loading 800kg more per trip. ROI achieved in under 2 years. Will order 4 more units next quarter.",
      sentiment: "positive",
      platform: "facebook",
      postedAt: new Date(Date.now() - 86400000),
      engagement: 143,
      stasRelevance: "Direct competitive intelligence — customers value weight advantage and corrosion resistance in exactly the segment STAS serves with aluminum tippers.",
    },
    {
      brand: "Schmitz Cargobull",
      country: "Germany",
      countryCode: "DE",
      content: "Ordered 12 new Schmitz tippers from the Romanian factory. Delivery time is 6 weeks versus 14 weeks from Western plants. Price is 8% lower. Quality looks the same. Could become our standard supplier.",
      sentiment: "positive",
      platform: "facebook",
      postedAt: new Date(Date.now() - 172800000),
      engagement: 287,
      stasRelevance: "German operators are attracted to Schmitz's Romanian price/lead-time advantage. STAS must understand what quality perception drives these purchasing decisions and how to counter with total lifecycle value.",
    },
    {
      brand: "Knapen",
      country: "United Kingdom",
      countryCode: "UK",
      content: "Switched from tipping trailers to Knapen moving floors for our aggregates fleet. Unloading time cut from 20 min to 12 min. Safer on soft sites. Three drivers already said they won't go back. The investment made sense immediately.",
      sentiment: "positive",
      platform: "linkedin",
      postedAt: new Date(Date.now() - 259200000),
      engagement: 412,
      stasRelevance: "UK construction sector embracing moving floor technology — efficiency and safety arguments are working. STAS UK sales strategy should leverage identical case studies from Belgian and French markets.",
    },
    {
      brand: "Wielton",
      country: "Poland",
      countryCode: "PL",
      content: "Euro7 is coming and nobody knows what it means for trailer specifications yet. We just ordered 8 more Euro6 trucks to lock in before the transition. Our trailer supplier (Wielton) confirmed they're ready for the new requirements. Smart move to stock up now.",
      sentiment: "neutral",
      platform: "facebook",
      postedAt: new Date(Date.now() - 345600000),
      engagement: 189,
      stasRelevance: "Polish operators in pre-Euro7 stockpiling mode — creates short-term order opportunity. STAS should ensure its trailers are already marketed as Euro7 ready/compatible to ease customer concerns.",
    },
    {
      brand: "Schwarzmüller",
      country: "Austria",
      countryCode: "AT",
      content: "Our Schwarzmüller moving floor is 5 years old and needed major structural repairs. The steel floor corroded faster than expected in our biomass applications. Looking at aluminum alternatives for the next purchase. Anyone have experience with aluminum moving floors?",
      sentiment: "negative",
      platform: "facebook",
      postedAt: new Date(Date.now() - 432000000),
      engagement: 234,
      stasRelevance: "Austrian operator specifically asking about aluminum moving floor alternatives after steel corrosion issues — this is a direct STAS prospect. Sales team should respond directly to this post and offer a demo.",
    },
    {
      brand: "Kraker",
      country: "Netherlands",
      countryCode: "NL",
      content: "Kraker moving floor for 7 years — total satisfaction. We transport biomass, wood chips, and recycled materials. The durability is exceptional. Only downside is the weight compared to competitors. Would love a lighter version.",
      sentiment: "positive",
      platform: "facebook",
      postedAt: new Date(Date.now() - 518400000),
      engagement: 156,
      stasRelevance: "Dutch Kraker user explicitly requesting a lighter moving floor — STAS's aluminum moving floor is the answer. This customer segment (biomass/recycled materials) is a priority target for STAS.",
    },
  ];

  await db.insert(voicePostsTable).values(voicePosts);
  console.log(`Inserted ${voicePosts.length} voice posts`);

  console.log("Seeding complete!");
}

seed().catch(console.error);
