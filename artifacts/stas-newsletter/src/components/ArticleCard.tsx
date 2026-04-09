import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRateArticle, getGetArticlesQueryKey } from "@workspace/api-client-react";
import type { Article } from "@workspace/api-client-react/src/generated/api.schemas";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ThumbsUp, ThumbsDown, ExternalLink, ChevronDown, ChevronRight, Link2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
}

const SOURCE_COLORS: Record<string, string> = {
  "Bloomberg": "bg-orange-500/15 text-orange-300 border-orange-500/30",
  "De Tijd": "bg-blue-500/15 text-blue-300 border-blue-500/30",
  "VRT NWS": "bg-green-500/15 text-green-300 border-green-500/30",
  "Global Trailer": "bg-purple-500/15 text-purple-300 border-purple-500/30",
  "TIMOCOM": "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  "BCG": "bg-red-500/15 text-red-300 border-red-500/30",
  "ACEA": "bg-yellow-500/15 text-yellow-300 border-yellow-500/30",
  "Timocom": "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
};

function getSourceColor(source: string): string {
  return SOURCE_COLORS[source] ?? "bg-muted/40 text-muted-foreground border-border/40";
}

const CATEGORY_COLORS: Record<string, string> = {
  macro: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  transport: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  voice: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
};

function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category] ?? "bg-muted/30 text-muted-foreground border-border/30";
}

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
            <strong key={i} className="text-amber-300 font-semibold">{part}</strong>
          ) : (
            <span key={i}>{part}</span>
          );
        })}
      </>
    );
  };

  const isRatedUp = article.rating === 1;
  const isRatedDown = article.rating === -1;

  const cardBorderClass = isRatedUp
    ? "border-green-500/40 ring-1 ring-green-500/20"
    : isRatedDown
    ? "border-red-500/40 ring-1 ring-red-500/20"
    : "border-border/40 hover:border-primary/40";

  return (
    <Card
      data-testid={`article-card-${article.id}`}
      className={cn(
        "flex flex-col h-full transition-all duration-200 rounded-xl overflow-hidden",
        cardBorderClass
      )}
    >
      {/* Top: Source bar + Category */}
      <div className="flex items-center justify-between px-3 pt-3 pb-2 gap-2">
        <a
          href={article.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`link-source-${article.id}`}
          className={cn(
            "flex items-center gap-1.5 px-2 py-1 rounded-md border text-xs font-semibold uppercase tracking-wide transition-opacity hover:opacity-80",
            getSourceColor(article.source)
          )}
          title={`Open source: ${article.sourceUrl}`}
        >
          <Link2 className="h-3 w-3 shrink-0" />
          {article.source}
          <ExternalLink className="h-2.5 w-2.5 shrink-0 opacity-60" />
        </a>
        <span
          className={cn(
            "text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded border",
            getCategoryColor(article.category)
          )}
        >
          {article.category}
        </span>
      </div>

      <CardHeader className="pb-2 px-3 pt-0">
        <CardTitle className="text-sm leading-snug line-clamp-2 font-semibold text-foreground">
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
            title={article.title}
          >
            {article.title}
          </a>
        </CardTitle>
      </CardHeader>

      <CardContent className="px-3 pb-2 flex-grow">
        {/* Bullet points */}
        <ul className="space-y-1.5 mb-3">
          {article.bullets?.slice(0, 2).map((bullet, idx) => (
            <li key={idx} className="text-xs text-muted-foreground flex items-start gap-1.5">
              <span className="text-amber-400/60 mt-0.5 shrink-0">•</span>
              <span className="leading-snug">{highlightKeywords(bullet, article.keywords || [])}</span>
            </li>
          ))}
        </ul>

        {/* STAS Impact collapsible */}
        {article.stasImpact && (
          <Collapsible open={impactOpen} onOpenChange={setImpactOpen}>
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-between p-1.5 h-auto text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 rounded-md"
                data-testid={`btn-impact-${article.id}`}
              >
                <span className="font-bold text-[10px] uppercase tracking-wider">For STAS →</span>
                {impactOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="mt-1 p-2.5 bg-amber-500/5 border-l-2 border-amber-500/60 rounded-r text-xs text-foreground/85 leading-relaxed">
                {article.stasImpact}
              </div>
            </CollapsibleContent>
          </Collapsible>
        )}
      </CardContent>

      {/* Footer: date + rating buttons */}
      <CardFooter className="px-3 py-2.5 border-t border-border/40 mt-auto">
        <div className="w-full flex flex-col gap-2">
          {/* Source URL display */}
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] text-muted-foreground/60 hover:text-primary/70 transition-colors truncate font-mono flex items-center gap-1"
            title={article.sourceUrl}
          >
            <ExternalLink className="h-2.5 w-2.5 shrink-0" />
            {article.sourceUrl.replace(/^https?:\/\//, "").split("/")[0]}
          </a>

          {/* Rating row */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-muted-foreground/50 font-mono">
              {new Date(article.publishedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}
            </span>

            <div className="flex items-center gap-1">
              <Button
                variant={isRatedUp ? "default" : "outline"}
                size="sm"
                className={cn(
                  "h-7 px-2.5 text-xs gap-1 font-semibold transition-all",
                  isRatedUp
                    ? "bg-green-600 hover:bg-green-500 border-green-500 text-white"
                    : "border-border/40 text-muted-foreground hover:border-green-500/60 hover:text-green-400 hover:bg-green-500/10"
                )}
                onClick={() => handleRate(1)}
                disabled={rateMutation.isPending}
                data-testid={`btn-thumbsup-${article.id}`}
                title="Interesting — learn from this"
              >
                <ThumbsUp className="h-3 w-3" />
                {isRatedUp ? "Liked" : "Like"}
              </Button>

              <Button
                variant={isRatedDown ? "default" : "outline"}
                size="sm"
                className={cn(
                  "h-7 px-2.5 text-xs gap-1 font-semibold transition-all",
                  isRatedDown
                    ? "bg-red-700 hover:bg-red-600 border-red-600 text-white"
                    : "border-border/40 text-muted-foreground hover:border-red-500/60 hover:text-red-400 hover:bg-red-500/10"
                )}
                onClick={() => handleRate(-1)}
                disabled={rateMutation.isPending}
                data-testid={`btn-thumbsdown-${article.id}`}
                title="Not relevant — skip next time"
              >
                <ThumbsDown className="h-3 w-3" />
                {isRatedDown ? "Skipped" : "Skip"}
              </Button>
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
