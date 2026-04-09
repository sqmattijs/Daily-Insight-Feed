import { cn } from "@/lib/utils";
import GlossaryTip from "@/components/GlossaryTip";

export type Dept = "sales" | "marketing" | "procurement" | "hr";

const DEPT_META: Record<Dept, {
  emoji: string;
  label: string;
  color: string;
  bg: string;
  gradient: string;
  handle: string;
  story: string;
}> = {
  sales:       { emoji: "🎯", label: "Sales",       color: "#002856", bg: "#002856", gradient: "from-[#002856] to-[#003d80]", handle: "@sales",       story: "bg-[#002856]" },
  marketing:   { emoji: "📣", label: "Marketing",   color: "#3fa535", bg: "#3fa535", gradient: "from-[#2d7a26] to-[#3fa535]", handle: "@marketing",   story: "bg-[#3fa535]" },
  procurement: { emoji: "🛒", label: "Procurement", color: "#b45309", bg: "#d97706", gradient: "from-[#b45309] to-[#f59e0b]", handle: "@procurement", story: "bg-[#d97706]" },
  hr:          { emoji: "👥", label: "HR",          color: "#6d28d9", bg: "#7c3aed", gradient: "from-[#5b21b6] to-[#7c3aed]", handle: "@hr",          story: "bg-[#7c3aed]" },
};

const COUNTRY_DATA = [
  { flag: "🇧🇪", name: "België",    kmYear: 120_000, janKm: 1.42, aprKm: 1.51, deltaKm: "+6.2%", deltaYear: "+€10.594", dieselChange: "+24%" },
  { flag: "🇳🇱", name: "Nederland", kmYear: 115_000, janKm: 1.52, aprKm: 1.64, deltaKm: "+8.2%", deltaYear: "+€14.314", dieselChange: "+30%" },
  { flag: "🇩🇪", name: "Duitsland", kmYear: 125_000, janKm: 1.48, aprKm: 1.57, deltaKm: "+6.2%", deltaYear: "+€11.498", dieselChange: "+26%" },
  { flag: "🇫🇷", name: "Frankrijk", kmYear: 120_000, janKm: 1.45, aprKm: 1.55, deltaKm: "+6.7%", deltaYear: "+€11.671", dieselChange: "+25%" },
];

type FeedPost = {
  id: string;
  emoji: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  type: "action" | "question" | "insight";
};

function salesPosts(): FeedPost[] {
  return [
    {
      id: "s1", emoji: "💬", tag: "Opener van de week", type: "action",
      title: "Start met brandstof — het raakt iedereen",
      body: <>Vraag: <strong>"Hoe managt u de brandstofkostenstijging? Hebt u uw tarief al kunnen aanpassen?"</strong> — Dit is het gesprek dat elke operator wil voeren. U opent, u luistert, u positioneert.</>,
    },
    {
      id: "s2", emoji: "⚡", tag: "Prijsbezwaar omdraaien", type: "action",
      title: "\"De trailer is toch €3.000 duurder?\"",
      body: <>Antwoord: <strong>"Ja — dat is €0.004/km. Uw diesel kostte u al €0.08/km extra. De trailer is 20× kleiner dan het dieselprobleem."</strong> Laat de klant zelf de rekensom maken.</>,
    },
    {
      id: "s3", emoji: "📊", tag: "Cost/km per land", type: "insight",
      title: "Uw klant betaalt dit — exact",
      body: (
        <div className="space-y-2">
          {COUNTRY_DATA.map(c => (
            <div key={c.flag} className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#002856]/70">{c.flag} {c.name}</span>
              <span className="font-black text-[#f1062c]">{c.deltaYear}/jaar</span>
              <span className="text-[#002856]/40 font-medium">{c.dieselChange} diesel</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "s4", emoji: "🏆", tag: "Payload-argument", type: "action",
      title: "Laat payload voor u werken",
      body: <>"Onze lichtere trailer bespaart 100–200 kg tarra. Bij 33L/100km en €2.14/L is dat reëel geld over 120.000 km." — Concreet, kwantificeerbaar, overtuigend.</>,
    },
    {
      id: "s5", emoji: "❓", tag: "Vraag van de week", type: "question",
      title: "Leasevervaldata — de gouden vraag",
      body: <><strong>"Wanneer loopt uw huidige trailer-lease af?"</strong> — Dit opent het gesprek over vervanging, nieuwe financieringstarieven, en de residuwaarde van uw huidig wagenpark.</>,
    },
  ];
}

function marketingPosts(): FeedPost[] {
  return [
    {
      id: "m1", emoji: "📢", tag: "Campagne-trigger", type: "action",
      title: "\"Alles stijgt. Uw trailer hoeft dat niet.\"",
      body: <>Positioneer STAS als <strong>kostenbeheersing</strong>, niet als premium. In een krimpende markt (−8,2% <GlossaryTip term="ACEA">ACEA</GlossaryTip> Q1 2026) winnen merken die de pijn van de klant adresseren.</>,
    },
    {
      id: "m2", emoji: "🌍", tag: "CBAM als troefkaart", type: "action",
      title: "STAS = CBAM-bestendig product",
      body: <><GlossaryTip term="CBAM">CBAM</GlossaryTip> is operationeel. Importconcurrenten (Oost-Europa, Azië) betalen <strong>€50–80/t extra</strong> op staal en aluminium. STAS als Europees product valt buiten deze heffing — maak dit zichtbaar in offertes en campagnes.</>,
    },
    {
      id: "m3", emoji: "🎯", tag: "Segmentstrategie", type: "insight",
      title: "Agro + Recycling groeien — Constructie pauzeert",
      body: <>Agro- en recyclingsegment: <strong>+8,1% structureel</strong>. Constructie tijdelijk op pauze door rentegevoeligheid. Richt campagnebudget scherp op de groeiende segmenten dit kwartaal.</>,
    },
    {
      id: "m4", emoji: "🧮", tag: "Content-idee", type: "action",
      title: "TCO-calculator als leadgenerator",
      body: <>"€3.000 meer nu vs. €22.000 minder over 10 jaar" — maak een interactieve <GlossaryTip term="TCO">TCO</GlossaryTip>-calculator beschikbaar voor prospects. Downloadbaar per land, met lokale dieselprijzen.</>,
    },
    {
      id: "m5", emoji: "❓", tag: "Zelfevaluatie", type: "question",
      title: "Check: Is onze CBAM-positionering zichtbaar?",
      body: <>Hebben wij per land een landingspagina met lokale brandstofprijzen? Is <GlossaryTip term="CBAM">CBAM</GlossaryTip>-positionering zichtbaar in offertes en op de website? Versturen wij maandelijks marktintelligentie aan klanten?</>,
    },
  ];
}

function procurementPosts(): FeedPost[] {
  return [
    {
      id: "p1", emoji: "🚨", tag: "Urgent deze week", type: "action",
      title: "Aluminiumcontracten Q3 — nu herzien",
      body: <><GlossaryTip term="LME">LME</GlossaryTip> aluminium op <strong>$3.520/t (+21% YTD)</strong>. Blootgestelde Q3-contracten nu herzien. Forward-dekking afsluiten bij huidige niveaus vóór verdere stijging.</>,
    },
    {
      id: "p2", emoji: "⚡", tag: "Energiekosten", type: "insight",
      title: "Gas (TTF) op €50/MWh — +52% vs. jan",
      body: <><GlossaryTip term="TTF">TTF</GlossaryTip> op €50/MWh. Productiekosten staal- en laswerk gestegen. <strong>Energie-surcharges van toeleveranciers verwachten</strong> en proactief onderhandelen voor Q2–Q3.</>,
    },
    {
      id: "p3", emoji: "🇪🇺", tag: "CBAM-monitoring", type: "action",
      title: "Leveranciers buiten EU → CBAM-check",
      body: <>Welke leveranciers leveren materialen van buiten de EU? <GlossaryTip term="CBAM">CBAM</GlossaryTip> operationeel = <strong>€50–80/t extra</strong> op importstaal/-aluminium. Europese sourcing is de voorkeursoptie voor CBAM-bestendigheid.</>,
    },
    {
      id: "p4", emoji: "🏭", tag: "Medias-voordeel", type: "insight",
      title: "Roemenië (EU) = structureel kostencompetitief",
      body: <><GlossaryTip term="Medias">Medias</GlossaryTip> productielocatie valt buiten CBAM. Staalchassis Medias + aluminiumopbouw Waregem = <strong>optimale kostensplitsing</strong> met Europees keurmerk.</>,
    },
    {
      id: "p5", emoji: "❓", tag: "Actievraag", type: "question",
      title: "Welke contracten zijn niet afgedekt voor Q3?",
      body: <>Zijn aluminiumcontracten Q3 gedekt? Welke EU-externe leveranciers zijn <GlossaryTip term="CBAM">CBAM</GlossaryTip>-blootgesteld? Is de energiekostenstijging (+52% gas) al ingecalculeerd door toeleveranciers?</>,
    },
  ];
}

function hrPosts(): FeedPost[] {
  return [
    {
      id: "h1", emoji: "📚", tag: "Sales enablement", type: "action",
      title: "Elk salesteamlid ontvangt deze briefing",
      body: <>Zorg dat elk salesteamlid wekelijks toegang heeft tot de marktintelligentie in deze briefing. <strong>Competentere verkopers = sterkere klantgesprekken</strong> in een krimpende markt (−8,2% Q1 2026).</>,
    },
    {
      id: "h2", emoji: "🎓", tag: "Opleidingsprioriteit", type: "action",
      title: "TCO-training Q2 — de nummers moeten zitten",
      body: <>De <GlossaryTip term="TCO">TCO</GlossaryTip>-argumenten uit deze briefing moeten uit het hoofd gekend zijn per land. <strong>Plan een TCO-opleiding Q2 2026</strong> voor het verkoopteam — per land, per segment.</>,
    },
    {
      id: "h3", emoji: "🔧", tag: "Technisch talent", type: "insight",
      title: "Schaarsheid aan trailer-technici stijgt",
      body: <>Marktconsolidatie door <GlossaryTip term="Krone">Krone</GlossaryTip> (kocht Knapen + <GlossaryTip term="Schmitz">Schwarzmüller</GlossaryTip>) vergroot de schaarsheid aan technisch talent in België en Nederland. <strong>Retentie = strategisch voordeel</strong>.</>,
    },
    {
      id: "h4", emoji: "🌍", tag: "Medias-team", type: "action",
      title: "Competentie-opbouw Roemenië is strategisch",
      body: <><GlossaryTip term="Medias">Medias</GlossaryTip>-team: aluminiumexpertise opbouwen is investering in de lange termijn. Zijn er open functies die de groeiende aluminium-activiteit ondersteunen?</>,
    },
    {
      id: "h5", emoji: "❓", tag: "HR-check", type: "question",
      title: "Hoe positioneren wij STAS als werkgever?",
      body: <>Hoe positioneren wij STAS tegenover <GlossaryTip term="Schmitz">Schmitz</GlossaryTip>, <GlossaryTip term="Krone">Krone</GlossaryTip> en <GlossaryTip term="Benalu">Benalu</GlossaryTip>? Is er een TCO-opleiding gepland voor Q2? Zijn alle salesmedewerkers opgenomen in de wekelijkse briefing?</>,
    },
  ];
}

const ALL_POSTS: Record<Dept, FeedPost[]> = {
  sales:       salesPosts(),
  marketing:   marketingPosts(),
  procurement: procurementPosts(),
  hr:          hrPosts(),
};

const POST_TYPE_STYLE: Record<FeedPost["type"], { dot: string; tagColor: string }> = {
  action:   { dot: "#3fa535", tagColor: "#3fa535" },
  insight:  { dot: "#002856", tagColor: "#002856" },
  question: { dot: "#d97706", tagColor: "#b45309" },
};

interface DeptBriefingProps {
  activeDept: Dept;
  onDeptChange: (dept: Dept) => void;
}

export default function DeptBriefing({ activeDept, onDeptChange }: DeptBriefingProps) {
  const meta = DEPT_META[activeDept];
  const posts = ALL_POSTS[activeDept];

  return (
    <section className="py-10 border-t border-[#ebeff5]/60">
      {/* ── Feed Header ── */}
      <div className="mb-7">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#002856]/30">Jouw Wekelijkse Feed</span>
          <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-[0.15em] text-[#3fa535] bg-[#3fa535]/8 px-2 py-0.5 rounded-full">
            ● LIVE
          </span>
        </div>
        <h2 className="text-2xl font-black text-[#002856] tracking-tight">Departementsfeed 📱</h2>
        <p className="text-[12px] text-[#002856]/40 font-medium mt-0.5">Concrete posts voor jouw rol deze week — kies jouw departement</p>
      </div>

      {/* ── Story Circles (dept selector) ── */}
      <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-1">
        {(Object.keys(DEPT_META) as Dept[]).map((dept) => {
          const m = DEPT_META[dept];
          const isActive = activeDept === dept;
          return (
            <button
              key={dept}
              onClick={() => onDeptChange(dept)}
              className="flex flex-col items-center gap-1.5 flex-shrink-0 group"
            >
              <div
                className={cn(
                  "w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-all duration-200",
                  isActive
                    ? "ring-[3px] ring-offset-2 shadow-lg scale-105"
                    : "opacity-50 grayscale hover:opacity-80 hover:grayscale-0 hover:scale-102"
                )}
                style={{
                  background: isActive ? `linear-gradient(135deg, ${m.color}, ${m.bg})` : "#e5e7eb",
                  ringColor: m.color,
                  boxShadow: isActive ? `0 4px 20px ${m.bg}40` : undefined,
                  ...(isActive ? { outline: `3px solid ${m.bg}`, outlineOffset: "3px" } : {}),
                }}
              >
                <span className="text-2xl select-none">{m.emoji}</span>
              </div>
              <span
                className={cn("text-[10px] font-black uppercase tracking-wider transition-all", isActive ? "text-[#002856]" : "text-[#002856]/35")}
              >
                {m.label}
              </span>
            </button>
          );
        })}

        <div className="h-px flex-1 bg-gradient-to-r from-[#ebeff5] to-transparent ml-2" />
        <div className="flex-shrink-0 text-right">
          <p className="text-[9px] font-black uppercase tracking-widest text-[#002856]/25">STAS Sales Insight</p>
          <p className="text-[9px] text-[#002856]/20 font-semibold">April 2026</p>
        </div>
      </div>

      {/* ── Feed Posts ── */}
      <div className="space-y-4">
        {posts.map((post, i) => {
          const ts = POST_TYPE_STYLE[post.type];
          return (
            <div
              key={post.id}
              className="bg-white rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-md"
              style={{
                boxShadow: "0 1px 6px rgba(0,40,85,0.07)",
                border: "0.5px solid rgba(0,40,85,0.08)",
              }}
            >
              {/* Post header */}
              <div className="flex items-center gap-3 px-5 pt-4 pb-3">
                {/* Dept avatar */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-base flex-shrink-0 font-black"
                  style={{ background: `linear-gradient(135deg, ${meta.color}, ${meta.bg})` }}
                >
                  {meta.emoji}
                </div>

                {/* Handle + tag */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-black text-[#002856]">{meta.handle}</span>
                    <span
                      className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full"
                      style={{ color: ts.tagColor, background: `${ts.tagColor}12` }}
                    >
                      {post.tag}
                    </span>
                  </div>
                </div>

                {/* Post number */}
                <span className="text-[10px] font-black text-[#002856]/20 flex-shrink-0">
                  {String(i + 1).padStart(2, "0")}/{String(posts.length).padStart(2, "0")}
                </span>
              </div>

              {/* Thin color bar */}
              <div className="h-[2px] mx-5 rounded-full mb-3.5" style={{ background: `linear-gradient(90deg, ${meta.bg}, ${meta.bg}22)` }} />

              {/* Post content */}
              <div className="px-5 pb-5">
                <div className="flex items-start gap-2.5 mb-2.5">
                  <span className="text-xl flex-shrink-0 leading-none mt-0.5">{post.emoji}</span>
                  <h3 className="font-black text-[#002856] text-[14px] leading-snug">{post.title}</h3>
                </div>
                <div className="text-[12.5px] text-[#002856]/60 leading-relaxed pl-8">
                  {post.body}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Footer pill ── */}
      <div className="mt-6 flex items-center justify-center">
        <div className="flex items-center gap-2 bg-[#f5f5f7] rounded-full px-5 py-2.5 border border-[#ebeff5]">
          <span className="text-[10px] font-black uppercase tracking-widest text-[#002856]/30">
            {posts.length} posts · {meta.emoji} {meta.label} · Week 7 april
          </span>
        </div>
      </div>
    </section>
  );
}
