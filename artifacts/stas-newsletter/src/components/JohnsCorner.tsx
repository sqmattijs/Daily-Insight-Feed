import { useGetDailyHighlights } from "@workspace/api-client-react";
import { AlertCircle, AlertTriangle, Info, TrendingUp, Truck, MessagesSquare } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import johnImage from "@assets/JOHN_for_web_clean_1775766400063.png";

const IMPORTANCE_CONFIG = {
  critical: { bar: "#f1062c", bg: "#fff1f2", badge: "text-[#f1062c] bg-[#f1062c]/10 border-[#f1062c]/20", icon: <AlertCircle className="h-4 w-4" />, rank: "bg-[#f1062c] text-white" },
  high:     { bar: "#002856", bg: "#eff6ff", badge: "text-[#1d4ed8] bg-[#1d4ed8]/10 border-[#1d4ed8]/20", icon: <AlertTriangle className="h-4 w-4" />, rank: "bg-[#002856] text-white" },
  medium:   { bar: "#3fa535", bg: "#f0fdf4", badge: "text-[#15803d] bg-[#3fa535]/10 border-[#3fa535]/20", icon: <Info className="h-4 w-4" />,          rank: "bg-[#3fa535] text-white" },
} as const;

const CATEGORY_ICON: Record<string, React.ReactNode> = {
  macro:     <TrendingUp className="h-4 w-4" />,
  transport: <Truck className="h-4 w-4" />,
  voice:     <MessagesSquare className="h-4 w-4" />,
};

export default function JohnsCorner() {
  const { T } = useLang();
  const { data: highlights = [], isLoading } = useGetDailyHighlights();

  if (isLoading) {
    return (
      <section className="py-8">
        <div className="h-16 bg-[#002856] rounded-2xl mb-4 animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1,2,3].map(i => <div key={i} className="h-40 rounded-2xl bg-[#ebeff5] animate-pulse" />)}
        </div>
      </section>
    );
  }

  if (!highlights.length) return null;

  return (
    <section className="py-8">
      {/* Section header */}
      <div className="flex flex-col md:flex-row items-start md:items-end gap-6 mb-6">
        {/* John + title */}
        <div className="flex items-end gap-4">
          <div className="relative flex-shrink-0">
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-8 rounded-full bg-[#002856]/8 blur-xl" />
            <img
              src={johnImage}
              alt="John"
              className="w-28 h-auto object-contain relative z-10"
              style={{ mixBlendMode: "multiply" }}
            />
          </div>
          <div className="pb-2">
            <div className="inline-flex items-center gap-2 bg-[#002856] text-white text-[10px] font-bold uppercase tracking-[0.15em] px-3 py-1 rounded-full mb-2">
              {T.johnsTitle}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#002856] leading-tight">
              {T.johnsSubtitle}
            </h2>
          </div>
        </div>
      </div>

      {/* Highlight cards — 3 columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {highlights.slice(0, 3).map((h, idx) => {
          const importance = (h.importance as keyof typeof IMPORTANCE_CONFIG) ?? "medium";
          const cfg = IMPORTANCE_CONFIG[importance] ?? IMPORTANCE_CONFIG.medium;
          const catIcon = CATEGORY_ICON[h.category];

          return (
            <div
              key={h.id}
              className="bg-white rounded-2xl overflow-hidden flex flex-col"
              style={{ boxShadow: "0 4px 20px rgba(0,40,85,0.10)", borderTop: `4px solid ${cfg.bar}` }}
            >
              {/* Card top */}
              <div className="px-5 pt-5 pb-3 flex items-start justify-between">
                {/* Rank */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0 ${cfg.rank}`}>
                  {idx + 1}
                </div>
                {/* Badges */}
                <div className="flex items-center gap-2 flex-wrap justify-end">
                  <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-full bg-[#f0f4f8] text-[#002856]/50">
                    {catIcon} {h.category.toUpperCase()}
                  </span>
                  <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-full border flex items-center gap-1 ${cfg.badge}`}>
                    {cfg.icon}
                    {T[importance as "critical" | "high" | "medium"] ?? importance}
                  </span>
                </div>
              </div>

              {/* Title */}
              <div className="px-5 pb-3">
                <h3 className="font-bold text-[#002856] text-base leading-snug">{h.title}</h3>
              </div>

              {/* Message */}
              <div className="px-5 pb-5 flex-1">
                <div className="text-sm text-[#002856]/65 leading-relaxed bg-[#f8f9fc] rounded-xl p-4 border-l-4" style={{ borderColor: cfg.bar }}>
                  {h.message}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
