import { useState } from "react";
import { useGetArticleStats } from "@workspace/api-client-react";
import { format } from "date-fns";
import { nl, de, fr, enGB } from "date-fns/locale";
import { Skeleton } from "@/components/ui/skeleton";
import JohnsCorner from "@/components/JohnsCorner";
import DeptBriefing, { type Dept } from "@/components/DeptBriefing";
import ArticleGrid from "@/components/ArticleGrid";
import VoiceGrid from "@/components/VoiceGrid";
import CompetitorIntel from "@/components/CompetitorIntel";
import MarketPrices from "@/components/MarketPrices";
import WeeklyQuote from "@/components/WeeklyQuote";
import { LanguageProvider, useLang } from "@/i18n/LanguageContext";
import { LANGUAGES, type Lang } from "@/i18n/index";
import { cn } from "@/lib/utils";
import stasLogo from "@assets/stas_1775767406880.png";

const LOCALES: Record<Lang, Parameters<typeof format>[2]["locale"]> = {
  nl: nl, en: enGB, de: de, fr: fr,
};

function SectionDivider({ emoji, label }: { emoji: string; label: string }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <span className="text-sm">{emoji}</span>
      <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#002856]/25">{label}</span>
      <div className="flex-1 h-px bg-gradient-to-r from-[#ebeff5] to-transparent" />
    </div>
  );
}

function DashboardContent() {
  const { lang, setLang, T } = useLang();
  const { data: stats, isLoading: statsLoading } = useGetArticleStats();
  const [activeDept, setActiveDept] = useState<Dept>("sales");

  const locale = LOCALES[lang];
  const today = new Date();

  return (
    <div
      className="min-h-screen text-[#002856]"
      style={{
        background: "#f5f5f7",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', system-ui, sans-serif",
      }}
    >
      {/* ── HEADER — frosted glass Apple style ── */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          background: "rgba(245,245,247,0.82)",
          backdropFilter: "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          borderColor: "rgba(0,40,85,0.08)",
          boxShadow: "0 1px 0 rgba(0,40,85,0.06)",
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 h-14 flex items-center justify-between gap-4">
          {/* Logo + label */}
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={stasLogo}
              alt="STAS"
              className="h-8 w-auto flex-shrink-0"
              style={{ mixBlendMode: "multiply" }}
            />
            <div className="h-5 w-px bg-[#002856]/10" />
            <div className="hidden sm:block">
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#002856]/30 leading-none">{T.daily}</p>
              <p className="text-[12px] font-bold text-[#002856] leading-none mt-0.5 tracking-tight">{T.intelligence}</p>
            </div>
            <div className="h-5 w-px bg-[#002856]/10 hidden md:block" />
            <p className="text-[11px] text-[#002856]/35 hidden md:block font-medium capitalize tracking-tight">
              📅 {format(today, "EEEE d MMMM yyyy", { locale })}
            </p>
          </div>

          {/* Right */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            {/* Stats pill */}
            {statsLoading ? (
              <Skeleton className="h-7 w-28 rounded-full" />
            ) : stats ? (
              <div
                className="hidden sm:flex items-center gap-2 text-[11px] font-bold rounded-full px-3.5 py-1.5"
                style={{
                  background: "rgba(255,255,255,0.7)",
                  border: "0.5px solid rgba(0,40,85,0.10)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <span className="text-[#3fa535]">📡 {stats.total}</span>
                <span className="text-[#002856]/30">{T.signals}</span>
              </div>
            ) : null}

            {/* Language toggle */}
            <div
              className="flex items-center gap-0.5 rounded-full p-0.5"
              style={{
                background: "rgba(255,255,255,0.7)",
                border: "0.5px solid rgba(0,40,85,0.10)",
                backdropFilter: "blur(8px)",
              }}
            >
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-[11px] font-bold transition-all duration-200",
                    lang === l.code
                      ? "bg-[#002856] text-white shadow-sm"
                      : "text-[#002856]/45 hover:text-[#002856]"
                  )}
                >
                  {l.flag} {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ── CONTENT ── */}
      <main className="max-w-[1280px] mx-auto px-6 pb-12">
        {/* 1 — Weekly signals (John) */}
        <JohnsCorner />

        {/* 2 — Dept actions — right after signals */}
        <SectionDivider emoji="✅" label="Concrete acties per departement" />
        <DeptBriefing activeDept={activeDept} onDeptChange={setActiveDept} />

        {/* 3 — Market prices */}
        <SectionDivider emoji="📈" label="Marktprijzen & Grondstoffen" />
        <MarketPrices />

        {/* 4 — Macro intelligence */}
        <SectionDivider emoji="🌍" label="Macro-economische Intelligence" />
        <ArticleGrid
          title="Macro-economische Intelligence"
          subtitle="Europese en regionale ontwikkelingen — met impact op uw business"
          category="macro"
          availableSources={["De Tijd", "VRT NWS", "Bloomberg", "ECB", "IMF", "EC"]}
        />

        {/* 5 — Trailer & Transport */}
        <SectionDivider emoji="🚛" label="Trailer & Transport Intelligence" />
        <ArticleGrid
          title="Trailer & Transport Intelligence"
          subtitle="Nieuws uit de trailerindustrie en transportsector — ACEA, Global Trailer, TIMOCOM"
          category="transport"
          availableSources={["Global Trailer", "TIMOCOM", "BCG", "ACEA", "ETM"]}
        />

        {/* 6 — Competitor intelligence */}
        <SectionDivider emoji="🏁" label="Concurrent Intelligence" />
        <CompetitorIntel />

        {/* 7 — Market sentiment — bottom */}
        <SectionDivider emoji="💬" label="Marktsentiment per Land" />
        <VoiceGrid title="Marktsentiment per Land" subtitle="Wat leeft er in Facebook-groepen van transporteurs — per land" />

        {/* 8 — Weekly quote with John */}
        <WeeklyQuote />
      </main>

      {/* ── FOOTER ── */}
      <footer
        className="border-t py-8"
        style={{
          background: "rgba(255,255,255,0.6)",
          backdropFilter: "blur(12px)",
          borderColor: "rgba(0,40,85,0.07)",
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src={stasLogo} alt="STAS" className="h-5 w-auto opacity-25" style={{ mixBlendMode: "multiply" }} />
            <span className="text-[9px] text-[#002856]/25 font-black uppercase tracking-[0.25em]">
              🔒 {T.footerConfidential}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[9px] text-[#002856]/15 font-black uppercase tracking-[0.2em]">
              STAS NV · Waregem, België · {format(today, "yyyy", { locale })}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function Dashboard() {
  return (
    <LanguageProvider>
      <DashboardContent />
    </LanguageProvider>
  );
}
