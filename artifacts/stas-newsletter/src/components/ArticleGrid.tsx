import { useState } from "react";
import { useGetArticles } from "@workspace/api-client-react";
import type { GetArticlesCategory } from "@workspace/api-client-react/src/generated/api.schemas";
import ArticleCard from "./ArticleCard";
import { cn } from "@/lib/utils";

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
    source: selectedSource || undefined,
  });

  return (
    <section className="w-full py-10 border-b border-[#ebeff5] last:border-0">
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#002856] mb-0.5">{title}</h2>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#3fa535]">{subtitle}</p>
        </div>

        {/* Source filter pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedSource(null)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-150",
              !selectedSource
                ? "bg-[#002856] text-white border-[#002856]"
                : "bg-white text-[#002856]/50 border-[#ebeff5] hover:border-[#002856]/30 hover:text-[#002856]"
            )}
          >
            All
          </button>
          {availableSources.map((source) => (
            <button
              key={source}
              onClick={() => setSelectedSource(source)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-150",
                selectedSource === source
                  ? "bg-[#002856] text-white border-[#002856]"
                  : "bg-white text-[#002856]/50 border-[#ebeff5] hover:border-[#002856]/30 hover:text-[#002856]"
              )}
            >
              {source}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="h-72 rounded-xl border border-[#ebeff5] bg-[#ebeff5]/40 animate-pulse"
              style={{ boxShadow: '0 2px 8px rgba(0,40,85,0.04)' }}
            />
          ))}
        </div>
      ) : articles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="w-full py-12 text-center text-[#002856]/30 bg-[#ebeff5]/30 rounded-xl border border-[#ebeff5] border-dashed">
          <p className="text-sm font-semibold">No articles found for this source filter.</p>
        </div>
      )}
    </section>
  );
}
