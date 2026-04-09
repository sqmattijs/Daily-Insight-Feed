import { useGetDailyHighlights } from "@workspace/api-client-react";
import { useLang } from "@/i18n/LanguageContext";
import johnImage from "@assets/JOHN_for_web_clean_1775766400063.png";
import GlossaryTip from "@/components/GlossaryTip";

function renderBold(text: string): React.ReactNode {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1
      ? <strong key={i} className="font-extrabold text-[#002856]">{part}</strong>
      : <span key={i}>{part}</span>
  );
}

const CARD_ACCENT: Record<string, {
  top: string;
  rankBg: string;
  rankText: string;
  label: string;
  emoji: string;
  glow: string;
}> = {
  critical: { top: "#f1062c", rankBg: "#f1062c", rankText: "white", label: "KRITIEK", emoji: "🔴", glow: "rgba(241,6,44,0.15)" },
  high:     { top: "#002856", rankBg: "#002856", rankText: "white", label: "HOOG",    emoji: "🔵", glow: "rgba(0,40,86,0.12)" },
  medium:   { top: "#3fa535", rankBg: "#3fa535", rankText: "white", label: "AANDACHT",emoji: "🟢", glow: "rgba(63,165,53,0.12)" },
};

const STAS_ACTION: Record<number, { emoji: string; text: string }> = {
  1: { emoji: "⚡", text: "Open elk klantgesprek vandaag met dit brandstofsignaal. Vraag: 'Hoe managt u de dieselkostenstijging?' — het raakt elke operator." },
  2: { emoji: "🎯", text: "Converteer de prijsvraag: 'Trailer is €0.004/km extra — diesel €0.08/km. Twintig keer groter.'" },
  3: { emoji: "📅", text: "Prospect leasevervaldata: 'Wanneer loopt uw huidig leasecontract af?' — dit opent het vervangingsgesprek." },
};

const CATEGORY_EMOJI: Record<string, string> = {
  macro: "🌍",
  transport: "🚛",
  voice: "💬",
  default: "📊",
};

export default function JohnsCorner() {
  const { T } = useLang();
  const { data: highlights = [], isLoading } = useGetDailyHighlights();

  if (isLoading) {
    return (
      <section className="py-10">
        <div className="h-40 bg-gradient-to-r from-[#001f4d] to-[#003d80] rounded-3xl mb-6 animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[1, 2, 3].map(i => <div key={i} className="h-72 rounded-3xl bg-[#f0f0f0] animate-pulse" />)}
        </div>
      </section>
    );
  }

  if (!highlights.length) return null;

  return (
    <section className="py-10">
      {/* ── Premium hero header ── */}
      <div
        className="relative overflow-hidden rounded-3xl mb-7 px-8 py-8 flex items-center gap-8"
        style={{
          background: "linear-gradient(135deg, #001428 0%, #001f4d 40%, #002856 75%, #003d80 100%)",
          boxShadow: "0 20px 60px rgba(0,20,60,0.30)",
        }}
      >
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Green glow bottom right */}
        <div
          className="absolute -bottom-12 -right-12 w-56 h-56 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "#3fa535" }}
        />

        {/* John mascot */}
        <div className="relative flex-shrink-0 hidden md:block">
          <div
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-32 h-10 rounded-full opacity-20 blur-2xl"
            style={{ background: "#3fa535" }}
          />
          <img
            src={johnImage}
            alt="John — STAS Expert"
            className="w-28 h-auto object-contain relative z-10"
            style={{ mixBlendMode: "screen", filter: "brightness(1.2) contrast(1.05)" }}
          />
        </div>

        {/* Text block */}
        <div className="relative z-10 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="inline-flex items-center gap-1.5 bg-[#3fa535] text-white text-[10px] font-black uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full">
              ⚡ {T.johnsTitle}
            </span>
            <span className="text-white/25 text-[10px] font-bold uppercase tracking-[0.18em]">
              📅 {T.weekLabel ?? "Deze week"}
            </span>
          </div>
          <h2 className="text-white text-2xl md:text-[28px] font-black leading-tight tracking-tight mb-1.5">
            {T.johnsSubtitle}
          </h2>
          <p className="text-white/40 text-[12.5px] font-medium leading-relaxed">
            {T.johnsDesc ?? "De 3 dingen die elke klant nu bezighouden — en hoe u het gesprek opent."}
          </p>
        </div>

        {/* Reading time */}
        <div
          className="hidden lg:flex flex-col items-center gap-1 flex-shrink-0 rounded-2xl px-5 py-3.5 border border-white/8"
          style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(8px)" }}
        >
          <span className="text-white text-2xl font-black">10'</span>
          <span className="text-white/30 text-[9px] font-black uppercase tracking-[0.2em]">leestijd</span>
        </div>
      </div>

      {/* ── 3 Signal Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {highlights.slice(0, 3).map((h, idx) => {
          const importance = (h.importance as keyof typeof CARD_ACCENT) ?? "high";
          const cfg = CARD_ACCENT[importance] ?? CARD_ACCENT.high;
          const rank = idx + 1;
          const action = STAS_ACTION[rank];
          const catEmoji = CATEGORY_EMOJI[h.category] ?? CATEGORY_EMOJI.default;

          return (
            <div
              key={h.id}
              className="bg-white rounded-3xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5"
              style={{
                boxShadow: `0 4px 24px ${cfg.glow}, 0 1px 3px rgba(0,0,0,0.04)`,
                border: "0.5px solid rgba(0,40,85,0.07)",
                borderTop: `3px solid ${cfg.top}`,
              }}
            >
              {/* Card header row */}
              <div className="px-5 pt-5 pb-3 flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-base flex-shrink-0"
                  style={{ background: cfg.rankBg, color: cfg.rankText }}
                >
                  {rank}
                </div>
                <div className="flex items-center gap-1.5 flex-wrap flex-1">
                  <span
                    className="text-[9px] font-black uppercase tracking-[0.18em] px-2.5 py-1 rounded-full"
                    style={{ color: cfg.top, background: `${cfg.top}10`, border: `1px solid ${cfg.top}20` }}
                  >
                    {cfg.emoji} {cfg.label}
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-full bg-[#f5f5f7] text-[#002856]/40">
                    {catEmoji} {h.category.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Title */}
              <div className="px-5 pb-3">
                <h3 className="font-black text-[#002856] text-[14.5px] leading-snug tracking-tight">
                  {h.title}
                </h3>
              </div>

              {/* Message with bold keywords */}
              <div className="px-5 pb-4 flex-1">
                <div
                  className="text-[12px] text-[#002856]/60 leading-relaxed rounded-2xl p-4 border-l-[3px]"
                  style={{
                    borderColor: cfg.top,
                    background: "linear-gradient(135deg, #f9fafb, #f5f5f7)",
                  }}
                >
                  {renderBold(h.message)}
                </div>
              </div>

              {/* STAS Actie */}
              {action && (
                <div className="mx-5 mb-5 rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(63,165,53,0.15)" }}>
                  <div
                    className="px-3.5 py-2 flex items-center gap-2"
                    style={{ background: "linear-gradient(90deg, #001f4d 0%, #002856 100%)" }}
                  >
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#3fa535]">
                      ⚡ STAS Actie
                    </span>
                  </div>
                  <div className="px-3.5 py-2.5" style={{ background: "linear-gradient(135deg, #f0f6ff, #e8f4ff)" }}>
                    <p className="text-[11.5px] text-[#002856] leading-relaxed font-semibold">
                      <span className="mr-1.5">{action.emoji}</span>
                      {action.text}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
