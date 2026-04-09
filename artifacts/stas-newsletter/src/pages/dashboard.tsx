import { useState } from "react";
import { useGetArticleStats } from "@workspace/api-client-react";
import { format } from "date-fns";
import { nl, de, fr, enGB } from "date-fns/locale";
import { Skeleton } from "@/components/ui/skeleton";
import JohnsCorner from "@/components/JohnsCorner";
import DeptBriefing, { type Dept } from "@/components/DeptBriefing";
import ArticleGrid from "@/components/ArticleGrid";
import VoiceGrid from "@/components/VoiceGrid";
import MarketPrices from "@/components/MarketPrices";
import { LanguageProvider, useLang } from "@/i18n/LanguageContext";
import { LANGUAGES, type Lang } from "@/i18n/index";
import { cn } from "@/lib/utils";
import stasLogo from "@assets/stas_1775767406880.png";

const LOCALES: Record<Lang, Parameters<typeof format>[2]["locale"]> = {
  nl: nl, en: enGB, de: de, fr: fr,
};

function DashboardContent() {
  const { lang, setLang, T } = useLang();
  const { data: stats, isLoading: statsLoading } = useGetArticleStats();
  const [activeDept, setActiveDept] = useState<Dept>("sales");

  const locale = LOCALES[lang];
  const today = new Date();
  const showVoiceGrid = activeDept === "sales" || activeDept === "marketing";

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-[#002856]" style={{ fontFamily: "'Open Sans', sans-serif" }}>
      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#ebeff5]" style={{ boxShadow: "0 2px 12px rgba(0,40,85,0.08)" }}>
        <div className="max-w-[1400px] mx-auto px-5 h-16 flex items-center justify-between gap-4">
          {/* Logo + title */}
          <div className="flex items-center gap-3 min-w-0">
            <img src={stasLogo} alt="STAS" className="h-9 w-auto flex-shrink-0" style={{ mixBlendMode: "multiply" }} />
            <div className="h-6 w-px bg-[#ebeff5]" />
            <div className="hidden sm:block">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#002856]/40 leading-none">{T.daily}</p>
              <p className="text-sm font-bold text-[#002856] leading-none mt-0.5">{T.intelligence}</p>
            </div>
            <div className="h-6 w-px bg-[#ebeff5] hidden md:block" />
            <p className="text-[11px] text-[#002856]/40 hidden md:block font-semibold capitalize">
              {format(today, "EEEE d MMMM yyyy", { locale })}
            </p>
          </div>

          {/* Right: signals + lang toggle */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Signal stats */}
            {statsLoading ? (
              <Skeleton className="h-8 w-28 rounded-full" />
            ) : (
              stats && (
                <div className="hidden sm:flex items-center gap-2 text-xs font-bold bg-[#f0f4f8] rounded-full px-4 py-2 border border-[#ebeff5]">
                  <span className="text-[#3fa535]">{stats.total}</span>
                  <span className="text-[#002856]/40">{T.signals}</span>
                  <span className="w-px h-3 bg-[#002856]/15" />
                  <span className="text-[#002856]">{stats.rated}</span>
                  <span className="text-[#002856]/40">{T.rated}</span>
                </div>
              )
            )}

            {/* Language toggle */}
            <div className="flex items-center gap-0.5 bg-[#f0f4f8] rounded-full p-1 border border-[#ebeff5]">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold transition-all duration-150",
                    lang === l.code
                      ? "bg-[#002856] text-white shadow-sm"
                      : "text-[#002856]/50 hover:text-[#002856] hover:bg-white"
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
      <main className="max-w-[1400px] mx-auto px-5 pb-20 space-y-0">
        {/* ── ALGEMEEN — voor iedereen ── */}
        <JohnsCorner />
        <MarketPrices />

        <ArticleGrid
          title={T.macroTitle}
          subtitle={T.macroSubtitle}
          category="macro"
          availableSources={["De Tijd", "VRT NWS", "Bloomberg"]}
        />

        <ArticleGrid
          title={T.transportTitle}
          subtitle={T.transportSubtitle}
          category="transport"
          availableSources={["Global Trailer", "TIMOCOM", "BCG", "ACEA"]}
        />

        {/* ── DEPARTEMENT-SPECIFIEK — toggle onderaan ── */}
        <DeptBriefing activeDept={activeDept} onDeptChange={setActiveDept} />

        {/* Stem van de dag — alleen voor Sales & Marketing */}
        {showVoiceGrid && (
          <VoiceGrid title={T.voiceTitle} subtitle={T.voiceSubtitle} />
        )}
      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#ebeff5] py-6 bg-white">
        <div className="max-w-[1400px] mx-auto px-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={stasLogo} alt="STAS" className="h-6 w-auto opacity-30" style={{ mixBlendMode: "multiply" }} />
            <span className="text-[10px] text-[#002856]/30 font-bold uppercase tracking-widest">{T.footerConfidential}</span>
          </div>
          <span className="text-[10px] text-[#002856]/20 font-bold uppercase tracking-widest">
            {format(today, "yyyy", { locale })}
          </span>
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
