import { useState } from "react";
import { useGetArticles } from "@workspace/api-client-react";
import ArticleCard from "@/components/ArticleCard";
import { useLang } from "@/i18n/LanguageContext";
import { TrendingUp, Truck, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArticleGridProps {
  title: string;
  subtitle: string;
  category: "macro" | "transport";
  availableSources?: string[];
}

const CAT_ICON: Record<string, React.ReactNode> = {
  macro:     <TrendingUp className="h-5 w-5" />,
  transport: <Truck className="h-5 w-5" />,
};

export default function ArticleGrid({ title, subtitle, category, availableSources = [] }: ArticleGridProps) {
  const { T, lang } = useLang();
  const [selectedSource, setSelectedSource] = useState<string>("all");

  // Pass the current UI language so articles are served in the right language
  const { data: articles = [], isLoading } = useGetArticles({ category, language: lang as "nl" | "en" | "de" | "fr" });

  const filtered = selectedSource === "all"
    ? articles
    : articles.filter(a => a.source.toLowerCase().includes(selectedSource.toLowerCase()));

  return (
    <section className="py-6">
      {/* Section header — Apple-clean */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-[17px] font-black text-[#002856] tracking-tight leading-tight">{title}</h2>
          <p className="text-[11px] text-[#002856]/40 font-semibold mt-0.5 tracking-tight">{subtitle}</p>
        </div>

        {availableSources.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter className="h-3 w-3 text-[#002856]/25 flex-shrink-0" />
            <button
              onClick={() => setSelectedSource("all")}
              className={cn(
                "text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full transition-all duration-150",
                selectedSource === "all"
                  ? "bg-[#002856] text-white shadow-sm"
                  : "bg-white text-[#002856]/45 hover:text-[#002856] border border-[#ebeff5]"
              )}
            >
              {T.allSources}
            </button>
            {availableSources.map(src => (
              <button
                key={src}
                onClick={() => setSelectedSource(src === selectedSource ? "all" : src)}
                className={cn(
                  "text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full transition-all duration-150",
                  selectedSource === src
                    ? "bg-[#002856] text-white shadow-sm"
                    : "bg-white text-[#002856]/45 hover:text-[#002856] border border-[#ebeff5]"
                )}
              >
                {src}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Cards */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: "0 4px 16px rgba(0,40,85,0.08)" }}>
              <div className="h-36 bg-[#ebeff5] animate-pulse" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-[#ebeff5] animate-pulse rounded" />
                <div className="h-4 bg-[#ebeff5] animate-pulse rounded w-3/4" />
                <div className="h-3 bg-[#ebeff5] animate-pulse rounded w-1/2 mt-2" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex items-center justify-center h-36 rounded-2xl bg-white border border-dashed border-[#ebeff5]">
          <p className="text-sm text-[#002856]/40 font-medium">{T.noArticles}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </section>
  );
}
