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
    <section className="w-full border-b border-[#ebeff5] last:border-0">
      {/* Section header — STAS navy stripe */}
      <div className="bg-[#002856] px-6 py-4 -mx-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-white tracking-tight">{title}</h2>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#3fa535] mt-0.5">{subtitle}</p>
        </div>

        {/* Source filter pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedSource(null)}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-150",
              !selectedSource
                ? "bg-[#3fa535] text-white border-[#3fa535]"
                : "bg-transparent text-white/60 border-white/20 hover:border-white/50 hover:text-white"
            )}
          >
            All
          </button>
          {availableSources.map((source) => (
            <button
              key={source}
              onClick={() => setSelectedSource(source)}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-150",
                selectedSource === source
                  ? "bg-[#3fa535] text-white border-[#3fa535]"
                  : "bg-transparent text-white/60 border-white/20 hover:border-white/50 hover:text-white"
              )}
            >
              {source}
            </button>
          ))}
        </div>
      </div>

      {/* Article cards */}
      <div className="py-6">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-96 rounded-xl border border-[#ebeff5] bg-[#ebeff5]/40 animate-pulse"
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
      </div>
    </section>
  );
}
