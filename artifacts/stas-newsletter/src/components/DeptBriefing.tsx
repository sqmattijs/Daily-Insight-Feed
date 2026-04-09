import { cn } from "@/lib/utils";
import GlossaryTip from "@/components/GlossaryTip";

export type Dept = "sales" | "marketing" | "procurement" | "hr";

const DEPT_TABS: { key: Dept; emoji: string; label: string; color: string }[] = [
  { key: "sales",       emoji: "🎯", label: "Sales",       color: "#002856" },
  { key: "marketing",   emoji: "📣", label: "Marketing",   color: "#3fa535" },
  { key: "procurement", emoji: "🛒", label: "Inkoop",      color: "#b45309" },
  { key: "hr",          emoji: "👥", label: "HR",          color: "#6d28d9" },
];

const COUNTRY_DATA = [
  { flag: "🇧🇪", name: "België",    deltaYear: "+€10.594", deltaKm: "+6.2%", dieselChange: "+24%", fuel: "€2.14/L" },
  { flag: "🇳🇱", name: "Nederland", deltaYear: "+€14.314", deltaKm: "+8.2%", dieselChange: "+30%", fuel: "€2.46/L" },
  { flag: "🇩🇪", name: "Duitsland", deltaYear: "+€11.498", deltaKm: "+6.2%", dieselChange: "+26%", fuel: "€2.11/L" },
  { flag: "🇫🇷", name: "Frankrijk", deltaYear: "+€11.671", deltaKm: "+6.7%", dieselChange: "+25%", fuel: "€2.17/L" },
];

type Action = { emoji: string; title: string; detail: string };
type Question = { emoji: string; text: string };

interface DeptContent {
  keyMessage: string;
  source: string;
  actions: Action[];
  questions: Question[];
  extraBlock?: React.ReactNode;
}

const SALES_CONTENT: DeptContent = {
  keyMessage: "De trailer is 5% van de totale kostprijs per km — maar het is de enige investering die brandstofverbruik, payload, onderhoud én restwaarde tegelijk beïnvloedt. Wanneer alles stijgt, is de trailer de enige hefboom die de klant nog kan controleren.",
  source: "STAS Sales Insight Report · April 2026",
  actions: [
    { emoji: "💬", title: "Open met brandstof", detail: "Vraag: 'Hoe managt u de brandstofkostenstijging? Hebt u uw tarief al kunnen aanpassen?' — Dit raakt elke operator en opent het gesprek." },
    { emoji: "⚡", title: "Draai de prijsvraag om", detail: "'Ja, de trailer is €3.000 duurder. Dat is €0.004/km. Uw diesel kostte u al €0.08/km extra — 20× meer impact.' Laat de klant de rekensom zelf maken." },
    { emoji: "⚖️", title: "Speel payload-voordeel uit", detail: "'Onze lichtere trailer bespaart 100–200 kg tarra. Bij 33L/100km en €2.14/L is dat reëel geld over 120.000 km/jaar.'" },
    { emoji: "🏆", title: "Restwaarde als slotargument", detail: "'Onze restwaarde is het hoogst in de markt. Dat verlaagt uw effectieve maandelijkse betaling én u krijgt meer terug na 7 jaar.'" },
  ],
  questions: [
    { emoji: "❓", text: "Wanneer loopt uw huidige trailer-lease af? Hebt u de nieuwe financieringstarieven al gezien?" },
    { emoji: "❓", text: "Wat is uw huidige cost per km? Hoe is dit veranderd sinds januari 2026?" },
    { emoji: "❓", text: "Hoeveel van de dieselstijging hebt u kunnen doorrekenen aan uw tarieven?" },
    { emoji: "❓", text: "Wat is uw gemiddeld payload-gebruik? Laat u tonnen liggen?" },
    { emoji: "❓", text: "Hoeveel ongeplande onderhoudsdagen had u vorig jaar?" },
  ],
  extraBlock: (
    <div className="mt-4 rounded-lg overflow-hidden border border-[#ebeff5]">
      <div className="px-4 py-2.5 bg-[#002856]">
        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/70">📊 Extra kostenstijging per land · Jan–Apr 2026</p>
      </div>
      <div className="bg-white divide-y divide-[#f0f0f0]">
        {COUNTRY_DATA.map(c => (
          <div key={c.flag} className="flex items-center px-4 py-2 gap-3 text-xs">
            <span className="text-base w-7 flex-shrink-0">{c.flag}</span>
            <span className="font-semibold text-[#002856] w-20 flex-shrink-0">{c.name}</span>
            <span className="font-black text-[#f1062c]">{c.deltaYear}/jaar</span>
            <span className="text-[#002856]/40 font-medium ml-auto">{c.dieselChange} diesel · {c.fuel}</span>
          </div>
        ))}
      </div>
    </div>
  ),
};

const MARKETING_CONTENT: DeptContent = {
  keyMessage: "De markt krimpt (−8,2% ACEA Q1 2026). Merktrouw daalt. Klanten vergelijken meer dan ooit. Dit is het moment om scherp te zijn op differentiatie die resoneert bij operators onder kostendruk.",
  source: "ACEA Q1 2026 · STAS Marketing Analyse",
  actions: [
    { emoji: "📢", title: "Campagne-boodschap: kostenbeheersing", detail: "'Alles stijgt. Uw trailer hoeft dat niet.' — Positioneer STAS als kostenbeheersing, niet als premium merk." },
    { emoji: "🌍", title: "CBAM als verkoopargument", detail: (<><GlossaryTip term="CBAM">CBAM</GlossaryTip> is operationeel. Importconcurrenten betalen €50–80/t extra. STAS als Europees product is CBAM-neutraal — maak dit zichtbaar in offertes en campagnes.</>) as unknown as string },
    { emoji: "🎯", title: "Segmenteer campagnebudget", detail: "Agro- en recyclingsegment groeien +8,1% structureel. Constructie tijdelijk op pauze. Richt budgetten op groeiende segmenten dit kwartaal." },
    { emoji: "🧮", title: "TCO-calculator als leadgenerator", detail: (<><GlossaryTip term="TCO">TCO</GlossaryTip>-calculator beschikbaar maken voor prospects: '€3.000 meer nu vs. €22.000 minder over 10 jaar' — concreet, per land, downloadbaar.</>) as unknown as string },
  ],
  questions: [
    { emoji: "❓", text: "Hebben wij per land een landingspagina met lokale brandstofprijzen en cost/km?" },
    { emoji: "❓", text: (<>Is onze <GlossaryTip term="CBAM">CBAM</GlossaryTip>-positionering zichtbaar op de website en in offertes?</>) as unknown as string },
    { emoji: "❓", text: "Versturen wij maandelijks een klantbrief met marktintelligentie zoals deze briefing?" },
    { emoji: "❓", text: "Welke segmenten (agro, recycling, bouw) hebben prioriteit dit kwartaal?" },
  ],
};

const PROCUREMENT_CONTENT: DeptContent = {
  keyMessage: (<>Aluminium +21% (<GlossaryTip term="LME">LME</GlossaryTip> $2.900→$3.520/t). Gas (<GlossaryTip term="TTF">TTF</GlossaryTip>) +52% (€33→€50/MWh). <GlossaryTip term="CBAM">CBAM</GlossaryTip> operationeel: €50–80/t surcharge op importstaal en -aluminium. De €3.000-stijging per trailer is grondstofrealiteit.</>) as unknown as string,
  source: "LME spotprijs · TTF benchmark · EC CBAM-register",
  actions: [
    { emoji: "🚨", title: "Aluminiumcontracten Q3 — nu herzien", detail: "Forward-dekking afsluiten bij huidige niveaus ($3.520/t) vóór verdere stijging. Blootgestelde contracten voor Q3 identificeren en afdekken." },
    { emoji: "⚡", title: "Energiesurcharges verwachten", detail: "Gas (TTF) op €50/MWh: productiekosten staal- en laswerk gestegen. Energiesurcharges van toeleveranciers anticiperen en proactief onderhandelen." },
    { emoji: "🇪🇺", title: "CBAM-monitoring leveranciers", detail: (<>Welke leveranciers leveren van buiten de EU? <GlossaryTip term="CBAM">CBAM</GlossaryTip> = €50–80/t extra op importstaal/-aluminium. Europese sourcing is de voorkeursoptie.</>) as unknown as string },
    { emoji: "🏭", title: "Medias (Roemenië) strategisch inzetten", detail: (<><GlossaryTip term="Medias">Medias</GlossaryTip>-productie valt buiten CBAM. Staalchassis Medias + aluminiumopbouw Waregem = optimale kostensplitsing met Europees keurmerk.</>) as unknown as string },
  ],
  questions: [
    { emoji: "❓", text: "Welke aluminiumcontracten lopen af voor Q3? Zijn deze afgedekt?" },
    { emoji: "❓", text: (<>Welke leveranciers leveren buiten de EU? Wat is de concrete <GlossaryTip term="CBAM">CBAM</GlossaryTip>-impact per leverancier?</>) as unknown as string },
    { emoji: "❓", text: "Is de energiekostenstijging (+52% gas) al doorgerekend door onze toeleveranciers?" },
    { emoji: "❓", text: "Wat is de actuele voorraadpositie aluminium voor de productielijn?" },
  ],
};

const HR_CONTENT: DeptContent = {
  keyMessage: "De trailermarkt krimpt −8,2% in Q1 2026. Overcapaciteit is structureel. In deze context is het vasthouden van technische know-how en gemotiveerde verkoopteams een strategisch voordeel voor STAS.",
  source: "ACEA Q1 2026 · HR Strategienota STAS",
  actions: [
    { emoji: "📚", title: "Elk salesteamlid ontvangt deze briefing", detail: "Zorg dat elke salesmedewerker wekelijks toegang heeft tot de marktintelligentie — competentere verkopers winnen meer opdrachten in een krimpende markt." },
    { emoji: "🎓", title: "TCO-training Q2 plannen", detail: (<>De <GlossaryTip term="TCO">TCO</GlossaryTip>-argumenten moeten uit het hoofd gekend zijn per land. Plan een gerichte opleiding Q2 2026 voor het volledige verkoopteam.</>) as unknown as string },
    { emoji: "🔧", title: "Technisch talent actief vasthouden", detail: (<>Marktconsolidatie door <GlossaryTip term="Krone">Krone</GlossaryTip> (kocht Knapen + Schwarzmüller) vergroot de schaarsheid aan technische profielen. Retentie = strategisch voordeel nu.</>) as unknown as string },
    { emoji: "🌍", title: "Medias-team competentie opbouwen", detail: (<><GlossaryTip term="Medias">Medias</GlossaryTip>-team in Roemenië: aluminiumexpertise is investering in de lange termijn. Zijn er open functies die de groeiende activiteit ondersteunen?</>) as unknown as string },
  ],
  questions: [
    { emoji: "❓", text: "Hebben alle salesmedewerkers toegang tot de wekelijkse briefing?" },
    { emoji: "❓", text: (<>Is er een <GlossaryTip term="TCO">TCO</GlossaryTip>-opleiding gepland voor het verkoopteam Q2 2026?</>) as unknown as string },
    { emoji: "❓", text: (<>Hoe positioneren wij STAS als werkgever tegenover <GlossaryTip term="Schmitz">Schmitz</GlossaryTip>, <GlossaryTip term="Krone">Krone</GlossaryTip> en <GlossaryTip term="Benalu">Benalu</GlossaryTip>?</>) as unknown as string },
    { emoji: "❓", text: "Zijn er open functies op Medias die de groeiende aluminium-activiteit ondersteunen?" },
  ],
};

const DEPT_CONTENT: Record<Dept, DeptContent> = {
  sales: SALES_CONTENT,
  marketing: MARKETING_CONTENT,
  procurement: PROCUREMENT_CONTENT,
  hr: HR_CONTENT,
};

interface DeptBriefingProps {
  activeDept: Dept;
  onDeptChange: (dept: Dept) => void;
}

export default function DeptBriefing({ activeDept, onDeptChange }: DeptBriefingProps) {
  const tab = DEPT_TABS.find(t => t.key === activeDept)!;
  const content = DEPT_CONTENT[activeDept];

  return (
    <section className="py-6">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-[17px] font-black text-[#002856] tracking-tight leading-tight">
          Concrete acties per departement
        </h2>
        <p className="text-[11px] text-[#002856]/40 font-semibold mt-0.5 tracking-tight">
          Gebaseerd op marktintelligentie — Week 7 april 2026
        </p>
      </div>

      {/* Department tab bar */}
      <div className="flex items-center gap-2 mb-6 border-b border-[#ebeff5] pb-0">
        {DEPT_TABS.map(t => {
          const isActive = activeDept === t.key;
          return (
            <button
              key={t.key}
              onClick={() => onDeptChange(t.key)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 text-[12px] font-bold transition-all duration-150 border-b-2 -mb-px",
                isActive
                  ? "text-[#002856] border-[#002856]"
                  : "text-[#002856]/40 border-transparent hover:text-[#002856]/70 hover:border-[#002856]/20"
              )}
            >
              <span>{t.emoji}</span>
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content — 2 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left — actions (2/3 width) */}
        <div className="lg:col-span-2 space-y-4">
          {/* Key message */}
          <div className="bg-white rounded-xl border border-[#ebeff5] px-5 py-4">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#002856]/35 mb-2">
              {tab.emoji} Kernboodschap {tab.label} · <span className="font-semibold normal-case tracking-normal">{content.source}</span>
            </p>
            <p className="text-[13px] text-[#002856]/75 leading-relaxed font-medium italic">
              "{content.keyMessage}"
            </p>
          </div>

          {/* Numbered actions */}
          <div className="bg-white rounded-xl border border-[#ebeff5] overflow-hidden">
            <div className="px-5 py-3 border-b border-[#f0f0f0]">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#002856]/35">
                ✅ Acties voor deze week
              </p>
            </div>
            <div className="divide-y divide-[#f5f5f7]">
              {content.actions.map((action, i) => (
                <div key={i} className="flex items-start gap-4 px-5 py-4">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black text-white flex-shrink-0 mt-0.5"
                    style={{ background: tab.color }}
                  >
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">{action.emoji}</span>
                      <p className="text-[13px] font-bold text-[#002856] leading-tight">{action.title}</p>
                    </div>
                    <p className="text-[12px] text-[#002856]/60 leading-relaxed">
                      {action.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Extra block (e.g., country table for sales) */}
          {content.extraBlock}
        </div>

        {/* Right — questions (1/3 width) */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-[#ebeff5] overflow-hidden sticky top-20">
            <div className="px-5 py-3 border-b border-[#f0f0f0]">
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#002856]/35">
                ❓ Vragen voor uw klant
              </p>
            </div>
            <div className="divide-y divide-[#f5f5f7]">
              {content.questions.map((q, i) => (
                <div key={i} className="flex items-start gap-3 px-5 py-3.5">
                  <span className="text-[#002856]/25 font-black text-[11px] flex-shrink-0 mt-0.5 w-4">{i + 1}.</span>
                  <p className="text-[12px] text-[#002856]/65 leading-relaxed">{q.text}</p>
                </div>
              ))}
            </div>
            <div className="px-5 py-3 bg-[#f9fafb] border-t border-[#f0f0f0]">
              <p className="text-[10px] text-[#002856]/30 font-semibold italic">
                Stel deze vragen vóór u de trailer bespreekt.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
