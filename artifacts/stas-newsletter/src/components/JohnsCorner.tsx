import { useGetDailyHighlights } from "@workspace/api-client-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, AlertTriangle, Info, TrendingUp, Truck, MessagesSquare } from "lucide-react";
import johnImage from "@assets/JOHN_for_web_clean_1775766400063.png";

const getImportanceColor = (importance: string) => {
  switch (importance) {
    case "critical": return "bg-red-500/20 text-red-500 border-red-500/30";
    case "high": return "bg-amber-500/20 text-amber-500 border-amber-500/30";
    case "medium": return "bg-blue-500/20 text-blue-500 border-blue-500/30";
    default: return "bg-gray-500/20 text-gray-500 border-gray-500/30";
  }
};

const getImportanceIcon = (importance: string) => {
  switch (importance) {
    case "critical": return <AlertCircle className="h-4 w-4 text-red-500" />;
    case "high": return <AlertTriangle className="h-4 w-4 text-amber-500" />;
    case "medium": return <Info className="h-4 w-4 text-blue-500" />;
    default: return null;
  }
};

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "macro": return <TrendingUp className="h-4 w-4" />;
    case "transport": return <Truck className="h-4 w-4" />;
    case "voice": return <MessagesSquare className="h-4 w-4" />;
    default: return <Info className="h-4 w-4" />;
  }
};

export default function JohnsCorner() {
  const { data: highlights = [], isLoading } = useGetDailyHighlights();

  if (isLoading) {
    return (
      <section className="w-full bg-card border-b border-border py-8">
        <div className="container mx-auto max-w-7xl px-4 flex animate-pulse">
          <div className="w-1/3 h-64 bg-muted rounded-lg mr-8"></div>
          <div className="w-2/3 space-y-4">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="h-32 bg-muted rounded w-full"></div>
            <div className="h-32 bg-muted rounded w-full"></div>
            <div className="h-32 bg-muted rounded w-full"></div>
          </div>
        </div>
      </section>
    );
  }

  if (!highlights.length) return null;

  return (
    <section className="w-full bg-gradient-to-b from-card to-background border-b border-border py-12 overflow-hidden relative">
      <div className="container mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center gap-8 relative z-10">
        
        {/* John's Image */}
        <div className="md:w-1/3 flex justify-center relative">
          <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl"></div>
          <img 
            src={johnImage} 
            alt="John - STAS Advisor" 
            className="max-w-xs md:max-w-md h-auto drop-shadow-2xl relative z-10 object-contain"
          />
        </div>

        {/* Highlights */}
        <div className="md:w-2/3 w-full">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-foreground flex items-center gap-3">
              John's Morning Briefing
              <span className="text-sm font-normal text-muted-foreground bg-muted px-3 py-1 rounded-full">
                {new Date().toLocaleDateString('en-US', { weekday: 'long' })}
              </span>
            </h2>
            <p className="text-muted-foreground mt-2">The 3 things you must know today.</p>
          </div>

          <div className="space-y-4">
            {highlights.slice(0, 3).map((highlight, idx) => (
              <Card key={highlight.id} className="p-5 border-border/50 bg-card/50 hover:bg-card/80 transition-colors backdrop-blur-sm relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 flex flex-col items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold font-mono border border-primary/20">
                      {idx + 1}
                    </div>
                    {getCategoryIcon(highlight.category)}
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <Badge variant="outline" className="uppercase font-mono text-xs tracking-wider">
                        {highlight.category}
                      </Badge>
                      <Badge variant="outline" className={`flex items-center gap-1 uppercase text-xs ${getImportanceColor(highlight.importance)}`}>
                        {getImportanceIcon(highlight.importance)}
                        {highlight.importance}
                      </Badge>
                    </div>
                    <h3 className="font-bold text-lg text-foreground mb-2">{highlight.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      "{highlight.message}"
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
