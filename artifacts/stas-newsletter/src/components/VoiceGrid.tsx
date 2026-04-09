import { useState } from "react";
import { useGetVoiceOfCustomer } from "@workspace/api-client-react";
import { MessagesSquare, ThumbsUp, MessageCircle, Share2, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageContext";
import { getVoiceImage } from "@/utils/articleImages";

interface VoiceGridProps {
  title: string;
  subtitle: string;
}

const SENTIMENT_CONFIG = {
  positive: { label: "positive",  bg: "#f0fdf4", border: "#bbf7d0", text: "#15803d", badge: "bg-[#3fa535]/15 text-[#15803d]", dot: "#3fa535" },
  negative: { label: "negative",  bg: "#fff1f2", border: "#fecdd3", text: "#be123c", badge: "bg-[#f1062c]/10 text-[#be123c]",  dot: "#f1062c" },
  neutral:  { label: "neutral",   bg: "#f8f9fc", border: "#ebeff5", text: "#64748b", badge: "bg-[#64748b]/10 text-[#64748b]",  dot: "#94a3b8" },
} as const;

const BRAND_COLORS: Record<string, string> = {
  Benalu:              "#1d4ed8",
  "Schmitz Cargobull": "#7e22ce",
  Knapen:              "#0891b2",
  Wielton:             "#c2410c",
  Schwarzmüller:       "#15803d",
  Kraker:              "#b45309",
};

const BRANDS   = ["Benalu", "Schmitz Cargobull", "Knapen", "Wielton", "Schwarzmüller", "Kraker"];
const COUNTRIES = ["Belgium", "Netherlands", "Germany", "France", "UK", "Poland"];

export default function VoiceGrid({ title, subtitle }: VoiceGridProps) {
  const { T } = useLang();
  const [brand,   setBrand]   = useState<string>("all");
  const [country, setCountry] = useState<string>("all");
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  const { data: posts = [], isLoading } = useGetVoiceOfCustomer(
    brand   !== "all" ? { brand }   : {},
  );

  const filtered = posts.filter(p => {
    const brandOk   = brand   === "all" || p.brand?.toLowerCase().includes(brand.toLowerCase());
    const countryOk = country === "all" || p.country?.toLowerCase().includes(country.toLowerCase());
    return brandOk && countryOk;
  });

  const handleImgError = (id: number) => setImgErrors(e => ({ ...e, [id]: true }));

  return (
    <section className="py-8 border-t border-[#ebeff5]">
      {/* Header */}
      <div
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 -mx-5 px-5 py-5 mb-6 rounded-2xl"
        style={{ background: "linear-gradient(135deg, #002856 0%, #003d80 100%)", boxShadow: "0 4px 20px rgba(0,40,85,0.15)" }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white flex-shrink-0">
            <MessagesSquare className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-white font-bold text-lg md:text-xl leading-tight">{title}</h2>
            <p className="text-[#3fa535] text-xs font-bold uppercase tracking-widest mt-0.5">{subtitle}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-2">
          {/* Brand filter */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter className="h-3 w-3 text-white/40 flex-shrink-0" />
            <button onClick={() => setBrand("all")} className={cn("text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full transition-all", brand === "all" ? "bg-white text-[#002856]" : "text-white/60 hover:text-white hover:bg-white/10")}>
              {T.allBrands}
            </button>
            {BRANDS.map(b => (
              <button key={b} onClick={() => setBrand(b === brand ? "all" : b)} className={cn("text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full transition-all", brand === b ? "bg-white text-[#002856]" : "text-white/60 hover:text-white hover:bg-white/10")}>
                {b}
              </button>
            ))}
          </div>
          {/* Country filter */}
          <div className="flex items-center gap-1.5 flex-wrap pl-5">
            {COUNTRIES.map(c => (
              <button key={c} onClick={() => setCountry(c === country ? "all" : c)} className={cn("text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full transition-all", country === c ? "bg-[#3fa535] text-white" : "text-white/40 hover:text-white")}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden h-72 animate-pulse" style={{ boxShadow: "0 4px 16px rgba(0,40,85,0.08)" }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex items-center justify-center h-36 rounded-2xl bg-white border border-dashed border-[#ebeff5]">
          <p className="text-sm text-[#002856]/40 font-medium">{T.noPosts}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {filtered.map((post) => {
            const sentiment = (post.sentiment ?? "neutral") as keyof typeof SENTIMENT_CONFIG;
            const cfg = SENTIMENT_CONFIG[sentiment] ?? SENTIMENT_CONFIG.neutral;
            const brandColor = BRAND_COLORS[post.brand ?? ""] ?? "#002856";
            const imgUrl = getVoiceImage(post.brand ?? "");
            const hasImgError = imgErrors[post.id];

            return (
              <div
                key={post.id}
                className="bg-white rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5"
                style={{ boxShadow: "0 4px 20px rgba(0,40,85,0.10)", border: `2px solid ${cfg.border}` }}
              >
                {/* Brand image header */}
                <div className="relative h-32 overflow-hidden flex-shrink-0">
                  {!hasImgError ? (
                    <img
                      src={imgUrl}
                      alt={post.brand ?? ""}
                      onError={() => handleImgError(post.id)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: brandColor + "20" }}>
                      <span className="text-3xl opacity-30">💬</span>
                    </div>
                  )}
                  {/* Brand badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span
                      className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full text-white"
                      style={{ backgroundColor: brandColor }}
                    >
                      {post.brand}
                    </span>
                    {post.country && (
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/90 text-[#002856]">
                        {post.country}
                      </span>
                    )}
                  </div>
                  {/* Sentiment badge top-right */}
                  <div className="absolute top-3 right-3">
                    <span className={cn("text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full backdrop-blur-sm", cfg.badge)}>
                      <span className="inline-block w-1.5 h-1.5 rounded-full mr-1 align-middle" style={{ backgroundColor: cfg.dot }} />
                      {T[sentiment]}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent" />
                </div>

                {/* Platform + date */}
                <div className="px-4 pt-2 pb-1 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#002856]/30 uppercase tracking-widest">{post.platform}</span>
                  <span className="text-[10px] font-mono text-[#002856]/25">
                    {new Date(post.postedAt).toLocaleDateString("nl-BE", { day: "2-digit", month: "short" })}
                  </span>
                </div>

                {/* Large quote */}
                <div className="px-4 pb-3 flex-grow">
                  <span className="text-4xl text-[#3fa535]/25 font-serif leading-none select-none">"</span>
                  <p className="text-sm font-semibold text-[#002856] leading-relaxed -mt-3 line-clamp-3">{post.content}</p>
                </div>

                {/* Engagement stats */}
                {(post.likes || post.comments || post.shares) && (
                  <div className="px-4 pb-3 flex items-center gap-3">
                    {post.likes   != null && <span className="text-xs text-[#002856]/40 flex items-center gap-1"><ThumbsUp    className="h-3 w-3" />{post.likes}</span>}
                    {post.comments != null && <span className="text-xs text-[#002856]/40 flex items-center gap-1"><MessageCircle className="h-3 w-3" />{post.comments}</span>}
                    {post.shares  != null && <span className="text-xs text-[#002856]/40 flex items-center gap-1"><Share2      className="h-3 w-3" />{post.shares}</span>}
                  </div>
                )}

                {/* For STAS */}
                {post.stasRelevance && (
                  <div className="mx-4 mb-4 rounded-xl overflow-hidden">
                    <div className="bg-[#002856] px-3 py-1.5">
                      <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#3fa535]">{T.forStas}</span>
                    </div>
                    <div className="bg-[#002856]/5 border border-[#002856]/8 border-t-0 px-3 py-2.5 rounded-b-xl">
                      <p className="text-[11px] text-[#002856]/70 leading-relaxed">{post.stasRelevance}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
