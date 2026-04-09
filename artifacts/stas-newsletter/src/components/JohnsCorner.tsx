import { useGetDailyHighlights } from "@workspace/api-client-react";
import { useLang } from "@/i18n/LanguageContext";
import johnImage from "@assets/JOHN_for_web_clean_1775766400063.png";
import { Zap, ArrowRight } from "lucide-react";

function renderBold(text: string): React.ReactNode {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1
      ? <strong key={i} className="font-extrabold text-[#002856]">{part}</strong>
      : <span key={i}>{part}</span>
  );
}

const CARD_ACCENT: Record<string, { top: string; rankBg: string; rankText: string; zapColor: string; label: string }> = {
  critical: { top: "#f1062c", rankBg: "#f1062c", rankText: "white", zapColor: "#f1062c", label: "KRITIEK" },
  high:     { top: "#002856", rankBg: "#002856", rankText: "white", zapColor: "#3fa535", label: "HOOG"    },
  medium:   { top: "#3fa535", rankBg: "#3fa535", rankText: "white", zapColor: "#3fa535", label: "AANDACHT"},
};

const STAS_ACTION: Record<number, string> = {
  1: "Open elk klantgesprek vandaag met dit brandstofsignaal. Vraag: 'Hoe managt u de dieselkostenstijging?' — het raakt elke operator.",
  2: "Converteer de prijsvraag: 'Trailer is €0.004/km extra — diesel €0.08/km. Twintig keer groter.'",
  3: "Prospect leasevervaldata: 'Wanneer loopt uw huidig leasecontract af?' — dit opent de vervangingsgesprek.",
};

export default function JohnsCorner() {
  const { T } = useLang();
  const { data: highlights = [], isLoading } = useGetDailyHighlights();

  if (isLoading) {
    return (
      <section className="py-10">
        <div className="h-24 bg-gradient-to-r from-[#002856] to-[#003d80] rounded-2xl mb-5 animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map(i => <div key={i} className="h-64 rounded-2xl bg-[#ebeff5] animate-pulse" />)}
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
        style={{ background: "linear-gradient(135deg, #001f4d 0%, #002856 50%, #003d80 100%)", boxShadow: "0 8px 40px rgba(0,30,75,0.25)" }}
      >
        {/* Background grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />

        {/* John mascot */}
        <div className="relative flex-shrink-0 hidden md:block">
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-28 h-8 rounded-full opacity-30 blur-xl" style={{ background: "#3fa535" }} />
          <img
            src={johnImage}
            alt="John"
            className="w-32 h-auto object-contain relative z-10 drop-shadow-xl"
            style={{ mixBlendMode: "screen", filter: "brightness(1.15)" }}
          />
        </div>

        {/* Text */}
        <div className="relative z-10 flex-1">
          <div className="flex items-center gap-2 mb-3">
            <span className="flex items-center gap-1.5 bg-[#3fa535] text-white text-[10px] font-extrabold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">
              <Zap className="h-3 w-3 fill-current" />
              {T.johnsTitle}
            </span>
            <span className="text-white/30 text-[10px] font-bold uppercase tracking-widest">{T.weekLabel ?? "Deze week"}</span>
          </div>
          <h2 className="text-white text-2xl md:text-3xl font-extrabold leading-tight mb-1">
            {T.johnsSubtitle}
          </h2>
          <p className="text-white/45 text-sm font-medium">
            {T.johnsDesc ?? "De 3 dingen die elke klant nu bezighouden — en hoe u het gesprek opent."}
          </p>
        </div>

        {/* Reading time badge */}
        <div className="hidden lg:flex flex-col items-center gap-1 flex-shrink-0 bg-white/8 rounded-2xl px-5 py-3 border border-white/10">
          <span className="text-white text-2xl font-extrabold">10'</span>
          <span className="text-white/40 text-[9px] font-bold uppercase tracking-widest">leestijd</span>
        </div>
      </div>

      {/* ── 3 Signal Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {highlights.slice(0, 3).map((h, idx) => {
          const importance = (h.importance as keyof typeof CARD_ACCENT) ?? "high";
          const cfg = CARD_ACCENT[importance] ?? CARD_ACCENT.high;
          const rank = idx + 1;
          const stasAction = STAS_ACTION[rank] ?? "";

          return (
            <div
              key={h.id}
              className="bg-white rounded-2xl overflow-hidden flex flex-col relative"
              style={{
                boxShadow: "0 4px 28px rgba(0,40,85,0.11)",
                borderTop: `4px solid ${cfg.top}`,
              }}
            >
              {/* Large background rank number */}
              <div
                className="absolute top-3 right-4 text-8xl font-black select-none pointer-events-none leading-none"
                style={{ color: cfg.top, opacity: 0.06 }}
              >
                0{rank}
              </div>

              {/* Card top row */}
              <div className="px-5 pt-5 pb-2 flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-lg flex-shrink-0"
                  style={{ background: cfg.rankBg, color: cfg.rankText }}
                >
                  {rank}
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span
                    className="text-[9px] font-extrabold uppercase tracking-[0.18em] px-2.5 py-1 rounded-full border"
                    style={{ color: cfg.top, backgroundColor: `${cfg.top}10`, borderColor: `${cfg.top}25` }}
                  >
                    {cfg.label}
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-full bg-[#f0f4f8] text-[#002856]/40">
                    {h.category.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Title */}
              <div className="px-5 pb-3">
                <h3 className="font-extrabold text-[#002856] text-[15px] leading-snug">
                  {h.title}
                </h3>
              </div>

              {/* Message with bold keywords */}
              <div className="px-5 pb-4 flex-1">
                <div
                  className="text-[12.5px] text-[#002856]/65 leading-relaxed rounded-xl p-3.5 border-l-[3px] bg-[#f8f9fc]"
                  style={{ borderColor: cfg.top }}
                >
                  {renderBold(h.message)}
                </div>
              </div>

              {/* STAS Actie */}
              <div className="mx-5 mb-5 rounded-xl overflow-hidden border border-[#3fa535]/20">
                <div
                  className="px-3 py-1.5 flex items-center gap-1.5"
                  style={{ background: "linear-gradient(90deg, #002856 0%, #003d80 100%)" }}
                >
                  <Zap className="h-2.5 w-2.5 text-[#3fa535] fill-[#3fa535]" />
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#3fa535]">
                    STAS Actie
                  </span>
                </div>
                <div className="bg-[#f0f6ff] px-3 py-2.5">
                  <p className="text-[11px] text-[#002856] leading-relaxed font-semibold flex items-start gap-1.5">
                    <ArrowRight className="h-3.5 w-3.5 text-[#3fa535] flex-shrink-0 mt-0.5" />
                    {stasAction}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
