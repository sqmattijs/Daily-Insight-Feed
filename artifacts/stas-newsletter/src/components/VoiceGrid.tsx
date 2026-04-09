import { useState } from "react";
import { useGetVoiceOfCustomer } from "@workspace/api-client-react";
import { MessagesSquare, ExternalLink, ChevronRight, Megaphone } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageContext";
import { getVoiceImage } from "@/utils/articleImages";

interface VoiceGridProps {
  title: string;
  subtitle: string;
}

const COUNTRY_FLAGS: Record<string, string> = {
  Belgium:     "🇧🇪",
  Netherlands: "🇳🇱",
  Germany:     "🇩🇪",
  France:      "🇫🇷",
  UK:          "🇬🇧",
  Poland:      "🇵🇱",
};

const SENTIMENT_COLOR = {
  positive: { dot: "#3fa535", badge: "bg-[#3fa535]/12 text-[#15803d] border border-[#3fa535]/25" },
  negative: { dot: "#f1062c", badge: "bg-[#f1062c]/10 text-[#be123c] border border-[#f1062c]/20" },
  neutral:  { dot: "#94a3b8", badge: "bg-[#f0f4f8] text-[#64748b] border border-[#ebeff5]" },
} as const;

const COUNTRIES = ["Belgium", "Netherlands", "Germany", "France", "UK", "Poland"];

export default function VoiceGrid({ title, subtitle }: VoiceGridProps) {
  const { T } = useLang();
  const [activeCountry, setActiveCountry] = useState<string>("all");
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  const { data: posts = [], isLoading } = useGetVoiceOfCustomer({});

  const filtered = activeCountry === "all"
    ? posts
    : posts.filter(p => p.country?.toLowerCase() === activeCountry.toLowerCase());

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

        {/* Country filter pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => setActiveCountry("all")}
            className={cn(
              "text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full transition-all",
              activeCountry === "all" ? "bg-white text-[#002856]" : "text-white/60 hover:text-white hover:bg-white/10"
            )}
          >
            {T.allCountries}
          </button>
          {COUNTRIES.map(c => (
            <button
              key={c}
              onClick={() => setActiveCountry(c === activeCountry ? "all" : c)}
              className={cn(
                "text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full transition-all flex items-center gap-1",
                activeCountry === c ? "bg-[#3fa535] text-white" : "text-white/50 hover:text-white hover:bg-white/10"
              )}
            >
              <span>{COUNTRY_FLAGS[c]}</span>
              <span>{c}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden h-80 animate-pulse" style={{ boxShadow: "0 4px 16px rgba(0,40,85,0.08)" }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex items-center justify-center h-36 rounded-2xl bg-white border border-dashed border-[#ebeff5]">
          <p className="text-sm text-[#002856]/40 font-medium">{T.noPosts}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {filtered.map((post) => {
            const sentiment = (post.sentiment ?? "neutral") as keyof typeof SENTIMENT_COLOR;
            const cfg = SENTIMENT_COLOR[sentiment] ?? SENTIMENT_COLOR.neutral;
            const imgUrl = getVoiceImage(post.brand ?? "");
            const hasImgError = imgErrors[post.id];
            const flag = COUNTRY_FLAGS[post.country ?? ""] ?? "🌍";
            const postData = post as typeof post & { postUrl?: string; salesTip?: string };

            return (
              <div
                key={post.id}
                className="bg-white rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5"
                style={{ boxShadow: "0 4px 20px rgba(0,40,85,0.10)", border: "1.5px solid #ebeff5" }}
              >
                {/* Country + brand image header */}
                <div className="relative h-28 overflow-hidden flex-shrink-0">
                  {!hasImgError ? (
                    <img
                      src={imgUrl}
                      alt={post.brand ?? ""}
                      onError={() => handleImgError(post.id)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#002856]/8 to-[#002856]/20 flex items-center justify-center">
                      <span className="text-3xl">{flag}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                  {/* Country badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <span className="text-lg leading-none">{flag}</span>
                    <div>
                      <p className="text-white font-bold text-sm leading-none">{post.country}</p>
                      <p className="text-white/70 text-[10px] font-medium leading-none mt-0.5 capitalize">{post.platform}</p>
                    </div>
                  </div>

                  {/* Sentiment dot */}
                  <div className="absolute top-3 right-3">
                    <span className={cn("text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm flex items-center gap-1", cfg.badge)}>
                      <span className="inline-block w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: cfg.dot }} />
                      {T[sentiment]}
                    </span>
                  </div>

                  {/* Date top-left */}
                  <div className="absolute top-3 left-3">
                    <span className="text-[9px] font-mono text-white/60 bg-black/30 backdrop-blur-sm px-1.5 py-0.5 rounded">
                      {new Date(post.postedAt).toLocaleDateString("nl-BE", { day: "2-digit", month: "short", year: "numeric" })}
                    </span>
                  </div>
                </div>

                {/* Transporter voice section */}
                <div className="px-4 pt-3 pb-2">
                  <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#002856]/35 mb-1.5 flex items-center gap-1">
                    <MessagesSquare className="h-3 w-3" />
                    {T.transporterVoice}
                  </p>
                  <div className="relative pl-4 border-l-2 border-[#3fa535]/40">
                    <p className="text-sm font-semibold text-[#002856] leading-relaxed line-clamp-3">{post.content}</p>
                  </div>
                </div>

                {/* Customer perspective */}
                {post.stasRelevance && (
                  <div className="px-4 pb-2">
                    <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#002856]/35 mb-1.5">{T.stasRelevance}</p>
                    <p className="text-[11px] text-[#002856]/65 leading-relaxed line-clamp-3">{post.stasRelevance}</p>
                  </div>
                )}

                {/* Sales & marketing tip */}
                {postData.salesTip && (
                  <div className="mx-4 mb-3 rounded-xl overflow-hidden">
                    <div className="px-3 py-1.5 flex items-center gap-1.5" style={{ background: "linear-gradient(135deg, #002856, #003d80)" }}>
                      <Megaphone className="h-3 w-3 text-[#3fa535]" />
                      <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#3fa535]">{T.salesApproach}</span>
                    </div>
                    <div className="bg-[#002856]/5 border border-[#002856]/8 border-t-0 px-3 py-2.5 rounded-b-xl">
                      <p className="text-[11px] text-[#002856] font-semibold leading-relaxed">{postData.salesTip}</p>
                    </div>
                  </div>
                )}

                {/* View original post link */}
                {postData.postUrl && (
                  <div className="px-4 pb-4 mt-auto">
                    <a
                      href={postData.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#002856]/50 hover:text-[#002856] transition-colors group"
                    >
                      <ExternalLink className="h-3 w-3" />
                      {T.viewPost}
                      <ChevronRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </a>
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
