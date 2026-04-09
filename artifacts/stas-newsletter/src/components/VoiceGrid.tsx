import { useState } from "react";
import { useGetVoiceOfCustomer } from "@workspace/api-client-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThumbsUp, MessageSquare, ExternalLink, Activity } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface VoiceGridProps {
  title: string;
  subtitle: string;
}

const COUNTRIES = ["BE", "FR", "DE", "NL", "PL", "UK", "AT"];
const BRANDS = ["Benalu", "Schmitz", "Knapen", "Wielton", "Schwarzmüller", "Kraker"];

const getSentimentColor = (sentiment: string) => {
  switch (sentiment) {
    case "positive": return "bg-green-500/20 text-green-500 border-green-500/30";
    case "negative": return "bg-red-500/20 text-red-500 border-red-500/30";
    case "neutral": return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
  }
};

export default function VoiceGrid({ title, subtitle }: VoiceGridProps) {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  const { data: posts = [], isLoading } = useGetVoiceOfCustomer({
    country: selectedCountry || undefined,
    brand: selectedBrand || undefined
  });

  return (
    <section className="w-full py-8 border-b border-border/30 last:border-0">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-1 uppercase tracking-tight">{title}</h2>
        <p className="text-muted-foreground text-sm uppercase tracking-wider font-semibold text-primary/80">{subtitle}</p>
      </div>
      
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mr-2 w-16">Country</span>
          <Badge 
            variant={!selectedCountry ? "default" : "outline"} 
            className="cursor-pointer"
            onClick={() => setSelectedCountry(null)}
          >
            All
          </Badge>
          {COUNTRIES.map(code => (
            <Badge 
              key={code}
              variant={selectedCountry === code ? "default" : "outline"} 
              className="cursor-pointer"
              onClick={() => setSelectedCountry(code)}
            >
              {code}
            </Badge>
          ))}
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mr-2 w-16">Brand</span>
          <Badge 
            variant={!selectedBrand ? "default" : "outline"} 
            className="cursor-pointer"
            onClick={() => setSelectedBrand(null)}
          >
            All
          </Badge>
          {BRANDS.map(brand => (
            <Badge 
              key={brand}
              variant={selectedBrand === brand ? "default" : "outline"} 
              className="cursor-pointer"
              onClick={() => setSelectedBrand(brand)}
            >
              {brand}
            </Badge>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-48 w-full rounded-xl bg-card border border-border/50" />
          ))}
        </div>
      ) : posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {posts.map(post => (
            <Card key={post.id} className="border-border/50 bg-card hover:border-primary/30 transition-colors">
              <CardHeader className="pb-2 px-4 pt-4">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="font-bold text-foreground border-border bg-background">
                      {post.brand}
                    </Badge>
                    <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                      {post.countryCode}
                    </span>
                  </div>
                  <Badge variant="outline" className={`text-[10px] uppercase ${getSentimentColor(post.sentiment)}`}>
                    {post.sentiment}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                  <span className="flex items-center gap-1"><Activity className="h-3 w-3"/> {post.platform}</span>
                  <span className="flex items-center gap-1 font-mono">{post.engagement} eng.</span>
                </div>
                <p className="text-sm text-foreground/90 line-clamp-3 mb-4 italic border-l-2 border-muted pl-3 py-1">
                  "{post.content}"
                </p>
                <div className="bg-primary/5 p-3 rounded border border-primary/10 text-xs">
                  <span className="font-bold text-primary block mb-1 uppercase tracking-wider text-[10px]">STAS Relevance</span>
                  {post.stasRelevance}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="w-full py-12 text-center text-muted-foreground bg-card/20 rounded-xl border border-border/30 border-dashed">
          No posts found for these filters.
        </div>
      )}
    </section>
  );
}
