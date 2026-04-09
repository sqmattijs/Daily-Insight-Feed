import { useGetPriceSummary, useGetPrices } from "@workspace/api-client-react";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, Legend,
} from "recharts";

const CHART_COLORS = {
  aluminum: "#002856",
  steel:    "#3fa535",
  diesel_be:"#0ea5e9",
  diesel_fr:"#0284c7",
  diesel_de:"#0369a1",
  diesel_uk:"#075985",
  oil:      "#f97316",
  gas:      "#8b5cf6",
  euribor:  "#14b8a6",
  irs:      "#06b6d4",
};

function TrendIcon({ trend }: { trend: string }) {
  if (trend === "up")   return <ArrowUpRight className="h-3.5 w-3.5 text-[#f1062c]" />;
  if (trend === "down") return <ArrowDownRight className="h-3.5 w-3.5 text-[#3fa535]" />;
  return <Minus className="h-3.5 w-3.5 text-[#002856]/30" />;
}

export default function MarketPrices() {
  const { data: summary, isLoading: summaryLoading } = useGetPriceSummary();
  const { data: datasets, isLoading: datasetsLoading } = useGetPrices({ type: "all" });

  const tickerItems = summary ? [
    { label: "Aluminium",  data: summary.aluminum  },
    { label: "Steel HRC",  data: summary.steelHRC  },
    { label: "Diesel BE",  data: summary.dieselBE  },
    { label: "Diesel FR",  data: summary.dieselFR  },
    { label: "Diesel DE",  data: summary.dieselDE  },
    { label: "Diesel UK",  data: summary.dieselUK  },
    { label: "Oil Brent",  data: summary.oil       },
    { label: "Gas TTF",    data: summary.gas       },
    { label: "EURIBOR 3M", data: summary.euribor3M },
  ] : [];

  const getChartData = (types: string[]) => {
    if (!datasets) return [];
    const selected = datasets.filter((d) => types.includes(d.type));
    if (!selected.length) return [];
    const dataMap = new Map<string, Record<string, number>>();
    selected.forEach((dataset) => {
      dataset.dataPoints.forEach((point) => {
        if (!dataMap.has(point.date)) dataMap.set(point.date, { date: point.date as unknown as number });
        (dataMap.get(point.date) as Record<string, number>)[dataset.type] = point.value;
      });
    });
    return Array.from(dataMap.values()).sort((a, b) =>
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  };

  const tooltipStyle = {
    contentStyle: {
      backgroundColor: "#ffffff",
      border: "1px solid #ebeff5",
      borderRadius: "8px",
      boxShadow: "0 4px 16px rgba(0,41,85,0.12)",
      color: "#002856",
      fontSize: "12px",
    },
    labelStyle: { color: "#002856", fontWeight: 600, marginBottom: "4px" },
  };

  const axisProps = {
    stroke: "#002856",
    opacity: 0.3,
    fontSize: 11,
    fontFamily: "'Open Sans', sans-serif",
  };

  const dateFormatter = (val: string) =>
    new Date(val).toLocaleDateString("en-US", { month: "short", day: "numeric" });

  return (
    <section className="w-full py-10 border-b border-[#ebeff5]">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-[#002856] mb-0.5">Market Prices</h2>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#3fa535]">3-Month Trend</p>
      </div>

      {/* Price tickers */}
      {summaryLoading ? (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="flex-shrink-0 w-36 h-20 rounded-xl bg-[#ebeff5]/50 border border-[#ebeff5] animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
          {tickerItems.map((item) => (
            <div
              key={item.label}
              className="flex-shrink-0 w-36 rounded-xl border border-[#ebeff5] bg-white p-3 transition-all duration-150 hover:border-[#3fa535]/30"
              style={{ boxShadow: '0 2px 8px rgba(0,40,85,0.06)' }}
            >
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#002856]/40 mb-2 truncate">
                {item.label}
              </div>
              <div className="font-bold text-base text-[#002856] font-mono leading-none">
                {item.data.value < 10
                  ? item.data.value.toFixed(2)
                  : item.data.value.toLocaleString("en-EU", { maximumFractionDigits: 1 })}
                <span className="text-[10px] font-normal text-[#002856]/35 ml-1">{item.data.currency}</span>
              </div>
              <div className="flex items-center gap-1 mt-1.5 text-[11px] font-mono font-semibold">
                <TrendIcon trend={item.data.trend} />
                <span className={
                  item.data.trend === "up" ? "text-[#f1062c]" :
                  item.data.trend === "down" ? "text-[#3fa535]" :
                  "text-[#002856]/30"
                }>
                  {item.data.changePercent > 0 ? "+" : ""}{item.data.changePercent}%
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Charts */}
      {!datasetsLoading && datasets && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">
          {/* Metals */}
          <div className="rounded-xl border border-[#ebeff5] bg-white p-4" style={{ boxShadow: '0 2px 8px rgba(0,40,85,0.06)' }}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#002856]/40 mb-4">Metals — Aluminium & Steel HRC</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={getChartData(["aluminum", "steel_hrc"])} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ebeff5" vertical={false} />
                  <XAxis dataKey="date" tickFormatter={dateFormatter} {...axisProps} />
                  <YAxis yAxisId="left"  stroke={CHART_COLORS.aluminum} {...axisProps} />
                  <YAxis yAxisId="right" orientation="right" stroke={CHART_COLORS.steel} {...axisProps} />
                  <RechartsTooltip {...tooltipStyle} labelFormatter={dateFormatter} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: "11px", fontFamily: "'Open Sans', sans-serif" }} />
                  <Line yAxisId="left"  type="monotone" dataKey="aluminum"  name="Aluminium (EUR/t)" stroke={CHART_COLORS.aluminum} strokeWidth={2} dot={false} />
                  <Line yAxisId="right" type="monotone" dataKey="steel_hrc" name="Steel HRC (EUR/t)"  stroke={CHART_COLORS.steel}    strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Diesel */}
          <div className="rounded-xl border border-[#ebeff5] bg-white p-4" style={{ boxShadow: '0 2px 8px rgba(0,40,85,0.06)' }}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#002856]/40 mb-4">Diesel Prices — BE / FR / DE / UK</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={getChartData(["diesel_be", "diesel_fr", "diesel_de", "diesel_uk"])} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ebeff5" vertical={false} />
                  <XAxis dataKey="date" tickFormatter={dateFormatter} {...axisProps} />
                  <YAxis {...axisProps} />
                  <RechartsTooltip {...tooltipStyle} labelFormatter={dateFormatter} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: "11px", fontFamily: "'Open Sans', sans-serif" }} />
                  <Line type="monotone" dataKey="diesel_be" name="Belgium"  stroke={CHART_COLORS.diesel_be} strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="diesel_fr" name="France"   stroke={CHART_COLORS.diesel_fr} strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="diesel_de" name="Germany"  stroke={CHART_COLORS.diesel_de} strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="diesel_uk" name="UK (GBP)" stroke={CHART_COLORS.diesel_uk} strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Energy */}
          <div className="rounded-xl border border-[#ebeff5] bg-white p-4" style={{ boxShadow: '0 2px 8px rgba(0,40,85,0.06)' }}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#002856]/40 mb-4">Energy — Brent Oil & TTF Gas</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={getChartData(["oil", "gas"])} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ebeff5" vertical={false} />
                  <XAxis dataKey="date" tickFormatter={dateFormatter} {...axisProps} />
                  <YAxis yAxisId="left"  stroke={CHART_COLORS.oil} {...axisProps} />
                  <YAxis yAxisId="right" orientation="right" stroke={CHART_COLORS.gas} {...axisProps} />
                  <RechartsTooltip {...tooltipStyle} labelFormatter={dateFormatter} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: "11px", fontFamily: "'Open Sans', sans-serif" }} />
                  <Line yAxisId="left"  type="monotone" dataKey="oil" name="Brent Crude (EUR/bbl)" stroke={CHART_COLORS.oil} strokeWidth={2} dot={false} />
                  <Line yAxisId="right" type="monotone" dataKey="gas" name="TTF Gas (EUR/MWh)"     stroke={CHART_COLORS.gas} strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Rates */}
          <div className="rounded-xl border border-[#ebeff5] bg-white p-4" style={{ boxShadow: '0 2px 8px rgba(0,40,85,0.06)' }}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#002856]/40 mb-4">Interest Rates — EURIBOR 3M & IRS 5Y</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={getChartData(["euribor", "irs"])} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ebeff5" vertical={false} />
                  <XAxis dataKey="date" tickFormatter={dateFormatter} {...axisProps} />
                  <YAxis {...axisProps} />
                  <RechartsTooltip {...tooltipStyle} labelFormatter={dateFormatter} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: "11px", fontFamily: "'Open Sans', sans-serif" }} />
                  <Line type="monotone" dataKey="euribor" name="EURIBOR 3M (%)" stroke={CHART_COLORS.euribor} strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="irs"     name="IRS 5Y (%)"     stroke={CHART_COLORS.irs}     strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
