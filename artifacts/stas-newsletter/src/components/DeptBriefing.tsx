import { useState } from "react";
import {
  Users, ShoppingCart, Megaphone, UserCog, ChevronRight, AlertTriangle,
  TrendingUp, MessageSquare, Target, Lightbulb
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageContext";

type Dept = "sales" | "marketing" | "procurement" | "hr";

const DEPT_CONFIG: Record<Dept, { icon: typeof Users; label: string; color: string; bg: string }> = {
  sales:       { icon: Users,       label: "Sales",       color: "#002856", bg: "#002856" },
  marketing:   { icon: Megaphone,   label: "Marketing",   color: "#3fa535", bg: "#3fa535" },
  procurement: { icon: ShoppingCart,label: "Procurement", color: "#d97706", bg: "#d97706" },
  hr:          { icon: UserCog,     label: "HR",          color: "#7c3aed", bg: "#7c3aed" },
};

// Per-country customer cost/km data from STAS Sales Insight Report April 2026
const COUNTRY_DATA = [
  { flag: "🇧🇪", name: "België",        kmYear: 120_000, janKm: 1.42, aprKm: 1.51, deltaKm: "+6.2%", deltaYear: "+€10.594", dieselChange: "+24%", fuel: "€2.14/L" },
  { flag: "🇳🇱", name: "Nederland",     kmYear: 115_000, janKm: 1.52, aprKm: 1.64, deltaKm: "+8.2%", deltaYear: "+€14.314", dieselChange: "+30%", fuel: "€2.46/L" },
  { flag: "🇩🇪", name: "Duitsland",     kmYear: 125_000, janKm: 1.48, aprKm: 1.57, deltaKm: "+6.2%", deltaYear: "+€11.498", dieselChange: "+26%", fuel: "€2.11/L" },
  { flag: "🇫🇷", name: "Frankrijk",     kmYear: 120_000, janKm: 1.45, aprKm: 1.55, deltaKm: "+6.7%", deltaYear: "+€11.671", dieselChange: "+25%", fuel: "€2.17/L" },
  { flag: "🇬🇧", name: "UK",            kmYear: 110_000, janKm: 1.51, aprKm: 1.62, deltaKm: "+7.3%", deltaYear: "+£12.100", dieselChange: "+17%", fuel: "£1.82/L" },
  { flag: "🇵🇱", name: "Polen",         kmYear: 130_000, janKm: 1.18, aprKm: 1.27, deltaKm: "+7.6%", deltaYear: "+€11.700", dieselChange: "+22%", fuel: "€1.74/L" },
];

const SALES_CONTENT = {
  headline: "Spreek uw klant zijn taal: cost/km",
  keyMessage: "De trailer is 5% van de totale kostprijs per km. Maar het is de enige investering die uw brandstofverbruik, payload, onderhoudskosten én restwaarde beïnvloedt. Wanneer alles stijgt — brandstof, financiering, tol — is de trailer de enige hefboom die u nog kunt controleren.",
  actions: [
    { icon: MessageSquare, text: "Open elk gesprek met: 'Hoe managt u de brandstofkostenstijging? Hebt u uw tarief al kunnen aanpassen?' — Dit raakt elke operator." },
    { icon: Target, text: "Bij de prijsvraag: 'Ja, de trailer is €3.000 duurder. Dat is €0.004/km. Uw diesel alleen al kost u €0.08/km extra.' — 20× meer impact." },
    { icon: TrendingUp, text: "Op payload: 'Onze lichtere trailer bespaart 100-200 kg tarra. Bij 33L/100km en €2.14/L is dat reëel geld over 120.000 km.'" },
    { icon: Lightbulb, text: "Op residuwaarde: 'Onze restwaarde is het hoogst in de markt. Dat verlaagt uw effectieve maandelijkse betaling én u krijgt meer terug na 7 jaar.'" },
  ],
  questions: [
    "Wat is uw huidige cost per km? Hoe is dit veranderd sinds januari?",
    "Hoeveel van de dieselstijging hebt u kunnen doorrekenen aan uw tarieven?",
    "Wanneer loopt uw huidige trailer-lease af? Hebt u de nieuwe financieringstarieven al gezien?",
    "Wat is uw gemiddeld payload-gebruik? Laat u tonnen liggen?",
    "Hoeveel ongeplande onderhoudsdagen had u vorig jaar?",
  ],
};

const MARKETING_CONTENT = {
  headline: "Positionering: STAS als de logische keuze in moeilijke tijden",
  keyMessage: "De markt krimpt (-8,2% ACEA Q1 2026). Merktrouw daalt. Klanten vergelijken meer dan ooit. Dit is het moment om scherp te zijn op differentiatieverhalen die resoneren bij een operator onder kostendruk.",
  actions: [
    { icon: Target, text: "Campagne-trigger: 'Alles stijgt. Uw trailer hoeft dat niet.' — Positioneer STAS als kostenbeheersing, niet als premium." },
    { icon: TrendingUp, text: "CBAM-voordeel uitspelen: STAS = Europese fabrikant = CBAM-bestendig product. Importconcurrenten betalen €50-80/t extra op staal en aluminium." },
    { icon: MessageSquare, text: "Segment-focus in campagnes: agro- en recyclingsegment blijft groeien (+8,1% structureel). Constructie tijdelijk op pauze. Richt budgetten scherp." },
    { icon: Lightbulb, text: "TCO-calculator beschikbaar maken voor prospects: '€3.000 meer nu vs. €22.000 minder over 10 jaar' — maak dit concreet en downloadbaar." },
  ],
  questions: [
    "Hebben wij per land een landingspagina met de lokale brandstofprijzen en kosten/km?",
    "Is onze CBAM-positionering zichtbaar op de website en in offertes?",
    "Versturen wij maandelijks een klantbrief met marktintelligentie zoals deze?",
    "Welke segmenten (agro, recycling, bouw) hebben prioriteit dit kwartaal?",
  ],
};

const PROCUREMENT_CONTENT = {
  headline: "Inkoopsignalen: 3 prijzen die de kostprijsrekening bepalen",
  keyMessage: "Aluminium +21% (LME $2.900→$3.520/t). Gas (TTF) +52% (€33→€50/MWh). CBAM operationeel: €50-80/t surcharge op importstaal en -aluminium. De €3.000-stijging per trailer is niet marginaal — het is grondstofrealiteit. De volgende inkoopvraag is: hoe lang houdt dit aan?",
  actions: [
    { icon: AlertTriangle, text: "URGENT: Aluminium blootgestelde contracten Q3 herzien. Forward-dekking afsluiten bij huidige niveaus (€3.259/t) vóór verdere stijging." },
    { icon: ShoppingCart, text: "Gas (TTF) €50/MWh: productiekosten staal- en laswerk gestegen. Energie-surcharges van toeleveranciers verwachten en onderhandelen." },
    { icon: Target, text: "CBAM-monitoring: leveranciers buiten EU controleren op CBAM-impact. Europese sourcing voorkeursoptie voor CBAM-bestendigheid." },
    { icon: TrendingUp, text: "Medias (Roemenië = EU): productie valt buiten CBAM. Staalchassis Medias + aluminiumopbouw Waregem = structureel kostencompetitief." },
  ],
  questions: [
    "Welke aluminiuminkoopcontracten lopen af voor Q3? Zijn deze afgedekt?",
    "Welke leveranciers leveren materialen van buiten de EU? Wat is de CBAM-impact?",
    "Is de energiekostenstijging (+50% gas) al doorgerekend door onze toeleveranciers?",
    "Wat is de actuele voorraadpositie aluminium voor de productielijn?",
  ],
};

const HR_CONTENT = {
  headline: "Marktcontext voor HR: markt krimpt, talent behoud wordt kritiek",
  keyMessage: "De trailermarkt krimpt -8,2% in Q1 2026. Overcapaciteit is structureel. Competitieve druk stijgt. In deze context is het vasthouden van technische know-how en gemotiveerde verkoopteams een strategisch voordeel voor STAS.",
  actions: [
    { icon: Users, text: "Verkoopteam versterken met marktintelligentie: zorg dat elk salesteamlid deze briefing wekelijks ontvangt — het maakt hen competenter in klantgesprekken." },
    { icon: Target, text: "Technische functies: schaarsheid aan trailer-technici in België en Nederland stijgt door marktconsolidatie (Krone kocht Knapen + Schwarzmüller)." },
    { icon: Lightbulb, text: "Opleidingsprioriteit: STAS-specific TCO-training voor sales — de nummers uit de briefing moeten uit het hoofd gekend zijn per land." },
    { icon: TrendingUp, text: "Medias (Roemenië) team: competentie-opbouw aluminium aanhangwagen is strategisch voor de lange termijn productie-backup." },
  ],
  questions: [
    "Hebben alle salesmedewerkers toegang tot deze wekelijkse briefing?",
    "Is er een TCO-opleiding gepland voor het verkoopteam Q2 2026?",
    "Hoe positioneren wij STAS als werkgever ten opzichte van Schmitz, Krone en Benalu?",
    "Zijn er open functies op Medias die de groeiende aluminium-activiteit ondersteunen?",
  ],
};

const DEPT_CONTENT: Record<Dept, typeof SALES_CONTENT> = {
  sales: SALES_CONTENT,
  marketing: MARKETING_CONTENT,
  procurement: PROCUREMENT_CONTENT,
  hr: HR_CONTENT,
};

export default function DeptBriefing() {
  const { lang } = useLang();
  const [activeDept, setActiveDept] = useState<Dept>("sales");

  const cfg = DEPT_CONFIG[activeDept];
  const content = DEPT_CONTENT[activeDept];
  const Icon = cfg.icon;

  return (
    <section className="py-8 border-t border-[#ebeff5]">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#002856]/35 mb-1">Departementsbriefing</p>
          <h2 className="text-xl font-bold text-[#002856] leading-tight">Concrete acties per departement</h2>
          <p className="text-xs text-[#002856]/50 mt-0.5 font-medium">Gebaseerd op STAS Sales Insight Report · April 2026</p>
        </div>

        {/* Department tabs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {(Object.entries(DEPT_CONFIG) as [Dept, typeof DEPT_CONFIG["sales"]][]).map(([key, c]) => {
            const DIcon = c.icon;
            const isActive = activeDept === key;
            return (
              <button
                key={key}
                onClick={() => setActiveDept(key)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-150 border",
                  isActive
                    ? "text-white border-transparent shadow-md"
                    : "bg-white text-[#002856]/50 border-[#ebeff5] hover:border-[#002856]/20 hover:text-[#002856]"
                )}
                style={isActive ? { background: c.bg } : {}}
              >
                <DIcon className="h-3.5 w-3.5" />
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left — key message + actions */}
        <div className="lg:col-span-2 space-y-4">
          {/* Key message */}
          <div
            className="rounded-2xl p-5"
            style={{ background: `linear-gradient(135deg, ${cfg.color}08 0%, ${cfg.color}15 100%)`, border: `1.5px solid ${cfg.color}20` }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: cfg.bg }}
              >
                <Icon className="h-4 w-4 text-white" />
              </div>
              <p className="text-xs font-bold text-[#002856]/70 uppercase tracking-widest">{content.headline}</p>
            </div>
            <p className="text-sm text-[#002856]/80 leading-relaxed font-medium italic">
              "{content.keyMessage}"
            </p>
          </div>

          {/* Action cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {content.actions.map((action, i) => {
              const AIcon = action.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-xl p-4 flex gap-3 border border-[#ebeff5]"
                  style={{ boxShadow: "0 2px 8px rgba(0,40,85,0.06)" }}
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: `${cfg.bg}18` }}
                  >
                    <AIcon className="h-3.5 w-3.5" style={{ color: cfg.bg }} />
                  </div>
                  <p className="text-xs text-[#002856]/70 leading-relaxed">{action.text}</p>
                </div>
              );
            })}
          </div>

          {/* Questions to ask */}
          <div className="bg-white rounded-2xl p-5 border border-[#ebeff5]" style={{ boxShadow: "0 2px 8px rgba(0,40,85,0.06)" }}>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#002856]/35 mb-3 flex items-center gap-1.5">
              <MessageSquare className="h-3 w-3" />
              {activeDept === "sales" ? "Vragen voor uw klant" : "Interne vragen voor het team"}
            </p>
            <ul className="space-y-2">
              {content.questions.map((q, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <ChevronRight className="h-3.5 w-3.5 text-[#3fa535] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#002856]/70 leading-relaxed">{q}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right — per-country cost/km table (sales) or static cards (others) */}
        <div className="space-y-4">
          {activeDept === "sales" ? (
            <>
              <div className="bg-white rounded-2xl overflow-hidden border border-[#ebeff5]" style={{ boxShadow: "0 2px 8px rgba(0,40,85,0.06)" }}>
                <div
                  className="px-4 py-3 flex items-center gap-2"
                  style={{ background: "linear-gradient(135deg, #002856, #003d80)" }}
                >
                  <TrendingUp className="h-4 w-4 text-[#3fa535]" />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white">Cost/km per land · Q1 impact</p>
                </div>
                <div className="divide-y divide-[#ebeff5]">
                  {COUNTRY_DATA.map((c) => (
                    <div key={c.name} className="flex items-center justify-between px-4 py-2.5 hover:bg-[#f8f9fc] transition-colors">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-base flex-shrink-0">{c.flag}</span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#002856] leading-none">{c.name}</p>
                          <p className="text-[10px] text-[#002856]/40 mt-0.5 font-mono">
                            {c.fuel} <span className="text-[#f1062c] font-bold">{c.dieselChange}</span>
                          </p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs font-bold text-[#f1062c]">{c.deltaYear}</p>
                        <p className="text-[10px] text-[#002856]/40 font-mono">
                          €{c.janKm.toFixed(2)} → €{c.aprKm.toFixed(2)}/km
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2.5 bg-[#f8f9fc] border-t border-[#ebeff5]">
                  <p className="text-[9px] text-[#002856]/35 font-medium">Bron: STAS Sales Insight Report · April 2026</p>
                  <p className="text-[9px] text-[#002856]/35 font-medium">44T GCW · 33L/100km · Euribor 2.10%</p>
                </div>
              </div>

              {/* The key insight card */}
              <div
                className="rounded-2xl p-4"
                style={{ background: "linear-gradient(135deg, #3fa535 0%, #2d8526 100%)" }}
              >
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/60 mb-2">Kern-inzicht</p>
                <p className="text-sm font-bold text-white leading-relaxed">
                  "De trailer is 5% van de totale cost/km. Maar hij beïnvloedt brandstof, payload, onderhoud en restwaarde — alles waar de klant op aangesproken wil worden."
                </p>
              </div>
            </>
          ) : activeDept === "procurement" ? (
            <div className="bg-white rounded-2xl overflow-hidden border border-[#ebeff5]" style={{ boxShadow: "0 2px 8px rgba(0,40,85,0.06)" }}>
              <div className="px-4 py-3" style={{ background: "linear-gradient(135deg, #d97706, #b45309)" }}>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white">Grondstofprijzen · Impact</p>
              </div>
              <div className="divide-y divide-[#ebeff5]">
                {[
                  { label: "Aluminium (LME)", jan: "$2.900/t", apr: "$3.520/t", pct: "+21%", alert: true },
                  { label: "Gas (TTF)",        jan: "€33/MWh",  apr: "€50/MWh",  pct: "+52%", alert: true },
                  { label: "Diesel BE",        jan: "€1.72/L",  apr: "€2.14/L",  pct: "+24%", alert: true },
                  { label: "EURIBOR 3M",       jan: "2.05%",    apr: "2.10%",    pct: "+0.05%", alert: false },
                  { label: "CBAM surcharge",   jan: "€0",       apr: "€50-80/t", pct: "ACTIEF", alert: true },
                  { label: "Trailer prijs",    jan: "€62.000",  apr: "€65.000",  pct: "+4.8%", alert: false },
                ].map((r) => (
                  <div key={r.label} className="flex items-center justify-between px-4 py-2.5 hover:bg-[#f8f9fc]">
                    <div>
                      <p className="text-xs font-semibold text-[#002856]">{r.label}</p>
                      <p className="text-[10px] text-[#002856]/40 font-mono">{r.jan} → {r.apr}</p>
                    </div>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full",
                      r.alert ? "bg-[#f1062c]/10 text-[#f1062c]" : "bg-[#3fa535]/10 text-[#15803d]"
                    )}>{r.pct}</span>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 bg-[#f8f9fc] border-t border-[#ebeff5]">
                <p className="text-[9px] text-[#002856]/35 font-medium">Bron: LME, TTF/ICE, tolls.eu, EMMI · April 2026</p>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-5 border border-[#ebeff5]" style={{ boxShadow: "0 2px 8px rgba(0,40,85,0.06)" }}>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#002856]/35 mb-3">Marktcontext</p>
              <div className="space-y-3">
                {[
                  { label: "Trailermarkt Europa Q1", value: "-8,2%", note: "ACEA registraties" },
                  { label: "Kipper + zelflosser outlook", value: "+8,1% CAGR", note: "BCG 2030 analyse" },
                  { label: "Schmitz Roemenië", value: "15.000 kippers/jr", note: "8% goedkoper" },
                  { label: "Krone acquisitie", value: "Knapen + Schwarzmüller", note: "Consolidatie" },
                  { label: "STAS doelstelling", value: "75-100% marktherst.", note: "Profitable growth" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start justify-between gap-2 py-1.5 border-b border-[#ebeff5] last:border-0">
                    <div>
                      <p className="text-xs font-semibold text-[#002856] leading-tight">{item.label}</p>
                      <p className="text-[10px] text-[#002856]/40 mt-0.5">{item.note}</p>
                    </div>
                    <span className="text-xs font-bold text-[#002856] text-right flex-shrink-0">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
