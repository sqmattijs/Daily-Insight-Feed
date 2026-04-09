import { useState } from "react";
import { useGetArticles } from "@workspace/api-client-react";
import type { GetArticlesCategory } from "@workspace/api-client-react/src/generated/api.schemas";
import ArticleCard from "./ArticleCard";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface ArticleGridProps {
  title: string;
  subtitle: string;
  category: GetArticlesCategory;
  availableSources: string[];
}

export default function ArticleGrid({ title, subtitle, category, availableSources }: ArticleGridProps) {
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  
  const { data: articles = [], isLoading } = useGetArticles({ 
    category, 
    source: selectedSource || undefined 
  });

  return (
    <section className="w-full py-8 border-b border-border/30 last:border-0">
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-1 uppercase tracking-tight">{title}</h2>
          <p className="text-muted-foreground text-sm uppercase tracking-wider font-semibold text-primary/80">{subtitle}</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Badge 
            variant={!selectedSource ? "default" : "outline"} 
            className="cursor-pointer"
            onClick={() => setSelectedSource(null)}
          >
            All Sources
          </Badge>
          {availableSources.map(source => (
            <Badge 
              key={source}
              variant={selectedSource === source ? "default" : "outline"} 
              className="cursor-pointer"
              onClick={() => setSelectedSource(source)}
            >
              {source}
            </Badge>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex flex-col h-[300px] border border-border/50 rounded-xl p-4 gap-4 bg-card/30 animate-pulse">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <div className="mt-auto flex justify-between">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-6 w-16" />
              </div>
            </div>
          ))}
        </div>
      ) : articles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="w-full py-12 text-center text-muted-foreground bg-card/20 rounded-xl border border-border/30 border-dashed">
          No articles found for this category and source.
        </div>
      )}
    </section>
  );
}
