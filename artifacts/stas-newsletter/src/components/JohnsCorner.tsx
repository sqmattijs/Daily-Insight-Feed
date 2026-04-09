import { useGetDailyHighlights } from "@workspace/api-client-react";
import { useLang } from "@/i18n/LanguageContext";
import johnImage from "@assets/JOHN_for_web_clean_1775766400063.png";

function renderBold(text: string): React.ReactNode {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1
      ? <strong key={i} className="font-extrabold text-[#002856]">{part}</strong>
      : <span key={i}>{part}</span>
  );
}

const CARD_CFG: Record<string, { color: string; label: string; dot: string }> = {
  critical: { color: "#e8002a", label: "Kritiek",   dot: "bg-[#e8002a]" },
  high:     { color: "#002856", label: "Hoog",      dot: "bg-[#002856]" },
  medium:   { color: "#3fa535", label: "Aandacht",  dot: "bg-[#3fa535]" },
};

const STAS_ACTION: Record<number, string> = {
  1: "Open elk klantgesprek vandaag met dit brandstofsignaal. Vraag: 'Hoe managt u de dieselkostenstijging?' — het raakt elke operator.",
  2: "Converteer de prijsvraag: 'Trailer is €0.004/km extra — diesel €0.08/km. Twintig keer groter.'",
  3: "Prospect leasevervaldata: 'Wanneer loopt uw huidig leasecontract af?' — dit opent het vervangingsgesprek.",
};

const RANK_LABEL = ["", "Eerste", "Tweede", "Derde"];

export default function JohnsCorner() {
  const { T } = useLang();
  const { data: highlights = [], isLoading } = useGetDailyHighlights();

  if (isLoading) {
    return (
      <section className="pt-8 pb-4">
        <div className="h-14 bg-[#ebebeb] rounded-lg mb-5 animate-pulse w-2/3" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map(i => <div key={i} className="h-64 rounded-xl bg-[#ebebeb] animate-pulse" />)}
        </div>
      </section>
    );
  }

  if (!highlights.length) return null;

  return (
    <section className="pt-8 pb-2">

      {/* ── Intro row ── */}
      <div className="flex items-end gap-6 mb-5">

        {/* John — stands at bottom of header, bleeds into cards */}
        <div className="hidden md:block relative flex-shrink-0 self-end" style={{ marginBottom: "-2px" }}>
          <img
            src={johnImage}
            alt="John"
            className="w-[88px] h-auto object-contain"
            style={{ filter: "contrast(1.04) brightness(0.94)" }}
          />
        </div>

        {/* Title block */}
        <div className="flex-1 min-w-0 pb-0.5">
          <div className="flex items-center gap-2.5 mb-2.5">
            <span
              className="inline-flex items-center gap-1.5 text-white text-[9px] font-black uppercase tracking-[0.22em] px-3 py-1 rounded-full"
              style={{ background: "#3fa535" }}
            >
              ⚡ {T.johnsTitle ?? "Wekelijkse Briefing"}
            </span>
            <span className="text-[10px] text-[#002856]/28 font-semibold tracking-wide">
              {T.weekLabel ?? "Week van 7 april"}
            </span>
          </div>
          <h2
            className="text-[#002856] font-black leading-[1.1] tracking-tight mb-1.5"
            style={{ fontSize: "clamp(20px, 2.4vw, 28px)" }}
          >
            {T.johnsSubtitle ?? "3 signalen om je week mee te starten"}
          </h2>
          <p className="text-[12px] text-[#002856]/38 font-medium">
            {T.johnsDesc ?? "De 3 dingen die elke klant nu bezighouden — en hoe u het gesprek opent."}
          </p>
        </div>

        {/* Reading time */}
        <div className="hidden lg:flex items-baseline gap-1.5 pb-1 flex-shrink-0">
          <span className="text-[22px] font-black text-[#002856]">10'</span>
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#002856]/22">leestijd</span>
        </div>
      </div>

      {/* ── Signal Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {highlights.slice(0, 3).map((h, idx) => {
          const importance = (h.importance as keyof typeof CARD_CFG) ?? "high";
          const cfg = CARD_CFG[importance] ?? CARD_CFG.high;
          const rank = idx + 1;
          const action = STAS_ACTION[rank];

          return (
            <div
              key={h.id}
              className="bg-white rounded-xl flex flex-col overflow-hidden group transition-shadow duration-200 hover:shadow-md"
              style={{
                boxShadow: "0 1px 4px rgba(0,28,72,0.07), 0 0 0 0.5px rgba(0,28,72,0.06)",
                borderLeft: `3px solid ${cfg.color}`,
              }}
            >
              {/* Top meta */}
              <div className="flex items-start justify-between px-5 pt-5 pb-0">
                <div className="flex items-center gap-2 flex-wrap">
                  {/* Importance dot + label */}
                  <div className="flex items-center gap-1.5">
                    <span className={`inline-block w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                    <span
                      className="text-[9.5px] font-black uppercase tracking-[0.18em]"
                      style={{ color: cfg.color }}
                    >
                      {cfg.label}
                    </span>
                  </div>
                  <span className="text-[#002856]/18 text-[9px] font-bold">·</span>
                  <span className="text-[9.5px] font-semibold text-[#002856]/35 uppercase tracking-wide">
                    {h.category}
                  </span>
                </div>

                {/* Ghost rank number */}
                <span
                  className="text-[42px] font-black leading-none select-none flex-shrink-0"
                  style={{ color: "rgba(0,40,86,0.05)", marginTop: "-8px" }}
                >
                  {String(rank).padStart(2, "0")}
                </span>
              </div>

              {/* Title */}
              <div className="px-5 pt-2.5 pb-3">
                <h3 className="font-black text-[#002856] text-[14px] leading-snug tracking-tight">
                  {h.title}
                </h3>
              </div>

              {/* Message */}
              <div className="px-5 pb-4 flex-1 text-[12px] text-[#002856]/58 leading-relaxed">
                {renderBold(h.message)}
              </div>

              {/* STAS Actie — clean bottom strip */}
              {action && (
                <div
                  className="mx-4 mb-4 px-4 py-3 rounded-lg"
                  style={{
                    background: "linear-gradient(135deg, #f0f6ff 0%, #e8f2ff 100%)",
                    borderLeft: `2px solid ${cfg.color}`,
                  }}
                >
                  <p className="text-[9px] font-black uppercase tracking-[0.18em] text-[#002856]/40 mb-1">
                    ⚡ Actie
                  </p>
                  <p className="text-[11.5px] text-[#002856]/75 leading-relaxed font-semibold">
                    {action}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Sub-rule */}
      <div className="mt-4 flex items-center gap-3 opacity-40">
        <div className="flex-1 h-px bg-gradient-to-r from-[#c8d4e0] to-transparent" />
        <span className="text-[9px] font-black uppercase tracking-[0.22em] text-[#002856]/50">
          {RANK_LABEL[1]} · {RANK_LABEL[2]} · {RANK_LABEL[3]} signaal
        </span>
        <div className="flex-1 h-px bg-gradient-to-l from-[#c8d4e0] to-transparent" />
      </div>

    </section>
  );
}
