import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRateArticle, getGetArticlesQueryKey } from "@workspace/api-client-react";
import type { Article } from "@workspace/api-client-react/src/generated/api.schemas";
import { ThumbsUp, ThumbsDown, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageContext";
import { getArticleImage } from "@/utils/articleImages";

interface ArticleCardProps {
  article: Article;
}

const CAT_COLOR: Record<string, { accent: string; bg: string; text: string }> = {
  macro:     { accent: "#1d4ed8", bg: "#eff6ff", text: "#1d4ed8" },
  transport: { accent: "#3fa535", bg: "#f0fdf4", text: "#15803d" },
  voice:     { accent: "#7e22ce", bg: "#faf5ff", text: "#7e22ce" },
};

export default function ArticleCard({ article }: ArticleCardProps) {
  const queryClient = useQueryClient();
  const { T } = useLang();
  const rateMutation = useRateArticle();
  const [imgError, setImgError] = useState(false);

  const handleRate = (rating: 1 | -1) => {
    rateMutation.mutate(
      { data: { articleId: article.id, rating } },
      { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetArticlesQueryKey() }) }
    );
  };

  const isRatedUp   = article.rating === 1;
  const isRatedDown = article.rating === -1;
  const catStyle    = CAT_COLOR[article.category] ?? CAT_COLOR.macro;
  const imageUrl    = getArticleImage(article.id, article.category);

  return (
    <div
      data-testid={`article-card-${article.id}`}
      className={cn(
        "flex flex-col bg-white rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5",
        isRatedUp   ? "ring-2 ring-[#3fa535]/40"  : "",
        isRatedDown ? "ring-2 ring-[#f1062c]/25"  : "",
      )}
      style={{ boxShadow: isRatedUp ? "0 8px 24px rgba(63,165,53,0.15)" : "0 4px 16px rgba(0,40,85,0.09)" }}
    >
      {/* ── IMAGE ── */}
      <div className="relative h-36 overflow-hidden flex-shrink-0">
        {!imgError ? (
          <img
            src={imageUrl}
            alt={article.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: catStyle.bg }}>
            <span className="text-4xl opacity-40">{article.category === "macro" ? "📊" : article.category === "transport" ? "🚛" : "💬"}</span>
          </div>
        )}
        {/* Category overlay badge */}
        <div className="absolute top-3 left-3">
          <span
            className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full text-white"
            style={{ backgroundColor: catStyle.accent }}
          >
            {article.category}
          </span>
        </div>
        {/* Source badge top-right */}
        <a
          href={article.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-3 right-3 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[#002856] hover:bg-white transition-colors"
          data-testid={`link-source-${article.id}`}
        >
          <ExternalLink className="h-2.5 w-2.5" />
          {article.source}
        </a>
        {/* Gradient overlay at bottom of image */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* ── TITLE ── */}
      <div className="px-4 pt-1 pb-2">
        <a
          href={article.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-sm text-[#002856] leading-snug line-clamp-2 hover:text-[#3fa535] transition-colors block"
        >
          {article.title}
        </a>
      </div>

      {/* ── BULLETS ── */}
      <div className="px-4 pb-3 flex-grow">
        <ul className="space-y-1.5">
          {article.bullets?.slice(0, 2).map((bullet, i) => (
            <li key={i} className="text-xs text-[#002856]/60 flex items-start gap-2 leading-relaxed">
              <span className="mt-1 h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: catStyle.accent }} />
              <span>{bullet.replace(/\*\*/g, "")}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ── FOR STAS ── */}
      {article.stasImpact && (
        <div className="mx-4 mb-3 rounded-xl overflow-hidden">
          <div className="bg-[#002856] px-3 py-1.5">
            <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#3fa535]">{T.forStas}</span>
          </div>
          <div className="bg-[#002856]/5 border border-[#002856]/8 border-t-0 px-3 py-2.5 rounded-b-xl">
            <p className="text-[11px] text-[#002856]/70 leading-relaxed line-clamp-3">{article.stasImpact}</p>
          </div>
        </div>
      )}

      {/* ── FOOTER: date + rating ── */}
      <div className="px-4 pb-4 mt-auto flex items-center justify-between gap-2">
        <span className="text-[10px] text-[#002856]/30 font-mono">
          {new Date(article.publishedAt).toLocaleDateString("nl-BE", { day: "2-digit", month: "short" })}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => handleRate(1)}
            disabled={rateMutation.isPending}
            data-testid={`btn-thumbsup-${article.id}`}
            className={cn(
              "flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all duration-150",
              isRatedUp
                ? "bg-[#3fa535] text-white border-[#3fa535]"
                : "bg-white text-[#002856]/50 border-[#ebeff5] hover:border-[#3fa535]/50 hover:text-[#3fa535]"
            )}
          >
            <ThumbsUp className="h-3 w-3" />
            {isRatedUp ? T.likedBtn : T.likeBtn}
          </button>
          <button
            onClick={() => handleRate(-1)}
            disabled={rateMutation.isPending}
            data-testid={`btn-thumbsdown-${article.id}`}
            className={cn(
              "flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all duration-150",
              isRatedDown
                ? "bg-[#f1062c] text-white border-[#f1062c]"
                : "bg-white text-[#002856]/40 border-[#ebeff5] hover:border-[#f1062c]/40 hover:text-[#f1062c]"
            )}
          >
            <ThumbsDown className="h-3 w-3" />
            {isRatedDown ? T.skippedBtn : T.skipBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
