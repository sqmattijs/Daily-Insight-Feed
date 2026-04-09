import { useGetPriceSummary, useGetPrices } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  ResponsiveContainer, Legend, ReferenceArea
} from 'recharts';

const CHART_COLORS = {
  aluminum: "#F59E0B", // Amber
  steel: "#3B82F6", // Blue
  dieselBE: "#10B981", // Green
  dieselFR: "#34D399",
  dieselDE: "#059669",
  dieselUK: "#047857",
  oil: "#F97316", // Orange
  gas: "#8B5CF6", // Purple
  euribor: "#14B8A6", // Teal
  irs: "#06B6D4"
};

function TrendIcon({ trend }: { trend: string }) {
  if (trend === "up") return <ArrowUpRight className="h-4 w-4 text-red-500" />; // For commodities, up is usually bad (cost increase)
  if (trend === "down") return <ArrowDownRight className="h-4 w-4 text-green-500" />;
  return <Minus className="h-4 w-4 text-gray-500" />;
}

export default function MarketPrices() {
  const { data: summary, isLoading: summaryLoading } = useGetPriceSummary();
  const { data: datasets, isLoading: datasetsLoading } = useGetPrices({ type: "all" });

  const renderTicker = () => {
    if (summaryLoading) {
      return (
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none">
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} className="h-20 w-40 flex-shrink-0 rounded-lg bg-card border border-border/50" />
          ))}
        </div>
      );
    }

    if (!summary) return null;

    const items = [
      { label: "Aluminum", key: "aluminum", data: summary.aluminum },
      { label: "Steel HRC", key: "steelHRC", data: summary.steelHRC },
      { label: "Diesel BE", key: "dieselBE", data: summary.dieselBE },
      { label: "Diesel DE", key: "dieselDE", data: summary.dieselDE },
      { label: "Oil", key: "oil", data: summary.oil },
      { label: "Gas", key: "gas", data: summary.gas },
      { label: "EURIBOR 3M", key: "euribor3M", data: summary.euribor3M },
    ];

    return (
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent">
        {items.map((item) => (
          <Card key={item.key} className="flex-shrink-0 w-36 border-border/40 bg-card/40 backdrop-blur rounded-lg">
            <CardContent className="p-3">
              <div className="text-xs text-muted-foreground uppercase font-semibold tracking-wider mb-1 truncate">{item.label}</div>
              <div className="flex items-end justify-between">
                <div className="font-mono text-lg font-bold">
                  {item.data.value.toLocaleString()} <span className="text-[10px] text-muted-foreground ml-0.5">{item.data.currency}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 mt-1 text-xs font-mono">
                <TrendIcon trend={item.data.trend} />
                <span className={item.data.trend === 'up' ? 'text-red-500' : item.data.trend === 'down' ? 'text-green-500' : 'text-gray-500'}>
                  {item.data.changePercent > 0 ? '+' : ''}{item.data.changePercent}%
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  const renderCharts = () => {
    if (datasetsLoading || !datasets) return null;

    // Helper to merge datasets for charts
    const getChartData = (types: string[]) => {
      const selected = datasets.filter(d => types.includes(d.type));
      if (!selected.length) return [];
      
      // Merge by date
      const dataMap = new Map();
      selected.forEach(dataset => {
        dataset.dataPoints.forEach(point => {
          if (!dataMap.has(point.date)) dataMap.set(point.date, { date: point.date });
          dataMap.get(point.date)[dataset.type] = point.value;
        });
      });
      
      return Array.from(dataMap.values()).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    };

    const metalsData = getChartData(["aluminum", "steel"]);
    const energyData = getChartData(["oil", "gas"]);

    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Metals Chart */}
        <Card className="p-4 border-border/50 bg-card/30">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Metals (Alu & Steel)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={metalsData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(val) => new Date(val).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  stroke="#64748b" 
                  fontSize={12}
                />
                <YAxis yAxisId="left" stroke={CHART_COLORS.aluminum} fontSize={12} />
                <YAxis yAxisId="right" orientation="right" stroke={CHART_COLORS.steel} fontSize={12} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0B1B3A', border: '1px solid #1E293B', borderRadius: '8px' }}
                  labelStyle={{ color: '#94A3B8', marginBottom: '4px' }}
                  formatter={(value: number) => [`${value.toLocaleString()}`, '']}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }}/>
                <Line yAxisId="left" type="monotone" dataKey="aluminum" name="Aluminum (USD/mt)" stroke={CHART_COLORS.aluminum} strokeWidth={2} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="steel" name="Steel HRC (EUR/mt)" stroke={CHART_COLORS.steel} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Energy Chart */}
        <Card className="p-4 border-border/50 bg-card/30">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Energy (Oil & Gas)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={energyData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(val) => new Date(val).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  stroke="#64748b" 
                  fontSize={12}
                />
                <YAxis yAxisId="left" stroke={CHART_COLORS.oil} fontSize={12} />
                <YAxis yAxisId="right" orientation="right" stroke={CHART_COLORS.gas} fontSize={12} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0B1B3A', border: '1px solid #1E293B', borderRadius: '8px' }}
                  labelStyle={{ color: '#94A3B8', marginBottom: '4px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }}/>
                <Line yAxisId="left" type="monotone" dataKey="oil" name="Brent Crude (USD/bbl)" stroke={CHART_COLORS.oil} strokeWidth={2} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="gas" name="TTF Gas (EUR/MWh)" stroke={CHART_COLORS.gas} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    );
  };

  return (
    <section className="w-full py-12 border-b border-border/30">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-1 uppercase tracking-tight">Market Prices</h2>
        <p className="text-muted-foreground text-sm uppercase tracking-wider font-semibold text-primary/80">3-Month Trend</p>
      </div>
      
      {renderTicker()}
      {renderCharts()}
    </section>
  );
}
