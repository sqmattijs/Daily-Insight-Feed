import { useGetDailyHighlights } from "@workspace/api-client-react";
import { AlertCircle, AlertTriangle, Info, TrendingUp, Truck, MessagesSquare } from "lucide-react";
import johnImage from "@assets/JOHN_for_web_clean_1775766400063.png";

const IMPORTANCE_CONFIG = {
  critical: {
    bar: "#f1062c",
    badge: "bg-[#f1062c]/10 text-[#f1062c] border-[#f1062c]/25",
    icon: <AlertCircle className="h-3.5 w-3.5" />,
    rank: "bg-[#f1062c] text-white",
  },
  high: {
    bar: "#002856",
    badge: "bg-[#002856]/8 text-[#002856] border-[#002856]/20",
    icon: <AlertTriangle className="h-3.5 w-3.5" />,
    rank: "bg-[#002856] text-white",
  },
  medium: {
    bar: "#3fa535",
    badge: "bg-[#3fa535]/10 text-[#3fa535] border-[#3fa535]/25",
    icon: <Info className="h-3.5 w-3.5" />,
    rank: "bg-[#3fa535] text-white",
  },
} as const;

const CATEGORY_CONFIG = {
  macro:     { icon: <TrendingUp className="h-3.5 w-3.5" />,     label: "Macro"     },
  transport: { icon: <Truck className="h-3.5 w-3.5" />,          label: "Transport" },
  voice:     { icon: <MessagesSquare className="h-3.5 w-3.5" />, label: "Voice"     },
};

export default function JohnsCorner() {
  const { data: highlights = [], isLoading } = useGetDailyHighlights();

  if (isLoading) {
    return (
      <section className="w-full border-b border-[#ebeff5]">
        <div className="bg-[#002856] px-6 py-4 -mx-0 h-14 animate-pulse" />
        <div className="container mx-auto max-w-[1400px] px-6 py-8 flex gap-6 animate-pulse">
          <div className="w-44 h-56 bg-[#ebeff5] rounded-2xl flex-shrink-0" />
          <div className="flex-1 space-y-3">
            {[1, 2, 3].map(i => <div key={i} className="h-24 bg-[#ebeff5] rounded-xl w-full" />)}
          </div>
        </div>
      </section>
    );
  }

  if (!highlights.length) return null;

  return (
    <section className="w-full border-b border-[#ebeff5]">
      {/* Navy header strip */}
      <div className="bg-[#002856] px-6 py-4 -mx-0 flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-white">John's Morning Briefing</h2>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#3fa535] mt-0.5">
            The 3 things you must act on today
          </p>
        </div>
        <span className="text-xs font-bold text-white/40 uppercase tracking-widest bg-white/10 px-3 py-1.5 rounded-full">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </span>
      </div>

      {/* Content area */}
      <div className="container mx-auto max-w-[1400px] px-6 py-6 flex flex-col md:flex-row items-end gap-6">

        {/* John's mascot */}
        <div className="md:w-44 flex-shrink-0 flex justify-center items-end self-end relative">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-36 h-36 rounded-full bg-[#002856]/4 blur-2xl" />
          <img
            src={johnImage}
            alt="John — STAS Intelligence Advisor"
            className="w-36 md:w-44 h-auto object-contain relative z-10"
            style={{ mixBlendMode: "multiply" }}
          />
        </div>

        {/* Highlight cards */}
        <div className="flex-1 space-y-3">
          {highlights.slice(0, 3).map((highlight, idx) => {
            const importance = (highlight.importance as keyof typeof IMPORTANCE_CONFIG) ?? "medium";
            const config = IMPORTANCE_CONFIG[importance] ?? IMPORTANCE_CONFIG.medium;
            const catConfig = CATEGORY_CONFIG[highlight.category as keyof typeof CATEGORY_CONFIG];

            return (
              <div
                key={highlight.id}
                className="bg-white rounded-xl border border-[#ebeff5] flex overflow-hidden transition-all duration-150 hover:border-[#002856]/15"
                style={{ boxShadow: "0 2px 8px rgba(0,40,85,0.06)" }}
              >
                {/* Importance colour bar */}
                <div className="w-1 flex-shrink-0" style={{ backgroundColor: config.bar }} />

                <div className="flex gap-4 p-4 flex-1 min-w-0">
                  {/* Rank circle */}
                  <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm ${config.rank}`}>
                    {idx + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    {/* Badges */}
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      {catConfig && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-[#ebeff5] text-[#002856]/60 border border-[#ebeff5]">
                          {catConfig.icon}
                          {catConfig.label}
                        </span>
                      )}
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${config.badge}`}>
                        {config.icon}
                        {importance}
                      </span>
                    </div>

                    <h3 className="font-bold text-[#002856] text-sm mb-1.5 leading-snug">{highlight.title}</h3>
                    <p className="text-sm text-[#002856]/60 leading-relaxed">"{highlight.message}"</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
