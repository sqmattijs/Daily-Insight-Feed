import { useGetArticleStats } from "@workspace/api-client-react";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import JohnsCorner from "@/components/JohnsCorner";
import ArticleGrid from "@/components/ArticleGrid";
import VoiceGrid from "@/components/VoiceGrid";
import MarketPrices from "@/components/MarketPrices";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetArticleStats();

  return (
    <div className="min-h-screen bg-background text-foreground pb-20 selection:bg-primary/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/90 backdrop-blur-md border-b border-border/50 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold tracking-tighter text-primary uppercase">
            STAS <span className="text-foreground">Intelligence</span>
          </h1>
          <div className="h-6 w-px bg-border hidden sm:block"></div>
          <p className="text-sm text-muted-foreground hidden sm:block font-medium uppercase tracking-widest">
            {format(new Date(), "MMM dd, yyyy")}
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          {statsLoading ? (
            <Skeleton className="h-5 w-32 bg-muted/50" />
          ) : (
            stats && (
              <div className="flex gap-4 font-mono text-xs uppercase tracking-wider bg-muted/30 px-3 py-1.5 rounded-md border border-border/50">
                <span><strong className="text-primary">{stats.total}</strong> Signals</span>
                <span className="text-muted-foreground border-l border-border/50 pl-4"><strong className="text-foreground">{stats.rated}</strong> Rated</span>
              </div>
            )
          )}
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="w-full flex flex-col">
        {/* John's Corner is full width at the top */}
        <JohnsCorner />

        {/* Content Blocks within container */}
        <div className="container mx-auto max-w-[1400px] px-6 space-y-4">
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
      </main>
      
      <footer className="mt-20 border-t border-border/30 py-8 text-center text-xs font-mono text-muted-foreground uppercase tracking-widest">
        STAS Daily Intelligence Dashboard • Strictly Confidential
      </footer>
    </div>
  );
}
