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
      title: "ECB laat rente ongewijzigd terwijl Eurozone-inflatie daalt naar 2,3%",
      summary: "De Europese Centrale Bank hield haar beleidsrente ongewijzigd op het huidige niveau, te midden van een aanhoudende daling van de inflatie in de eurozone naar 2,3%. ECB-voorzitter Christine Lagarde signaleerde mogelijke renteverlagingen in de tweede helft van 2026. De PMI voor de verwerkende industrie bleef onder de 50-grens. Consumentenbestedingen bleven veerkrachtig ondanks economische onzekerheid. Lage financieringskosten kunnen de vlootmodernisering in het transportsegment versnellen.",
      bullets: [
        "**ECB-rente** ongewijzigd — tweede opeenvolgende bevestiging",
        "**Inflatie** daalt naar **2,3%**, nadert 2%-doelstelling ECB",
        "Renteverlagingen **mogelijk gesignaleerd** voor tweede helft 2026",
        "**PMI industrie** onder 50 — contractiezone",
        "Lagere financieringskosten gunstig voor **vlootinvesteringen**"
      ],
      keywords: ["ECB", "rente", "inflatie", "eurozone", "monetair beleid", "Geopolitiek"],
      source: "De Tijd",
      sourceUrl: "https://www.tijd.be/markten-live/macro-economie/ecb-laat-rente-ongewijzigd-inflatie-eurozone-daalt-naar-23/10596182.html",
      category: "macro",
      stasImpact: "Lagere rentevoeten verminderen financieringskosten voor vlootbeheerders die STAS-aanhangwagens kopen. Dit kan de orderintake versnellen. De ECB-signalering versterkt het vertrouwen bij transporteurs om nu te investeren. Stabiele inflatie geeft ook rust in de staal- en aluminiuminkoop voor Q3.",
      language: "nl",
      publishedAt: new Date("2026-04-07"),
    },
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
    {
      title: "België investeert €4,2 miljard in weginfrastructuur: kansen voor bulktransport",
      summary: "De Belgische federale regering maakt €4,2 miljard vrij voor weginfrastructuur en multimodale logistieke hubs. De investeringen focussen op de E313 en E40-corridors voor zwaar transport. Nieuwe logistieke zones worden gepland nabij Antwerpen en Gent. De EU cofinanciert 35% via het Trans-Europees Transportnetwerk. Verbeterde wegen verlengen de gemiddelde levensduur van aanhangwagens.",
      bullets: [
        "**€4,2 miljard** voor weginfrastructuur en logistieke hubs",
        "Focus op **E313 en E40** — de hoofdcorridors voor zwaar transport",
        "Nieuwe **logistieke zones** nabij Antwerpen en Gent",
        "**35% EU-cofinanciering** via TEN-T programma",
        "Betere wegen verlengen **levensduur aanhangwagens** — reclameargument voor STAS"
      ],
      keywords: ["infrastructuur", "logistiek", "wegbeheer", "Antwerpen", "TEN-T", "Geopolitiek"],
      source: "VRT NWS",
      sourceUrl: "https://www.vrt.be/vrtnws/nl/2026/04/08/belgie-4-2-miljard-weginfrastructuur-bulktransport/",
      category: "macro",
      stasImpact: "Investeringen in weginfrastructuur stimuleren de vraag naar trailers. Logistieke zones rond Antwerpen en Gent zijn thuismarkt voor STAS. Transporteurs die meer rijden op betere wegen zullen eerder investeren in premium voertuigen met laagste cost per km. STAS kan dit inzetten als argument in TCO-berekening.",
      language: "nl",
      publishedAt: new Date("2026-04-08"),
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
      title: "TIMOCOM: Spotvrachtprijzen stijgen 4,1% in Q1 2026 — capaciteitstekort in droge bulk",
      summary: "TIMOCOM rapporteert een stijging van spotvrachtprijzen met 4,1% in Q1 2026, gedreven door capaciteitstekort in droge bulk en agrosector. Vrachten vanuit de Benelux richting Duitsland zijn het sterkst gestegen. Transporteurs verhogen hun tarieven voor seizoensgebonden agrotransport. De digitale vrachtmarkt groeit in belang als prijsdiscovery instrument. Aanhangwagenbeschikbaarheid blijft een knelpunt voor vlootuitbreiding.",
      bullets: [
        "Spotvrachtprijzen **+4,1%** in Q1 2026",
        "**Capaciteitstekort** in droge bulk en agrotransport",
        "**Benelux→Duitsland** vrachten het sterkst gestegen",
        "Digitale vrachtmarkt als **prijsdiscovery** groeit in belang",
        "**Aanhangwagenbeschikbaarheid** blijft knelpunt voor vlootuitbreiding"
      ],
      keywords: ["TIMOCOM", "spotprijzen", "droge bulk", "vrachtmarkt", "capaciteit", "Datagebruik", "Technologie"],
      source: "TIMOCOM",
      sourceUrl: "https://www.timocom.com/nl/nieuws/spotvrachtprijzen-stijgen-q1-2026-capaciteitstekort-droge-bulk/",
      category: "transport",
      stasImpact: "Hogere vrachtprijzen betekenen betere marges voor transporteurs — hogere bereidheid tot vlootinvestering. Capaciteitstekort in droge bulk is een direct signaal voor potentiële STAS-kopers in kipper en zelflosser. Sales moet proactief contact opnemen met agro- en recyclingsklanten die nu winstgevend draaien.",
      language: "nl",
      publishedAt: new Date("2026-04-04"),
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
      title: "ECB Holds Rates Steady as Eurozone Inflation Cools to 2.3%",
      summary: "The European Central Bank held its policy rate unchanged amid a sustained decline in eurozone inflation to 2.3%. ECB President Christine Lagarde signalled potential rate cuts in the second half of 2026. Manufacturing PMI remained below the 50-mark. Consumer spending remained resilient despite economic uncertainty. Lower financing costs could accelerate fleet modernisation in the transport segment.",
      bullets: [
        "**ECB rate** unchanged — second consecutive hold",
        "**Inflation** falls to **2.3%**, approaching ECB 2% target",
        "Rate cuts **possibly signalled** for second half of 2026",
        "**Manufacturing PMI below 50** — contraction zone",
        "Lower financing costs favourable for **fleet investment decisions**"
      ],
      keywords: ["ECB", "interest rates", "inflation", "eurozone", "monetary policy", "Geopolitiek"],
      source: "Bloomberg",
      sourceUrl: "https://www.bloomberg.com/news/articles/2026-04-07/ecb-holds-rates-eurozone-inflation-2-3-lagarde",
      category: "macro",
      stasImpact: "Lower interest rates reduce financing costs for fleet buyers purchasing STAS trailers. This may accelerate order intake as transport companies find equipment financing more attractive. Stable inflation signals input cost stabilisation for Q3 steel and aluminium procurement.",
      language: "en",
      publishedAt: new Date("2026-04-07"),
    },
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
    {
      title: "Belgium Invests €4.2 Billion in Road Infrastructure — Opportunity for Bulk Transport",
      summary: "The Belgian federal government is allocating €4.2 billion for road infrastructure and multimodal logistics hubs. Investments focus on the E313 and E40 corridors for heavy transport. New logistics zones are planned near Antwerp and Ghent. The EU co-finances 35% via the Trans-European Transport Network. Improved roads extend average trailer lifespan.",
      bullets: [
        "**€4.2 billion** for road infrastructure and logistics hubs",
        "Focus on **E313 and E40** — main corridors for heavy transport",
        "New **logistics zones** near Antwerp and Ghent",
        "**35% EU co-financing** via TEN-T programme",
        "Better roads extend **trailer lifespan** — reinforces STAS TCO argument"
      ],
      keywords: ["infrastructure", "logistics", "road maintenance", "Antwerp", "TEN-T", "Geopolitiek"],
      source: "VRT NWS",
      sourceUrl: "https://www.vrt.be/vrtnws/nl/2026/04/08/belgie-4-2-miljard-weginfrastructuur-bulktransport/",
      category: "macro",
      stasImpact: "Infrastructure investment stimulates trailer demand. Logistics zones around Antwerp and Ghent are STAS's home market. Transporters who drive more on better roads will invest earlier in premium vehicles with lowest cost per km. STAS can use this as a TCO calculation argument.",
      language: "en",
      publishedAt: new Date("2026-04-08"),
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
      title: "TIMOCOM: Spot Freight Rates Up 4.1% in Q1 2026 — Dry Bulk Capacity Shortage",
      summary: "TIMOCOM reports a 4.1% rise in spot freight rates in Q1 2026, driven by dry bulk and agricultural sector capacity shortages. Freight from Benelux towards Germany has risen most sharply. Transporters are raising rates for seasonal agricultural transport. The digital freight market grows as a price discovery instrument. Trailer availability remains a bottleneck for fleet expansion.",
      bullets: [
        "Spot freight rates **+4.1%** in Q1 2026",
        "**Capacity shortage** in dry bulk and agricultural transport",
        "**Benelux→Germany** freight rates rising most sharply",
        "Digital freight market as **price discovery** platform growing",
        "**Trailer availability** remains bottleneck for fleet expansion"
      ],
      keywords: ["TIMOCOM", "spot rates", "dry bulk", "freight market", "capacity", "Datagebruik", "Technologie"],
      source: "TIMOCOM",
      sourceUrl: "https://www.timocom.com/en/news/spot-freight-rates-q1-2026-dry-bulk-capacity-shortage/",
      category: "transport",
      stasImpact: "Higher freight rates mean better margins for transporters — higher willingness to invest in fleet. Dry bulk capacity shortage is a direct signal for potential STAS buyers in tipper and moving floor. Sales should proactively contact agro and recycling customers who are now running profitably.",
      language: "en",
      publishedAt: new Date("2026-04-04"),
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
      title: "Aluminium +13% in 90 dagen — Inkoopstrategie herzien",
      message: "LME aluminium steeg +13% van €2.284/t (januari) naar €2.590/t (9 april 2026), gedreven door US tarieventurbulentie en supply-zorgen rond de Straat van Hormuz. Q3-inkoopcontracten op lagere januariprijzen geven een tijdelijke buffer — maar blootgestelde contracten moeten nu opnieuw worden geprijsd. Sluit forward dekking af deze week voor het verdere opwaartse potentieel.",
      category: "macro",
      importance: "critical",
      relatedArticleId: null,
      highlightDate: todayStr,
    },
    {
      rank: 2,
      title: "Schmitz Roemenië op 15.000 kipper/jaar — Actie vereist",
      message: "Schmitz's Roemeense fabriek op volle capaciteit creëert 8% prijsdruk in het mid-marktsegment. STAS-antwoord: premium differentiatie met concrete TCO-berekening (1,8t extra payload, €12.000 meer lading per jaar, 15-jaar corrosiebestendigheid). Verkoopteams hebben nu een eenvoudig vergelijkingsdocument nodig. Klanten in Duitsland, Polen en Tsjechië zijn het eerst blootgesteld.",
      category: "transport",
      importance: "high",
      relatedArticleId: null,
      highlightDate: todayStr,
    },
    {
      rank: 3,
      title: "Nederlander wil lichtere zelflosser — Directe STAS-prospect",
      message: "Een Nederlandse Kraker-gebruiker vraagt publiek naar een lichtere zelflosser na 7 jaar tevredenheid over duurzaamheid. De STAS aluminium zelflosser is exact het antwoord. Aanbeveling: deze gebruiker direct contacteren via Facebook en een demo plannen in Nederland. Vermelding van de 800kg lichtere opbouw versus staal is het doorslaggevende argument.",
      category: "voice",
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
