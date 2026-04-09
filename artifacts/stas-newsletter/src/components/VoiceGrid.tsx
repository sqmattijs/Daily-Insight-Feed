import { useState } from "react";
import GlossaryTip from "@/components/GlossaryTip";

interface VoiceGridProps {
  title: string;
  subtitle: string;
}

type Sentiment = "positief" | "gemengd" | "negatief";

interface CountrySignal {
  flag: string;
  country: string;
  code: string;
  overallSentiment: Sentiment;
  groupName: string;
  members: string;
  weekHighlight: string;
  hotTopics: string[];
  stasNarrative: { label: string; sentiment: Sentiment; text: string };
  competitorNarrative: { competitor: string; sentiment: Sentiment; text: string }[];
  salesOpportunity: string;
}

const SENTIMENT_STYLE: Record<Sentiment, { dot: string; badge: string; pill: string; label: string }> = {
  positief: {
    dot: "#3fa535",
    badge: "bg-[#3fa535]/10 text-[#15803d] border border-[#3fa535]/20",
    pill: "bg-[#3fa535]",
    label: "😊 Positief",
  },
  gemengd: {
    dot: "#d97706",
    badge: "bg-[#d97706]/10 text-[#92400e] border border-[#d97706]/20",
    pill: "bg-[#d97706]",
    label: "😐 Gemengd",
  },
  negatief: {
    dot: "#f1062c",
    badge: "bg-[#f1062c]/10 text-[#9f1239] border border-[#f1062c]/20",
    pill: "bg-[#f1062c]",
    label: "😟 Negatief",
  },
};

const COUNTRY_SIGNALS: CountrySignal[] = [
  {
    flag: "🇧🇪",
    country: "België",
    code: "BE",
    overallSentiment: "gemengd",
    groupName: "Transport België — Vrachtwagenchauffeurs & Ondernemers",
    members: "18.400 leden",
    weekHighlight: "Brandstofkostenstijging domineert alle discussies — +€10.594/jaar per trailer voor de gemiddelde Belgische operator.",
    hotTopics: [
      "🔥 Diesel aan €2.14/L — operators zoeken actief alternatieven voor brandstofbeheer",
      "📉 Markt krimpt: minder opdrachten, meer concurrentie op prijs",
      "🔋 Hybride en elektrisch laden — scepticisme maar groeiende interesse voor koeltrailers",
      "🛣️ Tolstijgingen op snelwegen — directe kostenimpact",
      "🔧 Onderhoudskostenstijging — aluminium vs. staal als discussiepunt",
      "💶 Leasevervaldagen — veel operators overwegen vervroegd te verlengen vóór verdere rentestijging",
    ],
    stasNarrative: {
      label: "STAS in Belgische groepen",
      sentiment: "positief",
      text: "STAS wordt in België positief besproken als 'dé Belgische keuze' — lokale service, snelle levering en patriottisme spelen mee. Klanten prijzen de kwaliteit van aluminium kippers. Minpunt dat terugkomt: 'premium prijs vs. Oost-Europese concurrenten'.",
    },
    competitorNarrative: [
      { competitor: "Benalu", sentiment: "gemengd", text: "Benalu wordt gezien als serieuze aluminium alternatieven — vergelijkbare kwaliteit, iets lagere prijs. Operators vragen naar vergelijkingen tussen Benalu AL-Light en STAS." },
      { competitor: "Schmitz", sentiment: "positief", text: "Schmitz Cargobull populair voor stalen kippers bij kleine vloten — goedkoper aankoopprijs maar operators beginnen TCO-vragen te stellen." },
    ],
    salesOpportunity: "⚡ Open gesprekken over leasevervaldata — veel Belgische operators verlengen nu. Positioneer STAS als de enige keuze die brandstofkosten, restwaarde en CBAM combineert.",
  },
  {
    flag: "🇳🇱",
    country: "Nederland",
    code: "NL",
    overallSentiment: "negatief",
    groupName: "Transportwereld Nederland — Chauffeurs & Ondernemers",
    members: "31.200 leden",
    weekHighlight: "Diesel op €2.46/L — zwaarste kostendruk van alle kernmarkten. Nederlandse operator betaalt gemiddeld +€14.314/jaar extra.",
    hotTopics: [
      "🔥 Dieselprijs €2.46/L — record voor Q2 2026, operators zoeken wanhopig naar kostenreductie",
      "⚖️ Gewichtsoptimalisatie — groeiende interesse voor lichte aluminium trailers om payload te maximaliseren",
      "🌱 Duurzaamheidsrapportage — verladers eisen steeds vaker CO₂-documenten van transporteurs",
      "📦 Capaciteitsprobleem recycling — te weinig draagvermogen per trailer voor lichte biomassa",
      "🏗️ Bouwsector vertraagt — minder vraag in grond- en slooptrailers tijdelijk",
      "🔄 Kraker vs. alternatieven — zelflosser-segment in beweging, klanten zoeken lichtere opties",
    ],
    stasNarrative: {
      label: "STAS in Nederlandse groepen",
      sentiment: "gemengd",
      text: "STAS minder bekend in Nederland dan in België. Operators die STAS kennen zijn overwegend positief over kwaliteit. Uitdaging: 'STAS is Belgisch, heeft dat service hier?' Lokale service en responseijd zijn de kritieke twijfels.",
    },
    competitorNarrative: [
      { competitor: "Kraker", sentiment: "positief", text: "Kraker is dé vertrouwde naam voor zelflossers in Nederland. Marktleider in het segment. Zwakke punt: gewicht — operators vragen naar lichtere alternatieven, exact de STAS-opening." },
      { competitor: "Benalu", sentiment: "gemengd", text: "Benalu zichtbaar in Nederland, maar minder service-netwerk dan Kraker. Prijsconcurrentie met STAS in het aluminium segment." },
    ],
    salesOpportunity: "⚡ Positioneer STAS als het lichtste alternatief voor Kraker-zelflossers. Vraag: 'Wilt u dezelfde functionaliteit, 200 kg lichter?' — slaat aan bij de payload-discussie die nu in NL-groepen leeft.",
  },
  {
    flag: "🇩🇪",
    country: "Duitsland",
    code: "DE",
    overallSentiment: "negatief",
    groupName: "LKW Fahrer & Transportunternehmer Deutschland",
    members: "52.700 Mitglieder",
    weekHighlight: "Schmitz Cargobull Rumänien-fabrikant domineert de discussie — 8% goedkoper, 6 weken leveringstijd. Grote dreiging voor het premium-segment.",
    hotTopics: [
      "🏭 Schmitz Roemenië-fabriek — 15.000 kippers/jaar, 8% goedkoper, 6 weken levertijd: breekt de markt open",
      "🔥 Diesel €2.11/L — operators rekenen +€11.498/jaar extra",
      "📉 Overcapaciteit — te veel trailers in de markt, druk op vrachttarieven",
      "🔧 Krone na Schwarzmüller-overname — marktconsolidatie bezorgt operators keuzestress",
      "⚡ Euro 7 onzekerheid — operators wachten met grote investeringen",
      "🌍 CBAM-discussie — importeurs bezorgd over EU-heffingen op Oost-Europees staal",
    ],
    stasNarrative: {
      label: "STAS in Duitse groepen",
      sentiment: "gemengd",
      text: "STAS is in Duitsland minder bekend — wordt soms verward met andere Belgische fabrikanten. Wanneer de naam valt, is de reactie: 'hoge kwaliteit, aluminium, maar duur.' Kans: CBAM-voordeel is een sterk argument dat nog niet breed gecommuniceerd wordt.",
    },
    competitorNarrative: [
      { competitor: "Schmitz Cargobull", sentiment: "positief", text: "Marktleider in Duitsland met nieuw Roemenië-voordeel. Operators zijn positief over prijs en levertijd. Risico voor STAS: operators die prijs-eerst kopen schakelen over." },
      { competitor: "Krone", sentiment: "gemengd", text: "Krone post-overname Schwarzmüller heeft integratieproblemen — service-klachten in forums. Kans voor STAS om Krone-ontevreden operators te benaderen." },
    ],
    salesOpportunity: "⚡ Target Krone-ontevreden operators (service-klachten post-overname). Bied STAS als stabiele Europese kwaliteitsalternatief. CBAM-argument is in Duitsland nog niet uitgespeeld — gebruik het.",
  },
  {
    flag: "🇫🇷",
    country: "Frankrijk",
    code: "FR",
    overallSentiment: "gemengd",
    groupName: "Transporteurs Routiers France — Actualités & Échanges",
    members: "27.300 membres",
    weekHighlight: "Corrosieproblemen bij stalen zelflossers voor biomassa en recycling — Franse operators zoeken actief aluminium alternatieven.",
    hotTopics: [
      "🌱 Biomassa- en recyclingsector groeit — meer vraag naar corrosiebestendige zelflossers",
      "🔥 Diesel €2.17/L — operators drukken op verladers voor tariefaanpassing",
      "🏗️ Constructiesector vertraagt — minder kipper-orders verwacht H2 2026",
      "🦀 Corrosie bij stalen planchers — actieve discussie, operators waarschuwen elkaar",
      "💚 CO₂-rapportage verplicht 2027 — vroege adopters zoeken lichte trailers nu",
      "🇪🇺 CBAM bewustzijn laag — weinig discussie maar groeiende bezorgdheid over importproducten",
    ],
    stasNarrative: {
      label: "STAS in Franse groepen",
      sentiment: "positief",
      text: "STAS wordt in Franse groepen geprezen wanneer het ter sprake komt — 'qualité belge, résistance aluminium.' Corrosieproblemen bij concurrenten creëren directe kansen. Uitdaging: beperkt service-netwerk in Zuid-Frankrijk.",
    },
    competitorNarrative: [
      { competitor: "Schwarzmüller", sentiment: "negatief", text: "Schwarzmüller heeft corrosieproblemen in de biomassasector — meerdere posts van ontevredenen. Directe kans voor STAS om bij te springen." },
      { competitor: "Benalu", sentiment: "positief", text: "Benalu is de sterkste Franse concurrent in aluminium zelflossers. Lokaal merk, sterk distributie-netwerk. STAS moet zich differentiëren op service-snelheid en TCO." },
    ],
    salesOpportunity: "⚡ Reageer proactief op Schwarzmüller-corrosieklachten in Franse groepen. Bied een gratis demo voor biomassatransport. Dit zijn directe warme prospects voor STAS aluminium zelflossers.",
  },
];

const COUNTRY_NAMES: Record<string, string> = { BE: "België", NL: "Nederland", DE: "Duitsland", FR: "Frankrijk" };

export default function VoiceGrid({ title, subtitle }: VoiceGridProps) {
  const [activeCode, setActiveCode] = useState<string>("all");

  const visible = activeCode === "all"
    ? COUNTRY_SIGNALS
    : COUNTRY_SIGNALS.filter(c => c.code === activeCode);

  return (
    <section className="py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-[17px] font-black text-[#002856] tracking-tight leading-tight">{title}</h2>
          <p className="text-[11px] text-[#002856]/40 font-semibold mt-0.5 tracking-tight">{subtitle}</p>
        </div>

        {/* Country toggle pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => setActiveCode("all")}
            className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full transition-all duration-150 ${
              activeCode === "all" ? "bg-[#002856] text-white shadow-sm" : "bg-white text-[#002856]/45 border border-[#ebeff5] hover:text-[#002856]"
            }`}
          >
            🌍 Alle landen
          </button>
          {COUNTRY_SIGNALS.map(c => (
            <button
              key={c.code}
              onClick={() => setActiveCode(activeCode === c.code ? "all" : c.code)}
              className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full transition-all duration-150 ${
                activeCode === c.code ? "bg-[#002856] text-white shadow-sm" : "bg-white text-[#002856]/45 border border-[#ebeff5] hover:text-[#002856]"
              }`}
            >
              {c.flag} {c.code}
            </button>
          ))}
        </div>
      </div>

      {/* Country cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {visible.map((signal) => {
          const sentStyle = SENTIMENT_STYLE[signal.overallSentiment];
          return (
            <div
              key={signal.code}
              className="bg-white rounded-3xl overflow-hidden"
              style={{
                boxShadow: "0 2px 16px rgba(0,40,85,0.08)",
                border: "0.5px solid rgba(0,40,85,0.07)",
              }}
            >
              {/* Country header */}
              <div
                className="px-5 pt-5 pb-4"
                style={{ background: "linear-gradient(135deg, #001f4d 0%, #002856 100%)" }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{signal.flag}</span>
                    <div>
                      <h3 className="text-white font-black text-lg tracking-tight leading-none">{signal.country}</h3>
                      <p className="text-white/40 text-[10px] font-semibold mt-0.5">👥 {signal.groupName}</p>
                      <p className="text-white/25 text-[9px] font-medium">{signal.members}</p>
                    </div>
                  </div>
                  <span className={`flex-shrink-0 text-[10px] font-black px-3 py-1.5 rounded-full ${sentStyle.badge}`}>
                    {sentStyle.label}
                  </span>
                </div>

                {/* Week highlight */}
                <div className="mt-4 rounded-2xl px-4 py-3 border border-white/8" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#3fa535] mb-1">📡 Signaal van de week</p>
                  <p className="text-white/85 text-[12px] font-semibold leading-relaxed">{signal.weekHighlight}</p>
                </div>
              </div>

              {/* Body */}
              <div className="px-5 py-4 space-y-4">
                {/* Hot topics */}
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#002856]/35 mb-2.5">🔥 Wat leeft er in de groep</p>
                  <div className="space-y-1.5">
                    {signal.hotTopics.map((topic, i) => (
                      <div key={i} className="flex items-start gap-2 text-[12px] text-[#002856]/65 leading-relaxed">
                        <div className="w-1 h-1 rounded-full bg-[#002856]/20 flex-shrink-0 mt-1.5" />
                        <span>{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* STAS narrative */}
                <div
                  className="rounded-2xl px-4 py-3.5"
                  style={{ background: "linear-gradient(135deg, #f0f6ff, #e8f4ff)", border: "1px solid rgba(0,40,85,0.08)" }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#002856]/40">🏷️ {signal.stasNarrative.label}</p>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${SENTIMENT_STYLE[signal.stasNarrative.sentiment].badge}`}>
                      {SENTIMENT_STYLE[signal.stasNarrative.sentiment].label}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#002856]/70 leading-relaxed font-medium">{signal.stasNarrative.text}</p>
                </div>

                {/* Competitor mentions */}
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#002856]/35 mb-2.5">🏁 Concurrenten in de groep</p>
                  <div className="space-y-2">
                    {signal.competitorNarrative.map((comp, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 rounded-xl px-3.5 py-2.5"
                        style={{ background: "#f9fafb", border: "0.5px solid rgba(0,40,85,0.06)" }}
                      >
                        <div className="flex-shrink-0 mt-0.5">
                          <span className={`inline-block w-2 h-2 rounded-full`} style={{ backgroundColor: SENTIMENT_STYLE[comp.sentiment].dot }} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-black text-[#002856] mb-0.5">
                            <GlossaryTip term={comp.competitor}>{comp.competitor}</GlossaryTip>
                            <span className="font-medium text-[#002856]/35 ml-1.5">·</span>
                            <span className="font-semibold text-[#002856]/45 ml-1.5">{SENTIMENT_STYLE[comp.sentiment].label}</span>
                          </p>
                          <p className="text-[11px] text-[#002856]/55 leading-relaxed">{comp.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sales opportunity */}
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{ border: "1px solid rgba(63,165,53,0.15)" }}
                >
                  <div
                    className="px-4 py-2"
                    style={{ background: "linear-gradient(90deg, #001f4d, #002856)" }}
                  >
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#3fa535]">STAS Opportuniteit</span>
                  </div>
                  <div className="px-4 py-3" style={{ background: "linear-gradient(135deg, #f0f6ff, #e8f4ff)" }}>
                    <p className="text-[12px] text-[#002856] font-semibold leading-relaxed">{signal.salesOpportunity}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
