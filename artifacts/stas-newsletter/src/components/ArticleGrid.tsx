import { useState } from "react";
import { useGetArticles } from "@workspace/api-client-react";
import ArticleCard from "@/components/ArticleCard";
import { useLang } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

interface ArticleGridProps {
  title: string;
  subtitle: string;
  category: "macro" | "transport";
  availableSources?: string[];
}

const COUNTRY_FILTERS = [
  { key: "all",  flag: "🌍", label: "Alle" },
  { key: "EU",   flag: "🇪🇺", label: "EU" },
  { key: "BE",   flag: "🇧🇪", label: "België" },
  { key: "NL",   flag: "🇳🇱", label: "Nederland" },
  { key: "DE",   flag: "🇩🇪", label: "Duitsland" },
  { key: "FR",   flag: "🇫🇷", label: "Frankrijk" },
];

export default function ArticleGrid({ title, subtitle, category, availableSources = [] }: ArticleGridProps) {
  const { lang } = useLang();
  const [selectedCountry, setSelectedCountry] = useState<string>("all");

  const { data: articles = [], isLoading } = useGetArticles({ category, language: lang as "nl" | "en" | "de" | "fr" });

  const filtered = selectedCountry === "all"
    ? articles
    : articles.filter(a => (a.keywords ?? []).includes(`land:${selectedCountry}`));

  const isMacro = category === "macro";

  return (
    <section className="py-4">
      {/* Country filters — macro only */}
      {isMacro && (
        <div className="flex items-center gap-1.5 flex-wrap mb-5">
          {COUNTRY_FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setSelectedCountry(f.key)}
              className={cn(
                "inline-flex items-center gap-1.5 text-[11px] font-bold px-3.5 py-1.5 rounded-full transition-all duration-150 border",
                selectedCountry === f.key
                  ? "bg-[#002856] text-white border-[#002856] shadow-sm"
                  : "bg-white text-[#002856]/50 border-[#ebeff5] hover:border-[#002856]/25 hover:text-[#002856]"
              )}
            >
              <span>{f.flag}</span>
              <span>{f.label}</span>
              {f.key !== "all" && (
                <span className={cn(
                  "text-[9px] font-black ml-0.5",
                  selectedCountry === f.key ? "text-white/60" : "text-[#002856]/25"
                )}>
                  {articles.filter(a => (a.keywords ?? []).includes(`land:${f.key}`)).length}
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden" style={{ boxShadow: "0 1px 4px rgba(0,40,85,0.07)" }}>
              <div className="p-4 space-y-2.5">
                <div className="h-3 bg-[#ebeff5] animate-pulse rounded w-1/3" />
                <div className="h-4 bg-[#ebeff5] animate-pulse rounded" />
                <div className="h-4 bg-[#ebeff5] animate-pulse rounded w-4/5" />
                <div className="h-3 bg-[#ebeff5] animate-pulse rounded w-2/3 mt-1" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-32 rounded-xl bg-white border border-dashed border-[#ebeff5]">
          <span className="text-2xl mb-2">📭</span>
          <p className="text-[12px] text-[#002856]/35 font-semibold">Geen artikelen voor dit filter</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </section>
  );
}
