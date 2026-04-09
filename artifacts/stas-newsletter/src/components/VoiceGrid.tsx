import { useState } from "react";
import { useGetVoiceOfCustomer } from "@workspace/api-client-react";
import { Activity, MessagesSquare } from "lucide-react";
import { cn } from "@/lib/utils";

interface VoiceGridProps {
  title: string;
  subtitle: string;
}

const COUNTRIES = ["BE", "FR", "DE", "NL", "PL", "UK", "AT"];
const BRANDS = ["Benalu", "Schmitz", "Knapen", "Wielton", "Schwarzmüller", "Kraker"];

const COUNTRY_FLAGS: Record<string, string> = {
  BE: "🇧🇪", FR: "🇫🇷", DE: "🇩🇪", NL: "🇳🇱", PL: "🇵🇱", UK: "🇬🇧", AT: "🇦🇹",
};

const SENTIMENT_CONFIG = {
  positive: { bg: "#f0fdf4", text: "#15803d", border: "#bbf7d0", dot: "#3fa535", label: "Positive" },
  negative: { bg: "#fff1f2", text: "#be123c", border: "#fecdd3", dot: "#f1062c", label: "Negative" },
  neutral:  { bg: "#f8fafc", text: "#475569", border: "#e2e8f0", dot: "#94a3b8", label: "Neutral"  },
};

export default function VoiceGrid({ title, subtitle }: VoiceGridProps) {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  const { data: posts = [], isLoading } = useGetVoiceOfCustomer({
    country: selectedCountry || undefined,
    brand: selectedBrand || undefined,
  });

  return (
    <section className="w-full border-b border-[#ebeff5] last:border-0">
      {/* Section header — navy stripe */}
      <div className="bg-[#002856] px-6 py-4 -mx-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-white">{title}</h2>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#3fa535] mt-0.5">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2 text-white/40 text-[10px] font-bold uppercase tracking-wider">
          <MessagesSquare className="h-4 w-4" />
          Social &amp; Market Signals
        </div>
      </div>

      <div className="py-6">
        {/* Filters */}
        <div className="flex flex-col gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#002856]/40 w-14 shrink-0">Country</span>
            {[null, ...COUNTRIES].map((code) => (
              <button
                key={code ?? "all"}
                onClick={() => setSelectedCountry(code)}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-bold border transition-all duration-150",
                  selectedCountry === code
                    ? "bg-[#002856] text-white border-[#002856]"
                    : "bg-white text-[#002856]/50 border-[#ebeff5] hover:border-[#002856]/30 hover:text-[#002856]"
                )}
              >
                {code ? `${COUNTRY_FLAGS[code] ?? ""} ${code}` : "All"}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#002856]/40 w-14 shrink-0">Brand</span>
            {[null, ...BRANDS].map((brand) => (
              <button
                key={brand ?? "all"}
                onClick={() => setSelectedBrand(brand)}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-bold border transition-all duration-150",
                  selectedBrand === brand
                    ? "bg-[#002856] text-white border-[#002856]"
                    : "bg-white text-[#002856]/50 border-[#ebeff5] hover:border-[#002856]/30 hover:text-[#002856]"
                )}
              >
                {brand ?? "All"}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-56 rounded-xl bg-[#ebeff5]/40 border border-[#ebeff5] animate-pulse" />
            ))}
          </div>
        ) : posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post) => {
              const sentiment = (post.sentiment as keyof typeof SENTIMENT_CONFIG) ?? "neutral";
              const sc = SENTIMENT_CONFIG[sentiment];
              return (
                <div
                  key={post.id}
                  className="bg-white rounded-xl border border-[#ebeff5] flex flex-col overflow-hidden transition-all duration-150 hover:border-[#002856]/20"
                  style={{ boxShadow: "0 2px 8px rgba(0,40,85,0.06)" }}
                >
                  {/* Header */}
                  <div className="px-4 pt-4 pb-3 flex items-start justify-between gap-3 border-b border-[#ebeff5]">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-bold text-sm text-[#002856] truncate">{post.brand}</span>
                      <span className="text-xs font-bold text-[#002856]/50 bg-[#ebeff5] px-2 py-0.5 rounded-full flex-shrink-0">
                        {COUNTRY_FLAGS[post.countryCode] ?? ""} {post.countryCode}
                      </span>
                    </div>
                    <span
                      className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border flex-shrink-0"
                      style={{ backgroundColor: sc.bg, color: sc.text, borderColor: sc.border }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: sc.dot }} />
                      {sc.label}
                    </span>
                  </div>

                  {/* Platform + date */}
                  <div className="px-4 py-2 flex items-center gap-3 text-[10px] text-[#002856]/35 font-bold uppercase tracking-wider border-b border-[#ebeff5]">
                    <span className="flex items-center gap-1">
                      <Activity className="h-3 w-3" />
                      {post.platform}
                    </span>
                    <span>{post.engagement.toLocaleString()} interactions</span>
                    <span className="ml-auto">
                      {new Date(post.postedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}
                    </span>
                  </div>

                  {/* Quote */}
                  <div className="px-4 py-3 flex-1">
                    <p className="text-sm text-[#002856]/65 italic leading-relaxed border-l-[3px] border-[#ebeff5] pl-3">
                      "{post.content}"
                    </p>
                  </div>

                  {/* STAS Relevance — always visible */}
                  <div className="mx-4 mb-4 p-3 rounded-lg bg-[#002856] border border-[#002856]">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#3fa535] block mb-1">
                      For STAS
                    </span>
                    <p className="text-[11px] text-white/75 leading-relaxed">{post.stasRelevance}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="w-full py-12 text-center text-[#002856]/30 bg-[#ebeff5]/30 rounded-xl border border-[#ebeff5] border-dashed">
            <p className="text-sm font-semibold">No posts found for these filters.</p>
          </div>
        )}
      </div>
    </section>
  );
}
