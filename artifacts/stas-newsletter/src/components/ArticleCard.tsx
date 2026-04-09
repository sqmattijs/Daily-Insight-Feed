import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRateArticle, getGetArticlesQueryKey } from "@workspace/api-client-react";
import type { Article } from "@workspace/api-client-react/src/generated/api.schemas";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ThumbsUp, ThumbsDown, ExternalLink, ChevronDown, ChevronRight, Link2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
}

const SOURCE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  "Bloomberg":      { bg: "#fff7ed", text: "#c2410c", border: "#fed7aa" },
  "De Tijd":        { bg: "#eff6ff", text: "#1d4ed8", border: "#bfdbfe" },
  "VRT NWS":        { bg: "#f0fdf4", text: "#15803d", border: "#bbf7d0" },
  "Global Trailer": { bg: "#faf5ff", text: "#7e22ce", border: "#e9d5ff" },
  "TIMOCOM":        { bg: "#ecfeff", text: "#0e7490", border: "#a5f3fc" },
  "Timocom":        { bg: "#ecfeff", text: "#0e7490", border: "#a5f3fc" },
  "BCG":            { bg: "#fff1f2", text: "#be123c", border: "#fecdd3" },
  "ACEA":           { bg: "#fefce8", text: "#a16207", border: "#fef08a" },
  "INSEE":          { bg: "#f0fdf4", text: "#166534", border: "#bbf7d0" },
};

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  macro:     { bg: "#eff6ff", text: "#1d4ed8", border: "#bfdbfe" },
  transport: { bg: "#f0fdf4", text: "#15803d", border: "#bbf7d0" },
  voice:     { bg: "#faf5ff", text: "#7e22ce", border: "#e9d5ff" },
};

export default function ArticleCard({ article }: ArticleCardProps) {
  const queryClient = useQueryClient();
  const rateMutation = useRateArticle();
  const [impactOpen, setImpactOpen] = useState(false);

  const handleRate = (rating: 1 | -1) => {
    rateMutation.mutate(
      { data: { articleId: article.id, rating } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetArticlesQueryKey() });
        },
      }
    );
  };

  const highlightKeywords = (text: string, keywords: string[]) => {
    if (!keywords || keywords.length === 0) return <span>{text}</span>;
    const sortedKeywords = [...keywords].sort((a, b) => b.length - a.length);
    const escaped = sortedKeywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escaped.join("|")})`, "gi");
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, i) => {
          const isKeyword = sortedKeywords.some((k) => part.toLowerCase() === k.toLowerCase());
          return isKeyword ? (
            <strong key={i} className="font-bold text-[#002856]">{part}</strong>
          ) : (
            <span key={i}>{part}</span>
          );
        })}
      </>
    );
  };

  const isRatedUp = article.rating === 1;
  const isRatedDown = article.rating === -1;

  const srcColors = SOURCE_COLORS[article.source] ?? { bg: "#f8fafc", text: "#475569", border: "#e2e8f0" };
  const catColors = CATEGORY_COLORS[article.category] ?? { bg: "#f8fafc", text: "#475569", border: "#e2e8f0" };

  const cardBorder = isRatedUp
    ? "border-[#3fa535]/40 ring-1 ring-[#3fa535]/20"
    : isRatedDown
    ? "border-[#f1062c]/30"
    : "border-[#ebeff5] hover:border-[#3fa535]/30";

  return (
    <div
      data-testid={`article-card-${article.id}`}
      className={cn(
        "flex flex-col h-full rounded-xl border bg-white transition-all duration-150",
        cardBorder
      )}
      style={{ boxShadow: isRatedUp ? '0 2px 12px rgba(63,165,53,0.12)' : isRatedDown ? '0 2px 8px rgba(241,6,44,0.08)' : '0 2px 8px rgba(0,40,85,0.06)' }}
    >
      {/* Source + Category row */}
      <div className="flex items-center justify-between px-3 pt-3 pb-2 gap-2">
        <a
          href={article.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`link-source-${article.id}`}
          className="flex items-center gap-1.5 px-2 py-1 rounded-md border text-xs font-bold uppercase tracking-wide transition-opacity hover:opacity-75"
          style={{ backgroundColor: srcColors.bg, color: srcColors.text, borderColor: srcColors.border }}
          title={`Read at ${article.source}`}
        >
          <Link2 className="h-3 w-3 shrink-0" />
          {article.source}
          <ExternalLink className="h-2.5 w-2.5 shrink-0 opacity-50" />
        </a>
        <span
          className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded border"
          style={{ backgroundColor: catColors.bg, color: catColors.text, borderColor: catColors.border }}
        >
          {article.category}
        </span>
      </div>

      {/* Title */}
      <div className="px-3 pb-2">
        <a
          href={article.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-[#002856] leading-snug line-clamp-2 hover:text-[#3fa535] transition-colors block"
          title={article.title}
        >
          {article.title}
        </a>
      </div>

      {/* Bullet points */}
      <div className="px-3 pb-2 flex-grow">
        <ul className="space-y-1.5 mb-3">
          {article.bullets?.slice(0, 2).map((bullet, idx) => (
            <li key={idx} className="text-xs text-[#002856]/55 flex items-start gap-1.5 leading-relaxed">
              <span className="text-[#3fa535] mt-0.5 shrink-0 font-bold">•</span>
              <span>{highlightKeywords(bullet, article.keywords || [])}</span>
            </li>
          ))}
        </ul>

        {/* STAS Impact collapsible */}
        {article.stasImpact && (
          <Collapsible open={impactOpen} onOpenChange={setImpactOpen}>
            <CollapsibleTrigger asChild>
              <button
                className="w-full flex items-center justify-between px-2 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider text-[#002856] bg-[#ebeff5] hover:bg-[#3fa535]/10 hover:text-[#3fa535] transition-colors"
                data-testid={`btn-impact-${article.id}`}
              >
                <span>For STAS →</span>
                {impactOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
              </button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="mt-1.5 p-2.5 rounded-lg border-l-2 border-[#3fa535] bg-[#3fa535]/5 text-xs text-[#002856]/70 leading-relaxed">
                {article.stasImpact}
              </div>
            </CollapsibleContent>
          </Collapsible>
        )}
      </div>

      {/* Footer: source URL + date + rating */}
      <div className="px-3 py-2.5 border-t border-[#ebeff5] mt-auto">
        {/* Source domain link */}
        <a
          href={article.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-[10px] text-[#002856]/35 hover:text-[#3fa535] transition-colors truncate font-mono mb-2"
          title={article.sourceUrl}
        >
          <ExternalLink className="h-2.5 w-2.5 shrink-0" />
          {article.sourceUrl.replace(/^https?:\/\//, "").split("/")[0]}
        </a>

        {/* Date + rating buttons */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-[#002856]/35 font-mono">
            {new Date(article.publishedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => handleRate(1)}
              disabled={rateMutation.isPending}
              data-testid={`btn-thumbsup-${article.id}`}
              title="Interesting — learn from this"
              className={cn(
                "flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold border transition-all duration-150",
                isRatedUp
                  ? "bg-[#3fa535] text-white border-[#3fa535]"
                  : "bg-white text-[#002856]/50 border-[#ebeff5] hover:border-[#3fa535]/50 hover:text-[#3fa535] hover:bg-[#3fa535]/5"
              )}
            >
              <ThumbsUp className="h-3 w-3" />
              {isRatedUp ? "Liked" : "Like"}
            </button>

            <button
              onClick={() => handleRate(-1)}
              disabled={rateMutation.isPending}
              data-testid={`btn-thumbsdown-${article.id}`}
              title="Not relevant — skip next time"
              className={cn(
                "flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold border transition-all duration-150",
                isRatedDown
                  ? "bg-[#f1062c] text-white border-[#f1062c]"
                  : "bg-white text-[#002856]/50 border-[#ebeff5] hover:border-[#f1062c]/40 hover:text-[#f1062c] hover:bg-[#f1062c]/5"
              )}
            >
              <ThumbsDown className="h-3 w-3" />
              {isRatedDown ? "Skipped" : "Skip"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
