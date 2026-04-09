import { useState } from "react";
import GlossaryTip from "@/components/GlossaryTip";

type TrendDir = "up" | "down" | "flat";

const LOGO_SVGS: Record<string, (size: number) => React.ReactNode> = {
  Schmitz: (s) => (
    <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="8" fill="#c0392b"/>
      <text x="20" y="27" textAnchor="middle" fill="white" fontFamily="system-ui" fontSize="16" fontWeight="900">SC</text>
    </svg>
  ),
  Krone: (s) => (
    <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="8" fill="#e67e22"/>
      <polygon points="8,28 14,14 20,22 26,14 32,28" fill="white" opacity="0.95"/>
    </svg>
  ),
  Benalu: (s) => (
    <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="8" fill="#1a6ab1"/>
      <text x="20" y="27" textAnchor="middle" fill="white" fontFamily="system-ui" fontSize="18" fontWeight="900">B</text>
      <rect x="8" y="30" width="24" height="2.5" rx="1.2" fill="#f5a623"/>
    </svg>
  ),
  Wielton: (s) => (
    <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="8" fill="#1e1e5e"/>
      <text x="20" y="27" textAnchor="middle" fill="white" fontFamily="system-ui" fontSize="16" fontWeight="900">W</text>
    </svg>
  ),
  Kraker: (s) => (
    <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="8" fill="#16a085"/>
      <text x="19" y="27" textAnchor="middle" fill="white" fontFamily="system-ui" fontSize="18" fontWeight="900">K</text>
    </svg>
  ),
};

function CompanyLogo({ name, color, size = 32 }: { logo?: string; name: string; color: string; size?: number }) {
  const renderer = LOGO_SVGS[name];
  if (renderer) return <>{renderer(size)}</>;
  return (
    <span
      className="flex items-center justify-center font-black text-white rounded-lg"
      style={{ width: size, height: size, fontSize: size * 0.42, background: color }}
    >
      {name[0]}
    </span>
  );
}

interface CompetitorData {
  name: string;
  fullName: string;
  flag: string;
  headquarters: string;
  color: string;
  logo: string;
  threat: "hoog" | "gemiddeld" | "laag";
  emoji: string;
  financial: {
    revenue: string;
    revenueChange: string;
    trend: TrendDir;
    marketShare: string;
    keyFact: string;
  };
  marketingMoves: string[];
  salesTactics: string[];
  stasResponse: string;
  watchSignal: string;
}

const COMPETITORS: CompetitorData[] = [
  {
    name: "Schmitz",
    fullName: "Schmitz Cargobull",
    flag: "🇩🇪",
    headquarters: "Horstmar, Duitsland",
    color: "#c0392b",
    logo: "https://logo.clearbit.com/schmitz-cargobull.com",
    threat: "hoog",
    emoji: "🔴",
    financial: {
      revenue: "€2.4 mrd",
      revenueChange: "+3%",
      trend: "up",
      marketShare: "~24% Europa",
      keyFact: "Nieuwe Roemenië-fabriek: 15.000 kippers/jaar, €8 mrd investeringsplan 2024–2028. Prijsniveau 8% lager dan West-Europese productie.",
    },
    marketingMoves: [
      "📣 'Schmitz Romania' campagne — nadruk op prijs + leveringstijd (6 weken vs. 14 weken industriegemiddelde)",
      "🌐 Digitale configurator gelanceerd — operators bouwen trailer online, offerte in 24u",
      "🤝 Partnerschapscampagne met grote Duitse vlootbeheerders — volumekortingen bij 10+ trailers",
    ],
    salesTactics: [
      "💰 Introductiekorting Roemenië-productie: −8% vs. Duitsland-prijs, zelfde garantie gepresenteerd",
      "⚡ Snelle levering als USP: 6 weken garantie bij standaard-configuraties",
      "🔄 Inruilprogramma: oud wagenpark ingeleverd bij nieuwe Schmitz-order — drukt financiële drempel",
    ],
    stasResponse: "Positioneer STAS op wat Schmitz Roemenië NIET kan: aluminium kippers, CO₂-rapportage, hogere restwaarde na 7 jaar. TCO-berekening is de winnende kaart: STAS kost €3.000 meer bij aankoop maar bespaart €22.000 over 10 jaar door minder corrosie, hogere payload en betere restwaarde. CBAM: Schmitz Roemenië betaalt staal-CBAM; STAS aluminium is CBAM-neutraal.",
    watchSignal: "⚠️ Schmitz bereidt verdere prijsdaling voor op basis van Roemenië-schaalvoordelen. Verwacht −10–12% actie H2 2026.",
  },
  {
    name: "Krone",
    fullName: "Krone Fahrzeugwerk",
    flag: "🇩🇪",
    headquarters: "Spelle, Duitsland",
    color: "#e67e22",
    logo: "https://logo.clearbit.com/krone-trailer.com",
    threat: "gemiddeld",
    emoji: "🟠",
    financial: {
      revenue: "€1.9 mrd",
      revenueChange: "+1%",
      trend: "flat",
      marketShare: "~18% Europa",
      keyFact: "Post-overname Knapen + Schwarzmüller: integratiekosten drukken marge. Service-klachten gestegen in online forums.",
    },
    marketingMoves: [
      "📣 'Krone Profi Liner 2026' campagne — focus op curtainsider-segment, minder actief in kippers",
      "🔧 Service-netwerk uitbreiding na Schwarzmüller-overname — maar implementatie verloopt traag",
      "🌱 Duurzaamheidscommunicatie: CO₂-neutraliteit 2030 belofte — details nog vaag",
    ],
    salesTactics: [
      "📦 Bundelpakketten Krone + Schwarzmüller (zelflosser + kipper) — cross-sell na overname",
      "💳 Flexibele leasepakketten via Krone Financial Services",
      "🛡️ 'Overname service-garantie' — belofte aan bestaande Schwarzmüller-klanten dat service gelijk blijft",
    ],
    stasResponse: "Krone heeft integratiechaos post-overname Schwarzmüller. Service-klachten in forums zijn een directe opening. Bel proactief Krone/Schwarzmüller-klanten in BE, NL, FR met: 'Tevreden over uw service?' — en presenteer STAS als stabiel, lokaal alternatief.",
    watchSignal: "📊 Krone-integratie loopt tot eind 2026. Kortetermijn-kans om ontevreden Schwarzmüller-klanten over te nemen.",
  },
  {
    name: "Benalu",
    fullName: "Benalu",
    flag: "🇫🇷",
    headquarters: "Bailleul, Frankrijk",
    color: "#2980b9",
    logo: "https://logo.clearbit.com/benalu.com",
    threat: "gemiddeld",
    emoji: "🔵",
    financial: {
      revenue: "~€280 mln",
      revenueChange: "+5%",
      trend: "up",
      marketShare: "~8% aluminium Europa",
      keyFact: "Sterkste groeier in aluminium kippers Q1 2026. Profiteert van stijgende aluminiumvraag in agro- en recyclingsegment.",
    },
    marketingMoves: [
      "📣 'Benalu AL-Light' campagne — payload-voordeel (tot 800 kg extra) als centrale boodschap",
      "🌐 Nieuwe Franse website met TCO-calculator — probeert dezelfde aanpak als STAS",
      "🇫🇷 Sterk patriottisme-argument in Frankrijk: 'Fabriqué en France' als differentiator",
    ],
    salesTactics: [
      "💰 Prijscompetitief: Benalu positioneert zich als 'aluminium kwaliteit voor Schmitz-prijs'",
      "🤝 Dealer-netwerk uitbreiding België 2026 — directe bedreiging voor STAS thuismarkt",
      "📊 ROI-garantie: Benalu belooft payback in <3 jaar via payload-besparing",
    ],
    stasResponse: "Benalu is de meest directe aluminium concurrent. Differentieer op: (1) Belgische productie — STAS heeft kortere service-cyclus; (2) Restwaarde — STAS scoort hoger na 7 jaar; (3) Customisatie — STAS maatwerkopties zijn breder. Wees alert op Benalu-dealer opening in België.",
    watchSignal: "🚨 Benalu opent dealer in België H1 2026. Directe aanval op STAS thuismarkt. Identificeer kwetsbare Belgische klanten en verstevig relatie nu.",
  },
  {
    name: "Wielton",
    fullName: "Wielton Group",
    flag: "🇵🇱",
    headquarters: "Wieluń, Polen",
    color: "#8e44ad",
    logo: "https://logo.clearbit.com/wielton.com",
    threat: "laag",
    emoji: "🟣",
    financial: {
      revenue: "€420 mln",
      revenueChange: "+12%",
      trend: "up",
      marketShare: "~6% Europa",
      keyFact: "Snelste groeier Europa vanuit prijssegment. Exportgroei +28% buiten Polen in 2025. Nadert West-Europa via prijs-strategie.",
    },
    marketingMoves: [
      "💰 'Wielton Value' campagne — focus op laagste aankoopprijs in het segment",
      "🇪🇺 EU-kwaliteitslabel campagne — probeert 'Oost-Europees = laagkwalitatief' imago te counteren",
      "📊 Euro7-gereedheid communicatie — agressief gecommuniceerd in Polen en Tsjechië",
    ],
    salesTactics: [
      "💸 Volume-kortingen: −15% bij orders van 5+ trailers",
      "⚡ Snelle levering vanuit voorraad — standaard-kippers beschikbaar within 4 weken",
      "🔧 Lokale servicecentra Benelux in opbouw — gaat service-argument aanvallen",
    ],
    stasResponse: "Wielton is gevaarlijk in het prijssegment. Als klanten pure-prijs willen, verliest STAS. Positioneer scherp op TCO: Wielton staal vs. STAS aluminium — na 5 jaar is STAS goedkoper. CBAM-argument: Wielton Polen betaalt CBAM-staal surcharge; STAS aluminium Waregem is CBAM-neutraal.",
    watchSignal: "📈 Wielton breidt service-netwerk Benelux uit. Over 12–18 maanden sterkere concurrent in NL en BE. Begin nu met klantrelatie-versterking.",
  },
  {
    name: "Kraker",
    fullName: "Kraker Trailers",
    flag: "🇳🇱",
    headquarters: "Etten-Leur, Nederland",
    color: "#16a085",
    logo: "https://logo.clearbit.com/kraker.nl",
    threat: "gemiddeld",
    emoji: "🟢",
    financial: {
      revenue: "~€180 mln",
      revenueChange: "0%",
      trend: "flat",
      marketShare: "~45% zelflossers NL",
      keyFact: "Marktleider zelflossers Nederland. Stagnerende groei maar dominante marktpositie. Zwakke punt: gewicht — staal-platform limiteert payload.",
    },
    marketingMoves: [
      "🔧 'Kraker K-Force' zelflossercampagne — focus op duurzaamheid en betrouwbaarheid",
      "🇳🇱 Patriottisme-argument: 'Nederlands product, Nederlandse service'",
      "🤝 Vlootbeheer-partnerships met grote Nederlandse verladers (supermarktketens, recyclers)",
    ],
    salesTactics: [
      "🔄 Inruilprogramma oud Kraker-wagenpark — houdt klanten in het ecosysteem",
      "📋 Langetermijn-servicecontracten (5 jaar) — vergroot switching cost voor klanten",
      "💳 Kraker Financial: eigen financiering met lage instapdrempel voor kleine vloten",
    ],
    stasResponse: "Kraker is dominant in NL zelflossers. STAS aanpak: target Kraker-klanten die klagen over gewicht (actieve discussie in NL-groepen). Boodschap: 'Dezelfde functionaliteit, 200 kg lichter, meer payload.' Concrete calculatie per klant is de key — maak het concreet in euros.",
    watchSignal: "💬 Kraker-klanten vragen actief naar lichtere alternatieven in NL Facebook-groepen. Dit is het moment voor actieve STAS-outreach in dit segment.",
  },
];

const THREAT_STYLE: Record<string, { bg: string; text: string; label: string }> = {
  hoog:     { bg: "#f1062c10", text: "#be123c", label: "🔴 Hoge dreiging" },
  gemiddeld:{ bg: "#d9770610", text: "#92400e", label: "🟠 Gemiddelde dreiging" },
  laag:     { bg: "#3fa53510", text: "#15803d", label: "🟢 Lage dreiging" },
};

const TREND_ICON: Record<TrendDir, string> = { up: "📈", down: "📉", flat: "➡️" };

export default function CompetitorIntel() {
  const [active, setActive] = useState<string>("all");

  const visible = active === "all"
    ? COMPETITORS
    : COMPETITORS.filter(c => c.name === active);

  return (
    <section className="py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-[17px] font-black text-[#002856] tracking-tight leading-tight">
            🏁 Concurrent Intelligence
          </h2>
          <p className="text-[11px] text-[#002856]/40 font-semibold mt-0.5 tracking-tight">
            Financiële resultaten, marketingacties & salestactieken per concurrent
          </p>
        </div>

        {/* Filter pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => setActive("all")}
            className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full transition-all duration-150 ${
              active === "all" ? "bg-[#002856] text-white shadow-sm" : "bg-white text-[#002856]/45 border border-[#ebeff5] hover:text-[#002856]"
            }`}
          >
            Alle concurrenten
          </button>
          {COMPETITORS.map(c => (
            <button
              key={c.name}
              onClick={() => setActive(active === c.name ? "all" : c.name)}
              className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full transition-all duration-150 ${
                active === c.name ? "bg-[#002856] text-white shadow-sm" : "bg-white text-[#002856]/45 border border-[#ebeff5] hover:text-[#002856]"
              }`}
            >
              <CompanyLogo logo={c.logo} name={c.name} color={c.color} size={14} />
              <span>{c.flag}</span>
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="space-y-4">
        {visible.map((comp) => {
          const threatS = THREAT_STYLE[comp.threat];
          return (
            <div
              key={comp.name}
              className="bg-white rounded-3xl overflow-hidden"
              style={{
                boxShadow: "0 2px 16px rgba(0,40,85,0.08)",
                border: "0.5px solid rgba(0,40,85,0.07)",
              }}
            >
              {/* Competitor header */}
              <div className="flex items-center gap-4 px-6 py-5 border-b border-[#f0f0f0]">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "#fff", border: `1.5px solid ${comp.color}22`, boxShadow: `0 2px 8px ${comp.color}12` }}
                >
                  <CompanyLogo logo={comp.logo} name={comp.name} color={comp.color} size={36} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-black text-[#002856] text-[16px] tracking-tight">
                      <GlossaryTip term={comp.name}>{comp.fullName}</GlossaryTip>
                    </h3>
                    <span className="text-[15px] leading-none">{comp.flag}</span>
                    <span
                      className="text-[9px] font-black px-2.5 py-1 rounded-full"
                      style={{ background: threatS.bg, color: threatS.text }}
                    >
                      {threatS.label}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#002856]/35 font-semibold mt-0.5">📍 {comp.headquarters}</p>
                </div>

                {/* Financial snapshot */}
                <div className="hidden sm:flex items-center gap-5 flex-shrink-0 text-right">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.2em] text-[#002856]/25 mb-0.5">Omzet</p>
                    <p className="text-[15px] font-black text-[#002856]">{comp.financial.revenue}</p>
                    <p className="text-[10px] font-bold" style={{ color: comp.financial.trend === "up" ? "#3fa535" : comp.financial.trend === "down" ? "#f1062c" : "#94a3b8" }}>
                      {TREND_ICON[comp.financial.trend]} {comp.financial.revenueChange}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.2em] text-[#002856]/25 mb-0.5">Marktaandeel</p>
                    <p className="text-[13px] font-black text-[#002856]">{comp.financial.marketShare}</p>
                  </div>
                </div>
              </div>

              {/* Body — 3 columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-[#f0f0f0]">

                {/* Financial detail */}
                <div className="px-5 py-4">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#002856]/30 mb-3">
                    💰 Financieel overzicht
                  </p>
                  {/* Mobile revenue */}
                  <div className="flex items-center gap-3 mb-3 sm:hidden">
                    <span className="text-[14px] font-black text-[#002856]">{comp.financial.revenue}</span>
                    <span className="text-[10px] font-bold" style={{ color: comp.financial.trend === "up" ? "#3fa535" : "#f1062c" }}>
                      {TREND_ICON[comp.financial.trend]} {comp.financial.revenueChange}
                    </span>
                    <span className="text-[11px] text-[#002856]/50 font-semibold">{comp.financial.marketShare}</span>
                  </div>
                  <p className="text-[12px] text-[#002856]/60 leading-relaxed font-medium">{comp.financial.keyFact}</p>
                </div>

                {/* Marketing moves */}
                <div className="px-5 py-4">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#002856]/30 mb-3">
                    📣 Marketing acties
                  </p>
                  <div className="space-y-2">
                    {comp.marketingMoves.map((m, i) => (
                      <p key={i} className="text-[12px] text-[#002856]/60 leading-relaxed">{m}</p>
                    ))}
                  </div>
                </div>

                {/* Sales tactics */}
                <div className="px-5 py-4">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#002856]/30 mb-3">
                    🎯 Sales tactieken
                  </p>
                  <div className="space-y-2">
                    {comp.salesTactics.map((t, i) => (
                      <p key={i} className="text-[12px] text-[#002856]/60 leading-relaxed">{t}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* STAS response + watch signal */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-[#f0f0f0] border-t border-[#f0f0f0]">
                <div className="px-5 py-4" style={{ background: "linear-gradient(135deg, #f0f6ff, #e8f4ff)" }}>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#002856]/40 mb-2">
                    🛡️ STAS-antwoord op {comp.name}
                  </p>
                  <p className="text-[12px] text-[#002856]/70 leading-relaxed font-semibold">{comp.stasResponse}</p>
                </div>
                <div className="px-5 py-4" style={{ background: "linear-gradient(135deg, #fff8f0, #fff3e0)" }}>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#b45309] mb-2">
                    📡 Watchsignaal
                  </p>
                  <p className="text-[12px] text-[#92400e] leading-relaxed font-semibold">{comp.watchSignal}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
