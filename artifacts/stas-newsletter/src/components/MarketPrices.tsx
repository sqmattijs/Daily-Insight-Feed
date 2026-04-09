import { useGetPriceSummary, useGetPrices } from "@workspace/api-client-react";
import { ArrowUpRight, ArrowDownRight, Minus, TrendingUp } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import {
  AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip as RechartsTooltip, ResponsiveContainer, Legend, ReferenceLine,
} from "recharts";

// STAS-branded chart colors
const C = {
  navy:   "#002856",
  green:  "#3fa535",
  red:    "#f1062c",
  teal:   "#0891b2",
  amber:  "#d97706",
  purple: "#7c3aed",
  slate:  "#475569",
  sky:    "#0284c7",
  indigo: "#4338ca",
  rose:   "#e11d48",
};

function TrendIcon({ trend, pct }: { trend: string; pct: number }) {
  if (trend === "up")   return <ArrowUpRight className="h-3.5 w-3.5 text-[#f1062c]" />;
  if (trend === "down") return <ArrowDownRight className="h-3.5 w-3.5 text-[#3fa535]" />;
  return <Minus className="h-3.5 w-3.5 text-[#002856]/30" />;
}

// Custom tooltip
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const date = new Date(label).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "2-digit" });
  return (
    <div className="bg-white border border-[#ebeff5] rounded-xl px-3 py-2.5 text-xs" style={{ boxShadow: "0 4px 16px rgba(0,41,85,0.14)" }}>
      <p className="font-bold text-[#002856]/50 mb-1.5 uppercase tracking-wider text-[10px]">{date}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 mb-0.5">
          <span className="w-2 h-2 rounded-full inline-block flex-shrink-0" style={{ backgroundColor: p.color }} />
          <span className="text-[#002856]/60">{p.name}:</span>
          <span className="font-bold text-[#002856]">{typeof p.value === "number" ? p.value.toLocaleString("en-EU", { maximumFractionDigits: 3 }) : p.value}</span>
        </div>
      ))}
    </div>
  );
}

const axisStyle = { fill: "#002856", opacity: 0.35, fontSize: 10, fontFamily: "'Open Sans', sans-serif", fontWeight: 600 };
const gridProps = { strokeDasharray: "3 3", stroke: "#ebeff5", vertical: false };
const dateFormat = (v: string) => new Date(v).toLocaleDateString("en-EU", { day: "2-digit", month: "short" });

export default function MarketPrices() {
  const { T } = useLang();
  const { data: summary, isLoading: summaryLoading } = useGetPriceSummary();
  const { data: datasets, isLoading: datasetsLoading } = useGetPrices({ type: "all" });

  const tickerItems = summary ? [
    { label: "Aluminium",  source: "LME",         key: "aluminum",  data: summary.aluminum,  unit: "€/t",   decimals: 0 },
    { label: "Steel HRC",  source: "MEPS Europe",  key: "steel_hrc", data: summary.steelHRC,  unit: "€/t",   decimals: 0 },
    { label: "Diesel BE",  source: "tolls.eu",     key: "diesel_be", data: summary.dieselBE,  unit: "€/L",   decimals: 3 },
    { label: "Diesel NL",  source: "tolls.eu",     key: "diesel_nl", data: summary.dieselNL,  unit: "€/L",   decimals: 3 },
    { label: "Diesel FR",  source: "tolls.eu",     key: "diesel_fr", data: summary.dieselFR,  unit: "€/L",   decimals: 3 },
    { label: "Diesel DE",  source: "tolls.eu",     key: "diesel_de", data: summary.dieselDE,  unit: "€/L",   decimals: 3 },
    { label: "Diesel UK",  source: "tolls.eu",     key: "diesel_uk", data: summary.dieselUK,  unit: "£/L",   decimals: 3 },
    { label: "Oil Brent",  source: "ICE",          key: "oil",       data: summary.oil,       unit: "€/bbl", decimals: 1 },
    { label: "Gas TTF",    source: "TTF / ICE",    key: "gas",       data: summary.gas,       unit: "€/MWh", decimals: 2 },
    { label: "EURIBOR 3M", source: "EMMI",         key: "euribor",   data: summary.euribor3M, unit: "%",     decimals: 3 },
  ] : [];

  const getChartData = (types: string[]) => {
    if (!datasets) return [];
    const selected = datasets.filter((d) => types.includes(d.type));
    if (!selected.length) return [];
    const map = new Map<string, Record<string, unknown>>();
    selected.forEach((ds) => {
      ds.dataPoints.forEach((pt) => {
        if (!map.has(pt.date)) map.set(pt.date, { date: pt.date });
        (map.get(pt.date) as Record<string, unknown>)[ds.type] = pt.value;
      });
    });
    return Array.from(map.values()).sort((a, b) => new Date(a.date as string).getTime() - new Date(b.date as string).getTime());
  };

  return (
    <section className="py-8 border-t border-[#ebeff5]">
      {/* Section header — visual matching ArticleGrid */}
      <div
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 -mx-5 px-5 py-5 mb-6 rounded-2xl"
        style={{ background: "linear-gradient(135deg, #002856 0%, #003d80 100%)", boxShadow: "0 4px 20px rgba(0,40,85,0.15)" }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white flex-shrink-0">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-white font-bold text-lg md:text-xl leading-tight">{T.marketTitle}</h2>
            <p className="text-[#3fa535] text-xs font-bold uppercase tracking-widest mt-0.5">{T.marketSubtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-white/40">
          <TrendingUp className="h-4 w-4 text-[#3fa535]" />
          <span className="text-[#3fa535]">{T.commoditiesDeclining}</span>
        </div>
      </div>

      <div className="space-y-6">
        {/* Price tickers */}
        {summaryLoading ? (
          <div className="flex gap-3 overflow-x-auto pb-1">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="flex-shrink-0 w-32 h-20 rounded-xl bg-[#ebeff5]/50 border border-[#ebeff5] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="flex gap-3 overflow-x-auto pb-1">
            {tickerItems.map((item) => (
              <div
                key={item.label}
                className="flex-shrink-0 w-36 rounded-xl border border-[#ebeff5] bg-white p-3 transition-all duration-150 hover:border-[#002856]/20 hover:shadow-sm"
                style={{ boxShadow: "0 1px 4px rgba(0,40,85,0.05)" }}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="text-[9px] font-bold uppercase tracking-widest text-[#002856]/50 truncate leading-none">{item.label}</div>
                  <span className="text-[8px] font-semibold text-[#002856]/25 bg-[#f0f4f8] px-1.5 py-0.5 rounded-full leading-none flex-shrink-0 ml-1">{item.source}</span>
                </div>
                <div className="font-bold text-[#002856] leading-none mb-1.5" style={{ fontSize: item.data.value >= 1000 ? "14px" : "16px" }}>
                  {item.data.value.toLocaleString("en-EU", { minimumFractionDigits: item.decimals, maximumFractionDigits: item.decimals })}
                  <span className="text-[9px] font-normal text-[#002856]/35 ml-1">{item.unit}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold font-mono">
                  <TrendIcon trend={item.data.trend} pct={item.data.changePercent} />
                  <span className={item.data.trend === "up" ? "text-[#f1062c]" : item.data.trend === "down" ? "text-[#3fa535]" : "text-[#002856]/30"}>
                    {item.data.changePercent > 0 ? "+" : ""}{item.data.changePercent}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Charts — 2×2 grid */}
        {!datasetsLoading && datasets && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Metals */}
            <ChartCard title="Aluminium & Steel HRC" subtitle="EUR/ton — LME & MEPS">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={getChartData(["aluminum", "steel_hrc"])} margin={{ top: 5, right: 16, bottom: 5, left: 0 }}>
                  <defs>
                    <linearGradient id="gradAlu" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={C.navy} stopOpacity={0.15}/>
                      <stop offset="95%" stopColor={C.navy} stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="gradSteel" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={C.green} stopOpacity={0.15}/>
                      <stop offset="95%" stopColor={C.green} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="date" tickFormatter={dateFormat} tick={axisStyle} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="left"  domain={["auto","auto"]} tick={axisStyle} tickLine={false} axisLine={false} tickFormatter={v => v.toLocaleString()} />
                  <YAxis yAxisId="right" domain={["auto","auto"]} orientation="right" tick={axisStyle} tickLine={false} axisLine={false} tickFormatter={v => v.toLocaleString()} />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: "10px", fontFamily: "'Open Sans', sans-serif", fontWeight: 700, letterSpacing: "0.05em" }} />
                  <Area yAxisId="left"  type="monotone" dataKey="aluminum"  name="Aluminium LME (€/t)" stroke={C.navy}  fill="url(#gradAlu)"   strokeWidth={2} dot={false} />
                  <Area yAxisId="right" type="monotone" dataKey="steel_hrc" name="Steel HRC MEPS (€/t)" stroke={C.green} fill="url(#gradSteel)" strokeWidth={2} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Diesel */}
            <ChartCard title="Diesel Pump Prices" subtitle="EUR/L · Belgium, Netherlands, France, Germany">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={getChartData(["diesel_be", "diesel_nl", "diesel_fr", "diesel_de"])} margin={{ top: 5, right: 16, bottom: 5, left: 0 }}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="date" tickFormatter={dateFormat} tick={axisStyle} tickLine={false} axisLine={false} />
                  <YAxis domain={["auto","auto"]} tick={axisStyle} tickLine={false} axisLine={false} tickFormatter={v => v.toFixed(2)} />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: "10px", fontFamily: "'Open Sans', sans-serif", fontWeight: 700, letterSpacing: "0.05em" }} />
                  <Line type="monotone" dataKey="diesel_be" name="Belgium (€/L)"     stroke={C.navy}   strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="diesel_nl" name="Netherlands (€/L)"  stroke={C.indigo} strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="diesel_de" name="Germany (€/L)"      stroke={C.teal}   strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="diesel_fr" name="France (€/L)"       stroke={C.amber}  strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Oil + Gas */}
            <ChartCard title="Energy — Brent & TTF Gas" subtitle="EUR/barrel & EUR/MWh — Global benchmark">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={getChartData(["oil", "gas"])} margin={{ top: 5, right: 16, bottom: 5, left: 0 }}>
                  <defs>
                    <linearGradient id="gradOil" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={C.amber} stopOpacity={0.2}/>
                      <stop offset="95%" stopColor={C.amber} stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="gradGas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={C.purple} stopOpacity={0.15}/>
                      <stop offset="95%" stopColor={C.purple} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="date" tickFormatter={dateFormat} tick={axisStyle} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="left"  domain={["auto","auto"]} tick={axisStyle} tickLine={false} axisLine={false} tickFormatter={v => v.toFixed(0)} />
                  <YAxis yAxisId="right" domain={["auto","auto"]} orientation="right" tick={axisStyle} tickLine={false} axisLine={false} tickFormatter={v => v.toFixed(0)} />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: "10px", fontFamily: "'Open Sans', sans-serif", fontWeight: 700, letterSpacing: "0.05em" }} />
                  <Area yAxisId="left"  type="monotone" dataKey="oil" name="Brent Crude (€/bbl)"  stroke={C.amber}  fill="url(#gradOil)" strokeWidth={2} dot={false} />
                  <Area yAxisId="right" type="monotone" dataKey="gas" name="TTF Natural Gas (€/MWh)" stroke={C.purple} fill="url(#gradGas)" strokeWidth={2} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* EURIBOR + IRS */}
            <ChartCard title="Interest Rates — EURIBOR 3M & IRS 5Y" subtitle="% — ECB rate cycle: cutting phase">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={getChartData(["euribor", "irs"])} margin={{ top: 5, right: 16, bottom: 5, left: 0 }}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="date" tickFormatter={dateFormat} tick={axisStyle} tickLine={false} axisLine={false} />
                  <YAxis domain={["auto","auto"]} tick={axisStyle} tickLine={false} axisLine={false} tickFormatter={v => v.toFixed(2) + "%"} />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: "10px", fontFamily: "'Open Sans', sans-serif", fontWeight: 700, letterSpacing: "0.05em" }} />
                  <Line type="monotone" dataKey="euribor" name="EURIBOR 3M (%)" stroke={C.navy}  strokeWidth={2.5} dot={false} />
                  <Line type="monotone" dataKey="irs"     name="IRS 5Y EUR (%)" stroke={C.teal} strokeWidth={2} dot={false} strokeDasharray="6 3" />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        )}
      </div>
    </section>
  );
}

function ChartCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div
      className="rounded-xl border border-[#ebeff5] bg-white overflow-hidden"
      style={{ boxShadow: "0 2px 8px rgba(0,40,85,0.06)" }}
    >
      <div className="px-4 pt-4 pb-2 border-b border-[#ebeff5]">
        <h3 className="text-xs font-bold text-[#002856] uppercase tracking-wide">{title}</h3>
        <p className="text-[10px] text-[#002856]/40 font-semibold tracking-wider mt-0.5">{subtitle}</p>
      </div>
      <div className="p-4 h-56">{children}</div>
    </div>
  );
}
