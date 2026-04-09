import { useGetArticleStats } from "@workspace/api-client-react";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import JohnsCorner from "@/components/JohnsCorner";
import ArticleGrid from "@/components/ArticleGrid";
import VoiceGrid from "@/components/VoiceGrid";
import MarketPrices from "@/components/MarketPrices";
import stasLogo from "@assets/stas_1775767406880.png";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetArticleStats();

  return (
    <div className="min-h-screen bg-white text-[#002856] pb-20" style={{ fontFamily: "'Open Sans', sans-serif" }}>
      {/* Header — white with navy bottom border */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#ebeff5] px-6 py-3 flex items-center justify-between" style={{ boxShadow: '0 2px 8px rgba(0,40,85,0.06)' }}>
        <div className="flex items-center gap-4">
          {/* STAS Logo */}
          <img
            src={stasLogo}
            alt="STAS"
            className="h-10 w-auto logo-blend"
            style={{ mixBlendMode: 'multiply' }}
          />
          <div className="h-6 w-px bg-[#ebeff5] hidden sm:block" />
          <div>
            <span className="text-xs font-semibold text-[#002856]/50 uppercase tracking-widest block leading-none">Daily</span>
            <span className="text-sm font-bold text-[#002856] uppercase tracking-wider leading-none">Intelligence</span>
          </div>
          <div className="h-6 w-px bg-[#ebeff5] hidden sm:block" />
          <p className="text-xs text-[#002856]/50 hidden sm:block font-semibold uppercase tracking-widest">
            {format(new Date(), "EEEE, MMM dd yyyy")}
          </p>
        </div>

        <div className="flex items-center gap-3 text-sm">
          {statsLoading ? (
            <Skeleton className="h-8 w-36 rounded-full" />
          ) : (
            stats && (
              <div className="flex gap-3 items-center font-semibold text-xs uppercase tracking-wider bg-[#ebeff5] px-4 py-2 rounded-full border border-[#ebeff5]">
                <span>
                  <strong className="text-[#3fa535]">{stats.total}</strong>
                  <span className="text-[#002856]/50 ml-1">Signals</span>
                </span>
                <span className="w-px h-3 bg-[#002856]/20 block" />
                <span>
                  <strong className="text-[#002856]">{stats.rated}</strong>
                  <span className="text-[#002856]/50 ml-1">Rated</span>
                </span>
              </div>
            )
          )}
        </div>
      </header>

      {/* John's Corner — full width */}
      <JohnsCorner />

      {/* Content blocks */}
      <div className="container mx-auto max-w-[1400px] px-6 space-y-0">
        <MarketPrices />

        <ArticleGrid
          title="Macro Economic Intelligence"
          subtitle="Impact on STAS & Our Customers"
          category="macro"
          availableSources={["De Tijd", "VRT NWS", "Bloomberg"]}
        />

        <ArticleGrid
          title="Transport & Trailer Intelligence"
          subtitle="Impact on STAS & Our Customers"
          category="transport"
          availableSources={["Global Trailer", "TIMOCOM", "BCG", "ACEA", "INSEE"]}
        />

        <VoiceGrid
          title="Voice of the Customer"
          subtitle="What the Market is Saying"
        />
      </div>

      <footer className="mt-16 border-t border-[#ebeff5] py-6 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={stasLogo} alt="STAS" className="h-6 w-auto logo-blend opacity-40" style={{ mixBlendMode: 'multiply' }} />
          <span className="text-xs text-[#002856]/40 font-semibold uppercase tracking-widest">Daily Intelligence</span>
        </div>
        <span className="text-xs text-[#002856]/30 font-semibold uppercase tracking-widest">Strictly Confidential</span>
      </footer>
    </div>
  );
}
