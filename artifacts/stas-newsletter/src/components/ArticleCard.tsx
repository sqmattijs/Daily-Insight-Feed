import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRateArticle, getGetArticlesQueryKey } from "@workspace/api-client-react";
import type { Article } from "@workspace/api-client-react/src/generated/api.schemas";
import { ThumbsUp, ThumbsDown, ExternalLink, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageContext";

interface ArticleCardProps {
  article: Article;
}

function renderBold(text: string): React.ReactNode {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1
      ? <strong key={i} className="font-bold text-[#002856]">{part}</strong>
      : <span key={i}>{part}</span>
  );
}

const CAT_CONFIG: Record<string, { accent: string; bg: string; label: string }> = {
  macro:     { accent: "#1d4ed8", bg: "#eff6ff", label: "MACRO" },
  transport: { accent: "#3fa535", bg: "#f0fdf4", label: "TRANSPORT" },
  voice:     { accent: "#7e22ce", bg: "#faf5ff", label: "MARKT" },
};

export default function ArticleCard({ article }: ArticleCardProps) {
  const queryClient = useQueryClient();
  const { T } = useLang();
  const rateMutation = useRateArticle();

  const handleRate = (rating: 1 | -1) => {
    rateMutation.mutate(
      { data: { articleId: article.id, rating } },
      { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetArticlesQueryKey() }) }
    );
  };

  const isRatedUp   = article.rating === 1;
  const isRatedDown = article.rating === -1;
  const cat = CAT_CONFIG[article.category] ?? CAT_CONFIG.macro;

  return (
    <article
      data-testid={`article-card-${article.id}`}
      className={cn(
        "flex flex-col bg-white rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5",
        isRatedUp   ? "ring-2 ring-[#3fa535]/40"  : "",
        isRatedDown ? "ring-2 ring-[#f1062c]/20"  : "",
      )}
      style={{ boxShadow: isRatedUp ? "0 8px 24px rgba(63,165,53,0.14)" : "0 3px 16px rgba(0,40,85,0.09)" }}
    >
      {/* ── STAS IMPACT BANNER — always at top ── */}
      {article.stasImpact && (
        <div className="flex items-start gap-2 px-4 pt-4 pb-3">
          <div
            className="flex items-center gap-1.5 flex-shrink-0 px-2 py-0.5 rounded-md"
            style={{ background: "linear-gradient(90deg, #002856 0%, #003d80 100%)" }}
          >
            <Zap className="h-2.5 w-2.5 text-[#3fa535] fill-[#3fa535]" />
            <span className="text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-[#3fa535] whitespace-nowrap">
              Impact STAS
            </span>
          </div>
          <p className="text-[11px] text-[#002856] font-semibold leading-snug line-clamp-2">
            {article.stasImpact}
          </p>
        </div>
      )}

      {/* ── CATEGORY + SOURCE ── */}
      <div className="px-4 pb-2 flex items-center justify-between gap-2">
        <span
          className="text-[9px] font-extrabold uppercase tracking-[0.15em] px-2 py-0.5 rounded"
          style={{ color: cat.accent, backgroundColor: cat.bg }}
        >
          {cat.label}
        </span>
        <a
          href={article.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`link-source-${article.id}`}
          className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide text-[#002856]/40 hover:text-[#002856]/70 transition-colors"
        >
          <ExternalLink className="h-2.5 w-2.5" />
          {article.source}
        </a>
      </div>

      {/* ── TITLE ── */}
      <div className="px-4 pb-3">
        <a
          href={article.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[13.5px] text-[#002856] leading-snug hover:text-[#3fa535] transition-colors block line-clamp-3"
        >
          {article.title}
        </a>
      </div>

      {/* ── BULLETS with bold keywords ── */}
      <div className="px-4 pb-3 flex-grow">
        <ul className="space-y-2">
          {article.bullets?.slice(0, 3).map((bullet, i) => (
            <li key={i} className="text-[11.5px] text-[#002856]/60 flex items-start gap-2 leading-relaxed">
              <span
                className="mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: cat.accent }}
              />
              <span>{renderBold(bullet)}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ── FOOTER ── */}
      <div className="px-4 pb-4 pt-2 mt-auto flex items-center justify-between gap-2 border-t border-[#ebeff5]">
        <span className="text-[10px] text-[#002856]/30 font-mono">
          {new Date(article.publishedAt).toLocaleDateString("nl-BE", { day: "2-digit", month: "short" })}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => handleRate(1)}
            disabled={rateMutation.isPending}
            data-testid={`btn-thumbsup-${article.id}`}
            className={cn(
              "flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[10px] font-bold border transition-all duration-150",
              isRatedUp
                ? "bg-[#3fa535] text-white border-[#3fa535]"
                : "bg-white text-[#002856]/40 border-[#ebeff5] hover:border-[#3fa535]/50 hover:text-[#3fa535]"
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
              "flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[10px] font-bold border transition-all duration-150",
              isRatedDown
                ? "bg-[#f1062c] text-white border-[#f1062c]"
                : "bg-white text-[#002856]/30 border-[#ebeff5] hover:border-[#f1062c]/40 hover:text-[#f1062c]"
            )}
          >
            <ThumbsDown className="h-3 w-3" />
            {isRatedDown ? T.skippedBtn : T.skipBtn}
          </button>
        </div>
      </div>
    </article>
  );
}
