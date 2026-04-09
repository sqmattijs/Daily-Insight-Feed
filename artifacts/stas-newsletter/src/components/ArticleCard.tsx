import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRateArticle, getGetArticlesQueryKey } from "@workspace/api-client-react";
import type { Article } from "@workspace/api-client-react/src/generated/api.schemas";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ThumbsUp, ThumbsDown, ExternalLink, ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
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
        }
      }
    );
  };

  const highlightKeywords = (text: string, keywords: string[]) => {
    if (!keywords || keywords.length === 0) return text;
    
    // Sort keywords by length descending to avoid partial matches
    const sortedKeywords = [...keywords].sort((a, b) => b.length - a.length);
    const regex = new RegExp(`(${sortedKeywords.join('|')})`, 'gi');
    
    const parts = text.split(regex);
    return parts.map((part, i) => {
      const isKeyword = sortedKeywords.some(k => part.toLowerCase() === k.toLowerCase());
      if (isKeyword) {
        return <strong key={i} className="text-primary font-semibold">{part}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  const cardBorderClass = article.rating === 1 
    ? "border-green-500/30 bg-green-500/5" 
    : article.rating === -1 
      ? "border-red-500/30 bg-red-500/5" 
      : "border-border/50";

  return (
    <Card className={cn("flex flex-col h-full hover:border-primary/50 transition-colors", cardBorderClass)}>
      <CardHeader className="pb-3 px-4 pt-4">
        <div className="flex justify-between items-start mb-2">
          <Badge variant="secondary" className="text-xs bg-muted text-muted-foreground uppercase font-mono">
            {article.source}
          </Badge>
          <Badge variant="outline" className="text-[10px] uppercase text-primary border-primary/20 bg-primary/5">
            {article.category}
          </Badge>
        </div>
        <CardTitle className="text-base leading-tight line-clamp-2" title={article.title}>
          <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-start gap-1">
            {article.title}
          </a>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="px-4 pb-2 flex-grow">
        <ul className="space-y-2 mb-4">
          {article.bullets?.slice(0, 2).map((bullet, idx) => (
            <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="text-primary/50 mt-0.5">•</span>
              <span className="leading-snug">{highlightKeywords(bullet, article.keywords || [])}</span>
            </li>
          ))}
        </ul>

        {article.stasImpact && (
          <Collapsible open={impactOpen} onOpenChange={setImpactOpen} className="mt-auto">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="w-full justify-between p-2 h-auto text-primary hover:text-primary hover:bg-primary/10">
                <span className="font-semibold text-xs uppercase tracking-wider">STAS Impact</span>
                {impactOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="pt-2">
              <div className="p-3 bg-primary/5 border-l-2 border-primary rounded-r text-sm text-foreground/90">
                {article.stasImpact}
              </div>
            </CollapsibleContent>
          </Collapsible>
        )}
      </CardContent>

      <CardFooter className="px-4 py-3 border-t border-border/50 flex justify-between mt-auto">
        <div className="text-xs text-muted-foreground font-mono">
          {new Date(article.publishedAt).toLocaleDateString()}
        </div>
        <div className="flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="icon" 
            className={cn("h-8 w-8 hover:text-green-500 hover:bg-green-500/10 rounded-full", article.rating === 1 && "text-green-500 bg-green-500/10")}
            onClick={() => handleRate(1)}
            disabled={rateMutation.isPending}
          >
            <ThumbsUp className="h-4 w-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className={cn("h-8 w-8 hover:text-red-500 hover:bg-red-500/10 rounded-full", article.rating === -1 && "text-red-500 bg-red-500/10")}
            onClick={() => handleRate(-1)}
            disabled={rateMutation.isPending}
          >
            <ThumbsDown className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
